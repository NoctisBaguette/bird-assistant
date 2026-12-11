# 0.4.110：原生取景采样与 Windows 检查

最新反馈仍是实时相机卡顿。同学提到 Gemini 改版更顺，但版本及补丁未提供；本轮未比较或合并该代码。Windows 日志确认原项目已切到 0.4.109 并保留配置，随后停在 styles:check；不代表完整 Compile 或 Upload 完成。

| 编号 | 复现与修复 | 边界 |
| --- | --- | --- |
| R1125 | 真实 CRLF 检出复现相同 44 项样式过期；只在读取/比较时统一换行，不改文件且真实 CSS 编辑仍失败 | 真实 Windows CI 已通过；完整 DevTools Compile 待本机 |
| R1126 | 识别关闭时 JPEG 限频仍接收连续 RGBA；识别页在取样间隙停止同一原生监听器 | 真机取景 FPS、温升、反复启停兼容性待验 |
| R1127 | 启停阶段、旧错误、重复/迟到回执、4 秒期限、快门/录像占用和关闭清理 | 源码故障和受控压力通过；真机行为待验 |
| H1128 | Git 克隆夹具持久设置 autocrlf | 测试夹具修正 |

请求采样为快速约 1 Hz、等候 2 Hz、快门后 5 Hz、在线约 4 Hz。未反复挂载或暂停 camera 组件；在线尺寸/.90 质量、本地 384 px/.72、原图快门、片段窗口、模型/阈值、美术、AppID/项目配置及后端 426 个叶子未改。本轮没有实验 Worker/API。在线轮询可能增加约 250 ms 调度等待；停止诊断 paced/maxGapMs 含主动采样间隔，不是预览 FPS。

## 确切源码与检查

源码 **`c4a800e349c38c3c95dbd88b9d6821edd1da3eb2`**，真实父提交 `cabdd1a36351377ec840170891a308c7be1a6ecf`。0.4.110 别名为 `fix/client-delivery-0.4.110-20261212`；PR69 仍使用原有 `fix/client-delivery-0.4.109-20261212` 头分支。原 0.4.109 冻结保留，main 本轮仅更新文档。

[客户端 CI](https://github.com/bird-assistant/bird-assistant/actions/runs/48860405820) 在 Linux 和真实 Windows CRLF 检出中，各 **2,109 通过、0 失败、0 跳过**；WCC/WCSC 为 **74/87**，样式/源码/类型检查通过。Linux 的云 SDK 4 项通过，审计 0 漏洞。[后端 CI](https://github.com/bird-assistant/bird-assistant/actions/runs/48860405868) 为 **979 通过 / 65 跳过**，CPU 兼容性另有 **102 通过**；真实 HTTP 媒体/恢复、像素完整性、就绪和严格 GPU 拒绝检查通过。跳过项不当作真机或提供方验收。

两个团队客户端平台的受控压力结果相同：30 Hz 宿主在 5 秒内提供 150 次机会，快速/等候/快门后/在线/录像分别收到 5/10/25/19/0 次回调；100 轮生命周期中 6,000 次机会收到 300 次回调，停止后保留字节和活动监听器均为零。这不测量真机 FPS、JPEG 实际耗时、GPU 或温升。

较早的旧版对照有 19 条断言，15 失败 / 4 通过，不是 15 个独立产品缺陷。最终 21 条旧版重跑的完成日志未恢复，不宣称其结果。确切交付快照的新增回归和完整测试由当前 CI 验证；恢复后的适配器使用已有自制 16 px JPEG。

本轮运行时源码增加 3,099 B；LF 原始主包源码为 **2,096,463 B**。Windows 预检观察到 **2,063 KiB**，提示按 DevTools 实际结果核对 2,048 KiB 限额。预检的源码/配置检查通过，实际编译 Upload 包体仍待验，不能把原始源码计数当作实际包体。

[确切回执](https://github.com/NoctisBaguette/bird-assistant/blob/main/docs/PUBLICATION-0.4.110.json) · [来源证明](https://github.com/NoctisBaguette/bird-assistant/blob/main/docs/SOURCE-TREE-PROOF-0.4.110.json) · [受控压力原始数值](https://github.com/NoctisBaguette/bird-assistant/blob/main/docs/testing/CAMERA-PRESSURE-0.4.110.json) · [草稿 PR69](https://github.com/bird-assistant/bird-assistant/pull/69)

## 现有团队仓库检查命令

保留原件、AppID 和本机配置；实际切换 DevTools 工程前保留便携渲染工程的手帐/媒体备份。

```powershell
& {
    $ErrorActionPreference = 'Stop'
    function Bird-Git { & git @args; if ($LASTEXITCODE -ne 0) { throw 'Git失败；保留现有工作区。' } }
    $birdRoot = Bird-Git rev-parse --show-toplevel
    Set-Location $birdRoot
    if (@(Bird-Git status --porcelain).Count -gt 0) { throw '本机有修改，保留它们；不要reset/clean。' }
    Bird-Git fetch https://github.com/NoctisBaguette/bird-assistant.git fix/client-delivery-0.4.110-20261212
    Bird-Git switch --detach FETCH_HEAD
    if ((Bird-Git rev-parse HEAD) -ne 'c4a800e349c38c3c95dbd88b9d6821edd1da3eb2') { throw '源码SHA不符；停止。' }
    Set-Location (Join-Path $birdRoot 'miniprogram')
    if ((node -p "require('./package.json').version") -ne '0.4.110' -or $LASTEXITCODE -ne 0) { throw '应为0.4.110。' }
    npm ci
    if ($LASTEXITCODE -ne 0) { throw '安装失败。' }
    foreach ($birdTask in @('setup','verify','preflight')) { npm run $birdTask; if ($LASTEXITCODE -ne 0) { throw "$birdTask 失败。" } }
    node -e "const c=require('./project.config.json');process.exit(/^wx[0-9a-f]{16}$/.test(c.appid||'')?0:1)"
    if ($LASTEXITCODE -ne 0) { throw '保留原有配置；Upload需要真实AppID。' }
    Write-Host '0.4.110源码检查完成；继续完整Compile、包体分析和关键真机检查；尚未Upload。'
}
```

成功条件是精确 SHA、0.4.110、setup/verify/preflight 通过、原配置和原件保留。随后完整 Compile 和实际包体分析，再用 15–20 分钟检查：

1. 平移取景，识别关/开；快速/等候、面板展开/收起、缩放。
2. 原图快门及前后片段、长按录像、关闭重开、后台返回后再次拍摄；留意“片段取样暂不可用”和“相机片段暂未返回”。
3. 自有可丢弃图/音/视频导入播放，观察/手帐保存重开，以及小副本备份恢复。
4. 无关键阻塞后尽早 Upload 0.4.110 并设置体验版本，让队友继续录屏和反馈。记录精确版本/SHA、机型、系统、微信/基础库和停止诊断。

暂定用户截止为 **12 月 12 日 13:00 北京时间**，并非课程官方截止。R1048 仍 PARTIAL/真机开放；R1095/R1106 全应用审查、原 48 项和全部历史门槛保留。手帐/论坛为下一轮重点，随后地图/资料库/账号/恢复及反馈修复，最终稳定和提交。下一编号 **R1129**。本轮未合并、部署或代为 Upload。
