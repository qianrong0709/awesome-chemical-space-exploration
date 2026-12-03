# 检索与更新流程

## 本轮已执行的检索

2026-12-03 按现有七个主题进行定向多源检索，时间重点为 2022—2026 年，并优先筛查 2024—2026 年工作。检索从通用主题词、方法名和已有公开题名出发，再用 DOI、正式会议论文集、出版社、arXiv 和 PubMed 记录核对题录、版本与摘要。

本轮新增 61 篇，全库达到 69 篇：近五年 66 篇、近三年 58 篇，并保留 3 篇较早的基础工作。优先保留正式版本，预印本与正式版作为同一研究关联；目前有 1 篇预印本 SpaceGFN。

[检索日志](../data/search-log.json) 保存了 122 条查询记录及可获得的来源、时间范围与核查信息。部分出版社页面无法直接读取，使用其搜索索引中可见的题录或摘要，并在文献的 `sources.level` 中区别记录。未知的检索命中数保持 `null`；候选数、入选数和查询条数不能当作数据库总命中数。

这轮检索没有统一覆盖各数据库的全部结果页，也未执行完整的系统综述筛选流程。它是一轮有来源记录的主题扩充，不构成穷尽检索；全文证据仍待逐篇复核。

## 后续扩展用查询组

以下是可继续使用的通用检索逻辑，不是对本轮逐条查询语法的复述。本轮原样查询以日志为准。后续按数据库实际语法调整，不保证各平台直接支持相同布尔表达式。

| 主题 | 通用关键词组合 |
|---|---|
| 总体探索 | ("chemical space" OR "molecular space") AND (exploration OR navigation OR coverage) |
| 生成模型 | ("chemical language model" OR "molecular generation") AND (sampling OR exploration OR optimization) |
| 潜空间 | ("molecular latent space" OR "latent optimization") AND (generation OR search) |
| 靶点条件 | ("protein-conditioned" OR "target-conditioned" OR "target-aware") AND ("molecular generation" OR "drug design") |
| 合成约束 | ("synthesizable chemical space" OR "synthesis-aware") AND (generation OR navigation OR search) |
| 反馈学习 | ("active learning" OR "Bayesian optimization") AND ("molecular design" OR "virtual screening") |
| 评价可靠性 | ("molecular generation" OR "chemical space") AND (benchmark OR coverage OR "oracle budget" OR "out-of-distribution") |

## 可继续跟踪的公开来源

候选源包括 arXiv、ChemRxiv、bioRxiv、PubMed、出版社、OpenReview/会议论文集，以及相关清单的新增条目。参考文献回溯和引用追踪应单独记录，不将关联仓库的收录视作原文核验。

## 后续每次更新

1. 记录检索日期、来源、原样查询、时间范围、翻页范围和结果数；不可得的数字写 `null`。
2. 按题录和摘要筛选；不因期刊层级高而自动纳入。
3. DOI 规范化去重；没有 DOI 时结合正式来源 URL、arXiv 等标识与题名查重。比较正式发表版本和题名变更，必要时人工合并。
4. 为纳入条目设置一个主类和多个标签；保留原始来源 URL。
5. 全文阅读后再记录评价预算、训练/测试划分、实验分母与图表位置。下载 PDF 时先本地转换为 Markdown；扫描文件使用本地 OCR。
6. 运行本地生成与一致性检查，浏览新增差异。综述笔记与个人想法默认保留本机。

## 维护频率建议

可人工每周处理增量、每月查漏补缺。这是工作建议，目前没有配置自动化、后台抓取、云同步或自动发布。

## 论文合并规则

- 同一 DOI 对应一个文献记录；无 DOI 会议论文使用官方论文页及其他稳定标识，不编造 DOI。
- 预印本与正式版本通常合并为一个 work，相关标识写入 `related_identifiers`；如果内容明显变化，在阅读卡说明。
- 同一论文跨主题使用标签，不复制记录来增加文献数量。
- 正式发表年份与正式版首次在线日期分别存储；SynGFN 为 2025 在线、2026 卷期的例子。`online_date` 不用 arXiv 初稿日期代替正式版在线日期，未知时填 `null`。仅收录预印本时按首次公开日期记录。
