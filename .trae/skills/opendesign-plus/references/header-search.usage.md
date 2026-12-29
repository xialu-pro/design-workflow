> ← [组件索引](../SKILL.md#组件索引) · [视觉识别](header-search.visual.md) · [样式定制](header-search.style.md)

# OHeaderSearch 导航栏搜索框 — 代码使用

导航栏的搜索入口：桌面端收起为一个输入框（或 `simple` 模式下仅一个图标），聚焦后展开并弹出下拉面板——搜索历史、热门搜索、关键词联想（suggest）、一步直达（onestep）四个区块，可选以图搜图。移动端收成图标，点击进入搜索态（返回键 + 输入框 + 搜索按钮）。放在 OHeader 的 `#toolbar` 槽内时，会参与导航溢出的自动收缩。

### 导入方式

```vue
<script setup lang="ts">
import { OHeaderSearch } from '@opendesign-plus/components';
import type { OSearchRecommendItem, OSearchUploadImageFn, OSearchPayload } from '@opendesign-plus/components';
</script>
```

---

### 数据类型

**OSearchRecommendItem（联想 / 直达条目）**：`key`（string，必填）、`path?`、`type?`、`count?`。
**OSearchPayload（search 事件载荷）**：`{ keyword: string; imageUrl?: string }`。
**OSearchUploadImageFn（以图搜图上传函数）**：`(file: File) => Promise<string>`（返回图片 URL）。

---

### Props 表

| 参数名 | 类型 | 可选值 | 默认值 | 说明 |
|--------|------|--------|--------|------|
| v-model（modelValue） | `string` | — | `''` | 搜索关键词 |
| placeholder | `string` | — | 内置词条 | 收起态输入框提示 |
| expandedPlaceholder | `string` | — | 内置词条 | 展开态提示（有图时切 `imagePlaceholder`） |
| expandDirection | `'left' \| 'right'` | `'left'` / `'right'` | `'left'` | 输入框展开方向 |
| clearable | `boolean` | `true` / `false` | `true` | 展开态显示清除按钮 |
| simple | `boolean` | `true` / `false` | `false` | 简洁模式：PC 端也只显示图标，点击展开 |
| historyItems | `string[]` | — | `[]` | 搜索历史（`v-model:historyItems` 双向） |
| maxHistoryCount | `number` | — | `6` | 历史最多保存条数 |
| storeHistory | `boolean` | `true` / `false` | `false` | 用 localStorage 存历史（初始化自动加载） |
| historyTitle | `string` | — | 内置词条 | 历史区标题 |
| storageKey | `string` | — | `'search-history'` | localStorage 键名 |
| hotItems | `string[]` | — | `[]` | 热门搜索 |
| hotTitle | `string` | — | 内置词条 | 热搜区标题 |
| recommendItems | `string[]` | — | `[]` | 输入为空时展示的推荐词（纯字符串旧格式） |
| suggestItems | `OSearchRecommendItem[]` | — | `[]` | 输入中按关键词展示的联想条目 |
| onestepItems | `OSearchRecommendItem[]` | — | `[]` | 一步直达条目（命中即整条直达） |
| suggestTitle / onestepTitle | `string` | — | 内置词条 | 两区标题 |
| noDataText | `string` | — | 内置词条 | 联想区空态文案 |
| highlightKeyword | `boolean` | `true` / `false` | `true` | 联想条目高亮命中的关键词片段 |
| debounce | `number` | — | `300` | `input` 事件防抖毫秒数 |
| autoSaveHistory | `boolean` | `true` / `false` | `true` | 搜索时自动记入历史 |
| showSuggestEmpty | `boolean` | `true` / `false` | `true` | 输入中联想无结果时显示空态块 |
| searchUrl | `string` | — | — | 内置跳转型搜索的目标 URL：触发搜索时在其后拼 `q`（关键词）与 `imageUrl`（可选）查询参数并 `window.open`（见场景 3） |
| searchUrlOpenBlank | `boolean` | `true` / `false` | `true` | `searchUrl` 跳转是否新开页 |
| searchTextMobile | `string` | — | 内置词条 | 移动端搜索按钮文案 |
| enableImageSearch | `boolean` | `true` / `false` | `false` | 启用以图搜图入口 |
| imageUrl | `string` | — | `''` | 已选图 URL（`v-model:imageUrl` 双向） |
| uploadImage | `OSearchUploadImageFn` | — | — | 图片上传函数（启用图搜时必传） |
| maxImageSize | `number` | — | `10485760` | 图片大小上限（字节，默认 10MB） |
| imagePlaceholder | `string` | — | 内置词条 | 图搜态提示 |
| imageUploadTooltip | `string` | — | 内置词条 | 图搜入口提示 |
| allowedImageTypes | `string[]` | — | 内置值 | 允许的图片类型 |
| mobile | `boolean` | `true` / `false` | — | 强制移动端模式；不传由内部断点（≤840px）自动判断 |

---

### Events 表

| 事件名 | 参数 | 触发时机 |
|--------|------|---------|
| update:modelValue | `value: string` | 关键词变化（v-model） |
| update:historyItems | `value: string[]` | 历史列表变化（增删 / 清空后回传新列表） |
| update:imageUrl | `url: string` | 已选图变化（含清除回传 `''`） |
| input | `val: string` | 输入中（防抖 `debounce` 毫秒后触发） |
| focus / blur | — | 输入框聚焦 / 失焦 |
| search | `payload: OSearchPayload` | 按回车或点搜索按钮（载荷含关键词与可选图 URL） |
| clear | — | 清空关键词 |
| history-click | `val: string` | 点击历史词条（直接以该词触发 search，不改写输入框） |
| delete-history | `value: string[]` | 清空历史后回传被清除的旧列表 |
| delete-history-item | `value: string` | 删除的单条历史 |
| hot-click | `val: string` | 点击热搜词条（同样直接触发 search） |
| hot-refresh | — | 点击热搜刷新按钮 |
| recommend-click | `item: OSearchRecommendItem \| string` | 点击推荐词或联想条目（联想条目点击会回填输入框并以该词触发 search） |
| onestep-click | `item: OSearchRecommendItem` | 点击一步直达条目（条目带 `path` 时组件自动新开窗口直达） |
| image-upload-start | `file: File` | 图片开始上传 |
| image-upload-success | `url: string, file: File` | 图片上传完成 |
| image-upload-error | `error: unknown, file: File` | 图片上传失败 |
| image-validate-error | `reason: 'size' \| 'type', file: File` | 图片未过校验（超大或类型不允许） |

---

### Slots 表

| 插槽名 | Slot Props | 触发条件 | 替换范围 |
|--------|-----------|---------|---------|
| input-prefix | — | 始终 | 输入框前缀 |
| input-suffix | 透传内部输入框 | 始终 | 输入框后缀 |
| image-preview | 透传内部预览 | 图搜预览态 | 图片预览层 |
| drawer | `recommendItems / historyItems / hotItems / suggestItems / onestepItems / keyword` | 面板展开 | **整块下拉面板**（自定义面板时用） |
| recommend-header / recommend-content | 透传面板区块 | 对应区渲染 | 推荐区头 / 内容 |
| onestep-header / onestep-content | 透传面板区块 | 对应区渲染 | 直达区头 / 内容 |
| suggest-header / suggest-content | 透传面板区块 | 对应区渲染 | 联想区头 / 内容 |
| history-header / history-content | 透传面板区块 | 对应区渲染 | 历史区头 / 内容 |
| hot-header / hot-content | 透传面板区块 | 对应区渲染 | 热搜区头 / 内容 |

---

### 暴露方法

| 方法 | 签名 | 说明 |
|------|------|------|
| focus | `() => void` | 聚焦输入框 |
| blur | `() => void` | 失焦 |
| open | `() => void` | 打开搜索态（simple / mobile 形态等效于点图标） |
| close | `() => void` | 关闭搜索态 |
| search | `(overrideKeyword?: string) => Promise<void>` | 以当前输入（或传入的覆盖关键词）触发一次 search；有图搜上传未完时先等上传完成 |

---

### 典型使用场景与调用模板

**场景 1：导航栏联想搜索（配合接口轮询）**

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { OHeaderSearch } from '@opendesign-plus/components';
import type { OSearchRecommendItem } from '@opendesign-plus/components';

const keyword = ref('');
const suggestItems = ref<OSearchRecommendItem[]>([]);
const onInput = (val: string) => {
  if (!val) return (suggestItems.value = []);
  fetchSuggest(val).then((list) => (suggestItems.value = list)); // 宿主接口
};
const onSearch = (payload: { keyword: string }) => router.push(`/search?kw=${payload.keyword}`);
</script>

<template>
  <OHeaderSearch v-model="keyword" :suggest-items="suggestItems" :hot-items="hotItems" @input="onInput" @search="onSearch" />
</template>
```

**场景 2：带持久化历史的完整面板**

```vue
<OHeaderSearch
  v-model="keyword"
  store-history
  :storage-key="'site-search-history'"
  :max-history-count="10"
  :hot-items="hotItems"
  :suggest-items="suggestItems"
  :onestep-items="onestepItems"
  @search="onSearch"
/>
```

**场景 3：跳转型搜索（不想接事件，直接跳 URL）**

```vue
<!-- 回车 / 点搜索后自动 window.open('/search?q=<关键词>&imageUrl=<可选>')；
     同时 search 事件照发，宿主仍可拿到载荷 -->
<OHeaderSearch v-model="keyword" search-url="/search" :search-url-open-blank="false" />
```

**场景 4：以图搜图**

```vue
<script setup lang="ts">
const uploadImage: OSearchUploadImageFn = async (file) => {
  const fd = new FormData();
  fd.append('file', file);
  return (await fetch('/api/upload', { method: 'POST', body: fd })).json().url;
};
</script>

<template>
  <OHeaderSearch v-model="keyword" enable-image-search :upload-image="uploadImage" @search="onSearch" />
</template>
```

`search` 事件载荷 `{ keyword, imageUrl }`，宿主按有无图分别走文字搜索 / 图搜接口。

**场景 5：完全自定义面板**

```vue
<OHeaderSearch v-model="keyword" @search="onSearch">
  <template #drawer="{ historyItems, hotItems, keyword }">
    <!-- 自定义历史与热搜布局 -->
  </template>
</OHeaderSearch>
```

### 常见 prop 组合速查表

| 组合 | 效果 |
|------|------|
| `simple` + OHeader `#toolbar` | 收成图标；导航溢出时自动收缩也走同形态 |
| `storeHistory` + `storageKey` | 历史跨会话保留 |
| `suggestItems` + `highlightKeyword` | 输入中实时联想并高亮命中 |
| `enableImageSearch` + `uploadImage` | 输入框出现图搜按钮 |
| `mobile` 强制 true | 桌面画板预览移动形态 |

---

### 版本变更记录

| 版本 | 变更类型 | 变更内容 |
|------|---------|---------|
| 0.0.1-rc.115 | 新增 | API 首次成文：提取自 @opendesign-plus/components v0.0.1-rc.115（源码 dev 分支 @ b068970），更早版本的引入情况未考证 |
