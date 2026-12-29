---
name: opendesign-plus
description: OpenDesignPlus 站点级组件使用指南。当项目 package.json（dependencies / devDependencies / peerDependencies 任一处）出现 @opendesign-plus/components 或 @opendesign-plus/composables 时，优先加载本 skill——这条判据可机械判定，检索依赖名即命中；当需要搭建承担整站框架的组件——站点导航（OHeader / OHeaderMobile）、页脚（OFooter）、Cookie 合规提示（OCookieNotice）、导航栏工具项（搜索 / 主题切换 / 用户 / 语言切换 / 源码仓入口）与全局配置提供者（OPlusConfigProvider），或使用配套组合式函数（主题、登录态、多语言、屏幕断点）时使用此 skill。也覆盖无构建环境的单文件 HTML 用 script 标签直接渲染这些组件的完整依赖清单。使用场景：(1) 搭建带真实站点导航与页脚的社区门户页面，(2) 查找 OHeader / OFooter 等组件的用法与属性说明，(3) 集成主题切换、登录态、多语言，(4) 在无构建器的单文件页面里渲染这些组件，(5) 在单文件与工程两种形态之间做选型前核对组件可用性
last_update: 2026-12-14
---

# OpenDesignPlus 站点级组件使用指南

> 本 Skill 对应 @opendesign-plus/components **v0.0.1-rc.116** 与 @opendesign-plus/composables **v0.0.1-rc.10**（2026-11 生成；API 提取自 rc.115 源码基线 dev @ b068970，实测 rc.116 发布物 API 与之一致，仅样式与构建产物更新）。最低依赖版本：components ≥0.0.1-rc.115（API 基线）、composables ≥0.0.1-rc.10；单文件页面 CDN 直引 UMD 需 ≥0.0.1-rc.116。

OpenDesignPlus 提供**站点级组件**：承担整站框架的部分——站点导航、页脚、Cookie 合规提示。它们与**通用组件**（`@opensig/opendesign` 的 OButton、OTable 等，见 [`../opendesign-components/SKILL.md`](../opendesign-components/SKILL.md)）分工不同：通用组件搭页面内容，站点级组件搭整站骨架。真实门户站点（openEuler、openUBMC、MindSpore 等）的导航与页脚即由这套组件渲染。

组件来自 `@opendesign-plus/components`，配套组合式函数（主题、登录态、多语言、断点）来自 `@opendesign-plus/composables`，两者配套使用。

---

## 安装

### 1. 安装依赖包

```bash
pnpm add @opendesign-plus/components@0.0.1-rc.116 @opendesign-plus/composables@0.0.1-rc.10
# 或
npm install @opendesign-plus/components@0.0.1-rc.116 @opendesign-plus/composables@0.0.1-rc.10
```

> ⚠️ **必须写显式版本号**：两个包的 npm `latest` 标签都停在很早的版本（components 停在 rc.2、composables 停在 rc.5），不带版本号安装会拿到数年前的旧版。按需追新时直接改版本号再装。

两个包的运行依赖均以 peerDependencies 声明（components：vue、element-plus、`@opensig/opendesign`、`@vueuse/core`、dayjs、video.js、cropperjs 等；composables：pinia、js-cookie、vue-i18n、`@vueuse/core`、`@opensig/opendesign` 等），包管理器安装时会逐一提示补齐。其中 **element-plus 是整包 peer 依赖**：只有会议、活动报名、SIG 列表、用户中心等少数组件的代码用到它；**OHeader / OFooter 的代码不引用 element-plus（依赖闭包不含它）**——导航与页脚不需要 element-plus 的任何组件参与渲染，不要因为「这个包依赖 element-plus」就判断站点骨架不可用或必须全量引入 element-plus。

### 2. 引入样式

```typescript
// main.ts / 应用入口
import '@opendesign-plus/components/styles'; // 站点级组件样式（dist/components.css）
import '@opensig/opendesign/es/index.css';   // 通用组件样式（OHeader 工具区用到 OSwitch、ODropdown 等）
import '@opensig/opendesign-token/themes/e.light.token.css'; // 主题 token（社区主题见下）
```

