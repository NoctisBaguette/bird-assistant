# ruff: noqa: F811
import json
from io import BytesIO

from PIL import Image
from test_admin_console import console, sign_in  # noqa: F401, F811

ROOT = "/api/v1/community/calendar-backgrounds"
STAFF = "/admin/calendar-backgrounds"


def metadata(**extra):
    return dict(
        title="池畔翠羽",
        caption="原图拍摄于 2023 年",
        credit="测试摄影者",
        source="https://example.org/photo/1",
        license="CC BY 4.0",
        months=[1, 2],
        **extra,
    )


def photo():
    stream = BytesIO()
    Image.new("RGB", (1800, 700), "green").save(stream, "PNG")
    return stream.getvalue()


def upload(client, headers, info=None, raw=None):
    return client.post(
        STAFF,
        headers=headers,
        data={"metadata": json.dumps(info or metadata())},
        files={"file": ("photo.png", photo() if raw is None else raw, "image/png")},
    )


def test_staff_library_does_not_expose_drafts_and_controls_publication(console):
    client, member = console
    assert client.get(ROOT).json() == {"version": 1, "items": []}
    assert client.get(STAFF, headers=member).status_code == 401
    assert upload(client, member).status_code == 403
    headers = sign_in(client)
    assert (
        upload(
            client, {"Origin": "https://elsewhere.test", **{"X-Review-CSRF": headers["X-Review-CSRF"]}}
        ).status_code
        == 403
    )
    record = upload(client, headers).json()["id"]
    assert client.get(ROOT).json()["items"] == []
    private = client.get(STAFF).json()["items"][0]
    assert private["published"] is False
    assert client.get(ROOT + "/" + record + "/image").status_code == 404
    image = client.get(private["image"])
    assert image.status_code == 200
    with Image.open(BytesIO(image.content)) as decoded:
        assert decoded.format == "JPEG"
        assert decoded.size == (1600, 622)
        assert not decoded.getexif()
    publish = metadata(published=True)
    assert client.post(STAFF + "/" + record, json=publish, headers=headers).is_success
    public = client.get(ROOT).json()["items"][0]
    assert public["credit"] == publish["credit"]
    image = client.get(public["image"])
    assert image.headers["content-type"] == "image/jpeg"
    assert client.get(public["image"], headers={"If-None-Match": image.headers["etag"]}).status_code == 304
    assert client.post(STAFF + "/" + record, json=metadata(published=False), headers=headers).is_success
    assert client.get(ROOT).json()["items"] == []
    assert client.get(public["image"]).status_code == 404
    assert client.delete(STAFF + "/" + record, headers=headers).is_success
    assert client.delete(STAFF + "/" + record, headers=headers).status_code == 404
    assert client.get(STAFF + "/" + record + "/image").status_code == 404


def test_upload_validation_is_bounded_and_never_changes_observation_media(console):
    client, _ = console
    headers = sign_in(client)
    for change in [
        {"months": [0]},
        {"months": [13]},
        {"months": list(range(13))},
        {"source": "javascript:alert(1)"},
        {"title": "  "},
        {"license": ""},
    ]:
        info = metadata()
        info.update(change)
        assert upload(client, headers, info).status_code == 422
    assert upload(client, headers, raw=b"not an image").status_code == 422
    assert upload(client, headers, raw=b"x" * (8 * 1024 * 1024 + 1)).status_code == 413
    assert (
        client.post(
            STAFF, headers=headers, data={"metadata": "x" * 4097}, files={"file": ("p.jpg", b"bad")}
        ).status_code
        == 422
    )
    assert client.get(ROOT).json()["items"] == []
    record = upload(client, headers, metadata(published=True)).json()["id"]
    assert client.post(STAFF + "/" + record, json=metadata(published=False)).status_code == 403
    assert client.delete(STAFF + "/" + record, headers={"Origin": "https://testserver"}).status_code == 403
    assert client.post(STAFF + "/missing", json=metadata(), headers=headers).status_code == 404
    assert client.get(ROOT).json()["items"][0]["id"] == record
    # The schema stores normalized calendar derivatives in a dedicated table.
    db = client.app.state.community
    with db.transaction() as connection:
        assert connection.execute("SELECT count(*) FROM photos").fetchone()[0] == 0


def test_catalogue_capacity_and_public_metadata_are_bounded(console):
    client, _ = console
    headers = sign_in(client)
    first = upload(client, headers, metadata(published=True)).json()["id"]
    with client.app.state.community.transaction() as db:
        row = db.execute("SELECT * FROM calendar_backgrounds WHERE id=?", (first,)).fetchone()
        for i in range(59):
            db.execute(
                "INSERT INTO calendar_backgrounds VALUES(?,?,?,?,?,?)",
                ("cal_" + str(i).zfill(32), row["metadata"], 1, row["digest"], row["jpeg"], row["updated"]),
            )
    assert upload(client, headers).status_code == 409
    items = client.get(ROOT).json()["items"]
    assert len(items) == 60
    assert all("jpeg" not in item and "digest" not in item for item in items)
    assert client.get(ROOT + "/missing/image").status_code == 404
