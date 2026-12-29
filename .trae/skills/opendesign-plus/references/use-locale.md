> ← [函数索引](../SKILL.md#组合式函数索引) · [README](../../../README.md)

# useLocale — 语言切换（vue-i18n 封装）

语言切换的组合式函数：封装 vue-i18n 的 `useI18n`，切换 locale 时同步 `<html lang>` 与 `localStorage.locale`，并强制刷新当前组件让文案即时生效。**前置：应用必须先 `app.use(createI18n({ legacy: false, ... }))`**，词条本体在宿主的 i18n 配置里。

| 返回项 | 类型 | 说明 |
|--------|------|------|
| t / $t | `Composer['t']` | 翻译函数（同物两个名字） |
| locale | `WritableComputedRef<string>` | 当前语言（可写） |
| isZh / isEn | `ComputedRef<boolean>` | 中 / 英判定 |
| changeLocale | `(lang?: 'zh' \| 'en') => Promise<void>` | 切换；不传参在中英间翻转 |

```typescript
import { useLocale } from '@opendesign-plus/composables';

const { t, locale, isZh, changeLocale } = useLocale();
await changeLocale('en'); // DOM lang 与 localStorage 同步、当前组件刷新
```

## 消费关系

- `OHeaderLanguageSwitcher` 的 `auto: true` 即调用本函数（见 `header-language-switcher.usage.md`）。
- 站点级组件的**内置词条**（OCookieNotice 等）不走 vue-i18n，由 `OPlusConfigProvider` 的 `locale` 驱动——两套语言源各自独立，双语站点两处都要接。

## 常见坑

- **未安装 i18n 实例**：`useI18n()` 抛错。legacy 模式（`legacy: true`）未验证，按 vue-i18n 组合式 API 要求配 `legacy: false`。
- **单文件页面**：composables UMD 外部化 vue-i18n（全局名 `VueI18n`），用到本函数前需加载 vue-i18n UMD 并 `app.use(VueI18n.createI18n(...))`，见 [standalone-rendering.md](standalone-rendering.md)。

## 版本变更记录

| 版本 | 变更类型 | 变更内容 |
|------|---------|---------|
| v0.0.1-rc.10 | 新增 | API 首次成文：提取自 @opendesign-plus/composables v0.0.1-rc.10 |
