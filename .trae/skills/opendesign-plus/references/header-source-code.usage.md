> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](header-source-code.visual.md) · [样式定制](header-source-code.style.md)

# OHeaderSourceCode 导航栏源码仓入口 — 代码使用

导航栏的源码仓入口，双模式：**直链模式**（传 `href`）渲染「标题 + 可选图标」一行，点击直接新开窗口；**下拉模式**（传 `options`）渲染「标题 + 下拉箭头」，hover 展开仓列表（Gitee / GitHub 等）。两种模式的点击都是组件内直接 `window.open`，**不回传事件**。

### 导入方式

```vue
<script setup lang="ts">
import { OHeaderSourceCode } from '@opendesign-plus/components';
</script>
```

---

### Props 表

| 参数名 | 类型 | 可选值 | 默认值 | 说明 |
|--------|------|--------|--------|------|
| title | `string` | — | — | 标题文字（如「代码仓」） |
| href | `string` | — | — | 直链模式的目标地址（设置后忽略 `options`） |
| target | `string` | — | — | 直链跳转方式 |
| icon | `string` | — | — | 直链模式的行内图标 |
| options | `CodeItemT[]` | — | — | 下拉模式的仓列表：`{ label: string; href: string; icon?: string; target?: string }`（label / href 必填） |
| justify | `string` | — | `'center'` | 下拉条目内容对齐（写入条目 `--dropdown-item-justify`） |
| itemRadius | `number` | — | `4` | 下拉条目圆角（px） |

`href` 与 `options` 二选一：`href` 优先。

---

### Events 表

无（点击行为组件内完成 `window.open(url, target ?? '_blank')`，宿主无需接事件）。

---

### Slots 表

无。

---

### 暴露方法

无。

---

### 典型使用场景与调用模板

**场景 1：下拉模式（多仓）**

```vue
<script setup lang="ts">
const codeOptions = [
  { label: 'Gitee 仓库', href: 'https://gitee.com/openeuler/community', target: '_blank' },
  { label: 'GitHub 镜像', href: 'https://github.com/openeuler/community', target: '_blank' },
];
</script>

<template>
  <OHeaderSourceCode title="代码仓" :options="codeOptions" />
</template>
```

**场景 2：直链模式（单仓）**

```vue
<OHeaderSourceCode title="源码" href="https://gitee.com/openeuler/community" />
```

**场景 3：OHeaderMobile 抽屉内**——移动端不走本组件，代码仓入口由 `OHeaderMobile` 的 `codeData`（NavT 字段）在抽屉内直接渲染。

### 常见 prop 组合速查表

| 组合 | 效果 |
|------|------|
| `href`（无 options） | 一行直链 + 图标（可选） |
| `options` | 标题 + 箭头，hover 展开列表 |
| `options` + 条目 `icon` | 条目尾随图标（如仓 logo） |
| `itemRadius: 0` | 下拉条目直角 |

---

### 版本变更记录

| 版本 | 变更类型 | 变更内容 |
|------|---------|---------|
| 0.0.1-rc.115 | 新增 | API 首次成文：提取自 @opendesign-plus/components v0.0.1-rc.115（源码 dev 分支 @ b068970），更早版本的引入情况未考证 |
