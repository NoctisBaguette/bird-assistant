# 当前交接 — 0.4.111；0.4.112 集成待完成

## 12 月 12 日状态核对

- 当前已发布候选仍为 **0.4.111**，精确源码 `305250380541e303c55d97b6a6dbb9448f1a2704`；[草稿 PR69](https://github.com/bird-assistant/bird-assistant/pull/69)仍开放，客户端及后端 Actions 检查通过。
- 团队提案已提供：[fix/local-live-recognition-20261212](https://github.com/bird-assistant/bird-assistant/tree/fix/local-live-recognition-20261212)，精确提交 `36f11e30f3de8eeaa706c6d17d7fb1236687085e`，含相机采样/worker 编码及后端识别改动。
- 本次检查未找到已发布的 **0.4.112** 提交、冻结或对应 CI；不得把尚待恢复/重建的组合版本标为已交付。
- 下一步比较并整合该提案与 0.4.111 的采样限频、监听器清理、会话所有权及原图快门。核查分辨率/质量取舍，补 worker 被杀、超时、取消、晚回调和缓冲区转移后的回退测试；保留团队现有纸张打包范围及历史素材来源。
- 新组合版本须重新验证、完成精确 Linux/Windows CRLF CI 后再冻结并提供命令。真机取景流畅、完整 Compile/实际包体、体验 Upload 和部署仍待独立证据。
- 全应用分区审查仍继续：手帐/编辑/阅读/AI/导出与论坛/消息/群聊，再推进发现/地图/资料库/行程及账号/恢复；原48项、R系列与交互清单保留。数量不是通过覆盖。
- 原暂定 12 月 12 日 13:00 北京时间的工作目标已过；它不是官方课程截止，未设置新的截止时间。

本次只更新交接文档，不改变运行源码、PR69 状态或后端部署。

---

## 保留的 0.4.111 交付说明与命令

R1129 修复 setup 把三张较小的已交付 PNG 换回旧编码、使工程变脏的问题。历史来源不改，生产 PNG 不改；相机逻辑仍是 0.4.110，只更新显示版本。

[交付说明](client-delivery-0.4.111-20261212.md) · [精确源码/CI回执](PUBLICATION-0.4.111.json) · [来源证明](SOURCE-TREE-PROOF-0.4.111.json) · [草稿PR69](https://github.com/bird-assistant/bird-assistant/pull/69)

## 现有团队工程命令

精确源码 `305250380541e303c55d97b6a6dbb9448f1a2704`，0.4.111，别名 `fix/client-delivery-0.4.111-20261212`。从现有团队仓库执行；保留 AppID/私有配置、原件及实际切换工程前的便携工程备份。有本机修改时先保留/检查；本命令不会清空修改。

```powershell
& {
    $ErrorActionPreference = 'Stop'
    function Bird-Git { & git @args; if ($LASTEXITCODE -ne 0) { throw 'Git失败；保留现有工作区。' } }
    $birdRoot = Bird-Git rev-parse --show-toplevel
    Set-Location $birdRoot
    if (@(Bird-Git status --porcelain).Count -gt 0) { throw '保留本机修改；先查看状态，不要reset/clean。' }
    Bird-Git fetch https://github.com/NoctisBaguette/bird-assistant.git fix/client-delivery-0.4.111-20261212
    Bird-Git switch --detach FETCH_HEAD
    if ((Bird-Git rev-parse HEAD) -ne '305250380541e303c55d97b6a6dbb9448f1a2704') { throw '源码SHA不符。' }
    Set-Location (Join-Path $birdRoot 'miniprogram')
    if ((node -p "require('./package.json').version") -ne '0.4.111' -or $LASTEXITCODE -ne 0) { throw '应为0.4.111。' }
    npm ci
    if ($LASTEXITCODE -ne 0) { throw '安装失败。' }
    foreach ($birdTask in @('setup','verify','preflight')) { npm run $birdTask; if ($LASTEXITCODE -ne 0) { throw "$birdTask 失败。" } }
    if (@(Bird-Git status --porcelain).Count -gt 0) { throw 'setup后出现修改；保留并检查。' }
    node -e "const c=require('./project.config.json');process.exit(/^wx[0-9a-f]{16}$/.test(c.appid||'')?0:1)"
    if ($LASTEXITCODE -ne 0) { throw '保留原配置；Upload需要真实AppID。' }
    Write-Host '0.4.111源码检查完成；继续完整Compile/包体分析与关键真机检查。'
}
```

成功条件：精确 SHA/版本、setup/verify/preflight 通过且 Git 状态干净，原配置/原件保留。随后完整 Compile 和实际包体分析。团队原有 alternate-paper 排除与清理范围已保留，和私有工程的纸张分包配置不同。

先做 15–20 分钟：相机识别关/开平移、快速/等候/面板/缩放、原图快门与前后片段、长按录像、关闭重开/后台返回后再次拍摄；然后媒体导入播放、观察/手帐保存重开和小副本恢复。无关键阻塞后尽早 Upload 0.4.111 并设置体验版本，记录版本/SHA、机型、系统、微信/基础库及停止诊断。

6 条共用回归及 1 条团队打包范围回归通过；确切快照 Linux/Windows、云SDK、后端及受控压力见回执。受控帧回调数不是手机 FPS，Compile/实际Upload/真机流畅仍待验。原先用户暂定目标为 12 月 12 日 13:00 北京时间，不是官方课程截止；当前先解除更新阻塞并取得真机结果。

下一轮仍为手帐/编辑/阅读/AI/导出与论坛/回复/消息/群聊，再推进发现/地图/资料库/行程、账号/设置/恢复及反馈阻塞。每部分覆盖正常/边界/逆操作/中断/失败、压力/性能及明暗/短窗口独立看图。全应用队列数量不是完成覆盖。R1048/R1095/R1106 与所有原生/提供方/部署门槛开放；[原48项和全部历史](../miniprogram/docs/REMAINING-WORK.md)保留。团队提案已提供，精确提交见上；组合版本发布待完成。下一 R1130。main 仅文档，未合并、部署或 Upload。
