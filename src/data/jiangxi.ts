export type Voter = 'me' | 'partner'
export type CandidateCategory = '自然' | '人文' | '城市' | '山水'
export type TravelWeight = 1 | 2 | 3

export interface CandidatePlace {
  id: string
  name: string
  location: string
  category: CandidateCategory
  summary: string
  tags: string[]
  travelWeight: TravelWeight
  glyph: string
}

export const jiangxiCandidates: CandidatePlace[] = [
  {
    id: 'lushan',
    name: '庐山',
    location: '九江',
    category: '自然',
    summary: '冬季看雪与雾凇的候选，但山上天气、交通和索道安排需要留出弹性。',
    tags: ['雪景机会', '雾凇', '山林'],
    travelWeight: 2,
    glyph: '庐',
  },
  {
    id: 'jingdezhen',
    name: '景德镇',
    location: '景德镇',
    category: '人文',
    summary: '瓷器、手作与茶，最贴合这次旅行的气质。',
    tags: ['瓷器', '市集', '茶'],
    travelWeight: 2,
    glyph: '瓷',
  },
  {
    id: 'shangrao',
    name: '上饶',
    location: '上饶 · 三清山',
    category: '山水',
    summary: '这次建议聚焦三清山：冬季雾凇更有想象空间，但低温和索道排队要预留时间。',
    tags: ['三清山', '雾凇', '山水'],
    travelWeight: 3,
    glyph: '饶',
  },
  {
    id: 'nanchang',
    name: '南昌',
    location: '江西 · 省会',
    category: '城市',
    summary: '高铁进出更顺，适合把城市漫游、赣江夜景和博物馆放在一起。',
    tags: ['城市', '历史', '赣江'],
    travelWeight: 1,
    glyph: '昌',
  },
]

export const selectionGoal = 2
