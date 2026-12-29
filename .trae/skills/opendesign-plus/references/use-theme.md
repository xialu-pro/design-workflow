> ← [函数索引](../SKILL.md#组合式函数索引) · [README](../../../README.md)

# createTheme / useTheme — 主题插件与主题状态

createTheme 是一个 **Vue 插件**：install 时把主题状态（theme / isLight / isDark / setTheme / toggleTheme）provide 给全应用，并**实际维护 DOM**——按当前模式把属性与 class 写到 `<html>` 上、按配置把模式写入 cookie。useTheme 在任意组件里取回这些状态与方法。主题 token CSS（`@opensig/opendesign-token` 的 `[data-o-theme="e.light"]` 等选择器）即靠这里的属性生效。

## createTheme(options)

`options`：

| 字段 | 类型 | 可选值 | 默认值 | 说明 |
|------|------|--------|--------|------|
| cookieKey | `string` | — | —（必填） | 模式持久化的 cookie 键名 |
| cookieDomain | `string` | — | —（必填） | cookie 域；两参数缺失时 `setTheme` 只改 DOM、控制台告警不落盘 |
| lightValue / darkValue | `string` | — | `'light'` / `'dark'` | 明暗两态的值体系 |
| attribute | `string` | — | `'data-o-theme'` | 写到 `<html>` 的属性名 |
| attributeLightValue / attributeDarkValue | `string` | — | 同 lightValue / darkValue | 属性两态取值——**用主题 token 时这里传主题取值**（如 `e.light` / `e.dark`） |
| classLightValue / classDarkValue | `string` | — | 同 lightValue / darkValue | 同时增删的 class 两态取值 |

行为：

- **install 时初始化**：读 `cookieKey` 的 cookie；无记录则跟随系统 `prefers-color-scheme`。确定模式后写 DOM（首次不落盘）。
- **setTheme(newTheme, storage = true)**：切换模式并写 DOM；`storage` 为 true 且 cookie 配置齐全时落盘（写入时不设过期时间，为会话级 cookie——浏览器重开后按初始化逻辑重定：有 cookie 用 cookie，否则跟随系统偏好）。SSR（无 window）下只改内存状态。
- **toggleTheme()**：在两态间翻转。

```typescript
import { createTheme } from '@opendesign-plus/composables';

app.use(
  createTheme({
    cookieKey: 'my-site-theme',
    cookieDomain: '.example.com',
    attributeLightValue: 'e.light', // 对应引入的 token 主题 e.light/e.dark
    attributeDarkValue: 'e.dark',
  })
);
```

## useTheme()

在组件里取状态（须在 createTheme 安装之后，否则控制台告警且注入为空）：

| 返回项 | 类型 | 说明 |
|--------|------|------|
| theme | `ComputedRef<ThemeValue>` | 当前主题值 |
| isLight / isDark | `ComputedRef<boolean>` | 两态判定 |
| setTheme | `(val, storage?) => void` | 设置模式（见上） |
| toggleTheme | `() => void` | 翻转 |

```vue
<script setup lang="ts">
import { useTheme } from '@opendesign-plus/composables';
const { theme, toggleTheme } = useTheme();
</script>
<template>
  <button @click="toggleTheme()">当前：{{ theme }}</button>
</template>
```

与组件的关系：`OHeaderTheme` 是受控控件（`theme` prop + `update:theme` / `change` 事件），自身不接 useTheme（源码只引 useScreen 做形态切换）——把切换落回 createTheme 的 DOM 属性与 cookie，由宿主在 `@update:theme` 里调 `setTheme` 完成（见 `header-theme.usage.md` 场景 1）；站点级组件内部另有一份 `useTheme`（组件包内部、读 OPlusConfigProvider 注入），与本文的 composables 版**不是同一个函数**——页面明暗永远以本文这套（createTheme）为准。

> ⚠️ 组件包 `@opendesign-plus/components` 也导出一个内部 `useTheme`（读 OPlusConfigProvider 注入、管代码高亮主题），与本函数同名不同物：**主题切换 / DOM 属性 / cookie 一律走 composables 这份**。

## 常见坑

- **cookie 两参缺失**：`setTheme` 静默不落盘（仅控制台中文告警），刷新后回退系统偏好——部署前确认 `cookieKey` 与 `cookieDomain` 都传了。
- **属性值与 token 不匹配**：默认属性值是 `light` / `dark`，而主题 token 选择器是 `e.light` 等社区取值——不配 `attributeLightValue / attributeDarkValue` 会导致切换后 token 不生效。
- **js-cookie 依赖**：本函数用 js-cookie 读写 cookie，工程安装经 peer 关系自动带入；单文件页面需先加载 js-cookie 并提供全局 `Cookies`（见 [standalone-rendering.md](standalone-rendering.md)）。

## 版本变更记录

| 版本 | 变更类型 | 变更内容 |
|------|---------|---------|
| v0.0.1-rc.10 | 新增 | API 首次成文：提取自 @opendesign-plus/composables v0.0.1-rc.10 |
