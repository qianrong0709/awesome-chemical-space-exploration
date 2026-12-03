# 检索与更新流程（拟定流程）

首批种子通过 DOI/公开题名查证原始来源；未执行下述完整主题检索，也没有启动定时任务。

## 查询组

按数据库实际语法调整；以下为通用检索逻辑，不保证各平台直接支持相同布尔表达式。

| 主题 | 通用关键词组合 |
|---|---|
| 总体探索 | ("chemical space" OR "molecular space") AND (exploration OR navigation OR coverage) |
| 生成模型 | ("chemical language model" OR "molecular generation") AND (sampling OR exploration OR optimization) |
| 潜空间 | ("molecular latent space" OR "latent optimization") AND (generation OR search) |
| 靶点条件 | ("protein-conditioned" OR "target-conditioned" OR "target-aware") AND ("molecular generation" OR "drug design") |
| 合成约束 | ("synthesizable chemical space" OR "synthesis-aware") AND (generation OR navigation OR search) |
| 反馈学习 | ("active learning" OR "Bayesian optimization") AND ("molecular design" OR "virtual screening") |
| 评价可靠性 | ("molecular generation" OR "chemical space") AND (benchmark OR coverage OR "oracle budget" OR "out-of-distribution") |

## 公开发现来源

候选源包括 arXiv、ChemRxiv、bioRxiv、PubMed、出版社、OpenReview/会议论文集，以及相关清单的新增条目。参考文献回溯和引用追踪应单独记录，不将关联仓库的收录视作原文核验。

## 一次更新

1. 记录检索日期、来源、原样查询、时间范围、翻页范围和结果数；不可得的数字写 `null`。
2. 按题录和摘要筛选；不因期刊层级高而自动纳入。
3. DOI 规范化去重；比较 arXiv ID、正式发表版本和题名变更，必要时人工合并。
4. 为纳入条目设置一个主类和多个标签；保留原始来源 URL。
5. 全文阅读后再记录评价预算、训练/测试划分、实验分母与图表位置。下载 PDF 时先本地转换为 Markdown；扫描文件使用本地 OCR。
6. 运行本地生成与一致性检查，浏览新增差异。综述笔记与个人想法默认保留本机。

## 维护频率建议

可人工每周处理增量、每月查漏补缺。这是工作建议，目前没有配置自动化、后台抓取、云同步或自动发布。

## 论文合并规则

- 同一 DOI 对应一个文献记录。
- 预印本与正式版本通常合并为一个 work，相关标识写入 `related_identifiers`；如果内容明显变化，在阅读卡说明。
- 同一论文跨主题使用标签，不复制记录来增加文献数量。
- 正式发表年份与首次在线日期分别存储；SynGFN 的初始记录示范了 2025 在线、2026 卷期的区别。
