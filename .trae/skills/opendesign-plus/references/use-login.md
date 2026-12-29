> ← [函数索引](../SKILL.md#组合式函数索引) · [README](../../../README.md)

# 登录态一组函数 — useLoginStore / useLoginWatcher / doLogin / doLogout / tryLogin 等

登录态的完整链路：一个 pinia store（`useLoginStore`）持有登录状态枚举，一组工具函数读写登录凭证 cookie（`_U_T_`）、跳登录页 / 退出登录、自动尝试登录（`tryLogin`），以及一个路由监听器（`useLoginWatcher`）把它们串起来。**前置：应用必须先 `app.use(createPinia())`**。

## LOGIN_STATUS（状态枚举）

| 值 | 常量 | 含义 |
|----|------|------|
| -1 | `FAILED` | 登录失败（凭证无效或用户信息获取失败） |
| 0 | `NOT` | 未登录 |
| 1 | `DOING` | 登录中 |
| 2 | `DONE` | 登录成功 |

## useLoginStore（pinia store）

| 成员 | 类型 | 说明 |
|------|------|------|
| loginStatus | state | 当前 `LOGIN_STATUS` |
| setLoginStatus(status) | action | 设置状态 |
| isLoginFailed / isLoginNot / isLoggingIn / isLogined | getters | 四态布尔 |

## 凭证与跳转函数

| 函数 | 签名 | 说明 |
|------|------|------|
| setLoginKeys | `(key: string) => void` | 改凭证 cookie 键名（默认 `_U_T_`，字段名配置、非凭证本体） |
| getUserAuth | `() => { csrfCookie: string \| undefined }` | 读当前凭证 |
| clearUserAuth | `() => void` | 清凭证 |
| doLogin | `(loginUrl: string) => void` | 整页跳登录页 |
| doLogout | `(logoutUrl: string) => void` | 整页跳退出地址，300ms 后把状态置回未登录（等重定向完成） |
| setStatus | `(status: LOGIN_STATUS) => void` | 直写 store 状态 |
| tryLogin | `async (getUserInfo, noPrivacy = false) => Promise<any>` | 有有效凭证且 `noPrivacy` 为 false 才尝试登录：置 DOING → 调 `getUserInfo`（宿主接口，返回 `{ data }` 形态）→ 成功置 DONE 返回 data；**无有效凭证或 `noPrivacy` 为 true 时直接返回 undefined——状态不变、不清凭证**；仅当 `getUserInfo` 返回无 `data` 或抛错才置 FAILED 并 `clearUserAuth()`，返回 undefined |

## useLoginWatcher（路由级自动登录）

```typescript
import { useRoute } from 'vue-router';

const route = useRoute(); // 第四参必传：内部 watch(() => route.path)，不传直接抛错
useLoginWatcher(guardList, getUserInfo, userInfo, route, noPrivacy = false);
```

| 参数 | 说明 |
|------|------|
| guardList | 需要登录的路由路径数组（按 `path.includes` 匹配） |
| getUserInfo | 宿主获取用户信息的异步函数（`() => Promise<{ data?: any }>`） |
| userInfo | 宿主持有的用户信息 `Ref`（结果写入处） |
| route | 路由对象（须含响应式 `path`，vue-router / uniapp 路由均可）；**必传**，内部监听 `route.path`，不传直接抛错 |
| noPrivacy | 透传给 `tryLogin`；传 true 时 `tryLogin` 无条件短路（直接返回 undefined，不发起登录） |

行为：监听立即生效（`immediate: true`）。目标路由在 guardList 中→ 等 `tryLogin` 完成再进入（受保护页不闪未登录态）；其他路由 → 照常进入、后台静默 `tryLogin`。

## 典型装配（与 OHeaderUser 联动）

```typescript
// main.ts
import { createPinia } from 'pinia';
app.use(createPinia());
```

```vue
<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { OHeaderUser } from '@opendesign-plus/components';
import { useLoginWatcher, getUserAuth, doLogin, doLogout } from '@opendesign-plus/composables';

const route = useRoute();
const userInfo = ref<any>();
const token = computed(() => getUserAuth().csrfCookie); // 凭证在场即已登录

useLoginWatcher(['/account', '/settings'], queryPersonalInfo, userInfo, route);

const options = [
  { id: 'msg', label: '消息中心', url: 'https://account.example.com/msg', target: '_blank', total: 0, logout: false },
  { id: 'logout', label: '退出登录', url: '', target: '_self', total: 0, logout: true },
];
</script>

<template>
  <OHeaderUser :token="token" :user-info="userInfo" :options="options"
    @login="doLogin('https://account.example.com/login')" @logout="doLogout('/')" />
</template>
```

## 常见坑

- **没装 pinia**：`useLoginStore` 在模块顶层被调用（tryLogin / setStatus 内），store 未安装直接抛错——`createPinia` 必须在任何登录函数之前 use。单文件页面必须先加载 pinia 全局（见 [standalone-rendering.md](standalone-rendering.md)，composables UMD 装载期就定义 store，pinia 缺席会抛 TypeError 且其余导出缺失）。
- **`getUserInfo` 返回形态**：约定 `Promise<{ data?: any }>`（axios 拦截器后的响应形态），返回别的形状会被判为登录失败。
- **doLogout 的 300ms**：状态延迟置回是为等页面重定向完成，别在退出后立即读 store 判定。
- **useLoginWatcher 漏传 route**：第四参路由对象必传，内部 `watch(() => route.path)` 在建立监听时就取 `route.path`，不传直接抛 TypeError。

## 版本变更记录

| 版本 | 变更类型 | 变更内容 |
|------|---------|---------|
| v0.0.1-rc.10 | 新增 | API 首次成文：提取自 @opendesign-plus/composables v0.0.1-rc.10 |
