> ← [组件索引](../SKILL.md#组件索引) · [代码使用](header.usage.md) · [样式定制](header.style.md)

# OHeader / OHeaderMobile 站点导航 — 视觉识别

OHeader 是整站的固定顶栏：左侧 logo、中间一级导航、右侧工具区（搜索 / 主题 / 用户 / 语言 / 源码仓）。悬停带下拉数据的一级导航时，从顶栏下沿展开一块**全宽面板**：左侧是分组子导航链接，右侧是带缩略图的快捷链接区，可配左右背景插图。OHeaderMobile 是移动端形态：顶栏只有菜单按钮、logo 与右侧工具区，点菜单展开全屏抽屉；二级页面用「返回键 + 标题」的简单头部。

📱 **响应式行为摘要**：桌面顶栏高 72px，1440px 宽以下降 64px、1200px 以下降 56px；内容区最大宽 1488px 居中。移动端顶栏固定 56px。

🧩 **布局结构摘要**

```yaml
# OHeader（桌面）
方向: 单行水平 flex，垂直居中
容器: 固定定位（fixed）铺满顶沿，带阴影
区域:
  - logo: 固定高 32px 图标，点击回首页
  - 导航: 弹性填充，一级项水平排列；溢出时两端出现滚动箭头
  - 工具区: 固定内容（搜索 / 主题 / 用户 / 语言），空间不足时自动先收用户名、再收搜索
下拉面板: 全宽浮层，紧贴顶栏下沿；左子导航 + 分隔线 + 右快捷链接
# OHeaderMobile（移动）
顶栏: 菜单按钮（左）+ logo（中）+ 工具区（右）
抽屉: 从顶栏下沿展开至满屏高，内为纵向导航列表 + 代码仓 / 语言入口
```

### 设计稿识别指南

**视觉特征指纹**

1. 顶栏**固定吸顶**（滚动时内容从其下穿过）、白底、底部一条淡阴影——整站导航的标志性形态
2. 左侧站点 logo 与一级导航水平等距排列，导航项悬停有主题色提示
3. 出现「悬停展开的全宽 mega 面板」（分组链接 + 右侧带图快捷入口 + 可选背景插图）→ 是 OHeader，不是普通菜单组件
4. 顶栏高度在移动端画板（≤840px）收窄为 56px、只剩汉堡按钮 + logo → OHeaderMobile
5. 画板为「返回箭头 + 页面标题 + 右侧配置」的二级页头部 → OHeaderMobile 的 `isSimpleHeader` 形态

**设计 Token → Prop 值映射表**

| 设计稿视觉特征 | 对应 Prop / 配置 | 说明 |
|---|---|---|
| 顶栏 72px 高（大画板） | 默认值 | ≤1440px 降 64px、≤1200px 降 56px（自动） |
| 面板左右配插图 | `bgLeft` / `bgRight` | 插图地址 |
| 快捷链接带缩略图 | `withPicture: true` + `shortcut[].picture` | 深色画板另配 `pictureDark` |
| 导航项角标（HOT / NEW） | `NavItemT.tag` + `tagExpire` | 限时角标 |
| 激活态导航项 | `activeIndex` = 项 `id` | 主题色高亮 |
| 面板分组两列链接 | `children[].label` 分组 + `children[].children[]` 链接 | 第一层是分组标题 |

**易混淆组件区分表**

| 组件 A | 组件 B | 区分标准 |
|--------|--------|---------|
| OHeader | OAnchor（锚点导航） | OHeader 吸顶、整站级、带 mega 面板；OAnchor 在页面内容流内做锚点滚动 |
| OHeader | ORecursionMenu / 文档侧边导航 | OHeader 是横向顶栏；侧边导航是纵向、不吸顶 |
| OHeaderMobile 简单头部 | ODialog 头部 | 简单头部吸顶、带返回箭头、点击返回上一页；对话框头部在浮层内 |

**快照对照**（真实渲染截图）：`snapshots/header-{phone|phonePad|laptop|widescreen}.png`、面板展开态 `snapshots/header-nav-panel-laptop.png`、移动端 `snapshots/header-mobile-{phone|menu-phone|simple-phone}.png`。
