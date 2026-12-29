# Design Workflow（需求 → 设计稿 → 交付检视 端到端工作流）

面向华为计算生态产品团队（鲲鹏、昇腾、openEuler、openGauss、openUBMC 等）的设计工作流：由六个 Agent Skill 组成流水线，把"想法/ISSUE → 轻量 PRD → 设计稿 → 评审与迭代定稿 → 详细 PRD → 开发交付检视"跑成一条可恢复、可追溯的流水线。团队无专职产品经理、设计师兼任需求工作，需求常由 ISSUE 触发、在设计中逐步明晰——PRD 双模式（轻量先行、定稿后反向升级详细版）即为此设计。生成类环节（PRD/设计稿）在主对话交互执行，评审类环节（对抗评审/视觉检视/功能检视）由编排器以 subagent 独立派发——生成者与评审者上下文隔离，消除确认偏误。

## 工作流总览

```mermaid
flowchart TD
    S[用户需求输入] --> E{阶段 0：输入判定}
    E -- 已有 PRD --> G2
    E -- 新建社区·有简报素材 --> G2
    E -- ISSUE / 想法 / 简述 --> G1

    G1[阶段 1：生成 PRD<br/>轻量默认 / 详细可选<br/>requirement-doc-generator]
    G1 --> D1{确认门 1<br/>PRD 评审通过？}
    D1 -- 需修改 --> G1
    D1 -- 通过 --> G2

    G2[阶段 2：生成设计稿<br/>design-draft-generator]
    G2 --> R{路由判定：询问用户<br/>是否使用 OpenDesign 设计系统}
    R -- 使用 --> A[路由 A：opendesign-design<br/>楼层规划 + 组件清单]
    R -- 不使用 --> B[路由 B：HTML 交互原型<br/>简报 + 信息架构 + N 方案]
    A --> G3
    B --> G3

    G3[阶段 3：对抗评审 + 闭环<br/>adversarial-reviewer subagent]
    G3 --> D2{全部 ✅？}
    D2 -- 有 ❌ --> F[修复 + 复检]
    F --> D2
    D2 -- 通过 --> H{用户验收 DEMO}
    H -- 需调整 --> G2
    H -- 定稿 --> P[PRD 闭环<br/>轻量模式：基于定稿 DEMO<br/>反向升级详细 PRD v1.0<br/>详细先行模式：回填原型路径]

    P --> DEV[开发实现<br/>部署测试环境]
    DEV --> VR[阶段 4：交付检视 subagent<br/>先 visual-reviewer 后 functional-reviewer]
    VR --> D3{视觉 P0/P1 关闭？<br/>→ 功能 ❌ 关闭？}
    D3 -- 修复后复检 --> VR
    D3 -- 通过 --> DONE[交付上线<br/>工作流完成]
```

| 阶段 | 执行角色 | 对应 skill | 核心动作 | 通过条件 |
|------|---------|-----------|---------|---------|
| 0 输入判定 | 项目主管 | design-workflow | 判定从哪进入，避免重复劳动 | 入口确定 |
| 1 PRD 生成 | 需求梳理（设计师兼任） | requirement-doc-generator | 提问（ISSUE / DEMO 生成 Prompt 等来源可选输入）→ 生成轻量 PRD（默认：用户/场景/功能清单 + 交付物性质 + 素材）/详细 PRD `docs/PRD_[主题]_[YYYYMMDD].md` | 用户确认通过 |
| 2 设计稿生成 | 体验设计师 | design-draft-generator | 路由判定（用户确认是否使用设计系统） → 预消化/简报 → 生成 `design/prototype_*.html` | 设计稿产出 |
| 3 对抗评审 + 闭环 | 对抗评审员 | adversarial-reviewer（subagent 派发） | 7 项检查表 → 修复闭环 → **DEMO 迭代定稿** → 轻量模式反向升级详细 PRD v1.0 / 详细先行模式回填 PRD | 全部 ✅ + 定稿确认 + PRD 闭环完成 |
| 4 交付检视 | 视觉一致性测试员 → 功能测试员 | visual-reviewer → functional-reviewer | 先测试环境 vs DEMO 还原度比对（P0/P1/P2 分级），P0/P1 关闭后再做设计师清单主基准的关键流程走查 | 视觉 P0/P1 先关闭，功能 ❌ 随后关闭（或有显式风险声明） |

