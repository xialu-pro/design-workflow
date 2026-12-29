> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](header.visual.md) · [代码使用](header.usage.md)

# OHeader / OHeaderMobile 站点导航 — 样式定制

### 可覆盖的 CSS 变量

变量定义在 `.header` 作用域内，覆盖时挂在 OHeader 的根元素或其祖先上：

| 变量名 | 默认值 | 说明 |
|--------|--------|------|
| `--o-header-height` | 72px（断点降档见下表） | 顶栏高度；`.header-wrap` 与移动端 `.header-box` 均按它取高 |
| `--o-header-content-max-width` | 1488px（≤1680px 断点为 100%） | 内容区最大宽度（居中） |
| `--o-header-content-padding` | 0（断点降档见下表；≤600px 仍 32px——24px 是 OHeaderMobile 内容容器的 `--layout-content-padding` 变量，不是本变量） | 内容区左右内边距 |

```css
/* 全站加宽内容区 */
.header { --o-header-content-max-width: 1600px; }
```

顶栏底色、阴影、深色模式边线取全局 token（`--o-color-fill2`、`--o-shadow-1`），按社区 token 取值，一般不单独覆盖。

### 组件布局结构图

**OHeader（桌面，非平铺）**

```yaml
header.header
├─ .header-wrap            # fixed 吸顶，高 var(--o-header-height)，z-index 999
│  └─ .header-content      # flex 单行垂直居中，max-width 居中
│     ├─ .header-logo      # 固定 32px 高（.logo），点击 go-home
│     ├─ .header-nav-top   # 弹性填充；溢出时两端滚动箭头
│     └─ .header-toolbar   # 工具区（slot #toolbar）
└─ nav.header-nav-content  # 全宽下拉面板容器（fixed，z-index 998）
   └─ HeaderContent × 有 children 的一级项
      ├─ 左 .content-left  # 分组子导航（原生 <a>）
      ├─ .split-line       # 分隔线（有 shortcut 时）
      └─ 右 .content-right # 快捷链接（原生 <a>）
```

**OHeaderMobile**

```yaml
.header
├─ .header-box             # fixed 吸顶，高 56px
│  └─ .header-wrap         # 三段：菜单按钮 / logo / 工具区（#toolbar）
│     └─ 简单头部形态      # 返回键 + headerTitle（#rightConfig）
└─ .header-content-mb      # 抽屉容器，展开时高 100vh - 56px
   └─ HeaderNavMobile      # 纵向导航列表 + 代码仓 / 语言入口（slot #tool）
```

### 响应式行为表（7 列，★ 为关键阈值）

| 维度 | ≤600px | **601–840px** ★ | 841–1200px | **1201–1440px** ★ | 1441–1680px | >1680px |
|------|--------|-----------------|------------|-------------------|------------|---------|
| 顶栏高度（桌面） | 56px | 56px | 56px | 64px | 72px | 72px |
| 内容区最大宽 | 100% | 100% | 100% | 100% | 100% | 1488px |
| 内容区左右内边距 | 32px | 32px | 32px | 40px | 64px | 0 |
| logo 右间距 | 24px | 24px | 8px | 12px | 24px | 24px |
| 形态切换 | OHeaderMobile | OHeaderMobile | OHeader | OHeader | OHeader | OHeader |

> 形态切换由 `useScreen().lePadV`（≤840px）驱动，**由宿主条件渲染**，组件自身不做形态切换。上表按 `components.css` 产物逐断点规则核验（断点体系：`<=laptop` = ≤1680px、`<=laptop_s` = ≤1440px、`<=pad` = ≤1200px；顶栏高度仅降档到 ≤1440），并经浏览器实测复核。

### 触控 vs 指针差异

下拉面板由 hover 触发，触控设备上无 hover——移动端不依赖面板（形态已切到 OHeaderMobile 抽屉）；平板横屏（841–1200px）用 OHeader 时面板不可达，需保证一级项 `href` 可直接点击。工具区各组件在触控下的行为见各自 `style.md`。

### 移动端抽屉

- 展开动画为 200ms 延迟后高度从 0 到 `calc(100vh - 56px)`；点击导航项后自动收起。
- 抽屉内导航项与代码仓 / 语言入口共享 `navData / codeData / langData` 数据。

### 快照对照

`snapshots/header-{phone|phonePad|laptop|widescreen}.png`、`header-nav-panel-laptop.png`（面板展开）、`header-mobile-{phone|menu-phone|simple-phone}.png`。
