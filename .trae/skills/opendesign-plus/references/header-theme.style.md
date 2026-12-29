> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](header-theme.visual.md) · [代码使用](header-theme.usage.md)

# OHeaderTheme 导航栏主题切换 — 样式定制

### 可覆盖的 CSS 变量

移动端开关形态透传 OSwitch 变量：

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--switch-handler-color` | `var(--o-color-white)` | 开关手柄色 |
| `--switch-color` | `var(--o-color-info4)` | 开关轨道色 |

图标尺寸走全局 token `--o-icon_size-m`（24px，断点降 `--o-icon_size-s`）。颜色态：hover `--o-color-primary2` + `--o-color-control2-light` 底、active `--o-color-primary3`、disabled `--o-color-info4`。

```css
/* 放大工具区主题图标 */
.header-toolbar .o-theme-switcher-common { --o-icon_size-m: 28px; }
```

### 组件布局结构图

```yaml
.o-theme-switcher
├─ .o-theme-switcher-common    # 图标形态（>840px 或 type=common）
│  └─ OIcon > IconSun|IconMoon
└─ .o-theme-switcher-mobile    # 开关形态（≤840px 或 type=mobile）
   └─ OSwitch（#inactive 月 / #active 日 / #off 日 / #on 月）
```

### 响应式行为表（6 列，★ 为关键阈值）

| 维度 | ≤600px | **601–840px** ★ | 841–1200px | 1201–1680px | >1680px |
|------|--------|-----------------|------------|-------------|---------|
| 形态（type=auto） | 开关 | 开关 | 图标按钮 | 图标按钮 | 图标按钮 |
| 图标尺寸 | — | — | 16px（841–1024 实测降档） | 24px | 24px |
| 交互 | 拨动开关 | 拨动开关 | 点击图标 | 点击图标 | 点击图标 |

### 触控 vs 指针差异

≤840px 即触控为主的区间，形态已换开关，无 hover 依赖；桌面图标按钮的 hover 反馈仅指针设备可见。

### 快照对照

`snapshots/header-theme-laptop.png`、`header-theme-phone.png`。
