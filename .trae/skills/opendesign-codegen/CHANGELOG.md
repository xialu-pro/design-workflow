# Changelog

本文件记录 `opendesign-codegen` skill 的变更，供使用者判断是否需要重新安装。`SKILL.md` frontmatter 的 `last_update` 字段与本文件中最新条目日期对应。

分类：新增 / 更新 / 修正 / 移除 / ⚠️ 破坏性（破坏性表示按旧版 skill 已生成的产物失效或违规，需复核）。

---

## 2026-12-22

### 修正
- 补齐同日上一条变更的正文落点：新建多页网站项目的入口指引此前只写进了本 CHANGELOG 与两份参考文件，`SKILL.md`「适用前提」正文缺失该段，现已补入（含脚手架起项目的指路与未选用 OpenDesign 时不套用的边界）。

### 更新
- `SKILL.md`「适用前提」补新建多页网站项目的入口指引：已选用 OpenDesign 且从零建站时，先用 `opendesign-application` 的 Nuxt / Vue SPA 脚手架起项目（主题、样式、站点级组件与 `#icons` 图标已配置），再按本 skill 写页面与组件代码；未选用 OpenDesign 的项目不套用模板、组件或主题。
- `references/engineering-rules.md` §3 与 `references/checklist.md` ④ 补静态站点/SSR 首屏约束：关键正文与标题直接写在模板里，`useScreen()` 条件渲染放 `<ClientOnly>` 且 `#fallback` 可读，主题切换不隐藏正文。
- `SKILL.md` frontmatter `last_update` → 2026-12-22。

---

## 2026-12-14

### 新增
- `references/standalone-base.html` 单文件产出三层底座模板（起点文件，头部带 `standalone-base v1` 版本标记，改版递增）：
  - **token 层**：opendesign-token 主题 CSS（CDN 引入，内部递归解析响应式与栅格 token），手绘页同样消费；
  - **工具层（技术栈契约）**：vue / vue-router / pinia / vueuse 四件全部 CDN 钉版注册、注册不应用，配「设计场景 → 栈件」映射样例（tab 切换→路由、共享状态→store、浏览器能力→composable）与路由契约注释（hash 模式系单文件原型环境约束，工程实施优先目标工程既有路由风格，无则 history——传「这里用 vue-router」，不传「这里用 hash」）；
  - **组件层三选一**（OpenDesign UMD / 其他组件库 / 手绘+token，注释标切换位，默认 OpenDesign 档：dayjs 含插件 + process 垫片 + UMD，加载顺序 vue → vueuse → dayjs → 垫片 → UMD）；
  - **画布全断点自适应**（不设家族固定画布）：顶导侧距与楼层容器消费 grid token（与楼层正文宽度同源）；楼层骨架（AppSection 形态 / banner / 卡片栅格）预置不应用，宽度与间距全消费 grid token；
  - **离线内联档单源承载**：头部注释写清转换方法（下载哪些 URL、替换哪些标记位），不维护第二份内联版文件。
- `references/examples/standalone-base-demo.html` 底座最小示例页：由底座现场生成——一个真组件（OButton）、一个 AppSection 楼层骨架、一次场景→栈件映射（tab 走 vue-router hash 路由），头部带规范版本锚（底座 v1 与 standalone-rendering.md）。同时是底座指纹的活样本。

### 修正
- `references/standalone-rendering.md` 单文件加载链的版本基线与三层底座模板对齐：opendesign UMD 与组件样式 `1.2.4` → `1.2.7-sp3`，opendesign-token `0.0.10` → `0.1.2`，新 URL 均实测 CDN 200。此前该文档自称底座加载链的规范来源，钉的却是最底座实测链的旧版，规范文反而成了偏离方。

### 更新
- `references/standalone-rendering.md` 单文件 DEMO 的依赖加载域名统一钉死镜像域 `cdn.jsdmirror.com`，URL 其余部分（包名、版本、路径）不动；写明单文件 DEMO 产物默认允许网络依赖、镜像域失效时整体替换域名即可（替换成本为零）；包内文件清单核对命令改用 unpkg `?meta`。
- `SKILL.md` 起手步骤与参考文件索引指向底座：单文件 DEMO 从 `references/standalone-base.html` 起步，加载链与坑见 `standalone-rendering.md`；`standalone-rendering.md` 开篇同步注明（底座与规范文冲突时以规范文为准）。
- `references/standalone-rendering.md` 加载链叙述按 1.2.7-sp3 的装载期事实补全：UMD 装载期会取 `dayjs/plugin/customParseFormat` 插件并 `dayjs.extend`，CDN 清单补 dayjs customParseFormat 插件脚本，垫片改为插件键名桥接 + process 两处同块注入（与底座同款链）。
- `SKILL.md` 顶部按需链接清单里指向 opendesign-components 的一行去掉「46 个」组件计数，改为「各组件的 Props/Events/Slots」——组件数量随版本演进反复过期且无实际信息量，链接行只负责指路。

## 2026-11-27