## 六个 Skill = 六种工作角色

流水线以团队协作方式运转，每个 skill 扮演一个贴近日常工作的角色：

| Skill | 扮演角色 | 职责 |
|-------|---------|------|
| [requirement-doc-generator](.trae/skills/requirement-doc-generator/SKILL.md) | **需求梳理（设计师兼任，无专职产品经理）** | 交互式提问收集需求（ISSUE 为可选输入），产出**轻量 PRD**（默认：用户/场景/功能清单，设计前快速梳理）或**详细 PRD**（复杂需求前置 / DEMO 定稿后基于定稿 DEMO 反向升级 v1.0，补全交互细节与视觉细节）；功能编号全程可溯、边界清晰（"本期不做"明确） |
| [design-draft-generator](.trae/skills/design-draft-generator/SKILL.md) | **体验设计师**（阶段 2） | 读取 PRD 后**询问用户是否使用 OpenDesign 设计系统**——使用则委托 opendesign-design（路由 A），不使用则产出 HTML 交互原型（路由 B）；路由不靠 PRD 措辞推断，已有社区增改属路由 A、新建社区也可选择路由 A；生成完成后执行强制自查（导航对齐/图标颜色），交付以对抗评审通过为前置条件 |
| [adversarial-reviewer](.trae/skills/adversarial-reviewer/SKILL.md) | **对抗评审员**（阶段 3，subagent 派发） | 以独立评审者视角对照 7 项检查表（需求可溯/纲领合规/五大原则/CRAP/视觉细节/多方案横向/真实可评审）审查设计稿，产出 `reports/Review_Design_*.md`；与生成者上下文物理隔离，假设"这份 demo 一定有问题" |
| [design-workflow](.trae/skills/design-workflow/SKILL.md) | **项目主管** | 编排整个流水线（阶段 0-4）：阶段流转、确认门（PRD 未确认不放行设计）、评审 subagent 派发与硬阻断（视觉 P0/P1 未关闭不放行功能检视）、交接物清单管理；不插手各角色的具体工作 |
| [visual-reviewer](.trae/skills/visual-reviewer/SKILL.md) | **视觉一致性测试员**（阶段 4，subagent 派发） | 开发部署测试环境后，逐页比对测试环境与 DEMO 交付物：7 维度（布局/组件/间距/字号/色彩/图标/细节）+ P0 阻断 / P1 偏差 / P2 容忍三级判定，产出证据化报告 `reports/Review_Visual_*.md`；深色背景图标、导航垂直居中、元素截断三类高频问题必查 |
| [functional-reviewer](.trae/skills/functional-reviewer/SKILL.md) | **功能测试员**（阶段 4，subagent 派发） | 以体验设计师的功能检视清单为主基准（结合 PRD 交叉校验，不完全依赖），走查测试环境关键流程：P0 主路径+异常路径全覆盖，✅/❌/⛔/➖ 四态判定，产出 `reports/Review_Func_*.md`；清单与 PRD 冲突项回传修订 |

> 阶段 2 与阶段 3 由不同执行者承担：**体验设计师**负责创造，**对抗评审员**负责挑刺——由编排器以 subagent 独立派发，生成者与评审者上下文物理隔离，从机制上消除"自己评审自己"的确认偏差。

> 阶段 4 两个检视角色**串行执行**：先视觉一致性测试员比对还原度，P0/P1 全部关闭（实现与 DEMO 一致）后再由功能测试员走查关键流程——视觉未对齐时功能基准错位，易造成返工。两报告独立归档、独立闭环。functional-reviewer 的判定基准由体验设计师定义（功能检视清单 > DEMO 交互说明 > PRD 验收标准），冲突时以设计师清单为准并回传 PRD 修订。

