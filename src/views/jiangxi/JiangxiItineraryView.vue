<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PorcelainPanel from '../../components/jiangxi/PorcelainPanel.vue'
import { jiangxiItineraryDays, type ItineraryDay } from '../../data/jiangxi'

function photoSpotCount(day: ItineraryDay) {
  return day.stops?.reduce((total, stop) => total + stop.photoSpots.length, 0) ?? 0
}

function verificationCount(day: ItineraryDay) {
  return day.stops?.reduce(
    (total, stop) => total + stop.photoSpots.filter((spot) => spot.status === 'verify').length,
    0,
  ) ?? 0
}
</script>

<template>
  <section class="itinerary-view space-view" aria-labelledby="itinerary-title">
    <header class="itinerary-heading">
      <div>
        <p class="eyebrow">Jan 01 — Jan 03</p>
        <h1 id="itinerary-title" class="jiangxi-serif">三天，路线已定</h1>
      </div>
      <span class="draft-pill">南昌 + 景德镇</span>
    </header>

    <p class="itinerary-intro">1 月 1 日从深圳北去南昌，连续住两晚；1 月 2 日按拍照动线走完滕王阁、万寿宫和八一广场；1 月 3 日早去景德镇游玩一天，晚上返深。</p>

    <PorcelainPanel class="route-banner" tone="tinted">
      <div>
        <span>固定路线</span>
        <strong>深圳 → 南昌 → 景德镇 → 深圳</strong>
      </div>
      <RouterLink to="/jiangxi/route">路线说明 <span aria-hidden="true">→</span></RouterLink>
    </PorcelainPanel>

    <PorcelainPanel class="photo-banner">
      <span class="photo-seal" aria-hidden="true">拍</span>
      <div>
        <strong>1 月 2 日已排 9 个拍照机位</strong>
        <p>路线顺序、手机焦段和构图提示都已放进当天时间轴；其中 3 个进入或预约条件需要出发前复核。</p>
      </div>
    </PorcelainPanel>

    <PorcelainPanel class="pending-banner">
      <span class="pending-seal">定</span>
      <div>
        <strong>去程已出票，改签仍在等结果</strong>
        <p>当前按 08:35 / ¥440 的已出票车次记账；06:55 / ¥390 只是候补目标。改签成功前，不把两人省下的 ¥100 提前写进已花费。</p>
      </div>
    </PorcelainPanel>

    <section class="day-section" aria-labelledby="day-title">
      <div class="day-section-head">
        <h2 id="day-title" class="jiangxi-serif">完整时间线</h2>
        <span>2027.01.01 — 2027.01.03</span>
      </div>

      <div class="day-list">
        <article
          v-for="day in jiangxiItineraryDays"
          :key="day.date"
          class="day-card"
          :class="[`day-card--${day.tone}`, { 'day-card--detailed': day.stops?.length }]"
        >
          <div class="day-summary">
            <div class="day-number" aria-hidden="true">
              <small>{{ day.weekday }}</small>
              <strong>{{ day.date }}</strong>
            </div>
            <div class="day-copy">
              <span>{{ day.kicker }}</span>
              <h3 class="jiangxi-serif">{{ day.title }}</h3>
              <p>{{ day.note }}</p>
              <small class="day-state">{{ day.state }}</small>
            </div>
            <span v-if="day.state.includes('待')" class="pending-dot" aria-hidden="true" />
          </div>

          <div v-if="day.stops?.length" class="day-detail">
            <div class="photo-overview">
              <div>
                <span>DAY 02 · PHOTO WALK</span>
                <strong>{{ photoSpotCount(day) }} 个机位</strong>
              </div>
              <small>{{ verificationCount(day) }} 个进入 / 预约条件待确认</small>
            </div>

            <ol class="stop-list" aria-label="1 月 2 日详细路线">
              <li v-for="(stop, index) in day.stops" :key="`${stop.time}-${stop.name}`" class="stop-item">
                <div class="stop-rail">
                  <time>{{ stop.time }}</time>
                  <span aria-hidden="true">{{ index + 1 }}</span>
                  <small>{{ stop.duration }}</small>
                </div>

                <div class="stop-body">
                  <h4 class="jiangxi-serif">{{ stop.name }}</h4>

                  <p v-if="stop.transport" class="stop-transport">
                    <span aria-hidden="true">↗</span>{{ stop.transport }}
                  </p>
                  <p v-if="stop.note" class="stop-note">{{ stop.note }}</p>

                  <p v-if="stop.reservation" class="stop-reservation">
                    <strong>待确认</strong>{{ stop.reservation }}
                  </p>

                  <div v-if="stop.photoSpots.length" class="photo-spots">
                    <article
                      v-for="spot in stop.photoSpots"
                      :key="spot.name"
                      class="photo-card"
                      :class="{ 'is-verify': spot.status === 'verify' }"
                    >
                      <div class="photo-topline">
                        <span class="photo-icon" aria-hidden="true">
                          <svg viewBox="0 0 20 20" fill="none">
                            <path d="M6.4 6.1 7.6 4.5h4.8l1.2 1.6h1.6a2 2 0 0 1 2 2v6.2a2 2 0 0 1-2 2H4.8a2 2 0 0 1-2-2V8.1a2 2 0 0 1 2-2h1.6Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" />
                            <circle cx="10" cy="11" r="2.8" stroke="currentColor" stroke-width="1.2" />
                          </svg>
                        </span>
                        <span class="photo-label">拍照机位</span>
                        <span v-if="spot.status === 'verify'" class="verify-pill">待确认</span>
                      </div>
                      <strong>{{ spot.name }}</strong>
                      <p>{{ spot.shot }}</p>
                      <div class="photo-meta">
                        <span>焦段 {{ spot.lens }}</span>
                        <span>{{ spot.access }}</span>
                      </div>
                    </article>
                  </div>
                </div>
              </li>
            </ol>

            <div class="photo-source">
              <span>机位参考</span>
              <a href="https://v.douyin.com/H6Qgw8d_vAE/" target="_blank" rel="noreferrer">南昌一日 6 景点 ↗</a>
              <a href="https://v.douyin.com/DxZNL9fQO2Q/" target="_blank" rel="noreferrer">滕王阁 7F 机位 ↗</a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <PorcelainPanel class="rule-panel">
      <div class="rule-head">
        <span class="rule-index">路线原则</span>
        <span>留一点弹性</span>
      </div>
      <ul>
        <li>1 月 1 日中午到南昌，当天只安排一个主区域，不把到达日塞满。</li>
        <li>1 月 2 日按“滕王阁 → 万寿宫 → 八一广场”顺路走，珠宝街只顺路停留；场馆预约冲突时优先保留外观机位。</li>
        <li>1 月 3 日早去景德镇，先寄存行李再玩；18:39 返深前给取行李和进站留足时间。</li>
      </ul>
    </PorcelainPanel>
  </section>
