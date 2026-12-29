> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](header-language-switcher.visual.md) · [代码使用](header-language-switcher.usage.md)

# OHeaderLanguageSwitcher 导航栏语言切换 — 样式定制

### 可覆盖的 CSS 变量

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dropdown-item-radius` | prop `itemRadius`（4px） | 下拉条目圆角 |
| `--o-icon_size_control-m` | token | 地球图标尺寸 |

图标色态：默认 `--o-color-info2`，hover `--o-color-primary2` + `--o-color-control2-light` 浅底圆角；内联当前项主题色。

### 组件布局结构图

```yaml
common: .header-lang > .info-wrap > OIcon(IconLocale + .locale-tag 当前简写)
        └─ #dropdown: ODropdownItem[]（全称，is-active 高亮）
mobile: .mobile-change-language
        └─ [span 简写] × N，ODivider(direction="v") 分隔
单语言: .hide-lang（display: none）
```

### 响应式行为表（6 列，★ 为关键阈值）

| 维度 | ≤600px | **601–840px** ★ | 841–1200px | 1201–1680px | >1680px |
|------|--------|-----------------|------------|-------------|---------|
| 形态（type=auto） | 内联 | 内联 | 下拉 | 下拉 | 下拉 |
| 触发 | 直接点简写 | 直接点简写 | hover 图标 | hover 图标 | hover 图标 |
| 当前项标记 | 主题色 | 主题色 | 下拉内高亮 + 角标 | 同前 | 同前 |

### 触控 vs 指针差异

内联形态（≤840px）点击即切换，无 hover 依赖；下拉形态的 hover 展开仅指针设备有效，触控落在该区间时已自动切换为内联。

### 快照对照

`snapshots/header-language-switcher-laptop.png`、`header-language-switcher-phone.png`。
