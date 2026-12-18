export interface RouteStop {
  id: 'nanchang' | 'jingdezhen'
  name: string
  range: string
  kicker: string
  summary: string
  glyph: string
  status: 'confirmed' | 'pending'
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
  stops?: ItineraryStop[]
}

export interface PhotoSpot {
  name: string
  shot: string
  lens: string
  access: string
  status: 'ready' | 'verify'
}

export interface ItineraryStop {
  time: string
  duration: string
  name: string
  transport?: string
  note?: string
  reservation?: string
  photoSpots: PhotoSpot[]
}

export interface TodoItem {
  id: string
  priority: 'P0' | 'P1' | 'P2'
  title: string
  detail: string
}

export const outboundTrain = {
  departureTime: '08:35',
  departureStation: '深圳北',
  arrivalTime: '12:15',
  arrivalStation: '南昌东',
  seat: '二等座',
  pricePerPerson: 440,
  totalPrice: 880,
  state: '已出票',
  rebookTarget: {
    departureTime: '06:55',
    arrivalTime: '10:33',
    pricePerPerson: 390,
    totalPrice: 780,
    savings: 100,
    state: '改签候补中',
  },
}

export const jiangxiRouteStops: RouteStop[] = [
  {
    id: 'nanchang',
    name: '南昌',
    range: '01.01 — 01.03 早',
    kicker: '第一站 · 两晚城市漫游',
    summary:
      '1 月 1 日从深圳北坐动车到南昌东，入住青山湖区的酒店，连续两晚不换住处；1 月 1 日、2 日留给南昌市区，1 月 3 日一早转场景德镇。',
    glyph: '昌',
    status: 'confirmed',
    statusLabel: '车票 + 酒店已确认',
    points: [
      '去程已出票 · 08:35 → 12:15',
      '改签候补中 · 06:55 → 10:33，两人可省 ¥100',
      '如家派柏·云酒店 · 2 晚 ¥362',
      '01.01—02 南昌市区游玩',
      '01.03 早 南昌东 → 景德镇北',
    ],
  },
  {
    id: 'jingdezhen',
    name: '景德镇',
    range: '01.03 一日往返',
    kicker: '第二站 · 瓷器与茶香',
    summary:
      '1 月 3 日 07:08 从南昌东出发，07:50 到景德镇北；先寄存行李，再用一天看瓷器和街区，18:39 从景德镇北返深。',
    glyph: '瓷',
    status: 'pending',
    statusLabel: '12.20 开售 · 待购票',
    points: [
      '南昌东 07:08 → 景德镇北 07:50',
      '二等座参考价 ¥38 / 人',
      '到达后先寄存行李，轻装游玩',
      '景德镇北 18:39 → 深圳北 22:54',
      '返程参考价 ¥534 起 / 人',
    ],
  },
]