</template>

<style scoped>
.itinerary-view {
  display: grid;
  gap: 14px;
}

.itinerary-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
  padding: 6px 2px 0;
}

.itinerary-heading h1 {
  margin: 4px 0 0;
  font-size: 1.9rem;
  font-weight: 600;
  letter-spacing: -0.055em;
}

.draft-pill {
  flex: 0 0 auto;
  padding: 5px 9px;
  border: 1px solid rgba(49, 93, 130, 0.13);
  border-radius: 999px;
  color: var(--cobalt);
  background: rgba(255, 255, 255, 0.45);
  font-size: 0.56rem;
  font-weight: 700;
}

.itinerary-intro {
  max-width: 340px;
  margin: 0 2px 2px;
  color: var(--ink-muted);
  font-size: 0.65rem;
  line-height: 1.7;
}

.route-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px 15px;
}

.route-banner > div {
  display: grid;
  min-width: 0;
  gap: 2px;
}

.route-banner > div span {
  color: var(--ink-faint);
  font-size: 0.53rem;
  font-weight: 650;
}

.route-banner strong {
  overflow: hidden;
  font-size: 0.68rem;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.route-banner > a {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 4px;
  color: var(--cobalt);
  font-size: 0.56rem;
  font-weight: 700;
}

.photo-banner,
.pending-banner {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 15px;
}

.photo-banner {
  border-color: rgba(49, 93, 130, 0.14);
  background:
    radial-gradient(circle at 92% 12%, rgba(49, 93, 130, 0.08), transparent 7rem),
    rgba(248, 246, 240, 0.76);
}

.photo-seal,
.pending-seal {
  display: grid;
  width: 36px;
  height: 36px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 50%;
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 0.78rem;
}

.photo-seal {
  border: 1px solid rgba(49, 93, 130, 0.2);
  background: rgba(255, 255, 255, 0.55);
}

.pending-seal {
  border: 1px dashed rgba(133, 105, 78, 0.24);
  color: var(--tea);
}

.photo-banner strong,
.pending-banner strong {
  display: block;
  font-size: 0.68rem;
  font-weight: 700;
}

.photo-banner p,
.pending-banner p {
  margin: 3px 0 0;
  color: var(--ink-muted);
  font-size: 0.57rem;
  line-height: 1.6;
}

.day-section {
  display: grid;
  gap: 11px;
  padding-top: 5px;
}

.day-section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-inline: 2px;
}

