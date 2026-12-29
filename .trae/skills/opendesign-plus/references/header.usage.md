> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](header.visual.md) · [样式定制](header.style.md)

# OHeader / OHeaderMobile 站点导航 — 代码使用

OHeader 是桌面端整站导航：固定顶栏（logo + 一级导航 + 工具区），一级导航 hover 展开全宽下拉面板。OHeaderMobile 是移动端形态：顶栏只剩 logo 与菜单按钮，点击展开全屏导航抽屉；另有一个供二级页面用的「简单头部」（返回键 + 标题）。两者共享同一套数据类型，按视口条件渲染切换（`useScreen().lePadV`，≤840px 用移动端）。

### 导入方式

```vue
<script setup lang="ts">
import { OHeader, OHeaderMobile } from '@opendesign-plus/components';
import type { NavT, NavItemT, ChildrenItemT, ShortcutItemT, CodeT, LangT, LangItemT } from '@opendesign-plus/components';
</script>
```

---

### 数据类型（Props 的载荷结构）

**NavT（两组件共同的 Props 定义）**

| 字段 | 类型 | 可选值 | 默认值 | 说明 |
|------|------|--------|--------|------|
| logo | `string` | — | —（必填） | 站点 logo 图片地址，点击触发 `go-home` |
| navData | `NavItemT[]` | — | —（必填） | 一级导航数据 |
| activeIndex | `string \| number` | — | —（必填） | 当前激活项（匹配 `NavItemT.id` 或列表下标） |
| community | `string` | 社区名如 `openEuler` / `openUBMC` / `mindspore` | — | 社区名，影响下拉面板的主题装饰（如背景色块） |
| bgLeft / bgRight | `string` | — | — | 下拉面板左右侧背景插图地址 |
| codeData | `CodeT` | — | — | 导航右侧代码仓入口数据（OHeaderMobile 直接渲染为抽屉入口） |
| langData | `LangT` | — | — | 导航右侧语言数据（OHeaderMobile 渲染为抽屉内语言切换；桌面 OHeader 不消费，工具区用 OHeaderLanguageSwitcher） |
| isSimpleHeader | `boolean` | `true` / `false` | 未传即关（无显式默认值） | 仅 OHeaderMobile：启用二级页简单头部（返回键 + 标题） |
| headerTitle | `string` | — | — | 仅 OHeaderMobile：简单头部的标题 |
| isFlatten | `boolean` | `true` / `false` | `false` | 仅 OHeader：默认 `false`。`true` 时导航改平铺渲染（不渲染 hover 下拉面板） |

**NavItemT（一级导航项）**

| 字段 | 类型 | 可选值 | 默认值 | 说明 |
|------|------|--------|--------|------|
| label | `string` | — | —（必填） | 导航项标题 |
| id | `string` | — | —（必填） | 标识，`activeIndex` 按它匹配 |
| href | `string` | — | — | 一级导航自身链接（点击回传事件，由宿主跳转） |
| target | `string` | — | — | 跳转方式 |
| withPicture | `boolean` | `true` / `false` | —（必填） | 面板快捷链接是否显示缩略图 |
| children | `ChildrenItemT[]` | — | —（必填） | 下拉面板左侧子导航（空数组则该项不展开面板） |
| shortcut | `ShortcutItemT[]` | — | —（必填） | 下拉面板右侧快捷链接 |
| tag | `string` | — | — | 标签角标 |
| tagExpire | `string` | — | — | 标签过期日期 `YYYY-MM-DD`，过了该日期次日不再展示 |
| disabled | `boolean` | `true` / `false` | — | 是否禁用 |

**ChildrenItemT（面板子导航，可嵌套一层）**

| 字段 | 类型 | 可选值 | 默认值 | 说明 |
|------|------|--------|--------|------|
| label | `string` | — | —（必填） | 标题 |
| children | `ChildrenItemT[]` | — | — | 再下一层的链接列表（面板第一层是分组标题，第二层起才是可点链接） |
| description | `string` | — | — | 描述文字 |
| href | `string` | — | — | 链接（**面板内子项是原生 `<a>` 直接跳转，不走事件**） |
| target | `string` | — | — | 跳转方式 |
| tag | `'HOT' \| 'NEW'` | `'HOT'` / `'NEW'` | — | 角标 |
| tagExpire | `string` | — | — | 角标过期日期 `YYYY-MM-DD` |
| icon | `any` | — | — | 图标 |
| line | `number` | — | — | 描述文字几行显示（超出截断） |
| disabled | `boolean` | `true` / `false` | — | 是否禁用 |

