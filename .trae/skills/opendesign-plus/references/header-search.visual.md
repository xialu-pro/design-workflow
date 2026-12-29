> ← [组件索引](../SKILL.md#组件索引) · [代码使用](header-search.usage.md) · [样式定制](header-search.style.md)

# OHeaderSearch 导航栏搜索框 — 视觉识别

导航栏右侧的搜索入口。桌面端默认是一个 160×32 的圆角输入框；聚焦后向左（或右）展开加宽，下沿弹出下拉面板：搜索历史（可单删 / 清空）、热门搜索（带刷新图标）、输入中的关键词联想、一步直达四个区块。简洁模式（`simple`）与移动端只显示一个放大镜图标，点击后进入搜索态。启用以图搜图时输入框内出现图片按钮，选中后显示缩略图预览。

📱 **响应式行为摘要**：≤840px 自动切移动端形态——放大镜图标点开全宽搜索行（返回键 + 输入框 + 搜索按钮）；桌面断点仅尺寸微调。

🧩 **布局结构摘要**

```yaml
# 桌面默认
容器: 160×32 圆角输入框，右对齐于工具区
展开态: 向 expandDirection 一侧加宽 + 下拉面板浮层
# 下拉面板（纵向分区）
- 搜索历史: 词标签横排，行尾「删除 / 清空」操作
- 热门搜索: 词标签横排，区头带刷新图标
- 一步直达 / 联想: 纵向列表，命中关键词片段高亮
# 移动端
放大镜图标 → 返回键 | 输入框（自适应）| 搜索按钮
```

### 设计稿识别指南

**视觉特征指纹**

1. 出现在整站顶栏工具区、尺寸明显小于导航项（160×32 收起态）的圆角浅底输入框 → OHeaderSearch
2. 输入框下沿弹出**多分区面板**（历史标签 + 热搜标签 + 联想列表）→ OHeaderSearch 展开态，不是 OSelect 下拉
3. 顶栏只有一个放大镜图标、点击后原地展开输入行 → `simple` 模式或移动形态
4. 输入框内嵌一个图片小按钮 / 已选缩略图 → 以图搜图（`enableImageSearch`）

**设计 Token → Prop 值映射表**

| 设计稿视觉特征 | 对应 Prop / 配置 | 说明 |
|---|---|---|
| 收起框宽 160px | 默认 | 展开宽度由内部样式控制 |
| 面板区标题文字 | `historyTitle` / `hotTitle` / `suggestTitle` / `onestepTitle` | 不传用内置词条 |
| 历史词条横排标签 | `historyItems` + `maxHistoryCount` | 上限默认 6 |
| 热搜区刷新图标 | 内建（`hot-refresh` 事件） | 无需设计额外控件 |
| 联想命中词高亮 | `highlightKeyword: true` | 默认开 |
| 移动端搜索按钮文案 | `searchTextMobile` | 默认内置词条 |

**易混淆组件区分表**

| 组件 A | 组件 B | 区分标准 |
|--------|--------|---------|
| OHeaderSearch | OSelect / OInput | OHeaderSearch 是搜索专用：多分区下拉面板 + 历史持久化 + 图搜；OSelect 下拉是选项列表 |
| OHeaderSearch（simple） | 普通图标按钮 | 点击后原地展开输入行并弹面板的是搜索框；跳转页面的是链接 |
| 搜索面板联想列表 | ODropdown 菜单 | 面板分区多、带标题行与标签横排；ODropdown 单列选项 |

**快照对照**：`snapshots/header-search-laptop.png`（收起）、`header-search-expanded-laptop.png`（聚焦展开面板）、`header-search-phone.png`（移动搜索态）。
