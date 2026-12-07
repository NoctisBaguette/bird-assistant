# 0.4.85 服务启用准备

这不是已部署的证明。先从 `fix/client-delivery-0.4.85-20261207` 获取完整候选源码；本仓库主分支此次只更新文档索引，不包含候选运行代码。

使用既有业务服务 wheel／systemd 安装流程，先做一致的 SQLite 备份（有WAL时使用原安全备份方式），保留凭据、AppID与反向代理。包内需含media_studio.py／media_studio_store.py；启动创建message_attachments／reply_clips，保留旧记录和原件。

沿用 `BIRD_BUSINESS_POST_CLIPS_ENABLED=true` 与实际可用的ffmpeg／ffprobe、所需编码器；可指定 `BIRD_BUSINESS_POST_CLIPS_FFMPEG`／`BIRD_BUSINESS_POST_CLIPS_FFPROBE`。上传复用既有照片／片段路由与大小／超时限制。/api/v1/community/media-studio使用原认证业务服务，不向前端放管理密钥。

普通已登录资料账号请求capabilities应返回version1、当前owner、maxItems3及multiClipPosts／replyClips／conversationMedia／senderWithdrawal；clipsEnabled依实际策略／工具确定。旧clips/capabilities仍为maxClips1，不要破坏旧合同。

真实双账号检查：公开审核前后、全部片段／照片、私信和入群时间隔离、离群／屏蔽后撤回与回执、字节范围、原件保留、后台／重启／配额／键盘／显式播放。举报关闭后管理台不得继续查看私有附件。微信模板权益与真实推送另需运营验收；开发用例未发送真实消息。源码CI、服务上线、合并与Upload分别记录。