**ShortcutItemT（面板右侧快捷链接，均为原生 `<a>`）**

| 字段 | 类型 | 可选值 | 默认值 | 说明 |
|------|------|--------|--------|------|
| label | `string` | — | —（必填） | 标题 |
| description | `string` | — | — | 描述 |
| picture / pictureDark | `string` | — | — | 缩略图（浅色 / 深色模式各一） |
| href | `string` | — | — | 链接 |
| remark | `string` | — | — | 时间类辅助文字（如「5 分钟上手」） |
| tag | `'HOT' \| 'NEW'` | `'HOT'` / `'NEW'` | — | 角标 |
| tagExpire | `string` | — | — | 角标过期日期 `YYYY-MM-DD` |
| type / target / icon | `string` | — | — | 类型 / 跳转方式 / 图标 |

**CodeT / CodeItemT（代码仓入口）**、**LangT / LangItemT（语言数据）**

| 字段 | 类型 | 可选值 | 默认值 | 说明 |
|------|------|--------|--------|------|
| CodeT.label | `string` | — | —（必填） | 标题 |
| CodeT.children | `CodeItemT[]` | — | —（必填） | 仓列表（label / href 必填，icon / target 可选） |
| LangT.label | `string` | — | —（必填） | 标题 |
| LangT.children | `LangItemT[]` | — | —（必填） | 语言列表（id / label 全称 / simple 简写，均必填） |

---

### Props 表（OHeader）

见上表 NavT。默认值：`isFlatten: false`，其余可选项无默认值。

### Props 表（OHeaderMobile）

同 NavT；消费 `logo / navData / activeIndex / community / codeData / langData / isSimpleHeader / headerTitle`，`bgLeft / bgRight / isFlatten` 不消费。

---

### Events 表

**OHeader**

| 事件名 | 参数 | 触发时机 |
|--------|------|---------|
| go-home | — | 点击 logo |
| handle-click | `val: NavItemT` | 点击**一级导航项**（面板内的子项与快捷链接是原生 `<a>`，不触发本事件） |
| nav-layout | `val: boolean` | 导航列表出现/消除溢出滚动箭头时上报（`true` = 溢出）；OHeader 内部同时会自动收缩工具区的用户/搜索（配合 OHeaderUser / OHeaderSearch），应用层可额外监听做自定义收缩 |

**OHeaderMobile**

| 事件名 | 参数 | 触发时机 |
|--------|------|---------|
| go-home | — | 点击 logo |
| go-back | — | 简单头部点击返回键 |
| handle-click | `val: NavItemT` | 点击抽屉内导航项（点击后抽屉自动收起） |
| lang-click | `val: LangItemT` | 抽屉内语言切换（点击后抽屉自动收起；切换动作本身由宿主执行） |

---

### Slots 表

**OHeader**

| 插槽名 | Slot Props | 触发条件 | 替换范围 | 回退内容 |
|--------|-----------|---------|---------|---------|
| logo | — | 始终 | 替换 logo 区（点击行为仍在：外层点击仍触发 `go-home`） | `<img class="logo">`（取 `logo` prop） |
| nav | — | 始终 | 替换整块导航（平铺与非平铺两个分支各自有同名 slot） | HeaderNav（非平铺）/ HeaderFlatten（平铺） |
| toolbar | — | 传入才渲染 | 右侧工具区，放 OHeaderSearch / OHeaderTheme / OHeaderUser / OHeaderLanguageSwitcher / OHeaderSourceCode | 无 |

> 槽位内容（如登录 / 注册链接）的样式由消费方页面负责，组件不约束槽内元素样式。

**OHeaderMobile**

| 插槽名 | Slot Props | 触发条件 | 替换范围 | 回退内容 |
|--------|-----------|---------|---------|---------|
| logo | — | 始终 | 替换 logo 区（外层点击仍触发 `go-home`） | `<img class="logo">` |
| toolbar | — | 非简单头部时 | 顶栏右侧区 | 无 |
| rightConfig | — | 简单头部（`isSimpleHeader`）时 | 简单头部右侧区 | 无 |
| tool | — | 抽屉展开时 | 抽屉内工具区（登录入口等） | 无 |

---

### 暴露方法

无（两组件均未 `defineExpose`）。

---

### 内部行为须知

