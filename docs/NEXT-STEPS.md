# 羽迹 0.4.122 · 深色地图与选中状态

2026 年 12 月 13 日。[客户端源码](https://github.com/NoctisBaguette/bird-assistant/tree/83e846778c38b0154a6cd4db8a65bcfb3e0e2e2c/miniprogram)已同步至[团队草稿 PR #69](https://github.com/bird-assistant/bird-assistant/pull/69)。尚未合并、上传体验版或部署服务。主分支仅更新交接文档。

[地图与选中状态](../miniprogram/docs/DELIVERY-0.4.122.md) · [图例与弹层](../miniprogram/docs/DELIVERY-0.4.121.md) · [待办](../miniprogram/docs/REMAINING-WORK.md) · [上次交接](https://github.com/NoctisBaguette/bird-assistant/blob/da7fc0dee2c3383563df237c685e08adf7bcaade/docs/NEXT-STEPS.md)

## 更新方法

在团队仓库干净工作区中使用 PowerShell。保留原有 AppID、私有配置、测试数据与原始媒体。终端显示 0.4.122 源码检查完成后，再在开发者工具完整编译。

```powershell
& {
    $ErrorActionPreference = 'Stop'
    function Invoke-BirdGit { git @args; if ($LASTEXITCODE) { throw 'Git 操作失败。' } }
    $root = Invoke-BirdGit rev-parse --show-toplevel
    Set-Location $root
    if (@(Invoke-BirdGit status --porcelain).Count) { throw '请保留本机修改并停止更新。' }
    $sha = '83e846778c38b0154a6cd4db8a65bcfb3e0e2e2c'
    Invoke-BirdGit fetch https://github.com/NoctisBaguette/bird-assistant.git fix/client-delivery-0.4.122-20261213
    if ((Invoke-BirdGit rev-parse FETCH_HEAD) -ne $sha) { throw '源码 SHA 不符。' }
    Invoke-BirdGit switch --detach $sha
    Set-Location (Join-Path $root 'miniprogram')
    if ((node -p "require('./package.json').version") -ne '0.4.122') { throw '版本不符。' }
    npm ci
    if ($LASTEXITCODE) { throw '安装失败。' }
    foreach ($task in 'setup','verify','preflight') {
        npm run $task
        if ($LASTEXITCODE) { throw "$task 失败。" }
    }
    if (@(Invoke-BirdGit status --porcelain).Count) { throw '发现改动，请保留并检查。' }
    node -e "const c=require('./project.config.json');process.exit(/^wx[0-9a-f]{16}$/i.test(c.appid||'')?0:1)"
    if ($LASTEXITCODE) { throw '请核对原有 AppID 和本机配置。' }
    Write-Host '0.4.122 源码检查完成，继续开发者工具完整编译。'
}
```

## 重点复核

1. 在首页切换浅色、深色与跟随系统。先选近一周，再切换鸟讯范围与记录来源，收起后检查筛选提示，逐项清空后确认恢复。
2. 打开全部鸟讯，确认收藏地点开关可见。短屏滚动至最后一项，选择后再次打开。对照地图标记与图例，点定位、缩略图和图鉴，核对定位条在图片上方可见。
3. 依次打开找鸟的公开记录、记录分布、AI 线索及地图选点。核对图例数字、圈层边线和选点前后的按钮。腾讯个性化底图尚未配置，实际底图、手势、相机流畅度和上传包体须在微信内核验。
4. 在观察相册、消息与手帐助手中快速反向切换标签。确认选中文字清晰，原图和手帐纸张保留自身颜色。

## 验证记录

[客户端双平台检查](https://github.com/bird-assistant/bird-assistant/actions/runs/49120515597)与[服务端检查](https://github.com/bird-assistant/bird-assistant/actions/runs/49120515639)均已通过。0.4.122 在 365 × 814 的受控投影中抽查 22 个深色状态，252 组配色通过检查。0.4.121 的五种窗口尺寸与两种主题检查单独记录。保留旧版回退点与历史待办。下一编号 **R1179**。
