<script setup lang="ts">
import type { Trip } from '../../data/trips'

withDefaults(
  defineProps<{
    trip: Trip
    featured?: boolean
  }>(),
  {
    featured: false,
  },
)

defineEmits<{
  open: [trip: Trip]
}>()
</script>

<template>
  <button
    type="button"
    class="trip-card"
    :class="[`trip-card--${trip.accent}`, { 'trip-card--featured': featured }]"
    :aria-label="`打开${trip.title}`"
    @click="$emit('open', trip)"
  >
    <span class="trip-card__top">
      <span class="trip-card__kicker">{{ trip.kicker }}</span>
      <span class="status-pill" :class="`status-pill--${trip.status}`">
        <span class="status-dot" aria-hidden="true" />
        {{ trip.statusLabel }}
      </span>
    </span>

    <span class="trip-card__main">
      <span class="trip-card__copy">
        <span class="trip-card__title">{{ trip.title }}</span>
        <span class="trip-card__meta">{{ trip.meta }}</span>
      </span>
      <span class="trip-mark" aria-hidden="true">
        <span class="trip-mark__orbit" />
        <span class="trip-mark__orbit trip-mark__orbit--inner" />
        <span class="trip-mark__glyph">{{ trip.mark }}</span>
      </span>
    </span>

    <span class="trip-card__foot">
      <span v-if="trip.status === 'planning'" class="trip-card__foot-copy">
        深圳出发 · 南昌 2 晚 + 景德镇 1 日
      </span>
      <span v-else class="trip-card__foot-copy">旅程已完整归档</span>
      <span class="trip-card__foot-action">
        <span class="trip-card__cta">{{ trip.route ? '查看攻略' : '打开归档' }}</span>
        <span class="trip-card__arrow" aria-hidden="true">
          <svg viewBox="0 0 20 20" fill="none">
            <path d="M4 10h11M11 6l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
      </span>
    </span>
  </button>
</template>

<style scoped>
.trip-card {
  position: relative;
  display: flex;
  width: 100%;
  min-height: 208px;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  padding: 20px;
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 28px;
  color: var(--ink);
  text-align: left;
  box-shadow: var(--shadow-card);
  cursor: pointer;
}

.trip-card::before {
  position: absolute;
  inset: 0;
  opacity: 0.7;
  content: "";
  pointer-events: none;
}

