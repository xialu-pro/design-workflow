---
name: opendesign-design
description: OpenDesign HTML 页面生产指南。当需要生成符合 OpenDesign 设计规范的 HTML 页面（按钮、输入框、卡片、导航等 UI 组件）、应用设计规范（栅格/颜色/字号/间距/圆角）、搭建页面框架时使用此 skill。包含 PC/MB 双断点的变量映射硬约束（字号/行高/间距/栅格/图标尺寸的合法取值白名单），覆盖 27 个组件设计规范。生成的 HTML 遵循 opendesign-codegen 工程规范（--o-* 语义 Token、OpenDesign 组件命名、BEM、响应式 Token），可直接作为设计原型或进一步转译为 Vue SFC 生产代码。生成流程含两道硬门——落笔前的规格提取表（含弹窗尺寸选型判定）与交付前的 scripts/check-html.mjs 静态白名单校验（圆角 / 颜色 / 弹窗规格，非零退出禁止交付）。
last_update: 2026-12-22
---

# Design Skill · HTML 页面生成指南

> 🎨 **设计师第一次使用？** → 先读 [references/designer-guide.md](references/designer-guide.md)，里面有角色决策树、输入清单、规范速览卡和推荐交互方式。核心建议：**逐楼层生成，不要一次性生成整页**——逐楼层还原度远高于整页一次性生成。

> 💡 本文件为 AI 执行入口，仅包含生成 HTML 页面所需的指令与约束。完整使用说明、目录结构、协议信息请查看 [README.md](README.md)；请勿全量加载所有子文件，按工作流按需读取即可。
>
> 产出物是**手写 HTML** 的设计原型（遵循 OpenDesign 设计规范、可转译 Vue SFC），不渲染真实组件库；若要的是渲染**真实 OpenDesign 组件**（UMD + CDN）的可运行单文件或工程内代码，走 [`../opendesign-codegen/SKILL.md`](../opendesign-codegen/SKILL.md)。其中整站导航 / 页脚 / Cookie 提示要以真实站点级组件渲染、且项目已使用或确需 OpenDesignPlus 时，再走第二跳 [`../opendesign-plus/SKILL.md`](../opendesign-plus/SKILL.md) 的单文件加载清单。这条分流属**路线级选择**：用户在需求里已点名的照点名办、原话记入确认；判不出用户要哪一种、或需求几种都能满足时，把分流结论列为待决策人确认项请用户拍板后再动手（见下方「生成前门禁」），禁止 AI 自行裁定后只告知结论。

> 🧱 **单文件 HTML 产出从三层底座起步**：上面的分流定的是「走哪条路线」（路线级选择须拍板，见「生成前门禁」）；无论哪条路线，最终落成单文件 HTML 时都以 [`../opendesign-codegen/references/standalone-base.html`](../opendesign-codegen/references/standalone-base.html)（token / 工具 / 组件三层底座，各层独立可选）为起点——用 OpenDesign 设计系统的走 codegen 直出（组件层开 OpenDesign 档，加载链规范见其 [standalone-rendering.md](../opendesign-codegen/references/standalone-rendering.md)）；不用 OpenDesign 的会话直出（不加载 codegen 技能）同样从该底座起步，组件层切「手绘 + token」档，token 层（栅格 / 响应式 / 断点）照常消费。门禁与底座的分工：门禁管路线选择要拍板，底座管选完路线后从哪起步。

> 🔴 **生成前门禁：路线级选择与封闭枚举增删必须用户拍板**。以下两类决定在动手生成前一律作为**待决策人确认项**显式列出请用户拍板（确认随页面需求单、楼层工单等既有确认载体走），禁止 AI 自行裁定后只在交付说明里带一句结论，或事后补记一句「无需拍板」：
>
> 1. **路线级选择**——产出物走手绘 HTML 原型还是渲染真实组件（即上方入口分流）、整页层面的组件库选型（如是否引入站点级组件库）、整页技术形态（可运行单文件还是工程内代码）；
> 2. **封闭枚举的增删**——需求已用「分为 / 包括 / 列举」等字样给出封闭清单（楼层构成、菜单项分组、内容类别、点名组件等）时，增加或删减清单条目必须经用户确认，禁止以「合理扩展」为由自行取舍；枚举字段的取值校验照既有口径办——非法值给出合法值请用户修正，AI 不得自行扩展。
>
> token 级、纯实现级的取值（白名单内的档位选择、模板内实现细节等）不属本门禁，照规范由 AI 自裁，不事事上报。

