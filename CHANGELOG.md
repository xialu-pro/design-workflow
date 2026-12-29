# 修订记录

设计工作流（design-workflow 及各 skill）的版本演进记录。每次更新必须在此登记一条。

格式约定：`[日期] 版本号 | 修改主题`，正文写清改了什么、为什么改、影响哪些 skill。版本号规则：流程结构或判定逻辑变化 → 主版本号 +1；局部规则/模板调整 → 次版本号 +1。当前版本 **v2.7**。

---

## v2.7 · 2026-12-29 · 同步 opendesign-design@2026-12-22（上游 monorepo 重构）

- 上游（atomgit openeuler/opendesign-skills）已重构为 **monorepo**（7 个 skill）；opendesign-design 由 2026-10-31（远端 v2.4）更新至 **2026-12-22**（11-06 → 12-22 共 8 个 CHANGELOG 条目），rsync --delete 全量同步进仓库副本（对 10-31 基线净变更 120 个文件：98 新增 / 22 修改），上游 CHANGELOG 随副本携带
- **新增仓库副本 3 个配套 skill**——新版 opendesign-design 存在跨 skill 运行时依赖，随上游结构入库以保持路由 A 自包含（克隆仓库即可执行）：
  - **opendesign-tokens@2026-12-26**：Token 降级数据源（`references/tokens-{社区}.md` 六主题 + custom 共七份）——10-16 版起 SKILL.md 即引用 `../opendesign-tokens/` 路径但仓库副本一直缺失（降级链路潜在断点），本次补齐
  - **opendesign-codegen@2026-12-22**：单文件 HTML 三层底座（`references/standalone-base.html`，token / 工具 / 组件三层独立可选）——新版规定**所有单文件 HTML 产出以其为起点**
  - **opendesign-plus@2026-12-14**：站点级组件（站点导航 / 页脚 / Cookie 提示）渲染路线第二跳，条件触发
  - 其余上游 skill（opendesign-application / opendesign-components / opendesign-scripts）为 Vue 工程向，不在设计工作流范围，不随仓库分发
- 上游 opendesign-design 变更要点（11-06 → 12-22）：
  - **⚠️ 破坏性（存量稿子需复核）**：① E1 圆角直值白名单移除 16px（medium 按钮 16px → 100px 全圆角，渲染不变、多为写法替换）；② icon 卡 Footer 按钮间距 32px → 24px；③ ODialog 规范按交付稿真源重写（旧尺寸/类型变体体系废除，需按新版复核重生成）；④ check-html.mjs 机器校验硬门生效（圆角白名单外直值 / `:root` 外颜色硬编码 / 弹窗宽度写死 px / 弹窗按钮类名 / 内联 style 判 error 非零退出）；⑤ 搜索框布局规则入仓（同行让位右侧 / 独排左对齐）；⑥ Tab 页签间距分档（32 / 24 / 24 / 16 / 16）；⑦ 组件选型门禁（场景 → 组件速查，禁用 A 组件形态冒充 B 场景）
  - **工作流变化**：生成前门禁（路线级选择与封闭枚举增删须用户拍板）、规格提取表（落笔前硬产物）、`scripts/check-html.mjs` 静态白名单校验（交付前硬门）、多端适配设计规范 `global/responsive-design.md`（fluid / adaptive / degradation 三形态 + 楼层工单 `adaptive` 字段）、调用填空模板（`references/page-brief-template.md`）、单文件 HTML 三层底座起步、示例页规范版本锚、结构变更选择器复查（□36）
  - **版本保障**：上游 CHANGELOG 已规范登记，v2.3 所述"版本号滞后"问题已消除
- 配套更新：
  - **design-draft-generator**：3A 第 1 步上游 URL 标注 monorepo 路径（`skills/opendesign-design/`）；第 3 步标准工作流链更新（生成前门禁 / 规格提取表 / 三层底座 / check-html.mjs 机器校验）；"与其他 skill 的关系"重写 opendesign-design 条（并入 v2.5 的 Pixso 残留修正）+ 补 opendesign-tokens / opendesign-codegen / opendesign-plus 三个配套依赖
  - **design-workflow**：依赖清单路由 A 标注 4 个随仓库分发 skill
  - **README**：目录结构补 3 个配套 skill；安装章节更新分发范围；更新机制注明上游 monorepo 结构与设计链分发口径
