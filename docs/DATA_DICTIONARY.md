# 字段与核查状态

唯一数据源为 `data/papers.json`。脚本不调用远程 JSON Schema 服务。

| 字段 | 含义 |
|---|---|
| id | 本库稳定编号；不随题名或年份修订变化 |
| short_name / title | 便于导航的简称 / 经来源核对的完整题名 |
| authors | 可选作者列表；尚未为所有条目补齐 |
| year / online_date | 正式引用年份 / 正式版首次在线日期；仅预印本使用首次公开年份与日期，未知日期使用 null |
| venue / publication_status | 出处 / published 或 preprint |
| doi / related_identifiers | 规范化 DOI（没有时为 null）/ arXiv、PubMed、预印本或其他稳定标识与版本关联 |
| primary_category / tags | 唯一主类 / 可交叉检索的标签 |
| relevance_note | 收录理由，不冒充作者结论 |
| reading_question | 后续阅读全文需要回答的问题 |
| translations.en.relevance_note / translations.en.reading_question | 对应收录理由和阅读问题的英文文案；当前 69 条记录均须填写 |
| sources | 实际核查来源的 URL 与核查层级 |
| metadata_verified_on | 题录核查日期，使用 Asia/Shanghai 的日期 |
| reading_status | metadata_only、abstract_checked、fulltext_reviewed |
| evidence_review_status | pending 或 reviewed |
| evidence_types | 复核后填写：computational、retrospective_experimental_data、prospective_synthesis、prospective_bioassay、prospective_structural、iterative_wet_lab |
| evidence_locators | 支持证据分类的原文章节、页码、图或表 |

`evidence_types=[]` 代表尚未核查，不能解释为“没有实验”。摘要提到实验不等于已核查实验流程、样本量或结果分母。

## 双语文案

中文 `relevance_note`、`reading_question` 与 `translations.en` 下的两个英文同名字段一一对应。新增或修改文献时同步维护两种语言，保持问题、限定条件与证据边界一致；不将导读改写成未经核实的性能结论。原始题名、简称、作者、DOI 和版本标识不随语言切换翻译。

英文界面读取 `translations.en`；搜索同时覆盖中英导读与阅读问题。浏览器 CSV 导出按当前语言选择列头和导读，并保留原始书目信息。

## 标识、日期与版本

- 有 DOI 时使用小写、无 `https://doi.org/` 前缀的规范形式。部分正式会议论文没有已核实的出版 DOI，`doi` 使用 `null`，通过 `sources` 中的官方会议论文页访问；不能为满足字段而编造 DOI，也不能把 arXiv 的 DOI 当作会议出版 DOI。
- `related_identifiers` 是版本关联和无 DOI 去重的重要依据，例如 `arxiv:2303.03543`、`pmid:39653846`。无出版 DOI 时应记录可核对的稳定标识，并保留官方来源链接。
- 正式文献的 `year` 使用正式引用年份；`online_date` 使用正式版首次在线日期，不使用 arXiv 初稿日期代替。只有会议日期或预印本日期、而未知正式版在线日期时，填 `null`。仅收录预印本时使用首次公开年份和日期。
- 正式版本优先；关联预印本标识，不另建记录重复计数。`publication_status` 与是否有 DOI 相互独立，无 DOI 不等于预印本。

`sources.level` 区分直接读到的论文页、摘要页、会议页与出版社或 PubMed 的搜索索引结果；它表示实际核查途径，不代表完成全文证据审查。

作者列表为可选字段，目前尚未齐全，也未提供完整 BibTeX 导出。正式引用前应补核作者、卷期页码与版本，不把当前索引当作可直接投稿的参考文献表。

## 全文阅读时补充的内容

采用阅读卡记录：空间定义、候选来源、模型表示、条件信号、搜索策略、每轮更新对象、oracle 类型与调用预算、采样预算、训练/测试划分、关键基线、局限和结论出处。

主动学习、贝叶斯优化和强化学习可以共存，应按实际功能标注；看到“迭代优化”不能自动标为多轮实验主动学习。
