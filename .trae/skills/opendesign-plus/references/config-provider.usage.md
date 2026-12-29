> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](config-provider.visual.md) · [样式定制](config-provider.style.md)

# OPlusConfigProvider 站点级组件全局配置 — 代码使用

站点级组件的全局配置注入者：向所有**后代站点级组件**注入 `locale`（内部词条语言）、`theme`（浅 / 深标记，供代码高亮等子功能取当前模式）、`emptyImg`（空态图）。它本身不渲染任何可见内容，内部还会把通用组件的 `OConfigProvider` 一并包上（按 `locale` 给通用组件注入 zh-CN / en-US 词条）。

**与 createTheme 的分工**：`OPlusConfigProvider.theme` 只注入给组件内部消费（如代码高亮深浅）；页面真正的明暗切换（`<html>` 的 `data-o-theme` 属性与 cookie）由 composables 的 `createTheme` 插件维护——两件事各配各的，别指望传了这里的 `theme` 页面就会变暗。

### 导入方式

```vue
<script setup lang="ts">
import { OPlusConfigProvider } from '@opendesign-plus/components';
</script>
```

---

### Props 表

| 参数名 | 类型 | 可选值 | 默认值 | 说明 |
|--------|------|--------|--------|------|
| locale | `'zh' \| 'en' \| string` | 任意语言标记（组件内置词条只备 `zh` / `en`） | `'zh'` | 站点级组件内部词条语言；非 `'zh'` 均按英文词条渲染 |
| theme | `'light' \| 'dark'` | `'light'` / `'dark'` | `'light'` | 组件内部消费的明暗标记（代码高亮等） |
| emptyImg | `string` | — | — | 后代组件（OEmpty 等）的空态图地址 |

---

### Events 表

无。

---

### Slots 表

| 插槽名 | Slot Props | 触发条件 | 替换范围 | 回退内容 |
|--------|-----------|---------|---------|---------|
| default | — | 始终 | 需要接收配置的所有子内容 | 无 |

---

### 暴露方法

无。

---

### 典型使用场景与调用模板

**场景 1：应用根部包裹（整站词条与空态图）**

```vue
<template>
  <OPlusConfigProvider :locale="locale" :theme="curTheme" :empty-img="emptyImg">
    <AppHeader />
    <RouterView />
    <OFooter v-bind="footer" />
  </OPlusConfigProvider>
</template>
```

**场景 2：响应式 locale / theme（传 ref 自动解包）**

```vue
<script setup lang="ts">
const locale = computed(() => (route.path.startsWith('/en') ? 'en' : 'zh'));
const curTheme = computed(() => (isDark.value ? 'dark' : 'light'));
</script>

<template>
  <OPlusConfigProvider :locale="locale" :theme="curTheme">...</OPlusConfigProvider>
</template>
```

props 支持直接传 ref / computed（内部 `unref` 兼容），注入侧保持响应式。

**场景 3：英文站 Cookie 提示**——`OCookieNotice` 的英文按钮形态即由本组件的 `locale="en"` 驱动（见 `cookie-notice.usage.md`）。

---

### 版本变更记录

| 版本 | 变更类型 | 变更内容 |
|------|---------|---------|
| 0.0.1-rc.115 | 新增 | API 首次成文：提取自 @opendesign-plus/components v0.0.1-rc.115（源码 dev 分支 @ b068970），更早版本的引入情况未考证 |