- 同步后一致性自检通过：4 个 skill 的 SKILL.md `last_update` == 各自 CHANGELOG 最新条目（design 2026-12-22 / tokens 2026-12-26 / codegen 2026-12-22 / plus 2026-12-14），且与上游逐字节一致
- 本机安装副本（~/.trae-cn/skills/）已同步：opendesign-design 更新至 12-22 + 新装 3 个配套 skill + design-draft-generator / design-workflow 取合并后版本
- 影响：.trae/skills/opendesign-design/、.trae/skills/opendesign-{tokens,codegen,plus}/（新增）、design-draft-generator / design-workflow 的 SKILL.md + README.md

## v2.6 · 2026-11-28 · functional-reviewer / visual-reviewer 清除路由 A 交付物 Pixso 旧表述残留

- **改了什么**：functional-reviewer SKILL.md 输入表「DEMO 交付物」行（L83）与 visual-reviewer SKILL.md 两处（L63 输入表「DEMO 交付物（比对基准）」行、L130「与其他 skill 的关系」design-draft-generator 条），路由 A 交付物表述由"Pixso 设计稿（需用户描述关键交互 / 提供导出截图）"修正为"**HTML 交互原型**"（3 行文字修正，无规则/流程变更）
- **为什么改**：v2.0 起路由 A 执行者 opendesign-design 已改为 HTML 页面生成（A/B 均产 HTML 交互原型，无 Pixso 稿），v2.5 清掉了 design-draft-generator 的同款残留，检视侧这三处漏改——检视 agent 按旧表述执行会向用户索要不存在的 Pixso 导出截图、或误判路由 A 交付物无法直接走查交互
- **配套动作**：本机安装副本（~/.trae-cn/skills/）的 functional-reviewer / visual-reviewer 两目录随本次修正同步
- 影响：.trae/skills/functional-reviewer/SKILL.md（1 行）、.trae/skills/visual-reviewer/SKILL.md（2 行）

## v2.5 · 2026-11-27 · design-draft-generator 清除 Pixso 旧表述残留

- **改了什么**：design-draft-generator SKILL.md「与其他 skill 的关系」一节（L192），opendesign-design 的描述由"Pixso 设计稿生产"修正为"**HTML 页面生产**"（1 行文字修正，无规则/流程变更）
- **为什么改**：v2.0 起路由 A 执行者 opendesign-design 已改为 HTML 页面生成指南（A/B 均产 HTML 交互原型，无 Pixso 稿），但该行旧表述漏改。实际运行中造成误判：2026-11-26 openEuler 站内知识小助手任务，agent 引用含此残留的旧安装副本，以"路由 A 产 Pixso 稿无法演示"为由误走路由 B（该项目 PRD §4.0 已修正判定记录并留风险声明）
- **配套动作**：本机安装副本（~/.trae-cn/skills/）已由维护者从本仓库全量同步（此前为 2026-09-03 旧版，与仓库漂移是误判根因）；提交 c277dd0
- 影响：.trae/skills/design-draft-generator/SKILL.md（1 行）

## v2.4 · 2026-11-06 · 同步 opendesign-design@2026-10-31

- 上游（atomgit openeuler/opendesign-skills）opendesign-design 由 2026-10-16 更新至 **2026-10-31**，全量同步进仓库副本（整目录替换，105 → 259 个文件），上游 CHANGELOG 随副本携带
- 同步后一致性自检通过：SKILL.md `last_update` == 其 CHANGELOG 最新条目（2026-10-31）；上游 git 提交哈希交叉核验：本地副本内容 == 上游 `1b7a634`（2026-11-02，public icons 扩容提交，其 CHANGELOG 条目归档于 2026-10-31）时点
- 上游中间版本要点（10-19 ~ 10-31，第十一至二十六轮）：
  - **第二十四轮（10-23）**：页面需求单 / 楼层工单从「用户手填 YAML」改为「AI 生成草稿 + 用户确认修改」——不改生成规格，只重排输入对齐；SKILL.md `last_update` 同步更新
  - **第二十五轮（10-29）**：全流程验证暴露的存量规范问题批量修复 18 项（导航楼层禁混挂、shadow 值回 Token 真源、按钮排列 solid 在左、卡片标题字重统一 600、搜索图标改内联 SVG 等）；无破坏性；遗留 4 项待维护者裁决（中间档楼层容器方案、页脚高度、openGauss Dark 补值、UltraLight 字重）
  - **第二十六轮（10-30）**：换社区 Token 圆角错漏的机制性修复——档位圆角一律 `var(--o-radius_*)` 引用、`:root` 单点换社区全页跟随；hard-constraints 新增 §7.1「圆角两类与社区规则」（档位圆角随社区 / 形状语义圆角不随）；⚠️ 按 openEuler 硬编码圆角直值的存量稿子，换社区复用时需复核圆角
  - **口径裁定（10-30 维护者）**：openGauss / openUBMC 圆角口径为平直（全档 4px、内容 xl 档 0px），与上游 JSON（递进值）不一致——主路径取数覆盖：两社区圆角不从上游 JSON 翻译，`:root` 按本仓口径取平直值，上游对齐后撤销
  - **10-31**：公共图标库扩容 150 个（21 → 171 个，纯资产新增、无规范变更），生成页面图标命中率显著提高、减少手写 SVG 降级
