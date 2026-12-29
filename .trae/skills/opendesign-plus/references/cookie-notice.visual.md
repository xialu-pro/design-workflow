> ← [组件索引](../SKILL.md#组件索引) · [代码使用](cookie-notice.usage.md) · [样式定制](cookie-notice.style.md)

# OCookieNotice Cookie 合规提示 — 视觉识别

贴在页面最底沿（传送容器内）的 Cookie 合规提示条。中文形态：左侧一枚蓝色信息圆图标 + 一行说明文字（内嵌「查看详情」链接），右端关闭叉。英文形态：标题行 + 说明 + 右侧三个胶囊描边按钮（Accept all / Reject all / Manage）。「Manage」打开居中对话框：两块条目——必要 Cookie（标注 Always on，无控件）与分析 Cookie（右侧开关），底部「保存设置 / 全部接受」按钮；手机上对话框变半屏底部弹出。

📱 **响应式行为摘要**：桌面居中对话框（宽屏 large / 中屏 medium），≤840px 手机半屏底部弹出；提示条自适应容器宽。

🧩 **布局结构摘要**

```yaml
提示条: 通栏浮层（页面底沿），左图标+文案（含链接）+ 右操作区
  - 中文: [信息图标][说明+详情链接][关闭叉]
  - 英文: [标题/说明+详情链接][Accept all | Reject all | Manage]
对话框: ODialog
  ├─ #header: 管理标题
  ├─ 条目 1: 必要 Cookie —— 标题 + Always on 标注（常开不可改）
  ├─ 条目 2: 分析 Cookie —— 标题 + OSwitch 开关
  └─ 底部: 保存设置 / 全部接受（手机为文字按钮两枚）
```

### 设计稿识别指南

**视觉特征指纹**

1. 页面最底沿的通栏浅底提示条、含 Cookie / 隐私字样与「查看详情」链接 → OCookieNotice
2. 英文画板上「Accept all / Reject all / Manage」三胶囊按钮组合 → 英文形态
3. 弹层内「必要 Cookie（Always on）+ 分析 Cookie（开关）」两段式 → 同意明细对话框
4. 手机画板上对话框从底部滑出、圆角只在顶部 → 半屏形态

**设计 Token → Prop 值映射表**

| 设计稿视觉特征 | 对应 Prop / 配置 | 说明 |
|---|---|---|
| 中文 / 英文文案形态 | OPlusConfigProvider `locale` | 词条内置，无需设计提供文案变量 |
| 详情链接 | `detailUrl` | 提示条与对话框共用 |
| 胶囊按钮主题色描边 | 内建（color primary） | 跟社区主题 token |
| 对话框圆角 4px | 内建（`--dlg-radius: 4px`） | 可覆盖 |

**易混淆组件区分表**

| 组件 A | 组件 B | 区分标准 |
|--------|--------|---------|
| OCookieNotice 提示条 | OFooter | 提示条是浮层（不占文档流位置由传送决定）、有 Cookie 主题文案；页脚是常驻收尾块 |
| OCookieNotice 对话框 | ODialog（独立） | 同意明细对话框内容结构固定（两块条目），不可自由编排；自由弹窗用 ODialog |

**快照对照**：`snapshots/cookie-notice-laptop.png`（中文条）、`cookie-notice-phone.png`（手机条）、`cookie-notice-en-laptop.png`（英文按钮条）、`cookie-notice-dialog-laptop.png`（明细对话框）。
