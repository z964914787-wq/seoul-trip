<script setup lang="ts">
import { computed } from 'vue'
import type { ItineraryStop } from '../../data/jiangxi'
import { amapModeLabels, amapNavigationUrl, handleAmapNavigationClick } from '../../utils/amap'

const props = defineProps<{
  stops: ItineraryStop[]
  date: string
}>()

const positions = [
  { x: 42, y: 96 },
  { x: 96, y: 62 },
  { x: 151, y: 96 },
  { x: 209, y: 62 },
  { x: 265, y: 96 },
  { x: 318, y: 62 },
] as const

const routePoints = computed(() =>
  props.stops
    .filter((stop) => stop.map?.overview)
    .slice(0, positions.length)
    .map((stop, index) => ({
      ...stop.map!,
      name: stop.name,
      time: stop.time,
      position: positions[index],
      index,
    })),
)

const routePath = computed(() =>
  routePoints.value
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.position.x} ${point.position.y}`)
    .join(' '),
)
</script>

<template>
  <section v-if="routePoints.length" class="daily-route" :aria-label="`${date} 今日路线总览`">
    <header class="route-head">
      <div>
        <span>今日路线</span>
        <small>路线示意 · 轻点站点导航</small>
      </div>
      <span class="route-count">{{ routePoints.length }} 站</span>
    </header>

    <div class="route-canvas">
      <svg class="route-art" viewBox="0 0 360 150" aria-hidden="true" preserveAspectRatio="none">
        <path class="river" d="M-20 121 C 54 86, 106 119, 173 82 S 293 96, 384 45" />
        <path class="road road-a" d="M-18 49 C 72 19, 147 46, 230 24 S 329 29, 382 12" />
        <path class="road road-b" d="M8 145 C 84 113, 132 132, 194 104 S 290 117, 374 76" />
        <path v-if="routePoints.length > 1" class="route-path" :d="routePath" />
      </svg>

      <a
        v-for="point in routePoints"
        :key="`${point.time}-${point.name}`"
        :href="amapNavigationUrl(point)"
        class="map-stop"
        @click="handleAmapNavigationClick($event, point)"
        :class="[point.index % 2 === 0 ? 'label-below' : 'label-above', { 'is-edge': point.index === 0 || point.index === routePoints.length - 1 }]"
        :style="{ left: `${(point.position.x / 360) * 100}%`, top: `${point.position.y}px` }"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`从当前位置${amapModeLabels[point.mode ?? 'bus']}前往${point.label}`"
      >
        <span class="map-pin">{{ point.index + 1 }}</span>
        <span class="map-label">{{ point.shortLabel ?? point.name }}</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.daily-route {
  margin: 14px 0 4px;
  overflow: hidden;
  border: 1px solid rgba(49, 93, 130, 0.12);
  border-radius: 18px;
  background:
    radial-gradient(circle at 85% 8%, rgba(126, 157, 150, 0.14), transparent 8rem),
    rgba(255, 255, 255, 0.44);
}

.route-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 13px 5px;
}

.route-head > div {
  display: grid;
  gap: 1px;
}

.route-head > div > span {
  color: var(--cobalt-deep);
  font-size: 0.88rem;
  font-weight: 750;
}

.route-head small {
  color: var(--ink-faint);
  font-size: 0.8rem;
  line-height: 1.45;
}

.route-count {
  flex: 0 0 auto;
  margin-top: 1px;
  color: var(--cobalt);
  font-size: 0.8rem;
  font-weight: 700;
}

.route-canvas {
  position: relative;
  height: 150px;
  overflow: hidden;
}

.route-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.river {
  fill: none;
  stroke: rgba(126, 157, 150, 0.28);
  stroke-linecap: round;
  stroke-width: 14;
}

.road {
  fill: none;
  stroke: rgba(49, 93, 130, 0.08);
  stroke-dasharray: 3 7;
  stroke-linecap: round;
  stroke-width: 2;
}

.road-b {
  stroke: rgba(133, 105, 78, 0.09);
}

.route-path {
  fill: none;
  stroke: rgba(49, 93, 130, 0.52);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}

.map-stop {
  position: absolute;
  z-index: 2;
  display: flex;
  width: 82px;
  min-height: 56px;
  align-items: center;
  gap: 3px;
  color: var(--cobalt-deep);
  transform: translate(-50%, -50%);
}

.map-stop.label-below {
  flex-direction: column;
  justify-content: flex-start;
}

.map-stop.label-above {
  flex-direction: column-reverse;
  justify-content: flex-end;
}

.map-stop.is-edge {
  width: 76px;
}

.map-pin {
  display: grid;
  width: 30px;
  height: 30px;
  flex: 0 0 auto;
  place-items: center;
  border: 2px solid rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  color: #fff;
  background: var(--cobalt);
  box-shadow: 0 5px 13px rgba(49, 93, 130, 0.22);
  font-size: 0.8rem;
  font-weight: 800;
}

.map-label {
  display: block;
  max-width: 100%;
  padding: 2px 5px;
  border-radius: 7px;
  background: rgba(251, 249, 244, 0.86);
  font-size: 0.8rem;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
  white-space: nowrap;
}

.map-stop:hover .map-pin,
.map-stop:focus-visible .map-pin {
  background: var(--cobalt-deep);
  transform: translateY(-1px);
}

@media (max-width: 360px) {
  .map-stop {
    width: 72px;
  }

  .map-label {
    font-size: 0.76rem;
  }
}
</style>