- 影响：.trae/skills/opendesign-design/（全量替换，105 → 259 文件）

## v2.3 · 2026-10-19 · 同步 opendesign-design@2026-10-16

- 上游（atomgit openeuler/opendesign-skills）opendesign-design 由 2026-08-18 更新至 **2026-10-16**，全量同步进仓库副本（rsync --delete，30 个文件变更），上游 CHANGELOG 随副本携带
- 同步后一致性自检通过：SKILL.md `last_update` == 其 CHANGELOG 最新条目（2026-10-16）
- **版本号滞后说明**：上游 master 10-19 合入的 !51（导航封装平铺式/分类平铺式下拉、banner 对齐、卡片变体、搜索框交互、Token 语义规范化、icon 写法优化、导航封装案例）其 CHANGELOG 条目标注为 2026-10-16 且未更新 `last_update`——内容已随本次同步入库（`floors/navigation-dropdown*.md` 等新增文件即来自该提交），仅版本号滞后；已向使用方提示：合入涉及 opendesign-design 的变更时应同步更新 `last_update`，否则下游版本三查的"上游同步"检查无法感知
- 上游中间版本要点（09-24 / 10-08 / 10-10 / 10-14 / 10-15 / 10-16）：
  - **⚠️ 破坏性（存量稿子需复核）**：① 楼层模板图标引用统一为内联 SVG，`<img src>` / CSS mask 判违规（渲染不变，复核动作机械性：grep `<img` 命中即内联替换，navigation/footer 楼层为主）；② ODropdown 面板菜单项规则与顶导下拉面板规则冲突消解（B.2 收敛为通用规范）
  - **规则强化**：SVG 逐属性原样搬运硬约束（禁止仅拷 path d 重写）、规则冲突裁决条款（floors/components 与 hard-constraints 冲突时以后者为准）、渲染验证按环境能力分级（无浏览器须显式标注"未做渲染目检"）
  - **工程改进**：Token 降级数据源指向本地六主题文件（离线可用）、颜色全量语义 Token 化（深浅模式自动适配）、文生图解除厂商端点绑定
- 影响：.trae/skills/opendesign-design/（30 文件）

## v2.2 · 2026-10-19 · opendesign-design 版本保障机制

**背景**：opendesign-design skill 迭代频繁（上游 atomgit openeuler/opendesign-skills），需保障设计师走路由 A 时调用的是最新版。

**机制：仓库副本唯一真源 + 路由 A 前置版本三查**
- **单一真源**：本仓库 `.trae/skills/opendesign-design/` 是路由 A 唯一执行基准；上游更新由维护者统一同步进仓库（合并 CHANGELOG + 主 CHANGELOG 登记），成员 `git pull` 获得最新；禁止成员自行从 atomgit 另装副本（多副本 = 版本漂移）
- **版本三查**（design-draft-generator 3A 第 1 步，前置必做）：
  1. 一致性——SKILL.md `last_update` 与其 CHANGELOG 最新条目日期比对（防半截同步）
  2. 新鲜度——`git fetch` 后比对远端，落后提示 `git pull`
  3. 上游同步——WebFetch 上游 CHANGELOG 比对；上游更新建议先同步，用户坚持继续须记录风险声明；网络不可达降级注明
