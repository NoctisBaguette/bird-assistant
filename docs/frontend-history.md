# 羽迹前端开发历史

核对基准为 2027 年 1 月 3 日的 [团队交付快照 6e031e65](https://github.com/bird-assistant/bird-assistant/tree/6e031e652d2ba75c3b95056295736a9559bd16a4)。源码、安装与验收请看团队的 [deploy 分支](https://github.com/bird-assistant/bird-assistant/tree/deploy)。本页用于回看微信小程序与 Android 客户端的开发过程。

## 从具体问题看修改

| 问题 | 当时的记录 | 后续核对 |
| --- | --- | --- |
| 识别结果展开后被遮挡 | [详情和快门共用的空间](https://github.com/bird-assistant/bird-assistant/blob/6e031e652d2ba75c3b95056295736a9559bd16a4/docs/client-delivery-0.4.99-20261209.md#L3) | [识别候选与未知状态](https://github.com/bird-assistant/bird-assistant/blob/6e031e652d2ba75c3b95056295736a9559bd16a4/docs/client-delivery-0.4.102-20261210.md#L13-L15) |
| 论坛读者看不到原手帐的页码 | [手机录屏复盘，第二段 05:46](https://github.com/bird-assistant/bird-assistant/blob/6e031e652d2ba75c3b95056295736a9559bd16a4/docs/recordings-0.4.134/README.md#L19) | [分开复测单页和混合素材](https://github.com/bird-assistant/bird-assistant/blob/6e031e652d2ba75c3b95056295736a9559bd16a4/docs/recordings-0.4.135/README.md#L13) |
| 换设备时能否带走一本只读手帐的书签 | [0.5.29 功能对照](https://github.com/bird-assistant/bird-assistant/blob/982a2ca03c0b5f05bc5e52708c934ee4e20af557/android/evidence/field/routes.md#L79-L82) | [阅读资料的导出和恢复](https://github.com/bird-assistant/bird-assistant/blob/6e031e652d2ba75c3b95056295736a9559bd16a4/android/tests/ReadingProbe.java#L33-L55) |
| 变焦滑到 1.9 倍时应保留 2 倍快捷档 | [0.5.43 修订](https://github.com/bird-assistant/bird-assistant/commit/63d2f8a9ada2c668ea8d1c9df3fdb117ab59090f) | [固定档位和淡出测试](https://github.com/bird-assistant/bird-assistant/blob/6e031e652d2ba75c3b95056295736a9559bd16a4/android/tests/LensScaleTest.java#L12-L35) |

## 已在团队交付分支的记录

团队交付快照可追溯到 550 个提交，其中 437 个由 GitHub 关联到 [NoctisBaguette](https://github.com/bird-assistant/bird-assistant/commits/6e031e652d2ba75c3b95056295736a9559bd16a4/?author=NoctisBaguette)，包含开发、文档和合并记录。该账号发起的 [55 个团队 PR](https://github.com/bird-assistant/bird-assistant/pulls?q=is%3Apr+author%3ANoctisBaguette) 中，50 个已合并，5 个关闭时未合并。已合并的 PR 中有 41 个保留了原分支的末次提交。例如 [PR #86 的五个原始提交](https://github.com/bird-assistant/bird-assistant/pull/86/commits) 均在交付快照中。

## 已合并工作对应的 36 个原始提交

其余 9 个已合并 PR 在团队分支上各有一个不同编号的单父提交。下表把原始记录与合入结果配对。除 #10 外，另外 8 组的 Git 文件树一致。#10 合入前团队已并入 #9，逐文件核对的 6 份竞品调研文件均相同。

| 日期 | 主题 | 原始提交数 | 最后一次提交 | 对应记录 |
| --- | --- | ---: | --- | --- |
| 10-23 | 用户故事和交互原型 | 2 | [a1a30dcb](https://github.com/NoctisBaguette/bird-assistant/commit/a1a30dcba0867a6a610699d50e1547a09f98f535) | [#9](https://github.com/bird-assistant/bird-assistant/pull/9) · [合入版本](https://github.com/bird-assistant/bird-assistant/commit/b76ab0baebc68b41627428669c242526280aaba6) |
| 10-23 | 竞品调研 | 2 | [24c38953](https://github.com/NoctisBaguette/bird-assistant/commit/24c38953505a9d855e2aeab5e4d7d46d6533f3d2) | [#10](https://github.com/bird-assistant/bird-assistant/pull/10) · [合入版本](https://github.com/bird-assistant/bird-assistant/commit/b9dde3a1cad77a46e9db5f9ad6fdb9076a683698) |
| 11-18 | 原生小程序初版交接 | 1 | [5251d83f](https://github.com/NoctisBaguette/bird-assistant/commit/5251d83f363e85b504400b21cbabaf409cf34ba7) | [#21](https://github.com/bird-assistant/bird-assistant/pull/21) · [合入版本](https://github.com/bird-assistant/bird-assistant/commit/d587b32c9a6155aef11924c2e4a6f7cb87a02e86) |
| 11-20 | 手帐布局与识别入口 | 1 | [20f66aa6](https://github.com/NoctisBaguette/bird-assistant/commit/20f66aa6ac5cb7e7fd3d147abd57a23aadfe676e) | [#22](https://github.com/bird-assistant/bird-assistant/pull/22) · [合入版本](https://github.com/bird-assistant/bird-assistant/commit/ec4761b43d5d68710799917993797cb260555d16) |
| 11-24 至 11-25 | 多素材识别、手帐和出行 0.4.6 | 15 | [5697e15f](https://github.com/NoctisBaguette/bird-assistant/commit/5697e15f3a5363541ed014236e2b1a06aa857dbe) | [#24](https://github.com/bird-assistant/bird-assistant/pull/24) · [合入版本](https://github.com/bird-assistant/bird-assistant/commit/31617dbd56994435f08988e1cfac42bb0f24f190) |
| 11-27 | 小程序体验版 0.4.13 | 1 | [73d3fd22](https://github.com/NoctisBaguette/bird-assistant/commit/73d3fd22b1e12c2e77197d25dcb5633ee84290f9) | [#26](https://github.com/bird-assistant/bird-assistant/pull/26) · [合入版本](https://github.com/bird-assistant/bird-assistant/commit/36c3e34212dc57bed6d041255352c06800cdc109) |
| 12-09 至 12-10 | 识别结果、音频和手帐 0.4.98–0.4.102 | 6 | [6b6e7757](https://github.com/NoctisBaguette/bird-assistant/commit/6b6e775780d1fdda39c922a175f19e531f8a3307) | [#66](https://github.com/bird-assistant/bird-assistant/pull/66) · [合入版本](https://github.com/bird-assistant/bird-assistant/commit/546bf50020ad2c5f4857b50d4778140ede7b4971) |
| 12-11 | 素材、键盘和视觉复查 0.4.103–0.4.107 | 7 | [33fadf09](https://github.com/NoctisBaguette/bird-assistant/commit/33fadf09505f604d0877323567e315dfd6c8e788) | [#67](https://github.com/bird-assistant/bird-assistant/pull/67) · [合入版本](https://github.com/bird-assistant/bird-assistant/commit/829013e1e34310de5b0dfe92fa9fd11439842242) |
| 12-11 | 实时取景与上传 0.4.108 | 1 | [2c39f25c](https://github.com/NoctisBaguette/bird-assistant/commit/2c39f25c6cd174a4340f40dad1e2da23429d46e6) | [#68](https://github.com/bird-assistant/bird-assistant/pull/68) · [合入版本](https://github.com/bird-assistant/bird-assistant/commit/7d17503a76219286cfc09be201c60c810eaad961) |

## 其余 79 个阶段提交

以下记录包含原型、试验、交接文档和未合并的分支。表格按原始提交编号去重。某些调整后来可能以其他版本交付，请以团队 PR 和交付文件为准。

| 日期 | 主题 | 原始提交数 | 最后一次提交 | 对应记录 |
| --- | --- | ---: | --- | --- |
| 10-29 至 10-30 | 手帐、识别、地图交互原型 | 11 | [582114fb](https://github.com/NoctisBaguette/bird-assistant/commit/582114fb8f65ff1a6f50def1e7b9772541237ab2) | 个人分支的阶段记录 |
| 11-26 至 11-27 | 草稿、发帖与照片写作试验 0.4.7–0.4.13 | 13 | [2feb6ec8](https://github.com/NoctisBaguette/bird-assistant/commit/2feb6ec82508a3a4697b649b616774c07dfeec88) | 个人分支的阶段记录 |
| 11-29 | 界面配色与工程清理 | 2 | [0166b518](https://github.com/NoctisBaguette/bird-assistant/commit/0166b51884d8b478a735ceda6391975df8d1b21c) | [#33](https://github.com/bird-assistant/bird-assistant/pull/33) 已关闭，未合并 |
| 12-03 | 联网找鸟与地点资料 | 1 | [1adec1a2](https://github.com/NoctisBaguette/bird-assistant/commit/1adec1a2f621a2a2b75e8d02a9d1c1a222242efa) | 个人分支的阶段记录 |
| 12-03 | 管理端日历影像库 | 1 | [4da22d60](https://github.com/NoctisBaguette/bird-assistant/commit/4da22d604f3e8ae1bc631f9b48d86edbddddfcdf) | 个人分支的阶段记录 |
| 12-07 至 12-13 | 源码交接、验证记录与阶段说明 | 45 | [0f1d0527](https://github.com/NoctisBaguette/bird-assistant/commit/0f1d0527eb5c10b282c45e1dca87d0ca234b251e) | 个人分支的文档与验证记录 |
| 12-29 | Android 0.5.24 的手帐与识别试验 | 6 | [0ffcf06d](https://github.com/NoctisBaguette/bird-assistant/commit/0ffcf06dd9e3d4c4ef226c62fac3720de4fe4a2f) | 个人分支的阶段记录 |

## 如何复核

以同一时刻公开分支的历史为准，沿每个提交的全部父节点回溯。只保留公开开发分支中交付快照尚未包含的提交编号，按已合并 PR 的来源分组。历史中的 115 个提交均保留原作者、时间和父节点。合入同一工作的不同编号有重叠，不能据此推算新增功能数或个人工作量。

<details>
<summary>按阶段查看 115 个原始提交的逐条链接</summary>

**用户故事和交互原型**

[32654ff2](https://github.com/NoctisBaguette/bird-assistant/commit/32654ff2f1df0a8333a051f1c8174150ec78f3d5) · [a1a30dcb](https://github.com/NoctisBaguette/bird-assistant/commit/a1a30dcba0867a6a610699d50e1547a09f98f535)

**竞品调研**

[c79cb8e5](https://github.com/NoctisBaguette/bird-assistant/commit/c79cb8e57423d8d62f25fec5301e3dadf8cb9796) · [24c38953](https://github.com/NoctisBaguette/bird-assistant/commit/24c38953505a9d855e2aeab5e4d7d46d6533f3d2)

**手帐、识别、地图交互原型**

[6e9ecbbf](https://github.com/NoctisBaguette/bird-assistant/commit/6e9ecbbf73a379579008cd681c4438257142ac05) · [4a2aceb7](https://github.com/NoctisBaguette/bird-assistant/commit/4a2aceb7f2ba9a3216c4f977431694b600d54daa) · [ea3689ac](https://github.com/NoctisBaguette/bird-assistant/commit/ea3689aca0a4abe053ff445aa61956166a5384e4) · [eac0cbbb](https://github.com/NoctisBaguette/bird-assistant/commit/eac0cbbb1b793d7dd7e6a8407dc963248bff3e6d) · [015e7e29](https://github.com/NoctisBaguette/bird-assistant/commit/015e7e290e2a6e1ef5b0017552463ba924fabc63) · [206b0957](https://github.com/NoctisBaguette/bird-assistant/commit/206b09574a82285b59b1f42b24914f8860caf1df) · [794a90e0](https://github.com/NoctisBaguette/bird-assistant/commit/794a90e0df135beb70c26bb1d15e58b74e50e4b4) · [040d4e1a](https://github.com/NoctisBaguette/bird-assistant/commit/040d4e1ae1f2106a860b8e1683f3206ba4b749c5) · [748c09d7](https://github.com/NoctisBaguette/bird-assistant/commit/748c09d78e6bd502cfff1e9afe9a09ca3baeed4d) · [06a2735f](https://github.com/NoctisBaguette/bird-assistant/commit/06a2735f277046da5048403d7a7cc2639e88609f) · [582114fb](https://github.com/NoctisBaguette/bird-assistant/commit/582114fb8f65ff1a6f50def1e7b9772541237ab2)

**原生小程序初版交接**

[5251d83f](https://github.com/NoctisBaguette/bird-assistant/commit/5251d83f363e85b504400b21cbabaf409cf34ba7)

**手帐布局与识别入口**

[20f66aa6](https://github.com/NoctisBaguette/bird-assistant/commit/20f66aa6ac5cb7e7fd3d147abd57a23aadfe676e)

**多素材识别、手帐和出行 0.4.6**

[8fb151f5](https://github.com/NoctisBaguette/bird-assistant/commit/8fb151f5fa5f87aa2fdb765006fe043565788fc2) · [61e451f9](https://github.com/NoctisBaguette/bird-assistant/commit/61e451f9007c7447834e919fe1f9cea3fa2571ec) · [79d40e3d](https://github.com/NoctisBaguette/bird-assistant/commit/79d40e3d251788ba768e39412b8c958fd9901872) · [f2a74e4d](https://github.com/NoctisBaguette/bird-assistant/commit/f2a74e4d5c00dd11e710ab5557f5f68ec92770c6) · [7d1cf84d](https://github.com/NoctisBaguette/bird-assistant/commit/7d1cf84df3409a51dc907c07079b199c9b4e547a) · [d91f75ec](https://github.com/NoctisBaguette/bird-assistant/commit/d91f75ecb1d9eb80118d3e78f77b750c89a992c7) · [326644f6](https://github.com/NoctisBaguette/bird-assistant/commit/326644f63b6b897af5e1e470972a24c2683b0904) · [e1b131c7](https://github.com/NoctisBaguette/bird-assistant/commit/e1b131c7e2aaed286c8d5599d23633d9753050c6) · [6572d984](https://github.com/NoctisBaguette/bird-assistant/commit/6572d984a5f114cb0b93111b27ce5820e2a48689) · [55ff9611](https://github.com/NoctisBaguette/bird-assistant/commit/55ff9611720f04cc17e20342208c0acd63f914a5) · [7988df1f](https://github.com/NoctisBaguette/bird-assistant/commit/7988df1f46b5d6e7ab9a2e81b5883f4cba5e75c9) · [565b5ef3](https://github.com/NoctisBaguette/bird-assistant/commit/565b5ef3e6b33252f358fc7e295954a1854b7fc8) · [9c5e05f7](https://github.com/NoctisBaguette/bird-assistant/commit/9c5e05f71b5be39adb1ac217c0fb646f77befbb2) · [f1ab2582](https://github.com/NoctisBaguette/bird-assistant/commit/f1ab25829a572f895310f4b27f55ce4b9553c779) · [5697e15f](https://github.com/NoctisBaguette/bird-assistant/commit/5697e15f3a5363541ed014236e2b1a06aa857dbe)

**草稿、发帖与照片写作试验 0.4.7–0.4.13**

[2816e536](https://github.com/NoctisBaguette/bird-assistant/commit/2816e5361a8965d38befa2fb1d75a30b814900a1) · [66f4c9fb](https://github.com/NoctisBaguette/bird-assistant/commit/66f4c9fb530ae4a49b00d253e60356bbd243d380) · [35b1ea46](https://github.com/NoctisBaguette/bird-assistant/commit/35b1ea4690f2092eedc0e4507248878e7112025d) · [5aa3ce87](https://github.com/NoctisBaguette/bird-assistant/commit/5aa3ce87c5e6eaf7f491f55c24b14681b8da564f) · [c085235c](https://github.com/NoctisBaguette/bird-assistant/commit/c085235c33d30202a3052ffdcf97a04f61256c3b) · [838a49df](https://github.com/NoctisBaguette/bird-assistant/commit/838a49dff66b97a446fcc0465792a6a799f8159b) · [1dc692ec](https://github.com/NoctisBaguette/bird-assistant/commit/1dc692ecb312dddf578e051baffb54aee4cc97eb) · [866e315c](https://github.com/NoctisBaguette/bird-assistant/commit/866e315cb3d8a7eb73a369e6fbb532edee0d3e0b) · [c3762672](https://github.com/NoctisBaguette/bird-assistant/commit/c376267288e14a88e8be8d9ceaa8865c4caa5ba8) · [dad43f50](https://github.com/NoctisBaguette/bird-assistant/commit/dad43f5058dba789f6ea9ab5717b65795322aea6) · [3a8b8dc6](https://github.com/NoctisBaguette/bird-assistant/commit/3a8b8dc60270e99d9f74ee72ea6f588956c1f12f) · [548f16fa](https://github.com/NoctisBaguette/bird-assistant/commit/548f16fa9e9f126a366ab4f9b3f7898173b21398) · [2feb6ec8](https://github.com/NoctisBaguette/bird-assistant/commit/2feb6ec82508a3a4697b649b616774c07dfeec88)

**小程序体验版 0.4.13**

[73d3fd22](https://github.com/NoctisBaguette/bird-assistant/commit/73d3fd22b1e12c2e77197d25dcb5633ee84290f9)

**界面配色与工程清理**

[d78d8db8](https://github.com/NoctisBaguette/bird-assistant/commit/d78d8db82880a85c05311a5a2140f4f8c4f5ae28) · [0166b518](https://github.com/NoctisBaguette/bird-assistant/commit/0166b51884d8b478a735ceda6391975df8d1b21c)

**联网找鸟与地点资料**

[1adec1a2](https://github.com/NoctisBaguette/bird-assistant/commit/1adec1a2f621a2a2b75e8d02a9d1c1a222242efa)

**管理端日历影像库**

[4da22d60](https://github.com/NoctisBaguette/bird-assistant/commit/4da22d604f3e8ae1bc631f9b48d86edbddddfcdf)

**源码交接、验证记录与阶段说明**

[a73b4a66](https://github.com/NoctisBaguette/bird-assistant/commit/a73b4a66bfb0b5bf6671cec288aab3649444909a) · [04737f15](https://github.com/NoctisBaguette/bird-assistant/commit/04737f151e2bedba46cc404d161a8afa4e5abdfd) · [be576080](https://github.com/NoctisBaguette/bird-assistant/commit/be576080efc9f43a2d8c1df843750b0af0753b3b) · [cab58fa8](https://github.com/NoctisBaguette/bird-assistant/commit/cab58fa8ae876bf46f5c76e2b4eedeed6ff88654) · [a4584a06](https://github.com/NoctisBaguette/bird-assistant/commit/a4584a067b3dd15cd8b27af3bba8ba00286b6952) · [526fed86](https://github.com/NoctisBaguette/bird-assistant/commit/526fed86f9b205eb32ed1803dcdb8eb2d87e2526) · [9809b821](https://github.com/NoctisBaguette/bird-assistant/commit/9809b82117f11a9888fe7c622ab7085620f5a627) · [684a2fbf](https://github.com/NoctisBaguette/bird-assistant/commit/684a2fbffc1960ee7b180a0157137cf25e69ddd8) · [b19a0934](https://github.com/NoctisBaguette/bird-assistant/commit/b19a0934c5e31a0e97998a332ca2592ff5d718fa) · [b5c78a03](https://github.com/NoctisBaguette/bird-assistant/commit/b5c78a03b76291278fe66311c8da2a360c6dde3a) · [53fb6abb](https://github.com/NoctisBaguette/bird-assistant/commit/53fb6abb75fa22ca12709c622847c2f6081d769c) · [9841667d](https://github.com/NoctisBaguette/bird-assistant/commit/9841667d0b11fae6942220f6989c0a74d5b77ace) · [5a9dc67d](https://github.com/NoctisBaguette/bird-assistant/commit/5a9dc67dfbcc0c7735312562e236f19b85fa5c1f) · [28f9bf67](https://github.com/NoctisBaguette/bird-assistant/commit/28f9bf675d988b005f1739563903bb3e9c9d9dc8) · [b737b6a6](https://github.com/NoctisBaguette/bird-assistant/commit/b737b6a6388ca485db20f573b7039298c6f40d05) · [3c1aa0e3](https://github.com/NoctisBaguette/bird-assistant/commit/3c1aa0e3dffd2e697eb493e1d511a413db583b46) · [e3f4ef5a](https://github.com/NoctisBaguette/bird-assistant/commit/e3f4ef5aa06254aeb4f2f84826cd3342321c74c4) · [4f438e64](https://github.com/NoctisBaguette/bird-assistant/commit/4f438e645f2661acc0b7f4b44433441d85bafd81) · [24f39eb9](https://github.com/NoctisBaguette/bird-assistant/commit/24f39eb961f044de6bf4c001ce6ff9f1b168c341) · [30e03588](https://github.com/NoctisBaguette/bird-assistant/commit/30e03588d54e6769e7b5526575e9b7351c04f53e) · [a3ed2325](https://github.com/NoctisBaguette/bird-assistant/commit/a3ed232529df0dbdf5a74e7e5e4a49e7cc6b2471) · [9af0138a](https://github.com/NoctisBaguette/bird-assistant/commit/9af0138ac5dcf1c8bcf6124bb924530dff05c37a) · [f4effa5a](https://github.com/NoctisBaguette/bird-assistant/commit/f4effa5a089637191fa814593861e6ffeb2be01c) · [57d808bd](https://github.com/NoctisBaguette/bird-assistant/commit/57d808bd87ed194b1350b9fde1d9f667336a90ea) · [981a5c1d](https://github.com/NoctisBaguette/bird-assistant/commit/981a5c1dce0611b814bc19774bcc72dd9ae5ad57) · [2df76e7e](https://github.com/NoctisBaguette/bird-assistant/commit/2df76e7e4a1883400ab188b2d14f36d563faf711) · [8dafc801](https://github.com/NoctisBaguette/bird-assistant/commit/8dafc801a50e58693cb9b20068422dc10a5a70f5) · [d091c25f](https://github.com/NoctisBaguette/bird-assistant/commit/d091c25f8f7a1acf04dec1b948a0c8935c138fe8) · [b441083d](https://github.com/NoctisBaguette/bird-assistant/commit/b441083d8351bd204d03bfab58c14a35dd0e2734) · [e6e97b3a](https://github.com/NoctisBaguette/bird-assistant/commit/e6e97b3abfaef327951dea17d72e3876eef6df72) · [41b047cb](https://github.com/NoctisBaguette/bird-assistant/commit/41b047cbbc2fa136f5e69676cc5e35e286516aac) · [0e761cb0](https://github.com/NoctisBaguette/bird-assistant/commit/0e761cb0756c66f8a2c2df89241b4453256760cd) · [e19c9e8e](https://github.com/NoctisBaguette/bird-assistant/commit/e19c9e8ef9ee840b9825587edc94b80aa23f56ca) · [7d8f5378](https://github.com/NoctisBaguette/bird-assistant/commit/7d8f53789db54bf6fd61af2ea5e837f3e8b67458) · [c2b03131](https://github.com/NoctisBaguette/bird-assistant/commit/c2b03131585aa45ee2f2999b00174d405539964d) · [350992a7](https://github.com/NoctisBaguette/bird-assistant/commit/350992a767ff59d2e2b964669af6657e692786b3) · [46e9ac2f](https://github.com/NoctisBaguette/bird-assistant/commit/46e9ac2f6b429376c71fdf078b1a7b3a37aa0792) · [37c5df79](https://github.com/NoctisBaguette/bird-assistant/commit/37c5df79fa6138f0d71780caf25dd6aeba916dbe) · [13646645](https://github.com/NoctisBaguette/bird-assistant/commit/13646645a13a3a39cbfc179c67e2680274d08b70) · [3c8c8269](https://github.com/NoctisBaguette/bird-assistant/commit/3c8c82693daa67716181a2e9197842a03bf29824) · [7c096c04](https://github.com/NoctisBaguette/bird-assistant/commit/7c096c04800963abeabb265ae5387fd7bffaa581) · [2166fcb8](https://github.com/NoctisBaguette/bird-assistant/commit/2166fcb8e8448cf68651c1713c6716f2c42ce30e) · [45b5972d](https://github.com/NoctisBaguette/bird-assistant/commit/45b5972deb8bd9b3cf0a7e390545ed33ab39cf42) · [da7fc0de](https://github.com/NoctisBaguette/bird-assistant/commit/da7fc0dee2c3383563df237c685e08adf7bcaade) · [0f1d0527](https://github.com/NoctisBaguette/bird-assistant/commit/0f1d0527eb5c10b282c45e1dca87d0ca234b251e)

**识别结果、音频和手帐 0.4.98–0.4.102**

[4286e265](https://github.com/NoctisBaguette/bird-assistant/commit/4286e265150688ba0aee2715618aa0467f55e602) · [b315538b](https://github.com/NoctisBaguette/bird-assistant/commit/b315538b3772052760f307dfd704c88d608273fa) · [d91b6e3d](https://github.com/NoctisBaguette/bird-assistant/commit/d91b6e3d37df7c05cbb58a4f4e76e916cd383608) · [0a59578a](https://github.com/NoctisBaguette/bird-assistant/commit/0a59578ae5db3af832486d07e9fcbc87279f1a52) · [d2a2ad7d](https://github.com/NoctisBaguette/bird-assistant/commit/d2a2ad7da41f45b0487cf051e134a5b1486d145d) · [6b6e7757](https://github.com/NoctisBaguette/bird-assistant/commit/6b6e775780d1fdda39c922a175f19e531f8a3307)

**素材、键盘和视觉复查 0.4.103–0.4.107**

[ddc6f8fa](https://github.com/NoctisBaguette/bird-assistant/commit/ddc6f8fa09e26f4d71b342d7516541227cedeb1b) · [657b82c0](https://github.com/NoctisBaguette/bird-assistant/commit/657b82c0249dba18522c89623e6195b10fab052b) · [5d25cb0b](https://github.com/NoctisBaguette/bird-assistant/commit/5d25cb0b01e48af0c2cb1fd3bfc0c5d5b6654705) · [ff518e5d](https://github.com/NoctisBaguette/bird-assistant/commit/ff518e5dc0f471b898ed48fc4b0c21e1e6515c42) · [f0baba56](https://github.com/NoctisBaguette/bird-assistant/commit/f0baba561dcb368b2c26473c5a8d9c3300e7ca79) · [4dfb2c0b](https://github.com/NoctisBaguette/bird-assistant/commit/4dfb2c0b176c9f13e0657b3c235ce5b2404c91c9) · [33fadf09](https://github.com/NoctisBaguette/bird-assistant/commit/33fadf09505f604d0877323567e315dfd6c8e788)

**实时取景与上传 0.4.108**

[2c39f25c](https://github.com/NoctisBaguette/bird-assistant/commit/2c39f25c6cd174a4340f40dad1e2da23429d46e6)

**Android 0.5.24 的手帐与识别试验**

[fede45b2](https://github.com/NoctisBaguette/bird-assistant/commit/fede45b2cbef31f539ce6a974c2c4e7146eb28a6) · [ee8edd73](https://github.com/NoctisBaguette/bird-assistant/commit/ee8edd73d1ff178b2eb4b4b78ce210cdb31c8540) · [78c82f85](https://github.com/NoctisBaguette/bird-assistant/commit/78c82f85ca25209d54ff799f31b0cc61fad8937f) · [9bd46f98](https://github.com/NoctisBaguette/bird-assistant/commit/9bd46f98c6cc427bfea745737e18c4d39d497678) · [fe28d382](https://github.com/NoctisBaguette/bird-assistant/commit/fe28d382524786f25709bac9c45a92336e7490fb) · [0ffcf06d](https://github.com/NoctisBaguette/bird-assistant/commit/0ffcf06dd9e3d4c4ef226c62fac3720de4fe4a2f)

</details>
