export interface Traveler {
  id: 'me' | 'partner'
  shortName: string
  speciesLabel: '橘猫' | '蓝猫'
  roleLabel: string
  avatarUrl: string
}

const avatarBase = `${import.meta.env.BASE_URL}avatars/`

export const travelers: Traveler[] = [
  {
    id: 'me',
    shortName: '大壮',
    speciesLabel: '橘猫',
    roleLabel: '旅行发起人',
    avatarUrl: `${avatarBase}dazhuang.jpg`,
  },
  {
    id: 'partner',
    shortName: '小美',
    speciesLabel: '蓝猫',
    roleLabel: '最佳同行人',
    avatarUrl: `${avatarBase}xiaomei.jpg`,
  },
]