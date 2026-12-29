> ← [函数索引](../SKILL.md#组合式函数索引) · [SKILL](../SKILL.md) · [README](../../../README.md)

# 单文件页面：standalone HTML 渲染 OpenDesignPlus（UMD + CDN）

无工程环境、需要浏览器直接打开即渲染**真实站点级组件**的单文件 HTML（原型页 / 演示页 / 设计评审产物）走本文件的加载方式。与 `opendesign-codegen` skill 的单文件渲染清单是**同族不同链**：那条链渲染通用组件（`@opensig/opendesign`），本链在它之上再接入站点级组件（`@opendesign-plus/components` 与 composables），多出 pinia、composables、element-plus、components UMD 四层与三处垫片——本文件自含完整清单，不要求先读那条链。单文件页面产物默认允许网络依赖；依赖加载域名统一钉死镜像域 cdn.jsdmirror.com，镜像域失效时整体替换域名即可——包名、版本与路径一字不动，替换成本为零。

## 可用性状态（先核对再选型）

| 包 | 浏览器 UMD 状态（2026-11 基线） |
|----|--------------------------------|
| `@opendesign-plus/components` | **rc.116 起官方 npm 发布产物含 UMD**（`dist/components.umd.min.js`，`unpkg` 字段同指；实测 rc.116 dist 清单与 CDN 可引），CDN 直引：`https://cdn.jsdmirror.com/npm/@opendesign-plus/components@0.0.1-rc.116/dist/components.umd.min.js`。**发版策略注意：直引必须钉具体版本号**——该包 npm `latest` 标签不随发布移动（实测停在 0.0.1-rc.2，每版打独立标签 `0.0.1_rc.N`），裸包名直引会拿到早期版本；取发布列表里版本号最高或最晚发布的。低于 rc.116 的版本无 UMD 文件，需本地构建 |
| `@opendesign-plus/composables` | npm 已发布（rc.10 起），CDN 直引 `dist/umd/index.umd.js` |
| `@opensig/opendesign` / token / vue / vueuse / dayjs / pinia / element-plus | 均已发布，CDN 直引 |

**element-plus 澄清**：它是 components 包的整包 peer 依赖，但 **OHeader / OFooter 的代码不引用 element-plus（依赖闭包不含它）**——只用导航与页脚时依然要加载 element-plus 全量 UMD（components UMD 的依赖声明在装载期整体核对，缺全局会抛错），但可以不引它的 CSS（未用 el-* 组件时无样式需求）。

## 样式（三件，都在 head 里先于脚本）

```html
<!-- 1. 主题语义 token（--o-* 与响应式 --o-r-*；内部 @import 由 CDN 递归解析） -->
<link rel="stylesheet" href="https://cdn.jsdmirror.com/npm/@opensig/opendesign-token@0.1.2/themes/e.light.token.css" />
<!-- 2. 通用组件样式（含 [data-o-theme] 主题块，是全量组件样式的超集） -->
<link rel="stylesheet" href="https://cdn.jsdmirror.com/npm/@opensig/opendesign@1.2.7-sp2/dist/theme/openeuler/index.min.css" />
<!-- 3. 站点级组件样式：components.css（rc.116 起随 UMD 同版发布在 npm dist）。组件样式不随 UMD 脚本注入，必须单独引 -->
<link rel="stylesheet" href="https://cdn.jsdmirror.com/npm/@opendesign-plus/components@0.0.1-rc.116/dist/components.css" />
```

> 主题按社区换 token 文件（`e.*` → `a.*` / `k.*` / `m.*` / `g.*` / `u.*`），`<html data-o-theme>` 取值与之一致。

## 脚本加载顺序（12 步，顺序不可乱）

| # | 资源 | 版本基线 | 全局名 | 说明 |
|---|------|---------|--------|------|
| 1 | vue `dist/vue.global.prod.js` | 3.5.34 | `Vue` | |
| 2 | `@vueuse/core` `dist/index.iife.min.js` | 14.3.0 | `VueUse` | 14.x 的 iife 在 `dist/` 下（10.x 在包根） |
| 3 | `@vueuse/shared` `dist/index.iife.min.js` | 14.3.0 | `VueUse`（同名合并） | **必载**：core 的 iife 缺再导出自 shared 的函数（useDebounceFn / useTimeoutFn / watchDebounced / useThrottleFn 等），OHeader 导航与通用组件直接踩中；两者写同一全局对象，后载即合并 |
| 4 | dayjs `dayjs.min.js` | 1.11.20 | `dayjs` | |
| 5 | dayjs `plugin/customParseFormat.js` | 1.11.20 | `dayjs_plugin_customParseFormat` | |
| 6 | 垫片 | — | `window['dayjs/plugin/customParseFormat'] = { js: … }` | 通用组件 UMD 装载期按此怪异键名取插件并 `dayjs.extend`（1.2.7-sp2 起需要；1.2.4 无） |
| 7 | 垫片 | — | `window.process.env.NODE_ENV = 'production'` | 通用组件 UMD 内部的 process 分支 |
| 8 | `@opensig/opendesign` `dist/opendesign.min.js` | 1.2.7-sp2 | `opendesign`（**小写**） | globals 即小写，与站点级组件 UMD factory 期望的全局名一致（上游 UMD 构建已改用小写 globals），无需再设别名 |
| 9 | pinia `dist/pinia.iife.prod.js` | 3.0.4 | `Pinia` | **必在 composables 之前**：composables UMD 装载期就调用 `Pinia.defineStore`，缺席直接 TypeError 且 useScreen 等导出全部缺失 |
| 10 | `@opendesign-plus/composables` `dist/umd/index.umd.js` | 0.0.1-rc.10 | `OpenDesignPlusComposables` | 包装器另列 VueI18n / Cookies / MarkdownItAsync / markdownItAnchor / shiki 全局——装载期不取用；用到 useLocale（需先载 vue-i18n UMD 提供 `VueI18n`）或 createTheme（需先载 js-cookie UMD 提供 `Cookies`）时再补对应脚本 |
| 11 | element-plus `dist/index.full.min.js` | 2.13.1 | `ElementPlus` | 全量 UMD 仅外部化 vue；未用 el-* 组件可不引其 CSS |
| 12 | `@opendesign-plus/components` `dist/components.umd.min.js` | 0.0.1-rc.116 | `OpenDesignPlusComponents` | factory 期望的全局：`Vue` / `opendesign` / `OpenDesignPlusComposables` / `ElementPlus` / `VueUse`，另有条件性的 `videojs` / `Cropper`（见下表——装载期从 window 读全局，缺失时 interop 包成空占位对象、不报错，但对应组件功能缺失） |

### 条件加载（用到才补，不计入上面 12 步）

官方 UMD（rc.116 起随版本发布）对 video.js 与 cropperjs 做 **UMD-only 外部化**（factory 第七、八位参数即 `videojs` / `Cropper`；ESM / CJS 边界不变）。站点级组件（OHeader / OFooter 等）的依赖闭包不含这两包——**只用导航 / 页脚的单文件页面不需要加载它们**（实测：不载两包 console 零报错、OHeader / OFooter 完整渲染）。页面用到相应**内容组件**时按行补载：

| 资源 | 版本 | 全局名 | 触发前提 |
|------|------|--------|----------|
| video.js `dist/video.min.js` | 8.23.7 | `videojs` | 页面用到含视频播放的内容组件（如 OMeetingPlayback） |
| cropperjs `dist/cropper.min.js` | 1.6.2（必须 1.x——2.x 是 ESM-only，无 UMD 全局可引） | `Cropper` | 页面用到含图片裁剪的内容组件 |

- CDN 路径：`https://cdn.jsdmirror.com/npm/video.js@8.23.7/dist/video.min.js`、`https://cdn.jsdmirror.com/npm/cropperjs@1.6.2/dist/cropper.min.js`。
- 两包的 CSS 已随 `components.css` 打包，补载 script 时**无需另引样式**。
- 机制：components UMD 装载期从 window 读这两个全局，缺失时 interop 把它包成空占位对象、不报错——缺载不报错不代表不需要，用到对应组件时功能会整体缺失。

```html
<script src="https://cdn.jsdmirror.com/npm/vue@3.5.34/dist/vue.global.prod.js"></script>
<script src="https://cdn.jsdmirror.com/npm/@vueuse/core@14.3.0/dist/index.iife.min.js"></script>
<script src="https://cdn.jsdmirror.com/npm/@vueuse/shared@14.3.0/dist/index.iife.min.js"></script>
<script src="https://cdn.jsdmirror.com/npm/dayjs@1.11.20/dayjs.min.js"></script>
<script src="https://cdn.jsdmirror.com/npm/dayjs@1.11.20/plugin/customParseFormat.js"></script>
<script>
  window['dayjs/plugin/customParseFormat'] = { js: window.dayjs_plugin_customParseFormat };
  window.process = window.process || { env: { NODE_ENV: 'production' } };
</script>
<script src="https://cdn.jsdmirror.com/npm/@opensig/opendesign@1.2.7-sp2/dist/opendesign.min.js"></script>
<script src="https://cdn.jsdmirror.com/npm/pinia@3.0.4/dist/pinia.iife.prod.js"></script>
<script src="https://cdn.jsdmirror.com/npm/@opendesign-plus/composables@0.0.1-rc.10/dist/umd/index.umd.js"></script>
<script src="https://cdn.jsdmirror.com/npm/element-plus@2.13.1/dist/index.full.min.js"></script>
<script src="https://cdn.jsdmirror.com/npm/@opendesign-plus/components@0.0.1-rc.116/dist/components.umd.min.js"></script>
<!-- 条件加载（用到才补，只用站点级组件时省略）
<script src="https://cdn.jsdmirror.com/npm/video.js@8.23.7/dist/video.min.js"></script>
<script src="https://cdn.jsdmirror.com/npm/cropperjs@1.6.2/dist/cropper.min.js"></script>
-->
```

## 应用装配

```html
<script>
  var C = OpenDesignPlusComponents;
  Vue.createApp({
    components: { OHeader: C.OHeader, OFooter: C.OFooter },
    data: function () { return { /* logo / navData / footerOption，见 header.usage.md 与 footer.usage.md 的数据结构 */ }; }
  }).mount('#app');
</script>
```

- 全局 API 用 `Vue.createApp`；组件从 `OpenDesignPlusComponents` 按名取。
- 需要主题切换 / 登录态 / 语言切换时再加装对应依赖并在 `createApp` 后 `app.use(...)`：`createTheme` 前先载 js-cookie UMD（全局 `Cookies`）；`useLocale` 前先载 vue-i18n UMD（全局 `VueI18n`）并 `app.use(VueI18n.createI18n({ legacy: false, ... }))`。
- 版本基线（vue 3.5.34 / vueuse 14.3.0 / pinia 3.0.4 / dayjs 1.11.20 / video.js 8.23.7 / cropperjs 1.6.2）取自 OpenDesignPlus 仓库 pnpm-lock 的实际解析版本，跨主版本混用有运行时风险；其中 cropperjs 锁 1.x——2.x 是 ESM-only，无 UMD 全局可引。

## 已核对项与已知边界

- 上述 12 步链在真实浏览器逐项加载验证过：OHeader / OFooter 渲染真实组件 DOM、console 零 error、`--o-` token 在组件与页面上解析出真值。
- UMD 单文件不可摇树（约 1.9MB / gzip 约 665KB），单文件页面可接受；**不要**把 UMD 产物当 npm 依赖打进 bundler（体积与 chunk 碎片化代价大，见安装节），工程消费走 ESM。
- `<o-footer />` 自闭合写法在 in-DOM 模板里会吞后续节点，模板内一律写显式闭合标签。
