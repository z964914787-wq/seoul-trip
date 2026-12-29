# 02 — 静态数据契约

> HTTP API、后端服务和数据库：**N/A**。项目通过 `src/data/*.ts` 和浏览器 `localStorage` 提供数据。

## 1. 行程数据

`src/data/trips.ts` 提供首页卡片：

- `id`：`jiangxi` / `seoul`
- `title`：当前江西为“南昌 · 景德镇”
- `status`：`planning` / `archived`
- 首尔通过 `archiveUrl` 进入归档页面

## 2. 江西路线数据

`src/data/jiangxi.ts` 提供：

- `outboundTrain`：已出票去程 T698；
- `jiangxiRouteStops`：南昌、景德镇两个节点；
- `jiangxiItineraryDays`：01.01、01.02、01.03 三天；
- `ItineraryStop.map`：可选的高德路线目标，包含 GCJ-02 坐标、地点名、短名称、交通方式和是否进入当天总览；
- `amapNavigationUrl(target)`：把站点转换为高德 URI，不发起站内网络请求。
- `transferDecision`：1 月 3 日早去晚回方案；
- `jiangxiTodos`：出发前待办。

状态值：

| 值 | 含义 |
|---|---|
| `confirmed` | 用户已确认或已出票 |
| `pending` | 待核实、待补票或细节待补 |

## 3. 费用数据

`src/data/expenses.ts` 定义：

- 分类：交通、住宿、餐饮、游玩、购物、其他；
- 三日日期：`2027-01-01`、`2027-01-02`、`2027-01-03`；
- 固定支出：去程 ¥880、酒店 ¥362、1 月 3 日两段已购票 ¥178；
- `source`：`baseline` / `local`。

本地新增数据不通过 HTTP 上传，只保存在浏览器本地。

## 4. 数据不变量

1. 当前已支付基准支出合计为 ¥1,420；
2. 未支付的返程补票差额和寄存现场费用不进入基准支出；
3. 1 月 3 日返程只记录已购至鄱阳的分段票，不写成已购深圳北全程票；
4. 不存储证件号、订单号、手机号；
5. 旧四日本地数据兼容迁移，不能因版本切换被清空。

## 5. 外部接口

12306、酒店和天气均由用户或 Agent 在外部核实，App 当前不主动请求后端数据，也不伪造实时数据。

高德路线采用用户主动点击的 URI 深链，不接入 SDK、地图 Key 或静态地图 API：

```text
https://uri.amap.com/navigation
  ?to=GCJ02经度,GCJ02纬度,地点名
  &mode=walk|bus|car
  &callnative=1
  &src=our-travel-folder
```

页面加载时不请求高德；只有用户点击路线图节点或“导航”入口后才跳转到外部地址。`callnative=1` 只表示尝试唤起高德 App，微信/QQ 内置浏览器可能无法直接唤起。