.day-section-head h2 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -0.04em;
}

.day-section-head > span {
  color: var(--ink-faint);
  font-size: 0.5rem;
  font-weight: 650;
  text-align: right;
}

.day-list {
  position: relative;
  display: grid;
  gap: 8px;
}

.day-list::before {
  position: absolute;
  z-index: 0;
  top: 25px;
  bottom: 25px;
  left: 31px;
  width: 1px;
  background: rgba(49, 93, 130, 0.1);
  content: "";
}

.day-card {
  position: relative;
  z-index: 1;
  min-width: 0;
  padding: 13px 14px 13px 11px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 22px;
  background:
    radial-gradient(circle at 92% 15%, rgba(49, 93, 130, 0.055), transparent 7rem),
    rgba(251, 249, 244, 0.69);
}

.day-card--transfer {
  border-style: dashed;
}

.day-card--detailed {
  padding-bottom: 16px;
  box-shadow: 0 16px 36px rgba(45, 58, 51, 0.05);
}

.day-summary {
  display: grid;
  min-height: 64px;
  align-items: center;
  gap: 13px;
  grid-template-columns: 56px minmax(0, 1fr) 8px;
}

.day-number {
  display: grid;
  width: 56px;
  height: 64px;
  align-content: center;
  justify-items: center;
  gap: 0;
  border: 1px solid rgba(49, 93, 130, 0.14);
  border-radius: 18px;
  background: rgba(243, 240, 232, 0.86);
}

.day-number small {
  color: var(--ink-faint);
  font-size: 0.41rem;
  font-weight: 750;
  letter-spacing: 0.1em;
}

.day-number strong {
  color: var(--cobalt-deep);
  font-family: var(--font-serif);
  font-size: 0.88rem;
  font-weight: 600;
  line-height: 1.25;
}

.day-copy {
  min-width: 0;
}

.day-copy > span {
  color: var(--cobalt);
  font-size: 0.51rem;
  font-weight: 750;
  letter-spacing: 0.06em;
}

.day-copy h3 {
  margin: 3px 0 3px;
  font-size: 0.86rem;
  font-weight: 600;
  letter-spacing: -0.025em;
}

.day-copy p {
  margin: 0;
  color: var(--ink-faint);
  font-size: 0.56rem;
  line-height: 1.55;
}

.day-state {
  display: inline-block;
  margin-top: 6px;
  color: var(--tea);
  font-size: 0.48rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.pending-dot {
  width: 6px;
  height: 6px;
  border: 1px solid rgba(49, 93, 130, 0.3);
  border-radius: 50%;
  justify-self: end;
}

.day-card--transfer .pending-dot {
  border-color: rgba(133, 105, 78, 0.4);
  border-style: dashed;
}

.day-detail {
  min-width: 0;
  margin-top: 13px;
  padding-top: 14px;
  border-top: 1px solid rgba(49, 93, 130, 0.1);
}

.photo-overview {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 10px;
  padding: 11px 12px;
  border: 1px solid rgba(49, 93, 130, 0.11);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.46);
}

.photo-overview > div {
  display: grid;
  gap: 1px;
}

.photo-overview span {
  color: var(--ink-faint);
  font-size: 0.4rem;
  font-weight: 750;
  letter-spacing: 0.1em;
}

.photo-overview strong {
  color: var(--cobalt-deep);
  font-family: var(--font-serif);
  font-size: 0.84rem;
  font-weight: 600;
}

.photo-overview small {
  max-width: 128px;
  color: var(--tea);
  font-size: 0.44rem;
  font-weight: 700;
  line-height: 1.45;
  text-align: right;
}

.stop-list {
  position: relative;
  display: grid;
  gap: 0;
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
}

.stop-list::before {
  position: absolute;
  top: 8px;
  bottom: 12px;
  left: 11px;
  width: 1px;
  background: rgba(49, 93, 130, 0.11);
  content: "";
}

.stop-item {
  position: relative;
  display: grid;
  min-width: 0;
  gap: 10px;
  grid-template-columns: 48px minmax(0, 1fr);
}

.stop-item + .stop-item {
  margin-top: 11px;
  padding-top: 12px;
  border-top: 1px dashed rgba(49, 93, 130, 0.12);
}

.stop-rail {
  position: relative;
  z-index: 1;
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 4px;
}

.stop-rail time {
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 0.68rem;
  font-weight: 600;
  line-height: 1.1;
}

.stop-rail > span {
  display: grid;
  width: 23px;
  height: 23px;
  place-items: center;
  border: 1px solid rgba(49, 93, 130, 0.16);
  border-radius: 50%;
  color: var(--cobalt-deep);
  background: rgb(247, 244, 236);
  font-family: var(--font-serif);
  font-size: 0.46rem;
  font-weight: 600;
}

