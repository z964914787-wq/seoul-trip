# 双人旅行 App 最终架构

> 保存日期：2026-12-13  
> 最近更新：2026-12-14
> 项目目录：`D:\旅游攻略`  
> 当前分支：`main`  
> 文档状态：App 外壳、江西路线框架和本地旅费簿 V1 已实现，细节待补
> 线上地址：<https://z964914787-wq.github.io/seoul-trip/>

## 1. 项目定位

这是一个只属于“我和女朋友”的双人旅行 App，不是公开的旅游资讯站，也不是普通的城市攻略列表。

首页第一眼需要表达三件事：

1. 这是两个人的旅行 App。
2. 当前正在规划的是 2027 年元旦的深圳—上饶—南昌四日旅行。
3. 韩国首尔攻略已经完成并归档，可以随时翻看，但不再是主入口。

### 核心文案方向

- App 名称：**我们的旅行夹**
- 副标题：**两个人一起，把想去的地方变成共同回忆**
- 双人标识：两个头像圆片、并排姓名或 `2 人同行`
- 当前旅程：**上饶—南昌四日**
- 时间：**2027 元旦 · 4 天**
- 出发地：**深圳**
- 状态：**规划中**
- 已归档旅程：**两个人的首尔 · 2026.10.02—10.06**

## 2. 已确定的产品原则

### 2.1 首屏不再先选城市

首页直接进入“我们俩的旅行夹”，目的地选择放到第二层：

- 首页突出当前旅程。
- 点击底栏“目的地”后，从底部弹出旅程切换面板。
- 切换面板先展示双人身份，再展示旅程，不展示成一排陌生城市。
- 韩国首尔作为已归档旅程出现，不做主推。

### 2.2 移动端优先

主要使用设备是苹果手机，因此以 iPhone 为第一目标：

- 先按 `390 × 844` 设计，并兼容 `375 × 812`、`430 × 932`。
- 操作以单手拇指可达区域为主。
- 不使用依赖 hover 的交互。
- 所有主要点击区域不小于 `44 × 44px`。
- 底部导航固定，但需要避开 iPhone Home Indicator 安全区。

### 2.3 现代简约，不做“模板化旅游站”

- 大留白、克制的颜色、清晰的层级。
- 不使用满屏渐变、夸张阴影、厚重卡片。
- 不引入 Element Plus、Ant Design、Vant 等通用 UI 组件库。
- 界面组件自建，保持双人旅行 App 的辨识度。

### 2.4 江西是已确定的四日路线

当前路线已经确定，不再保留候选地点、投票或临时地点选择：

- 2026.12.31 晚：深圳 → 上饶（绿皮车）
- 2027.01.01：上饶 · 葛仙村日游；夜宿上饶市区
- 2027.01.02：上饶市区；夜宿上饶市区
- 2027.01.03：早上从上饶坐高铁去南昌；夜宿南昌
- 2027.01.04：南昌游玩，下午返回深圳

方案 B 已定：1 月 3 日早上从上饶去南昌。其余待确认项统一收进行前 TODO，重点是南昌同站、返深高铁、车票和住宿；页面应以这条路线为基准，不再展示其他候选景点。

## 3. 推荐技术栈

```text
Vue 3 + Vite + TypeScript + Tailwind CSS 4 + Vue Router（Hash 模式）
```

### 3.1 选择原因

- Vue 3：适合当前多页面、多状态的中小型旅行 App。
- Vite：构建快，GitHub Pages 静态部署简单。
- TypeScript：适合旅行、路线节点、清单等多类数据结构。
- Tailwind CSS 4：便于快速完成手机端布局，同时可深度定制瓷器主题。
- Vue Router Hash 模式：GitHub Pages 刷新子路由不会 404。
- 不引入通用组件库：减少体积和视觉同质化，避免“后台管理系统”感。

### 3.2 依赖方向

建议只引入必要依赖：

```text
vue
vue-router
tailwindcss
@tailwindcss/vite
vite
typescript
@vitejs/plugin-vue
```

图标优先使用内联 SVG，不额外引入大型图标库。

## 4. 信息架构

### 4.1 一级导航

底部导航建议为：

```text
旅行 / 目的地 / 行程 / 我们
```

含义：

- **旅行**：首页，展示当前旅程与双人旅行状态。
- **目的地**：打开旅程切换面板，当前旅程、归档旅程都在这里。
- **行程**：进入当前旅程（目前为上饶—南昌四日）的规划框架。
- **我们**：双人偏好、共同清单、旅行纪念等轻量内容。

