# 羽迹 0.4.113 联调交接

2026 年 12 月 12 日。先在开发者工具完整编译，暂缓真机预览。保留现有取帧和后端逻辑。主分支本次只更新文档。尚未合并、部署或上传体验版。

[本轮说明](client-delivery-0.4.113-20261212.md) · [交付回执](PUBLICATION-0.4.113.json) · [文件核对](SOURCE-TREE-PROOF-0.4.113.json) · [测试记录](../miniprogram/docs/VERIFICATION-0.4.113.json) · [草稿 PR #69](https://github.com/bird-assistant/bird-assistant/pull/69) · [上一版交接](https://github.com/NoctisBaguette/bird-assistant/blob/37c5df79fa6138f0d71780caf25dd6aeba916dbe/docs/NEXT-STEPS.md)

- [候选分支](https://github.com/NoctisBaguette/bird-assistant/tree/fix/client-delivery-0.4.113-20261212) 对应[提交 9b9dbd80f73936e726b432b7baa3795cd01756d5](https://github.com/NoctisBaguette/bird-assistant/commit/9b9dbd80f73936e726b432b7baa3795cd01756d5)。草稿 PR 的临时合并树与候选源码一致。
- [客户端 CI](https://github.com/bird-assistant/bird-assistant/actions/runs/48963427430) 在 Linux、Windows 各通过 2,158 条测试，WCC、WCSC 分别编译 75 个模板、88 个样式文件。[后端 CI](https://github.com/bird-assistant/bird-assistant/actions/runs/48963427417) 通过 990 项，跳过 67 项，覆盖率 87.11%。另有 110 项真实 CPU 依赖测试和客户端 HTTP 联调通过。

## 更新方法

在团队仓库内打开 Windows PowerShell，保留本机配置与 AppID。成功后显示“0.4.113 源码检查完成，继续开发者工具完整编译。”如有未提交内容或 SHA 不符，脚本会停止。

```powershell
& {
    $ErrorActionPreference = 'Stop'
    function Invoke-BirdGit { git @args; if ($LASTEXITCODE) { throw 'Git 操作失败。' } }
    $root = Invoke-BirdGit rev-parse --show-toplevel
    Set-Location $root
    if (@(Invoke-BirdGit status --porcelain).Count) { throw '请保留本机修改并停止更新。' }
    $sha = '9b9dbd80f73936e726b432b7baa3795cd01756d5'
    Invoke-BirdGit fetch https://github.com/NoctisBaguette/bird-assistant.git fix/client-delivery-0.4.113-20261212
    if ((Invoke-BirdGit rev-parse FETCH_HEAD) -ne $sha) { throw '源码 SHA 不符。' }
    Invoke-BirdGit switch --detach $sha
    Set-Location (Join-Path $root 'miniprogram')
    if ((node -p "require('./package.json').version") -ne '0.4.113') { throw '版本不符。' }
    npm ci
    if ($LASTEXITCODE) { throw '安装失败。' }
    foreach ($task in 'setup','verify','preflight') {
        npm run $task
        if ($LASTEXITCODE) { throw "$task 失败。" }
    }
    if (@(Invoke-BirdGit status --porcelain).Count) { throw '发现改动，请保留并检查。' }
    node -e "const c=require('./project.config.json');process.exit(/^wx[0-9a-f]{16}$/i.test(c.appid||'')?0:1)"
    if ($LASTEXITCODE) { throw '请核对原有 AppID 和本机配置。' }
    Write-Host '0.4.113 源码检查完成，继续开发者工具完整编译。'
}
```

## 本轮验收

1. 完整编译，重新扫描代码质量。Windows 主包原始文件共 2,069,258 字节。已移动十个单分包专用模块，单个图片及音频不超过 200 KiB。主包 1.5 MiB 目标、媒体总量、跨分包共享服务及无依赖文件仍需复核。
2. 使用临时手帐检查长按及上划云雾、分享面板末项、下划取消和确认、三秒内恢复及超时后回收站恢复。删除时应留在手帐页。检查徽章和弹层滚动后底层列表是否保持原位。
3. 核对地图、论坛、私聊、群聊的选择动效和转发内容，核对徽章首帧、日历对比度、缓存入口和备份信息。反复进出页面，记录路由、接口和卡顿日志。
4. 核对 1× 和多倍率下变焦、线索面板与快门的关系。后续单独安排真机流畅度、镜头范围、后台恢复及识别效果验收。

[原始 48 项和历次记录](../miniprogram/docs/REMAINING-WORK.md)继续保留。R1134–R1140 详见本轮说明，下一编号 **R1141**。
