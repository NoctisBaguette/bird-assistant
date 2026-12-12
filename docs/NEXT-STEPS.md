# 羽迹 0.4.114 · 多窗口与交互验收

2026 年 12 月 12 日。本轮整合团队主分支 [#70](https://github.com/bird-assistant/bird-assistant/pull/70)，保留 iOS VK 取景回退、采样与编码更新。适配短屏、横屏、分屏、键盘遮挡、手帐与地图操作。[草稿 PR #69](https://github.com/bird-assistant/bird-assistant/pull/69) 的标题仍显示旧版号，请按提交哈希核对。临时合并结果与候选文件树一致。当前尚未合入团队主分支，未部署或上传体验版。

[本轮说明](client-delivery-0.4.114-20261212.md) · [交付回执](PUBLICATION-0.4.114.json) · [文件核对](SOURCE-TREE-PROOF-0.4.114.json) · [测试记录](../miniprogram/docs/VERIFICATION-0.4.114.json) · [历史交接](https://github.com/NoctisBaguette/bird-assistant/blob/13646645a13a3a39cbfc179c67e2680274d08b70/docs/NEXT-STEPS.md)

- [固定候选分支](https://github.com/NoctisBaguette/bird-assistant/tree/fix/client-delivery-0.4.114-20261212) 对应[提交 b899a1a4c870810080e9fb448302b79d3fbf11bc](https://github.com/NoctisBaguette/bird-assistant/commit/b899a1a4c870810080e9fb448302b79d3fbf11bc)。
- [客户端 CI](https://github.com/bird-assistant/bird-assistant/actions/runs/48971124511) 在 Linux 与 Windows 各通过 2,190 项测试，编译 75 个 WXML 和 88 个 WXSS 文件。
- [后端 CI](https://github.com/bird-assistant/bird-assistant/actions/runs/48971124541) 通过 990 项，跳过 67 项，覆盖率 87.11%。另有 110 项 CPU 依赖测试通过，客户端与 HTTP 后端联调通过。
- 12 个逻辑窗口、38 种状态、两套主题共 912 次浏览器投影，均未触发本轮检查规则。真机兼容性、原生手势、识别流畅度和外部服务仍需单独验收。

## 更新方法

在团队仓库的干净工作区中使用 PowerShell，保留现有 AppID、私有配置与本机数据。成功后会提示继续开发者工具完整编译。

```powershell
& {
    $ErrorActionPreference = 'Stop'
    function Invoke-BirdGit { git @args; if ($LASTEXITCODE) { throw 'Git 操作失败。' } }
    $root = Invoke-BirdGit rev-parse --show-toplevel
    Set-Location $root
    if (@(Invoke-BirdGit status --porcelain).Count) { throw '请保留本机修改并停止更新。' }
    $sha = 'b899a1a4c870810080e9fb448302b79d3fbf11bc'
    Invoke-BirdGit fetch https://github.com/NoctisBaguette/bird-assistant.git fix/client-delivery-0.4.114-20261212
    if ((Invoke-BirdGit rev-parse FETCH_HEAD) -ne $sha) { throw '源码 SHA 不符。' }
    Invoke-BirdGit switch --detach $sha
    Set-Location (Join-Path $root 'miniprogram')
    if ((node -p "require('./package.json').version") -ne '0.4.114') { throw '版本不符。' }
    npm ci
    if ($LASTEXITCODE) { throw '安装失败。' }
    foreach ($task in 'setup','verify','preflight') {
        npm run $task
        if ($LASTEXITCODE) { throw "$task 失败。" }
    }
    if (@(Invoke-BirdGit status --porcelain).Count) { throw '发现改动，请保留并检查。' }
    node -e "const c=require('./project.config.json');process.exit(/^wx[0-9a-f]{16}$/i.test(c.appid||'')?0:1)"
    if ($LASTEXITCODE) { throw '请核对原有 AppID 和本机配置。' }
    Write-Host '0.4.114 源码检查完成，继续开发者工具完整编译。'
}
```

## 本轮验收

1. 编译并重扫代码质量。Windows 原始主包文件共 2,028,149 字节，需复核实际打包大小、1.5 MiB 目标、媒体总量和跨分包依赖。
2. 从 320 × 568、较长竖屏和横屏开始，切换深浅色，核对地图工具栏、找鸟、最后一条搜索结果和面板吸附。短屏下手帐四个操作都应可见。
3. 用临时手帐测试长按上划云雾、滚动到分享末项、下划取消、删除留在原页与三秒恢复。旋转时松开手指不得误开或删除其他手帐。徽章、分享和群设置面板打开时检查底层滚动。
4. 测试私聊、群聊长草稿，反复打开和收起键盘，核对输入框、发送按钮和回复目标。检查变焦末项、相机暂停恢复、快速切页和返回。若卡顿，保留首次错误、路由及最后一步操作。
5. 本轮暂缓手机预览。后续验收 iOS VK 取景和兼容回退，华为及其他安卓设备的输入法、安全区、前后台切换、快门、帧率和麦克风。

[原始清单与历次记录](../miniprogram/docs/REMAINING-WORK.md)继续保留。当前 R1141–R1146，下一编号 **R1147**。
