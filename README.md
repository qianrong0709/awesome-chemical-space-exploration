# Chemical Space Radar · 化学空间雷达

面向持续阅读与综述写作的化学空间探索文献库。

[浏览网站](https://qianrong0709.github.io/awesome-chemical-space-exploration/) · [文献目录](docs/PAPERS.md) · [结构化数据](data/papers.json) · [检索记录](data/search-log.json)

当前收录 **69 篇文献**，其中 **66 篇发表于近五年（2022—2026）**，**58 篇发表于近三年（2024—2026）**；另保留 3 篇 2018、2019、2021 年的基础工作。近三年文献属于近五年计数的一部分。

以小分子化学空间探索为重点，覆盖空间定义、表示与潜空间、生成与导航、靶点条件、可合成空间、反馈搜索和评价方法。本轮新增 61 篇，优先补充 2024—2026 年研究。全库包括 68 篇正式发表文献和 1 篇预印本（SpaceGFN）；题录与原始来源已逐篇核对，全文证据仍待复核。本轮属于定向多源检索，不代表系统、穷尽的领域清单。

## 网站功能

- 四个独立页面：首页、文献地图、文献库、收录方法。
- 全站支持中文 / English 切换，覆盖导航、筛选、详情及全部 69 条文献导读和阅读问题。
- 采用**深海科技**配色。
- 首页动态球体支持暂停，并适配系统减弱动态设置。
- 主题与年份热图直接跳转到对应文献筛选结果。
- 支持关键词、分类、年份、核查进度筛选，以及待读、详情、最多三篇比较和 CSV 导出；可跨语言搜索，浏览器导出的列头与导读跟随当前语言。
- 待读和语言选择保存在当前浏览器，没有账号或云端同步。

可用 `?lang=zh` 或 `?lang=en` 分享指定语言的页面；URL 参数优先于浏览器记忆，两者都没有时默认中文。论文原始题名、简称、作者与 DOI 等标识符保持原文。

静态网页没有第三方前端依赖、CDN、遥测或远程字体。文献链接由读者主动点击访问。

## 本地运行

需要 Python 3，无需安装第三方包：

```sh
python3 scripts/serve.py
```

打开 <http://127.0.0.1:8765/>。macOS 也可以双击 `Start.command`。端口冲突时使用 `python3 scripts/serve.py --port 8766`。

## 维护文献与页面

`data/papers.json` 是唯一文献数据源。编辑后运行：

```sh
python3 scripts/build_catalog.py
python3 scripts/build_catalog.py --check
```

页面由 `templates/site-shell.html` 和 `templates/pages/` 生成：

```sh
python3 scripts/build_site.py
python3 scripts/build_site.py --check
node scripts/check_site.cjs
```

网站可以由 GitHub Pages 从 `main` 分支根目录托管。根目录的 `.nojekyll` 让页面按普通静态文件发布。

## 阅读与贡献

- [范围与纳入标准](docs/SCOPE.md)
- [综述问题框架](docs/REVIEW_OUTLINE.md)
- [检索与更新流程](docs/SEARCH_PROTOCOL.md)
- [字段与核查状态](docs/DATA_DICTIONARY.md)
- [模板复用指南](docs/TEMPLATE_GUIDE.md)
- [阅读卡模板](templates/PAPER_NOTE.md)
- [贡献说明](CONTRIBUTING.md)

每篇文献指定一个主类，模型与方法使用交叉标签。按 DOI 等稳定标识去重，关联预印本与正式版本。证据“待复核”表示尚未提取相应证据，不能解读为论文没有实验。

分类与热图仅描述本项目已经收录的文献，不能据此推断整个领域的研究数量。目录尚未补齐作者、卷期页码与 BibTeX，不是可直接投稿的参考文献表。

视觉信息组织参考 [virtual-cell-radar](https://github.com/mxqmxqmxq/virtual-cell-radar)，界面与球体动效独立实现。论文及其图文的版权归原作者和出版方，本仓库仅提供元数据、链接与简短原创阅读导向。
