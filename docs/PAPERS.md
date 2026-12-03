# 化学空间文献目录

更新：2026-12-03（Asia/Shanghai）。共收录 69 篇文献。

本目录由 `data/papers.json` 生成。按一个主类登记、用多标签关联；不重复计算同一篇论文。
尚未完成系统检索；所有证据类型均应以各条目核查状态为准。空证据字段表示待核查，不表示没有实验。
年份按正式引用年份显示；首次在线年份不同的条目另行注明。

## 空间定义与边界

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| CS-0010 · [Chemical-space visualization survey](https://doi.org/10.1186/s13321-026-01223-4) | 2026 · Journal of Cheminformatics | 把特征化、降维、聚类和评价连接成完整流程，比较不同库规模下的空间可视化方案。 | 摘要级初筛；证据待复核 |
| CS-0017 · [Multi-objective generative chemistry](https://doi.org/10.1038/s41467-026-77324-3) | 2026 · Nature Communications | 从药物发现流程讨论目标设定、权衡和评价如何塑造生成探索。 | 摘要级初筛；证据待复核 |
| CS-0027 · [Chemical space · Reymond](https://doi.org/10.1186/s13321-025-00954-0) | 2025 · Journal of Cheminformatics | 从分子相似性和跨领域地图出发，梳理化学空间的定义及表示依赖。 | 摘要级初筛；证据待复核 |
| CS-0043 · [Visual navigation · Sosnin](https://doi.org/10.1016/j.drudis.2025.104392) | 2025 · Drug Discovery Today | 整理大规模化合物集合的可视导航方法，并连接交互探索与模型验证。 | 摘要级初筛；证据待复核 |
| CS-0047 · [CLM systematic review](https://doi.org/10.1186/s13321-024-00916-y) | 2024 · Journal of Cheminformatics | 汇集化学语言模型的表示、生成偏置策略与常用指标，作为比较方法家族的阅读入口。 | 摘要级初筛；证据待复核 |
| CS-0051 · [Drug-like space · Lavecchia](https://doi.org/10.1016/j.drudis.2024.104133) | 2024 · Drug Discovery Today | 围绕药物类化学空间比较生成模型、表示选择和定向探索策略。 | 摘要级初筛；证据待复核 |

### CS-0010 · Chemical-space visualization survey

**题名：** Chemical space visualization at scale: a survey of end-to-end pipelines and dataset-size archetypes

**发表状态：** 正式发表

**标签：** review, visualization, scalability, clustering

**精读问题：** 超大规模地图如何同时验证邻域保真、结构意义和计算成本？

**核查来源：** [article_page](https://pmc.ncbi.nlm.nih.gov/articles/PMC13450572/)

### CS-0017 · Multi-objective generative chemistry

**题名：** Multi-objective optimization in the context of generative chemistry

**发表状态：** 正式发表

**标签：** perspective, multi-objective, Pareto, DMTA

**精读问题：** 加权打分、约束和Pareto前沿分别会把搜索引向哪些区域？

**核查来源：** [article_page](https://www.nature.com/articles/s41467-026-77324-3)

### CS-0027 · Chemical space · Reymond

**题名：** Chemical space as a unifying theme for chemistry

**发表状态：** 正式发表

**标签：** perspective, chemical-space, similarity, chemical-map

**精读问题：** 把结构集合、数值描述符空间和二维地图称为化学空间时，分别隐含了什么边界？

**核查来源：** [article_page](https://link.springer.com/article/10.1186/s13321-025-00954-0)

### CS-0043 · Visual navigation · Sosnin

**题名：** Chemical space visual navigation in the era of deep learning and Big Data

**发表状态：** 正式发表

**标签：** review, visual-navigation, dimensionality-reduction, human-in-the-loop

**精读问题：** 投影邻域、可解释性与交互生成之间如何取舍，视觉邻近是否保留了原空间的化学含义？

**核查来源：** [pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/40456508/)

### CS-0047 · CLM systematic review

**题名：** A systematic review of deep learning chemical language models in recent era

**发表状态：** 正式发表

**标签：** review, chemical-language-model, representation, benchmark

**精读问题：** 训练数据规模、表示方法和生成偏置如何共同影响有效性、新颖性及评价结果？

**核查来源：** [article_page](https://link.springer.com/article/10.1186/s13321-024-00916-y)

### CS-0051 · Drug-like space · Lavecchia

**题名：** Navigating the frontier of drug-like chemical space with cutting-edge generative AI models

**发表状态：** 正式发表

**标签：** review, drug-like-space, generative-model, coverage

**精读问题：** 不同模型的采样分布怎样影响可达区域，覆盖度指标能否支持跨模型比较？

**核查来源：** [pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/39103144/)

## 表示与潜空间

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| CS-0011 · [COMPRESS](https://doi.org/10.1021/acs.jcim.6c01542) | 2026 · Journal of Chemical Information and Modeling | 以具有物理含义的空间位点压缩分子相互作用场，并通过解码研究位点编辑与结构变化的联系。 | 摘要级初筛；证据待复核 |
| CS-0014 · [HME](https://doi.org/10.1038/s41467-026-74666-w) | 2026 · Nature Communications | 融合序列、拓扑、几何与片段表示，将自然语言条件与分子结构导航连接起来。 | 摘要级初筛；证据待复核 |
| CS-0036 · [MOLRL](https://doi.org/10.1038/s41598-025-99785-0) | 2025 · Scientific Reports | 在预训练自编码器的连续潜空间中学习优化策略，研究结构约束下的分子性质导航。 | 摘要级初筛；证据待复核 |
| CS-0044 · [ChemFlow](https://doi.org/10.52202/079017-1870) | 2024 · NeurIPS 2024 | 把潜空间导航写为分布随向量场演化的问题，用于性质导向和多样性导向的分子操作。 | 摘要级初筛；证据待复核 |
| CS-0050 · [DLTM](https://doi.org/10.1016/j.ymeth.2024.02.005) | 2024 · Methods | 用性质域标签控制嵌入与分子翻译，为不依赖匹配分子对的结构优化提供补充路线。 | 摘要级初筛；证据待复核 |
| CS-0060 · [SAFE](https://doi.org/10.1039/d4dd00019f) | 2024 · Digital Discovery | 以相互连接的片段块重组分子字符串，将骨架修饰、片段连接与局部探索统一为序列补全。 | 摘要级初筛；证据待复核 |
| CS-0064 · [GeoLDM](https://proceedings.mlr.press/v202/xu23n.html) | 2023 · ICML 2023 | 在包含标量和等变张量的几何潜空间中进行扩散采样，连接连续表示与可控三维分子生成。 | 摘要级初筛；证据待复核 |
| CS-0001 · [Chemical VAE](https://doi.org/10.1021/acscentsci.7b00572) | 2018 · ACS Central Science | 用分子编码、潜变量操作和解码建立连续空间探索的基础阅读入口。 | 摘要级初筛；证据待复核 |

### CS-0011 · COMPRESS

**题名：** Building a Physically Interpretable Compressed Chemical Space via Grid-Based Optimization

**发表状态：** 正式发表

**标签：** interpretable-representation, molecular-fields, compressed-space, decoder

**精读问题：** 压缩程度怎样影响相互作用信息？在压缩表示中编辑电荷、尺寸或位点后，解码可靠性怎样变化？

**核查来源：** [article_page](https://pubs.acs.org/jcisd8/article/doi/10.1021/acs.jcim.6c01542/5452349/Building-a-Physically-Interpretable-Compressed)

### CS-0014 · HME

**题名：** Navigating chemical-linguistic sharing space with heterogeneous molecular encoding

**发表状态：** 正式发表

**标签：** multimodal, chemical-language-model, fragment-blueprint, conditional-generation

**精读问题：** 不同模态如何对齐到可生成表示？片段蓝图在多条件组合和未见任务中是否保持结构控制？

**核查来源：** [article_page](https://www.nature.com/articles/s41467-026-74666-w)

### CS-0036 · MOLRL

**题名：** Targeted molecular generation with latent reinforcement learning

**发表状态：** 正式发表

**标签：** latent-optimization, reinforcement-learning, PPO, substructure-constraint

**精读问题：** 相同策略在不同潜空间上能否保持效果？潜空间几何、信任区域和结构约束如何影响搜索？

**核查来源：** [article_page](https://www.nature.com/articles/s41598-025-99785-0)

### CS-0044 · ChemFlow

**题名：** Navigating Chemical Space with Latent Flows

**发表状态：** 正式发表

**标签：** latent-flows, vector-field, multi-objective, latent-optimization

**精读问题：** 流的先验与监督信号怎样改变探索路径？性质提升是否以覆盖范围或解码可靠性为代价？

**核查来源：** [conference_paper](https://papers.nips.cc/paper_files/paper/2024/hash/6bbefb73c0ede70635823a18426b9208-Abstract-Conference.html)

### CS-0050 · DLTM

**题名：** A domain-label-guided translation model for molecular optimization

**发表状态：** 正式发表

**标签：** molecular-translation, domain-label, conditional-embedding, property-optimization

**精读问题：** 域标签如何改变表示和候选多样性？在药物相似性及合成约束加入后，基准性质提升能否保留？

**核查来源：** [abstract_page](https://pubmed.ncbi.nlm.nih.gov/38395182/)

### CS-0060 · SAFE

**题名：** Gotta be SAFE: a new framework for molecular design

**发表状态：** 正式发表

**标签：** fragment-representation, chemical-language-model, scaffold-decoration, scaffold-hopping

**精读问题：** 片段划分和连接点表示怎样决定可达结构？约束保留与生成多样性如何同时检验？

**核查来源：** [article_page](https://pubs.rsc.org/en/content/articlehtml/2024/dd/d4dd00019f)

### CS-0064 · GeoLDM

**题名：** Geometric Latent Diffusion Models for 3D Molecule Generation

**发表状态：** 正式发表

**标签：** latent-diffusion, autoencoder, 3D-generation, equivariance

**精读问题：** 潜空间压缩保留了哪些结构信息？条件控制和解码有效性在不同分子规模下怎样变化？

**核查来源：** [conference_paper](https://proceedings.mlr.press/v202/xu23n.html)

### CS-0001 · Chemical VAE

**题名：** Automatic Chemical Design Using a Data-Driven Continuous Representation of Molecules

**发表状态：** 正式发表

**标签：** VAE, SMILES, latent-optimization, foundational

**精读问题：** 表示距离、无效解码与性质预测器分别怎样限制潜空间优化？

**核查来源：** [publisher_search_result](https://pubs.acs.org/doi/10.1021/acscentsci.7b00572)

## 生成与导航

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| CS-0008 · [SynGFN](https://doi.org/10.1038/s43588-025-00902-w) | 2026（在线 2025-11-13） · Nature Computational Science | 连接反应式候选构建、策略学习、多精度评价与化学空间覆盖指标。 | 摘要级初筛；证据待复核 |
| CS-0013 · [FlowMol3](https://doi.org/10.1039/d5dd00363f) | 2026 · Digital Discovery | 在原子级联合分布上使用多模态流匹配，便于考察三维候选生成在化学、几何与分布层面的质量。 | 摘要级初筛；证据待复核 |
| CS-0020 · [SmileyLlama](https://doi.org/10.1038/s43588-026-00986-y) | 2026 · Nature Computational Science | 将通用语言模型适配为可直接生成分子字符串的化学模型，连接提示条件、偏好优化与定向探索。 | 摘要级初筛；证据待复核 |
| CS-0005 · [CycleGPT](https://doi.org/10.1038/s42004-025-01686-w) | 2025 · Communications Chemistry | 以领域适配和采样策略为切入点，讨论生成语言模型如何改变结构探索范围。 | 摘要级初筛；证据待复核 |
| CS-0033 · [GenMol](https://proceedings.mlr.press/v267/lee25o.html) | 2025 · ICML 2025 | 在片段字符串上使用离散扩散与重复掩码生成，将从头设计、片段约束和先导优化连接到同一采样框架。 | 摘要级初筛；证据待复核 |
| CS-0039 · [SemlaFlow](https://proceedings.mlr.press/v258/irwin25a.html) | 2025 · AISTATS 2025 | 用等变流匹配联合采样原子、键、坐标与电荷，提供比较三维分子探索速度和化学质量的路线。 | 摘要级初筛；证据待复核 |
| CS-0041 · [SiMGen](https://doi.org/10.1038/s41467-025-60963-3) | 2025 · Nature Communications | 以局部原子环境的相似性核构造生成驱动力，为形状控制和片段引导提供无需专门训练生成器的对照。 | 摘要级初筛；证据待复核 |
| CS-0053 · [Exhaustive Mol2Mol](https://doi.org/10.1038/s41467-024-51672-4) | 2024 · Nature Communications | 通过相似性正则将分子变换概率与邻域联系起来，以束搜索探索给定分子周围的结构空间。 | 摘要级初筛；证据待复核 |
| CS-0054 · [f-RAG](https://doi.org/10.52202/079017-4211) | 2024 · NeurIPS 2024 | 把必须保留的片段与用于引导的检索片段分开，并迭代扩充片段词表以探索已有片段组合之外的候选。 | 摘要级初筛；证据待复核 |
| CS-0056 · [MolGen](https://proceedings.iclr.cc/paper_files/paper/2024/hash/ed7dd1e32cf9b0abf664bf0e891527e5-Abstract-Conference.html) | 2024 · ICLR 2024 | 结合大规模分子预训练、领域前缀与化学偏好反馈，讨论生成模型跨分布探索和性质优化。 | 摘要级初筛；证据待复核 |
| CS-0066 · [EDM](https://proceedings.mlr.press/v162/hoogeboom22a.html) | 2022 · ICML 2022 | 联合生成原子类型与三维坐标，为比较几何约束下的分子空间采样建立基线。 | 摘要级初筛；证据待复核 |

### CS-0008 · SynGFN

**题名：** SynGFN: learning across chemical space with generative flow-based molecular discovery

**发表状态：** 正式发表

**标签：** GFlowNet, synthesis-aware, multifidelity, coverage

**精读问题：** #Circles 的表征和阈值是什么？探索覆盖和评价成本如何在同一预算下比较？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s43588-025-00902-w)

### CS-0013 · FlowMol3

**题名：** FlowMol3: flow matching for 3D de novo small-molecule generation

**发表状态：** 正式发表

**标签：** flow-matching, 3D-generation, multimodal, chemical-validity

**精读问题：** 结构有效、环系分布和几何可接受性是否一致？高有效率能否转化为更广且可用的化学空间采样？

**核查来源：** [article_page](https://pubs.rsc.org/en/content/articlehtml/2026/dd/d5dd00363f)

### CS-0020 · SmileyLlama

**题名：** SmileyLlama: modifying large language models for directed chemical space exploration

**发表状态：** 正式发表

**标签：** chemical-language-model, instruction-tuning, preference-optimization, directed-exploration

**精读问题：** 提示遵循与结构新颖性怎样同时评价？语言能力保留、化学适配和后续优化各自贡献多少？

**核查来源：** [article_page](https://www.nature.com/articles/s43588-026-00986-y)

### CS-0005 · CycleGPT

**题名：** Exploring the macrocyclic chemical space for heuristic drug design with deep learning models

**发表状态：** 正式发表

**标签：** chemical-language-model, transfer-learning, sampling, macrocycle

**精读问题：** 怎样分别衡量领域适配、新颖性和功能结果？方法对其他小分子类别的适用性需哪些证据？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42004-025-01686-w)

### CS-0033 · GenMol

**题名：** GenMol: A Drug Discovery Generalist with Discrete Diffusion

**发表状态：** 正式发表

**标签：** discrete-diffusion, SAFE, fragment-remasking, lead-optimization

**精读问题：** 片段重新掩码怎样决定局部编辑的尺度？上下文引导对结构保留、探索范围和优化预算有何影响？

**核查来源：** [conference_paper](https://proceedings.mlr.press/v267/lee25o.html)

### CS-0039 · SemlaFlow

**题名：** SemlaFlow – Efficient 3D Molecular Generation with Latent Attention and Equivariant Flow Matching

**发表状态：** 正式发表

**标签：** flow-matching, 3D-generation, equivariance, sampling-efficiency

**精读问题：** 减少采样步数时哪些结构分布会偏移？有效率之外，怎样衡量生成结构的几何质量与新颖性？

**核查来源：** [conference_paper](https://proceedings.mlr.press/v258/irwin25a.html)

### CS-0041 · SiMGen

**题名：** Zero shot molecular generation via similarity kernels

**发表状态：** 正式发表

**标签：** similarity-kernel, zero-shot, shape-control, fragment-guidance

**精读问题：** 参考分子的局部环境怎样约束可生成结构？零样本生成与后续预训练力场精修的作用如何区分？

**核查来源：** [article_page](https://www.nature.com/articles/s41467-025-60963-3)

### CS-0053 · Exhaustive Mol2Mol

**题名：** Exhaustive local chemical space exploration using a transformer model

**发表状态：** 正式发表

**标签：** molecular-translation, local-search, similarity, beam-search

**精读问题：** 近似穷举对应哪种相似性和概率阈值？束宽、训练覆盖与未见邻居之间有什么限制？

**核查来源：** [article_page](https://www.nature.com/articles/s41467-024-51672-4)

### CS-0054 · f-RAG

**题名：** Molecule Generation with Fragment Retrieval Augmentation

**发表状态：** 正式发表

**标签：** retrieval-augmentation, fragment-generation, exploration-exploitation, molecular-optimization

**精读问题：** 检索池更新怎样影响探索与利用？超越片段库的创新和目标分数能否在相同调用预算下兼得？

**核查来源：** [conference_paper](https://proceedings.nips.cc/paper_files/paper/2024/hash/ef107bb91dae96368c856b1064370bd0-Abstract-Conference.html)

### CS-0056 · MolGen

**题名：** Domain-Agnostic Molecular Generation with Chemical Feedback

**发表状态：** 正式发表

**标签：** SELFIES, chemical-language-model, prefix-tuning, preference-feedback

**精读问题：** 领域适配与化学反馈各自带来什么变化？模型概率与评分偏好对齐是否压缩了结构多样性？

**核查来源：** [conference_paper](https://proceedings.iclr.cc/paper_files/paper/2024/hash/ed7dd1e32cf9b0abf664bf0e891527e5-Abstract-Conference.html)

### CS-0066 · EDM

**题名：** Equivariant Diffusion for Molecule Generation in 3D

**发表状态：** 正式发表

**标签：** diffusion, 3D-generation, equivariance, atom-types

**精读问题：** 几何等变性怎样影响可采样结构？坐标稳定、化学有效和结构新颖分别如何评价？

**核查来源：** [conference_paper](https://proceedings.mlr.press/v162/hoogeboom22a.html)

## 靶点与功能条件

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| CS-0007 · [ConGen](https://doi.org/10.1002/minf.70038) | 2026 · Molecular Informatics | 将蛋白–分子对比对齐和分子潜变量优化结合，适合比较条件解码与共享空间导航。 | 摘要级初筛；证据待复核 |
| CS-0018 · [PFM](https://doi.org/10.1093/bioinformatics/btag811) | 2026 · Bioinformatics | 把口袋信息及原子类型–坐标耦合纳入扰动条件路径，提供条件概率路径设计的探索实例。 | 摘要级初筛；证据待复核 |
| CS-0026 · [AMDiff](https://doi.org/10.1039/d5sc02113h) | 2025 · Chemical Science | 通过原子与基元双视图的一致性学习组织口袋条件生成，便于分析结构粒度对探索的影响。 | 摘要级初筛；证据待复核 |
| CS-0028 · [DiffGui](https://doi.org/10.1038/s41467-025-63245-0) | 2025 · Nature Communications | 把原子与化学键扩散同性质引导结合，用于口袋条件生成和片段驱动的先导优化。 | 摘要级初筛；证据待复核 |
| CS-0029 · [DiffSMol](https://doi.org/10.1038/s42256-025-01030-w) | 2025 · Nature Machine Intelligence | 结合配体形状表示、形状引导与口袋引导，探索保留几何特征而改变分子图的设计空间。 | 摘要级初筛；证据待复核 |
| CS-0031 · [ECloudGen](https://doi.org/10.1038/s43588-025-00886-7) | 2025 · Nature Computational Science | 以电子云作为潜变量连接配体数据与蛋白–配体复合物数据，讨论扩大靶点条件化学空间的途径。 | 摘要级初筛；证据待复核 |
| CS-0040 · [SGEDiff](https://doi.org/10.1186/s13321-025-01123-z) | 2025 · Journal of Cheminformatics | 融合局部相互作用子图和全局口袋表示，并把口袋预测纳入未见蛋白的生成流程。 | 摘要级初筛；证据待复核 |
| CS-0049 · [DiffSBDD](https://doi.org/10.1038/s43588-024-00737-x) | 2024 · Nature Computational Science | 用同一个口袋条件扩散模型连接从头生成、性质优化、负向设计和局部分子补全。 | 摘要级初筛；证据待复核 |
| CS-0052 · [DrugHIVE](https://doi.org/10.1021/acs.jcim.4c01193) | 2024 · Journal of Chemical Information and Modeling | 以分层潜变量支持从头生成、骨架跃迁与局部替换，连接不同尺度的靶点相关空间操作。 | 摘要级初筛；证据待复核 |
| CS-0055 · [MolCRAFT](https://proceedings.mlr.press/v235/qu24a.html) | 2024 · ICML / Proceedings of Machine Learning Research | 在连续参数空间统一处理口袋条件生成中的变量，并考察采样与三维结构质量。 | 摘要级初筛；证据待复核 |
| CS-0058 · [PocketFlow](https://doi.org/10.1038/s42256-024-00808-8) | 2024 · Nature Machine Intelligence | 将化学知识约束加入口袋内分子生成，适合讨论有效结构约束与探索多样性的取舍。 | 摘要级初筛；证据待复核 |
| CS-0062 · [TamGen](https://doi.org/10.1038/s41467-024-53632-4) | 2024 · Nature Communications | 用化学语言模型连接口袋条件生成与已有化合物精修，提供序列生成路线的靶点设计实例。 | 摘要级初筛；证据待复核 |
| CS-0065 · [TargetDiff](https://openreview.net/forum?id=kJqXEPXMsE0) | 2023 · ICLR | 联合生成原子类型与三维坐标，将靶点条件生成和模型表征用于亲和力估计联系起来。 | 摘要级初筛；证据待复核 |
| CS-0004 · [EncDecLM / EncDecBase](https://doi.org/10.1093/bioinformatics/btac482) | 2022 · Bioinformatics | 作为蛋白表示条件化分子解码的代表性入口，便于与共享空间和潜变量映射路线对照。 | 题录已核对；证据待复核 |
| CS-0068 · [Pocket2Mol](https://proceedings.mlr.press/v162/peng22b.html) | 2022 · ICML / Proceedings of Machine Learning Research | 把口袋的空间与成键信息共同用于逐步构建分子，作为口袋条件探索的自回归对照。 | 摘要级初筛；证据待复核 |

### CS-0007 · ConGen

**题名：** ConGen: Targeted Molecule Generation Through Contrastive Learning and Latent Optimization

**发表状态：** 正式发表

**标签：** protein-sequence, contrastive-learning, shared-space, latent-optimization

**精读问题：** 对齐空间与可解码潜变量如何连接？优化潜变量是否更新模型？应怎样验证靶点特异性？

**核查来源：** [article_page](https://onlinelibrary.wiley.com/doi/10.1002/minf.70038)

### CS-0018 · PFM

**题名：** PFM: perturbed flow matching for structure-based drug design

**发表状态：** 正式发表

**标签：** protein-pocket, flow-matching, conditional-path, classifier-free-guidance

**精读问题：** 路径设计、引导强度与采样步数分别怎样影响候选质量、覆盖度和计算预算？

**核查来源：** [publisher_search_result](https://academic.oup.com/bioinformatics/advance-article/doi/10.1093/bioinformatics/btag811/9027072)

### CS-0026 · AMDiff

**题名：** Molecule generation for target protein binding with hierarchical consistency diffusion model

**发表状态：** 正式发表

**标签：** protein-pocket, atom-motif, hierarchical-diffusion, classifier-free-guidance

**精读问题：** 基元词表与原子级生成如何共同约束新骨架，未见靶点上的表现应怎样验证？

**核查来源：** [publisher_search_result](https://pubs.rsc.org/en/content/articlehtml/2025/sc/d5sc02113h)；[abstract_page](https://arxiv.org/abs/2503.00975)

### CS-0028 · DiffGui

**题名：** Target-aware 3D molecular generation based on guided equivariant diffusion

**发表状态：** 正式发表

**标签：** protein-pocket, guided-diffusion, bond-diffusion, multi-property-guidance

**精读问题：** 性质引导与口袋约束是否产生相互冲突，如何区分计算评分提升与实验活性改善？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-025-63245-0)

### CS-0029 · DiffSMol

**题名：** Generating 3D small binding molecules using shape-conditioned diffusion models with guidance

**发表状态：** 正式发表

**标签：** shape-conditioned, protein-pocket-guidance, diffusion, scaffold-hopping

**精读问题：** 形状相似性与口袋引导如何平衡，新的分子图是否仍保留关键结合特征？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42256-025-01030-w)；[abstract_page](https://arxiv.org/abs/2502.06027)

### CS-0031 · ECloudGen

**题名：** ECloudGen: leveraging electron clouds as a latent variable to scale up structure-based molecular design

**发表状态：** 正式发表

**标签：** electron-cloud, latent-diffusion, contrastive-learning, protein-pocket

**精读问题：** 潜变量结构化是否带来可解码的新空间覆盖，电子云表示如何传递口袋相关信息？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s43588-025-00886-7)

### CS-0040 · SGEDiff

**题名：** SGEDiff: a subgraph-enriched diffusion model for structure-based 3D molecular generation

**发表状态：** 正式发表

**标签：** protein-pocket, subgraph-enrichment, diffusion, pocket-prediction

**精读问题：** 局部子图与口袋预测分别怎样改变候选覆盖，口袋定位误差如何传递到生成结果？

**核查来源：** [article_page](https://link.springer.com/article/10.1186/s13321-025-01123-z)

### CS-0049 · DiffSBDD

**题名：** Structure-based drug design with equivariant diffusion models

**发表状态：** 正式发表

**标签：** protein-pocket, diffusion, inpainting, negative-design

**精读问题：** 不同约束下的补全与优化探索了哪些新结构，负向设计是否兼顾目标与非目标口袋？

**核查来源：** [pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/39653846/)；[publisher_search_result](https://www.nature.com/articles/s43588-024-00737-x)

### CS-0052 · DrugHIVE

**题名：** Structure-Based Drug Design with a Deep Hierarchical Generative Model

**发表状态：** 正式发表

**标签：** protein-pocket, hierarchical-VAE, scaffold-hopping, molecular-optimization

**精读问题：** 不同层级潜变量控制哪些结构变化，局部优化与骨架跃迁是否保持关键相互作用？

**核查来源：** [pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/39058534/)；[publisher_search_result](https://pubs.acs.org/doi/10.1021/acs.jcim.4c01193)

### CS-0055 · MolCRAFT

**题名：** MolCRAFT: Structure-Based Drug Design in Continuous Parameter Space

**发表状态：** 正式发表

**标签：** protein-pocket, Bayesian-flow-network, continuous-parameter-space, sampling

**精读问题：** 连续参数化与降噪采样分别改变哪些探索行为，评价是否控制分子大小与构象合理性？

**核查来源：** [conference_paper](https://proceedings.mlr.press/v235/qu24a.html)；[abstract_page](https://arxiv.org/abs/2404.12141)

### CS-0058 · PocketFlow

**题名：** PocketFlow is a data-and-knowledge-driven structure-based molecular generative model

**发表状态：** 正式发表

**标签：** protein-pocket, normalizing-flow, chemical-knowledge, autoregressive

**精读问题：** 显式化学约束限制了哪些生成路径，化学有效性、候选多样性和真实活性应怎样分别评价？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42256-024-00808-8)

### CS-0062 · TamGen

**题名：** TamGen: drug design with target-aware molecule generation through a chemical language model

**发表状态：** 正式发表

**标签：** protein-pocket, chemical-language-model, target-aware, compound-refinement

**精读问题：** 如何检验模型利用了口袋条件，而不只是重复预训练的化学分布或已知配体结构？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-024-53632-4)；[pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/39472567/)

### CS-0065 · TargetDiff

**题名：** 3D Equivariant Diffusion for Target-Aware Molecule Generation and Affinity Prediction

**发表状态：** 正式发表

**标签：** protein-pocket, diffusion, equivariant, affinity-prediction

**精读问题：** 扩散生成空间与亲和力估计空间如何连接，评价能否区分口袋特异性和数据分布偏好？

**核查来源：** [conference_search_result](https://openreview.net/forum?id=kJqXEPXMsE0)；[abstract_page](https://arxiv.org/abs/2303.03543)

### CS-0004 · EncDecLM / EncDecBase

**题名：** Exploiting pretrained biochemical language models for targeted drug design

**发表状态：** 正式发表

**标签：** protein-sequence, encoder-decoder, chemical-language-model, target-conditioned

**精读问题：** 条件信号怎样进入解码器？评价是否证明模型真正利用了靶点信息？

**核查来源：** [author_repository](https://github.com/boun-tabi/biochemical-lms-for-drug-design)

### CS-0068 · Pocket2Mol

**题名：** Pocket2Mol: Efficient Molecular Sampling Based on 3D Protein Pockets

**发表状态：** 正式发表

**标签：** protein-pocket, autoregressive, equivariant, bond-generation

**精读问题：** 口袋几何约束、化学键预测和采样策略分别怎样影响候选分子的可达范围？

**核查来源：** [conference_paper](https://proceedings.mlr.press/v162/peng22b.html)；[abstract_page](https://arxiv.org/abs/2205.07249)

## 可合成空间

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| CS-0009 · [ChemBang](https://doi.org/10.1002/minf.70036) | 2026 · Molecular Informatics | 从已合成分子的匹配分子对中提取变换，以取代基、环系替换和扩环逐步扩展种子周围的结构空间。 | 摘要级初筛；证据待复核 |
| CS-0019 · [PrexSyn](https://openreview.net/forum?id=xDlIer2UnI) | 2026 · Transactions on Machine Learning Research | 以大规模合成路径数据学习性质与路径的映射，通过组合性质查询控制可达分子的采样与优化。 | 摘要级初筛；证据待复核 |
| CS-0021 · [SpaceGFN](https://arxiv.org/abs/2603.00614) | 2026 · arXiv · **预印本** | 将空间定义与采样分开，由用户指定砌块和反应，再在定义好的结构宇宙中进行性质偏置采样和局部编辑。 | 摘要级初筛；证据待复核 |
| CS-0022 · [SyntheMol-RL](https://doi.org/10.1038/s44320-026-00206-9) | 2026 · Molecular Systems Biology | 把反应空间中的砌块选择改为强化学习，联合抗菌活性与溶解度目标，并衔接候选合成和实验测试。 | 摘要级初筛；证据待复核 |
| CS-0023 · [SynthSense](https://doi.org/10.1039/d5sc09263a) | 2026 · Chemical Science | 用逆合成反馈设计分子级与批次级奖励，把可用原料、偏好反应和路线一致性纳入生成优化。 | 摘要级初筛；证据待复核 |
| CS-0006 · [SynFormer](https://doi.org/10.1073/pnas.2415665122) | 2025 · Proceedings of the National Academy of Sciences | 以生成合成路径来讨论反应定义空间中的局部类似物探索和全局目标优化。 | 摘要级初筛；证据待复核 |
| CS-0038 · [RxnFlow](https://proceedings.iclr.cc/paper_files/paper/2025/hash/24d36eee157559e0d2549455fba28f6a-Abstract-Conference.html) | 2025 · ICLR | 用动作空间子采样扩展反应式生成的砌块规模，并研究更换砌块目录后的生成与条件优化。 | 摘要级初筛；证据待复核 |
| CS-0042 · [SynFlowNet](https://proceedings.iclr.cc/paper_files/paper/2025/hash/7495fa446f10e9edef6e47b2d327596e-Abstract-Conference.html) | 2025 · ICLR | 让生成流网络沿化学反应与可购反应物构建候选，研究合成约束下多样性和高奖励模式的兼顾。 | 摘要级初筛；证据待复核 |
| CS-0045 · [ChemProjector](https://proceedings.mlr.press/v235/luo24a.html) | 2024 · ICML | 通过合成路径的后缀表示，把目标结构投影到反应与砌块定义的可达空间，并探索邻近类似物。 | 摘要级初筛；证据待复核 |
| CS-0046 · [ClickGen](https://doi.org/10.1038/s41467-024-54456-y) | 2024 · Nature Communications | 以模块化反应组装分子，结合强化学习与局部补全，研究受合成约束的定向化学空间探索。 | 摘要级初筛；证据待复核 |
| CS-0048 · [CSearch](https://doi.org/10.1186/s13321-024-00936-8) | 2024 · Journal of Cheminformatics | 将片段虚拟合成与全局优化结合，为目标函数驱动的结构搜索提供可比较的搜索基线。 | 摘要级初筛；证据待复核 |
| CS-0061 · [SyntheMol](https://doi.org/10.1038/s42256-024-00809-7) | 2024 · Nature Machine Intelligence | 在反应定义的超大候选空间中用树搜索设计抗菌分子，连接生成、合成选择与实验评价。 | 摘要级初筛；证据待复核 |
| CS-0069 · [SynNet](https://openreview.net/forum?id=FRxhHdnxt1) | 2022 · ICLR | 将合成树生成与分子设计放入同一条件生成任务，连接可购买砌块、反应模板和性质优化。 | 摘要级初筛；证据待复核 |

### CS-0009 · ChemBang

**题名：** ChemBang: Expanding the Chemical Space Around Small Molecules

**发表状态：** 正式发表

**标签：** matched-molecular-pairs, chemical-transformations, local-expansion, scaffold-editing

**精读问题：** 变换提取所用目录会带来怎样的空间偏向？常见变换和可购性指标能支持多强的可合成性判断？

**核查来源：** [publisher_search_result](https://onlinelibrary.wiley.com/doi/10.1002/minf.70036)

### CS-0019 · PrexSyn

**题名：** Efficient and Programmable Exploration of Synthesizable Chemical Space

**发表状态：** 正式发表

**标签：** decoder-only-transformer, property-queries, synthetic-pathways, space-coverage

**精读问题：** 逻辑组合的性质查询如何改变可达空间覆盖？高路径重建率是否等同于实验可合成性？

**核查来源：** [conference_search_result](https://openreview.net/forum?id=xDlIer2UnI)；[publisher_search_result](https://openreview.net/pdf/ad1b83a754e8d3fc2e62abb280e560f2b1bc58b1.pdf)；[abstract_page](https://arxiv.org/abs/2512.00384)；[author_page](https://luost.me/publications)

### CS-0021 · SpaceGFN

**题名：** Designing the Haystack: Programmable Chemical Space for Generative Molecular Discovery

**发表状态：** 预印本（未经同行评议）

**标签：** GFlowNet, programmable-space, reaction-consistent-editing, building-blocks

**精读问题：** 可编程空间引入的化学先验如何改变覆盖和偏差？不同宇宙中的优化分数能否直接比较？

**核查来源：** [abstract_page](https://arxiv.org/abs/2603.00614)

### CS-0022 · SyntheMol-RL

**题名：** SyntheMol-RL: a flexible reinforcement learning framework for designing easily synthesizable antibiotics

**发表状态：** 正式发表

**标签：** reinforcement-learning, multi-objective, antibiotics, experimental-validation

**精读问题：** 与树搜索和虚拟筛选相比，优势来自策略泛化、目标权重还是后处理？不同阶段的实验分母是什么？

**核查来源：** [abstract_page](https://pubmed.ncbi.nlm.nih.gov/42026234/)

### CS-0023 · SynthSense

**题名：** Synthesizability via reward engineering: expanding generative molecular design into synthetic space

**发表状态：** 正式发表

**标签：** retrosynthetic-feedback, reward-engineering, route-coherence, parallel-synthesis

**精读问题：** 奖励共同合成路线会不会导致过度开发少数化学型？虚拟并行合成板覆盖与实际合成成功如何对照？

**核查来源：** [publisher_search_result](https://pubs.rsc.org/en/content/articlehtml/2026/sc/d5sc09263a)；[publisher_search_result](https://pubmed.ncbi.nlm.nih.gov/41953480/)

### CS-0006 · SynFormer

**题名：** Generative AI for navigating synthesizable chemical space

**发表状态：** 正式发表

**标签：** synthetic-pathways, building-blocks, local-search, global-search

**精读问题：** 反应规则允许的空间与模型实际可达空间有多大差距？规划可行性与实验成功如何区分？

**核查来源：** [abstract_page](https://pubmed.ncbi.nlm.nih.gov/41052333/)

### CS-0038 · RxnFlow

**题名：** Generative Flows on Synthetic Pathway for Drug Design

**发表状态：** 正式发表

**标签：** GFlowNet, action-subsampling, pocket-conditioned, reaction-templates

**精读问题：** 动作子采样怎样影响覆盖与奖励估计？无需重训扩展目录时，哪些反应与构建块假设仍须满足？

**核查来源：** [conference_search_result](https://proceedings.iclr.cc/paper_files/paper/2025/hash/24d36eee157559e0d2549455fba28f6a-Abstract-Conference.html)；[conference_paper](https://proceedings.iclr.cc/paper_files/paper/2025/file/24d36eee157559e0d2549455fba28f6a-Paper-Conference.pdf)；[abstract_page](https://arxiv.org/abs/2410.04542)

### CS-0042 · SynFlowNet

**题名：** SynFlowNet: Design of Diverse and Novel Molecules with Synthesis Constraints

**发表状态：** 正式发表

**标签：** GFlowNet, reaction-action-space, building-blocks, diversity

**精读问题：** 反应编码为何会产生无效的反向轨迹？前向和后向策略如何影响模式覆盖及独立逆合成评估？

**核查来源：** [conference_paper](https://proceedings.iclr.cc/paper_files/paper/2025/hash/7495fa446f10e9edef6e47b2d327596e-Abstract-Conference.html)；[conference_paper](https://proceedings.iclr.cc/paper_files/paper/2025/file/7495fa446f10e9edef6e47b2d327596e-Paper-Conference.pdf)；[abstract_page](https://arxiv.org/abs/2405.01155)

### CS-0045 · ChemProjector

**题名：** Projecting Molecules into Synthesizable Chemical Spaces

**发表状态：** 正式发表

**标签：** transformer, synthetic-pathways, local-search, analogue-generation

**精读问题：** 从原结构投影到可达类似物会改变多少目标性质？路径重建与实验合成之间还需要哪些验证？

**核查来源：** [conference_paper](https://proceedings.mlr.press/v235/luo24a.html)；[abstract_page](https://arxiv.org/abs/2406.04628)

### CS-0046 · ClickGen

**题名：** ClickGen: Directed exploration of synthesizable chemical space via modular reactions and reinforcement learning

**发表状态：** 正式发表

**标签：** click-chemistry, reinforcement-learning, inpainting, modular-reactions

**精读问题：** 少量模块化反应能覆盖哪些骨架？如何分别评价预测结合、独立合成规划与实验结果？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-024-54456-y)

### CS-0048 · CSearch

**题名：** CSearch: chemical space search via virtual synthesis and global optimization

**发表状态：** 正式发表

**标签：** virtual-synthesis, global-optimization, BRICS, surrogate-scoring

**精读问题：** 搜索后候选上的代理评分误差是否扩大？BRICS规则下的可组合性与真实可合成性如何区分？

**核查来源：** [article_page](https://link.springer.com/article/10.1186/s13321-024-00936-8)

### CS-0061 · SyntheMol

**题名：** Generative AI for designing and validating easily synthesizable and structurally novel antibiotics

**发表状态：** 正式发表

**标签：** Monte-Carlo-tree-search, antibiotics, building-blocks, experimental-validation

**精读问题：** 生成空间的边界由哪些反应和砌块决定？合成与生物测试的筛选漏斗如何影响新颖性和命中解释？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s42256-024-00809-7)

### CS-0069 · SynNet

**题名：** Amortized Tree Generation for Bottom-up Synthesis Planning and Synthesizable Molecular Design

**发表状态：** 正式发表

**标签：** synthetic-trees, building-blocks, genetic-algorithm, synthesis-aware

**精读问题：** 优化条件嵌入能到达哪些合成树？反应模板与砌块目录怎样限制搜索覆盖和类比物推荐？

**核查来源：** [conference_search_result](https://openreview.net/forum?id=FRxhHdnxt1)；[abstract_page](https://arxiv.org/abs/2110.06389)；[publisher_search_result](https://openreview.net/pdf/9a1a1ce4faf67f9a0f649866c9158c2f0f055db1.pdf)

## 反馈与迭代搜索

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| CS-0034 · [MF-BO Drug Discovery](https://doi.org/10.1021/acscentsci.4c01991) | 2025 · ACS Central Science | 把对接、单点抑制率和剂量反应作为不同保真度，研究化学空间中候选与实验层级的联合选择。 | 摘要级初筛；证据待复核 |
| CS-0035 · [MolDAIS](https://doi.org/10.1039/d5dd00188a) | 2025 · Digital Discovery | 在预计算描述符库中随反馈识别任务相关子空间，为低数据条件下的候选库优化提供可解释路线。 | 摘要级初筛；证据待复核 |
| CS-0037 · [Multi-level BO](https://doi.org/10.1039/d5sc03855c) | 2025 · Chemical Science | 通过多种粗粒化分辨率压缩候选空间，将低分辨率邻域信息传给高分辨率的自由能优化。 | 摘要级初筛；证据待复核 |
| CS-0059 · [RL–AL](https://doi.org/10.1039/d3sc04653b) | 2024 · Chemical Science | 将主动选样嵌入生成式强化学习，考察非平稳候选分布、代理误差和昂贵评分预算之间的相互作用。 | 摘要级初筛；证据待复核 |
| CS-0003 · [MolPAL](https://doi.org/10.1039/d0sc06805e) | 2021 · Chemical Science | 提供在固定候选库中按批次选样、评价并更新代理模型的对照路线。 | 摘要级初筛；证据待复核 |

### CS-0034 · MF-BO Drug Discovery

**题名：** Bayesian Optimization over Multiple Experimental Fidelities Accelerates Automated Discovery of Drug Molecules

**发表状态：** 正式发表

**标签：** multifidelity, Bayesian-optimization, autonomous-laboratory, HDAC-inhibitors

**精读问题：** 何种空间多样性与保真度相关性使多保真搜索有益？对接到合成再到活性测定的成本如何统一比较？

**核查来源：** [abstract_page](https://pubmed.ncbi.nlm.nih.gov/40028358/)

### CS-0035 · MolDAIS

**题名：** Adaptive subspace Bayesian optimization over molecular descriptor libraries for data-efficient chemical design

**发表状态：** 正式发表

**标签：** Bayesian-optimization, adaptive-subspace, molecular-descriptors, low-data

**精读问题：** 自适应子空间相对固定降维改善了哪些搜索任务？子空间不确定性和推断成本是否计入评价？

**核查来源：** [publisher_search_result](https://pubs.rsc.org/en/content/articlehtml/2025/dd/d5dd00188a)

### CS-0037 · Multi-level BO

**题名：** Navigating chemical space: multi-level Bayesian optimization with hierarchical coarse-graining

**发表状态：** 正式发表

**标签：** Bayesian-optimization, coarse-graining, latent-space, multilevel-search

**精读问题：** 层级压缩怎样平衡组合复杂度与化学细节？粗粒化膜模型中的优势能否迁移到其他分子目标？

**核查来源：** [publisher_search_result](https://pubs.rsc.org/en/content/articlehtml/2025/sc/d5sc03855c)；[publisher_search_result](https://pubmed.ncbi.nlm.nih.gov/40787218/)

### CS-0059 · RL–AL

**题名：** Sample efficient reinforcement learning with active learning for molecular design

**发表状态：** 正式发表

**标签：** active-learning, reinforcement-learning, oracle-budget, multi-objective

**精读问题：** 在相同真实oracle调用预算下能找到多少独特骨架？代理预测值用于选样与用于更新策略的效果是否不同？

**核查来源：** [publisher_search_result](https://pubs.rsc.org/en/content/articlehtml/2024/sc/d3sc04653b)

### CS-0003 · MolPAL

**题名：** Accelerating high-throughput virtual screening through molecular pool-based active learning

**发表状态：** 正式发表

**标签：** active-learning, Bayesian-optimization, library-screening, docking-oracle

**精读问题：** 调用预算与批次策略如何比较？计算评分反馈与真实活性反馈有什么证据差别？

**核查来源：** [article_page](https://pmc.ncbi.nlm.nih.gov/articles/PMC8188596/)；[abstract_page](https://arxiv.org/abs/2012.07127)

## 评价与可靠性

| 编号 / 工作 | 年份 / 出处 | 收录用途 | 核查状态 |
|---|---|---|---|
| CS-0012 · [Diversity vs. scaling](https://doi.org/10.1038/s44386-026-00056-3) | 2026 · npj Drug Discovery | 比较模型扩容、数据扩容和训练集多样化对命中生成与结构多样性的影响。 | 摘要级初筛；证据待复核 |
| CS-0015 · [Molecule-generation evaluation review](https://doi.org/10.1021/acs.jcim.6c02405) | 2026 · Journal of Chemical Information and Modeling | 整合生成架构、通用与口袋条件任务及常用基准，作为整理比较维度的综述入口。 | 摘要级初筛；证据待复核 |
| CS-0016 · [MolGenBench](https://doi.org/10.1038/s41467-026-78105-8) | 2026 · Nature Communications | 结合从头生成和命中到先导优化，评价靶点相关活性空间的覆盖、泛化与结构风险。 | 摘要级初筛；证据待复核 |
| CS-0024 · [TarPass](https://doi.org/10.1002/advs.75411) | 2026 · Advanced Science | 以靶点关键相互作用和活性分子参照检验生成器是否利用了靶点信息。 | 摘要级初筛；证据待复核 |
| CS-0025 · [Unfamiliarity / JMM](https://doi.org/10.1038/s42256-026-01216-w) | 2026 · Nature Machine Intelligence | 以联合重构和性质预测估计分布偏移，并连接新颖候选的可靠筛选。 | 摘要级初筛；证据待复核 |
| CS-0030 · [DyRAMO](https://doi.org/10.1038/s41467-025-57582-3) | 2025 · Nature Communications | 将多个性质模型的适用域与多目标设计连接，讨论预测可靠性如何约束探索。 | 摘要级初筛；证据待复核 |
| CS-0032 · [Evaluation choices](https://doi.org/10.1186/s13321-025-01108-y) | 2025 · Journal of Cheminformatics | 分析生成库规模与常用指标的混杂，为公平比较和候选选择提供检验维度。 | 摘要级初筛；证据待复核 |
| CS-0057 · [MolScore](https://doi.org/10.1186/s13321-024-00861-w) | 2024 · Journal of Cheminformatics | 统一评分函数、分子准备与生成评价，便于构建可复用的目标导向比较任务。 | 摘要级初筛；证据待复核 |
| CS-0063 · [#Circles](https://openreview.net/forum?id=Yo06F8kfMa1) | 2023 · ICLR 2023 | 通过覆盖度度量的公理和实证比较，区分化学空间覆盖与常见多样性指标。 | 摘要级初筛；证据待复核 |
| CS-0067 · [PMO](https://doi.org/10.52202/068431-1551) | 2022 · NeurIPS 2022 · Datasets and Benchmarks | 将评价调用预算纳入目标优化基准，便于比较搜索效率而不只比较最终最高分。 | 摘要级初筛；证据待复核 |
| CS-0002 · [GuacaMol](https://doi.org/10.1021/acs.jcim.8b00839) | 2019 · Journal of Chemical Information and Modeling | 为分布学习、目标导向优化与传统搜索基线提供标准化评价入口。 | 摘要级初筛；证据待复核 |

### CS-0012 · Diversity vs. scaling

**题名：** Diversity Beats Size Scaling for Chemical Language Models

**发表状态：** 正式发表

**标签：** data-curation, diversity, scaling, chemical-language-model

**精读问题：** 如何控制训练对数量和采样预算，才能分离数据多样性与模型规模的贡献？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s44386-026-00056-3)

### CS-0015 · Molecule-generation evaluation review

**题名：** A Systematic Evaluation of Molecule Generation Models for De Novo Drug Design: From Benchmarks to Practical Insights

**发表状态：** 正式发表

**标签：** review, benchmark, molecular-generation, evaluation

**精读问题：** 各论文报告的成绩是否使用同一数据、采样和评价条件，哪些差异应避免直接横比？

**核查来源：** [publisher_search_result](https://pubs.acs.org/doi/10.1021/acs.jcim.6c02405)

### CS-0016 · MolGenBench

**题名：** Evaluating generative models for structure-based drug discovery from de novo design to lead optimization

**发表状态：** 正式发表

**标签：** benchmark, target-awareness, bioactive-space, lead-optimization

**精读问题：** 已知活性分子的重发现、未见靶点测试和结构合理性分别能支持哪些探索结论？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-026-78105-8)

### CS-0024 · TarPass

**题名：** Revisiting Target-Aware de novo Molecular Generation with TarPass: Between Rational Design and Texas Sharpshooter

**发表状态：** 正式发表

**标签：** benchmark, target-specificity, protein-ligand-interactions, drug-likeness

**精读问题：** 与随机采样和非条件模型比较时，靶点特异性、可合成性与类药性是否同步改善？

**核查来源：** [abstract_page](https://pubmed.ncbi.nlm.nih.gov/42018135/)

### CS-0025 · Unfamiliarity / JMM

**题名：** Molecular deep learning at the edge of chemical space

**发表状态：** 正式发表

**标签：** out-of-distribution, reconstruction, uncertainty, library-screening

**精读问题：** 重构误差、嵌入距离与预测不确定性如何影响训练空间边缘的候选优先级？

**核查来源：** [pubmed_search_result](https://pubmed.ncbi.nlm.nih.gov/42037759/)

### CS-0030 · DyRAMO

**题名：** A data-driven generative strategy to avoid reward hacking in multi-objective molecular design

**发表状态：** 正式发表

**标签：** reward-hacking, applicability-domain, multi-objective, Bayesian-optimization

**精读问题：** 适用域阈值调整会怎样改变可达空间，代理分数改善是否对应可信的性质改进？

**核查来源：** [publisher_search_result](https://www.nature.com/articles/s41467-025-57582-3)

### CS-0032 · Evaluation choices

**题名：** How evaluation choices distort the outcome of generative drug discovery

**发表状态：** 正式发表

**标签：** evaluation, sampling-budget, diversity, distribution-learning

**精读问题：** 在生成数量不同的情况下，唯一性、多样性和分布相似度还能直接比较吗？

**核查来源：** [article_page](https://link.springer.com/article/10.1186/s13321-025-01108-y)

### CS-0057 · MolScore

**题名：** MolScore: a scoring, evaluation and benchmarking framework for generative models in de novo drug design

**发表状态：** 正式发表

**标签：** benchmark, scoring, multi-parameter, generative-design

**精读问题：** 评分变换、聚合、多样性过滤及分子准备的选择如何影响搜索路线和方法排名？

**核查来源：** [article_page](https://link.springer.com/article/10.1186/s13321-024-00861-w)

### CS-0063 · #Circles

**题名：** How Much Space Has Been Explored? Measuring the Chemical Space Covered by Databases and Machine-Generated Molecules

**发表状态：** 正式发表

**标签：** coverage, diversity, axiomatic-analysis, benchmark

**精读问题：** 指纹、距离阈值和采样规模改变时，#Circles衡量的覆盖范围会怎样变化？

**核查来源：** [conference_search_result](https://openreview.net/forum?id=Yo06F8kfMa1)；[abstract_page](https://arxiv.org/abs/2112.12542)

### CS-0067 · PMO

**题名：** Sample Efficiency Matters: A Benchmark for Practical Molecular Optimization

**发表状态：** 正式发表

**标签：** benchmark, oracle-budget, sample-efficiency, goal-directed

**精读问题：** 在相同oracle预算、初始化和随机种子下，方法排名是否仍成立？

**核查来源：** [conference_paper](https://proceedings.neurips.cc/paper_files/paper/2022/hash/8644353f7d307baaf29bc1e56fe8e0ec-Abstract-Datasets_and_Benchmarks.html)

### CS-0002 · GuacaMol

**题名：** GuacaMol: Benchmarking Models for de Novo Molecular Design

**发表状态：** 正式发表

**标签：** benchmark, distribution-learning, goal-directed, multi-objective

**精读问题：** 基准分数能说明哪些探索能力，又遗漏了哪些预算、合成与功能问题？

**核查来源：** [publisher_search_result](https://pubs.acs.org/doi/10.1021/acs.jcim.8b00839)
