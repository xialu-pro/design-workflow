> ← [组件索引](../SKILL.md#组件索引) · [代码使用](config-provider.usage.md) · [样式定制](config-provider.style.md)

# OPlusConfigProvider 站点级组件全局配置 — 视觉识别

本组件无视觉渲染。它是配置注入容器，模板只有一个 `<slot>`，不产生任何 DOM。设计稿中不可见；当设计稿出现中英文两套组件文案或标注空态图时，提示需要配置本组件。

🧩 **布局结构**：无视觉渲染，纯逻辑注入（provide）。外层渲染一个通用组件 OConfigProvider（同样无视觉）。

### 设计稿识别指南

**视觉特征指纹**

1. 设计稿不可见；中英文双语界面对照 → 配置 `locale`
2. 组件空态插画与默认不同 → 配置 `emptyImg`
3. 代码块深浅跟随页面模式 → 与 `theme` 相关

**易混淆组件区分表**

| 组件 A | 组件 B | 区分标准 |
|--------|--------|---------|
| OPlusConfigProvider | OConfigProvider（通用组件） | 前者管站点级组件注入并顺带包了后者；直接用后者管不了站点级组件词条 |
| OPlusConfigProvider（theme） | createTheme | 前者只做组件内部标记；DOM 明暗属性与 cookie 由 createTheme 维护 |
