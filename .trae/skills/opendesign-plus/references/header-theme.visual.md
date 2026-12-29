> ← [组件索引](../SKILL.md#组件索引) · [代码使用](header-theme.usage.md) · [样式定制](header-theme.style.md)

# OHeaderTheme 导航栏主题切换 — 视觉识别

导航栏工具区里的深浅模式切换控件。桌面端是 24×24 的太阳 / 月亮图标按钮（浅色模式显月亮，点击切深色；深色模式显太阳），hover 时图标带主题色浅底圆角。移动端是带日月图标的滑块开关。

📱 **响应式行为摘要**：>840px 图标按钮，≤840px 自动换为开关（`auto` 模式）。

🧩 **布局结构摘要**

```yaml
# common（桌面）
容器: 24×24 圆角方块，居中一枚太阳/月亮线性图标
状态: hover 主题色 + 浅底；active 加深；disabled 灰
# mobile
OSwitch 开关: 手柄白圆，两态轨道内分别嵌日/月图标
```

### 设计稿识别指南

**视觉特征指纹**

1. 顶栏工具区内单独一枚日月图标、点击整页明暗翻转 → OHeaderTheme
2. 同一位置的滑块开关（带日月小图标）→ 移动端形态
3. 浅色画板显月亮、深色画板显太阳（指向「点击后进入的状态」相反）——按当前模式反向显示

**设计 Token → Prop 值映射表**

| 设计稿视觉特征 | 对应 Prop / 配置 | 说明 |
|---|---|---|
| 图标尺寸 24px | 默认（`--o-icon_size-m`） | 断点降 16px |
| 开关形态 | `type: 'mobile'` 或视口 ≤840px 自动 | 紫手柄开关 |
| 禁用灰 | `disabled: true` | 图标变 `--o-color-info4` |

**易混淆组件区分表**

| 组件 A | 组件 B | 区分标准 |
|--------|--------|---------|
| OHeaderTheme | OSwitch（独立开关） | OHeaderTheme 是主题专用控件，桌面态是图标按钮；独立 OSwitch 无日月图标联动 |
| OHeaderTheme | OHeaderLanguageSwitcher | 主题是单枚日月图标；语言是地球图标 + 当前语言简写角标 |

**快照对照**：`snapshots/header-theme-laptop.png`（图标形态）、`header-theme-phone.png`（开关形态）。
