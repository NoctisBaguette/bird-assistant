# 0.4.100 源码已发布，团队PR待授权

当前源码 `0a59578ae5db3af832486d07e9fcbc87279f1a52`。[交付](docs/client-delivery-0.4.100-20261210.md) · [同帧实际源码对比](docs/design/identification-0.4.100/README.md) · [当前交接](docs/DEV-STATE.md) · [精确发布状态](docs/PUBLICATION-0.4.100.json)。

团队PR尚未创建，待所有者明确授权；当前提交尚无上游PR CI，旧CI不作为本轮结果。保留队友有效后端回滚和鸟声／压缩；未自动合并、部署或Upload。自有main仅README／根docs，运行源码在版本分支。暂不要求本机测试；R1026与真机／供应商验收仍开放。

以下保留上一检查点信息。

# 羽迹 Bird Assistant — 0.4.99 识别源码检查点

修复识别后工具框高度不更新、详情内容遮挡、嵌套滚动和短横屏帮助入口；快门独立显示。当前目标优先于旧丢失预测。真实 CPU 复现的 ByteTrack IoU/置信度重复门槛已在源码修复，附独立补丁，未覆盖队友有效回滚或部署。

[当前交接](docs/DEV-STATE.md) · [精确源码/CI/冻结指针](docs/PUBLICATION-0.4.99.json) · [交付说明](docs/client-delivery-0.4.99-20261209.md) · [实际源码截图](docs/design/identification-0.4.99/README.md) · [PR #63](https://github.com/bird-assistant/bird-assistant/pull/63)。

私仓 1845 / 团队 1848 测试、本地后端 1038 通过/3跳过；准确提交的三项 CI 通过，PR 待评审。288 个识别动作源投影状态与额外 120 个静态状态完成复核；受控同 JPEG 回放丢失预测 12→0，检测帧数不变，不代表通用准确率、自然运动、线上 AI 或真机验收。

保留上游鸟声/压缩六文件原字节。12 月 11 日开发就绪、13 日比赛提交，时刻未知；识别优先，暂缓大范围美化/适配扩展。R978/R979/R1011 与真实服务/更广泛问题仍开放。未要求新的用户本机测试，未由代理合并、部署或 Upload。

本自有 fork MAIN 仅 README/根 docs；运行源码请用回执中的版本分支。原稿、配置、许可、字体差异、冻结发布及原48/全部R历史保留，下一项 R1019。[上一版 README](docs/history/README-0.4.98.md)。
