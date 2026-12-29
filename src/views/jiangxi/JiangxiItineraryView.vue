<script setup lang="ts">
import DailyRouteMap from '../../components/jiangxi/DailyRouteMap.vue'
import { jiangxiItineraryDays } from '../../data/jiangxi'
import { amapModeLabels, amapNavigationUrl, handleAmapNavigationClick } from '../../utils/amap'

const daySummaries: Record<string, string> = {
  '01.01': '省博 · 摩天轮/青花瓷二选一 · 蛤蟆街',
  '01.02': '滕王阁 · 万寿宫 · 八一广场',
  '01.03': '陶瓷博物馆 · 陶阳里 · 晚上返深',
}

</script>

<template>
  <section class="itinerary-view space-view" aria-labelledby="itinerary-title">
    <header class="trip-hero">
      <p class="trip-kicker">2027 元旦 · 3 天 2 晚</p>
      <h1 id="itinerary-title" class="jiangxi-serif">
        南昌两晚，<br />
        <em>景德镇一日。</em>
      </h1>
      <p class="trip-intro">深圳出发，南昌不换酒店；最后一天去景德镇，晚上返深。</p>

      <div class="route-line" aria-label="旅行路线">
        <span>深圳</span>
        <i aria-hidden="true">→</i>
        <strong>南昌<small>2 晚</small></strong>
        <i aria-hidden="true">→</i>
        <strong>景德镇<small>1 天</small></strong>
        <i aria-hidden="true">→</i>
        <span>深圳</span>
      </div>
    </header>

    <section class="key-card" aria-labelledby="key-title">
      <div class="key-card__head">
        <div>
          <span>已确认</span>
          <h2 id="key-title" class="jiangxi-serif">三天关键安排</h2>
        </div>
        <b>2 人</b>
      </div>

      <div class="key-list">
        <div class="key-row">
          <time>1/1</time>
          <div>
            <strong>T698 · 08:35 深圳北 → 12:15 南昌东</strong>
            <p>到站后先回酒店放行李。</p>
          </div>
        </div>
        <div class="key-row">
          <time>1/2</time>
          <div>
            <strong>南昌全天 · 续住同一酒店</strong>
            <p>老城拍照与晚餐，不追加远距离景点。</p>
          </div>
        </div>
        <div class="key-row">
          <time>1/3</time>
          <div>
            <strong>07:08 去景德镇 · 18:56 返程</strong>
            <p>已购至鄱阳，上车后补票续乘深圳北。</p>
          </div>
        </div>
      </div>

      <p class="return-note">
        <strong>返程提醒</strong>
        座位权益到鄱阳为止，过站前主动找列车员补票；能否续乘以现场安排为准。
      </p>
    </section>

    <section class="days-section" aria-labelledby="days-title">
      <header class="days-heading">
        <div>
          <span>按天查看</span>
          <h2 id="days-title" class="jiangxi-serif">三天怎么走</h2>
        </div>
        <p>点开当天看详细时间</p>
      </header>

      <div class="day-list">
        <details
          v-for="(day, dayIndex) in jiangxiItineraryDays"
          :key="day.date"
          class="day-card"
          :open="dayIndex === 0"
        >
          <summary class="day-summary">
            <span class="day-number">DAY {{ dayIndex + 1 }}</span>
            <span class="day-title">
              <strong>{{ day.date }} · {{ day.title }}</strong>
              <small>{{ daySummaries[day.date] }}</small>
            </span>
            <span class="day-toggle" aria-hidden="true">+</span>
          </summary>

          <div class="day-body">
            <p class="day-note">{{ day.note }}</p>

            <DailyRouteMap :stops="day.stops ?? []" :date="day.date" />

            <ol class="timeline" :aria-label="`${day.date} 行程`">
              <li v-for="stop in day.stops" :key="`${stop.time}-${stop.name}`" class="timeline-item">
                <time>{{ stop.time }}</time>
                <div class="timeline-copy">
                  <div class="timeline-heading">
                    <h3>{{ stop.name }}</h3>
                    <a
                      v-if="stop.map"
                      :href="amapNavigationUrl(stop.map)"
                      class="amap-route-link"
                      @click="handleAmapNavigationClick($event, stop.map)"
                      target="_blank"
                      rel="noopener noreferrer"
                      :aria-label="`从当前位置${amapModeLabels[stop.map.mode ?? 'bus']}前往${stop.map.label}`"
                    >
                      <svg class="amap-route-icon" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3.1 12.6c1.2-5.7 4.5-8.1 9.7-9.2" />
                        <path d="m9.7 2.8 3.4.2-.3 3.4" />
                        <circle cx="3.1" cy="12.6" r="1.25" />
                      </svg>
                      <span>导航</span>
                    </a>
                  </div>
                  <p v-if="stop.transport">{{ stop.transport }}</p>
                  <p v-if="stop.note">{{ stop.note }}</p>

                  <details v-if="stop.photoSpots.length" class="detail-box">
                    <summary>拍照提示 <span>{{ stop.photoSpots.length }}</span></summary>
                    <div class="detail-content">
                      <div v-for="spot in stop.photoSpots" :key="spot.name" class="detail-row">
                        <strong>{{ spot.name }}</strong>
                        <p>{{ spot.shot }} <b>{{ spot.lens }}</b></p>
                      </div>
                    </div>
                  </details>

                </div>
              </li>
            </ol>
          </div>
        </details>
      </div>
    </section>
  </section>
