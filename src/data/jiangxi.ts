import type { AmapRouteTarget } from '../utils/amap'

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
  tone: 'arrival' | 'focus' | 'transfer' | 'return'
  stops?: ItineraryStop[]
}

export interface PhotoSpot {
  name: string
  shot: string
  lens: string
}

export interface FoodImage {
  src: string
  label: string
  kind: '门头' | '菜单' | '招牌菜' | '点单参考'
  alt: string
}

export interface FoodPlace {
  name: string
  area: string
  kind: string
  note: string
  images?: FoodImage[]
}

export interface ItineraryStop {
  time: string
  duration: string
  name: string
  transport?: string
  note?: string
  map?: AmapRouteTarget
  photoSpots: PhotoSpot[]
  foodSpots?: FoodPlace[]
}

export interface TodoItem {
  id: string
  priority: 'P0' | 'P1' | 'P2'
  title: string
  detail: string
}

const foodImage = (
  file: string,
  label: string,
  kind: FoodImage['kind'],
  alt: string,
): FoodImage => ({
  src: `${import.meta.env.BASE_URL}food/nanchang-2027/${file}`,
  label,
  kind,
  alt,
})

const nanchangFoodImages = {
  youyuan: [
    foodImage('youyuan-storefront.jpg', '夜间门头', '门头', '友缘厨房总店夜间门头'),
    foodImage('youyuan-dish-01.jpg', '招牌鸡爪', '招牌菜', '友缘厨房招牌鸡爪'),
    foodImage('youyuan-dish-02.jpg', '一桌家常菜', '招牌菜', '友缘厨房的一桌家常菜'),
  ],
  jiehui: [
    foodImage('jiehui-storefront.jpg', '街边门头', '门头', '洁惠餐馆街边门头'),
    foodImage('jiehui-menu-01.jpg', '菜单价目 1', '菜单', '洁惠餐馆菜单价目第一页'),
    foodImage('jiehui-menu-02.jpg', '菜单价目 2', '菜单', '洁惠餐馆菜单价目第二页'),
    foodImage('jiehui-dish.jpg', '家常小炒', '招牌菜', '洁惠餐馆的家常小炒'),
  ],
  wenwu: [
    foodImage('wenwu-menu.jpg', '午市价目牌', '菜单', '文武酒家午市价目牌'),
    foodImage('wenwu-dish.jpg', '家常赣菜', '招牌菜', '文武酒家的家常赣菜'),
  ],
  baiwei: [
    foodImage('baiwei-dish.jpg', '南昌水煮', '招牌菜', '百味水煮的一碗南昌水煮'),
  ],
  laowu: [
    foodImage('laowu-menu.jpg', '拌粉与汤价目', '菜单', '老五汤店拌粉和瓦罐汤价目牌'),
    foodImage('laowu-dish.jpg', '拌粉与瓦罐汤', '招牌菜', '老五汤店的拌粉和瓦罐汤'),
  ],
  raopinfa: [
    foodImage('raopinfa-dish.jpg', '辣味烧菜', '招牌菜', '饶品富牛魔王的辣味烧菜'),
    foodImage(
      'raopinfa-receipt-reference.jpg',
      '广场东路店小票 · 仅作参考',
      '点单参考',
      '饶品富牛魔王广场东路店点单小票参考',
    ),
  ],
  ganliji: [
    foodImage('ganliji-storefront.jpg', '街边门头', '门头', '赣李记李师傅家乡菜馆门头'),
    foodImage('ganliji-menu.jpg', '黑板菜单', '菜单', '赣李记李师傅家乡菜馆黑板菜单'),
    foodImage('ganliji-dish.jpg', '一桌家常菜', '招牌菜', '赣李记李师傅家乡菜馆的一桌家常菜'),
  ],
}

