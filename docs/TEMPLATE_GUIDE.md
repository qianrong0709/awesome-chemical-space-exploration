# 复用文献网站模板

本项目把文献数据与界面分开：`templates/` 维护页面结构，`scripts/build_site.py` 用 Python 标准库生成四个独立 HTML 页面，`assets/` 负责显示与交互，`assets/site-config.js` 保存站点名称与分类展示配置，`data/papers.json` 保存文献记录、中文分类名称及文献的英文导读。没有 CDN、远程字体、外部嵌入或自动远程请求；本地生成器与服务器都不需要第三方依赖或前端打包工具。

## 四页模板结构

| 模板或文件 | 用途 |
|---|---|
| `templates/site-shell.html` | 共用 head、SVG 图标、导航、语言按钮、主内容容器、页脚与无脚本提示 |
| `templates/pages/home.html` → `index.html` | 概览首屏、动态球体、文献统计与三个页面入口 |
| `templates/pages/map.html` → `map.html` | 分类 × 年份热图与主题入口 |
| `templates/pages/papers.html` → `papers.html` | 搜索、筛选与文献列表 |
| `templates/pages/papers-overlays.html` | 仅文献库使用的比较栏、详情/比较对话框与操作提示 |
| `templates/pages/about.html` → `about.html` | 收录方法与文献库入口 |
| `scripts/build_site.py` | 维护页面标题、描述、导航名称与模板组合规则 |
| `assets/i18n.js` | 静态中英文词条、语言选择、URL 与浏览器记忆 |

页面模板保留各自主要内容，共用内容只在 shell 维护。shell 使用 Python `string.Template` 的 `${…}` 占位符；不要把生成的 HTML 反向粘贴回模板。`body[data-page]` 分别是 `home`、`map`、`papers`、`about`，前端据此初始化相应交互。四页统一使用 `main#main-content` 与跳转入口；当页导航有 `active` 和 `aria-current="page"`。首页 `.home-portal` 内的三个 `.portal-link` 使用真实页面地址，每项包含 `h2`、说明 `p` 和 SVG 箭头。子页主标题使用 `.section-heading h1`。

每页按顺序载入 `site-config.js`、`i18n.js`、`catalog-core.js` 和 `app.js`；只有首页载入 `hero.js`。模板中的导航和行动入口均应链接到真实 HTML 文件，不要恢复 `#landscape`、`#library` 等单页导航。

```sh
python3 scripts/build_site.py
python3 scripts/build_site.py --check
```

`--check` 不写文件；除确认模板与四页输出一致，还检查唯一 ID、主内容入口、当前导航、本地资源与页面链接、片段目标及脚本分配。根目录 HTML 是可直接提供给本地服务器的生成文件，修改模板后须重新生成。页面模板不读取或复制文献数据。

## 中英文维护

语言按钮切换中文与 English。`?lang=zh`、`?lang=en` 可指定页面语言，URL 参数优先于本机浏览器记忆；没有参数和记忆时默认中文。语言单独保存在 `assets/i18n.js` 定义的 `chemical-space-radar:language:v1`，与待读的 `storageKey` 分开。页面间跳转保留语种，切换时保留筛选条件与待读状态。

静态文字通过模板中的 `data-i18n`、`data-i18n-html` 和对应属性标记连接到 `assets/i18n.js` 的双语词条。`app.js` 动态内容使用 `L(zh, en)` 辅助函数；文献导读从 `data/papers.json` 的 `translations.en.relevance_note`、`translations.en.reading_question` 读取。当前 69 条记录均须具备这两个英文字段，新增条目时也应同时填写。原始题名、简称、作者和文献标识保持原文。

搜索同时覆盖中英导读和阅读问题。`CatalogCore.toCSV(papers, categories, language)` 的第三个参数使用 `en` 时导出英文列头及英文导读；调用方应同时传入当前语言的分类名称。默认导出中文，保留 CSV 的 BOM 与公式注入防护。

## 复用到多肽等新主题

先把项目复制到新的、未经云同步的本地目录，例如 `~/projects/peptide-literature-radar/`。应替换整条文献记录及其真实来源，不能只改题名而保留旧 DOI 或旧版本标识。

1. 编辑 `assets/site-config.js`：修改 `name`、`accent` 与 `categories`。分类展示配置可填写英文名 `en`、短名 `short`、图标 `icon`、颜色 `color` 和描述 `description`；`icon` 使用 HTML 内联 SVG symbol 名称（如 `layers`、`target`），沿用原有配置结构。网站采用固定深海科技配色，颜色变量和组件样式位于 `assets/styles.css`，球体配色位于 `assets/hero.js`。
2. 编辑 `data/papers.json` 的 `categories`：定义新主题的分类标识与中文显示名称，并让其键与 `site-config.js` 中的分类键对应。多肽主题建议按任务设置“天然序列挖掘与候选筛选”“功能与性质预测”“结构与相互作用建模”“已有肽改造与优化”“从头生成与条件设计”“实验反馈与评价”。线性肽、环肽和非天然氨基酸属于分子类型标签，语言模型、扩散模型属于方法标签。这些是分类建议，不代表已检索到对应论文。
3. 替换 `papers` 数组：加入实际核对过的多肽文献，每篇的 `primary_category` 必须对应 `categories` 中的键，同时填写中文导读与 `translations.en` 英文导读和阅读问题。标签记录可交叉查询的概念，例如环肽、非天然氨基酸、序列生成或膜通透性。
4. 修改 `templates/site-shell.html` 中的静态品牌、`templates/pages/` 中的首页介绍和范围文案、`assets/i18n.js` 中相应双语词条，以及 `scripts/build_site.py` 中的页面标题、描述与导航名称；这些内容没有全部移入配置文件。同步更新 README、`docs/SCOPE.md`、`docs/REVIEW_OUTLINE.md` 与 `docs/SEARCH_PROTOCOL.md`，使新主题的范围和证据边界一致。
5. 更新数据的 `updated_on`，运行生成器与检查，再启动网站并逐项核对交互。

