export type ExpenseCategoryId =
  | 'transport'
  | 'stay'
  | 'food'
  | 'experience'
  | 'shopping'
  | 'other'

export type JiangxiTripDayId =
  | '2026-12-31'
  | '2027-01-01'
  | '2027-01-02'
  | '2027-01-03'
  | '2027-01-04'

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
  { id: '2026-12-31', date: '12.31', label: '12.31', caption: '出发' },
  { id: '2027-01-01', date: '01.01', label: '01.01', caption: '葛仙村' },
  { id: '2027-01-02', date: '01.02', label: '01.02', caption: '上饶' },
  { id: '2027-01-03', date: '01.03', label: '01.03', caption: '南昌' },
  { id: '2027-01-04', date: '01.04', label: '01.04', caption: '返程' },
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
  return `¥${amount}`
}
