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
      '01.01 省博后，摩天轮 / 青花瓷二选一',
      '01.02 滕王阁、万寿宫、八一广场一线',
      '01.03 早 南昌东 → 景德镇北',
    ],
  },
  {
    id: 'jingdezhen',
    name: '景德镇',
    range: '01.03 一日往返',
    kicker: '第二站 · 瓷器与茶香',
    summary:
      '1 月 3 日 07:08 从南昌东出发，07:50 到景德镇北；寄存行李后去中国陶瓷博物馆、回家吃饭和陶阳里，18:56 返程并在鄱阳后续乘深圳北。',
    glyph: '瓷',
    status: 'pending',
    statusLabel: '主线已定 · 返程需补票',
    points: [
      '南昌东 07:08 → 景德镇北 07:50 · ¥52 / 人',
      '中国陶瓷博物馆 · 已预约',
      '快乐出行平价便利店 · 景德镇北南广场 B1',
      '中国陶瓷博物馆 → 回家吃饭 → 陶阳里',
      '景德镇北 18:56 → 鄱阳 → 补票无座续乘深圳北',
    ],
  },
]
export const jiangxiItineraryDays: ItineraryDay[] = [
  {
    date: '01.01',
    weekday: '周五',
    kicker: '南昌',
    title: '从深圳到南昌',
    note: '到达后先放行李，午餐后去省博；下午在摩天轮和青花瓷建筑中二选一，再去蛤蟆街晚餐。',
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
        time: '14:40',
        duration: '约 1 小时 40 分',
        name: '江西省博物馆 · 已预约下午场',
        transport: '蛤蟆街 → 省博，地铁优先，预留安检时间',
        note: '按预约时段入馆；先看 3F 的 5—6 号厅，再去 4F 10 号厅，最后逛 1F 文创。',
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
        duration: '约 1 小时 20 分',
        name: '摩天轮广场 · 二选一 A',
        transport: '省博 → 摩天轮广场，地铁优先',
        note: '和青花瓷建筑只选一个，按当天体力决定；不排队乘坐摩天轮。',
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
        time: '备选',
        duration: '与摩天轮择一',
        name: '青花瓷建筑 · 二选一 B',
        transport: '省博 → 国博站附近，地铁优先',
        note: '如果选这里，拍完直接去蛤蟆街，不再折返摩天轮。',
        map: {
          coordinate: '115.7960363,28.6042967',
          label: '南昌绿地国际博览中心',
          shortLabel: '青花瓷',
          mode: 'bus',
          overview: false,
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
        name: '前往蛤蟆街 · 晚餐',
        transport: '从选定的机位回老城，地铁优先',
        note: '秋水广场喷泉当前按暂停开放处理，不把喷泉塞进路线；直接去蛤蟆街。',
        map: {
          coordinate: '115.8883262,28.6855510',
          label: '蛤蟆街（豫章后街）',
          shortLabel: '蛤蟆街',
          mode: 'bus',
        },
        photoSpots: [],
      },      {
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
    title: '博物馆、陶阳里，晚上返深',
    note: '到站先寄存，再按中国陶瓷博物馆 → 回家吃饭 → 陶阳里走；17:25 左右回站，返程补票续乘深圳北。',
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
        time: '08:05',
        duration: '约 20 分钟',
        name: '快乐出行平价便利店 · 寄存行李',
        transport: '景德镇北站南广场，距南进 / 出站口约 50 米',
        note: '南广场地下一层公交站台旁；¥10 / 天，已预约。',
        map: {
          coordinate: '117.2404695,29.3391915',
          label: '景德镇北站南广场',
          shortLabel: '寄存',
          mode: 'walk',
          overview: false,
        },
        photoSpots: [],
      },
      {
        time: '08:30',
        duration: '约 30 分钟',
        name: '早餐 · 景德镇北附近',
        note: '早餐地点待定，优先车站附近简单吃，08:55 前打车去博物馆。',
        photoSpots: [],
      },
      {
        time: '09:00',
        duration: '约 2 小时 30 分',
        name: '中国陶瓷博物馆',
        transport: '早餐后打车前往，预留约 20 分钟车程',
        note: '1 月 3 日上午已预约；按预约时段入馆，不再单独安排确认。',
        map: {
          coordinate: '117.175771,29.293458',
          label: '中国陶瓷博物馆',
          shortLabel: '陶瓷博物馆',
          mode: 'bus',
          overview: true,
        },
        photoSpots: [],
      },
      {
        time: '11:50',
        duration: '约 1 小时 10 分',
        name: '回家吃饭（豪德店）· 午餐',
        transport: '中国陶瓷博物馆打车前往',
        note: '暂按豪德店安排；出发前再确认具体门店，吃完去陶阳里。',
        map: {
          coordinate: '117.183565,29.271716',
          label: '回家吃饭（豪德店）',
          shortLabel: '午餐',
          mode: 'bus',
          overview: false,
        },
        photoSpots: [],
      },
      {
        time: '13:20',
        duration: '约 3 小时 20 分',
        name: '陶阳里御窑景区',
        transport: '午餐后打车前往，控制在景区周边活动',
        note: '以陶阳里街区为主；御窑博物馆是否入内，按当天开放、预约和体力决定。',
        map: {
          coordinate: '117.206000,29.295292',
          label: '陶阳里御窑景区',
          shortLabel: '陶阳里',
          mode: 'bus',
          overview: true,
        },
        photoSpots: [],
      },
      {
        time: '16:45',
        duration: '约 45 分钟',
        name: '晚餐机动 · 陶阳里附近或车站',
        transport: '若在附近吃，17:10 前结束；否则 17:00 直接回站',
        note: '晚餐地点待定，以赶上 18:56 发车为第一优先。',
        photoSpots: [],
      },
      {
        time: '17:25',
        duration: '约 1 小时 20 分',
        name: '回景德镇北 · 取行李、晚餐、进站',
        note: '先回南广场便利店取行李；时间充足就在车站附近吃，18:35 前完成安检。',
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
        note: '已购至鄱阳，鄱阳后无座；上车后尽早找列车员补票续乘深圳北，服从现场安排。',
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
    '1 月 1 日、2 日都在南昌，酒店两晚不换；1 月 3 日早班高铁去景德镇，走陶瓷博物馆、陶阳里主线，晚上持短途票补票续乘返深。',
  choice: {
    label: '01.03',
    title: '早去景德镇，补票续乘返深',
    note:
      '07:08 南昌东出发，07:50 到景德镇北；09:00 中国陶瓷博物馆，午后陶阳里，18:56 返程。已购至鄱阳，需在车上补票并听从列车员安排。',
  },
  todoTitle: '返程补票关键提醒',
  todo:
    '上车后尽早找列车员说明续乘深圳北并补票；座位权益到鄱阳为止，后续不要占座，若列车超员需服从现场处置。',
}

export const jiangxiTodos: TodoItem[] = [
  {
    id: 'return-train-details',
    priority: 'P0',
    title: '补记返程完整时刻',
    detail:
      '补齐 18:56 的车次号、鄱阳到站和深圳北预计到达时间；两人鄱阳后按无座续乘。',
  },
  {
    id: 'return-extension',
    priority: 'P0',
    title: '上车办理补票续乘',
    detail:
      '票面权益到鄱阳为止。上车后尽早找列车员补到深圳北，后续无座并服从现场安排。',
  },
  {
    id: 'early-transfer',
    priority: 'P1',
    title: '确认南昌东清晨用车',
    detail:
      '1 月 3 日 07:08 发车，建议 05:45—05:55 从酒店上车；提前一天确认网约车。',
  },
  {
    id: 'jingdezhen-day3',
    priority: 'P1',
    title: '收口第三天餐饮与车程',
    detail:
      '确认早餐、晚餐和回家吃饭具体门店，并估算博物馆、陶阳里到车站的车程；17:25 左右回站。',
  },
  {
    id: 'taoyangli-scope',
    priority: 'P1',
    title: '确认陶阳里游玩范围',
    detail:
      '确认是否进入御窑博物馆、门票或预约要求，以及最晚入园时间，避免压缩返程缓冲。',
  },
  {
    id: 'nanchang-day1',
    priority: 'P2',
    title: '复核秋水广场喷泉状态',
    detail:
      '当前公告按暂停开放处理；出发前复核是否恢复。摩天轮和青花瓷建筑仍按现场二选一。',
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
    title: '预算与返程补票',
    detail:
      '返程补票发生后再记实际差额；三天餐饮和购物保留弹性，不提前写成已支付。',
  },
  {
    id: 'backup',
    priority: 'P2',
    title: '延误与退改预案',
    detail:
      '保留早班车误车、陶阳里超时和返程晚点的备用方案，返程当天始终预留取行李与进站时间。',
  },
]