```sh
python3 scripts/build_site.py
python3 scripts/build_site.py --check
python3 scripts/build_catalog.py
python3 scripts/build_catalog.py --check
python3 scripts/serve.py --port 8766
```

在浏览器打开 [http://127.0.0.1:8766/](http://127.0.0.1:8766/)。使用不同端口可以同时查看原站和新站。

`site-config.js` 的 `dataUrl` 默认为 `data/papers.json`，只有更换数据文件位置时才需要调整。`storageKey` 是本机浏览器保存条目时使用的命名空间；复用时换成新名称，例如 `peptide-literature-radar:saved:v1`；同时将 `assets/i18n.js` 的语言记忆键换成 `peptide-literature-radar:language:v1`，避免同一浏览器来源下不同项目互相混淆。

`papers.json` 的分类键负责关联记录，值负责中文显示，例如：

```json
{
  "categories": {
    "sequence_representation": "序列与表示",
    "generation_optimization": "生成与优化",
    "evaluation_reliability": "评价与可靠性"
  },
  "papers": []
}
```

以上只展示分类配置的局部结构，不是可以直接替换整份文件的完整数据。保留 `schema_version`、日期、时区等顶层字段，并参照 [字段字典](DATA_DICTIONARY.md) 填写每条真实记录。

## 界面如何使用数据

| 界面功能 | 对应数据与维护注意事项 |
|---|---|
| 搜索 | 使用题名、简称、标签、作者、关联标识及中英导读和阅读问题；保持文字简洁、可检索 |
| 筛选 | 根据主类、年份与核查状态筛选；主类键必须有效 |
| 分类 × 年份热图 | 从现有记录统计分布；空分类可以保留为待补充方向 |
| 文献详情 | 显示 DOI（如有）、官方论文入口、收录理由、精读问题和核查状态；无 DOI 时使用已核对的正式来源链接 |
| 文献比较 | 并排查看所选记录，帮助比较方法与证据边界；不自动生成性能结论 |
| CSV 导出 | 在浏览器本地按当前语种导出筛选结果，保留原始书目信息；不向外部服务发送数据 |

分类与记录变化后，界面从配置及 JSON 读取，不必逐个维护 HTML 文献卡片。站点没有自动检索功能；新增文献、事实核查和证据分类仍需要人工维护。修改配置键、数据结构或新增论文属性时，应同步检查前端与 `scripts/build_catalog.py` 的兼容性。

## 记录与证据边界

`data/papers.json` 是唯一文献数据源。不要手动编辑生成的 `docs/PAPERS.md` 或 `data/papers.csv`；下次运行生成器会覆盖它们。

当前文献使用形如 `CS-0001` 的稳定编号；有 DOI 时使用小写规范形式且不能重复，没有已核实 DOI 时用 `null` 并保留官方论文入口与稳定标识。编号可继续沿用 `CS-` 前缀，它不影响多肽分类。若希望更换编号前缀，需要同时修改生成器的编号规则与相关显示文案，不能只改单条记录。

新论文至少填写题名、简称、年份、出处、发表状态、唯一主类、标签、中英收录理由与阅读问题、核查来源与核查日期。`doi` 可以是已核实的 DOI 或 `null`；`related_identifiers` 保存 arXiv 等稳定标识和版本关联，作者列表可选但正式引用前需补核。

`year` 使用正式引用年份，`online_date` 使用正式版首次在线日期；未知可用 `null`，不把预印本初稿日期当作正式版日期。仅收录预印本时使用首次公开年份与日期。预印本和正式版本通过 `related_identifiers` 关联，避免重复计数。检索日期、原样查询和来源信息另存于 `data/search-log.json`。

只核对题录时使用 `metadata_only`，读过摘要使用 `abstract_checked`；只有完成全文复核才使用 `fulltext_reviewed`。证据未复核时，`evidence_review_status` 保持 `pending`，`evidence_types` 和 `evidence_locators` 保持空数组。空字段表示待核查，不能解释为没有实验。

## 保存与发布

搜索、筛选、收藏、比较与 CSV 导出都在本机完成。主动点击 DOI 或来源链接会打开对应外部网站。不要把未公开研究、全文 PDF、私人笔记或实验数据放入可由静态服务器访问的目录；`.gitignore` 只控制 Git 跟踪，不能控制服务器访问或阻止云同步。

本模板可用 GitHub Pages 托管；发布前请确认所有待发布文件都适合公开。
