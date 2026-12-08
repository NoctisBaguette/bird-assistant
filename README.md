> 最新源码 **0.4.90**：现有视觉及交互恢复，[PR58](https://github.com/bird-assistant/bird-assistant/pull/58)开放且当前合并测试客户端CI通过。私有1551／团队1553测试、28新回归、3104受控源码观察。[当前交接](docs/DEV-STATE.md) · [本轮交付](docs/client-delivery-0.4.90-20261208.md) · [精确回执](docs/PUBLICATION-0.4.90.json)。本fork的main仅README／根docs更新，保留67个非文档blob；真机／托管／真实模型／合并／Upload仍待验收。

## 历史公告（保留原文）

> 最新源码 **0.4.89**：[PR58](https://github.com/bird-assistant/bird-assistant/pull/58)开放且当前合并测试客户端CI通过；35界面／33组件的参考与源码视觉交互复查完成，私有1523／团队1525测试。[当前交接](docs/DEV-STATE.md) · [本轮交付](docs/client-delivery-0.4.89-20261207.md) · [精确回执](docs/PUBLICATION-0.4.89.json)。本fork的main仅更新README／根docs，保留67个非文档blob；真机／部署／模型质量／合并／Upload仍待验收。

## 历史公告（保留原文）

> 最新候选源码 **0.4.88**：[当前状态／后续](docs/DEV-STATE.md) · [精确回执](docs/PUBLICATION-0.4.88.json)。修正后当前提交三项CI通过。main仅文档，保留旧运行代码；真机／部署／审核合并／体验Upload仍待验收。

> 最新候选源码 **0.4.87**；[当前状态／后续](docs/DEV-STATE.md) · [发布与CI回执](docs/PUBLICATION-0.4.87.json)。main仅更新文档，保留旧运行代码；请通过PR57候选别名取得.87。真机／部署／合并／体验上传仍待验收，暂缓本地下载。

> **0.4.86源码已发布并通过当前头三项CI。** 逐帧图声对照、素材绑定、本机原件／报告保护；保留整本H5、原稿同步与多媒体工作台。[本轮交付](docs/client-delivery-0.4.86-20261207.md) · [精确回执](docs/PUBLICATION-0.4.86.json) · [PR57](https://github.com/bird-assistant/bird-assistant/pull/57)。main本次仅更新文档，运行时代码未推广；真实部署／真机／模型质量／合并／Upload仍待验。

> 最新候选 **0.4.85**：[当前交接与CI](docs/DEV-STATE.md) · [交付范围](docs/client-delivery-0.4.85-20261207.md) · [上游PR57](https://github.com/bird-assistant/bird-assistant/pull/57)。完整候选在版本分支；本次主分支仅更新文档索引，保留既有代码。

# bird-assistant
2026软工项目组！做一个观鸟助手

感谢大家参与观鸟助手项目的开发！我是组长刘景程。

以下是一些公告，会不时更新：

1:项目统一使用github管理，微信群则用于临时沟通和提醒、约时间，希望大家不要错过相关消息。云文档暂时都放在/docs下，有需要再用腾讯文档之类的工具

2:我会创建issue，然后在Projects下的看板中发布（当然也可以在Issues直接看到）。包括但不限于：产品调研；需求分析；具体功能（前后端）；测试；部署；写文档。我会指派issue的负责人，给出截止时间，具体要干什么，如果对issue有疑问直接v我。

3:每次完成任务更新一下看板状态和文档，大家主动维护文档，可以自由添加修改（最好不要删除）云文档。看板状态从TODO：还没做，In Progress：在做了，In Review：做完了还没审，Done：结了；如果进度卡住在看板上注明并联系我，然后找其他组员或者我协助。

4:代码分支：任何人都不要直接在 main 上开发，也不要直接向 main 强制推送代码。main分支是保存核验过的代码的。

开始新任务前：
- 更新本地 main；
- 从最新 main 创建任务分支；
- 在任务分支中开发；
- 完成后发起 Pull Request；
- 评审和自动检查通过后再合并。

推荐分支命名统一为：
- 新功能：feat/Issue编号-简短名称
- Bug 修复：fix/Issue编号-简短名称
- 文档：docs/Issue编号-简短名称
- 技术实验：spike/Issue编号-简短名称
- 重构：refactor/Issue编号-简短名称

commit也建议添加以上前缀

5:PR审阅：每次提交一个PR一定要在本地做好测试再交，自己写好测试程序，然后把测试的详情结果也交上来。开会的时候商量一下谁来审阅PR，审阅PR到底是严格重复测试一遍还是看两眼给过，详细内容留待讨论。发现bug提交成issue并更新看板

6:暂定每周开一次线上短会交流迭代情况，我会做会议纪要留档。具体要做怎么样的观鸟助手还没有清晰的认知，在会上我们要详细讨论。

7:其他：修改别人负责的模块前，先通知相关负责人；工作量明显不平衡时及时联系我；代码、调研、设计、测试、评审、部署和文档都属于项目贡献；不要把敏感信息，比如apikey、密码、.env文件、令牌提交到仓库中。
