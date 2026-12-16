export interface RouteStop {
  id: 'shangrao' | 'nanchang'
  name: string
  range: string
  kicker: string
  summary: string
  glyph: string
  status: 'fixed' | 'station-pending'
  statusLabel: string
  points: string[]
}

export interface ItineraryDay {
  date: string
  weekday: string
  kicker: string
  title: string
  note: string
  state: string
  tone: 'arrival' | 'focus' | 'transfer' | 'return'
}

export interface TodoItem {
  id: string
  priority: 'P0' | 'P1' | 'P2'
  title: string
  detail: string
}

export const outboundTrain = {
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

export const jiangxiRouteStops: RouteStop[] = [
  {
    id: 'shangrao',
    name: '上饶',
    range: '12.31 夜 — 01.03 早',
    kicker: '第一站 · 葛仙村与市区',
    summary: '12 月 31 日 20:00 从深圳站坐 D22 出发，次日 07:34 到上饶；葛仙村日游后返回上饶市区，1 月 1 日、2 日连住两晚。',
    glyph: '饶',
    status: 'fixed',
    statusLabel: '已定 · 待购票',
    points: [
      'D22 · 20:00 深圳站出发',
      '01.01 07:34 到上饶站',
      '01.01 葛仙村日游 · 返回上饶市区',
      '01.01—02 连住上饶市区 · 酒店待定',
      '01.03 早上去南昌',
    ],
  },
  {
    id: 'nanchang',
    name: '南昌',
    range: '01.03 — 01.04',
    kicker: '第二站 · 城市跨年收尾',
    summary: '1 月 3 日早上坐高铁到南昌，最后一天下午返深；上饶到南昌与返深尽量使用同一个车站。',
    glyph: '昌',
    status: 'station-pending',
    statusLabel: '同站待确认',
    points: ['01.03 早上高铁到南昌', '上饶→南昌与返深尽量同站', '01.04 下午返深'],
  },
]

export const jiangxiItineraryDays: ItineraryDay[] = [
  {
    date: '12.31',
    weekday: 'THU',
    kicker: '出发',
    title: 'D22 深圳 → 上饶',
    note: '20:00 从深圳站出发，次日 07:34 到上饶站；一等卧上铺 ¥410，下铺 ¥464，车票待购。',
    state: '方案已选 · 待购票',
    tone: 'arrival',
  },
  {
    date: '01.01',
    weekday: 'FRI',
    kicker: '上饶 · 第一天',
    title: '葛仙村日游',
    note: '07:34 抵达上饶后寄存行李并前往葛仙村，入园慢逛；傍晚返回上饶市区，从今晚起连住两晚。',
    state: '夜宿上饶市区 · 酒店待定',
    tone: 'focus',
  },
  {
    date: '01.02',
    weekday: 'SAT',
    kicker: '上饶 · 第二天',
    title: '上饶市区慢游',
    note: '留在上饶市区慢慢逛，不换酒店、不赶夜车；具体游玩区域与酒店位置一起确认。',
    state: '夜宿上饶市区 · 连住',
    tone: 'focus',
  },
  {
    date: '01.03',
    weekday: 'SUN',
    kicker: '南昌 · 第一天',
    title: '早上去南昌',
    note: '早上从上饶坐高铁去南昌，到达后只安排一个主区域；今晚住南昌，酒店位置待定，优先与返深同站。',
    state: '夜宿南昌 · 地点待定',
    tone: 'transfer',
  },
  {
    date: '01.04',
    weekday: 'MON',
    kicker: '返程',
    title: '南昌 → 深圳',
    note: '上午留给住处附近或临时补漏，下午从南昌坐高铁返回深圳；返程车次待订票。',
    state: '路线已定 · 待订票',
    tone: 'return',
  },
]

export const transferDecision = {
  route: '上饶 → 南昌',
  kicker: '方案 B 已选',
  marker: '定',
  summary: '1 月 1 日、2 日都住上饶市区，不换酒店；1 月 3 日早上坐高铁去南昌，当晚住南昌。',
  choice: {
    label: '方案 B',
    title: '01.03 早上出发',
    note: '1 月 2 日晚留在上饶，不赶夜车；1 月 3 日早高铁去南昌。',
  },
  todoTitle: '南昌同站待确认',
  todo: '先找上饶 → 南昌与南昌 → 深圳共同使用的到发站；目前先比较南昌西与南昌东，再结合酒店位置决定。',
}

export const jiangxiTodos: TodoItem[] = [
  {
    id: 'train-ticket',
    priority: 'P0',
    title: 'D22 车票',
    detail: '确认 12 月 31 日 D22 一等卧余票，在 ¥410 上铺和 ¥464 下铺之间选择，两人尽量安排在同一包厢。',
  },
  {
    id: 'nanchang-station',
    priority: 'P0',
    title: '南昌同站',
    detail: '上饶 → 南昌与南昌 → 深圳尽量同站；先比较南昌西、南昌东的实际车次，再结合酒店位置决定。',
  },
  {
    id: 'return-train',
    priority: 'P0',
    title: '南昌返深高铁',
    detail: '确认 1 月 4 日下午的返深车次、发车站和到深圳时间，并给市区到高铁站留足时间。',
  },
  {
    id: 'stays',
    priority: 'P0',
    title: '两段住宿',
    detail: '1 月 1—2 日连住上饶市区，1 月 3 日住南昌；两处具体位置都待定，优先可退改并确认夜间入住规则。',
  },
  {
    id: 'gexiancun',
    priority: 'P1',
    title: '葛仙村交通与预约',
    detail: '确认上饶市区住处到葛仙村怎么走、行李寄存、门票预约和元旦开放时间；1 月 1 日当天往返上饶市区。',
  },
  {
    id: 'shangrao-plan',
    priority: 'P1',
    title: '上饶市区范围',
    detail: '确定上饶市区两晚酒店位置和 1 月 2 日游玩范围，兼顾吃饭、散步、葛仙村往返和第二天早上去高铁站。',
  },
  {
    id: 'nanchang-plan',
    priority: 'P1',
    title: '南昌两天主区域',
    detail: '1 月 3 日到达后只选一个主区域；1 月 4 日上午留在住处附近，避免影响下午返程。',
  },
  {
    id: 'weather',
    priority: 'P2',
    title: '天气与冬季装备',
    detail: '出发前看葛仙村、上饶和南昌天气，准备保暖、防滑、雨具及夜车过夜用品。',
  },
  {
    id: 'budget-food',
    priority: 'P2',
    title: '预算与餐饮',
    detail: '确定两人总预算、酒店标准和想吃的当地食物；菜单与具体餐厅可以临近出发再补。',
  },
  {
    id: 'backup',
    priority: 'P2',
    title: '延误与退改预案',
    detail: '保留车次延误、临时改签和酒店退改的备用方案；元旦期间尽量不把行程排得过满。',
  },
]
