# 化学空间文献目录

更新：2026-12-03（Asia/Shanghai）。共 8 篇种子文献。

本目录由 `data/papers.json` 生成。按一个主类登记、用多标签关联；不重复计算同一篇论文。
尚未完成系统检索；所有证据类型均应以各条目核查状态为准。空证据字段表示待核查，不表示没有实验。
年份按正式引用年份显示；首次在线年份不同的条目另行注明。

## 空间定义与边界

待系统补充。

## 表示与潜空间

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| CS-0001 · [Chemical VAE](https://doi.org/10.1021/acscentsci.7b00572) | 2018 · ACS Central Science | 用分子编码、潜变量操作和解码建立连续空间探索的基础阅读入口。 | 摘要级初筛；证据待复核 |

### CS-0001 · Chemical VAE

**题名：** Automatic Chemical Design Using a Data-Driven Continuous Representation of Molecules

**标签：** VAE, SMILES, latent-optimization, foundational

**精读问题：** 表示距离、无效解码与性质预测器分别怎样限制潜空间优化？

**核查来源：** [publisher_search_result](https://pubs.acs.org/doi/10.1021/acscentsci.7b00572)

## 生成与导航

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| CS-0008 · [SynGFN](https://doi.org/10.1038/s43588-025-00902-w) | 2026（在线 2025-11-13） · Nature Computational Science | 连接反应式候选构建、策略学习、多精度评价与化学空间覆盖指标。 | 摘要级初筛；证据待复核 |
| CS-0005 · [CycleGPT](https://doi.org/10.1038/s42004-025-01686-w) | 2025 · Communications Chemistry | 以领域适配和采样策略为切入点，讨论生成语言模型如何改变结构探索范围。 | 摘要级初筛；证据待复核 |

### CS-0008 · SynGFN

**题名：** SynGFN: learning across chemical space with generative flow-based molecular discovery

**标签：** GFlowNet, synthesis-aware, multifidelity, coverage

**精读问题：** #Circles 的表征和阈值是什么？探索覆盖和评价成本如何在同一预算下比较？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s43588-025-00902-w)

### CS-0005 · CycleGPT

**题名：** Exploring the macrocyclic chemical space for heuristic drug design with deep learning models

**标签：** chemical-language-model, transfer-learning, sampling, macrocycle

**精读问题：** 怎样分别衡量领域适配、新颖性和功能结果？方法对其他小分子类别的适用性需哪些证据？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42004-025-01686-w)

## 靶点与功能条件

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| CS-0007 · [ConGen](https://doi.org/10.1002/minf.70038) | 2026 · Molecular Informatics | 将蛋白–分子对比对齐和分子潜变量优化结合，适合比较条件解码与共享空间导航。 | 摘要级初筛；证据待复核 |
| CS-0004 · [EncDecLM / EncDecBase](https://doi.org/10.1093/bioinformatics/btac482) | 2022 · Bioinformatics | 作为蛋白表示条件化分子解码的代表性入口，便于与共享空间和潜变量映射路线对照。 | 题录已核对；证据待复核 |

### CS-0007 · ConGen

**题名：** ConGen: Targeted Molecule Generation Through Contrastive Learning and Latent Optimization

**标签：** protein-sequence, contrastive-learning, shared-space, latent-optimization

**精读问题：** 对齐空间与可解码潜变量如何连接？优化潜变量是否更新模型？应怎样验证靶点特异性？

**核查来源：** [article_page](https://onlinelibrary.wiley.com/doi/10.1002/minf.70038)

### CS-0004 · EncDecLM / EncDecBase

**题名：** Exploiting pretrained biochemical language models for targeted drug design

**标签：** protein-sequence, encoder-decoder, chemical-language-model, target-conditioned

**精读问题：** 条件信号怎样进入解码器？评价是否证明模型真正利用了靶点信息？

**核查来源：** [author_repository](https://github.com/boun-tabi/biochemical-lms-for-drug-design)

## 可合成空间

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| CS-0006 · [SynFormer](https://doi.org/10.1073/pnas.2415665122) | 2025 · Proceedings of the National Academy of Sciences | 以生成合成路径来讨论反应定义空间中的局部类似物探索和全局目标优化。 | 摘要级初筛；证据待复核 |

### CS-0006 · SynFormer

**题名：** Generative AI for navigating synthesizable chemical space

**标签：** synthetic-pathways, building-blocks, local-search, global-search

**精读问题：** 反应规则允许的空间与模型实际可达空间有多大差距？规划可行性与实验成功如何区分？

**核查来源：** [abstract_page](https://pubmed.ncbi.nlm.nih.gov/41052333/)

## 反馈与迭代搜索

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| CS-0003 · [MolPAL](https://doi.org/10.1039/d0sc06805e) | 2021 · Chemical Science | 提供在固定候选库中按批次选样、评价并更新代理模型的对照路线。 | 摘要级初筛；证据待复核 |

### CS-0003 · MolPAL

**题名：** Accelerating high-throughput virtual screening through molecular pool-based active learning

**标签：** active-learning, Bayesian-optimization, library-screening, docking-oracle

**精读问题：** 调用预算与批次策略如何比较？计算评分反馈与真实活性反馈有什么证据差别？

**核查来源：** [article_page](https://pmc.ncbi.nlm.nih.gov/articles/PMC8188596/)；[abstract_page](https://arxiv.org/abs/2012.07127)

## 评价与可靠性

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| CS-0002 · [GuacaMol](https://doi.org/10.1021/acs.jcim.8b00839) | 2019 · Journal of Chemical Information and Modeling | 为分布学习、目标导向优化与传统搜索基线提供标准化评价入口。 | 摘要级初筛；证据待复核 |

### CS-0002 · GuacaMol

**题名：** GuacaMol: Benchmarking Models for de Novo Molecular Design

**标签：** benchmark, distribution-learning, goal-directed, multi-objective

**精读问题：** 基准分数能说明哪些探索能力，又遗漏了哪些预算、合成与功能问题？

**核查来源：** [publisher_search_result](https://pubs.acs.org/doi/10.1021/acs.jcim.8b00839)