export const jiangxiItineraryDays: ItineraryDay[] = [
  {
    date: '01.01',
    weekday: 'FRI',
    kicker: '南昌 · 第一天',
    title: '深圳北 → 南昌东',
    note:
      '08:35 从深圳北出发，12:15 到南昌东；先到酒店放行李，再挑一个主区域慢逛。当前去程已出票，06:55 的 ¥390 车次只是改签候补目标。',
    state: '已出票 · 酒店 2 晚已订',
    tone: 'arrival',
  },
  {
    date: '01.02',
    weekday: 'SAT',
    kicker: '南昌 · 第二天',
    title: '滕王阁 → 万寿宫 → 八一广场',
    note:
      '把南昌最出片的机位串成一条步行 + 短途打车路线：上午滕王阁和万寿宫，下午八一起义纪念馆、江西省美术馆到八一广场。珠宝街只顺路停留，不为了打卡把节奏赶乱。',
    state: '路线已排 · 3 项预约/进入待确认',
    tone: 'focus',
    stops: [
      {
        time: '08:15',
        duration: '约 30 分钟',
        name: '酒店出发 · 去滕王阁北园',
        transport: '酒店 → 滕王阁北园 · 建议打车，约 20—30 分钟',
        note: '先吃早餐再出发。到北园后从园林一侧往主楼走，给第一站留出完整拍照时间。',
        photoSpots: [],
      },
      {
        time: '08:45',
        duration: '约 1 小时 15 分',
        name: '滕王阁北园',
        note: '免费园林视角先拍一组；如果当天人多，人物照优先拍近景，楼阁全景留到 7F 露台补。',
        photoSpots: [
          {
            name: '北园 · 楼阁与园林全景',
            shot: '在园内用滕王阁做主体，借前景园林和屋檐形成层次；先拍完整楼阁，再走近拍人物与飞檐。',
            lens: '1× / 2×',
            access: '免费机位',
            status: 'ready',
          },
        ],
      },
      {
        time: '10:00',
        duration: '约 25 分钟',
        name: '希江悦酒店 7F 露台',
        note: '从滕王阁对面街区找入口，坐电梯到 7 楼露台。机位很好，但非住客是否可进入没有明确答复，出发前先电话确认。',
        reservation: '进入条件待确认：酒店全名、榕门路门牌及非住客上楼规则，出发前电话复核。',
        photoSpots: [
          {
            name: '7F 露台 · 红灯笼与赣江',
            shot: '站在露台正对滕王阁，人物放在左前景，楼阁居中偏左；手机切到约 5×，让红灯笼、赣江和城市天际线一起入画。',
            lens: '约 5×',
            access: '非住客能否上楼待确认',
            status: 'verify',
          },
        ],
      },
      {
        time: '10:40',
        duration: '约 1 小时 20 分',
        name: '万寿宫历史文化街区',
        transport: '滕王阁 → 万寿宫 · 打车约 10 分钟',
        note: '先拍两个固定机位，再看现场有没有拓“福”体验。活动不是每天都有，遇到再玩，不把它当成必须完成的任务。',
        photoSpots: [
          {
            name: '蓝底花艺“南昌”墙',
            shot: '横构图，人物站在字样右侧，画面下方保留完整 NANCHANG；让花艺和街巷一起入镜。',
            lens: '1×',
            access: '免费 · 街区内机位',
            status: 'ready',
          },
          {
            name: '南昌方言拼贴墙',
            shot: '正对墙面拍半身或合照，让红色“南昌”落在画面中心；方言字样尽量保留在人物两侧。',
            lens: '1×',
            access: '免费 · 街区内机位',
            status: 'ready',
          },
        ],
      },
      {
        time: '12:00',
        duration: '顺路约 35 分钟',
        name: '珠宝街',
        note: '从万寿宫出来顺路看一眼即可。入口拱门适合街拍，里面的小吃按排队情况随缘买，不建议专程绕路。',
        photoSpots: [
          {
            name: '珠宝街入口拱门',
            shot: '从街口对拍“珠宝街 / 市井”拱门，等人物走进画面再按快门；再补一张有摊位和行人的街景。',
            lens: '1×',
            access: '顺路 5 分钟 · 不必专程',
            status: 'ready',
          },
        ],
      },
      {
        time: '12:35',
        duration: '约 55 分钟',
        name: '午餐机动',
        note: '优先在万寿宫或下一站八一起义纪念馆附近解决，不把餐厅锁死；按排队和当天体感临时选。',
        photoSpots: [],
      },
      {
        time: '13:30',
        duration: '约 1 小时 30 分',
        name: '八一起义纪念馆',
        note: '元旦假期人流量会明显增加，入口馆名墙拍照要等空档；馆内参观以当天开放范围和预约时段为准。',
        reservation: '需提前预约，并复核 1 月 2 日元旦开放时间、停止入馆时间和身份证要求。',
        photoSpots: [
          {
            name: '纪念馆入口 · 红色馆名墙',
            shot: '让红色馆名完整露出，人物站左侧留白；排队人多时用 2× 压缩画面，避开杂乱前景。',
            lens: '1× / 2×',
            access: '需预约 · 开放时间待复核',
            status: 'verify',
          },
        ],
      },
      {
        time: '15:15',
        duration: '约 1 小时',
        name: '江西省美术馆',
        transport: '八一起义纪念馆 → 江西省美术馆 · 打车或地铁，约 15—20 分钟',
        note: '即使来不及进馆，也保留外立面和台阶拍照。若展览和预约都合适，再安排进馆看展。',
        reservation: '复核元旦开放、预约方式和最后一轮入馆时间；不进馆也保留外观机位。',
        photoSpots: [
          {
            name: '美术馆外立面 · 台阶引导线',
            shot: '从八一广场地铁 3 号口或广场侧拍完整立面，借台阶做引导线；人物站在台阶中轴附近拍一张竖构图。',
            lens: '1× / 0.5×',
            access: '外观免费 · 入馆预约待确认',
            status: 'verify',
          },
        ],
      },
      {
        time: '16:20',
        duration: '约 1 小时',
        name: '八一广场 · 八一起义纪念塔',
        note: '把傍晚最好的光线留给广场。先拍大台阶和纪念塔，再回望美术馆，最后视体力决定是否等亮灯。',
        photoSpots: [
          {
            name: '纪念塔大台阶 · 仰拍',
            shot: '从台阶底部仰拍纪念塔，人物走到台阶中段时再按快门；手机稍微压低机位，竖构图更有纪念感。',
            lens: '1× / 0.5×',
            access: '免费 · 广场机位',
            status: 'ready',
          },
          {
            name: '广场回望 · 美术馆同框',
            shot: '从纪念塔或广场一侧回望美术馆，把城市楼群一起带入；下午侧光时建筑轮廓更清楚。',
            lens: '1× / 2×',
            access: '免费 · 广场机位',
            status: 'ready',
          },
        ],
      },
      {
        time: '17:20',
        duration: '晚上机动',
        name: '晚餐 · 返回酒店',
        note: '不再追加景点。根据当天步数决定在广场附近吃饭还是回青山湖区，给第二天 07:08 的早班车留足睡眠。',
        photoSpots: [],
      },
    ],
  },
  {
    date: '01.03',
    weekday: 'SUN',
    kicker: '景德镇 · 返程',
    title: '早去景德镇，晚上回深圳',
    note:
      '07:08 从南昌东坐高铁到景德镇北，寄存行李后游玩一天；18:39 从景德镇北返深，22:54 到深圳北。两段车票 12 月 20 日开售。',
    state: '待购票 · 12.20 开售',
    tone: 'return',
  },
]