### 更新
- 补交叉引用：`SKILL.md` 顶部「不重复 Token 表与组件 API，按需链接」清单与适用前提入口二各加一条到 [`../opendesign-plus/SKILL.md`](../opendesign-plus/SKILL.md) 的**条件路由**——页面需要站点级组件（OHeader / OFooter / OCookieNotice 等承担整站骨架的组件）、且项目已使用或确需 OpenDesignPlus 时，这些组件的加载链不在本 skill 的通用组件清单内，见 opendesign-plus 的单文件加载清单；前提不成立时按目标站点实际结构手写还原，不默认套用。
- `references/standalone-rendering.md` 前提段末与 `references/page-structure.md` 站点框架条款补同一前提的交叉引用（站点级组件的链在 opendesign-plus，不在本文件）。

## 2026-10-15

### 新增
- `references/page-structure.md` 新增「页面结构推导（需求 → 楼层 → 组件）」：双入口分流（上游已给楼层规划 / 组件清单时校验承接不重推，未给时四步自推：提取设计输入 → 判定页面类型 → 楼层规划（两条取舍纪律）→ 楼层内组件选型）、典型页面范式表五类、楼层级（中观层）选型表与控件级速查的分界、信息密度与占位纪律；范式表交叉链接现有两个示例（feature-section / list-filter-page）。

### 更新
- 适用前提改为双入口口径（三处同口径：`SKILL.md` 适用前提、`engineering-rules.md` 开篇、`checklist.md` 前置门禁）：工程内代码按「目标仓 UI 库是否 `@opensig/opendesign`」原判据；单文件 DEMO 按「已确认使用 OpenDesign 设计系统」进入，需求方确认不从措辞推断——未使用 OpenDesign 的自由视觉单文件生成明确不进本 skill。
- `standalone-rendering.md` 定位从「SFC 主流程之外的辅助场景」升为「单文件 DEMO 主路径」（UMD + CDN 单文件 HTML 渲染真实 OD 组件），与 SFC 工程主流程并存、各自表述清楚。
- `checklist.md` 新增「⑤ 设计基本盘」节：字号阶梯 ≤4 级 / 层级清晰 / 真实占位文案 / 语义地标完整 / 空态与异常路径有交代，5 项设计 checkbox 进逐项核对门禁；标题由「四维度门禁」改「五维度门禁」。
- `SKILL.md` 工作流插入「定页面结构」步骤（承接或自推页面结构）、起手步骤分工程内 / 单文件 DEMO 两路；描述与参考文件索引补页面结构推导与单文件 DEMO 路由词。

### 修正
- 清理三处对外部仓库 / 外部工具链的指代（社区差异说明、SEO/GEO 机制 × 2），改写为技能自含表述：TDK / meta 注入方式以目标仓 `rules/` 声明为准，仓内约定以目标仓 `AGENTS.md` + `rules/` 为唯一事实来源。

## 2026-10-08

### 新增
- `references/standalone-rendering.md` 新增「standalone HTML 渲染 OpenDesign（无 bundler 场景）」：依赖加载顺序（vue → vueuse → dayjs → process 垫片 → opendesign）、`process.env` 垫片、CDN 资源清单（含 `@vueuse/core` iife 在包根、theme token CSS 内部 `@import` 链等真实路径形态）、peer 依赖锁版与 UMD 导出核对方法。
- `engineering-rules.md` 新增 §7「组件库版本核对」：目标仓 `@opensig/opendesign` 版本低于 skill 基线时，以运行时事实为准核对导出/props（查已装包类型声明或 grep UMD 导出名），不维护跨版本差异表。

### 更新
- 表格示例改为 schema 风格：`component-cheatsheet.md` 选用表与表格示例、`examples/list-filter-page.vue` 从 `#td_<key>` 插槽改为 `columns` + `column.formatter`（返回函数式组件）做单元格渲染，操作列用 OLink；`starter-page.vue` 注释同步。
- `checklist.md` ④ 工程落地新增「i18n 键交叉核对」条目：模板用到的所有 `t('...')` 键须在 zh/en dict 均有定义。

### 修正
- 清理对已弃用 `OTable` 的引用，表格组件统一为 `ODataTable`：`SKILL.md` 硬规则示例与组件选用表、`checklist.md` 组件清单均由 `OTable` 改为 `ODataTable`。

## 2026-09-08

### 新增
- 组件速查表新增两行：图片放大查看 → `OFigure` `preview`（内置 OImageViewer 预览层，支持对象配置）；新手引导/功能漫游 → `OTour` + `OTourStep`。

### 更新
- 下拉选择一行更新为 `OSelect` 数据驱动写法（`:options` 数组、`filterable`、`virtual`）。

## 2026-07-31

### 更新
- 自检清单（checklist.md）① 视觉 Token 新增「所有 `var(--o-*)` 已用 Token CLI 验证存在性」检查项；「快速自检命令」重构为两步——第一步 Token CLI `scan`/`check`/`convert` 精确校验存在性与反查，第二步 grep 辅助扫描硬编码与模式违规。
- 工作流步骤 5 增加生成后跑 Token CLI `scan --strict` 的强制动作。

---

## 2026-06-29

### 更新
- 按"融合而非补丁"原则清理对不存在组件的误引用，重写相关章节。

---

## 2026-06-27

### 更新
- 补充目标仓发现 / 适用门禁工作流与按需读取最新同级 skill 的说明。

---

> 本 CHANGELOG 自 2026-07-25 起从仓库根目录迁移至各 skill 目录。更早的变更详见 `git log`。
