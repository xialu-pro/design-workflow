> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](cookie-notice.visual.md) · [样式定制](cookie-notice.style.md)

# OCookieNotice Cookie 合规提示 — 代码使用

页面底部的 Cookie 合规提示条 + 同意明细对话框。挂载时读站点 cookie 判断是否已同意（按语言分键记忆，默认 180 天），未同意自动弹出提示条；用户「全部接受 / 仅必要」或关闭提示条后写 cookie 收起。英文形态提示条带三个按钮（全部接受 / 仅必要 / 管理），「管理」打开明细对话框（必要 Cookie 常开 + 分析 Cookie 开关）。中文形态为简化提示条（说明 + 详情链接 + 关闭）。

**传送定位**：组件用 `ClientOnly + Teleport` 渲染到 `wrapper`（CSS 选择器或元素，缺省 `#app`）——SSR 安全，宿主需保证传送目标存在。

### 导入方式

```vue
<script setup lang="ts">
import { OCookieNotice } from '@opendesign-plus/components';
</script>
```

---

### Props 表

| 参数名 | 类型 | 可选值 | 默认值 | 说明 |
|--------|------|--------|--------|------|
| community | `string` | — | —（必填） | 社区名（英文形态标题插值用，如 openEuler） |
| detailUrl | `string` | — | —（必填） | Cookie 政策详情页链接 |
| cookieDomain | `string` | — | —（必填） | 写同意 cookie 的域（如 `.example.com`；缺省退化用 `location.hostname`） |
| v-model（visible） | `boolean` | `true` / `false` | `false` | 提示条显隐（受控；挂载时组件会按 cookie 状态自行置起） |
| wrapper | `string \| HTMLElement` | CSS 选择器 / DOM 元素 | `'#app'` | 传送目标 |
| v-model:analysisAllowed | `boolean` | `true` / `false` | `false` | 分析 Cookie 开关值（与 cookie 状态双向同步） |

---

### Events 表

| 事件名 | 参数 | 触发时机 |
|--------|------|---------|
| update:visible | `value: boolean` | 提示条显隐变化（中文形态点关闭时同步写「不再弹出但视为同意」cookie；英文形态的同意记忆随接受/拒绝动作落盘） |

---

### Slots 表

无（提示条与对话框文案走内置词条，按 OPlusConfigProvider 的 locale 取中 / 英）。

---

### 暴露方法

| 方法 | 签名 | 说明 |
|------|------|------|
| check | `() => void` | 复核同意状态与显隐：两者**一致**时翻转显隐（已同意仍显示 → 收起；未同意而隐藏 → 弹出），不一致时不动作（语言切换等场景手动刷新用） |

---

### 内部行为须知

- **记忆键按语言分**：中文 `agreed-cookiepolicy-zh`、英文 `agreed-cookiepolicy-en`；同意值语义——`1` 全部同意、`2` 仅必要、`3` 中文「关闭但视为同意」。切换语言（locale 变化）会自动按对应键重新判定显隐。
- **关闭 ≠ 拒绝**（中文形态）：点关闭按钮写的是「不再弹出但视为同意」；英文形态的「仅必要」才是显式拒绝（写 `2`）。
- **同意状态回读**：外部（如分析平台）需要知道用户是否同意分析 Cookie 时，读 `analysisAllowed` 的 v-model 同步值，或经 `v-model:analysisAllowed` 绑定宿主状态。
- 对话框在 ≤840px 手机上为半屏弹出（`phone-half-full`）。

---

### 典型使用场景与调用模板

**场景 1：整站接入（与 OFooter 的 Cookie 设置入口联动）**

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { OCookieNotice, OPlusConfigProvider } from '@opendesign-plus/components';
import { initOpenDesignAnalytics } from '@opendesign-plus/plugins/analytics'; // 可选，接分析平台时

const cookieVisible = ref(false);

const app = createApp(App);
app.use(
  initOpenDesignAnalytics,
  {
    appKey: 'my-site',
    isCookieAgreed: () => cookieStatus.value, // 同意后才上报
  }
);
</script>

<template>
  <OPlusConfigProvider :locale="locale">
    <OCookieNotice v-model:visible="cookieVisible" v-model:analysis-allowed="analyticsOk"
      community="openEuler" detail-url="https://example.com/cookie-policy" cookie-domain=".example.com" />
  </OPlusConfigProvider>
</template>
```

**场景 2：页脚「Cookie 设置」重新打开提示条**

```vue
<!-- footerOption 条目带 action: 'open-cookie-setting'（见 footer.usage.md 场景 2） -->
<OCookieNotice ref="cookieRef" ... />
```

```typescript
const cookieRef = ref();
const onFooterAction = (action: string) => {
  if (action === 'open-cookie-setting') cookieRef.value.check(); // 未同意而隐藏时弹回可见；已同意用户点击不动作
};
```

### 常见 prop 组合速查表

| 组合 | 效果 |
|------|------|
| 默认 + OPlusConfigProvider locale | 中文简化条 / 英文按钮条自动切换 |
| `wrapper` 指定容器 | 提示条渲染进指定元素（默认 `#app`） |
| `v-model:analysis-allowed` | 分析开关状态回读宿主 |
| ref + `check()` | 语言切换 / 页脚入口重开 |

---

### 版本变更记录

| 版本 | 变更类型 | 变更内容 |
|------|---------|---------|
| 0.0.1-rc.115 | 新增 | API 首次成文：提取自 @opendesign-plus/components v0.0.1-rc.115（源码 dev 分支 @ b068970），更早版本的引入情况未考证 |