export const transferDecision = {
  route: '南昌 → 景德镇 → 深圳',
  kicker: '三日路线已定',
  marker: '定',
  summary:
    '1 月 1 日、2 日都在南昌，酒店两晚不换；1 月 3 日早班高铁去景德镇，行李寄存在车站或市区寄存点，晚上直接返深。',
  choice: {
    label: '01.03',
    title: '早去景德镇，晚上返深',
    note:
      '07:08 南昌东出发，07:50 到景德镇北；18:39 从景德镇北返深。早班车建议提前预约酒店到南昌东的用车。',
  },
  todoTitle: '12 月 20 日开售提醒',
  todo:
    '开售后同时购买南昌东 → 景德镇北、景德镇北 → 深圳北两段票；再确认行李寄存点、营业时间和取行李时间。',
}

export const jiangxiTodos: TodoItem[] = [
  {
    id: 'outbound-rebook',
    priority: 'P0',
    title: '去程改签结果',
    detail:
      '当前 08:35 去程已经出票；06:55 / ¥390 是候补改签目标，成功后再替换确认票和费用，未成功前保留原票。',
  },
  {
    id: 'jan3-trains',
    priority: 'P0',
    title: '1 月 3 日两段车票',
    detail:
      '12 月 20 日开售后购买南昌东 → 景德镇北、景德镇北 → 深圳北两段票，并复核车次、时刻和到发站。',
  },
  {
    id: 'luggage',
    priority: 'P0',
    title: '景德镇行李寄存',
    detail:
      '确认景德镇北站或市区寄存点的位置、营业时间、收费和取件时间，保证晚上返程前能从容取行李。',
  },
  {
    id: 'early-transfer',
    priority: 'P1',
    title: '南昌酒店 → 南昌东',
    detail:
      '1 月 3 日 07:08 发车，提前确认酒店到南昌东的清晨用车时间，尽量预约网约车，避免临时打不到车。',
  },
  {
    id: 'nanchang-plan',
    priority: 'P1',
    title: '1 月 2 日场馆预约',
    detail:
      '确认八一起义纪念馆、江西省美术馆在元旦假期的开放时间、预约入口、停止入馆时间和身份证要求；时间冲突时优先保留外观机位。',
  },
  {
    id: 'nanchang-photo-access',
    priority: 'P1',
    title: '滕王阁 7F 机位进入条件',
    detail:
      '核实“希江悦酒店（南昌滕王阁店）”全名和榕门路门牌，电话确认非住客能否乘电梯上 7 楼露台；若不能进入，改用滕王阁北园机位。',
  },
  {
    id: 'jingdezhen-plan',
    priority: 'P1',
    title: '景德镇一日范围',
    detail:
      '围绕瓷器、陶溪川或博物馆选一个主方向，控制移动距离，确保能按时回景德镇北取行李并返深。',
  },
  {
    id: 'weather',
    priority: 'P2',
    title: '天气与冬季装备',
    detail:
      '出发前查看南昌、景德镇天气，准备保暖、雨具和舒适步行鞋；早班车当天尤其注意低温。',
  },
  {
    id: 'budget-food',
    priority: 'P2',
    title: '预算与餐饮',
    detail:
      '确定两人总预算和想吃的当地食物；餐厅可以临近出发再补，不把行程排得过满。',
  },
  {
    id: 'backup',
    priority: 'P2',
    title: '延误与退改预案',
    detail:
      '保留车次延误、临时改签和酒店退改的备用方案；返程当天预留取行李和进站时间。',
  },
]
