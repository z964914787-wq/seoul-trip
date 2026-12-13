export interface Traveler {
  id: 'me' | 'partner'
  shortName: string
  roleLabel: string
}

export const travelers: Traveler[] = [
  { id: 'me', shortName: '我', roleLabel: '旅行发起人' },
  { id: 'partner', shortName: '她', roleLabel: '最佳同行人' },
]