“我们”不是账号系统，不先做登录、注册和服务器。它只是两人共同资料与偏好的入口。

### 4.2 首页信息顺序

```text
顶部：我们的旅行夹 + 双人头像标识
状态：2 人同行
主卡片：上饶—南昌四日
      2027 元旦 · 4 天 · 深圳出发 · 规划中
入口：查看攻略
次级：两个人的首尔（已归档）
底部：四项导航
```

### 4.3 目的地切换面板

底部弹层中的结构：

```text
我们俩的旅行 · 2 人同行

当前旅程
上饶—南昌四日
2027 元旦 · 4 天 · 深圳出发 · 规划中

过往旅程
两个人的首尔
2026.10.02—10.06 · 已归档

管理旅行（后续）
```

切换面板必须出现双人头像或共同标识，让“为谁旅行”先于“去哪里”被理解。

## 5. 页面设计

### 5.1 首页 `HomeView`

关键词：双人、当下、简洁。

- 顶部是双人旅行夹标识。
- 当前上饶—南昌旅程作为最大视觉焦点。
- 不用“请选择目的地”作为第一屏标题。
- 设置一个明确的“继续规划”主按钮。
- 韩国归档只作为安静的历史入口出现。

### 5.2 江西规划页 `JiangxiView`

关键词：瓷白、青花、茶褐、留白。

当前已进入路线框架阶段，具体景点、车次、酒店和预约信息后补。

当前分区：

1. 概览
   - 2026.12.31—2027.01.04
   - 深圳出发
   - 上饶进、南昌出
2. 路线
   - 深圳 → 上饶 → 南昌 → 深圳
   - 1 月 3 日早上从上饶去南昌（方案 B）
3. 四日行程
   - 葛仙村
   - 上饶市区
   - 南昌市区
   - 1 月 4 日下午返深
4. 行前准备
   - D22 夜车与返程票
   - 南昌同站与返深高铁
   - 两段住宿（上饶市区 2 晚、南昌 1 晚）与寄存
   - 葛仙村日游交通、预约与冬季装备
5. 旅费簿
   - 本地记录交通、住宿、餐饮、游玩、购物和其他消费
   - 分类环形图、分类金额与实时占比
   - 按旅行日期分组的消费明细和两人平均
   - 第一版仅存当前浏览器，不做跨手机同步

### 5.3 我们 `UsView`

先做轻量版本：

- 两个人的旅行偏好
- 共同想去清单
- 分工
- 旅行约定
- 纪念与照片入口（后续）

暂不实现账号、云同步、聊天和社交功能。

### 5.4 韩国归档

韩国页面不重做、不迁移主体内容。

- 保留现有静态页面和历史链接。
- 新 Vue App 通过链接访问归档。
- 必要时只接入共享的返回入口或安全区 CSS。
- 不把韩国内容塞进江西主题组件。

## 6. 江西视觉系统

### 6.1 主题关键词

**简约瓷器、青花细线、茶文化、宋式留白。**

避免：

- 大红大金
- 浓重龙凤纹样
- 仿古木纹背景
- 过度使用印章、书法和做旧纸张

### 6.2 颜色变量

```css
:root {
  --porcelain: #F3F0E8;
  --porcelain-raised: #FBF9F4;
  --cobalt: #315D82;
  --cobalt-deep: #244762;
  --celadon: #7E9D96;
  --tea: #85694E;
  --ink: #202622;
  --ink-muted: #66706B;
  --hairline: rgba(49, 93, 130, 0.18);
  --crackle: rgba(49, 93, 130, 0.07);
}
```

### 6.3 视觉元素

- 瓷白或暖白背景。
- 极淡冰裂纹作为局部底纹，不使用高对比图片铺底。
- 青花蓝细线分隔内容。
- 路线节点采用圆盘或瓷片式卡片。
- 标题可使用宋体风格，但正文保持系统无衬线字体。
- 茶褐只用于温度感和次要信息，不大面积铺色。
- 卡片圆角克制，建议 `16—24px`。
- 阴影尽量少，用边线、留白和色阶建立层级。

### 6.4 字体策略

不依赖第三方 CDN 字体，保证 GitHub Pages 和国内网络稳定。

```css
font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text",
  "PingFang SC", "Helvetica Neue", sans-serif;
```

