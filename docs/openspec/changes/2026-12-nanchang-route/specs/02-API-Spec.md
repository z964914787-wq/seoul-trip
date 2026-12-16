# 02 — 数据 / API Spec

| 属性 | 值 |
|---|---|
| Change | `2026-12-nanchang-route` |
| 版本 | v0.2 |
| HTTP API | **N/A** |
| 运行时网络请求 | 无 |
| 数据形态 | 静态 TypeScript 导出 |
| 事实源 | `src/data/jiangxi.ts` |
| 其他数据 | 旅费簿 `src/data/expenses.ts` + `localStorage` |

## 1. 为什么没有 HTTP API

本项目是纯 Vue 3 静态旅行 App：

- 没有后端服务、网关、数据库和账号；
- 路线内容由静态 TypeScript 数据提供；
- 页面不查询 12306、酒店、地图或景点接口；
- 真实信息由人从官方渠道核实后，手动回写静态数据。

因此不定义路径、请求头、`Result`、权限码或错误响应。若未来引入实时 API，必须另开 change，不在本次迭代中偷偷增加网络层。

## 2. 当前代码与目标契约

> 当前 `src/data/jiangxi.ts` 仍是 v0.1 两城模型。本节描述 v0.2 的目标契约；代码实现时必须一次性迁移，不能只改页面标题。

### 2.1 `RouteStop`

```ts
interface RouteStop {
  id: 'shangrao' | 'jingdezhen' | 'nanchang'
  name: string
  range: string
  kicker: string
  summary: string
  glyph: string
  status: 'fixed' | 'transfer-pending' | 'station-pending'
  statusLabel: string
  points: string[]
}
```

约束：

- `id` 唯一，数组顺序必须是上饶、景德镇、南昌；
- 景德镇节点必须存在，不能只在文案里提一句；
- 上饶节点必须表达 1 月 1 日市区游玩和 1 月 2 日出发；
- 景德镇节点必须表达 1 月 2 日游玩和当晚住宿待确认；
- 南昌节点必须表达 1 月 3—4 日、同站待确认和酒店地点待定；
- `range` 不得改变已确认日期；
- `points` 是页面阅读要点，不是实时查询结果；
- 不得在 `summary` 中写具体酒店、车次或票价，除非已确认并同步更新。

建议的节点范围：

| `id` | `range` | `status` |
|---|---|---|
| `shangrao` | `12.31 夜 — 01.02` | `fixed` 或 `transfer-pending` |
| `jingdezhen` | `01.02 — 01.03` | `transfer-pending` |
| `nanchang` | `01.03 — 01.04` | `station-pending` |

`status` 与 `statusLabel` 必须成套更新。例如 `station-pending` 对应 `同站待确认`，不能仍显示“已定”。

### 2.2 `ItineraryDay`

```ts
interface ItineraryDay {
  date: string
  weekday: string
  kicker: string
  title: string
  note: string
  state: string
  tone: 'arrival' | 'focus' | 'transfer' | 'return'
}
```

约束：

- `date` 使用 MM.DD 展示格式；跨年上下文由页面标题与说明承担；
- 当前 5 条记录对应 12.31、01.01、01.02、01.03、01.04；
- 01.01 必须表达“上饶市区”，不得沿用远郊旧标题；
- 01.02 必须表达“上饶→景德镇”和“景德镇游玩”；
- 01.02 的 `state` 必须表达“当晚住宿待确认”，不能直接显示已住景德镇；
- 01.03 必须表达“从 1 月 2 日晚实际住处去南昌”与“夜宿南昌、酒店待定”；
- 01.04 必须表达“上午住处附近、下午返程待订票”。

建议内容语义：

| 日期 | `title` | `state` |
|---|---|---|
| 12.31 | `D22 深圳 → 上饶` | `方案已选 · 待购票` |
| 01.01 | `上饶市区` | `夜宿上饶 · 地点待确认` |
| 01.02 | `上饶 → 景德镇` | `景德镇游玩 · 当晚住宿待确认` |
| 01.03 | `去南昌` | `夜宿南昌 · 酒店待定` |
| 01.04 | `南昌 → 深圳` | `下午返程 · 待订票` |

### 2.3 `TodoItem`

```ts
interface TodoItem {
  id: string
  priority: 'P0' | 'P1' | 'P2'
  title: string
  detail: string
}
```

约束：

- `id` 在数组中唯一且稳定；
- `priority` 只能为 P0/P1/P2；
- P0 至少包含：
  - D22 车票；
  - 1 月 2 日上饶→景德镇；
  - 1 月 2 日晚住宿路径；
  - 1 月 3 日去南昌；
  - 1 月 4 日返深高铁；
  - 南昌同站；
  - 南昌住宿/行李；
- `detail` 应写可执行动作，不写笼统的“关注一下”；
- 已经解决的事项应从待办中移除，或改为明确的完成态，不能继续显示为未完成；
- 不得再出现“葛仙村交通与预约”“上饶连住两晚”作为当前待办。

### 2.4 三段接驳 `IntercityTransfer`

v0.2 建议用结构化数据替代单段 `transferDecision`：