主题 token 按社区选定（与通用组件同一套，社区与取值见 [`../opendesign-tokens/SKILL.md`](../opendesign-tokens/SKILL.md)）：openEuler 用 `e.light` / `e.dark`，Ascend 用 `a.*`，Kunpeng 用 `k.*`，MindSpore 用 `m.*`，openGauss 用 `g.*`，openUBMC 用 `u.*`。深浅切换机制见[主题与全局配置](#主题与全局配置)。

### 3. 注册插件（组合式函数的前置）

```typescript
import { createPinia } from 'pinia';
import { createI18n } from 'vue-i18n';
import { createTheme } from '@opendesign-plus/composables';

const app = createApp(App);
app.use(createPinia()); // 登录态 store（useLoginStore）依赖
app.use(
  createI18n({ legacy: false, locale: 'zh', messages: { zh: {}, en: {} } }) // useLocale 依赖
);
app.use(
  createTheme({
    cookieKey: 'my-site-theme',
    cookieDomain: '.example.com',
    attributeLightValue: 'e.light', // 与所选主题 token 的 data-o-theme 取值一致
    attributeDarkValue: 'e.dark',
  })
);
```

### 4. 服务端渲染（SSR）编译清单

SSR 构建器（VitePress / Nuxt）的「不外置、参与服务端编译」清单需要纳入 `@opendesign-plus/components`。openEuler 门户（VitePress）的实际清单：

```typescript
// openEuler 门户（VitePress）的实际清单（照录；portal-cms 是门户自研包，与本 skill 无关）
ssr: { noExternal: ['@opendesign-plus/components', 'element-plus', 'portal-cms'] }
```

Nuxt 侧对应写入 `build.transpile`，element-plus 同理需纳入（其 `@popperjs/core` 是 npm 别名依赖，Nitro 的外置追踪不映射别名，漏掉会报模块找不到）。

---

## 形态决策红线：选型前先核对构建可用性

在「单文件 HTML（无构建器）」与「工程（bundler）」两种形态之间做选型、或给决策人列形态选项时，**先把站点级组件在目标形态下的可用性查清并写进选项代价**，再拍板。核对要点：

| 核对项 | 事实（v0.0.1-rc.116 / rc.10 基线） |
|--------|--------------------------------------|
| components 浏览器 UMD | **rc.116 起官方 npm 发布产物含 UMD**（`dist/components.umd.min.js`，`unpkg` 字段同指，实测 rc.116 dist 清单），CDN 直引可用。发版策略注意：npm `latest` 标签不随发布移动（实测停在 0.0.1-rc.2，每版打独立标签 `0.0.1_rc.N`），直引必须钉具体版本号，取版本号最高或最晚发布的；低于 rc.116 的版本需本地构建 |
| composables 浏览器 UMD | npm 已发布（`dist/umd/index.umd.js`），CDN 可直接引 |
| 通用组件浏览器 UMD | `@opensig/opendesign` 已发布 UMD，CDN 可直接引 |
| element-plus | 有全量 UMD 可从 CDN 引；且 OHeader / OFooter 代码不引用它（见安装节），骨架链路并非必须 |
| 样式 | 三份 CSS 都要走 `<link>` 单独引（token / 通用组件 / components.css），组件样式不随 UMD 脚本注入 |

单文件形态的完整加载清单（含加载顺序、全局名对照与垫片）见 [references/standalone-rendering.md](references/standalone-rendering.md)。**不要凭「依赖拖不动」的直觉判断可用性**——依赖闭合在浏览器链路用全局变量满足，清单已逐项验证过。

---

## 主题与全局配置

两条配置线各管一件事，缺一不可：

1. **DOM 主题属性（`data-o-theme`）**：由 `createTheme` 插件维护。install 时读 cookie（无则跟随系统 `prefers-color-scheme`），把 `data-o-theme` 属性与明暗 class 写到 `<html>` 上，token CSS 的 `[data-o-theme="e.light"]` 等选择器据此生效。切换用 `useTheme().setTheme / toggleTheme`（OHeaderTheme 是受控控件：收 `theme` prop、发 `update:theme` 事件，把它接回 useTheme 由宿主完成，见 `header-theme.usage.md`）。完整 API 见 [references/use-theme.md](references/use-theme.md)。
2. **组件级全局注入**：`OPlusConfigProvider` 包在应用根部，向后代站点级组件注入 `locale`（中 / 英词条选择，`zh` / `en`）、`theme`、`emptyImg`（空态图）。见 [references/config-provider.usage.md](references/config-provider.usage.md)。

语言切换（OHeaderLanguageSwitcher 的 `auto` 行为）依赖 composables 的 `useLocale`，它操作的是 **vue-i18n 实例**并同步 `localStorage` 与 `<html lang>`——应用必须先 `app.use(createI18n(...))`，见 [references/use-locale.md](references/use-locale.md)。

---

## 组件索引

> 每个组件的参考文档按用途拆分为三个文件：
> - `{name}.visual.md` — 视觉识别（视觉特征指纹、Token→Prop 映射、易混淆组件区分）
> - `{name}.usage.md` — 代码使用（API 表、代码模板、prop 组合速查）
> - `{name}.style.md` — 样式定制（CSS 变量、布局结构、响应式行为表）
>
> 各断点截图快照在 [references/snapshots/](references/snapshots/)，文件名含断点（phone / phonePad / laptop / widescreen）。

| 组件 | 说明 | 文档 |
|------|------|------|
| OHeader | 桌面站点导航（含 hover 全宽下拉面板与平铺模式） | `references/header.{visual\|usage\|style}.md` |
| OHeaderMobile | 移动端站点导航（菜单抽屉与二级页简单头部） | `references/header.{visual\|usage\|style}.md`（与 OHeader 同文件族，共享数据类型） |
| OFooter | 站点页脚（列表式与沉浸式简单模式） | `references/footer.{visual\|usage\|style}.md` |
| OHeaderSearch | 导航栏搜索框（历史 / 热词 / 联想 / 图片搜索） | `references/header-search.{visual\|usage\|style}.md` |
| OHeaderTheme | 导航栏深浅主题切换（图标 / 开关双形态） | `references/header-theme.{visual\|usage\|style}.md` |
| OHeaderUser | 导航栏用户区（登录入口与已登录下拉） | `references/header-user.{visual\|usage\|style}.md` |
| OHeaderLanguageSwitcher | 导航栏语言切换 | `references/header-language-switcher.{visual\|usage\|style}.md` |
| OHeaderSourceCode | 导航栏源码仓入口（直链 / 下拉双模式） | `references/header-source-code.{visual\|usage\|style}.md` |
| OCookieNotice | Cookie 合规提示条与明细对话框 | `references/cookie-notice.{visual\|usage\|style}.md` |
| OPlusConfigProvider | 站点级组件全局配置注入（locale / theme / emptyImg） | `references/config-provider.{visual\|usage\|style}.md` |

## 组合式函数索引

| 函数 | 说明 | 文档 |
|------|------|------|
| createTheme / useTheme | 主题插件与主题状态（cookie 持久化 + `data-o-theme` 属性维护） | `references/use-theme.md` |
| LOGIN_STATUS / useLoginStore / useLoginWatcher / doLogin / doLogout / tryLogin / getUserAuth / clearUserAuth / setLoginKeys / setStatus | 登录态一组函数（store、路由守卫、登录跳转与凭证读写） | `references/use-login.md` |
| useLocale | 语言切换（vue-i18n 封装，写 `<html lang>` 与 localStorage） | `references/use-locale.md` |
| useScreen | 屏幕断点（600 / 840 / 1200 / 1680 四阈值） | `references/use-screen.md` |

## 全局编码原则（本 skill 范围）

- **导入来源**：站点级组件从 `@opendesign-plus/components` 顶层命名导入（`import { OHeader, OFooter } from '@opendesign-plus/components'`），组合式函数从 `@opendesign-plus/composables` 导入；通用组件（OSwitch、ODropdown 等）仍从 `@opensig/opendesign` 导入。不要混用来源。
- **响应式断点**：本包用 composables 的 `useScreen` 体系（阈值 600 / 840 / 1200 / 1680px，判定见 `references/use-screen.md`），与通用组件库的 `isPhonePad` 体系是**两套并存的断点体系**——写站点级组件的响应式逻辑用 `useScreen`（如 `lePadV` 判定移动形态），不要拿 `@opensig/opendesign` 的断点工具混搭。
- **样式覆盖**：与通用组件同规——直接覆盖组件公开 CSS 变量（各 `style.md` 列出），无需也不允许 `:deep` hack。
- **Slot 渲染**：未传入不渲染；外层 slot 被使用时内部子 slot 全部失效（另有说明除外）。
- **事件路由**：OHeader / OFooter 不做路由跳转——导航项、页脚链接的点击以事件（`handle-click` / `action`）回传给宿主，由宿主决定 `window.open` 还是走路由（真实门户即如此装配）。

## 单文件页面（无构建器）

无工程环境、需要浏览器直接打开即渲染**真实站点级组件**的单文件 HTML（原型页 / 演示页 / 设计评审），走 [references/standalone-rendering.md](references/standalone-rendering.md)：样式三件 `<link>` + 脚本 12 步加载顺序 + 全局名对照与垫片，均按真实浏览器链路逐项验证过。工程内代码不要走这条路，继续 npm ESM。

## 常用组合模式

导航五个工具组件放进 OHeader 工具区（openEuler 门户同款装配）：

```vue
<script setup lang="ts">
import { OHeader, OHeaderMobile, OHeaderSearch, OHeaderLanguageSwitcher, OHeaderTheme, OHeaderUser } from '@opendesign-plus/components';
import { useScreen, useTheme } from '@opendesign-plus/composables';

const { lePadV } = useScreen();
const { theme, setTheme } = useTheme(); // 主题状态接线：OHeaderTheme 只回传新值，落 DOM / cookie 靠这里
</script>

<template>
  <OHeader v-if="!lePadV" :logo="logo" :nav-data="navData" :active-index="activeIndex" @go-home="goHome" @handle-click="onNavClick">
    <template #toolbar>
      <OHeaderSearch v-model="keyword" :hot-items="hotItems" @search="onSearch" />
      <OHeaderLanguageSwitcher :options="langOptions" @change="onLangChange" />
      <OHeaderTheme :theme="theme" @update:theme="setTheme" />
      <OHeaderUser :token="token" :user-info="userInfo" :options="userOptions" @login="goLogin" @logout="goLogout" />
    </template>
  </OHeader>
  <OHeaderMobile v-else :logo="logo" :nav-data="navData" :active-index="activeIndex" @handle-click="onNavClick" />
</template>
```

桌面 / 移动双形态切换由 `lePadV`（视口 ≤840px）条件渲染，两个组件各自消费同一份 `navData`。完整数据结构见 `references/header.usage.md`。
