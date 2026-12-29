> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](header-search.visual.md) · [代码使用](header-search.usage.md)

# OHeaderSearch 导航栏搜索框 — 样式定制

### 可覆盖的 CSS 变量

组件内部样式主要直接取全局 token（`--o-color-fill2` 底、圆角等），未单独定义组件级 CSS 变量；面板分区样式走通用组件 token。需要定制时优先覆盖作用域类上的全局 token 引用：

```css
/* 自定义收起框宽（默认 160px 为固定样式，覆盖需全局规则） */
.header-toolbar .o-header-search { width: 200px; }
```

### 组件布局结构图

```yaml
.o-header-search                       # 160×32（≤840px 时 24×24 图标）
├─ .o-header-search-pos                # 绝对定位于工具区（展开时向 left/right 加宽，z-index 100）
│  ├─ .o-header-search-row             # 输入行
│  │  ├─ 返回键（仅移动搜索态）
│  │  ├─ SearchImageInput              # 输入框（可含图搜按钮 / 缩略图预览）
│  │  └─ 搜索按钮文案（仅移动搜索态）
│  └─ .o-header-search-drawer          # 下拉面板（Transition 过渡）
│     └─ SearchPanel                   # 历史 / 热搜 / 直达 / 联想分区（slot 可逐区替换）
└─ .o-header-search-mobile-icon        # 放大镜图标（simple / 移动形态的入口）
```

### 响应式行为表（6 列，★ 为关键阈值）

| 维度 | ≤600px | **601–840px** ★ | 841–1200px | 1201–1680px | >1680px |
|------|--------|-----------------|------------|-------------|---------|
| 形态 | 移动端 | 移动端 | 桌面输入框 | 桌面输入框 | 桌面输入框 |
| 容器尺寸 | 24×24 图标 | 24×24 图标 | 160×32 | 160×32 | 160×32 |
| 入口 | 点图标进搜索态 | 点图标进搜索态 | 输入框直接聚焦 | 同前 | 同前 |
| simple 模式 | 同移动 | 同移动 | 图标点开 | 图标点开 | 图标点开 |

> 形态切换由内部 `useScreen().lePadV`（≤840px）判定，`mobile` prop 可强制。`simple` prop 与 OHeader 溢出收缩联动（在 OHeader 工具区内时自动转图标形态）。

### 触控 vs 指针差异

面板内的联想条目 hover 高亮在触控下退化为点击；移动端形态本身就无 hover 依赖。

### 快照对照

`snapshots/header-search-laptop.png`、`header-search-expanded-laptop.png`、`header-search-phone.png`。
