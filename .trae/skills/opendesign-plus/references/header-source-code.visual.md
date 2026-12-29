> ← [组件索引](../SKILL.md#组件索引) · [代码使用](header-source-code.usage.md) · [样式定制](header-source-code.style.md)

# OHeaderSourceCode 导航栏源码仓入口 — 视觉识别

导航栏的源码仓入口。下拉模式：文字标题 + 尾随下箭头，hover 时箭头旋转 180° 并展开白底下拉（仓列表，条目可尾随仓图标）。直链模式：文字标题 + 可选图标，点击即走。无 hover 依赖差异。

🧩 **布局结构摘要**

```yaml
直链: [标题文字] [图标?]      # 整行可点
下拉: [标题文字] [下箭头]
      hover → 浮层: 纵向条目 [仓名] [仓图标?]（条目高 32px、圆角 4px）
```

### 设计稿识别指南

**视觉特征指纹**

1. 顶栏工具区里**纯文字 + 下箭头**的入口（箭头 hover 会翻转）→ 下拉模式
2. 下拉条目是仓平台名（Gitee / GitHub 等），常配仓 logo 小图标
3. 直链形态常配一枚仓库 / 分支小图标

**设计 Token → Prop 值映射表**

| 设计稿视觉特征 | 对应 Prop / 配置 | 说明 |
|---|---|---|
| 标题文字 | `title` | 如「代码仓」 |
| 条目仓名 / 链接 | `options[].label / href` | 直链模式用 `href` |
| 条目尾图标 | `options[].icon` / `icon` | 仓 logo 地址 |
| 条目圆角 4px / 高 32px | `itemRadius`（默认 4） | 高度内建 |

**易混淆组件区分表**

| 组件 A | 组件 B | 区分标准 |
|--------|--------|---------|
| OHeaderSourceCode | OHeaderLanguageSwitcher | 源码仓是文字标题 + 箭头；语言是地球图标 + 简写角标 |
| 源码仓下拉 | ODropdown（独立） | 本组件标题行无图标触发器，条目为纯链接 |

**快照对照**：`snapshots/header-source-code-laptop.png`（下拉展开）。