- 使用版本（`last_update`）与校验结论登记进交接物清单（design-workflow 路由判定记录）
- README 安装章节新增"opendesign-design 更新机制"（维护者/成员职责）

- 影响：design-draft-generator / design-workflow 的 SKILL.md + README.md

## v2.1 · 2026-10-19 · README 补同步

- 关键机制新增"交付物性质"条目（可演示原型/正式上线页面决定设计基准；素材禁止弃用另编占位）
- 阶段总览表输入来源扩为 ISSUE / DEMO Prompt 等；目录结构补列 opendesign-design/；安装章节路由 A 依赖改为仓库内路径（无需外部获取）
- 影响：README.md

## v2.0 · 2026-10-19 · 路由判定用户确认制 + PRD 双模式

**背景**：两个实际运行问题——① 团队成员执行"openGauss 官网新增 Agent 专区"（属路由 A 场景）被误走路由 B，产出自由 HTML 原型；② 团队无专职产品经理，需求由 ISSUE 触发、逐步明晰，初始阶段写不出详尽 PRD。

**一、路由 A/B 判定重构**
- 判据从"已有社区/新建社区"改为"是否使用 OpenDesign 设计系统"，design-draft-generator 第 2 步必须向用户提问确认，禁止从 PRD 措辞推断
- 新建社区也可选路由 A（无线上站点时框架与用户共同确定，禁止编造）
- 判定结果（含用户答复）登记进交接物清单

**二、PRD 双模式**
- 轻量 PRD（v0.x：用户/场景/功能清单）设计前默认；详细 PRD（v1.0，7 章）在 DEMO 定稿后基于定稿 DEMO 反向生成（补全交互/视觉细节），同文件升级、功能编号不变
- 复杂需求仍可详细先行；ISSUE / DEMO Prompt 均可为输入
- 阶段 3 新增 DEMO 迭代定稿环节（评审通过 ≠ 定稿）；进阶段 4 前核对 PRD 已升级 v1.0

**三、轻量模板定稿（经 HiFloat 官网需求实例校对）**
- 模板新增：交付物性质、功能描述列承载已确认素材、业界参考与调研建议注记
- 下游同步：design-draft-generator 输入表、adversarial-reviewer（演示型交互评审标准、素材如实呈现、轻量 PRD 验收标准暂缺不判 ❌）
- 附 HiFloat 官网轻量 PRD（v0.1）作为新模板首个实例

- 影响：design-workflow / design-draft-generator / requirement-doc-generator / adversarial-reviewer 的 SKILL.md + README.md
- 提交：`1f9ad61`

## v1.4 · 2026-10-19 · 依赖入库与仓库策略

- opendesign-design skill 全量入库（102 文件：设计规范 + 26 组件规范 + componentKey 索引 + SVG 资产）——此前仅存在于本机，成员克隆仓库即可执行路由 A
- SkillHub PRD 回填原型路径（阶段 3 闭环产物补提交）
- .gitignore：试运行期间 design/、reports/ 本地留痕不入库，流程稳定后再挑成套典型样例入库
- 提交：`6e7f9f6`、`7f0f10b`

## v1.3 · 2026-09 上旬 · 评审机制强化

- 生成后强制对抗评审：7 项检查表 + 角色切换（生成者变评审者）+ 不可修复项显式声明
- 质量标准新增：多方案信息架构统一、开发者调性约束（禁营销风）、text_to_image 语义图（禁占位色块）
- 提交：`e7354a4`、`3cfa62e`

## v1.2 · 2026-09 初 · 双检视角色

- 新增 visual-reviewer、functional-reviewer；阶段 4 双路径串行（视觉 P0/P1 关闭 → 功能检视）
- functional-reviewer：清单主基准、⛔ 阻塞态、PRD 验收标准交叉校验
- 提交：`fd36ab3`、`f89b365`、`51f0e48`、`f3fe404`

## v1.1 · 2026-08 下旬 · 流水线串联

- design-workflow 编排器上线，阶段 0-4 串联；新增 design-draft-generator 对抗评审角色、新社区简报模板
- 提交：`1259f8b`、`a326cbc`、`5546655`

## v1.0 · 2026-08 · 初始版本

- requirement-doc-generator（PRD 生成）+ design-draft-generator（设计稿生成）两个基础 skill，附 openEuler SkillHub PRD 样例
- 提交：`0c2a5d6`、`0881e46`
