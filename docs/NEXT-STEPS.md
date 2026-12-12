# 羽迹 0.4.112 联调交接

2026 年 12 月 12 日。候选源码和持续集成检查已完成，下一步在开发者工具和手机验收。请使用下方精确提交，避免误用文档分支。

[本轮说明](client-delivery-0.4.112-20261212.md) · [交付回执](PUBLICATION-0.4.112.json) · [文件核对](SOURCE-TREE-PROOF-0.4.112.json) · [测试记录](../miniprogram/docs/VERIFICATION-0.4.112.json) · [草稿 PR #69](https://github.com/bird-assistant/bird-assistant/pull/69)

- [候选提交 7fabe61dcdac8a70265b28fa532a615494f55683](https://github.com/NoctisBaguette/bird-assistant/commit/7fabe61dcdac8a70265b28fa532a615494f55683)。PR 的临时合并树与该提交完全相同。已保留 0.4.109–111 的限频、生命周期、交互和素材修复，并选择性整合[队友提案](https://github.com/bird-assistant/bird-assistant/commit/36f11e30f3de8eeaa706c6d17d7fb1236687085e)。
- [客户端 CI](https://github.com/bird-assistant/bird-assistant/actions/runs/48953541277) 在 Linux 和 Windows 各通过 2,145 条测试，Linux 云 SDK 测试通过。Windows 主包原始字节为 2,080,451。实际包体待完整编译分析。
- [后端 CI](https://github.com/bird-assistant/bird-assistant/actions/runs/48953541325) 通过 990 条、跳过 67 条，覆盖率 87.11%。另有 110 条真实 CPU 依赖兼容性测试通过。HTTP 联调、原件往返与恢复检查通过。小目标误报、跟踪连续性、GPU 性能与部署效果仍需另测。
- 主仓库 PR 保持草稿，未合并。个人分支 main 仅更新文档，未部署后端或代为上传体验版。线上服务可能仍在运行旧版本。

## 从已有团队仓库更新

在本机团队仓库内打开 PowerShell。命令切换到固定提交，保留本机配置和原件。工作区有改动时会停止。请先保留本地资料，勿强制清理。

```powershell
& {
    $ErrorActionPreference = 'Stop'
    function Invoke-BirdGit { git @args; if ($LASTEXITCODE) { throw 'Git 操作失败。' } }
    $root = Invoke-BirdGit rev-parse --show-toplevel
    Set-Location $root
    if (@(Invoke-BirdGit status --porcelain).Count) { throw '请保留本机修改并停止更新。' }
    $sha = '7fabe61dcdac8a70265b28fa532a615494f55683'
    Invoke-BirdGit fetch https://github.com/NoctisBaguette/bird-assistant.git fix/client-delivery-0.4.112-20261212
    if ((Invoke-BirdGit rev-parse FETCH_HEAD) -ne $sha) { throw '源码 SHA 不符。' }
    Invoke-BirdGit switch --detach $sha
    Set-Location (Join-Path $root 'miniprogram')
    if ((node -p "require('./package.json').version") -ne '0.4.112') { throw '版本不符。' }
    npm ci
    if ($LASTEXITCODE) { throw '安装失败。' }
    foreach ($task in 'setup','verify','preflight') {
        npm run $task
        if ($LASTEXITCODE) { throw "$task 失败。" }
    }
    if (@(Invoke-BirdGit status --porcelain).Count) { throw '发现改动，请保留并检查。' }
    node -e "const c=require('./project.config.json');process.exit(/^wx[0-9a-f]{16}$/i.test(c.appid||'')?0:1)"
    if ($LASTEXITCODE) { throw '请核对原有 AppID 和本机配置。' }
    Write-Host '0.4.112 源码检查完成，继续完整编译和真机检查。'
}
```

成功时应看到 0.4.112，setup、verify、preflight 均通过，Git 状态干净，真实 AppID 保留。保留[上一版回退说明](https://github.com/NoctisBaguette/bird-assistant/blob/46e9ac2f6b429376c71fdf078b1a7b3a37aa0792/docs/NEXT-STEPS.md)和提交 `305250380541e303c55d97b6a6dbb9448f1a2704`。

## 首轮真机验收

1. 完整编译，核对实际分包、Worker 入口、真实 AppID 及合法域名。出现组件缺失、超限或相机无法重启时，先保留证据并暂停上传。
2. 同场景同倍率先关闭识别平移，再开启识别。覆盖快速和等候、收展线索、缩放、改变可视区域后无鸟清框。分开记录预览卡顿与检测框刷新速度。
3. 检查原图像素、等候快门前后各五秒的片段、长按录像、后台返回及关开后再拍。离开时记录 `bird-assistant.camera-buffer-diagnostic.v1` 的 worker、native、fallback 和晚回调计数，附版本、机型、系统、微信和基础库。
4. 复核手帐调色与墨迹、聊天听写、头像裁剪及群头像。用测试副本检查音视频导入播放、观察与手帐保存重开、备份恢复。关键检查通过后上传 0.4.112 并设置体验版本。

后续继续手帐、编辑、阅读、AI、导出、历史及论坛、回复、消息、群聊，再推进发现、地图、资料库、行程、账号和恢复。覆盖正反操作、边界、中断、失败、压力、明暗与短窗口。R1048、R1095/R1106、真实服务及体验版仍开放。[原 48 项及历史记录](../miniprogram/docs/REMAINING-WORK.md)继续保留。本轮 R1130–R1133，下一编号 **R1134**。