标题可增加本地宋体回退：

```css
font-family: "Songti SC", "STSong", "Noto Serif CJK SC", serif;
```

## 7. 建议代码结构

```text
src/
  main.ts
  App.vue
  router.ts

  layouts/
    AppShell.vue

  views/
    HomeView.vue
    JiangxiView.vue
    UsView.vue
    DestinationView.vue

  components/
    brand/
      CoupleMark.vue
    navigation/
      BottomDock.vue
      DestinationSheet.vue
    trip/
      TripCard.vue
      TripStatus.vue
    jiangxi/
      PorcelainPanel.vue
    ui/
      BaseSheet.vue
      BaseButton.vue
      BaseTag.vue
      SafeArea.vue

  data/
    travelers.ts
    trips.ts
    jiangxi.ts
    preferences.ts

  composables/
    useDestinationSheet.ts

  styles/
    tailwind.css
    tokens.css
    base.css
    themes/
      jiangxi.css

public/
  archive/
    seoul-2026/
  app-shell.css
  app-shell.js
  03-首尔行程单.html
  jiangxi.html

.github/
  workflows/
    pages.yml
```

## 8. 路由设计

```text
/               首页
/#/jiangxi              江西旅程概览
/#/jiangxi/route        路线
/#/jiangxi/itinerary    四日行程
/#/jiangxi/prep         行前准备与 TODO
/#/jiangxi/expenses     本地旅费簿
/#/us                   我们
```

使用 Vue Router 的 `createWebHashHistory()`。

韩国归档保持静态地址，不进入 Vue 路由：

```text
/archive/seoul-2026/
/03-首尔行程单.html
```

## 9. 核心数据模型

```ts
type TripStatus = 'planning' | 'upcoming' | 'archived';

interface Trip {
  id: string;
  title: string;
  subtitle: string;
  startDate?: string;
  endDate?: string;
  durationDays?: number;
  origin?: string;
  status: TripStatus;
  theme: 'porcelain' | 'seoul' | 'neutral';
  archivedUrl?: string;
}

interface RouteStop {
  id: 'shangrao' | 'nanchang';
  name: string;
  range: string;
  kicker: string;
  summary: string;
  status: 'fixed' | 'transfer-pending';
  points: string[];
}

interface ItineraryDay {
  date: string;
  weekday: string;
  kicker: string;
  title: string;
  note: string;
  state: string;
}
```

路线节点和四日行程统一放在 `src/data/jiangxi.ts`，不在页面中硬编码，方便后续补车次、住宿和预约信息。

### 9.1 旅费簿数据与存储边界

旅费簿使用独立的数据模型，金额统一以“分”为整数存储，避免浮点误差：

```ts
interface ExpenseRecord {
  id: string;
  tripId: 'jiangxi-2027';
  category: 'transport' | 'stay' | 'food' | 'experience' | 'shopping' | 'other';
  amountCents: number;
  title: string;
  tripDate: '2026-12-31' | '2027-01-01' | '2027-01-02' | '2027-01-03' | '2027-01-04';
  createdAt: string;
}
```

相关文件：

```text
src/data/expenses.ts              分类、旅行日期、金额格式化
src/composables/useTripExpenses.ts 本地读写、实时汇总、新增与删除
src/views/jiangxi/JiangxiExpensesView.vue 旅费簿页面
```

存储规则：

- Key：`our-travel-folder:expenses:v1:jiangxi-2027`
- 第一版存于当前手机浏览器的 `localStorage`。
- 真实消费金额不会写入 GitHub 源码，也不会随静态页面公开。
- 同一手机刷新、关闭浏览器后仍保留；不同手机之间不共享。
- 清理浏览器网站数据会删除记录。
- 两人跨设备同步需要后续接入 Supabase 等后端，不属于当前静态版范围。
- 页面统计只根据当前设备已有记录实时计算，不替代购票或支付状态；D22 车票仍以行前 TODO 为准。

## 10. iPhone 与移动端规范

### 10.1 页面基础

```html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1, viewport-fit=cover"
/>
```

```css
html,
body,
#app {
  min-height: 100%;
}

.app-shell {
  min-height: 100dvh;
}

.bottom-dock {
  padding-bottom: max(8px, env(safe-area-inset-bottom));
}
```

### 10.2 交互规范