六个 skill 均可独立使用；由 design-workflow 编排时形成端到端流水线（阶段 0-4）。开发实现为流水线外部环节：阶段 3 完成即设计侧交付，用户宣布开发完成、测试环境就绪后由编排器接管阶段 4 交付检视。

## 关键机制

- **阶段 0 输入判定**：已有 PRD 直接进阶段 2；新建社区有简报直接进阶段 2（默认建议路由 B，仍需用户确认是否使用设计系统）；ISSUE / 想法从头开始（ISSUE 为可选输入，是否提供由用户选择）；只要评审直接进阶段 3；开发完成、测试环境就绪直接进阶段 4
- **轻量 PRD 双模式**：设计前默认轻量 PRD（用户/场景/功能清单，验收标准允许暂缺）——需求在设计与业务对齐中逐步明晰，不强迫初始阶段定义详尽；DEMO 定稿后基于定稿 DEMO 反向升级详细 PRD v1.0（补全交互细节与视觉细节），功能编号全程不变；复杂/规则密集需求可选详细 PRD 先行
- **交付物性质**：轻量 PRD 必填"可演示原型（无实际功能，评审排版/调性/风格）"或"正式上线页面"——二者设计基准不同，生成器与评审员均按声明的性质执行；功能描述列可直接承载已确认素材（技术数据、案例清单等），素材须如实进入 DEMO，禁止弃用另编占位
- **确认门**：PRD 未经用户确认，禁止生成设计稿——轻量版确认用户/场景/功能清单对齐，详细版确认验收标准可测试
- **DEMO 迭代定稿**：对抗评审通过 ≠ 定稿——用户多轮调整回到设计迭代，涉及交互/结构变化须复检（只复检影响范围），用户明确宣布定稿后才进入 PRD 闭环与开发
- **交接物清单**：PRD 路径+版本+模式、功能编号索引、路由记录、设计稿路径、评审报告、定稿记录、PRD 闭环位置——全程维护，兼作上下文压缩后的现场恢复依据
- **对抗评审**：生成者切换为对抗评审者，按 7 项检查表（需求可溯 / 纲领合规 / 五大原则 / CRAP / 视觉细节 / 多方案横向 / 真实可评审）逐项给出 ✅/❌ 与证据，❌ 项修复后复检，全部通过才交付
- **交付检视双路径串行**：先视觉还原度检视（测试环境 vs DEMO，7 维度 + P0/P1/P2 分级），P0/P1 关闭后再做功能检视（设计师清单主基准 + 关键流程走查）；两报告独立归档、独立闭环；所有判定证据先行，禁止凭印象判定；修复后只复检影响范围

## 目录结构

```
├── docs/                          # PRD 输出（PRD_[主题]_[YYYYMMDD].md；功能检视清单 FuncChecklist_*.md）
├── design/                        # 设计稿输出（prototype_[主题]_[YYYYMMDD].html，gitignore 本地留痕）
├── reports/                       # 交付检视报告（Review_Visual_* / Review_Func_*.md，gitignore 本地留痕）
└── .trae/skills/
    ├── requirement-doc-generator/ # 阶段 1：PRD 生成
    ├── design-draft-generator/    # 阶段 2-3：设计稿 + 对抗评审
    │   └── templates/new-community-brief.md  # 路由 B 设计简报模板
    ├── opendesign-design/         # 路由 A：OpenDesign 设计系统规范（随仓库分发）
    ├── opendesign-tokens/         # 路由 A 配套：六主题 Token 降级数据源（随仓库分发）
    ├── opendesign-codegen/        # 路由 A 配套：单文件 HTML 三层底座 standalone-base（随仓库分发）
    ├── opendesign-plus/           # 路由 A 配套：站点级组件渲染第二跳（随仓库分发）
    ├── design-workflow/           # 编排器
    ├── visual-reviewer/           # 阶段 4：视觉还原度检视
    └── functional-reviewer/       # 阶段 4：功能检视
        └── templates/functional-checklist.md  # 设计师功能检视清单模板
```