> 🔴 **生成任何页面前，必读以下硬约束文档**：
> 1. [global/hard-constraints.md](global/hard-constraints.md) — **变量映射硬约束 + 组件组合规则**（合并版）：PC / MB 双断点下，字号 / 行高 / 间距 / 栅格 / 图标尺寸的合法取值白名单，以及按钮对齐 / 排列 / 间距、组件栅格挂靠、卡片间距、禁止组合黑名单及自动校验清单。所有几何数值必须严格选自该白名单，禁止四舍五入、推断或造数。
> 2. [global/responsive-design.md](global/responsive-design.md) — **多端适配设计规范（Responsive Design）**：PC 稿在其他屏幕宽度下是流式压缩、断点换版还是功能降级的判定方法；换版楼层须在楼层工单声明 `adaptive` 字段（断点 + 能力替换形态 + 降级清单），形态从替换模式库选型。**涉及 PC 稿的页面必读**（楼层工单含 `adaptive` 声明或用户要求多端适配时）。
>
> 以上约束**最高优先级**，与下文 [#图标处理规范（核心约束）](#图标处理规范核心约束) 并列，缺一不可。
>
> ⚖️ **规则冲突裁决**：楼层模板（floors/）、组件规范（components/）、示例（references/examples/）与 hard-constraints.md 或本文件「图标处理规范」「通用生成约束」冲突时，**一律以 hard-constraints.md 与本文件为准**。发现冲突 → 停下向用户报告冲突点，禁止各取所需或自行折中。

## 数据资源

栅格、响应式断点、设计变量等数据来自 atomgit 上游仓库。**使用时通过 WebFetch 实时拉取最新版本**，不要 bundle 到本地；**WebFetch 拉取失败时，降级用本地 `../opendesign-tokens/references/` 下的六主题 Token 文件（`tokens-{社区}.md`，离线可用，注意可能落后于上游最新值）**：

| 用途 | URL |
|---|---|
| 栅格规范 | `https://raw.atomgit.com/openeuler/opendesign-token/raw/master/packages/opendesign-token/tokens/grid-token.json` |
| 响应式断点 | `https://raw.atomgit.com/openeuler/opendesign-token/raw/master/packages/opendesign-token/tokens/responsive-token.json` |
| **主题 Token（按目标社区选择）** | 见下表，同一目录下按社区命名 |

**⚠️ 各社区主题 Token 相互独立（openGauss 品牌色为紫色，openEuler 为蓝色），用错社区属最高优先级错误。禁止不识别目标社区就默认拉取 openeuler-token：**

| 社区 | Token URL |
|------|-----------|
| openEuler | `https://raw.atomgit.com/openeuler/opendesign-token/raw/master/packages/opendesign-token/tokens/openeuler-token.json` |
| openGauss | `https://raw.atomgit.com/openeuler/opendesign-token/raw/master/packages/opendesign-token/tokens/opengauss-token.json` |
| 其他社区 | 同一目录下按社区名查找 `{community}-token.json`（先访问仓库确认存在）；仓库无该社区 Token 时停下询问用户，禁止以 openEuler Token 代替 |

本 skill 内 bundled 的资源文件（HTML 生产专用，无上游真源）：

- [references/assets/](references/assets/) — SVG 图标资源（按组件名分子目录，用于 HTML 内联）

## 组件索引

每个组件的详细设计规范见 `components/{name}.md`，涵盖适用场景、变体说明、布局规格、颜色/字体 Token 映射、识别特征。

| 组件 | 说明 | 组件 | 说明 |
|------|------|------|------|
| [OAnchor](components/anchor.md) | 锚点 | [OMessage](components/message.md) | 全局消息 |
| [OBanner](components/banner.md) | 横幅 | [ONavigation](components/navigation.md) | 导航 |
| [OBreadcrumb](components/breadcrumb.md) | 面包屑 | [OPagination](components/pagination.md) | 分页 |
| [OButton](components/button.md) | 按钮 | [ORadio](components/radio.md) | 单选框 |
| [OCard](components/card.md) | 卡片 | [OScrollbar](components/scrollbar.md) | 滚动条 |
| [OCarousel](components/carousel.md) | 幻灯片指示器 | [OSelect](components/select.md) | 选择器 |
| [OCheckbox](components/checkbox.md) | 复选框 | [OStep](components/step.md) | 步骤条 |
| [ODataTable](components/data-table.md) | 数据表格 | [OSwitch](components/switch.md) | 开关 |
| [ODialog](components/dialog.md) | 对话框 | [OTab](components/tab.md) | 标签页 |
| [ODivider](components/divider.md) | 分割线 | [OTag](components/tag.md) | 标签 |
| [ODropdown](components/dropdown.md) | 下拉菜单 | [OToggle](components/toggle.md) | 选择块 |
| [OInput](components/input.md) | 输入框 | | |
| [OLink](components/link.md) | 链接 | | |
| [OLoading](components/loading.md) | 加载 | | |
| [OMenu](components/menu.md) | 菜单 | | |
| [OSearch](components/search.md) | 搜索框 | | |

> 📌 **卡内数据统计栏（stats-bar）**：卡片内出现浏览量 / 点赞 / 评论 / 收藏 / 评分等统计数据行时，一律按 [OCard 规则 7](components/card.md) 的 `.stats-bar` 规格落地（`tip1` 14px / `--o-color-info3` / 图标间距 8px / 统计项间距 16px / 无评分居左 · 含评分时评分居左、其余居右），该规格已列入 [hard-constraints.md §1.3](global/hard-constraints.md) 组合规则——禁止为统计数据自创类名、字号或对齐方式。

> 🧭 **场景 → 组件速查（选型第一步，先查场景再读组件）**：楼层工单选型前，先按内容场景反查本表得到候选组件，再进该组件 `components/{name}.md` 核对适用场景与变体；本表未覆盖的场景，逐个组件按其「适用场景」节反查，两处都对不上时按「规范未覆盖时的分级处理」向用户提出：

| 内容场景 | 组件 | 判别要点 |
|---|---|---|
| 筛选 / 过滤（可多选的过滤选项组） | [OToggle](components/toggle.md) | 承载筛选交互的过滤选择控件（「筛选条件」是其适用场景首条）；已选条件的标签展示用 OTag |
| 单一维度的互斥筛选（排序方式、时间范围） | [ORadio](components/radio.md) | 同组互斥单选；可多选的过滤用 OToggle |
| 状态 / 信息标注（状态标记、版本号、类型标识、已选条件标签） | [OTag](components/tag.md) | 展示型标注，不承载切换交互 |
| 页内导航切换（同页内容模块切换、工具栏选项组） | [OTab](components/tab.md) | 同页内容切换；跨页跳转用导航链接，单次操作用 OButton |
| 操作触发（提交、确认、行内轻量操作） | [OButton](components/button.md) | solid / outline / text 按主次排列（hard-constraints §1.1） |
| 二元开关（设置项启停、功能开关） | [OSwitch](components/switch.md) | 单项二态切换；多选过滤用 OToggle、单选用 ORadio |
| 表单多选 / 列表批量选择 | [OCheckbox](components/checkbox.md) | 多选组合；二元状态快速切换用 OSwitch |
| 全局搜索入口（顶部搜索栏、站点搜索） | [OSearch](components/search.md) | 专用搜索输入控件；普通文本输入用 OInput |

## 图标处理规范（核心约束）

> ⚠️ 本节规则优先级最高，所有生成步骤必须遵守。

### 图标使用规则

**SVG 来源优先级（所有场景统一）**：① `references/assets/` 已有文件（Read 内联）→ ② 手写符合线性风格的 SVG 路径 → ③ CSS（兜底，需注释）

**SVG 内嵌方式**：从 `references/assets/` 读取 SVG 后，**逐属性原样搬运**写入 HTML。

| 属性 | 规格 |
|------|------|
| 尺寸 | 与设计系统图标一致（通常 24×24px，使用硬约束中的图标尺寸 Token） |
| 风格 | 线性（stroke），与 OpenEuler 图标库保持一致 |
| 颜色 | `currentColor`（继承父元素文字色）或 `var(--o-color-*)` 语义 Token |
| 写法 | `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" ...>` 直接内嵌 |
| **搬运** | **逐属性原样搬运：`fill-rule`、`clip-rule`、`opacity`、`fill-opacity`、`transform` 一律保留；禁止仅拷贝 `path` 的 `d` 数据重写标签** |

> **风格判定（强制）**：以浏览器渲染结果为准，不得仅凭源码 `fill`/`stroke` 属性下结论。`fill + fill-rule="evenodd"` 的环形构造，渲染上是线性细线。

---

## 执行工作流

> ⚠️ **核心原则：逐楼层生成，不要一次性生成整页。** 一次性处理整页所有组件规范会导致上下文溢出、细节丢失。逐楼层生成时，AI 每次只需处理 1~2 个组件规范，还原度显著更高。

### 第零步：读取硬约束文档 + 识别目标社区拉取对应Token（强制起手式）

```
读取 global/hard-constraints.md
   — 锁定当前目标设备（MB 或 PC）
   — 明确该设备下字号 / 行高 / 间距 / 栅格 / 图标尺寸的合法取值集合
   — 明确按钮对齐 / 排列优先级 / 间距规则
   — 明确组件栅格挂靠要求、卡片间距规则
   — 明确禁止组合黑名单（Banner 嵌套、多尺寸 Banner 并排、按钮位置等）

【社区识别（必做，禁止跳过）】从需求/PRD/用户输入中识别目标社区
   （openEuler / openGauss / openUBMC / 鲲鹏 / 昇腾…）
   — ⚠️ 各社区主题 Token 相互独立（openGauss 品牌色为紫色、openEuler 为蓝色）
   — ⚠️ 禁止不识别社区就默认拉取 openeuler-token！用错社区主题 Token 属最高优先级错误
   — ⚠️ 无法确定目标社区时停下向用户索要，禁止猜测；缺口不止社区时按第一步「输入齐全性检查」递调用填空模板一次收齐，不逐项追问

WebFetch 拉取目标社区主题 Token（必须执行！URL 见 #数据资源 社区映射表）
   — 将 JSON 中的全部变量翻译为 :root CSS 变量——颜色、字号/行高、间距、栅格、圆角、阴影、控件/图标尺寸一个不漏
   — ⚠️ 圆角随社区差异最大（平直社区全 4px、内容 xl 档 0px；递进社区 4/8/12/16——六主题口径见 hard-constraints §7.1）：`:root` 的 `--o-radius-*` / `--o-radius_control-*` 按目标社区口径取值，禁止沿用 openEuler 基准值
   — ⚠️ **openGauss / openUBMC 圆角取数覆盖（2026-10-30 维护者裁定）**：两社区的圆角档位**不从上游 JSON 翻译**（JSON 当前为递进值，与设计口径不一致）——`:root` 圆角一律按本仓口径写入（全档 4px、`--o-radius-xl: 0px`，即 `../opendesign-tokens/references/tokens-opengauss.md` / `tokens-openubmc.md` 圆角表的值），其余变量照常从 JSON 翻译；上游对齐后撤销本条
   — ⚠️ 禁止凭训练数据"猜测"颜色值！尤其是 --o-color-fill1（页面背景=浅灰，不是纯白）
   — 拉取失败时：降级用本地 `../opendesign-tokens/references/tokens-{社区}.md`（六主题全量 Token + Dark 值反查，离线可用；栅格 / 响应式见同目录 [tokens.md](../opendesign-tokens/references/tokens.md)）；designer-guide.md 速查表仅作 openEuler Light 辅助
   — 目标社区无本地 Token 文件时：停下询问用户，禁止借用其他社区 Token

【站点框架基准（路由A页面级增改场景必做）】需求是在已有站点上新增/修改页面、不动整站框架时：
   — 抓取目标社区线上站点的真实主导航与页脚结构（导航常为 JS 渲染，
     优先用 curl 拉原始 HTML 提取 nav / footer 节点，WebFetch 提取不到时换 curl）
   — 导航楼层与页脚楼层必须按线上实际结构还原：导航项名称/顺序/链接、
     页脚分组/链接/友情链接/底部信息均以线上为准，仅新增入口高亮；
     组件规格仍遵循 floors/navigation.md，但内容结构禁止套用模板编造
   — 新增导航入口在导航中的位置作为待确认项输出给用户
   — 线上结构抓取不到时，停下向用户索要导航/页脚结构，禁止凭空编造导航项
```

后续所有步骤的几何数值必须落在硬约束的白名单内，组件排布必须符合组合规则。无法对应到约束的需求 → 停下询问用户，禁止造数或静默放行。

### 第一步：规划页面楼层结构

**输入齐全性检查（规划前必做）**：对照以下清单检查用户输入，意图级信息（1~4 项）缺失时把**调用填空模板**（[references/page-brief-template.md](references/page-brief-template.md) §一）发给用户——**已知项代填、缺项留空**，补齐后再进入规划，禁止凭空假设：

```
1. 目标社区（第零步已识别）
2. 目标设备（PC / MB）
3. 场景：new-page 全新落地页，还是 site-extension 已有站点增改（后者须有 site_url）
4. 页面语言（zh / en / zh-en；未说明默认 zh，在需求单中显式呈现供确认）
5. 楼层构成意图与内容素材（越具体越好；不全时不阻塞规划，在第三步楼层工单中逐层索要）
6. 多端适配要求（仅 device=PC 时）：用户是否要求 MB 端适配？——要求时按 [global/responsive-design.md](global/responsive-design.md) §1 对每个楼层判定形态；未说明时默认「全部流式」，在需求单 meta.adaptive_policy 中显式呈现供确认
```

**快捷通道**：用户首轮已直接提供填好的页面需求单 → 按 [references/page-brief-template.md](references/page-brief-template.md) §四校验（【必填】缺失停下询问、枚举非法给出合法值请用户修正），校验通过则跳过本步规划确认，直接进入逐楼层循环。

根据用户需求，将页面拆解为楼层序列。所有落地页遵循固定结构（见 [hard-constraints.md §8](global/hard-constraints.md)）：

```
导航楼层（必选）→ [Banner 楼层]（可选）→ 楼层 1 → 楼层 2 → … → 页脚楼层（必选）
```

向用户输出**页面需求单草稿**（格式见 [references/page-brief-template.md](references/page-brief-template.md) §二），**等待确认后才能继续**：

```
# ========== 页面需求单 ==========
meta:
  community: openEuler
  device: PC
  scenario: new-page
  language: zh
  adaptive_policy: scale-default   # device=PC 时显式呈现：scale-default = 全部流式（默认）|
                               # per-floor = 第三步逐楼层按 responsive-design 规范判定并声明换版
floors:
  - id: nav
    type: navigation
    summary: 主导航，logo + 一级菜单 + 搜索
  - id: banner
    type: banner
    variant: XL
    summary: 首页主视觉，slogan + 双按钮
  - id: features
    type: card-grid
    columns: 3
    summary: 功能介绍——3 列封面卡片
  - id: stats
    type: card-grid
    columns: 4
    summary: 数据统计楼层——OCard icon 统计卡片栅格（规格见 components/card.md「组合搭配 · 统计卡片」）
  - id: footer
    type: footer
    summary: 站点地图 + 版权 + 友链

请确认或调整楼层规划，确认后我将逐楼层读取规范并生成。
```

> ⚠️ 需求单是**确认载体**：楼层 `type` / `variant` / `id` 由你规划填写，用户只做确认与修改——**禁止要求用户先学会楼层分类学再填单**。用户以自然语言表达调整意见（如「第二层改成图文左右布局」）时，先更新需求单再继续。

楼层模板速查见 [#楼层模板索引](#楼层模板索引)。用户确认后，进入逐楼层循环。

### 第二步：确认 Token 与组件规范（全局，仅执行一次）

```
已通过第零步获取上游 Token（WebFetch），确认：
   — :root 中所有 --o-* 语义 Token 变量已就绪
   — 响应式 Token（--o-r-font_size-*、--o-r-gap-*、--o-r-grid-*）已就绪
   — 栅格规范与断点定义已就绪

如需补充对照上游 Token 真源（语义化变量名、栅格断点），通过 WebFetch 拉取 [#数据资源](#数据资源) 中的 atomgit URL。
```

---

### 逐楼层循环（第三步 ~ 第六步，每个楼层执行一轮）

> 🔄 对第一步规划中的每个楼层，依次执行第三步到第六步。**每次只处理一个楼层**，完成验证后再进入下一个楼层。

> 🛑 **导航楼层专属门禁（强制，禁止跳步）**：当前楼层为「导航楼层」时，本楼层固定按以下三步执行：
>
> 1. **先生成顶导骨架**——按 `floors/navigation.md` 生成顶导（Logo / 菜单项 / 右侧操作区，含「菜单项（触发器）完整样式」）
> 2. **停下询问用户（硬门禁）**——向用户提问下拉面板样式：**平铺式**（`floors/navigation-dropdown.md`，垂直列表、选项独占一行）还是**分类平铺式**（`floors/navigation-dropdown-categorized.md`，多列 + 列头 + 条目说明 + 快捷链接栏）？**未经用户明确选择，禁止自行决定样式、禁止跳过本步**
> 3. **确认后一并生成全套**——读取用户选定的下拉面板模板，将「顶导 + 下拉面板」作为**一套完整的导航模式**完整生成（`navigation.md` + `navigation-dropdown` 或 `navigation-dropdown-categorized` = 全套），再进入第六步验证
>
> 🔴 **两种下拉面板样式是二选一，禁止混用（2026-10-19 用户纠错后新增）**：同一套导航（同一顶导）下的**所有**下拉面板必须统一使用用户选定的那一种样式——要么全部平铺式，要么全部分类平铺式。⛔ **禁止按菜单项分别挂不同样式**（如「开发」挂分类平铺式、「下载」挂平铺式）：两种样式的宽度 / 边距 / 定位 / 圆角 / 条目交互规则完全不同（平铺式 = 居中触发器 auto 宽 + 4px 间距 + hover 色块；分类平铺式 = 通栏 216px + 零间距抽屉 + hover 只改文字色），混用会让同一页面出现两套几何逻辑与两种 hover 反馈，视觉与交互割裂。不需要下拉面板的菜单项（如「首页」「WIKI」）保持纯链接即可，这不属于混用。
>
> ⚠️ **样式判断要看整套导航的信息结构，不是逐个菜单项分配**：有条目说明文案 + 两个以上分类 → 分类平铺式；纯菜单名列表、无描述、无分组 → 平铺式。同一导航的信息结构通常只适配其中一种，**不存在「这个菜单适合 A、那个菜单适合 B」的混搭结论**。若拿不准，把各菜单的内容结构列给用户，让用户按上述标准二选一，**禁止自行分配**。
>
> ⛔ 禁止把裸顶导（无下拉面板）当作导航楼层的最终交付；⛔ 禁止顶导与面板分多轮生成；⛔ 禁止未经用户确认自选面板样式；⛔ 禁止同一顶导混用两种下拉面板样式。

#### 第三步：生成本楼层工单草稿（组件选型 + 内容素材 + 验收点）

仅处理**当前楼层**（不是整页所有组件），输出**楼层工单草稿**（格式见 [references/page-brief-template.md](references/page-brief-template.md) §三），包含三部分：

```
# ========== 楼层工单：[楼层名称] ==========
components:                  # AI 选型，用户可增删；先按「场景 → 组件速查」反查场景映射、
                             # 再进 components/{name}.md 核对适用场景（见下方选型门禁）；
                             # 需求点名组件等封闭清单的增删，见下方封闭枚举增删门禁
  - OCard（封面卡片，vertical）
  - OButton（solid + outline）
  - OTag（分类标签）
content:                     # 逐条列出本层文案 / 配图意图；【用户素材】缺失项向用户索要
  - 卡片 1 标题：…
  - 卡片 1 描述：…
acceptance:                  # 可选：本层验收点，叠加在第六步自检之上
  - …

确认 / 补充后我将读取对应规范并生成本楼层。
```

> 🧭 **组件选型门禁（选型与实现是两道独立检查，选型错则实现全错）**：填写 `components` 栏前，逐个组件先按 [组件索引](#组件索引) 的「场景 → 组件速查」判定内容场景，再进该组件 `components/{name}.md` 核对适用场景与变体；场景与组件适用场景对不上就换组件或停下询问用户，**禁止用 A 组件的形态自造 B 场景的控件**——筛选是典型反例：领域 / 内容筛选属「筛选条件」场景、速查表指向 OToggle，用 OTag 形态自造筛选胶囊属选型错误，实现再合规也不合规。

> 🔴 **封闭枚举增删门禁**：需求或页面需求单已给出封闭清单（点名组件、楼层构成、菜单项分组、内容类别等）时，本工单 `components` 栏相对清单条目的增删——含按选型门禁判定场景对不上、需要换掉点名组件——先停下列为待决策人确认项请用户裁定，禁止混在「AI 选型」里静默带过或以「合理扩展」为由自行取舍（生成前门禁，见文件顶部）。

> ⚠️ **内容素材是用户素材：缺失时停下向用户索要，禁止编造**——导航菜单项、页脚链接、卡片标题 / 描述、Banner 文案均同（第零步「站点框架基准」抓取到的线上结构除外）。本条是「禁止凭空编造导航项」在全部楼层内容上的泛化。
>
> 📐 **换版声明（adaptive_policy = per-floor 时必做）**：需求单 meta.adaptive_policy 为 per-floor 时，本工单必须含 [global/responsive-design.md](global/responsive-design.md) §3 定义的 `adaptive` 字段——断点（840 / 600 / 840+600，缺省 840）、逐能力替换形态（从规范 §4 模式库选型）、降级清单（degrades 非空时逐条向用户复述确认）。工单无 adaptive 字段且未标注纯流式时，视为缺项：先补判定再生成，禁止落地时隐式 display:none。
>
> ⚠️ 页面需求单 `meta.confirm = auto` 时：楼层工单仍须生成（内容结构化载体），但仅内容素材缺失或验收点存疑时停下，其余直接进入第四步。

用户确认 / 补充后，逐一读取每个组件的 `components/{name}.md`，**全部读取完毕才能进入下一步**，并按第四步产出**规格提取表**（读取的可观测产物，先落表后落笔）。

#### 第四步：读取本楼层组件规范与资源

```
1. 读取本楼层涉及的每个 components/{name}.md
2. 如有楼层模板（floors/{type}.md），必须整本读完再落笔，以下四节缺一不可：
   - 「生成前必读」——搭配文件清单
   - 「已确认清单」——用户历轮确认过的规格，优先级高于模板正文旧值与规范默认值
   - 「冲突声明」——与上游组件规范的差异点（以模板为准并已隔离的）
   - 「踩坑记录」——已验证错误，禁止再犯
   ⚠️ 用户后续要求与模板旧值冲突时：先更新模板再生成，禁止按旧稿落笔
   ⚠️ 模板与 hard-constraints 冲突时：按「规则冲突裁决」停下向用户报告，禁止自行折中
3. 检查图标资源：
   ls references/assets/<组件名>/
   有文件 → Read 每个文件，**逐属性原样内联**到 HTML 对应位置（保留 fill-rule / clip-rule / transform / opacity 等所有属性，禁止仅拷贝 path.d）
   无文件 → 手写线性风格 SVG 路径，注释注明「assets 中无资源」
4. 独立图标：查 references/assets/public icons/ 或 components/{name}.md 中的图标表按中文名匹配
5. 产出**规格提取表**：逐组件列「参数 → 规范值 → 出处（components/{name}.md · 节名）」，随工单呈现给用户——表空或某行写不出出处 = 未读完，禁止进入第五步；弹窗（ODialog）必须先落**尺寸选型判定行**：判定链「内容分类 + 内容量 → 对照五档表 → 档位 + 宽度栅格 + 高度区间」（分界依据见 [components/dialog.md](components/dialog.md)「尺寸选型建议」），写不出判定链停下询问用户，禁止凭印象定档。规格提取表是第六步机器校验与渲染探针断言的断言输入，随产物归档
```

> ⚠️ **导航楼层的读取范围（防幻觉）**：`components/navigation.md` 是**设计视角**文档（变体 / 布局树 / 颜色 / 资源入仓清单），**HTML 实现规范已被楼层模板取代**——生成导航时，`components/navigation.md` **只读 Part C（触发器交互状态）与 Appendix A（Token 速查表）**，HTML 结构 / CSS / 图标内联方式一律以 `floors/navigation.md` 及下拉面板模板为准。禁止把 Part A~G 的设计视角描述（布局树、`<img>` 引用等）当作 HTML 落笔依据。

#### 第五步：生成本楼层

生成本楼层的独立 HTML 片段（含内联 CSS + `--o-*` 语义 Token），后续在第七步组装为完整页面。

**HTML 生成规范（必须遵循，对齐 opendesign-codegen 工程标准）**：

| 维度 | 要求 |
|------|------|
| 颜色 | 全部使用 `var(--o-color-*)` 语义 Token，禁止 `#fff`/`rgb()` 硬编码 |
| 色板变量 | **严禁**直接使用 `--o-kleinblue-*`/`--o-grey-*` 等色板变量，只能用语义 Token（`--o-color-info1` 而非 `--o-grey-14`） |
| 字号/行高 | 优先使用 `var(--o-r-font_size-*)` + `var(--o-r-line_height-*)` 响应式 Token |
| 间距 | 页面级使用 `var(--o-r-gap-*)`；组件内使用 `var(--o-gap-*)` |
| 栅格 | 页面级布局使用 24 栅格（`--o-r-grid-N` + 水槽 `--o-r-grid-column-gutter`） |
| 圆角/阴影 | 档位圆角一律 `var(--o-radius-*)` / `var(--o-radius_control-*)`（值随目标社区 token），禁止写死 px；形状语义圆角（胶囊 100px 等固定造型）按组件文档直值。阴影用 `--o-shadow-*` |
| 组件命名 | 容器类名使用 BEM（如 `.navigation`、`.card-grid`）；组件类名**以各组件规范权威 DOM 为唯一真源**（如 `.o-button`、`.ocard`——各组件前缀不统一，禁止凭本表猜测，2026-10-29 修正示例误导） |
| 响应式 | 优先响应式 Token 免写媒体查询；确需断点时用 `@media`。**楼层模板 / 组件规范已给出精确分档值的（含固定直值与显式断点），以模板值为准、禁止改用 `--o-r-*` 替换**——楼层模板 CSS 骨架视为已确认的断点特例（如 Banner 正文 MB 档 12/18，直接套 `--o-r-font_size-h4` 会错成 16/24；2026-10-29 验证轮澄清） |
| 无内联 style | 禁止 `style="..."` 内联样式（极特殊动态值除外并注释） |
| 无 !important | 除非硬约束中的布局强制要求，否则禁止 `!important` |

#### 第六步：验证本楼层

```
机器校验先行（硬门禁，先于一切目检）：
   node scripts/check-html.mjs <本楼层产物（HTML 片段或含内联 CSS 的完整文件）>
   — 非零退出 = 验证不通过：按报错清单（行号 + 违规值 + 规范出处）修完重跑至全绿，再进入下方目检
   — 静态白名单拦不到真实组件默认值与渲染结果（默认值不写在产物里）——含真实组件渲染的楼层，
     另按下方「渲染验证」用探针对照规格提取表逐行实测几何

逐项核对本楼层的硬约束自检清单：
□ 字号是否来自该设备列的字号集合？字号与行高是否成对？
□ 间距是否来自该设备列的间距集合？
□ 卡片间距是否为 PC 32px / MB 12px？
□ 按钮是否左对齐、solid 唯一、间距 24px？
□ 所有组件是否挂靠栅格容器？
□ 【HTML栅格】楼层内容容器 width + max-width 是否为 1488px（PC）/ 312px（MB）？（禁止 1200px / 1140px / 960px）
□ 【HTML栅格】楼层内容容器是否使用 margin-left: 216px + margin-right: 216px（PC）/ margin-left: 24px + margin-right: 24px（MB）？（禁止 `margin: 0 auto` + `padding: 0 216px` 组合）
□ 【HTML栅格】楼层内容容器 padding 是否为 0？（禁止用 padding 控制楼层边距，padding 仅用于组件内部间距）
□ 【HTML栅格】验证：margin-left + width + margin-right = 画布宽度（PC: 216+1488+216=1920 / MB: 24+312+24=360）
□ 【HTML颜色】`:root` 中的颜色值是否来自上游Token（openeuler-token.json），而非凭训练数据猜测？（尤其检查 `--o-color-fill1` 是否误写为纯白 `#FFFFFF`）
□ 【HTML颜色】`body` 的 `background-color` 是否使用 `var(--o-color-fill1)`？（禁止 `#FFFFFF` / `white`）
□ 【SVG搬运】图标 SVG 是否逐属性原样搬运（fill-rule / clip-rule / transform / opacity 未丢失）？
□ 【CodeGen对齐】颜色是否全部使用 `var(--o-color-*)` 语义 Token，无 `#fff`/`rgb()` 硬编码？
□ 【社区Token】`:root` 的圆角档位（`--o-radius-*` / `--o-radius_control-*`）是否按目标社区口径取值？（平直社区全 4px / 内容 xl 0px、递进社区 4/8/12/16——六主题口径见 hard-constraints §7.1；禁止沿用 openEuler 值。openGauss / openUBMC 按口径覆盖：不从 JSON 取递进值）
□ 【HTML圆角】档位圆角是否全部为 `var(--o-radius_*)`？（硬编码 `border-radius: 数字px` 仅允许形状语义特例——胶囊 100px、Tab 指示器 9px 等组件文档明示的固定造型）
□ 【CodeGen对齐】是否未直接使用色板变量（`--o-kleinblue-*`/`--o-grey-*` 等）？
□ 【CodeGen对齐】字号/行高是否使用 `var(--o-r-font_size-*)` + `var(--o-r-line_height-*)`？
□ 【CodeGen对齐】是否无内联 `style="..."` 和非必要 `!important`？
□ 【CodeGen对齐】类名是否使用 BEM 命名规范？
□ 【卡内统计】卡片内出现浏览 / 点赞 / 评论 / 收藏 / 评分等数据行时，是否按 card.md 规则 7 使用 `.stats-bar`（tip1 14px / 22px / 400 · `info3` · 图标间距 8px · 统计项间距 16px · 无评分居左 / 含评分评分居左+其余居右）？（禁止自创统计栏类名、字号或对齐）
□ 【视觉合理性】数值虽全部合规，视觉是否仍然异常（内容重心偏移 / 对比度不足 / 留白失衡 / 信息色与背景色颠倒）？——数值自洽不等于符合设计意图，禁止只验算式不验视觉；发现疑点必须在交付说明中显式提出，禁止静默放行

渲染验证（按环境能力分级，禁止静默跳过）：
   — 有浏览器能力（Playwright / Puppeteer MCP、IDE 预览等）→ 先按规格提取表逐行跑几何探针（getBoundingClientRect 实测值 vs 表值：按钮高 / 圆角、弹窗宽 = 栅格 N 计算值等——真实组件默认值与规范不一致处只有实测能拦），再打开 HTML 片段截图目检
   — 无浏览器能力（headless / CLI 环境）→ 逐项静态自检，并在交付说明中显式标注「未做渲染目检，需人工在浏览器复核」

换版验收（工单含 adaptive 字段的楼层必查，详见 [global/responsive-design.md](global/responsive-design.md) §5）：
□ 断点边界三连（断点 -1px / 整点 / +1px）两侧形态是否正确切换？
□ capabilities 表逐项落地核对（缺一项即不通过）？
□ 隐藏能力是否都有等价物或已列入 degrades（无声明的 display:none = 不通过）？
□ 841~1200 区间是否为「PC 结构 + 流式」（无移动形态提前触发）？
□ 分页形态切换时数据窗口语义是否成对修改？

验证不通过 → 修正后重验，**通过后才进入下一个楼层**。
```

> 🔴 **同类全查（禁止挤牙膏式修复）**：当自检或用户指出本楼层任一处不合规时，**必须对本楼层同维度规格做全量复查**——例如发现按钮颜色不对，须同时复查该楼层所有组件的颜色 / 尺寸 / 圆角 / 变体 / 状态，一次性列全问题清单再修。禁止用户指出一条就只修一条，把多轮返工成本转嫁给用户。

---

### 第七步：组装所有楼层为完整页面

所有楼层验证通过后，按楼层顺序组装为完整页面：

```
导航楼层 → Banner 楼层 → 楼层 1 → 楼层 2 → … → 页脚楼层

楼层间距统一使用间距 10（PC 72px / MB 32px）
```

将所有楼层 HTML 片段组装为完整 HTML 文件，包含统一的 `<head>` / CSS Reset / Token 引入。

### 第八步：最终验证

```
□ 【机器校验】`node scripts/check-html.mjs <完整页面>` 是否全绿？（error 级非零退出禁止交付；warn 级逐条对照规格提取表确认后放行）
□ 页面结构是否符合：导航 → [Banner] → 楼层(s) → 页脚？
□ Banner 以下楼层标题（及描述）是否水平居中对齐（Banner 内容为左对齐）？
□ 楼层间距是否统一为间距 10（PC 72px / MB 32px）？
□ 全页组件组合是否无黑名单违规？
□ 整体视觉一致性检查
□ 【社区Token】:root 颜色与圆角档位是否来自目标社区主题 Token（对照第零步社区识别结论，禁止 openEuler 默认值混入——圆角尤甚：平直社区全 4px / 内容 xl 0px，Ascend / Mindspore 等递进社区照抄即错）？
□ 【下拉面板样式统一】导航所有下拉面板是否统一使用用户选定的那一种样式（`.o-nav__dropdown` 与 `.o-nav__dropdown--categorized` 不得在同一顶导内混用）——有下拉面板的页面必查
□ 【站点框架】路由A页面级增改场景：导航/页脚是否与社区线上实际结构一致（对照第零步抓取的站点框架基准）？
□ 【多端适配】需求单 adaptive_policy = per-floor 时：各楼层 adaptive 声明与实现是否一致（断点 / 能力形态 / 降级清单逐层复核）？渲染验证是否覆盖五个断点档（各档内任取一个宽度）+ 断点两侧 ±1px 且逐档重载？degrades 是否已向用户逐条确认？
□ 【渲染验证】组装完成后逐楼层目检完整页面（有浏览器能力 → 打开截图目检；无 → 按第六步降级为静态自检并显式标注「未做渲染目检」）——重点排查固定 width/height 容器内的长文案是否折行溢出堆叠（步骤条标题、卡片标题、按钮、标签）
□ 【图标风格】关键图标是否与设计系统一致（以浏览器渲染为准，非仅看源码 fill/stroke 属性）？
□ 【CodeGen对齐】全页颜色是否全部使用 `var(--o-color-*)` 语义 Token，无硬编码？
□ 【CodeGen对齐】全页字号/行高/间距是否使用响应式 Token？
□ 【CodeGen对齐】全页档位圆角是否全部使用 `var(--o-radius_*)`（形状语义特例除外），无硬编码 `border-radius: 数字px`？
□ 【CodeGen对齐】全页是否无语义色板变量直接引用？
□ 【CodeGen对齐】全页类名是否符合 BEM 规范？
□ 【视觉合理性】全页数值虽合规，视觉是否仍然异常（各楼层内容重心偏移 / 信息色与背景色颠倒 / 品牌色对比度不足）？——禁止只验数值不验视觉，发现疑点显式提出
```

---

### 通用生成约束（所有楼层共用）

> 🚨 以下约束无论哪个楼层均强制生效（含楼层内组件实例、弹窗等浮层与非标准楼层页的自建模块），违反即违规：
>
> - **必须逐一读取**当前楼层涉及组件的规范文档 `components/{name}.md`，读取的可观测产物是**规格提取表**（第四步第 5 条）：逐组件「参数 → 规范值 → 出处」，先落表后落笔——表空或出处缺失即未读完，禁止生成；弹窗必须先落尺寸选型判定行（[components/dialog.md](components/dialog.md)「尺寸选型建议」）
> - 合法的参数来源只有三个：① 对应组件规范文档 ② 硬约束白名单（第零步） ③ 上游 Token 真源
> - 三者之外的任何取值均属**自定义内容，一律禁止**，包括但不限于：近似色值、估算间距、推断圆角、猜测默认变体
> - **规格表必须逐行对照，禁止凭先验落笔**：颜色 / 尺寸 / 圆角 / 变体等每一处取值，都必须回到本楼层 `components/{name}.md` 的规格表逐行确认后再写。当「我习惯的写法 / 训练数据中的常见样式」与规范表冲突时，**一律以规范表为准**——读过了规范不等于对照过规范，禁止边写边凭印象填充
> - 🚨 **对齐方式必须回表确认，禁止跨变体自由发挥**：同一语义元素（图标 vs 标题、文字 vs 图标、按钮 vs 容器）在**不同布局变体下必须是同一对齐口径**，且该口径必须在规格表里有明确行。若规范表只写了尺寸/颜色/间距而**漏写对齐方式**，这正是缺项——先按设计常识补齐该行并显式告知用户，**禁止让 vertical 用 `flex-start`、horizontal 用 `center` 这类「各自看着办」的分裂实现**。历史教训：OCard icon 卡因规范漏写对齐方式，horizontal 变体用了 `align-items: center`，导致 32px 图标对着「标题+描述」整列垂直居中、比标题低约 25px 掉到标题与描述之间（第十五轮）
> - 🚨 **间距必须取自分档表，禁止只读单一值**：凡规范表按断点分档的内边距 / 间距 / 元素尺寸，必须**逐档取值并逐档写媒体查询**，禁止把某一档的值当作「组件通用值」全档复用。反向同样成立——规范若写「不分档」，实现就不许自行分档；发现「不分档」与实际窄档体验冲突时，先向用户提出并按回复回写规范
> - 🚨 **排列方式变体的结构必须与同类组件的同名变体镜像，禁止自造结构**：`vertical` / `horizontal` 是**跨组件通用的语义**——vertical = 视觉主体（封面 / 图标 / 头像）在文字**上方**，horizontal = 视觉主体在文字**左侧**。给任何组件生成变体前，先查规范中该变体的 DOM 结构定义（Header 方向、图标在 Header 内还是移出与 Body 并排）；同类组件已有一个变体的实现时，**结构必须与之对齐**，禁止按个人理解另造一种。历史教训：OCard icon 卡未定义排列方式结构，实现侧把 vertical 做成「图标与标题横排」，与 cover 的 vertical（封面在上）逻辑相反，还因图标槽比标题行盒高撑大 header，导致「标题行盒→描述」实测 10/14/8 而非 8（第十六轮）
> - 🚨 **统一 flex gap 会与子元素 margin 叠加，两个纵向间距值不同时禁用 gap**：容器 `gap` 作用于**每一对相邻子元素**，与子元素自身 `margin-top/bottom` 是**相加**关系。当「A→B」与「B→C」需要不同值时（如 OCard icon 的 8px 与 16px），统一 gap 结构上无法分别表达，必须改 `gap: 0` + 分段 margin 直读；若确实要用 gap，须确认相邻子元素没有额外 margin，否则实测值 = gap + margin 而非 gap
> - 🚨 **卡内数据统计栏必须走 OCard stats-bar 规格，禁止自创**：卡片内出现浏览量 / 点赞 / 评论 / 收藏 / 评分等统计数据行时，一律按 [components/card.md](components/card.md) 规则 7 落地——类名 `.stats-bar`、字号 `font_size-tip1`（14px）/ 行高 22px / 字重 400、颜色 `--o-color-info3`、统计项内图标与文字间距 8px、统计项之间 16px、无背景无边框、无评分全部居左 / 含评分评分居左+其余居右（该规格已列入 [hard-constraints.md §1.3](global/hard-constraints.md) 与其 §3 校验项 □11）；禁止自创类名、改字号改色或另行布局
> - 🚨 **跨社区内容适配（2026-10-29 验证轮新增）**：楼层模板与组件规范中的社区内容示例（导航菜单项、页脚分组、社交入口、二维码、基金会 Logo 等）与仓内品牌资产（`references/assets/` 以 openEuler 为基）均**随目标社区替换**——非 openEuler 社区：① 内容素材按目标社区用户提供，素材未提供的区域**省略并在工单与 HTML 注释中说明，禁止套用 openEuler 内容编造**；② 仓内 openEuler 品牌资产禁止跨社区使用；③ 模板 / 组件文档内嵌的 openEuler 参考值——色值（如 #F0F5FF）、档位圆角直值（多数 4px）、阴影——生成时一律以目标社区 Token 等价语义覆盖（档位圆角写 `var(--o-radius_*)`，值由 `:root` 的目标社区定义决定）；社区专属禁令（如「主色调必须 #002FA7」）同样按目标社区覆盖
> - **问题必须回写 skill，禁止只改产物**：用户每抛出一个问题，修复时除改当前产物外，**必须同步定位到对应 skill 文件并回写**（组件规范补缺项 / 硬约束补条款 / QA 清单补检查项 / CHANGELOG 记根因与踩坑）。只改产物不回写规范 = 下一轮必复发；本轮问题若在 CHANGELOG 中找不到对应记录，视为未完成。**纠错类问题（值错 / 档错 / 形态错）另须在 `scripts/check-html.mjs` 增加对应断言**：可静态断言的进脚本白名单，静态拦不到的（组件默认值 / 渲染结果）补进第六步「渲染验证」的探针断言——正文警告拦不住的，退出码与实测值拦得住
> - **规范未覆盖时的分级处理**（禁止静默取值）：
>   - 规范文档缺少某项参数（如 PC 端未写明 Banner 的垂直对齐方式）→ **先显式向用户指出该缺失**，并给出你打算采用的设计常识做法
>   - 确需按设计常识补位时，必须在交付说明中标注「**此点为规范未覆盖的推断，需你确认**」
>   - **禁止把推断值当规范值静默使用**；也禁止因为规范没写，就默默抓取文档里任意一个看似相关的数值充当布局模型
> - 如果规范文档中找不到所需参数且无法向用户确认 → 停下，询问用户，**禁止自行填充**
> - 图标：直接内嵌 `<svg>` 路径，禁止色块占位符或 `<img src>` 引用
> - SVG 颜色：`currentColor` 继承父元素色值，或 `var(--o-color-*)` 语义 Token
> - SVG 搬运（强制）：从 assets 读取 SVG 时逐属性原样内联，保留 `fill-rule` / `clip-rule` / `opacity` / `fill-opacity` / `transform`，禁止仅拷贝 `path` 的 `d` 数据重写标签
> - **位图素材（案例封面 / Banner 图等）优先生成、不留占位色块**：若当前环境提供文生图能力（内置工具 / MCP 服务 / 可用 API，端点以所用 AI 工具为准，本 skill 不绑定任何厂商端点），生成贴合内容语义的图片填充——prompt 为 URL 编码的具体场景描述、按容器比例选尺寸、调性贴合目标社区主题色与开发者风格；以 `<img>` + alt 填充，HTML 注释注明「示意配图，上线前替换真实素材」；**生成后必须校验**返回的是真实生成图（固定兜底图 / 默认占位图属静默失败，换 prompt 重试）。**环境无文生图能力时**：用占位色块 + 同样的 HTML 注释，禁止因缺能力中断流程，禁止编造图片 URL
>
> 🎯 **CodeGen 工程对齐约束（强制）**：
> - 颜色全部使用 `var(--o-color-*)` 语义 Token，**严禁**使用色板变量（`--o-kleinblue-*`/`--o-grey-*` 等）
> - 字号/行高优先 `var(--o-r-font_size-*)` + `var(--o-r-line_height-*)` 响应式 Token
> - 间距使用 `var(--o-r-gap-*)` 或 `var(--o-gap-*)` Token
> - 档位圆角一律 `var(--o-radius-*)` / `var(--o-radius_control-*)`（值随目标社区 token，禁止写死 px；胶囊 100px 等形状语义特例除外），阴影使用 `--o-shadow-*` Token
> - 类名使用 BEM 命名规范（`block__element--modifier`）
> - 禁止非必要 `!important` 和内联 `style="..."`
> - 页面使用 24 栅格布局（`--o-r-grid-N` + `--o-r-grid-column-gutter`）

### 验收页（check page）生成约定

> 交付高保真验收页供用户逐轮验收时，以下约定强制生效——多轮返工的最高频来源：

1. **默认渲染全部可选模块**：楼层模板中默认注释掉的可选模块（如分类平铺式的快捷链接栏），验收页必须默认渲染出来。默认不渲染会导致用户「验收时看不到」，规格无法验证；模板本体仍保持默认注释（两处刻意不同，不是遗漏）
2. **辅助元素不得遮挡验证区**：图例 / 标注 / 规格说明等辅助元素，禁止 `position: fixed` 固定在面板或验证区之上；默认收起（`<details>`）或移到不遮挡位置
3. **验收页与模板逐条一致**：验收页 CSS 必须与楼层模板规格一致，唯一允许差异 = 可选模块的默认渲染状态；模板每轮修正后必须同步验收页，交付前做双向 diff（本轮曾因模板改了 `min-height` 验收页没同步，多跑一轮）

## 楼层模板索引

每个楼层模板是一个**自包含的生成单元**——AI 读了这个文件就能精确生成该楼层，无需再拼凑多个组件规范。模板包含：布局结构、精确尺寸/间距/字号值（直接取自硬约束白名单）、PC 和 MB 双端规格。

| 楼层 | 模板文件 | 典型用途 |
|------|---------|---------|
| 导航 | [floors/navigation.md](floors/navigation.md) | 页面顶部导航栏（PC/MB） |
| 导航下拉面板 · 平铺式 | [floors/navigation-dropdown.md](floors/navigation-dropdown.md) | 顶导菜单项展开的平铺式下拉面板（垂直列表，与导航楼层搭配） |
| 导航下拉面板 · 分类平铺式 | [floors/navigation-dropdown-categorized.md](floors/navigation-dropdown-categorized.md) | 顶导菜单项展开的分类平铺式下拉面板（多列 + 列头 + 条目说明 + 快捷链接栏，与导航楼层搭配） |
| Banner | [floors/banner.md](floors/banner.md) | 首页/栏目页顶部横幅（XL/L/M） |
| 卡片栅格 | [floors/card-grid.md](floors/card-grid.md) | 功能展示、产品列表、特性介绍 |
| 通用楼层卡片模块 | [floors/floor-card.md](floors/floor-card.md) | 页面通用标准楼层：楼层标题+描述+二级标题+Tab+卡片+查看更多，五档断点固定规格（间距为固定值约束） |
| 图文特色 | [floors/feature-section.md](floors/feature-section.md) | 左图右文/左文右图特色介绍 |
| 页脚 | [floors/footer.md](floors/footer.md) | 站点地图、版权信息、社交入口 |

## 与 CodeGen skill 的关系

本 skill 专注于**设计规格到 HTML 页面**的映射——确保输出的 HTML 视觉上严格符合 OpenDesign 设计规范。当需要将 HTML 原型进一步转化为生产级 Vue SFC 代码时，应使用 `opendesign-codegen` skill。两者的关系：

| 维度 | opendesign-design（本 skill） | opendesign-codegen |
|------|------|------|
| 产物 | HTML 页面（设计原型） | Vue 3 + OpenDesign SFC（生产代码） |
| Token 使用 | `--o-*` CSS 变量 + `:root` | `--o-*` CSS 变量（同一套 Token） |
| 组件表达 | `o-` 前缀 CSS 类名 + BEM | 真实 `<OButton>`/`<OCard>` 等组件 |
| 布局 | 24 栅格 + 硬约束白名单 | 24 栅格 + 响应式 Token |
| 适用场景 | 设计评审、原型演示、视觉还原 | 直接进生产工程 |

生成的 HTML 中的 `--o-*` Token 命名、色值语义、组件类名约定与 CodeGen 保持一致，确保从 HTML 到 Vue SFC 的转译顺畅。

## 注意事项

- 当你准备使用某一个组件来生成页面时，你应该读取 opendesign-components 的 skill，来看他对应的组件开发 skill 中说明的传参是否足以支持你的想法
- **组件文档中所有色值、字号、间距必须匹配上游 Token 的变量名**，禁止使用硬编码值
- 编写组件文档时，参见 [global/component-doc-spec.md](global/component-doc-spec.md) 中的 Token 匹配性要求和格式规范

## 异常与降级策略

| 异常场景 | 处理方式 |
|----------|----------|
| WebFetch 拉取上游 Token 失败（超时 / 404） | 降级用本地 `../opendesign-tokens/references/tokens-{社区}.md` 六主题 Token 文件（与第零步正文一致），在输出中注明「Token 真源未拉取，使用降级数据源（可能落后上游）」；`references/designer-guide.md` 速查表仅作 openEuler Light 辅助，不覆盖其他社区（2026-10-29 修正两处指引不一致） |
| `components/{name}.md` 不存在 | 停下告知用户该组件暂无设计规范，询问是否继续（无规范 = 无合法参数来源，禁止自行推断） |
| 硬约束白名单无法覆盖需求值 | 停下告知用户该值不在合法取值集合内，给出最接近的白名单值供选择，禁止静默取近似值 |
| `references/assets/` 中无目标 SVG | 按图标使用规则降级：手写线性风格 SVG 路径，并在 HTML 注释中注明「assets 中无资源」 |

<!-- 以下内容仅为人类维护者参考，AI 执行时请忽略 -->
### 📎 人工参考附录
- 更新日志：[CHANGELOG.md](CHANGELOG.md)
- 项目说明与目录结构：[README.md](README.md)
- 组件文档编写规范：[global/component-doc-spec.md](global/component-doc-spec.md)