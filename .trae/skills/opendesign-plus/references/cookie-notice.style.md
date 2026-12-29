> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](cookie-notice.visual.md) · [代码使用](cookie-notice.usage.md)

# OCookieNotice Cookie 合规提示 — 样式定制

### 可覆盖的 CSS 变量

提示条布局变量（`.cookie-notice` 作用域，宿主容器上定义后生效）：

| 变量名 | 说明 |
|--------|------|
| `--o-r-grid-section-width` / `--grid-content-width` | 组件探测到二者之一时启用栅格对齐模式（提示条内容与站点栅格对齐）；缺省用自带边距 |

对话框透传 ODialog / OButton 变量：

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--dlg-radius` | 4px | 对话框圆角 |

```css
/* 提示条圆角与底色按站点定制 */
.cookie-notice { border-radius: var(--o-radius-m); }
```

### 组件布局结构图

```yaml
.cookie-notice                     # 传送目标内的浮层
├─ .cookie-notice-content
│  └─ .cookie-notice-wrap(-grid)   # 有栅格变量时双列网格，否则单列
│     ├─ .cookie-title             # 图标 + 文案（+详情链接）+ 关闭叉
│     └─ .cookie-en-content        # 英文形态：说明 + 按钮组（.cookie-notice-right）
└─ ODialog(.cookie-dlg)            # 同意明细对话框
   ├─ #header 标题
   ├─ .cookie-dlg-content
   │  ├─ .content-item × 2         # 必要（Always on）/ 分析（OSwitch）
   │  └─ .item-header / .item-detail
   └─ actions: 保存设置 / 全部接受
```

### 响应式行为表（6 列，★ 为关键阈值）

| 维度 | ≤600px | **601–840px** ★ | 841–1200px | 1201–1680px | >1680px |
|------|--------|-----------------|------------|-------------|---------|
| 对话框形态 | 半屏底部弹出 | 半屏底部弹出 | 居中 medium | 居中 medium | 居中 large |
| 对话框动作按钮 | 文字按钮两枚 | 文字按钮两枚 | 描边胶囊两枚 | 描边胶囊两枚 | 描边胶囊两枚 |
| 提示条布局 | 单列、按钮换行 | 单列 | 自适应容器 | 自适应容器 | 自适应容器 |

> 对话框尺寸档位由内部 `useScreen().leLaptop / lePadV / isPhone` 判定；提示条启用栅格模式与否取决于探测到的容器变量。

### 触控 vs 指针差异

无 hover 依赖；开关与按钮在触控 / 指针行为一致。

### 快照对照

`snapshots/cookie-notice-laptop.png`、`cookie-notice-phone.png`、`cookie-notice-en-laptop.png`、`cookie-notice-dialog-laptop.png`。
