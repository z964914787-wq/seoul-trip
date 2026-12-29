export type AmapTravelMode = 'walk' | 'bus' | 'car'

export interface AmapRouteTarget {
  /** 高德坐标格式：经度,纬度 */
  coordinate: string
  /** 传给高德的地点名称 */
  label: string
  /** 路线图中使用的短名称 */
  shortLabel?: string
  mode?: AmapTravelMode
  /** 是否进入当天的路线总览 */
  overview?: boolean
}

export const amapModeLabels: Record<AmapTravelMode, string> = {
  walk: '步行',
  bus: '公交',
  car: '打车',
}

export function amapNavigationUrl(target: AmapRouteTarget): string {
  const params = new URLSearchParams({
    to: `${target.coordinate},${target.label}`,
    mode: target.mode ?? 'walk',
    callnative: '1',
    src: 'our-travel-folder',
  })

  return `https://uri.amap.com/navigation?${params.toString()}`
}
