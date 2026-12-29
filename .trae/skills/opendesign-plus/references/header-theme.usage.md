> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](header-theme.visual.md) · [样式定制](header-theme.style.md)

# OHeaderTheme 导航栏主题切换 — 代码使用

导航栏的深浅主题切换控件。桌面端（>840px）是一个太阳 / 月亮图标按钮，点击在明暗间切换；移动端（≤840px）是一个 OSwitch 开关。状态由宿主持有（`theme` prop + `update:theme` 事件），一般与 composables 的 `useTheme` 接起来落到 DOM 与 cookie。

### 导入方式

```vue
<script setup lang="ts">
import { OHeaderTheme } from '@opendesign-plus/components';
import { useTheme } from '@opendesign-plus/composables';
</script>
```

---

### Props 表

| 参数名 | 类型 | 可选值 | 默认值 | 说明 |
|--------|------|--------|--------|------|
| theme | `string` | — | `'light'` | 当前主题值（受控；宿主须绑定状态并监听 `update:theme`，不接回则点击不生效） |
| type | `'auto' \| 'common' \| 'mobile'` | `'auto'` / `'common'` / `'mobile'` | `'auto'` | 形态：`common` 恒图标按钮、`mobile` 恒开关、`auto` 按断点（>840px 图标 / ≤840px 开关） |
| lightValue / darkValue | `string` | — | `'light'` / `'dark'` | 明暗两态的取值（与 `createTheme` 配置一致时直接互通） |
| disabled | `boolean` | `true` / `false` | `false` | 禁用切换 |

---

### Events 表

| 事件名 | 参数 | 触发时机 |
|--------|------|---------|
| update:theme | `value: string` | 切换后的主题值（v-model:theme） |
| change | `val: string` | 与 `update:theme` 同时触发 |

---

### Slots 表

无。

---

### 暴露方法

无。

---

### 典型使用场景与调用模板

**场景 1：接 createTheme 全链路（推荐）**

```vue
<script setup lang="ts">
import { OHeaderTheme } from '@opendesign-plus/components';
import { useTheme } from '@opendesign-plus/composables';

const { theme, setTheme } = useTheme();
</script>

<template>
  <OHeaderTheme :theme="theme" @update:theme="setTheme" />
</template>
```

前提：应用入口已 `app.use(createTheme({ cookieKey, cookieDomain, attributeLightValue: 'e.light', attributeDarkValue: 'e.dark' }))`。切换即写 `<html>` 的 `data-o-theme` 属性并按配置落 cookie，刷新后由 createTheme 恢复。

**场景 2：自定义主题值体系**

```vue
<!-- createTheme 用了自定义 light/dark 值时，两边的值要对齐 -->
<OHeaderTheme :theme="cur" light-value="e.light" dark-value="e.dark" @update:theme="onToggle" />
```

### 常见 prop 组合速查表

| 组合 | 效果 |
|------|------|
| `type: 'auto'`（默认） | 桌面图标按钮、≤840px 自动换开关 |
| `type: 'common'` + `disabled` | 恒图标按钮且不可点（深色模式下锁定） |
| `lightValue` / `darkValue` 对齐 createTheme | 切换值直接可传给 `setTheme` |

---

### 版本变更记录

| 版本 | 变更类型 | 变更内容 |
|------|---------|---------|
| 0.0.1-rc.115 | 新增 | API 首次成文：提取自 @opendesign-plus/components v0.0.1-rc.115（源码 dev 分支 @ b068970），更早版本的引入情况未考证 |
