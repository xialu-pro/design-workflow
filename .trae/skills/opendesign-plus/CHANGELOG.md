# Changelog

本文件记录 `opendesign-plus` skill 的变更，供使用者判断是否需要重新安装。`SKILL.md` frontmatter 的 `last_update` 字段与本文件中最新条目日期对应。

分类：新增 / 更新 / 修正 / 移除 / ⚠️ 破坏性（破坏性表示按旧版 skill 已生成的产物失效或违规，需复核）。

---

## 2026-12-14

### 更新
- `references/standalone-rendering.md` 单文件页面的依赖加载域名统一钉死镜像域 `cdn.jsdmirror.com`，URL 其余部分（包名、版本、路径）不动；写明单文件页面产物默认允许网络依赖、镜像域失效时整体替换域名即可（替换成本为零）。

## 2026-11-27

skill 首发创建。基线：@opendesign-plus/components v0.0.1-rc.116（npm 发布物，API 与 rc.115 源码基线 dev @ b068970 一致）、@opendesign-plus/composables v0.0.1-rc.10。

### 新增
- 10 个站点级组件的 API 文档（三文件拆分：视觉识别 / 代码使用 / 样式定制）：OHeader、OHeaderMobile、OFooter、OHeaderSearch、OHeaderTheme、OHeaderUser、OHeaderLanguageSwitcher、OHeaderSourceCode、OCookieNotice、OPlusConfigProvider。
- 4 组组合式函数文档：createTheme / useTheme（主题插件与状态）、登录态一组函数（LOGIN_STATUS / useLoginStore / useLoginWatcher / doLogin / doLogout / tryLogin / 凭证函数）、useLocale、useScreen。
- 单文件 HTML 加载清单（`standalone-rendering.md`）：样式三件 + 脚本 12 步顺序、全局名对照、三处垫片（dayjs 插件怪异键名 / process / vueuse shared 双载）与「pinia 先于 composables」硬性顺序；components UMD 的可用性状态如实标注（rc.116 起官方 npm 发布产物含 UMD；CDN 直引需钉具体版本号——npm `latest` 标签不随发布移动，实测停在 0.0.1-rc.2；低于 rc.116 需本地构建）。
- 27 张断点截图快照（`references/snapshots/`）：各组件在 phone / phonePad / laptop / widescreen 断点及关键交互态（下拉面板、抽屉、搜索展开、Cookie 对话框等）的真实浏览器渲染。
- 安装与形态决策内容：npm 版本钉版提醒（latest 标签停在旧版）、SSR 编译清单、「element-plus 依赖只对整包成立、OHeader / OFooter 代码不引用它」的事实澄清、单文件与工程形态的选型核对表。

### 更新
- 交叉引用网络补链：正文提及 opendesign-components 处补相对路径链接，主题 token 按社区选定处补 opendesign-tokens 链接；并接受兄弟技能的条件引用——opendesign-codegen（按需链接清单、入口二、standalone-rendering.md、page-structure.md）、opendesign-application（边界路由表）、opendesign-design（产物说明第二跳）、opendesign-components（生态边界消歧）与 README 关系图 / 使用路径均补到本 skill 的引用，前提统一为「项目已使用或确需 OpenDesignPlus 站点级组件」。

### 修正
- 快照重拍修正：弹层三张（搜索展开 / 源码仓下拉 / 用户下拉）改为带真实头部触发器的整页场景，主题图标带工具区上下文，Cookie 明细对话框为真实打开态（含遮罩与必要 / 分析 Cookie 两块），footer 四张全页截图保证法律行入镜、policeIcon 槽换中性盾形占位，header-search 收起态占位符完整；11 张同名覆盖（cookie-notice-en 横幅复拍与原图字节一致，未变）。
- 单文件加载清单垫片删除与 globals 同步：上游 UMD 构建已改小写 globals，删去 `window.OpenDesign = window.opendesign` 别名垫片（13 步 → 12 步），factory 期望的全局名同步为 `opendesign`，页首垫片计数同步（四处 → 三处）。
- 单文件清单补 video.js / cropperjs 条件加载行：上游 UMD 构建对两包改为 UMD-only 外部化（在审 PR），但站点级组件依赖闭包不含它们——只用导航 / 页脚的页面不载两包实测零报错，站点级链零新增必载项；用到相应内容组件（如 OMeetingPlayback）时按条件行补载（video.js 8.23.7 / cropperjs 1.6.2，后者锁 1.x，2.x 无 UMD），两包 CSS 已随 components.css 打包。
