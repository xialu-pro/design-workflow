> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](header-language-switcher.visual.md) · [样式定制](header-language-switcher.style.md)

# OHeaderLanguageSwitcher 导航栏语言切换 — 代码使用

导航栏的多语言切换。桌面端（>840px）：地球图标 + 当前语言简写角标，hover 展开语言全称下拉；移动端（≤840px）：各语言简写内联平铺（竖分隔线隔开），点选即切换。切换动作可托管（`auto: true` 时自动调 composables 的 `changeLocale` 切 vue-i18n——**只在中 / 英之间翻转，不认点选项**）或由宿主自行处理（`auto: false` + `change` 事件）。

**前置依赖**：组件内部使用 `useLocale()`（composables），后者操作 **vue-i18n 实例**——应用必须先 `app.use(createI18n({ legacy: false, locale, messages }))`，否则组件运行报错。词条本体在宿主的 i18n 配置里，本组件只管切换。

### 导入方式

```vue
<script setup lang="ts">
import { OHeaderLanguageSwitcher } from '@opendesign-plus/components';
</script>
```

---

### Props 表

| 参数名 | 类型 | 可选值 | 默认值 | 说明 |
|--------|------|--------|--------|------|
| options | `LanguageOptionT[]` | — | 简体中文 + English 两项 | 语言列表：`{ id: string; label: string; simple?: string }`（id / label 必填，simple 是图标角标与移动端内联文字） |
| type | `'auto' \| 'common' \| 'mobile'` | `'auto'` / `'common'` / `'mobile'` | `'auto'` | 形态：`common` 恒下拉、`mobile` 恒内联、`auto` 按断点（>840px 下拉 / ≤840px 内联） |
| auto | `boolean` | `true` / `false` | `true` | 点选后自动执行 `changeLocale()`（切 vue-i18n locale、写 `<html lang>` 与 localStorage）。**注意：内部调的是无参版 `changeLocale()`——只在中 / 英之间翻转，不认点选项**；`auto` 只在 zh / en 两语言下可用，含其他语言时须配 `:auto="false"` 由宿主在 `change` 事件里自行切换 |
| disabled | `boolean` | `true` / `false` | `false` | 禁用切换 |
| itemRadius | `number` | — | `4` | 下拉条目圆角（px） |

> `options` 只有 1 项时组件整体隐藏（单语言无需切换）。

---

### Events 表

| 事件名 | 参数 | 触发时机 |
|--------|------|---------|
| change | `newlang: LanguageOptionT` | 点选语言（`auto: true` 时已同步切完 locale；`auto: false` 时宿主在事件里自行切换） |

---

### Slots 表

无。

---

### 暴露方法

无。

---

### 典型使用场景与调用模板

**场景 1：中英双语（默认托管切换）**

```vue
<script setup lang="ts">
import { createI18n } from 'vue-i18n';
// 应用入口（main.ts）
// app.use(createI18n({ legacy: false, locale: 'zh', messages: { zh: {...}, en: {...} } }));
</script>

<template>
  <OHeaderLanguageSwitcher />
</template>
```

默认 options 即简体中文 / English；点选后 vue-i18n locale 切换、`<html lang>` 与 `localStorage.locale` 同步。

**场景 2：自定义语言集（含阿拉伯语）**

`auto` 切换只认中 / 英两语言（见 Props 表），含第三种语言时必须关掉 `auto` 由宿主自管：

```vue
<script setup lang="ts">
const langOptions = [
  { id: 'zh', label: '简体中文', simple: '中' },
  { id: 'en', label: 'English', simple: 'EN' },
  { id: 'ar', label: 'العربية', simple: 'AR' },
];
const onLangChange = (lang) => {
  switchLocale(lang.id); // 宿主自行切 vue-i18n locale
  document.documentElement.dir = lang.id === 'ar' ? 'rtl' : 'ltr'; // RTL 之类宿主自理
};
</script>

<template>
  <OHeaderLanguageSwitcher :auto="false" :options="langOptions" @change="onLangChange" />
</template>
```

**场景 3：宿主自管切换（不走 vue-i18n 自动切换）**

```vue
<OHeaderLanguageSwitcher :auto="false" @change="(l) => (siteLang = l.id)" />
```

### 常见 prop 组合速查表

| 组合 | 效果 |
|------|------|
| 默认（auto + 双语） | 零配置可用（前提 i18n 已装） |
| `options` 单项 | 组件隐藏 |
| `type: 'mobile'` | 恒内联简写形态 |
| `disabled` | 图标 / 内联文字灰显不可点 |

---

### 版本变更记录

| 版本 | 变更类型 | 变更内容 |
|------|---------|---------|
| 0.0.1-rc.115 | 新增 | API 首次成文：提取自 @opendesign-plus/components v0.0.1-rc.115（源码 dev 分支 @ b068970），更早版本的引入情况未考证；本组件依赖 @opendesign-plus/composables ≥0.0.1-rc.10 |