- 点击区域至少 `44 × 44px`。
- 输入框字号至少 `16px`，避免 iOS 自动缩放。
- 页面主内容为底部导航预留滚动空间。
- 弹层打开时锁定背景滚动。
- 支持 `prefers-reduced-motion`。
- 页面切换不使用会让用户迷失方向的长动画。
- 不依赖 hover 展示关键信息。

### 10.3 性能

- 图片使用懒加载。
- 归档中的大图不改为 CSS 背景。
- 首屏只加载当前旅程必要资源。
- 不通过 CDN 引入字体、框架或图标。
- 构建后检查首屏资源体积。

## 11. GitHub Pages 部署

仓库继续使用：

```text
https://github.com/z964914787-wq/seoul-trip
```

线上地址：

```text
https://z964914787-wq.github.io/seoul-trip/
```

Vite 配置必须包含：

```ts
base: '/seoul-trip/'
```

部署要求：

- 始终使用 `main` 分支。
- 不重新创建韩国分支。
- 不为韩国恢复 tag。
- GitHub Actions 构建 Vue 后发布 `dist`。
- 韩国归档静态资源原样复制到 `dist/archive/seoul-2026/`。
- 旧链接 `/03-首尔行程单.html` 保留跳转兼容。
- 使用 Hash Router，保证子页面刷新可用。

## 12. 迁移实施顺序

### 阶段一：工程骨架

1. 创建 Vue 3 + Vite + TypeScript + Tailwind CSS 4。
2. 配置 `base`、Hash Router 和 GitHub Pages Actions。
3. 确认原静态页面仍可在线访问。

### 阶段二：共享 App 外壳

1. 完成情侣标识。
2. 完成底部导航。
3. 完成安全区与手机端基础样式。
4. 完成目的地弹层。

### 阶段三：首页与江西框架

1. 首页突出双人身份和上饶—南昌四日。
2. 江西页接入瓷器、青花、茶文化主题。
3. 路线节点和四日行程用数据驱动展示。
4. 方案 B 已定，待确认项集中到行前 TODO。
5. 暂不填充详细交通、酒店和景点预约。

### 阶段四：归档兼容与部署

1. 韩国归档迁入 `public/`。
2. 验证旧链接。
3. 构建并发布 GitHub Pages。
4. 用 iPhone 尺寸做 375、390、430 三档检查。
5. 验证线上刷新、后退、弹层和安全区。

## 13. 当前明确不做的事情

- 不恢复多分支方案。
- 不恢复韩国 tag。
- 不重做韩国攻略主体。
- 不把首页做成普通城市选择列表。
- 不在当前阶段填入大量江西详细攻略。
- 第一版旅费簿不引入登录、后端、数据库和跨手机实时同步。
- 不引入通用 UI 组件库。
- 不依赖第三方 CDN 字体或样式。

## 14. 验收标准

### 产品验收

- 第一眼能看出这是“我和女朋友两人的旅行 App”。
- 第一眼能看出当前正在规划“上饶—南昌四日”。
- 韩国首尔可以进入归档，但不会抢当前旅程主视觉。
- 目的地切换直观、清楚，不产生“陌生城市列表”的感觉。
- 江西页有明显瓷器与茶文化气质，但保持现代简约。
- 旅费簿能快速记一笔，分类占比、总额、两人平均和明细随记录实时更新。

### 技术验收

- GitHub Pages 线上地址可正常访问。
- `/#/jiangxi`、`/#/us` 刷新不出现 404。
- 韩国归档旧链接仍可用。
- iPhone 上没有横向滚动。
- 底部导航不被 Home Indicator 遮挡。
- 首屏没有不必要的大视频或大图阻塞。
- 构建产物可由纯静态托管运行。
- 390px 手机视口无横向溢出，5 个江西分区 tab 可完整点击。
- 旅费簿刷新后仍能读取当前浏览器记录，删除后统计立即回落。
- 线上源码和构建产物不包含用户真实消费金额。

---

## 结论

最终采用：

> **单分支 `main` + Vue 3 单页应用 + Hash 路由 + 静态韩国归档 + 江西瓷器主题框架。**

首页从“我们俩的旅行夹”开始，目的地作为第二层切换；韩国保持归档；江西路线固定为深圳 → 上饶 → 南昌 → 深圳；方案 B 已定。旅费簿 V1 先使用手机本地存储完成实时统计，后续再评估两人跨设备同步；车票、住宿、南昌同站和景点预约继续逐项补齐。
