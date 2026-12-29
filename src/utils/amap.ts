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

const AMAP_SOURCE = 'our-travel-folder'
const IOS_APP_FALLBACK_DELAY_MS = 2200

export const amapModeLabels: Record<AmapTravelMode, string> = {
  walk: '步行',
  bus: '公交 / 地铁',
  car: '打车',
}

/** 高德网页版路线，起点留空时移动端会自动使用当前定位。 */
export function amapNavigationUrl(target: AmapRouteTarget): string {
  const params = new URLSearchParams({
    to: `${target.coordinate},${target.label}`,
    mode: target.mode ?? 'bus',
    policy: '0',
    callnative: '1',
    src: AMAP_SOURCE,
  })

  return `https://uri.amap.com/navigation?${params.toString()}`
}

/** 高德 iOS App 路线。起点留空时，高德会以“我的位置”发起规划。 */
export function amapIosNavigationUrl(target: AmapRouteTarget): string {
  const [longitude = '', latitude = ''] = target.coordinate.split(',')
  const mode = target.mode ?? 'bus'
  const iosTravelType = mode === 'car' ? '0' : mode === 'walk' ? '2' : '1'
  const params = new URLSearchParams({
    sourceApplication: '两人旅行',
    sid: '',
    slat: '',
    slon: '',
    sname: '',
    did: '',
    dlat: latitude.trim(),
    dlon: longitude.trim(),
    dname: target.label,
    dev: '0',
    t: iosTravelType,
    m: '0',
  })

  return `iosamap://path?${params.toString()}`
}

export function isIosDevice(): boolean {
  if (typeof navigator === 'undefined') return false

  return (
    /iPad|iPhone|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  )
}

/**
 * iPhone Safari 中优先直接打开高德 App，避免先进入 uri.amap.com 网页。
 * 未安装高德时，短暂等待后回退到网页版路线；其他设备保留链接默认行为。
 */
export function handleAmapNavigationClick(event: MouseEvent, target: AmapRouteTarget): void {
  if (!isIosDevice()) return

  event.preventDefault()

  const webUrl = amapNavigationUrl(target)
  const appUrl = amapIosNavigationUrl(target)
  let appOpened = false
  let fallbackTimer: number | undefined

  const cleanup = () => {
    window.clearTimeout(fallbackTimer)
    document.removeEventListener('visibilitychange', handleVisibilityChange)
    window.removeEventListener('focus', handleWindowFocus)
    window.removeEventListener('pagehide', markAppOpened)
  }

  const markAppOpened = () => {
    appOpened = true
    cleanup()
  }

  const handleVisibilityChange = () => {
    if (document.visibilityState === 'hidden') markAppOpened()
  }

  const scheduleWebFallback = (delay: number) => {
    window.clearTimeout(fallbackTimer)
    fallbackTimer = window.setTimeout(() => {
      if (!appOpened && document.visibilityState === 'visible' && document.hasFocus()) {
        cleanup()
        window.location.href = webUrl
      }
    }, delay)
  }

  const handleWindowFocus = () => {
    // 系统确认框取消后，Safari 会重新获得焦点；此时再回退到网页版。
    if (!appOpened) scheduleWebFallback(350)
  }

  document.addEventListener('visibilitychange', handleVisibilityChange)
  window.addEventListener('focus', handleWindowFocus)
  window.addEventListener('pagehide', markAppOpened, { once: true })

  scheduleWebFallback(IOS_APP_FALLBACK_DELAY_MS)
  window.location.href = appUrl
}