export const outboundTrain = {
  trainNumber: 'T698',
  departureTime: '08:35',
  departureStation: '深圳北',
  arrivalTime: '12:15',
  arrivalStation: '南昌东',
  seat: '二等座',
  pricePerPerson: 440,
  totalPrice: 880,
  state: '已出票',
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
      '去程 T698 · 08:35 → 12:15 · 二等座',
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
      '1 月 3 日 07:08 从南昌东出发，07:50 到景德镇北；行李已约存知己，18:56 坐车返深，需在车上补票续乘至深圳北。',
    glyph: '瓷',
    status: 'pending',
    statusLabel: '车票已购 · 返程需补票',
    points: [
      '南昌东 07:08 → 景德镇北 07:50 · ¥52 / 人',
      '存知己寄存已预约 · ¥10 / 天',
      '景德镇北 18:56 → 鄱阳 · 二等座 ¥37 / 人',
      '到鄱阳后补票续乘 · 无座并听从列车员安排',
      '目标深圳北下车 · 到站时刻待回填',
    ],
  },
]

export const jiangxiItineraryDays: ItineraryDay[] = [
  {
    date: '01.01',
    weekday: '周五',
    kicker: '南昌',
    title: '从深圳到南昌',
    note: '到达后先放行李；午餐和晚餐都以蛤蟆街（豫章后街）为锚点，下午去省博和赣江边拍机位。',
    tone: 'arrival',
    stops: [
      {
        time: '12:15',
        duration: '约 45 分钟',
        name: '抵达南昌东 · 去酒店',
        transport: '地铁或打车前往青山湖万达',
        note: '先办理入住；房间还没准备好就先寄存行李。',
        photoSpots: [],
      },
      {
        time: '13:00',
        duration: '约 50 分钟',
        name: '酒店安顿 · 午餐机动',
        transport: '首选蛤蟆街；太饿就先在酒店附近吃',
        note: '午餐锚点放在蛤蟆街（豫章后街）。如果到站后太饿，就在酒店附近先垫一口，不为赶路硬撑。',
        photoSpots: [],
        foodSpots: [
          {
            name: '友缘厨房（总店）',
            area: '叠山路巷内',
            kind: '赣菜 / 正餐',
            note: '蛤蟆街、大士院老城片区的正餐候选，适合两个人坐下来吃一顿。',
            images: nanchangFoodImages.youyuan,
          },
          {
            name: '洁惠餐馆（裘家厂住宅区店）',
            area: '裘家厂 / 东万宜巷',
            kind: '家常赣菜 / 正餐',
            note: '老牌家常赣菜，和蛤蟆街同属老城片区；按排队情况决定。',
            images: nanchangFoodImages.jiehui,
          },
          {
            name: '细英水酒店（大士院住宅店）',
            area: '大士院住宅区',
            kind: '自酿水酒 / 小菜',
            note: '更适合饭后浅尝，不建议空腹当正餐主选；度数未知，少量喝。',
          },
        ],
      },
      {
        time: '13:50',
        duration: '约 40 分钟',
        name: '池漾甜汤',
        transport: '酒店 → 最近门店',
        note: '只有顺路才去；午餐吃太饱或排队太久，就直接去省博。',
        photoSpots: [],
      },
      {
        time: '14:40',
        duration: '约 1 小时 40 分',
        name: '江西省博物馆',
        transport: '建议打车，预留安检时间',
        note: '已预约 1 月 1 日下午场；先看 3F 的 5-6 号厅，再去 4F 10 号厅看追梦，最后逛 1F 文创。',
        map: {
          coordinate: '115.8818166,28.7059124',
          label: '江西省博物馆',
          shortLabel: '省博',
          mode: 'bus',
          overview: true,
        },
        photoSpots: [],
      },
      {
        time: '16:30',
        duration: '约 45 分钟',
        name: '南昌之星摩天轮广场',
        transport: '省博 → 摩天轮广场，地铁优先',
        note: '拍摩天轮外观和两人合照，不把排队乘坐列入必做。',
        map: {
          coordinate: '115.8507620,28.6560796',
          label: '南昌之星摩天轮',
          shortLabel: '摩天轮',
          mode: 'bus',
          overview: true,
        },
        photoSpots: [
          {
            name: '摩天轮广场 · 无遮挡合照',
            shot: '用 0.5× 或 1× 收进完整摩天轮，人物放在画面下三分之一。',
            lens: '0.5× / 1×',
          },
        ],
      },
      {
        time: '17:20',
        duration: '约 40 分钟',
        name: '南昌西站旁 · 青花瓷建筑',
        transport: '摩天轮广场 → 国博站附近，地铁优先',
        note: '拍蓝白纹样和建筑弧面，不安排进馆。',
        map: {
          coordinate: '115.7960363,28.6042967',
          label: '南昌绿地国际博览中心',
          shortLabel: '青花瓷',
          mode: 'bus',
          overview: true,
        },
        photoSpots: [
          {
            name: '青花瓷建筑 · 蓝白纹样',
            shot: '近拍人物与墙面纹样，再退远带到完整弧面；浅色衣服更显干净。',
            lens: '0.5× / 1×',
          },
        ],
      },
      {
        time: '18:10',
        duration: '约 30-40 分钟',
        name: '国博站 → 蛤蟆街（豫章后街）',
        transport: '地铁回老城，必要时打车',
        note: '晚餐仍回蛤蟆街吃，不把晚饭留在酒店附近。',
        map: {
          coordinate: '115.8883262,28.6855510',
          label: '蛤蟆街（豫章后街）',
          shortLabel: '蛤蟆街',
          mode: 'bus',
        },
        photoSpots: [],
      },
      {
        time: '19:00',
        duration: '约 1 小时 30 分',
        name: '蛤蟆街 · 晚餐',
        transport: '豫章后街周边步行',
        note: '按排队和饥饿程度选一家正餐；细英水酒店只作为饭后浅尝，吃完回酒店。',
        map: {
          coordinate: '115.8883262,28.6855510',
          label: '蛤蟆街（豫章后街）',
          shortLabel: '蛤蟆街',
          mode: 'bus',
          overview: true,
        },
        photoSpots: [],
        foodSpots: [
          {
            name: '友缘厨房（总店）',
            area: '叠山路巷内',
            kind: '赣菜 / 正餐',
            note: '适合这一餐坐下来吃家常菜；从蛤蟆街片区步行或短打车。',
            images: nanchangFoodImages.youyuan,
          },
          {
            name: '洁惠餐馆（裘家厂住宅区店）',
            area: '裘家厂 / 东万宜巷',
            kind: '家常赣菜 / 正餐',
            note: '老牌家常赣菜，适合晚餐正餐；先看排队，不硬等。',
            images: nanchangFoodImages.jiehui,
          },
          {
            name: '细英水酒店（大士院住宅店）',
            area: '大士院住宅区',
            kind: '自酿水酒 / 小菜',
            note: '饭后想体验老南昌市井气再来，少量浅尝，不作为正餐。',
          },
        ],
      },
    ],
  },
  {
    date: '01.02',
    weekday: '周六',
    kicker: '南昌',
    title: '滕王阁与老城',
    note: '早上先去大士院吃早餐，白天从滕王阁走到八一广场，午餐放在珠宝街，晚上去羊子街收尾。',
    tone: 'focus',
    stops: [
      {
        time: '07:20',
        duration: '约 25 分钟',
        name: '酒店出发 · 去大士院',
        transport: '地铁优先，约 30 分钟；赶时间再打车',
        note: '早餐放在大士院，吃饱后再去滕王阁，不先在酒店附近解决。',
        photoSpots: [],
      },
      {
        time: '07:55',
        duration: '约 45 分钟',
        name: '大士院美食街区 · 早餐',
        transport: '吃完步行或短打车去滕王阁北园',
        note: '大士院早餐选择很多，到现场看心情吃，不锁定具体店铺。',
        map: {
          coordinate: '115.8848007,28.6857393',
          label: '大士院美食街区',
          shortLabel: '大士院',
          mode: 'bus',
          overview: true,
        },
        photoSpots: [],
      },
      {
        time: '08:50',
        duration: '约 1 小时 15 分',
        name: '滕王阁北园',
        note: '先拍园林视角，再往主楼走。',
        map: {
          coordinate: '115.8777692,28.6733605',
          label: '滕王阁北园',
          shortLabel: '滕王阁',
          mode: 'walk',
          overview: true,
        },
        photoSpots: [
          {
            name: '北园 · 楼阁与园林全景',
            shot: '借园林和屋檐做前景，先拍完整楼阁，再走近拍人物与飞檐。',
            lens: '1× / 2×',
          },
        ],
      },
      {
        time: '10:15',
        duration: '约 25 分钟',
        name: '希江悦酒店 7F 露台',
        note: '从对面街区坐电梯上 7 楼，现场以酒店规定为准。',
        photoSpots: [
          {
            name: '7F 露台 · 红灯笼与赣江',
            shot: '人物放左前景，楼阁居中偏左，用约 5× 把红灯笼、赣江和城市天际线一起入画。',
            lens: '约 5×',
          },
        ],
      },
      {
        time: '10:50',
        duration: '约 1 小时 20 分',
        name: '万寿宫历史文化街区',
        transport: '滕王阁 → 万寿宫，步行约 15 分钟',
        note: '先拍南昌墙，再看街区里有没有拓福活动。',
        map: {
          coordinate: '115.8871549,28.6738289',
          label: '万寿宫历史文化街区',
          shortLabel: '万寿宫',
          mode: 'walk',
          overview: true,
        },
        photoSpots: [
          {
            name: '蓝底花艺南昌墙',
            shot: '横构图，人物站右侧，画面下方保留完整 NANCHANG。',
            lens: '1×',
          },
          {
            name: '南昌方言拼贴墙',
            shot: '正对墙面拍半身或合照，让红色南昌落在画面中心。',
            lens: '1×',
          },
        ],
      },
      {
        time: '12:15',
        duration: '顺路约 35 分钟',
        name: '珠宝街',
        note: '从万寿宫顺路看一眼，不专程绕路；这里也接午餐。',
        map: {
          coordinate: '115.8902805,28.6725928',
          label: '珠宝街',
          shortLabel: '珠宝街',
          mode: 'walk',
        },
        photoSpots: [
          {
            name: '珠宝街入口拱门',
            shot: '从街口对拍拱门，等人物走进画面再按快门。',
            lens: '1×',
          },
        ],
      },
      {
        time: '12:50',
        duration: '约 55 分钟',
        name: '珠宝街周边 · 午餐',
        transport: '万寿宫步行可达；不再为餐厅跨区',
        note: '这一餐就在珠宝街、万寿宫和八一馆周边解决，按排队情况选一家。',
        photoSpots: [],
        foodSpots: [
          {
            name: '文武酒家（付家坡小区店）',
            area: '八一馆地铁站附近',
            kind: '家常赣菜 / 正餐',
            note: '适合坐下来吃正餐，饭后直接去八一起义纪念馆。',
            images: nanchangFoodImages.wenwu,
          },
          {
            name: '百味水煮',
            area: '东上谕亭街',
            kind: '南昌水煮 / 小吃',
            note: '适合两人分食一份再继续走，不要把它当普通麻辣烫。',
            images: nanchangFoodImages.baiwei,
          },
          {
            name: '老五汤店（广润门住宅小区店）',
            area: '孺子路 / 船山路',
            kind: '拌粉 / 瓦罐汤',
            note: '轻量午餐首选，注意核对你给的是广润门店。',
            images: nanchangFoodImages.laowu,
          },
          {
            name: '饶品富牛魔王辣味烧菜馆（船山路总店）',
            area: '船山路',
            kind: '辣味烧菜 / 正餐',
            note: '鸡爪夯是重点；口味偏重，适合不赶时间的一顿。',
            images: nanchangFoodImages.raopinfa,
          },
          {
            name: '下午1点半',
            area: '船山路 387 号',
            kind: '肉饼 / 下午加餐',
            note: '适合午餐后顺路加餐，不把它当正餐。',
          },
          {
            name: '直冲巷无矾油条店',
            area: '广润门',
            kind: '油条 / 早餐',
            note: '本质是早餐店，午饭时段是否营业必须再查。',
          },
          {
            name: '直属昌大南号（八一馆总店）',
            area: '胜利路步行街 / 铁街',
            kind: '江西特产 / 伴手礼',
            note: '午饭后去八一馆前可顺路看看手撕酱鸭等特产，不是正餐。',
          },
        ],
      },
      {
        time: '13:50',
        duration: '约 1 小时 30 分',
        name: '八一起义纪念馆',
        note: '重点拍入口红色馆名墙；这一轮只看外观，不安排进馆。',
        map: {
          coordinate: '115.8894360,28.6748839',
          label: '南昌八一起义纪念馆',
          shortLabel: '八一馆',
          mode: 'walk',
          overview: true,
        },
        photoSpots: [
          {
            name: '纪念馆入口 · 红色馆名墙',
            shot: '让馆名完整露出，人物站左侧留白；人多时用 2× 避开杂乱前景。',
            lens: '1× / 2×',
          },
        ],
      },
      {
        time: '15:30',
        duration: '约 1 小时',
        name: '江西省美术馆',
        transport: '地铁优先，约 20 分钟',
        note: '保留外立面和台阶拍照，这一轮不安排进馆。',
        map: {
          coordinate: '115.9026475,28.6738559',
          label: '江西省美术馆',
          shortLabel: '美术馆',
          mode: 'bus',
        },
        photoSpots: [
          {
            name: '美术馆外立面 · 台阶引导线',
            shot: '从广场侧拍完整立面，借台阶做引导线，人物站在中轴附近。',
            lens: '0.5× / 1×',
          },
        ],
      },
      {
        time: '16:35',
        duration: '约 1 小时',
        name: '八一广场 · 八一起义纪念塔',
        note: '把傍晚光线留给广场，视体力决定是否等亮灯。',
        map: {
          coordinate: '115.9032349,28.6752955',
          label: '八一广场',
          shortLabel: '八一广场',
          mode: 'walk',
          overview: true,
        },
        photoSpots: [
          {
            name: '纪念塔大台阶 · 仰拍',
            shot: '从台阶底部仰拍，人物走到中段时按快门，竖构图更有纪念感。',
            lens: '0.5× / 1×',
          },
          {
            name: '广场回望 · 美术馆同框',
            shot: '从纪念塔一侧回望美术馆，把城市楼群一起带入。',
            lens: '1× / 2×',
          },
        ],
      },
      {
        time: '17:40',
        duration: '约 1 小时 30 分',
        name: '羊子街 · 晚餐收尾',
        transport: '八一广场步行或短打车前往',
        note: '吃完直接回青山湖区休息，不再追加景点，为第二天早班车留睡眠。',
        map: {
          coordinate: '115.8987618,28.6742525',
          label: '羊子街',
          shortLabel: '羊子街',
          mode: 'walk',
          overview: true,
        },
        photoSpots: [],
        foodSpots: [
          {
            name: '赣李记李师傅家乡菜馆',
            area: '金盘路',
            kind: '赣菜 / 土菜',
            note: '离八一广场和羊子街片区近，适合作为晚餐正餐。',
            images: nanchangFoodImages.ganliji,
          },
        ],
      },
    ],
  },
  {
    date: '01.03',
    weekday: '周日',
    kicker: '景德镇',
    title: '景德镇一日，晚上返深',
    note: '早班车去景德镇，行李已约存知己；傍晚取行李后坐 18:56 的车，补票续乘回深圳。',
    tone: 'return',
    stops: [
      {
        time: '07:08',
        duration: '42 分钟',
        name: '南昌东 → 景德镇北',
        note: '07:50 到站，二等座 ¥52 / 人。',
        map: {
          coordinate: '117.2404695,29.3391915',
          label: '景德镇北站',
          shortLabel: '景德镇北',
          mode: 'bus',
          overview: true,
        },
        photoSpots: [],
      },
      {
        time: '08:10',
        duration: '约 20 分钟',
        name: '寄存行李 · 轻装出发',
        note: '存知己已预约，¥10 / 天；1 月 2 日 23:59 前可免费取消。',
        photoSpots: [],
      },
      {
        time: '08:30',
        duration: '约 8 小时',
        name: '景德镇一日',
        note: '以瓷器和街区为主，控制移动范围，下午预留回站时间。',
        map: {
          coordinate: '117.2400225,29.2966900',
          label: '陶溪川文创街区',
          shortLabel: '陶溪川',
          mode: 'bus',
          overview: true,
        },
        photoSpots: [],
      },
      {
        time: '17:50',
        duration: '约 40 分钟',
        name: '回景德镇北 · 取行李',
        note: '18:56 发车，提前回存知己取件、安检和进站。',
        map: {
          coordinate: '117.2404695,29.3391915',
          label: '景德镇北站',
          shortLabel: '返程',
          mode: 'bus',
          overview: true,
        },
        photoSpots: [],
      },
      {
        time: '18:56',
        duration: '补票续乘',
        name: '景德镇北 → 鄱阳 → 深圳北',
        note: '已购至鄱阳的二等座票；过鄱阳前主动找列车员补票，后续无座，是否可续乘以列车现场安排为准。',
        photoSpots: [],
      },
    ],
  },
]

