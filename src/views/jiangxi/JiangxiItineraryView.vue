<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PorcelainPanel from '../../components/jiangxi/PorcelainPanel.vue'
import { jiangxiItineraryDays } from '../../data/jiangxi'
</script>

<template>
  <section class="itinerary-view space-view" aria-labelledby="itinerary-title">
    <header class="itinerary-heading">
      <div>
        <p class="eyebrow">Dec 31 — Jan 04</p>
        <h1 id="itinerary-title" class="jiangxi-serif">四天，路线已定</h1>
      </div>
      <span class="draft-pill">跨年版</span>
    </header>

    <p class="itinerary-intro">从 D22 夜车开始，1 月 1 日葛仙村日游后回上饶市区，1 日、2 日连住两晚；3 日早上去南昌并住一晚。</p>

    <PorcelainPanel class="route-banner" tone="tinted">
      <div>
        <span>固定路线</span>
        <strong>深圳 → 上饶 → 南昌 → 深圳</strong>
      </div>
      <RouterLink to="/jiangxi/route">路线说明 <span aria-hidden="true">→</span></RouterLink>
    </PorcelainPanel>

    <PorcelainPanel class="pending-banner">
      <span class="pending-seal">定</span>
      <div>
        <strong>方案 B：1 月 3 日早上出发</strong>
        <p>1 月 1 日、2 日都住上饶市区，酒店位置待定；3 日早高铁去南昌。南昌具体车站待确认，优先与返深同站。</p>
      </div>
    </PorcelainPanel>

    <section class="day-section" aria-labelledby="day-title">
      <div class="day-section-head">
        <h2 id="day-title" class="jiangxi-serif">完整时间线</h2>
        <span>2026.12.31 — 2027.01.04</span>
      </div>

      <div class="day-list">
        <article v-for="day in jiangxiItineraryDays" :key="day.date" class="day-card" :class="`day-card--${day.tone}`">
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
        </article>
      </div>
    </section>

    <PorcelainPanel class="rule-panel">
      <div class="rule-head">
        <span class="rule-index">路线原则</span>
        <span>留一点弹性</span>
      </div>
      <ul>
        <li>12 月 31 日晚是旅行开始，不把这一晚算成完整游玩日。</li>
        <li>葛仙村日游后回上饶市区，1 月 1 日、2 日不换酒店，减少搬运行李。</li>
        <li>1 月 3 日早上去南昌，1 月 4 日下午返深；返程前给市区到高铁站留足时间。</li>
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

.pending-banner {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 15px;
}

.pending-seal {
  display: grid;
  width: 36px;
  height: 36px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px dashed rgba(133, 105, 78, 0.24);
  border-radius: 50%;
  color: var(--tea);
  font-family: var(--font-serif);
  font-size: 0.78rem;
}

.pending-banner strong {
  display: block;
  font-size: 0.68rem;
  font-weight: 700;
}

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
  display: grid;
  min-height: 121px;
  align-items: center;
  gap: 13px;
  padding: 13px 14px 13px 11px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 22px;
  background:
    radial-gradient(circle at 92% 15%, rgba(49, 93, 130, 0.055), transparent 7rem),
    rgba(251, 249, 244, 0.69);
  grid-template-columns: 56px minmax(0, 1fr) 8px;
}

.day-card--transfer {
  border-style: dashed;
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

  .day-card {
    grid-template-columns: 50px minmax(0, 1fr) 6px;
    gap: 10px;
  }

  .day-number {
    width: 50px;
  }

  .day-list::before {
    left: 28px;
  }
}
</style>
