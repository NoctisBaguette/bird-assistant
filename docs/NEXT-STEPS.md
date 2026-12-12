# 羽迹 0.4.115 · 手帐手势与相机控制

2026 年 12 月 12 日。已更新[草稿 PR #69](https://github.com/bird-assistant/bird-assistant/pull/69)，保留团队 [#70](https://github.com/bird-assistant/bird-assistant/pull/70) 的 iOS 取景回退与编码处理。标题仍标为 0.4.112，请以最新提交为准。尚未合并、上传或部署。

[交付回执](PUBLICATION-0.4.115.json) · [文件核对](SOURCE-TREE-PROOF-0.4.115.json) · [变更说明](../miniprogram/docs/DELIVERY-0.4.115.md) · [上划演示](../miniprogram/docs/JOURNAL-0.4.115.mp4) · [相机对比](../miniprogram/docs/COMPARE-0.4.115.jpg) · [测量记录](../miniprogram/docs/VERIFICATION-0.4.115.json)

- [固定候选分支](https://github.com/NoctisBaguette/bird-assistant/tree/fix/client-delivery-0.4.115-20261212) 对应[提交 697b727bd98dad4d07f2395209b25b6809aa6b33](https://github.com/NoctisBaguette/bird-assistant/commit/697b727bd98dad4d07f2395209b25b6809aa6b33)。
- [客户端](https://github.com/bird-assistant/bird-assistant/actions/runs/48982185441) 在 Linux 和 Windows 各通过 2,201 项测试，编译 75 个 WXML 和 88 个 WXSS。
- [后端](https://github.com/bird-assistant/bird-assistant/actions/runs/48982185457) 通过 990 项，跳过 67 项，覆盖率 87.11%。另有 110 项 CPU 依赖测试通过。
- 团队客户端共 1,056 次浏览器投影，48 组手帐滚动测试，24 组云层接触测试。演示使用固定时间轴与示例数据，真机体验待验收。

## 更新方法

在团队仓库的干净工作区中使用 PowerShell，保留现有 AppID、私有配置与本机数据。成功后会提示继续开发者工具完整编译。

```powershell
& {
    $ErrorActionPreference = 'Stop'
    function Invoke-BirdGit { git @args; if ($LASTEXITCODE) { throw 'Git 操作失败。' } }
    $root = Invoke-BirdGit rev-parse --show-toplevel
    Set-Location $root
    if (@(Invoke-BirdGit status --porcelain).Count) { throw '请保留本机修改并停止更新。' }
    $sha = '697b727bd98dad4d07f2395209b25b6809aa6b33'
    Invoke-BirdGit fetch https://github.com/NoctisBaguette/bird-assistant.git fix/client-delivery-0.4.115-20261212
    if ((Invoke-BirdGit rev-parse FETCH_HEAD) -ne $sha) { throw '源码 SHA 不符。' }
    Invoke-BirdGit switch --detach $sha
    Set-Location (Join-Path $root 'miniprogram')
    if ((node -p "require('./package.json').version") -ne '0.4.115') { throw '版本不符。' }
    npm ci
    if ($LASTEXITCODE) { throw '安装失败。' }
    foreach ($task in 'setup','verify','preflight') {
        npm run $task
        if ($LASTEXITCODE) { throw "$task 失败。" }
    }
    if (@(Invoke-BirdGit status --porcelain).Count) { throw '发现改动，请保留并检查。' }
    node -e "const c=require('./project.config.json');process.exit(/^wx[0-9a-f]{16}$/i.test(c.appid||'')?0:1)"
    if ($LASTEXITCODE) { throw '请核对原有 AppID 和本机配置。' }
    Write-Host '0.4.115 源码检查完成，继续开发者工具完整编译。'
}
```

## 本轮验收

1. 在微信开发者工具完整编译并确认版本号。Windows 原始主包文件共 2,040,901 字节。复扫实际打包体积、媒体、跨分包引用与未依赖文件，记录明细。
2. 用临时手帐长按缓慢上划。封面接触雾边前标题应被云层完全盖住。通过两种方式打开分享，滚到末项再返回，确认背景静止。编辑器分享也需复测。
3. 下划打开删除确认，确认期间封面保持隐藏。取消应回到原封面。删除后相邻封面滑入，三秒内可恢复。检查最后一本与空书架。
4. 检查讨论首帖间距、私信三项连续切换以及不同照片上的日历、签到卡片与文字。短屏和深色下检查键盘、徽章与群设置的滚动隔离。
5. 在识别页切换变焦、画面与声音线索。记录原生缩放、快门位置、横竖屏变化、前后台与录像切换。分开评估快速模式、等候模式和实时识别的帧率、发热与耗电。模拟器单倍率不能代表真机。

[原始清单与历次记录](../miniprogram/docs/REMAINING-WORK.md)保留。当前 R1147–R1152，下一编号 R1153。
