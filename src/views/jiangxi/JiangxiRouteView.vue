<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PorcelainPanel from '../../components/jiangxi/PorcelainPanel.vue'
import { jiangxiRouteStops, transferDecision } from '../../data/jiangxi'
</script>

<template>
  <section class="route-view space-view" aria-labelledby="route-title">
    <header class="route-heading">
      <div>
        <p class="eyebrow">Route fixed</p>
        <h1 id="route-title" class="jiangxi-serif">路线已定</h1>
      </div>
      <span class="route-pill">方案 B</span>
    </header>

    <p class="route-intro">上饶进、南昌出。1 月 1 日葛仙村日游后回上饶市区，1 日、2 日连住两晚；1 月 3 日早上去南昌并住一晚。</p>

    <PorcelainPanel class="route-summary" tone="tinted">
      <div class="summary-top">
        <span>跨年路线</span>
        <strong>深圳 → 上饶 → 南昌 → 深圳</strong>
      </div>
      <ol class="route-strip" aria-label="路线概览">
        <li>
          <span>12.31</span>
          <strong>深圳</strong>
          <small>20:00 · D22</small>
        </li>
        <li class="route-arrow" aria-hidden="true">→</li>
        <li>
          <span>01.01—02</span>
          <strong>上饶</strong>
          <small>葛仙村日游 · 上饶连住 2 晚</small>
        </li>
        <li class="route-arrow" aria-hidden="true">→</li>
        <li>
          <span>01.03—04</span>
          <strong>南昌</strong>
          <small>早高铁 · 下午返深</small>
        </li>
      </ol>
    </PorcelainPanel>

    <div class="stop-list">
      <article
        v-for="stop in jiangxiRouteStops"
        :key="stop.id"
        class="stop-card"
        :class="`stop-card--${stop.status}`"
      >
        <div class="stop-card__head">
          <span>{{ stop.kicker }}</span>
          <span class="stop-state">{{ stop.statusLabel }}</span>
        </div>

        <div class="stop-card__main">
          <div class="stop-glyph" aria-hidden="true">{{ stop.glyph }}</div>
          <div class="stop-copy">
            <div class="stop-title-row">
              <h2 class="jiangxi-serif">{{ stop.name }}</h2>
              <span>{{ stop.range }}</span>
            </div>
            <p>{{ stop.summary }}</p>
          </div>
        </div>

        <ul class="stop-points">
          <li v-for="point in stop.points" :key="point">{{ point }}</li>
        </ul>
      </article>
    </div>

    <PorcelainPanel class="decision-panel">
      <div class="decision-head">
        <div>
          <span>{{ transferDecision.kicker }}</span>
          <h2 class="jiangxi-serif">{{ transferDecision.route }}</h2>
        </div>
        <span class="decision-mark">{{ transferDecision.marker }}</span>
      </div>
      <p class="decision-summary">{{ transferDecision.summary }}</p>

      <div class="decision-option">
        <span>{{ transferDecision.choice.label }}</span>
        <strong>{{ transferDecision.choice.title }}</strong>
        <p>{{ transferDecision.choice.note }}</p>
      </div>

      <div class="decision-todo">
        <span>{{ transferDecision.todoTitle }}</span>
        <p>{{ transferDecision.todo }}</p>
      </div>
    </PorcelainPanel>

    <RouterLink class="next-link" to="/jiangxi/itinerary">
      <span>查看四日时间线</span>
      <span aria-hidden="true">→</span>
    </RouterLink>
  </section>
</template>

<style scoped>
.route-view {
  display: grid;
  gap: 14px;
}

.route-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
  padding: 6px 2px 0;
}

.route-heading h1 {
  margin: 4px 0 0;
  font-size: 2rem;
  font-weight: 600;
  letter-spacing: -0.055em;
}

.route-pill {
  flex: 0 0 auto;
  padding: 5px 9px;
  border: 1px solid rgba(49, 93, 130, 0.13);
  border-radius: 999px;
  color: var(--cobalt);
  background: rgba(255, 255, 255, 0.45);
  font-size: 0.54rem;
  font-weight: 700;
}

