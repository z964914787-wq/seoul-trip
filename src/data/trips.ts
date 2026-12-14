export type TripStatus = 'planning' | 'archived'

export interface Trip {
  id: 'jiangxi' | 'seoul'
  title: string
  kicker: string
  meta: string
  status: TripStatus
  statusLabel: string
  mark: string
  route?: string
  archiveUrl?: string
  accent: 'porcelain' | 'seoul'
}

const baseUrl = import.meta.env.BASE_URL

export const trips: Trip[] = [
  {
    id: 'jiangxi',
    title: '上饶 · 南昌',
    kicker: '2026.12.31—2027.01.04 · 深圳出发',
    meta: '跨年 4 天 · 2 人 · 路线已定',
    status: 'planning',
    statusLabel: '正在规划',
    mark: '赣',
    route: '/jiangxi',
    accent: 'porcelain',
  },
  {
    id: 'seoul',
    title: '两个人的首尔',
    kicker: '2026.10.02—10.06',
    meta: '首尔 · 已归档',
    status: 'archived',
    statusLabel: '已归档',
    mark: '首',
    archiveUrl: `${baseUrl}archive/seoul-2026/03-首尔行程单.html`,
    accent: 'seoul',
  },
]

export const currentTrip = trips[0]
export const archivedTrips = trips.filter((trip) => trip.status === 'archived')