## 安装

六个 skill 遵循 Agent Skills 开放标准（一个目录 + 一个 SKILL.md），支持 Claude Code、OpenCode、Codex。项目级安装（推荐）：

```bash
# 在项目根目录执行，按所用平台复制到对应目录
cp -R .trae/skills/<skill-name> .claude/skills/    # Claude Code
cp -R .trae/skills/<skill-name> .opencode/skills/  # OpenCode 原生
cp -R .trae/skills/<skill-name> .agents/skills/    # Codex（OpenCode 亦兼容此路径）
```

路由 A 依赖 [opendesign-design](.trae/skills/opendesign-design/SKILL.md) skill（OpenDesign 设计系统规范与硬约束）及其配套 skill——opendesign-tokens（Token 降级数据源）、opendesign-codegen（单文件 HTML 三层底座）、opendesign-plus（站点级组件第二跳）——均已随本仓库分发（`.trae/skills/` 下对应目录），按上述方式安装即可，无需外部获取。

**opendesign-design 更新机制**（该 skill 迭代频繁）：

- **单向流动**：上游（atomgit `openeuler/opendesign-skills`，monorepo 结构，共 7 个 skill）→ 本仓库 `.trae/skills/` 下设计链 4 个 skill（opendesign-design / opendesign-tokens / opendesign-codegen / opendesign-plus；其余 application / components / scripts 为 Vue 工程向，不在设计工作流范围、不随仓库分发）→ 团队成员（`git pull`）。仓库副本是路由 A 的**唯一执行基准**，成员不要自行从 atomgit 另装副本（多副本 = 版本漂移）
- **维护者职责**：上游有更新时同步副本进仓库（合并其 CHANGELOG），并在主 [CHANGELOG.md](CHANGELOG.md) 登记一条"同步 opendesign-design@日期"后 push
- **成员职责**：开始路由 A 前按提示 `git pull`——design-draft-generator 会执行**版本三查**（副本一致性 / 远端新鲜度 / 上游同步状态），使用版本记入交接物清单，确保每次路由 A 用的都是可追溯的版本

各 skill 的全局安装路径、验证方式见其 SKILL.md 的"安装方式"章节。

## 使用

对 AI 助手说：

- **跑完整流水线**："从需求开始跑一次完整设计工作流"（design-workflow 从阶段 0 接管）
- **只写 PRD**："帮我写一个 XX 的 PRD"（requirement-doc-generator，默认轻量版，可指定详细版；ISSUE 链接/文本可作为输入）
- **已有 PRD 出设计稿**："根据 docs/PRD_xxx.md 生成设计稿"（design-draft-generator）
- **开发完成做视觉还原度检视**："开发做完了，帮我检视测试环境和 DEMO 的还原度"（visual-reviewer，串行第一步）
- **开发完成做功能检视**："走查一遍测试环境的关键流程"（functional-reviewer，需视觉检视 P0/P1 已关闭；建议先让设计师填写功能检视清单）

## 设计纲领

两条路由均强制遵守（提炼自《开发者调性》v0.3）：三大理念（Developers over sales / Simple over easy / Doable and searchable）+ 五大原则（简洁 / 准确 / 连贯 / 高效 / 闭环）+ 设计四原则（亲密 / 对比 / 重复 / 对齐）。详见 [design-draft-generator/SKILL.md](.trae/skills/design-draft-generator/SKILL.md)。

## 修订记录

每次工作流更新在 [CHANGELOG.md](CHANGELOG.md) 登记一条（日期 + 版本号 + 修改主题 + 改动内容 + 影响 skill + 提交号）——修改任何 SKILL.md / README / 模板时必须同步更新，无修订记录的更新视为未完成。