</template>

<style scoped>
.itinerary-view {
  display: grid;
  gap: 20px;
}

.trip-hero {
  padding: 10px 3px 2px;
}

.trip-kicker {
  margin: 0;
  color: var(--cobalt);
  font-size: 0.8rem;
  font-weight: 750;
  letter-spacing: 0.06em;
}

.trip-hero h1 {
  margin: 8px 0 0;
  color: var(--ink);
  font-size: clamp(2.55rem, 12vw, 3.35rem);
  font-weight: 600;
  letter-spacing: -0.07em;
  line-height: 1.02;
}

.trip-hero h1 em {
  color: var(--cobalt-deep);
  font-style: normal;
}

.trip-intro {
  max-width: 330px;
  margin: 15px 0 0;
  color: var(--ink-muted);
  font-size: 1rem;
  line-height: 1.7;
}

.route-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 9px;
  margin-top: 19px;
  padding: 14px 15px;
  border: 1px solid rgba(49, 93, 130, 0.12);
  border-radius: 19px;
  background: rgba(251, 249, 244, 0.72);
  color: var(--cobalt-deep);
  font-size: 0.94rem;
  font-weight: 700;
}

.route-line > i {
  color: var(--cobalt-soft);
  font-style: normal;
  font-weight: 500;
}

.route-line strong {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
}

.route-line small {
  color: var(--ink-faint);
  font-size: 0.8rem;
  font-weight: 600;
}

.key-card {
  display: grid;
  gap: 0;
  overflow: hidden;
  border: 1px solid rgba(49, 93, 130, 0.13);
  border-radius: 26px;
  background:
    radial-gradient(circle at 95% 0, rgba(49, 93, 130, 0.1), transparent 11rem),
    linear-gradient(145deg, rgba(251, 249, 244, 0.96), rgba(238, 237, 228, 0.92));
  box-shadow: 0 14px 32px rgba(49, 93, 130, 0.07);
}

.key-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 18px 15px;
}

.key-card__head > div {
  display: grid;
  gap: 2px;
}

.key-card__head span {
  color: var(--celadon);
  font-size: 0.8rem;
  font-weight: 750;
  letter-spacing: 0.08em;
}

.key-card__head h2 {
  margin: 0;
  font-size: 1.55rem;
  font-weight: 600;
  letter-spacing: -0.04em;
}

.key-card__head b {
  padding: 5px 10px;
  border-radius: 999px;
  color: var(--cobalt);
  background: rgba(255, 255, 255, 0.55);
  font-size: 0.8rem;
}

.key-list {
  display: grid;
  padding: 0 18px;
}

.key-row {
  display: grid;
  gap: 12px;
  padding: 14px 0;
  border-top: 1px solid rgba(49, 93, 130, 0.12);
  grid-template-columns: 44px minmax(0, 1fr);
}

.key-row time {
  padding-top: 1px;
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 1rem;
  font-weight: 600;
}

.key-row strong {
  display: block;
  font-size: 0.94rem;
  line-height: 1.5;
}

.key-row p {
  margin: 3px 0 0;
  color: var(--ink-muted);
  font-size: 0.82rem;
  line-height: 1.55;
}

.return-note {
  margin: 3px 12px 12px;
  padding: 11px 12px;
  border-radius: 14px;
  color: #765b42;
  background: rgba(133, 105, 78, 0.08);
  font-size: 0.82rem;
  line-height: 1.6;
}

.return-note strong {
  display: block;
  margin-bottom: 2px;
}

.days-section {
  display: grid;
  gap: 12px;
}

.days-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
  padding: 5px 3px 0;
}

.days-heading span {
  color: var(--cobalt);
  font-size: 0.8rem;
  font-weight: 750;
  letter-spacing: 0.06em;
}

.days-heading h2 {
  margin: 2px 0 0;
  font-size: 1.65rem;
  font-weight: 600;
  letter-spacing: -0.045em;
}

.days-heading p {
  margin: 0 0 3px;
  color: var(--ink-faint);
  font-size: 0.8rem;
}

.day-list {
  display: grid;
  gap: 10px;
}

.day-card {
  overflow: hidden;
  border: 1px solid rgba(49, 93, 130, 0.11);
  border-radius: 22px;
  background: rgba(251, 249, 244, 0.72);
}

.day-summary {
  display: grid;
  min-height: 82px;
  align-items: center;
  gap: 12px;
  padding: 14px 15px;
  cursor: pointer;
  grid-template-columns: 52px minmax(0, 1fr) 24px;
  list-style: none;
}

