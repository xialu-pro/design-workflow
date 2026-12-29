> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](header-user.visual.md) · [样式定制](header-user.style.md)

# OHeaderUser 导航栏用户区 — 代码使用

导航栏的用户入口。未登录：一枚头像线性图标，点击触发 `login`（由宿主跳登录页）。已登录：头像（带未读消息红点角标）+ 用户名 + 下拉菜单（消息中心、账号设置、退出登录等），条目数据由宿主传入。登录态与用户信息**不由组件维护**——token / userInfo 是 props，组件只负责展示与回传动作。

### 导入方式

```vue
<script setup lang="ts">
import { OHeaderUser } from '@opendesign-plus/components';
// UserInfoT / OptionsItemT 是组件内部类型，未从包根导出——按下表结构在宿主自定义
</script>
```

---

### 数据类型

**UserInfoT**：`{ photo: string; username: string }`。
**OptionsItemT（下拉条目）**：`id` / `label` / `url` / `target` / `logout`（是否退出登录项）必填；`icon?`（图标）、`total?`（未读数角标）可选。**`logout: true` 的条目点击触发 `logout` 事件**；其余条目直接 `window.open(url, target)` 跳转。

---

### Props 表

| 参数名 | 类型 | 可选值 | 默认值 | 说明 |
|--------|------|--------|--------|------|
| token | `string` | — | — | 登录凭证在场即视为已登录（空 / 缺省显示登录图标） |
| userInfo | `UserInfoT` | — | — | 头像与用户名 |
| options | `OptionsItemT[]` | — | — | 已登录下拉条目 |
| noticeTotal | `number` | — | — | 头像上的未读消息总数（红点角标） |
| lang | `string` | — | — | `'en'` 时下拉加英文宽度适配类 |
| simple | `boolean` | `true` / `false` | `false` | 简单形态：只显示头像（收起用户名与箭头） |
| customSize | `number` | — | `20` | 头像尺寸（px） |
| itemRadius | `number` | — | `4` | 下拉条目圆角（px） |

---

### Events 表

| 事件名 | 参数 | 触发时机 |
|--------|------|---------|
| login | — | 未登录态点击头像图标 |
| logout | — | 点击 `logout: true` 的下拉条目 |

普通条目点击不触发事件（组件内直接 `window.open`）。

---

### Slots 表

无。

---

### 暴露方法

无。

---

### 内部行为须知

- 放在 OHeader `#toolbar` 内时参与导航溢出自动收缩：空间不足先转 `simple` 形态（头像保留、用户名收起），仍不足整块隐藏；空间恢复再展开。
- 下拉触发方式随断点切换：>840px hover 展开、≤840px 点击展开。
- 登录态装配建议走 composables 的登录态一组函数（`useLoginWatcher` + `getUserAuth` + `tryLogin`，见 `use-login.md`）：路由变化自动尝试登录、维护 `userInfo` 与 `token`。

---

### 典型使用场景与调用模板

**场景 1：接登录态全链路**

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { OHeaderUser } from '@opendesign-plus/components';
import { useLoginWatcher, getUserAuth, doLogin, doLogout } from '@opendesign-plus/composables';

const route = useRoute(); // useLoginWatcher 第四参必传（内部监听 route.path，不传抛错）
const userInfo = ref();
const token = ref(getUserAuth().csrfCookie);
const options = [
  { id: 'msg', label: '消息中心', url: 'https://account.example.com/msg', target: '_blank', total: 0, logout: false },
  { id: 'settings', label: '账号设置', url: 'https://account.example.com/settings', target: '_blank', total: 0, logout: false },
  { id: 'logout', label: '退出登录', url: '', target: '_self', total: 0, logout: true },
];

useLoginWatcher(['/account'], queryPersonalInfo, userInfo, route); // 路由守卫 + 自动登录
</script>

<template>
  <OHeaderUser :token="token" :user-info="userInfo" :notice-total="noticeTotal" :options="options"
    @login="doLogin('https://account.example.com/login')" @logout="doLogout('/')" />
</template>
```

**场景 2：纯展示（演示页 / 无登录后端）**

```vue
<OHeaderUser :token="'demo'" :user-info="{ photo: avatarUrl, username: 'demo-user' }" @login="goLogin" @logout="goLogout" />
```

### 常见 prop 组合速查表

| 组合 | 效果 |
|------|------|
| 无 `token` | 登录图标，点击 `login` |
| `token` + `userInfo` + `options` | 头像 + 用户名 + 下拉 |
| `noticeTotal > 0` | 头像红点角标（0 时不显示） |
| `options[].total > 0` | 对应下拉条目内嵌角标 |
| `simple: true` | 只剩头像（OHeader 溢出时自动进入） |

---

### 版本变更记录

| 版本 | 变更类型 | 变更内容 |
|------|---------|---------|
| 0.0.1-rc.115 | 新增 | API 首次成文：提取自 @opendesign-plus/components v0.0.1-rc.115（源码 dev 分支 @ b068970），更早版本的引入情况未考证 |