.route-intro {
  max-width: 340px;
  margin: 0 2px 2px;
  color: var(--ink-muted);
  font-size: 0.65rem;
  line-height: 1.7;
}

.route-summary {
  overflow: hidden;
  padding: 16px;
}

.summary-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 13px;
  border-bottom: 1px solid var(--hairline);
}

.summary-top span {
  flex: 0 0 auto;
  color: var(--ink-faint);
  font-size: 0.54rem;
  font-weight: 650;
}

.summary-top strong {
  min-width: 0;
  overflow: hidden;
  font-size: 0.66rem;
  font-weight: 700;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.route-strip {
  display: grid;
  align-items: start;
  gap: 5px;
  margin: 15px 0 0;
  padding: 0;
  list-style: none;
  grid-template-columns: minmax(0, 1fr) 10px minmax(0, 1.2fr) 10px minmax(0, 1.15fr);
}

.route-strip li:not(.route-arrow) {
  display: grid;
  min-width: 0;
  gap: 2px;
}

.route-strip li > span {
  color: var(--cobalt);
  font-size: 0.49rem;
  font-weight: 750;
  letter-spacing: 0.03em;
}

.route-strip li > strong {
  font-family: var(--font-serif);
  font-size: 0.89rem;
  font-weight: 600;
}

.route-strip li > small {
  overflow: hidden;
  color: var(--ink-faint);
  font-size: 0.48rem;
  line-height: 1.45;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.route-strip .route-arrow {
  padding-top: 15px;
  color: rgba(49, 93, 130, 0.42);
  font-size: 0.68rem;
  text-align: center;
}

.stop-list {
  display: grid;
  gap: 10px;
}

.stop-card {
  position: relative;
  overflow: hidden;
  display: grid;
  min-width: 0;
  gap: 14px;
  padding: 16px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 24px;
  background:
    radial-gradient(circle at 94% 11%, rgba(49, 93, 130, 0.06), transparent 8rem),
    rgba(251, 249, 244, 0.68);
}

.stop-card::after {
  position: absolute;
  right: -42px;
  bottom: -54px;
  width: 136px;
  height: 136px;
  border: 1px dashed rgba(49, 93, 130, 0.09);
  border-radius: 50%;
  content: "";
}

.stop-card--station-pending {
  border-color: rgba(133, 105, 78, 0.14);
  background:
    radial-gradient(circle at 94% 11%, rgba(133, 105, 78, 0.07), transparent 8rem),
    rgba(251, 249, 244, 0.68);
}

.stop-card__head {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.stop-card__head > span:first-child {
  color: var(--tea);
  font-size: 0.53rem;
  font-weight: 750;
  letter-spacing: 0.05em;
}

.stop-state {
  flex: 0 0 auto;
  padding: 4px 8px;
  border-radius: 999px;
  color: var(--cobalt-deep);
  background: rgba(49, 93, 130, 0.08);
  font-size: 0.49rem;
  font-weight: 700;
}

.stop-card--station-pending .stop-state {
  color: var(--tea);
  background: rgba(133, 105, 78, 0.08);
}

.stop-card__main {
  position: relative;
  z-index: 1;
  display: grid;
  min-width: 0;
  align-items: center;
  gap: 12px;
  grid-template-columns: 52px minmax(0, 1fr);
}

.stop-glyph {
  display: grid;
  width: 52px;
  height: 58px;
  place-items: center;
  border: 1px solid rgba(49, 93, 130, 0.13);
  border-radius: 18px;
  color: var(--cobalt);
  background: rgba(243, 240, 232, 0.8);
  font-family: var(--font-serif);
  font-size: 1.25rem;
}

.stop-card--station-pending .stop-glyph {
  border-color: rgba(133, 105, 78, 0.15);
  color: var(--tea);
}

.stop-copy {
  min-width: 0;
}

.stop-title-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}

.stop-title-row h2 {
  margin: 0;
  font-size: 1.42rem;
  font-weight: 600;
  letter-spacing: -0.04em;
}

.stop-title-row > span {
  flex: 0 0 auto;
  color: var(--ink-faint);
  font-size: 0.5rem;
  font-weight: 650;
}

.stop-copy p {
  margin: 5px 0 0;
  color: var(--ink-muted);
  font-size: 0.59rem;
  line-height: 1.65;
}

.stop-points {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 5px;
  margin: 0;
  padding: 12px 0 0;
  border-top: 1px solid var(--hairline);
  color: var(--ink-muted);
  font-size: 0.56rem;
  line-height: 1.45;
  list-style: none;
}

.stop-points li {
  position: relative;
  padding-left: 12px;
}

.stop-points li::before {
  position: absolute;
  top: 0.6em;
  left: 0;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--celadon);
  content: "";
}

.decision-panel {
  padding: 16px;
}

.decision-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.decision-head > div {
  display: grid;
  gap: 2px;
}

.decision-head > div > span {
  color: var(--tea);
  font-size: 0.51rem;
  font-weight: 750;
  letter-spacing: 0.05em;
}

.decision-head h2 {
  margin: 0;
  font-size: 1.3rem;
  font-weight: 600;
  letter-spacing: -0.035em;
}

.decision-mark {
  display: grid;
  width: 38px;
  height: 38px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(133, 105, 78, 0.24);
  border-radius: 50%;
  color: var(--tea);
  font-family: var(--font-serif);
  font-size: 0.72rem;
}

.decision-summary {
  margin: 10px 0 0;
  color: var(--ink-muted);
  font-size: 0.59rem;
  line-height: 1.65;
}

.decision-option {
  display: grid;
  min-width: 0;
  gap: 2px;
  margin-top: 12px;
  padding: 11px 12px;
  border: 1px solid rgba(126, 157, 150, 0.14);
  border-radius: 15px;
  background: rgba(126, 157, 150, 0.075);
}

.decision-todo {
  display: grid;
  gap: 3px;
  margin-top: 8px;
  padding: 11px 12px;
  border: 1px dashed rgba(133, 105, 78, 0.16);
  border-radius: 15px;
  background: rgba(133, 105, 78, 0.045);
}

.decision-todo > span {
  color: var(--tea);
  font-size: 0.49rem;
  font-weight: 750;
  letter-spacing: 0.04em;
}

.decision-todo p {
  margin: 0;
  color: var(--ink-muted);
  font-size: 0.55rem;
  line-height: 1.55;
}

.decision-option > span {
  color: var(--tea);
  font-size: 0.47rem;
  font-weight: 750;
  letter-spacing: 0.05em;
}

.decision-option strong {
  font-size: 0.64rem;
  font-weight: 700;
}

.decision-option p {
  margin: 1px 0 0;
  color: var(--ink-faint);
  font-size: 0.54rem;
  line-height: 1.5;
}

.next-link {
  display: flex;
  min-height: 50px;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 2px;
  padding: 0 16px;
  border-radius: 17px;
  color: #fbf9f4;
  background: var(--cobalt-deep);
  font-size: 0.66rem;
  font-weight: 700;
}

@media (max-width: 360px) {
  .route-heading h1 {
    font-size: 1.8rem;
  }

  .summary-top {
    align-items: flex-start;
    flex-direction: column;
    gap: 3px;
  }

  .summary-top strong {
    text-align: left;
    white-space: normal;
  }

  .route-strip {
    grid-template-columns: minmax(0, 1fr) 8px minmax(0, 1.2fr) 8px minmax(0, 1.15fr);
  }

  .stop-card__main {
    grid-template-columns: 46px minmax(0, 1fr);
  }

  .stop-glyph {
    width: 46px;
  }

  .stop-title-row {
    align-items: flex-start;
    flex-direction: column;
    gap: 2px;
  }
}
</style>
