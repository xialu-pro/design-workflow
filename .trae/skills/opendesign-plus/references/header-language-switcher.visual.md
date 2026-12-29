> ← [组件索引](../SKILL.md#组件索引) · [代码使用](header-language-switcher.usage.md) · [样式定制](header-language-switcher.style.md)

# OHeaderLanguageSwitcher 导航栏语言切换 — 视觉识别

导航栏的语言切换控件。桌面端：地球图标叠当前语言简写角标（如「中」「EN」），hover 展开语言全称下拉（当前项主题色高亮）。移动端：各语言简写水平内联、竖线分隔（中 | EN），当前项高亮。单语言时整块消失。

📱 **响应式行为摘要**：>840px 下拉形态，≤840px 内联形态（`auto` 模式自动切换）。

🧩 **布局结构摘要**

```yaml
# common（桌面）
地球图标（16px 控件级）+ 右下角当前语言简写角标
hover → 白底下拉: 语言全称纵向列表，当前项高亮
# mobile（内联）
[简写] | [简写] | [简写]   # ODivider 竖线分隔，当前项主题色
```

### 设计稿识别指南

**视觉特征指纹**

1. 顶栏工具区内**地球图标 + 角标简写**（非国旗、非文字按钮）→ OHeaderLanguageSwitcher
2. 移动画板上「中 | EN」竖线分隔的简写对 → 内联形态
3. 下拉内当前语言主题色高亮、其余灰 → 激活态标记

**设计 Token → Prop 值映射表**

| 设计稿视觉特征 | 对应 Prop / 配置 | 说明 |
|---|---|---|
| 角标 / 内联简写 | `options[].simple` | 如 中 / EN / AR |
| 下拉全称列表 | `options[].label` | 简体中文 / English |
| 下拉条目圆角 4px | `itemRadius` | 直角改 0 |
| 灰显不可点 | `disabled` | 触控 / 指针均禁用 |

**易混淆组件区分表**

| 组件 A | 组件 B | 区分标准 |
|--------|--------|---------|
| OHeaderLanguageSwitcher | OHeaderSourceCode | 语言图标是地球 + 简写角标；源码仓是文字标题 + 下拉箭头 |
| 语言内联形态 | OTab 页签 | 内联简写带竖分隔线且无下划线指示条；页签有激活指示条 |
| 语言下拉 | ODropdown（独立） | 语言下拉首行是地球图标触发器 |

**快照对照**：`snapshots/header-language-switcher-laptop.png`（下拉展开）、`header-language-switcher-phone.png`（内联形态）。
