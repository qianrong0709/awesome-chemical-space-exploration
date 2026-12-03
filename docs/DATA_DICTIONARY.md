# 字段与核查状态

唯一数据源为 `data/papers.json`。脚本不调用远程 JSON Schema 服务。

| 字段 | 含义 |
|---|---|
| id | 本库稳定编号；不随题名或年份修订变化 |
| short_name / title | 便于导航的简称 / 经来源核对的完整题名 |
| year / online_date | 正式引用年份 / 首次在线日期；未知日期使用 null |
| venue / publication_status | 出处 / published 或 preprint |
| doi / related_identifiers | 规范化 DOI / 预印本或其他版本标识 |
| primary_category / tags | 唯一主类 / 可交叉检索的标签 |
| relevance_note | 收录理由，不冒充作者结论 |
| reading_question | 后续阅读全文需要回答的问题 |
| sources | 实际核查来源的 URL 与核查层级 |
| metadata_verified_on | 题录核查日期，使用 Asia/Shanghai 的日期 |
| reading_status | metadata_only、abstract_checked、fulltext_reviewed |
| evidence_review_status | pending 或 reviewed |
| evidence_types | 复核后填写：computational、retrospective_experimental_data、prospective_synthesis、prospective_bioassay、prospective_structural、iterative_wet_lab |
| evidence_locators | 支持证据分类的原文章节、页码、图或表 |

`evidence_types=[]` 代表尚未核查，不能解释为“没有实验”。摘要提到实验不等于已核查实验流程、样本量或结果分母。

初始数据没有完整作者表和 BibTeX 导出；正式引用前应补核作者、卷期页码与版本，不把当前索引当作可直接投稿的参考文献表。

## 全文阅读时补充的内容

采用阅读卡记录：空间定义、候选来源、模型表示、条件信号、搜索策略、每轮更新对象、oracle 类型与调用预算、采样预算、训练/测试划分、关键基线、局限和结论出处。

主动学习、贝叶斯优化和强化学习可以共存，应按实际功能标注；看到“迭代优化”不能自动标为多轮实验主动学习。