- **下拉面板开合**：hover 一级项展开全宽面板；离开时按「三角形安全区」判定延迟 100ms 关闭（鼠标向面板移动不会误关），防误关算法内建，无需宿主处理。
- **工具区自动收缩**：导航溢出时 OHeader 依次把工具区的用户名（OHeaderUser 转简单形态）和搜索（OHeaderSearch 收成图标）收缩让位，空间恢复再展开——这是 OHeader 与其工具区组件之间的内建联动，独立使用工具区组件时无此行为。
- **导航埋点**：内部记录首次 hover 时间与点击步数（`v-analytics` 指令消费），需要接分析平台时对接 `@opendesign-plus/plugins/analytics`（不在本 skill 范围）。
- **SSR**：OHeaderMobile 的展开态是客户端交互；服务端渲染初始为收起态。

---

### 典型使用场景与调用模板

**场景 1：桌面 / 移动双形态装配（openEuler 门户同款）**

```vue
<script setup lang="ts">
import { OHeader, OHeaderMobile } from '@opendesign-plus/components';
import { useScreen } from '@opendesign-plus/composables';

const { lePadV } = useScreen();
const navData: NavItemT[] = [
  { label: '首页', id: 'home', href: '/', withPicture: false, children: [], shortcut: [] },
  {
    label: '社区',
    id: 'community',
    href: '/community',
    withPicture: true,
    children: [
      { label: '参与', children: [ { label: '社区动态', href: '/community/news', tag: 'NEW', tagExpire: '2026-12-31' }, { label: '贡献指南', href: '/community/contributing' } ] },
    ],
    shortcut: [ { label: '快速入门', href: '/docs/quickstart', remark: '5 分钟上手' } ],
  },
];
</script>

<template>
  <OHeader v-if="!lePadV" :logo="logo" :nav-data="navData" :active-index="'community'" @go-home="goHome" @handle-click="onNavClick">
    <template #toolbar><!-- 搜索 / 主题 / 用户 / 语言，见各自 usage.md --></template>
  </OHeader>
  <OHeaderMobile v-else :logo="logo" :nav-data="navData" :active-index="'community'" @handle-click="onNavClick" />
</template>
```

适用于：整站骨架。一级项点击统一走 `handle-click` 由宿主路由：

```typescript
const onNavClick = (item: NavItemT) => {
  if (item.href) router.push(item.href);
};
```

**场景 2：带插图与快捷链接的展开面板**

```typescript
const navData: NavItemT[] = [
  {
    label: '文档', id: 'docs', href: '/docs', withPicture: true,
    children: [
      { label: '入门', children: [ { label: '安装指南', href: '/docs/install' }, { label: '快速开始', href: '/docs/quickstart' } ] },
      { label: '参考', children: [ { label: 'API 参考', href: '/docs/api' } ] },
    ],
    shortcut: [ { label: '视频课程', href: '/learn', picture: '/img/learn.png', pictureDark: '/img/learn-dark.png', remark: '共 12 讲' } ],
  },
];
// 背景插图经 OHeader props 传入
```

**场景 3：移动端二级页面简单头部**

```vue
<OHeaderMobile :logo="logo" :nav-data="navData" :is-simple-header="true" header-title="贡献指南" @go-back="router.back()">
  <template #rightConfig><a href="/login">登录</a></template>
</OHeaderMobile>
```

**场景 4：平铺导航（无下拉面板的紧凑站点）**

```vue
<OHeader :logo="logo" :nav-data="flatNavData" :active-index="activeIndex" :is-flatten="true" @handle-click="onNavClick" />
```

适用于：导航层级浅、不需要 mega 面板的站点；平铺模式下带 `children` 的一级项也不展开面板。

### 常见 prop 组合速查表

| 组合 | 效果 |
|------|------|
| `isFlatten` + 一级项自带 href | 平铺导航，整条点击回传 |
| `navData[i].children` 非空 + `bgLeft/bgRight` | hover 面板带左右插图 |
| `withPicture: true` + `shortcut[].picture` | 面板快捷链接显示缩略图（深色模式用 `pictureDark`） |
| `tag` + `tagExpire` | 角标限时展示（过期次日消失） |
| OHeaderMobile + `isSimpleHeader` + `headerTitle` | 二级页返回式头部 |

---

### 版本变更记录

| 版本 | 变更类型 | 变更内容 |
|------|---------|---------|
| 0.0.1-rc.115 | 新增 | API 首次成文：提取自 @opendesign-plus/components v0.0.1-rc.115（源码 dev 分支 @ b068970），更早版本的引入情况未考证 |
