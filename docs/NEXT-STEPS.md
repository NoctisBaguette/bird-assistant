# 羽迹 0.4.120 · 团队源码交接

2026 年 12 月 13 日。[本轮清单](../miniprogram/docs/DELIVERY-0.4.120.md) 覆盖手帐画笔、分享与恢复、地图随手记、取景交互、讨论照片及草稿。[草稿 PR #69](https://github.com/bird-assistant/bird-assistant/pull/69) 保留 [#70](https://github.com/bird-assistant/bird-assistant/pull/70) 的 iOS 取景回退。临时合并树与候选树一致，未合并、部署或上传体验版。

- [固定候选](https://github.com/NoctisBaguette/bird-assistant/tree/fix/client-delivery-0.4.120-20261213) 对应[提交 799f871b31889e8eafcbc5e34d8ce7485b223d5c](https://github.com/NoctisBaguette/bird-assistant/commit/799f871b31889e8eafcbc5e34d8ce7485b223d5c)。
- [客户端 CI](https://github.com/bird-assistant/bird-assistant/actions/runs/49016928316) 在 Windows 和 Linux 各通过 2,223 项测试，编译 75 个 WXML 和 88 个 WXSS。
- [后端 CI](https://github.com/bird-assistant/bird-assistant/actions/runs/49016928216) 通过 993 项，跳过 67 项，覆盖率为 87.12%。另有 110 项 CPU 依赖检查通过。
- 团队客户端按 52 种状态、3 种窗口、两种主题完成 312 次投影。轻触中心检查共 384 项。调整两张图片的透明边缘后，补测了 54 个手帐视图。保留历史图像，分别核验旧图和 22 张新素材。浏览器投影不能替代微信端验收。

## 更新方法

在团队仓库干净工作区中使用 PowerShell。保留原有 AppID、私有配置、测试数据与原始媒体。终端显示 0.4.120 源码检查完成后，再在开发者工具完整编译。

```powershell
& {
    $ErrorActionPreference = 'Stop'
    function Invoke-BirdGit { git @args; if ($LASTEXITCODE) { throw 'Git 操作失败。' } }
    $root = Invoke-BirdGit rev-parse --show-toplevel
    Set-Location $root
    if (@(Invoke-BirdGit status --porcelain).Count) { throw '请保留本机修改并停止更新。' }
    $sha = '799f871b31889e8eafcbc5e34d8ce7485b223d5c'
    Invoke-BirdGit fetch https://github.com/NoctisBaguette/bird-assistant.git fix/client-delivery-0.4.120-20261213
    if ((Invoke-BirdGit rev-parse FETCH_HEAD) -ne $sha) { throw '源码 SHA 不符。' }
    Invoke-BirdGit switch --detach $sha
    Set-Location (Join-Path $root 'miniprogram')
    if ((node -p "require('./package.json').version") -ne '0.4.120') { throw '版本不符。' }
    npm ci
    if ($LASTEXITCODE) { throw '安装失败。' }
    foreach ($task in 'setup','verify','preflight') {
        npm run $task
        if ($LASTEXITCODE) { throw "$task 失败。" }
    }
    if (@(Invoke-BirdGit status --porcelain).Count) { throw '发现改动，请保留并检查。' }
    node -e "const c=require('./project.config.json');process.exit(/^wx[0-9a-f]{16}$/i.test(c.appid||'')?0:1)"
    if ($LASTEXITCODE) { throw '请核对原有 AppID 和本机配置。' }
    Write-Host '0.4.120 源码检查完成，继续开发者工具完整编译。'
}
```

## 重点复核

1. Windows 主包原始文件共 2,078,954 字节。检查微信实际包体、媒体、仅分包使用的脚本与未依赖文件。记录鉴权请求失败与未处理异步错误的首个调用栈。
2. 手帐慢拖、反向、取消、分享列表滚至最后、删除首中末项、恢复。用 32 页只读手帐复核横屏书签筛选和上下组，打开键盘后旋转设备。
3. 讨论照片翻面、单独按住回复点赞、消息表情末项、图片比例切换、提交审核成功后的返回。后端需配套部署后复核透明图片原件、审核与读取。匿名状态不能显示身份，署名简介默认不公开，访客仅可见用户主动公开且审核通过的快照。
4. 浮窗随手记拖至最下方及键盘上方。找鸟收起顶栏，再打开地图与出行。区县标签请求出现过 404，仍需核对服务端版本。复查日历透底、导入、编辑器及工具栏。
5. 快速取景 60 秒、等待 10 分钟、切后台、录制、变焦反向与回放，记录发热、耗电、内存和实际预览停顿。受控实验只测缓冲与编码路径，不代表真机帧率。

6. 在照片细节上画一笔，退出画笔、滚动、翻页并重新打开。检查页码右上角删除、横滑色盘、胶带透明度和导出效果。对照录屏确认变焦滑动、声音与视觉面板收起、暂停和复核片段留白。

## 交付记录

| 版本 | 改动 | 检查 | 源码 |
| --- | --- | --- | --- |
| 0.4.116 | [变更说明](../miniprogram/docs/DELIVERY-0.4.116.md) | [测量](../miniprogram/docs/VERIFICATION-0.4.116.json) · [持续集成](PUBLICATION-0.4.116.json) | [文件核对](SOURCE-TREE-PROOF-0.4.116.json) |
| 0.4.117 | [变更说明](../miniprogram/docs/DELIVERY-0.4.117.md) | [测量](../miniprogram/docs/VERIFICATION-0.4.117.json) · [持续集成](PUBLICATION-0.4.117.json) | [文件核对](SOURCE-TREE-PROOF-0.4.117.json) |
| 0.4.118 | [变更说明](../miniprogram/docs/DELIVERY-0.4.118.md) | [测量](../miniprogram/docs/VERIFICATION-0.4.118.json) · [持续集成](PUBLICATION-0.4.118.json) | [文件核对](SOURCE-TREE-PROOF-0.4.118.json) |
| 0.4.119 | [变更说明](../miniprogram/docs/DELIVERY-0.4.119.md) | [测量](../miniprogram/docs/VERIFICATION-0.4.119.json) · [持续集成](PUBLICATION-0.4.119.json) | [文件核对](SOURCE-TREE-PROOF-0.4.119.json) |
| 0.4.120 | [变更说明](../miniprogram/docs/DELIVERY-0.4.120.md) | [测量](../miniprogram/docs/VERIFICATION-0.4.120.json) · [持续集成](PUBLICATION-0.4.120.json) | [文件核对](SOURCE-TREE-PROOF-0.4.120.json) |

[待办与历史记录](../miniprogram/docs/REMAINING-WORK.md) 已保留。下一编号 R1172。
