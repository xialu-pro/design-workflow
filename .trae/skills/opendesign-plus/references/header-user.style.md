> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](header-user.visual.md) · [代码使用](header-user.usage.md)

# OHeaderUser 导航栏用户区 — 样式定制

### 可覆盖的 CSS 变量

组件未定义专属 CSS 变量，样式直接取全局 token 与内联变量：

| 样式点 | 取值来源 | 覆盖方式 |
|--------|---------|---------|
| 头像尺寸 | prop `customSize`（默认 20px） | 传 prop |
| 未读角标尺寸 / 偏移 | 内建 6px 红点 | 覆盖 `.o-badge-content` 的 `--badge-dot-size` |
| 下拉条目圆角 | prop `itemRadius`（默认 4px，写入条目 `--dropdown-item-radius`） | 传 prop |
| 下拉条目文字色 | `--dropdown-item-color: var(--o-color-info2)` | 全局规则覆盖 |

```css
/* 顶栏用户头像统一放大 */
.header-toolbar .header-user { --o-icon_size_control-m: 24px; }
```

### 组件布局结构图

```yaml
.header-user                        # flex 行，垂直居中
├─ 未登录: OIcon > IconAvatar       # 24px（≤840px 16px）
└─ 已登录: .user-info（Transition 缩放入场）
   ├─ ODropdown（hover/click 双触发）
   │  ├─ .info-wrap
   │  │  ├─ OBadge(dot) > AppAvatar   # 头像 + 红点
   │  │  ├─ .user-account            # 用户名（simple 时隐藏）
   │  │  └─ OIcon > IconChevronDown  # 箭头（simple 时隐藏）
   │  └─ #dropdown: ODropdownItem[]  # 条目（可嵌 OBadge 数字角标）
```

### 响应式行为表（6 列，★ 为关键阈值）

| 维度 | ≤600px | **601–840px** ★ | 841–1200px | 1201–1680px | >1680px |
|------|--------|-----------------|------------|-------------|---------|
| 下拉触发 | 点击 | 点击 | hover | hover | hover |
| 下拉对齐 | 右下 | 右下 | 底部 | 底部 | 底部 |
| 登录图标尺寸 | 16px | 16px | 24px | 24px | 24px |
| simple 形态 | 同前 | 同前 | 只剩头像 | 只剩头像 | 只剩头像 |

> `simple` 可显式传，也会被 OHeader 溢出收缩联动自动置起（用户名先收、仍不够整块隐藏）。下拉触发的断点为内部 `useScreen().lePadV`（≤840px）。

### 触控 vs 指针差异

≤840px（触控为主区间）下拉由 hover 改为点击展开，避免触屏误触；头像 hover 色反馈仅指针设备可见。

### 快照对照

`snapshots/header-user-laptop.png`、`header-user-dropdown-laptop.png`。
