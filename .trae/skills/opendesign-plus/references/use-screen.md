> ← [函数索引](../SKILL.md#组合式函数索引) · [README](../../../README.md)

# useScreen — 屏幕断点

站点级组件的响应式判定源：监听窗口 resize，把视口宽度归入四档，再派生一组区间布尔。**这是门户 `screen.scss` 体系的运行时对应物，与通用组件库 `@opensig/opendesign` 的 `isPhonePad` 体系是两套并存的断点体系**——站点级组件的形态切换全部以本函数为准。

## 断点定义

| 档位 | 阈值（宽度） |
|------|--------------|
| phone | < 600px |
| pad_v | 600–840px |
| pad_h | 840–1200px |
| laptop | ≥ 1200px（1680 以上无独立档，用 `gtLaptop` 区分宽屏） |

## 返回值

| 返回项 | 区间 | 常用度 |
|--------|------|--------|
| `current` | 当前档位（`Size` 枚举） | 调试 / 逐档样式 |
| `size` | `{ width, height }` 响应式数值 | 自定义判定 |
| `getSize(width?)` | 归档函数 | 手动归档 |
| `isPhone` | [0, 600] | ★ 移动独占态 |
| `gtPhone` | [601, ∞) | 手机以上（isPhone 的补集，排除 ≤600px） |
| `lePadV` | [0, 840] | ★ **移动形态总开关**（OHeader↔OHeaderMobile、各工具组件形态切换的判定源） |
| `gtPadV` | [841, ∞) | 桌面形态 |
| `isPadV` / `isPadH` / `isPad` | [601,840] / [841,1200] / [601,1200] | 平板细分 |
| `lePad` / `gtPad` | [0,1200] / [1201,∞) | 平板及以下 / 桌面及以上 |
| `isLaptop` / `leLaptop` / `gtLaptop` | [1201,1680] / [0,1680] / [1681,∞) | 笔记本 / 含平板 / 宽屏 |
| `isPadToLaptop` / `isPadVToLaptop` | [601,1680] / [841,1680] | 组合区间 |

```typescript
import { useScreen } from '@opendesign-plus/composables';

const { lePadV, isPhone } = useScreen();
// lePadV.value === true → 渲染 OHeaderMobile
```

## 行为须知

- 首帧默认 `laptop` 档（初始 width 1680），`onMounted` 后经一次 resize + nextTick 校正到真实视口——**首帧依赖断口的逻辑在水合后以校正值为准**。
- SSR：`typeof window === 'undefined'` 时不监听，返回默认档；形态切换在客户端水合后发生（避免服务端 / 客户端不一致的闪烁，可在布局层做占位）。
- 命名法：`lt / le / eq / ne / ge / gt` 前缀即比较符（lt 小于、le 小于等于……）。

## 版本变更记录

| 版本 | 变更类型 | 变更内容 |
|------|---------|---------|
| v0.0.1-rc.10 | 新增 | API 首次成文：提取自 @opendesign-plus/composables v0.0.1-rc.10 |
