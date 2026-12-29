export type ExpenseCategoryId =
  | 'transport'
  | 'stay'
  | 'food'
  | 'experience'
  | 'shopping'
  | 'other'

export type ExpenseSource = 'baseline' | 'local'

export type JiangxiTripDayId = '2027-01-01' | '2027-01-02' | '2027-01-03'

export interface ExpenseCategory {
  id: ExpenseCategoryId
  label: string
  mark: string
  color: string
  softColor: string
}

export interface JiangxiTripDay {
  id: JiangxiTripDayId
  date: string
  label: string
  caption: string
}

export interface ExpenseRecord {
  id: string
  tripId: 'jiangxi-2027'
  category: ExpenseCategoryId
  amountCents: number
  title: string
  tripDate: JiangxiTripDayId
  createdAt: string
  source: ExpenseSource
}

export interface NewExpenseInput {
  category: ExpenseCategoryId
  amountCents: number
  title: string
  tripDate: JiangxiTripDayId
}

export const expenseCategories: ExpenseCategory[] = [
  {
    id: 'transport',
    label: '交通',
    mark: '行',
    color: '#315d82',
    softColor: '#dce6ed',
  },
  {
    id: 'stay',
    label: '住宿',
    mark: '住',
    color: '#52758e',
    softColor: '#e1e8eb',
  },
  {
    id: 'food',
    label: '餐饮',
    mark: '食',
    color: '#85694e',
    softColor: '#e8ddd1',
  },
  {
    id: 'experience',
    label: '游玩',
    mark: '游',
    color: '#6b9188',
    softColor: '#deebe5',
  },
  {
    id: 'shopping',
    label: '购物',
    mark: '购',
    color: '#a17a5d',
    softColor: '#eee2d7',
  },
  {
    id: 'other',
    label: '其他',
    mark: '杂',
    color: '#7c8580',
    softColor: '#e5e8e5',
  },
]

export const jiangxiTripDays: JiangxiTripDay[] = [
  { id: '2027-01-01', date: '01.01', label: '01.01', caption: '南昌抵达' },
  { id: '2027-01-02', date: '01.02', label: '01.02', caption: '南昌' },
  { id: '2027-01-03', date: '01.03', label: '01.03', caption: '景德镇 · 返程' },
]

// 只放已经确认发生的支出。返程补票差额和行李寄存现场费用暂不提前计入。
export const baselineExpenses: ExpenseRecord[] = [
  {
    id: 'baseline-outbound-2027-01-01',
    tripId: 'jiangxi-2027',
    category: 'transport',
    amountCents: 88000,
    title: '深圳北 → 南昌东 二等座 2 人（08:35 已出票）',
    tripDate: '2027-01-01',
    createdAt: '2026-12-18T00:00:00.000Z',
    source: 'baseline',
  },
  {
    id: 'baseline-hotel-2027-01-01',
    tripId: 'jiangxi-2027',
    category: 'stay',
    amountCents: 36200,
    title: '如家派柏·云酒店 2 晚（已订）',
    tripDate: '2027-01-01',
    createdAt: '2026-12-18T00:00:01.000Z',
    source: 'baseline',
  },
  {
    id: 'baseline-nanchang-jingdezhen-2027-01-03',
    tripId: 'jiangxi-2027',
    category: 'transport',
    amountCents: 10400,
    title: '南昌东 → 景德镇北 二等座 2 人（07:08 已购）',
    tripDate: '2027-01-03',
    createdAt: '2026-12-29T00:00:00.000Z',
    source: 'baseline',
  },
  {
    id: 'baseline-jingdezhen-poyang-2027-01-03',
    tripId: 'jiangxi-2027',
    category: 'transport',
    amountCents: 7400,
    title: '景德镇北 → 鄱阳 二等座 2 人（18:56 已购，续乘补票另计）',
    tripDate: '2027-01-03',
    createdAt: '2026-12-29T00:00:01.000Z',
    source: 'baseline',
  },
]

export function getExpenseCategory(id: ExpenseCategoryId) {
  return expenseCategories.find((category) => category.id === id) ?? expenseCategories[5]
}

export function formatExpenseAmount(amountCents: number) {
  const hasCents = amountCents % 100 !== 0
  const amount = (amountCents / 100).toLocaleString('zh-CN', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  })
  return '¥' + amount
}