.trip-card--porcelain {
  background:
    radial-gradient(circle at 84% 32%, rgba(49, 93, 130, 0.1), transparent 10rem),
    linear-gradient(145deg, #faf7ef 0%, #ebe8df 100%);
}

.trip-card--porcelain::before {
  background-image:
    linear-gradient(116deg, transparent 48.8%, rgba(49, 93, 130, 0.075) 49%, transparent 49.22%),
    linear-gradient(28deg, transparent 69.8%, rgba(49, 93, 130, 0.05) 70%, transparent 70.2%);
  background-size: 160px 130px, 230px 190px;
}

.trip-card--seoul {
  min-height: 148px;
  background:
    radial-gradient(circle at 86% 15%, rgba(255, 255, 255, 0.16), transparent 9rem),
    linear-gradient(145deg, #263d49, #172a34);
  color: #f8f7f2;
}

.trip-card--featured {
  min-height: 286px;
  padding: 22px;
  border-radius: 32px;
  box-shadow: 0 20px 50px rgba(47, 58, 52, 0.12);
}

.trip-card__top,
.trip-card__foot,
.trip-card__main {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.trip-card__top {
  align-items: flex-start;
}

.trip-card__kicker {
  max-width: 62%;
  padding-top: 2px;
  color: var(--ink-muted);
  font-size: 0.72rem;
  font-weight: 650;
  letter-spacing: 0.035em;
}

.trip-card--seoul .trip-card__kicker,
.trip-card--seoul .trip-card__meta,
.trip-card--seoul .trip-card__foot-copy {
  color: rgba(248, 247, 242, 0.66);
}

.status-pill {
  display: inline-flex;
  min-height: 27px;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border-radius: 999px;
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  white-space: nowrap;
}

.status-pill--planning {
  color: var(--cobalt-deep);
  background: rgba(255, 255, 255, 0.62);
  box-shadow: inset 0 0 0 1px rgba(49, 93, 130, 0.12);
}

.status-pill--archived {
  color: rgba(248, 247, 242, 0.8);
  background: rgba(255, 255, 255, 0.1);
}

.status-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
}

.status-pill--planning .status-dot {
  box-shadow: 0 0 0 4px rgba(49, 93, 130, 0.08);
}

.trip-card__main {
  align-items: flex-end;
}

.trip-card__copy {
  display: grid;
  min-width: 0;
  gap: 5px;
}

.trip-card__title {
  font-family: var(--font-serif);
  font-size: clamp(2rem, 9vw, 2.65rem);
  font-weight: 600;
  letter-spacing: -0.05em;
  line-height: 1.08;
}

.trip-card__meta {
  color: var(--ink-muted);
  font-size: 0.76rem;
  font-weight: 550;
}

.trip-card--featured .trip-card__title {
  font-size: clamp(2.45rem, 12vw, 3.35rem);
}

.trip-mark {
  position: relative;
  display: grid;
  width: 78px;
  height: 78px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 50%;
  color: var(--cobalt);
}

.trip-card--featured .trip-mark {
  width: 112px;
  height: 112px;
  margin-right: -2px;
  margin-bottom: -2px;
}

.trip-mark__orbit {
  position: absolute;
  inset: 0;
  border: 1px solid rgba(49, 93, 130, 0.2);
  border-radius: 50%;
}

.trip-mark__orbit--inner {
  inset: 10%;
  border-color: rgba(49, 93, 130, 0.11);
}

.trip-mark__orbit::before,
.trip-mark__orbit::after {
  position: absolute;
  border-radius: 50%;
  content: "";
}

.trip-mark__orbit::before {
  inset: 19%;
  border: 1px dashed rgba(49, 93, 130, 0.13);
}

.trip-mark__orbit::after {
  top: -3px;
  left: 50%;
  width: 6px;
  height: 6px;
  background: var(--cobalt);
  box-shadow: 0 0 0 4px rgba(49, 93, 130, 0.08);
}

.trip-mark__glyph {
  position: relative;
  z-index: 1;
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 600;
}

.trip-card--featured .trip-mark__glyph {
  font-size: 2rem;
}

.trip-card--seoul .trip-mark {
  width: 58px;
  height: 58px;
  color: rgba(255, 255, 255, 0.78);
}

.trip-card--seoul .trip-mark__orbit {
  border-color: rgba(255, 255, 255, 0.17);
}

.trip-card--seoul .trip-mark__orbit--inner {
  border-color: rgba(255, 255, 255, 0.1);
}

.trip-card--seoul .trip-mark__orbit::after {
  background: rgba(255, 255, 255, 0.72);
  box-shadow: none;
}

.trip-card__foot {
  min-height: 30px;
}

.trip-card__foot-action {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}

.trip-card__cta {
  color: var(--cobalt);
  font-size: 0.64rem;
  font-weight: 750;
  letter-spacing: 0.035em;
  white-space: nowrap;
}

.trip-card--seoul .trip-card__cta {
  color: rgba(248, 247, 242, 0.82);
}

.trip-card__foot-copy {
  color: var(--ink-muted);
  font-size: 0.69rem;
  font-weight: 600;
  letter-spacing: 0.025em;
}

.trip-card__arrow {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border: 1px solid rgba(49, 93, 130, 0.14);
  border-radius: 50%;
  color: var(--cobalt);
  background: rgba(255, 255, 255, 0.46);
}

.trip-card__arrow svg {
  width: 17px;
  height: 17px;
}

.trip-card--seoul .trip-card__arrow {
  border-color: rgba(255, 255, 255, 0.14);
  color: rgba(255, 255, 255, 0.84);
  background: rgba(255, 255, 255, 0.08);
}
</style>