.stop-rail small {
  color: var(--ink-faint);
  font-size: 0.4rem;
  line-height: 1.3;
}

.stop-body {
  min-width: 0;
  padding-top: 1px;
}

.stop-body h4 {
  margin: 0;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.stop-transport,
.stop-note,
.stop-reservation {
  margin: 5px 0 0;
  font-size: 0.51rem;
  line-height: 1.55;
}

.stop-transport {
  display: flex;
  gap: 4px;
  color: var(--cobalt);
  font-weight: 650;
}

.stop-transport > span {
  flex: 0 0 auto;
}

.stop-note {
  color: var(--ink-muted);
}

.stop-reservation {
  padding: 7px 8px;
  border-left: 2px solid rgba(133, 105, 78, 0.45);
  border-radius: 0 8px 8px 0;
  color: #725d49;
  background: rgba(243, 234, 219, 0.55);
}

.stop-reservation strong {
  margin-right: 6px;
  font-size: 0.45rem;
  letter-spacing: 0.04em;
}

.photo-spots {
  display: grid;
  gap: 7px;
  margin-top: 9px;
}

.photo-card {
  min-width: 0;
  padding: 10px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 15px;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.68), rgba(246, 243, 235, 0.54));
}

.photo-card.is-verify {
  border-style: dashed;
  border-color: rgba(133, 105, 78, 0.28);
  background:
    linear-gradient(135deg, rgba(252, 249, 243, 0.76), rgba(240, 232, 218, 0.48));
}

.photo-topline {
  display: flex;
  align-items: center;
  gap: 5px;
}

.photo-icon {
  display: grid;
  width: 22px;
  height: 22px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 7px;
  color: var(--cobalt);
  background: rgba(49, 93, 130, 0.07);
}

.photo-icon svg {
  width: 15px;
  height: 15px;
}

.photo-label {
  color: var(--ink-faint);
  font-size: 0.41rem;
  font-weight: 750;
  letter-spacing: 0.08em;
}

.verify-pill {
  margin-left: auto;
  padding: 2px 5px;
  border: 1px solid rgba(133, 105, 78, 0.25);
  border-radius: 999px;
  color: #7b634d;
  font-size: 0.4rem;
  font-weight: 700;
}

.photo-card > strong {
  display: block;
  margin-top: 6px;
  color: var(--ink);
  font-size: 0.61rem;
  font-weight: 750;
}

.photo-card > p {
  margin: 4px 0 0;
  color: var(--ink-muted);
  font-size: 0.51rem;
  line-height: 1.6;
}

.photo-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 7px;
}

.photo-meta span {
  max-width: 100%;
  padding: 3px 6px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 999px;
  color: var(--cobalt);
  background: rgba(255, 255, 255, 0.46);
  font-size: 0.42rem;
  font-weight: 650;
  line-height: 1.35;
}

.photo-source {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px 10px;
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid rgba(49, 93, 130, 0.08);
}

.photo-source > span {
  color: var(--ink-faint);
  font-size: 0.42rem;
  font-weight: 700;
}

.photo-source a {
  color: var(--cobalt);
  font-size: 0.44rem;
  font-weight: 700;
}

.rule-panel {
  margin-top: 3px;
  padding: 15px 16px;
}

.rule-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.rule-index {
  color: var(--cobalt);
  font-size: 0.56rem;
  font-weight: 750;
  letter-spacing: 0.06em;
}

.rule-head > span:last-child {
  color: var(--ink-faint);
  font-family: var(--font-serif);
  font-size: 0.58rem;
  font-style: italic;
}

.rule-panel ul {
  display: grid;
  gap: 5px;
  margin: 11px 0 0;
  padding: 0;
  color: var(--ink-muted);
  font-size: 0.59rem;
  line-height: 1.6;
  list-style: none;
}

.rule-panel li {
  position: relative;
  padding-left: 12px;
}

.rule-panel li::before {
  position: absolute;
  top: 0.66em;
  left: 0;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--celadon);
  content: "";
}

@media (max-width: 360px) {
  .route-banner {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }

  .day-summary {
    grid-template-columns: 50px minmax(0, 1fr) 6px;
    gap: 10px;
  }

  .day-number {
    width: 50px;
  }

  .day-list::before {
    left: 28px;
  }

  .photo-overview {
    align-items: flex-start;
    flex-direction: column;
  }

  .photo-overview small {
    max-width: none;
    text-align: left;
  }

  .stop-item {
    gap: 8px;
    grid-template-columns: 43px minmax(0, 1fr);
  }

  .stop-list::before {
    left: 10px;
  }
}
</style>