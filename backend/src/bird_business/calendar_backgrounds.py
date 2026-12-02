"""Staff-curated calendar art; observation originals are never published here."""

import hashlib
import json
import uuid
from datetime import UTC, datetime
from io import BytesIO
from typing import Annotated

from fastapi import APIRouter, Depends, File, Form, Request, Response, UploadFile
from PIL import Image, ImageOps, UnidentifiedImageError
from pydantic import BaseModel, Field, HttpUrl, field_validator
from starlette.concurrency import run_in_threadpool

from bird_business.admin_session import authenticated, authorized_write
from bird_business.community import DB
from bird_business.community_store import one
from bird_common.errors import ServiceError

ROOT = "/api/v1/community/calendar-backgrounds"
router = APIRouter(prefix=ROOT, tags=["calendar-backgrounds"])
admin_router = APIRouter(prefix="/calendar-backgrounds")
LIMIT = 8 * 1024 * 1024


class Metadata(BaseModel):
    title: str = Field(min_length=1, max_length=60)
    caption: str = Field(default="", max_length=160)
    credit: str = Field(min_length=1, max_length=160)
    source: HttpUrl
    license: str = Field(min_length=1, max_length=240)
    months: list[int] = Field(default_factory=list, max_length=12)
    published: bool = False

    @field_validator("title", "credit", "license")
    @classmethod
    def nonblank(cls, value):
        if not value.strip():
            raise ValueError("请填写标题、摄影者与许可范围")
        return value.strip()

    @field_validator("months")
    @classmethod
    def valid_months(cls, value):
        if any(isinstance(month, bool) or not 1 <= month <= 12 for month in value):
            raise ValueError("适用月份应为 1–12；留空表示全年")
        return sorted(set(value))


def present(row, *, staff=False):
    return {
        **json.loads(row["metadata"]),
        "id": row["id"],
        "image": f"{'/admin' if staff else '/api/v1/community'}/calendar-backgrounds/"
        f"{row['id']}/image?v={row['digest'][:16]}",
        "updated": row["updated"],
    }


@router.get("")
def catalogue(database: DB, response: Response):
    with database.transaction() as db:
        rows = db.execute(
            "SELECT id,metadata,digest,updated FROM calendar_backgrounds WHERE published=1 "
            "ORDER BY updated DESC,id LIMIT 60"
        ).fetchall()
    response.headers["Cache-Control"] = "public,max-age=300"
    return {"version": 1, "items": [present(row) for row in rows]}


def image_response(record, database, request, staff=False):
    with database.transaction() as db:
        row = one(
            db,
            "SELECT jpeg,digest FROM calendar_backgrounds WHERE id=?" + ("" if staff else " AND published=1"),
            record,
        )
    etag = '"' + row["digest"] + '"'
    headers = {
        "ETag": etag,
        "Cache-Control": "private,no-store" if staff else "public,max-age=300",
        "X-Content-Type-Options": "nosniff",
    }
    if request.headers.get("if-none-match") == etag:
        return Response(status_code=304, headers=headers)
    return Response(row["jpeg"], media_type="image/jpeg", headers=headers)


@router.get("/{record}/image")
def image(record: str, database: DB, request: Request):
    return image_response(record, database, request)


@admin_router.get("", dependencies=[Depends(authenticated)])
def staff_catalogue(database: DB, response: Response):
    with database.transaction() as db:
        rows = db.execute(
            "SELECT id,metadata,digest,updated FROM calendar_backgrounds ORDER BY updated DESC,id LIMIT 60"
        ).fetchall()
    response.headers["Cache-Control"] = "no-store"
    return {"items": [present(row, staff=True) for row in rows]}


@admin_router.get("/{record}/image", dependencies=[Depends(authenticated)])
def staff_image(record: str, database: DB, request: Request):
    return image_response(record, database, request, staff=True)


def normalized_photo(raw):
    try:
        with Image.open(BytesIO(raw)) as original:
            if original.format not in {"JPEG", "PNG", "WEBP"} or original.width * original.height > 24000000:
                raise ValueError("image size or format")
            image = ImageOps.exif_transpose(original).convert("RGB")
            image.thumbnail((1600, 1600))
            output = BytesIO()
            image.save(output, "JPEG", quality=85, optimize=True)
            return output.getvalue()
    except (UnidentifiedImageError, OSError, ValueError, Image.DecompressionBombError) as error:
        raise ServiceError(
            "CALENDAR_IMAGE", "请选择不超过 2400 万像素的 JPEG、PNG 或 WebP 照片", 422
        ) from error


@admin_router.post("", dependencies=[Depends(authorized_write)])
async def upload(database: DB, file: Annotated[UploadFile, File()], metadata: Annotated[str, Form()]):
    if len(metadata) > 4096:
        raise ServiceError("CALENDAR_METADATA", "影像资料过长", 422)
    try:
        info = Metadata.model_validate_json(metadata)
    except ValueError as error:
        raise ServiceError("CALENDAR_METADATA", "请检查标题、来源、摄影者、许可和适用月份", 422) from error
    raw = await file.read(LIMIT + 1)
    await file.close()
    if len(raw) > LIMIT:
        raise ServiceError("CALENDAR_SIZE", "照片超过 8 MiB，请先缩小后上传", 413)
    jpeg = await run_in_threadpool(normalized_photo, raw)
    record = "cal_" + uuid.uuid4().hex
    with database.transaction() as db:
        if db.execute("SELECT count(*) FROM calendar_backgrounds").fetchone()[0] >= 60:
            raise ServiceError("CALENDAR_LIMIT", "影像库最多保留 60 张，请先移除旧影像", 409)
        db.execute(
            "INSERT INTO calendar_backgrounds VALUES(?,?,?,?,?,?)",
            (
                record,
                info.model_dump_json(),
                int(info.published),
                hashlib.sha256(jpeg).hexdigest(),
                jpeg,
                datetime.now(UTC).isoformat(),
            ),
        )
    return {"id": record}


@admin_router.post("/{record}", dependencies=[Depends(authorized_write)])
def update(record: str, info: Metadata, database: DB):
    with database.transaction() as db:
        one(db, "SELECT id FROM calendar_backgrounds WHERE id=?", record)
        db.execute(
            "UPDATE calendar_backgrounds SET metadata=?,published=?,updated=? WHERE id=?",
            (info.model_dump_json(), int(info.published), datetime.now(UTC).isoformat(), record),
        )
    return {"ok": True}


@admin_router.delete("/{record}", dependencies=[Depends(authorized_write)])
def remove(record: str, database: DB):
    with database.transaction() as db:
        one(db, "SELECT id FROM calendar_backgrounds WHERE id=?", record)
        db.execute("DELETE FROM calendar_backgrounds WHERE id=?", (record,))
    return {"ok": True}