```ts
interface IntercityTransfer {
  id: 'shangrao-jingdezhen' | 'jingdezhen-nanchang' | 'nanchang-shenzhen'
  date: string
  fromCity: string
  toCity: string
  departureStation: string | null
  arrivalStation: string | null
  departureWindow: string | null
  arrivalWindow: string | null
  train: string | null
  status: 'pending' | 'verified' | 'booked' | 'needs-change'
  note: string
}
```

约束：

- 未核实字段必须为 `null`，不能填猜测值；
- `jingdezhen-nanchang` 的 `fromCity` 在 1 月 2 日住宿未定前只能是 `待确认`，不能写死；
- `nanchang-shenzhen` 的 `status` 在未订票前不能为 `booked`；
- 三段接驳必须与 `ItineraryDay` 的日期顺序一致；
- 如果把接驳做成单一面板，也必须能分别显示三段，不能只保留上饶→南昌一段。

过渡实现可将原 `transferDecision` 扩展为：

```ts
const transferDecision = {
  route: '上饶 → 景德镇 → 南昌',
  kicker: '三城路线已定',
  marker: '定',
  summary: string,
  choice: { label: string; title: string; note: string },
  todoTitle: string,
  todo: string,
}
```

但 `summary/todo` 必须明确 1 月 2 日住宿和两段未知接驳，不能把整条路线写成已落实。

### 2.5 `LodgingDecision`

建议增加只读住宿决策对象，避免住宿文案散落在多个页面：

```ts
interface LodgingDecision {
  night: '2027-01-01' | '2027-01-02' | '2027-01-03'
  city: '上饶' | '景德镇' | '南昌' | '待确认'
  area: string | null
  status: 'pending' | 'area-selected' | 'booked' | 'needs-change'
  note: string
}
```

约束：

- 01.01 的 `city` 当前应为 `上饶`，具体地点可为 `null`；不得把住宿地点写成已订；
- 01.02 的 `city` 当前必须为 `待确认`，直到用户明确选择；
- 01.03 的 `city` 可为 `南昌`，但 `area` 必须为 `null` 或已核实区域；
- `status: 'booked'` 必须有真实订单；
- 01.04 不产生住宿记录，因为下午返深。

### 2.6 `outboundTrain`

当前字段保持不变：

```ts
const outboundTrain = {
  train: 'D22',
  departureTime: '20:00',
  departureStation: '深圳站',
  arrivalTime: '次日 07:34',
  arrivalStation: '上饶站',
  berth: '一等卧',
  upperPrice: 410,
  lowerPrice: 464,
  state: '待购票',
}
```

约束：

- 金额是展示用人民币整数，不代表订单金额；
- 购票前必须官方复核；若实际时刻或票价变化，更新数据和所有引用文案；
- 不在本契约中存储订单号、证件或乘车人隐私信息。

## 3. 状态与字段映射

| 业务事实 | 目标字段 | 未确认时的值 |
|---|---|---|
| 1 月 2 日住宿城市 | `LodgingDecision.city` | `待确认` |
| 上饶→景德镇车次 | `IntercityTransfer.train` | `null` |
| 去南昌出发城市 | `IntercityTransfer.fromCity` | `待确认` |
| 南昌到达站 | `IntercityTransfer.arrivalStation` | `null` |
| 南昌返深站 | `IntercityTransfer.departureStation` | `null` |
| 南昌同站 | `transferDecision` 或派生值 | `null / 同站待确认` |
| 车票状态 | `IntercityTransfer.status` | `pending` |
| 酒店区域 | `LodgingDecision.area` | `null` |
| 酒店订单 | `LodgingDecision.status` | `pending` |

不得用空字符串同时表示“未知”和“没有该字段”；未知字段统一使用 `null`，全对象未形成结论使用 `pending`。

## 4. 数据读写边界

| 数据 | 读 | 写 | 持久化 |
|---|---|---|---|
| 路线/行程/TODO | 页面导入静态数据 | 代码提交更新 | 静态文件 |
| 车票/酒店订单 | 人查看官方渠道 | 人不写入仓库敏感信息 | 官方平台 |
| 旅费记录 | `useTripExpenses` | 用户在旅费簿添加/删除 | 当前浏览器 `localStorage` |

旅费 `localStorage` 键：

```text
our-travel-folder:expenses:v1:jiangxi-2027
```

它不是路线数据源，不能用于判断车票或酒店是否已订。

## 5. 校验与错误

由于没有 HTTP 层，使用编译和数据断言替代接口错误：

| 检查 | 方式 | 失败表现 |
|---|---|---|
| TypeScript 类型 | `npm run typecheck` | 构建前直接失败 |
| Vue 模板/构建 | `npm run build` | Vite 构建失败 |
| 路线顺序 | 源码/页面检查 | 缺少景德镇或顺序错误 |
| 数据完整性 | 浏览器/源码检查 | 缺字段、空数组、状态不一致 |
| 页面路由 | Hash 直接访问 | 出现兜底重定向或空白 |
| 本地存储 | 浏览器刷新/新增/删除 | 记录丢失或 JSON 解析异常 |

## 6. 非目标

- 不提供 HTTP `GET /jiangxi-route`；
- 不提供票务搜索或价格接口；
- 不设置统一响应 `Result`；
- 不增加 API 权限、token、spaceId；
- 不把官方页面 HTML 抓取进静态源；
- 不在页面加载时向第三方发送请求。
