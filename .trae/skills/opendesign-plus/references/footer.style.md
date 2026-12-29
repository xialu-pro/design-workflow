> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](footer.visual.md) · [代码使用](footer.usage.md)

# OFooter 站点页脚 — 样式定制

### 可覆盖的 CSS 变量

变量定义在 `.app-footer` 作用域内：

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--o-footer-content-max-width` | 1488px（≤1680px 断点为 100%） | 内容区最大宽度（居中） |
| `--o-footer-content-padding` | 0（断点降档见下表；简单模式独立取值） | 内容区左右内边距 |

页脚底色**不走 token**：列表模式固定 `#121214`，需要社区化时全局覆盖 `.app-footer { background: ... }`；简单模式为 `transparent`。

```css
/* 换社区底色 */
.app-footer { background: #101014; }
```

### 组件布局结构图

```yaml
div.app-footer                        # 深色底（列表）或透明（简单）
└─ .app-footer-content                # max-width 居中 + padding
   ├─ FooterList（列表模式）
   │  ├─ 简介区（info / slot #info）
   │  ├─ 链接列区（quickNav / friendshipLink / slot）
   │  ├─ 二维码 + 底部 logo 区（slot #footer）
   │  └─ .footer-bottom 版权行（.license 等）
   └─ FooterSimple（简单模式）
      ├─ slot #left
      ├─ .footer-bottom 版权行（ODivider 分隔）
      └─ slot #right
```

### 响应式行为表（7 列，★ 为关键阈值）

| 维度 | ≤600px | **601–840px** ★ | 841–1200px | **1201–1440px** ★ | 1441–1680px | >1680px |
|------|--------|-----------------|------------|-------------------|------------|---------|
| 内容区最大宽 | 100% | 100% | 100% | 100% | 100% | 1488px |
| 内容区左右内边距 | 24px | 32px | 32px | 64px | 98px | 0 |
| 背景图 | 底部居中不重复（全断点一致） | 同左 | 同左 | 同左 | 同左 | 同左 |
| 简单模式内边距 | 24px | 24px 32px | 16px 32px 24px | 16px 32px 24px | 16px 32px 24px | 0（无覆盖，继承列表模式基础值） |

> 内边距按 `components.css` 产物逐断点规则核验（断点体系：`<=laptop` = ≤1680px、`<=laptop_s` = ≤1440px、`<=pad` = ≤1200px、`phone` = ≤600px）；1920 / 1440 / 1024 / 375px 浏览器实测（0 / 64 / 32 / 24px）与表逐列一致。移动端链接列折叠为更少列、二维码横排（列表模式内部样式）。

### 触控 vs 指针差异

页脚无 hover 依赖（链接为原生 `<a>`），触控与指针行为一致；`action` 按钮在触控下照常点击。

### 快照对照

`snapshots/footer-{phone|phonePad|laptop|widescreen}.png`、`footer-simple-laptop.png`。
