# 日历影像库：管理员维护与小程序回退

2026-12-03。分支 `feat/calendar-background-library` 基于团队 main `a7f8cd45f5d12f62f035f7e5920d59b580ad4509`，与之前的找鸟后端分支独立。**当前仅为已验证的源码，尚未部署，不能视作线上已可用。** 不改识别、地图或观察原图的保存规则。

## 交互与接口

现有 HTTPS 业务服务台 `/admin/` 增加「日历影像」栏目。管理员可上传 JPEG / PNG / WebP，填写标题、真实拍摄时间说明、署名、来源链接、许可范围与适用月份；先存草稿，再发布，也可编辑、下架、确认移除。

- 沿用现有管理员安全 Cookie、Origin 与 CSRF 校验。小程序不含管理员密码，也不增加可随意发布图片的客户端入口。
- 上传最多 8 MiB，解码最多 2400 万像素；在工作线程中转为去除元数据的 JPEG，最长边最多 1600。最多保留 60 张，可删除旧影像后继续添加。
- 新增独立的 `calendar_backgrounds` SQLite 表，自动增量建表，不改用户照片、观察与发布记录。管理员应自行确认其上传素材许可；不会从用户观察照片自动取图。
- 公开清单 `GET /api/v1/community/calendar-backgrounds` 仅返回已发布影像资料，图片经同源专用路由读取。草稿、下架与已删除影像不能通过公开接口读取；已发布衍生图可被公开缓存最多五分钟。
- 小程序旧服务器、离线、清单异常或图片失败时保留内置背景。客户端 0.4.53 另外自带六张注明来源的照片，因此后台部署不是新增本地背景的前置条件。「换一张」不改变观察日历的数据。

## 维护者验证与部署

先在独立工作区检查分支。保留当前 `.env`、模型密钥、数据库和服务配置，按原有部署流程操作；不要把测试密码写入线上环境。

```bash
git fetch submission-fork feat/calendar-background-library
git switch --create review/calendar-background-library submission-fork/feat/calendar-background-library
cd backend
python -m pip install -e '.[test]'
ruff check src tests/test_calendar_backgrounds.py
ruff format --check src tests/test_calendar_backgrounds.py
pytest tests
```

若本机 remote 使用其他名称，把 `submission-fork` 对应到 `https://github.com/NoctisBaguette/bird-assistant.git`；先检查已有 remote/分支，不覆盖本地改动。部署前备份业务 SQLite 数据库，确认现有管理员凭据与 HTTPS 管理入口。建表为增量操作，回滚旧程序时保留新表与上传数据。

本分支验证：**581 通过、53 跳过，覆盖率 88.25%**；Ruff 检查与格式通过。额外在本地 HTTPS + 临时数据库中用 Chromium 完成真实登录、multipart 上传、发布、公开读取、下架和确认移除，页面无 JS 异常。这些均不等同于线上部署。

部署后验收：管理台上传一张有授权的测试图，先确认草稿不公开，再发布，核对署名/来源/月分和小程序背景；下架后公开图片返回不可见，小程序切回其他图片。重启后清单仍在。检查公开缓存的五分钟窗口，不把旧缓存误判为数据库未更新。