export const transferDecision = {
  route: '南昌 → 景德镇 → 深圳',
  kicker: '三日路线已定',
  marker: '定',
  summary:
    '1 月 1 日、2 日都在南昌，酒店两晚不换；1 月 3 日早班高铁去景德镇，存知己已预约，晚上持短途票补票续乘返深。',
  choice: {
    label: '01.03',
    title: '早去景德镇，补票续乘返深',
    note:
      '07:08 南昌东出发，07:50 到景德镇北；18:56 从景德镇北返深。已购至鄱阳，需在车上补票并听从列车员安排。',
  },
  todoTitle: '返程补票关键提醒',
  todo:
    '上车后尽早找列车员说明续乘深圳北并补票；座位权益到鄱阳为止，后续不要占座，若列车超员需服从现场处置。',
}

export const jiangxiTodos: TodoItem[] = [
  {
    id: 'return-train-details',
    priority: 'P0',
    title: '确认返程票与完整时刻',
    detail:
      '补齐 18:56 的车次号、鄱阳到站和深圳北预计到达时间；同时确认两人的票面和席位，目前只明确看到 05 车 04B。',
  },
  {
    id: 'return-extension',
    priority: 'P0',
    title: '上车办理补票续乘',
    detail:
      '座位权益到鄱阳为止。上车后尽早找列车员补到深圳北，是否可续乘以现场超员管控为准。',
  },
  {
    id: 'early-transfer',
    priority: 'P1',
    title: '预约南昌东清晨用车',
    detail:
      '1 月 3 日 07:08 发车，建议 05:45—05:55 从酒店上车；提前一天确认网约车。',
  },
  {
    id: 'luggage-location',
    priority: 'P1',
    title: '补全存知己寄存信息',
    detail:
      '记下景德镇北站具体存取位置、营业时间和最晚取件时间；¥10/天是否已支付也需确认。',
  },
  {
    id: 'museum-entry',
    priority: 'P2',
    title: '江西省博物馆入馆',
    detail:
      '1 月 1 日下午场已预约；出发前补记具体时段，带好身份证，并按预约时间提前到馆。',
  },
  {
    id: 'nanchang-photo-access',
    priority: 'P2',
    title: '滕王阁 7F 机位进入条件',
    detail:
      '核实希江悦酒店全名、门牌和非住客上楼规则；不能进入时改用滕王阁北园机位。',
  },
  {
    id: 'nanchang-day1',
    priority: 'P2',
    title: '南昌第一天地点核实',
    detail:
      '确认池漾甜汤最近门店和营业时间、摩天轮广场入口、青花瓷建筑官方名称与开放范围，以及国博站到建筑的步行路线。',
  },
  {
    id: 'jingdezhen-plan',
    priority: 'P2',
    title: '细化景德镇一日范围',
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
