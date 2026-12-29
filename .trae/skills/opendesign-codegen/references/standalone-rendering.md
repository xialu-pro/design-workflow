> ← [代码直出指南](../SKILL.md) · [工程落地约束](engineering-rules.md)

# 单文件 DEMO：standalone HTML 渲染 OpenDesign（UMD + CDN）

本 skill 有两条产出路径，各有主场景：**工程内代码**走 Vue SFC + bundler（[starter-page.vue](starter-page.vue)）；**单文件 DEMO**——无目标工程、需要一个直接浏览器打开即渲染**真实 `@opensig/opendesign` 组件**的单文件 HTML（演示 / 设计评审 / 静态交付）——走本文件的 UMD + CDN 方式，这是单文件 DEMO 的主路径。

**前提**：已确认本次使用 OpenDesign 设计系统（见 [SKILL.md 适用前提](../SKILL.md) 入口二）；未使用 OpenDesign 的自由视觉单文件生成不属于本 skill。页面需要整站导航 / 页脚 / Cookie 提示等**站点级组件**、且项目已使用或确需 OpenDesignPlus 时，这部分组件的加载链不在本文件，见 [`../../opendesign-plus/SKILL.md`](../../opendesign-plus/SKILL.md) 的单文件加载清单。

**新起一份单文件 DEMO 从 [standalone-base.html](standalone-base.html)（三层底座模板：token / 工具 / 组件，各自独立可选）复制起步**——依赖链、垫片与加载顺序已在底座就位；本文件是底座加载链与已知坑的规范来源，底座与本文冲突时以本文为准。

| | 工程内代码 | 单文件 DEMO（本文件） |
|---|---|---|
| 产物 | Vue SFC 落进目标仓 | 单文件 HTML，独立打开即用 |
| 组件来源 | `@opensig/opendesign` 包 + bundler | UMD + CDN |
| 适用 | 代码要进生产工程 | 无工程环境 / 需要独立演示文件 |

此场景不走 Vite/Nuxt，下述坑（由 bundler 隐式解决的问题）需手动处理。

---

## 依赖加载顺序（必须）

```
vue  →  @vueuse/core  →  dayjs（含 customParseFormat 插件）  →  垫片  →  opendesign UMD
```

> 顺序不可乱：opendesign UMD 初始化时会从全局取 `Vue` / `VueUse` / `dayjs`，装载期还会按 `window['dayjs/plugin/customParseFormat'].js` 取 customParseFormat 插件并 `dayjs.extend`，这些全局必须先于 opendesign 脚本加载完成。

## dayjs 插件与 process 垫片（必须）

裸浏览器环境需在加载 opendesign 脚本**之前**注入两处垫片：

1. **dayjs 插件键名桥接**：UMD 装载期按 `window['dayjs/plugin/customParseFormat'].js` 取 customParseFormat 插件，而官方插件脚本落下划线全局名 `dayjs_plugin_customParseFormat`，需先加载插件脚本再桥接键名（插件脚本见下方 CDN 清单）。

2. **process 垫片**：UMD 内部存在 `process.env.NODE_ENV` 分支（warn / 开发提示路径），裸浏览器无 `process` 全局，会抛 `ReferenceError: process is not defined`，导致组件 setup 中断、渲染为空：

```html
<script>
  window['dayjs/plugin/customParseFormat'] = { js: window.dayjs_plugin_customParseFormat };
  window.process = window.process || { env: { NODE_ENV: 'production' } };
</script>
```

## CDN 资源清单（真实路径形态）

单文件 DEMO 产物默认允许网络依赖；依赖加载域名统一钉死镜像域 cdn.jsdmirror.com（unpkg 同理，按实际包结构拼接），镜像域失效时整体替换域名即可——包名、版本与路径一字不动，替换成本为零。**先查文件清单再拼 URL**，不要凭记忆写 `dist/`：

```html
<!-- 1. vue 3 全局构建 -->
<script src="https://cdn.jsdmirror.com/npm/vue@3.4.38/dist/vue.global.prod.js"></script>

<!-- 2. @vueuse/core iife：注意在包根，不在 dist/ -->
<script src="https://cdn.jsdmirror.com/npm/@vueuse/core@10.11.1/index.iife.min.js"></script>

<!-- 3. dayjs -->
<script src="https://cdn.jsdmirror.com/npm/dayjs@1.11.13/dayjs.min.js"></script>

<!-- 4. dayjs customParseFormat 插件（opendesign UMD 装载期需要） -->
<script src="https://cdn.jsdmirror.com/npm/dayjs@1.11.13/plugin/customParseFormat.js"></script>

<!-- 5. 垫片（必须在 opendesign 之前）：dayjs 插件键名桥接 + process -->
<script>
  window['dayjs/plugin/customParseFormat'] = { js: window.dayjs_plugin_customParseFormat };
  window.process = window.process || { env: { NODE_ENV: 'production' } };
</script>

<!-- 6. opendesign UMD -->
<script src="https://cdn.jsdmirror.com/npm/@opensig/opendesign@1.2.7-sp3/dist/opendesign.min.js"></script>

<!-- 7. 主题 token CSS（以 openEuler e.light 为例） -->
<link rel="stylesheet" href="https://cdn.jsdmirror.com/npm/@opensig/opendesign-token@0.1.2/themes/e.light.token.css">
<!-- 组件样式（若 UMD 不含样式） -->
<link rel="stylesheet" href="https://cdn.jsdmirror.com/npm/@opensig/opendesign@1.2.7-sp3/dist/index.min.css">
```

## 已知坑与核对方法

- **`@vueuse/core` 的 iife 在包根**：`index.iife.min.js`，**不在** `dist/index.iife.min.js`（后者 404）。不确定路径时先查包内文件清单（unpkg `?meta`）：
  ```bash
  curl -s 'https://unpkg.com/@vueuse/core@10.11.1/?meta' | jq -r '.files[].path'
  ```
- **theme token CSS 内部 `@import`**：`@opensig/opendesign-token@<ver>/themes/{e.light,e.dark}.token.css` 内部 `@import './responsive.token.css'`，CDN 可递归解析，无需手动引入响应式文件。
- **peer 依赖锁版**：以目标仓 `@opensig/opendesign` 的 `package.json` `peerDependencies` 为准（典型：`vue ^3.3.0`、`@vueuse/core 10.11.1`、`dayjs 1.11.13`），混用其他主版本可能导致运行时崩溃。
- **UMD 导出核对**：组件库版本与 skill 文档基线不一致时，以运行时事实为准，核对 UMD 实际导出的组件名：
  ```bash
  curl -s 'https://cdn.jsdmirror.com/npm/@opensig/opendesign@<ver>/dist/opendesign.min.js' | grep -o 'e\.[A-Z][A-Za-z]*=' | sort -u
  ```

> ⚠️ standalone UMD 融合环境（多份全局 Vue/VueUse 共存）下，个别依赖内部互相调用可能出现库级运行时错误（如 vueuse 内部 `toValue` 调用失败，症状为 OAnchor 滚动高亮失效 / ODataTable 渲染为空）。此类问题**优先在仓库构建环境（Vite/Nuxt）中验证是否复现**；仓库内正常而 UMD 异常时，多为 UMD 融合环境问题，非组件本身缺陷。根因未明前不在此固化结论与规避写法。
