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
  crossProvince?: boolean
  glyph: string
}

export const jiangxiCandidates: CandidatePlace[] = [
  {
    id: 'lushan',
    name: '庐山',
    location: '九江',
    category: '自然',
    summary: '山林、云海与老别墅，适合把节奏放慢。',
    tags: ['山林', '云海', '慢游'],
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
    location: '上饶',
    category: '山水',
    summary: '山水与村落密度高，但点位之间移动会更多。',
    tags: ['村落', '山水', '散心'],
    travelWeight: 3,
    glyph: '饶',
  },
  {
    id: 'nanjing',
    name: '南京',
    location: '江苏 · 跨省候选',
    category: '城市',
    summary: '城市漫游与历史感更强，作为跨省组合保留。',
    tags: ['城市', '历史', '咖啡'],
    travelWeight: 3,
    crossProvince: true,
    glyph: '宁',
  },
]

export const selectionGoal = 2