.day-summary::-webkit-details-marker {
  display: none;
}

.day-number {
  display: grid;
  width: 48px;
  height: 48px;
  place-items: center;
  border: 1px solid rgba(49, 93, 130, 0.13);
  border-radius: 16px;
  color: var(--cobalt);
  background: rgba(255, 255, 255, 0.55);
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.03em;
}

.day-title {
  display: grid;
  min-width: 0;
  gap: 4px;
}

.day-title strong {
  font-size: 1.02rem;
  line-height: 1.4;
}

.day-title small {
  overflow: hidden;
  color: var(--ink-muted);
  font-size: 0.8rem;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.day-toggle {
  color: var(--cobalt);
  font-size: 1.35rem;
  font-weight: 300;
  text-align: center;
  transition: transform 160ms ease;
}

.day-card[open] .day-toggle {
  transform: rotate(45deg);
}

.day-body {
  padding: 0 15px 15px;
  border-top: 1px solid rgba(49, 93, 130, 0.09);
}

.day-note {
  margin: 14px 0 4px;
  color: var(--ink-muted);
  font-size: 0.9rem;
  line-height: 1.7;
}

.timeline {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
}

.timeline-item {
  display: grid;
  gap: 13px;
  padding: 16px 0;
  border-top: 1px dashed rgba(49, 93, 130, 0.12);
  grid-template-columns: 48px minmax(0, 1fr);
}

.timeline-item:first-child {
  border-top: 0;
}

.timeline-item > time {
  padding-top: 2px;
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 0.92rem;
  font-weight: 600;
}

.timeline-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.timeline-copy h3 {
  min-width: 0;
  margin: 0;
  font-size: 1.02rem;
  font-weight: 650;
  line-height: 1.45;
}

.amap-route-link {
  display: inline-flex;
  min-height: 44px;
  flex: 0 0 auto;
  align-items: center;
  gap: 6px;
  margin: -10px -2px -8px 0;
  padding: 0 9px 0 8px;
  border: 1px solid rgba(49, 93, 130, 0.12);
  border-radius: 999px;
  color: var(--cobalt);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.84), rgba(247, 244, 237, 0.7));
  box-shadow:
    0 4px 12px rgba(49, 93, 130, 0.06),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 1;
  transition:
    color 160ms ease,
    border-color 160ms ease,
    background 160ms ease,
    box-shadow 160ms ease,
    transform 160ms ease;
}

.amap-route-icon {
  width: 15px;
  height: 15px;
  flex: 0 0 auto;
  overflow: visible;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.35;
}

.amap-route-icon circle {
  fill: currentColor;
  stroke: none;
}

.amap-route-link:hover,
.amap-route-link:focus-visible {
  border-color: rgba(49, 93, 130, 0.22);
  color: var(--cobalt-deep);
  background: rgba(255, 255, 255, 0.96);
  box-shadow:
    0 7px 16px rgba(49, 93, 130, 0.1),
    inset 0 1px 0 #fff;
  transform: translateY(-1px);
}

.amap-route-link:active {
  box-shadow: 0 2px 7px rgba(49, 93, 130, 0.08);
  transform: translateY(0);
}

.timeline-copy > p {
  margin: 5px 0 0;
  color: var(--ink-muted);
  font-size: 0.87rem;
  line-height: 1.65;
}

.detail-box {
  margin-top: 10px;
  border: 1px solid rgba(49, 93, 130, 0.09);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.42);
}

.detail-box summary {
  display: flex;
  min-height: 43px;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 0 12px;
  color: var(--cobalt);
  cursor: pointer;
  font-size: 0.82rem;
  font-weight: 700;
  list-style: none;
}

.detail-box summary::-webkit-details-marker {
  display: none;
}

.detail-box summary span {
  color: var(--ink-faint);
  font-size: 0.8rem;
  font-weight: 600;
}

.detail-content {
  padding: 0 12px 10px;
}

.detail-row {
  padding: 11px 0;
  border-top: 1px solid rgba(49, 93, 130, 0.08);
}

.detail-row > strong {
  font-size: 0.9rem;
}

.detail-row > p {
  margin: 4px 0 0;
  color: var(--ink-muted);
  font-size: 0.84rem;
  line-height: 1.6;
}

.detail-row b {
  color: var(--cobalt);
  font-size: 0.8rem;
}

@media (min-width: 560px) {
  .itinerary-view {
    max-width: 680px;
    margin: 0 auto;
  }
}

@media (max-width: 360px) {
  .trip-hero h1 {
    font-size: 2.42rem;
  }

  .day-summary {
    gap: 10px;
    grid-template-columns: 48px minmax(0, 1fr) 20px;
  }

  .day-number {
    width: 44px;
    height: 44px;
  }

  .timeline-item {
    gap: 10px;
    grid-template-columns: 44px minmax(0, 1fr);
  }

  .timeline-heading {
    gap: 7px;
  }

  .amap-route-link {
    gap: 5px;
    padding-inline: 7px 8px;
  }
}
</style>
