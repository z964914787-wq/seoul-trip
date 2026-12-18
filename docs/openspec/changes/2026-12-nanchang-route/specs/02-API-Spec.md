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

- `outboundTrain`：已出票去程和改签候补目标；
- `jiangxiRouteStops`：南昌、景德镇两个节点；
- `jiangxiItineraryDays`：01.01、01.02、01.03 三天；
- `transferDecision`：1 月 3 日早去晚回方案；
- `jiangxiTodos`：出发前待办。

状态值：

| 值 | 含义 |
|---|---|
| `confirmed` | 用户已确认或已出票 |
| `pending` | 待购票、待核实或候补中 |

## 3. 费用数据

`src/data/expenses.ts` 定义：

- 分类：交通、住宿、餐饮、游玩、购物、其他；
- 三日日期：`2027-01-01`、`2027-01-02`、`2027-01-03`；
- 固定支出：去程 ¥880、酒店 ¥362；
- `source`：`baseline` / `local`。

本地新增数据不通过 HTTP 上传，只保存在浏览器本地。

## 4. 数据不变量

1. 当前已确认基准支出合计为 ¥1,242；
2. 未购买的 1 月 3 日两段票不进入基准支出；
3. 改签成功后去程基准金额才从 ¥880 更新为 ¥780；
4. 不存储证件号、订单号、手机号；
5. 旧四日本地数据兼容迁移，不能因版本切换被清空。

## 5. 外部接口

12306、酒店、地图和天气均由用户或 Agent 在外部核实，App 当前不发起网络请求，也不伪造实时数据。
