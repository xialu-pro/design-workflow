# 直出代码自检清单（前置 + 五维度门禁）

AI 生成 Vue + OpenDesign 代码后**逐项核对**，全部通过方可交付。任一 ❌ 必须修正后重检。

## ⓪ 适用前提与目标仓适配（前置门禁 · 双入口）
- [ ] **入口判定（二选一，见 [SKILL.md 适用前提](../SKILL.md)）**：
  - 工程内代码：已确认目标仓 UI 库为 `@opensig/opendesign`（读其根 `AGENTS.md` §1 技术栈表）；非 opendesign 仓（shadcn-vue / Element Plus 等）不适用本 skill
  - 单文件 DEMO：已确认本次使用 OpenDesign 设计系统（需求方确认，不从措辞推断）；未使用 OpenDesign 的自由视觉单文件生成不适用本 skill
- [ ] 工程内代码入口：已读目标仓根 `AGENTS.md` + 相关 `rules/*.md`，并据此适配：框架族（VitePress/Nuxt 的 import 与 SSR 写法）、路径别名、i18n、SEO/GEO（组件内未重复注入 TDK）、样式 rules、命名

## ① 视觉 Token
- [ ] 颜色全部 `var(--o-color-*)` 语义 token，无 `#xxxxxx`/`rgb()` 硬编码
- [ ] **无直接使用色板变量**（blue1/gray1 类：`--o-kleinblue-*`/`--o-blue-*`/`--o-grey-*`/`--o-green-*`/`--o-brand-*` 等）
- [ ] 背景用 `--o-color-fill1/2/3`，**没有** `--o-color-bg1/2/3`
- [ ] 页面级字号用 `--o-r-font_size-*` + 配套 `--o-r-line_height-*`
- [ ] 页面级间距用 `--o-r-gap-*`；圆角 `--o-radius-*`、阴影 `--o-shadow-*`
- [ ] **所有 `var(--o-*)` 已用 Token CLI 验证存在性**：`node skills/opendesign-tokens/scripts/bin.mjs scan <file> --theme <主题> --strict`，零 invalid（完整命令与选项见 [opendesign-tokens SKILL.md §Token CLI](../../opendesign-tokens/SKILL.md)）

## ② 组件用法
- [ ] 凡 OpenDesign 有的控件均用真实组件（`OButton`/`ODataTable`/`OSelect`…），无原生 `<button>`/`<select>`/`<table>` 或手写 div 替代
- [ ] 组件从 `@opensig/opendesign` 导入
- [ ] 未用 `:deep()` 穿透改组件内部结构

## ③ 布局与响应式
- [ ] 页面级布局用 24 栅格（`--o-r-grid-N` + 水槽 `--o-r-grid-column-gutter`），并排块列数之和 = 断点总列数
- [ ] 优先响应式 token；确需断点时用 `@media`/`respond-to`，无硬编码断点数值
- [ ] 多端表现正常

## ④ 工程落地
- [ ] `<script setup lang="ts">`，props 用泛型 `defineProps<T>()`
- [ ] `<style lang="scss" scoped>`，BEM 命名、嵌套 ≤ 3 层
- [ ] 无内联 `style="..."`、无 `!important`、无 camelCase 类名
- [ ] `v-for` 有语义 `:key`；未在 setup 顶层访问 `window`/`document`
- [ ] 静态/SSR 首屏：关键正文与标题直接在模板中渲染；`useScreen()` 条件渲染有 `<ClientOnly>` 与可读 `#fallback`；主题切换不隐藏正文
- [ ] 面向用户文案走 i18n，zh/en 同步
- [ ] **i18n 键交叉核对**：模板用到的所有 `t('...')` 键在 zh/en dict 均有定义，无遗漏（可脚本化：提取 `t('...')` 全量键对比 dict）

## ⑤ 设计基本盘
- [ ] 字号阶梯 ≤ 4 级（页面标题 / 小节标题 / 正文 / 辅助说明封顶），同级元素同规格
- [ ] 层级清晰：跨档用字号 / 字重 / 颜色 / 留白至少一项拉开明确反差，无「看起来差不多」的模糊层级；标题层级与楼层结构对应
- [ ] 占位文案为贴合业务的真实中文语义，无 lorem ipsum /「示例文本」式空洞占位
- [ ] 语义地标完整：`<header>` / `<nav>` / `<main>` / `<footer>` 划分页面区块，核心内容置于 `<main>`
- [ ] 空态与异常路径有交代：列表空 / 加载失败 / 无结果等非理想路径有占位说明或引导，非只画理想路径

---

## 常见违规 → 修正速查

| ❌ 违规 | ✅ 修正 |
|--------|--------|
| `<button class="btn">提交</button>` | `<OButton color="primary">{{ t('x.submit') }}</OButton>` |
| `<select>...</select>` | `<OSelect v-model><OOption :value :label/></OSelect>` |
| `background: #fff` | `background-color: var(--o-color-fill2)` |
| `color: var(--o-grey-14)`（色板变量） | `color: var(--o-color-info1)`（语义） |
| `background: var(--o-kleinblue-6)`（色板） | `background-color: var(--o-color-primary1)`（语义） |
| `color: rgba(0,0,0,.6)` | `color: var(--o-color-info3)` |
| `font-size: 22px` | `font-size: var(--o-r-font_size-h3)` + `line-height: var(--o-r-line_height-h3)` |
| `gap: 32px` | `var(--o-r-gap-6)`（块间距用 `--o-r-grid-column-gutter`） |
| `border-radius: 12px` | `var(--o-radius-m)` |
| `:deep(.o-btn__text){...}` | 用组件 props + 主题 token，别穿透改 |
| `defineProps(['title'])` | `defineProps<{ title: string }>()` |
| 写死 "提交" | `t('module.submit')`（zh/en 同步） |

---

## 快速自检命令（对生成的 .vue 跑）

**第一步：Token 存在性校验**（最重要——grep 抓不到拼写错误和捏造 token，CLI 会从包产物精确比对）：
```bash
# 校验所有 var(--o-*) 是否真实存在于 @opensig/opendesign-token
node skills/opendesign-tokens/scripts/bin.mjs scan your.vue --theme e --strict
# 扫描整个目录
node skills/opendesign-tokens/scripts/bin.mjs scan src/ --theme e --strict
# 不确定某个 token 名时，单查 + 自动建议最接近的真实 token
node skills/opendesign-tokens/scripts/bin.mjs check --o-color-bg2
# 设计稿色值 / 尺寸 → token 反查
node skills/opendesign-tokens/scripts/bin.mjs convert '#FFFFFF'
node skills/opendesign-tokens/scripts/bin.mjs convert 16px
```

**第二步：模式与硬编码快速扫描**（辅助 grep，捕获 CLI 不覆盖的违规模式）：
```bash
grep -nE '#[0-9a-fA-F]{3,8}\b|rgba?\(' your.vue      # 硬编码色值
grep -nE 'var\(--o-(kleinblue|blue|grey|green|red|orange|yellow|brand|amber|lime|teal|cyan|violet|purple|pink)-' your.vue  # 色板变量（应改语义 token）
grep -nE '<(button|select|table)[ >]' your.vue        # 原生控件替代
grep -n 'style="' your.vue                             # 内联样式
grep -n '!important' your.vue                          # !important
grep -n -- '--o-color-bg' your.vue                     # 不存在的 bg 命名
```
