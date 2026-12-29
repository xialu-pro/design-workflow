> ← [Token 索引](../SKILL.md) · [README](../../../README.md)

> 本文档对应 @opensig/opendesign-token **v0.1.2**（2026-12 发布；相对 0.1.1 仅修复鸿蒙字体「声」字字形，token 值无变化），最低依赖版本 ≥0.1.1。具体 token 在哪个版本引入/变更/删除，查 [`ReleaseNote`](https://raw.atomgit.com/openeuler/opendesign-token/blobs/2637aedcb7023f113f625903933fce2384228723/ReleaseNote.md)。

# 自定义品牌主题 Token

适用场景：六套官方主题（openEuler / Ascend / Kunpeng / Mindspore / openGauss / openUBMC）都不符合项目品牌取值（品牌色、圆角风格等），需要在**保留 OpenDesign 组件库与整套 token 机制**的前提下只换取值。

---

## 1. 总原则：fork 官方主题源，不自造

组件库样式消费的是 `--o-*` 变量名集合。自建主题的变量名必须与官方主题**完全相同**、只有值不同——自造变量名等于与组件库断开：组件样式里的 `var(--o-*)` 解析不到值，样式静默失效、难以排查。

因此起步方式是 **fork 一套最接近的官方主题 JSON 改值**，而不是从零写：

1. 从 opendesign-token 仓（上游 [`openeuler/opendesign-token`](https://atomgit.com/openeuler/opendesign-token)）取一套主题源（`packages/opendesign-token/tokens/*.json`，六套任选基准，通常选品牌气质最接近的）作为自建 token 源的起点；
2. 改品牌取值：brand 色阶、grey 色阶、以及引用它们的语义色（`color-*` 类别的值）与圆角等；
3. token 源入库（JSON 是源，产物 CSS 是生成物不入 git）；
4. 用 `gen:token` 生成两档主题 CSS（见下节）。

`gen:token` 的命令用法、配置字段（`prefix` / `themeMap` / `tokenFile` / `output`）与 token JSON 的字段格式见 **opendesign-scripts** skill 的 [gen:token 文档](../../opendesign-scripts/references/gen-token.md)，本文不重复。

## 2. 生成链路与 themeMap 配置

工具：`@opensig/open-scripts` 的 `gen:token` 命令（实测 1.0.6）。themeMap 给自建主题配**自有前缀 + 点分**的两档（前缀任选，避开官方 `e/a/k/m/g/u` 六个单字母，例中用 `v`）：

```typescript
// token.config.ts
export default {
  prefix: '--o-',
  output: '../dist',
  themeMap: [
    { valueKey: 'light', name: 'v.light' },
    { valueKey: 'dark', name: 'v.dark' },
  ],
  tokenFile: ['./token.json'],
}
```

产物两份：`v.light.token.css`（选择器 `[data-o-theme="v.light"]`）与 `v.dark.token.css`。**两档都生成、都在装配入口常驻引入**——浅色是 SSG/SSR 的默认主题，深色由客户端按 cookie / 系统偏好接管，切换只改 `data-o-theme` 属性值、两档 CSS 不卸载。

token 源的值写法（fork 来的源天然就是这些形态，改值时保持）：

| 值形态 | 用于 | 示例 |
|--------|------|------|
| `R, G, B` 三元组 | palette 类（brand / grey 等色阶） | `"light": "0, 47, 167"` |
| `rgb(var(--o-*))` 引用 | 语义色，引用 palette | `"light": "rgb(var(--o-grey-1))"` |
| `rgba(var(--o-*), 透明度)` | 半透明语义色（遮罩、斑马纹等） | `"light": "rgba(var(--o-grey-14), 0.4)"` |

引用值在 light / dark 两档可以指向不同 palette 档（如 `color-fill2`：light=`rgb(var(--o-grey-1))`、dark=`rgb(var(--o-grey-4))`）——这正是主题换肤的实现方式：改 palette 基准档或改引用指向都行。

## 3. `data-o-theme` 取值规则（选择器兼容矩阵）

**这是自建主题最大的坑。** 组件链对 `<html data-o-theme="…">` 属性值的匹配分四族，自建主题值必须同时在四族下表现正确。以下矩阵实测于 @opensig/opendesign@1.2.7-sp3 与 @opendesign-plus/components@0.0.1-rc.126（2026-12 复核）：

| 选择器族 | 数量与所在 | 值命中条件 | 对自建主题的含义 |
|---------|-----------|-----------|------------------|
| `[data-o-theme*=dark]`（子串） | plus 组件暗色适配 45 条 + opendesign 组件 2 条 | 值含子串 `dark`：裸 `dark` 与 `v.dark` **均命中** | 满足 |
| `[data-o-theme$=light]`（后缀） | opendesign 1 条（OAvatar 默认图标反色） | 值以 `light` 结尾：裸 `light` 与 `v.light` **均命中** | 满足 |
| `[data-o-theme$=".dark"]`（带点后缀） | opendesign 1 条（OTable 固定列阴影渐变） | 值以字面 `.dark` 结尾：`v.dark` **命中**、裸 `dark` **不命中** | 必须点分 |
| `[data-o-theme="e.light"]`（精确块） | opendesign 12 块（六前缀 × light/dark），每块只定义 2 个 `-raw` 变量（见第 4 节） | 值与块值全等：**只有官方六前缀命中** | `-raw` 须自带 |

另有 `[data-o-theme^="a."]` 一类其他主题前缀的规则（OTag 实心主色、Ascend/Kunpeng 渐变 raw 块），自建前缀不命中、无害。

**结论三条：**

1. 自建主题值一律用**自有前缀 + 点分**形态（`v.light` / `v.dark`）——同时命中子串族、后缀族、带点后缀族；
2. 裸 `light` / `dark` 会丢 `$=".dark"` 那条规则（暗色下 OTable 固定列阴影失效），不要用；
3. 任何非官方前缀命中不了精确块——`-raw` 两个派生变量必须在自建 token 源里自带（见下节）。

## 4. `-raw` 两个派生变量必须自带

组件库 CSS 只在**官方前缀的精确块**里定义两个派生变量，token 包产物里没有它们（fork 官方源时天然不会带过来，须手工补）：

| 变量 | 组件内消费点 | 官方精确块取值（openeuler 基准） |
|------|-------------|--------------------------------|
| `--o-color-control2-light-raw` | OTable 斑马纹背景 `rgba(var(--o-color-control2-light-raw), 0.4)` | light=`var(--o-brand-1)`，dark=`var(--o-grey-5)` |
| `--o-color-fill2-raw` | OTabs 导航溢出阴影 `var(--o-color-fill2-raw)` | light=`var(--o-grey-1)`，dark=`var(--o-grey-4)` |

自建 token 源在对应类别里补两条（值是**不带 `rgb()` 包装的 `var()` 引用**，指向与非 raw 条目相同的 palette 档；fork 哪套基准就抄哪套的取值——Ascend / Kunpeng 基准的 light 侧 `control2-light-raw` 取 `var(--o-grey-3)`，其余基准同上表）：

```json
{
  "key": "color-control2-light-raw",
  "description": "悬浮浅背景的调色板引用（不带 rgb 包装）：组件库仅在官方主题值的精确块内定义该变量，自建主题不命中，故源自带",
  "value": { "light": "var(--o-brand-1)", "dark": "var(--o-grey-5)" }
}
```

```json
{
  "key": "color-fill2-raw",
  "description": "二级填充的调色板引用（不带 rgb 包装）：组件库仅在官方主题值的精确块内定义该变量，自建主题不命中，故源自带",
  "value": { "light": "var(--o-grey-1)", "dark": "var(--o-grey-4)" }
}
```

漏带的症状：OTable 斑马纹与 OTabs 溢出阴影在自建主题下取不到值（静默失效）。

## 5. 响应式 / 栅格 / 字体不 fork，继续引上游

响应式 token（`--o-r-*` 字号 / 行高 / 间距）、栅格（`--o-r-grid-*` 与 `.o-r-grid-container`）由包内 `themes/responsive.token.css` 单独供给，与主题取值无关；官方主题 CSS 产物的第 1 行被构建流程自动注入了 `@import './responsive.token.css'`，而 **gen:token 的自建产物不含这条注入**——装配入口须显式引入上游产物：

```scss
// 装配入口（样式引入顺序红线不变：Token → 字体 → 组件样式 → plus 组件样式 → 全局样式）
@import url('v.light.token.css');    // 自建主题（本仓 tokens 包产物）
@import url('v.dark.token.css');
@import url('@opensig/opendesign-token/themes/responsive.token.css');  // 响应式 + 栅格，引上游
@import url('@opensig/opendesign-token/fonts/css');                    // 鸿蒙字体，引上游
```

鸿蒙字体同理是包内静态资产、与主题无关，按 [SKILL.md 第 6 节](../SKILL.md) 的引入方式照常处理（全量 `fonts/css` 或按字重按需）。

自建产物里既不要重造响应式 / 栅格变量，也不必往 token 源里加——官方六套主题源同样不含这些条目（由 `responsive-token.json` / `grid-token.json` 单独供给）。

## 6. 防呆测试（产物不入 git 时的防线）

产物 CSS 是生成物、通常不入 git，防线放在测试里，建议四条：

1. **生成可用**：light 档挂 `[data-o-theme="v.light"]` 选择器、不落 `:root`——主题档落 `:root` 会绕过 `data-o-theme` 属性驱动的明暗切换（`root: true` / `name: 'default'` 是官方包给响应式这类公共变量用的形态，主题档不用）；
2. **键覆盖**：自建产物键集合 ⊇ 官方主题产物键集合（基准取本机安装的官方主题产物，如 `@opensig/opendesign-token/themes/e.light.token.css`）——缺键即组件变量静默透明；上游包升级新增变量时这条防线红灯，把新键补进自建源即可。多出的键是合法扩展，不拦；
3. **双档同键**：light / dark 两档键集合一致——同一源生成，条目缺某档值时整条不生成，会两档不一致地缺；
4. **装配审计**：装配入口里官方主题档 CSS（`@opensig/opendesign-token/themes/<前缀>.*.token.css`）一个都不该出现——自建主题由自建产物顶替，官方侧只允许 `responsive.token.css` 与字体 CSS 进装配序。

键覆盖断言的参考形态（产物里变量声明行缩进两格，是 gen:token 的输出格式）：

```typescript
import { readFileSync } from 'node:fs'

const tokenKeysOf = (css: string) =>
  new Set([...css.matchAll(/^ {2}(--o-[a-z0-9_-]+):/gm)].map((m) => m[1]!))

// 临时目录里跑真实 gen:token（经 node 直接执行
// node_modules/@opensig/open-scripts/dist/index.mjs 可绕开平台 shell shim），
// 读出自建两档产物与官方基准产物后：
const missing = [...tokenKeysOf(upstreamCss)].filter((k) => !tokenKeysOf(lightCss).has(k))
assert.deepEqual(missing, [], `自建 token 源缺上游主题变量（组件将静默拿不到值）：${missing.join(', ')}`)
assert.deepEqual([...tokenKeysOf(lightCss)].sort(), [...tokenKeysOf(darkCss)].sort())
```

## 7. 应用接入（工程侧）

工程接入的三件事——自建 CSS 在样式引入顺序里的位置、`createTheme` 的 `attributeLightValue` / `attributeDarkValue` 配自建值（`v.light` / `v.dark`，与产物选择器对齐）、SSR/SSG 同步点——见 **opendesign-application** skill → [theme-system「自建品牌主题接入」](../../opendesign-application/references/theme-system.md)。`createTheme` 与 `OHeaderTheme` 的主题值全部可配置、无硬编码，接入自建主题不需要改组件链。

---

> 本页选择器矩阵与 `-raw` 结论的实测基线：@opensig/opendesign@1.2.7-sp3、@opendesign-plus/components@0.0.1-rc.126、@opensig/open-scripts@1.0.6、@opensig/opendesign-token@0.1.2（2026-12 复核）。
