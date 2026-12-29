> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](header-source-code.visual.md) · [代码使用](header-source-code.usage.md)

# OHeaderSourceCode 导航栏源码仓入口 — 样式定制

### 可覆盖的 CSS 变量

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dropdown-item-justify` | prop `justify`（`center`） | 下拉条目内容对齐 |
| `--dropdown-item-radius` | prop `itemRadius`（4px） | 下拉条目圆角 |
| `--dropdown-item-text-size` / `--dropdown-item-text-height` | 14px / 22px | 条目字号 / 行高 |
| `--dropdown-item-color` | `var(--o-color-info2)` | 条目文字色 |

标题字号随断点：`tip1`（默认）→ `laptop` 档 `text1` → `≤pad` 档 `text2`；箭头间距 `--o-gap-1`。

### 组件布局结构图

```yaml
.source-code                  # flex 行，垂直居中，占满工具区高
├─ .info-wrap                 # 标题行（直链模式整体可点）
│  ├─ .title
│  └─ OIcon（直链 icon 或下箭头）
└─ ODropdown（下拉模式，trigger=hover）
   └─ #dropdown: ODropdownItem[]（32px 高，hover 浅底，active 主题色）
```

### 响应式行为表（6 列，★ 为关键阈值）

| 维度 | ≤600px | **601–840px** ★ | 841–1200px | 1201–1680px | >1680px |
|------|--------|-----------------|------------|-------------|---------|
| 标题字号 | text2 档 | text2 档 | text2 档 | text1 档 | tip1 档 |
| 下拉触发 | hover* | hover* | hover | hover | hover |

> \* 桌面组件在 ≤840px 一般已被宿主切到 OHeaderMobile（代码仓入口走 `codeData`），本组件此区间实际不出现；表格列出的是纯 CSS 层面的字号降档。

### 触控 vs 指针差异

下拉为 hover 触发，仅指针设备有效；触控场景使用移动端抽屉内的 `codeData` 入口替代。

### 快照对照

`snapshots/header-source-code-laptop.png`。
