> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](footer.visual.md) · [样式定制](footer.style.md)

# OFooter 站点页脚 — 代码使用

OFooter 是整站页脚，两种模式：**列表模式**（深色底、社区简介 + 多列链接 + 二维码 + 版权备案行）与**简单模式**（`simple: true`，透明底、沉浸式页面用，只剩左右自定义槽位 + 版权行）。

### 导入方式

```vue
<script setup lang="ts">
import { OFooter } from '@opendesign-plus/components';
import type { FooterT, QuickNavT, FriendshipLinkT, FooterOptionT } from '@opendesign-plus/components';
</script>
```

---

### 数据类型

**FooterT（Props 定义）**

| 字段 | 类型 | 可选值 | 默认值 | 说明 |
|------|------|--------|--------|------|
| simple | `boolean` | `true` / `false` | `false` | 简单模式（沉浸式页脚） |
| info | `InfoT` | — | — | 社区简介区（标题 / logo / 链接） |
| quickNav | `QuickNavT[]` | — | — | 快速导航列（每列一组链接） |
| friendshipLink | `FriendshipLinkT` | — | — | 友情链接列 |
| footerLogo | `FooterLogoT` | — | — | 底部 logo 区（logo / logoMb / email） |
| footerOption | `FooterOptionT` | — | — | 版权与备案行（两种模式都消费） |
| qrcode | `QrcodeT[]` | — | — | 二维码区（img + label） |
| footerBgImg | `string` | — | — | 页脚背景图地址（传透明占位图可避免 `url(undefined)` 死链） |

**InfoT**：`title` / `logo` / `href` 必填，`target` 可选。
**QuickNavT / FriendshipLinkT**：`title` + `children: ChildrenT[]`。
**ChildrenT（页脚链接条目）**：`title` 必填；`href` 可选——**设置了 `action` 字段的条目渲染为按钮并触发 `action` 事件，不再按链接跳转**；`target` 可选。
**FooterLogoT**：`logo`（桌面图）/ `logoMb`（移动图）/ `email`（联系邮箱），均必填。
**FooterOptionT（版权行）**：`children: ChildrenT[]`（使用条款 / 隐私政策等）、`licenseText`（许可证名）、`licenseInfo`（许可证说明）、`copyright`（版权文案）、`beianInfo1`（ICP 备案文案）、`beianLink`（ICP 备案链接）、`beianInfo2`（公安备案文案）、`policeIcon`（公安备案图标，必填）、`beianLink2`（公安备案链接，缺省渲染纯文本）。

---

### Events 表

| 事件名 | 参数 | 触发时机 |
|--------|------|---------|
| action | `action: string` | 点击带 `action` 字段的条目（页脚不做跳转，动作由宿主执行——如打开 Cookie 设置弹窗） |

普通链接条目（有 `href`）为原生 `<a>` 跳转，不触发事件。

---

### Slots 表

| 插槽名 | Slot Props | 触发条件 | 替换范围 | 回退内容 |
|--------|-----------|---------|---------|---------|
| info | — | 列表模式且传入 | 社区简介区 | `info` prop 渲染 |
| quickNav | — | 列表模式且传入 | 快速导航区 | `quickNav` prop 渲染 |
| friendshipLink | — | 列表模式且传入 | 友情链接区 | `friendshipLink` prop 渲染 |
| footer | — | 列表模式且传入 | 底部 logo + 二维码 + 版权整块 | 对应 props 渲染 |
| left | — | 简单模式 | 版权行左侧 | 无 |
| right | — | 简单模式 | 版权行右侧 | 无 |

---

### 暴露方法

无。

---

### 典型使用场景与调用模板

**场景 1：列表模式完整页脚（openEuler 门户同款）**

```vue
<script setup lang="ts">
import { OFooter } from '@opendesign-plus/components';
import type { FooterT } from '@opendesign-plus/components';

const footer: FooterT = {
  info: { title: 'openEuler 是开源、免费的 Linux 发行版', logo: '/img/footer-logo.svg', href: '/' },
  quickNav: [
    { title: '资源', children: [ { title: '文档中心', href: '/docs' }, { title: '学习路线', href: '/learn' } ] },
    { title: '支持', children: [ { title: '论坛', href: '/forum' } ] },
  ],
  friendshipLink: { title: '友情链接', children: [ { title: '开放原子开源基金会', href: 'https://example.org' } ] },
  footerLogo: { logo: '/img/foundation.svg', logoMb: '/img/foundation-mb.svg', email: 'contact@example.com' },
  qrcode: [ { img: '/img/qr-wechat.png', label: '微信公众号' } ],
  footerOption: {
    children: [ { title: '使用条款', href: '/terms' }, { title: '隐私政策', href: '/privacy' } ],
    licenseText: 'Apache-2.0',
    licenseInfo: '使用 Apache-2.0 授权',
    copyright: '版权所有 © openEuler',
    beianInfo1: '某省 ICP 备 00000000 号',
    beianLink: 'https://beian.example.com',
    beianInfo2: '某公网安备 00000000000 号',
    beianLink2: 'https://beian.example.com/police',
    policeIcon: '/img/police.png',
  },
  footerBgImg: '/img/footer-bg.svg',
};
</script>

<template>
  <OFooter v-bind="footer" />
</template>
```

**场景 2：隐私入口走动作而非跳转（联动 Cookie 提示）**

```typescript
// ChildrenT 带 action 字段：渲染为按钮，点击回传
const footerOption = {
  children: [ { title: 'Cookie 设置', action: 'open-cookie-setting' } ],
  /* 版权字段同上 */
};
```

```vue
<OFooter :footer-option="footerOption" @action="onFooterAction" />
```

```typescript
const onFooterAction = (action: string) => {
  if (action === 'open-cookie-setting') cookieVisible.value = true;
};
```

**场景 3：沉浸式页面简单页脚**

```vue
<OFooter :simple="true" :footer-option="footerOption" :footer-bg-img="footerBgImg">
  <template #left> © 2026 我的站点 </template>
  <template #right><a href="/about">关于我们</a></template>
</OFooter>
```

适用于：深色沉浸式楼层（发布会页、专题页）收尾；透明底、只保留一行。

### 常见 prop 组合速查表

| 组合 | 效果 |
|------|------|
| `simple: true` + `#left/#right` | 沉浸式一行页脚 |
| `info` + `quickNav` + `qrcode` | 标准三段列表页脚 |
| 条目带 `action` + 监听 `action` 事件 | 链接变按钮，宿主动作路由 |
| `footerBgImg` 传透明 SVG | 避免缺省背景图拼出 `url(undefined)` 死链 |
| `beianLink2` 缺省 | 公安备案渲染纯文本（无链接） |

---

### 版本变更记录

| 版本 | 变更类型 | 变更内容 |
|------|---------|---------|
| 0.0.1-rc.115 | 新增 | API 首次成文：提取自 @opendesign-plus/components v0.0.1-rc.115（源码 dev 分支 @ b068970），更早版本的引入情况未考证 |
