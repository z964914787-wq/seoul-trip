<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PorcelainPanel from '../../components/jiangxi/PorcelainPanel.vue'
import { jiangxiItineraryDays } from '../../data/jiangxi'
</script>

<template>
  <section class="overview-view space-view" aria-labelledby="jiangxi-title">
    <section class="plan-hero porcelain-crackle">
      <div class="hero-topline">
        <span>江西 · 跨年三日</span>
        <span class="hero-status"><i />路线已定</span>
      </div>

      <div class="hero-main">
        <div class="hero-copy">
          <h1 id="jiangxi-title" class="jiangxi-serif">
            南昌两晚，<br />
            <em>景德镇一日。</em>
          </h1>
          <p>1 月 1 日从深圳北出发，南昌连续住两晚，1 月 3 日早去景德镇玩一天，晚上直接返深。</p>
        </div>

        <div class="hero-dish" aria-hidden="true">
          <span class="dish-orbit dish-orbit--outer" />
          <span class="dish-orbit dish-orbit--inner" />
          <span class="dish-flower">赣</span>
        </div>
      </div>

      <div class="overview-grid" aria-label="旅程概要">
        <div>
          <span>出发</span>
          <strong>深圳</strong>
        </div>
        <div>
          <span>去程</span>
          <strong>01.01 08:35</strong>
        </div>
        <div>
          <span>返程</span>
          <strong>01.03 晚</strong>
        </div>
        <div>
          <span>同行</span>
          <strong>2 人</strong>
        </div>
      </div>
    </section>

    <PorcelainPanel class="route-note" tone="tinted">
      <div class="route-note__head">
        <span class="tiny-seal">定</span>
        <div>
          <strong>三日路线已干净收口</strong>
          <p>去程已出票、南昌酒店已订；06:55 的 ¥390 车票只是改签候补，成功后再把费用从 ¥880 调到 ¥780。</p>
        </div>
      </div>
    </PorcelainPanel>

    <PorcelainPanel class="route-panel">
      <div class="route-panel__head">
        <div>
          <p class="eyebrow">Our route</p>
          <h2 class="jiangxi-serif">三天怎么走</h2>
        </div>
        <RouterLink to="/jiangxi/route">路线详情 <span aria-hidden="true">→</span></RouterLink>
      </div>

      <div class="route-flow">
        <div v-for="day in jiangxiItineraryDays" :key="day.date" class="route-flow__item" :class="`route-flow__item--${day.tone}`">
          <span>{{ day.date }}</span>
          <i aria-hidden="true" />
          <strong>{{ day.title }}</strong>
        </div>
      </div>
    </PorcelainPanel>

    <section class="quick-section" aria-labelledby="quick-title">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Next</p>
          <h2 id="quick-title" class="jiangxi-serif">从这个空间继续</h2>
        </div>
      </div>

      <div class="quick-list">
        <RouterLink class="quick-link" to="/jiangxi/itinerary">
          <span class="quick-index">03</span>
          <span class="quick-copy">
            <strong>三日行程</strong>
            <small>查看 01.01 出发到 01.03 返深的完整时间线</small>
          </span>
          <span class="quick-arrow" aria-hidden="true">↗</span>
        </RouterLink>

        <RouterLink class="quick-link" to="/jiangxi/prep">
          <span class="quick-index">04</span>
          <span class="quick-copy">
            <strong>行前准备</strong>
            <small>改签结果、景德镇段开售、行李寄存和早班车</small>
          </span>
          <span class="quick-arrow" aria-hidden="true">↗</span>
        </RouterLink>

        <RouterLink class="quick-link" to="/jiangxi/expenses">
          <span class="quick-index">05</span>
          <span class="quick-copy">
            <strong>旅费簿</strong>
            <small>记一笔并实时查看交通、住宿、餐饮等分类占比</small>
          </span>
          <span class="quick-arrow" aria-hidden="true">↗</span>
        </RouterLink>
      </div>
    </section>
  </section>
</template>

<style scoped>
.overview-view {
  display: grid;
  gap: 18px;
}

.plan-hero {
  overflow: hidden;
  padding: 19px 18px 17px;
  border: 1px solid rgba(49, 93, 130, 0.13);
  border-radius: 30px;
  background:
    radial-gradient(circle at 83% 16%, rgba(49, 93, 130, 0.09), transparent 10rem),
    linear-gradient(145deg, rgba(251, 249, 244, 0.92), rgba(236, 235, 226, 0.9));
  box-shadow:
    inset 0 0 0 7px rgba(255, 255, 255, 0.3),
    0 16px 34px rgba(49, 93, 130, 0.08);
}

.hero-topline {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: var(--ink-faint);
  font-size: 0.54rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.hero-status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--cobalt);
}

.hero-status i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 0 4px rgba(49, 93, 130, 0.08);
}

.hero-main {
  position: relative;
  z-index: 1;
  display: grid;
  align-items: center;
  gap: 12px;
  padding: 28px 0 25px;
  grid-template-columns: minmax(0, 1fr) 105px;
}

.hero-copy {
  min-width: 0;
}

.hero-copy h1 {
  margin: 0;
  font-size: clamp(2.55rem, 12vw, 3.5rem);
  font-weight: 600;
  letter-spacing: -0.075em;
  line-height: 1.02;
}

.hero-copy h1 em {
  color: var(--cobalt);
  font-style: normal;
}

.hero-copy p {
  max-width: 245px;
  margin: 14px 0 0;
  color: var(--ink-muted);
  font-size: 0.67rem;
  line-height: 1.7;
}

.hero-dish {
  position: relative;
  display: grid;
  width: 105px;
  height: 105px;
  place-items: center;
  border-radius: 50%;
  background: rgba(241, 238, 229, 0.9);
  box-shadow:
    inset 0 0 0 7px rgba(255, 255, 255, 0.38),
    0 14px 30px rgba(49, 93, 130, 0.08);
}

.dish-orbit {
  position: absolute;
  border-radius: 50%;
}

.dish-orbit--outer {
  inset: -9px;
  border: 1px dashed rgba(49, 93, 130, 0.14);
}

.dish-orbit--inner {
  inset: 13px;
  border: 1px solid rgba(49, 93, 130, 0.13);
}

.dish-flower {
  display: grid;
  width: 46px;
  height: 46px;
  place-items: center;
  border: 1px solid rgba(49, 93, 130, 0.16);
  border-radius: 46% 54% 48% 52%;
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 1.26rem;
  transform: rotate(-5deg);
}

.overview-grid {
  position: relative;
  z-index: 1;
  display: grid;
  padding-top: 14px;
  border-top: 1px solid var(--hairline);
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.overview-grid > div {
  display: grid;
  min-width: 0;
  gap: 2px;
  padding-left: 10px;
  border-left: 1px solid var(--hairline);
}

.overview-grid > div:first-child {
  padding-left: 0;
  border-left: 0;
}

.overview-grid span {
  color: var(--ink-faint);
  font-size: 0.52rem;
  font-weight: 650;
}

.overview-grid strong {
  overflow: hidden;
  font-size: 0.63rem;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.route-note {
  margin-top: -5px;
}

.route-note__head {
  display: flex;
  align-items: flex-start;
  gap: 11px;
}

.tiny-seal {
  display: grid;
  width: 34px;
  height: 34px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(49, 93, 130, 0.16);
  border-radius: 50%;
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 0.8rem;
}

.route-note strong {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
}

.route-note p {
  margin: 3px 0 0;
  color: var(--ink-muted);
  font-size: 0.63rem;
  line-height: 1.65;
}

.route-panel {
  overflow: hidden;
  padding: 16px;
}

.route-panel__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.route-panel__head h2 {
  margin: 4px 0 0;
  font-size: 1.35rem;
  font-weight: 600;
  letter-spacing: -0.04em;
}

.route-panel__head > a {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 4px;
  color: var(--cobalt);
  font-size: 0.57rem;
  font-weight: 700;
}

.route-flow {
  position: relative;
  display: grid;
  gap: 0;
  margin-top: 14px;
}

.route-flow::before {
  position: absolute;
  top: 12px;
  bottom: 12px;
  left: 41px;
  width: 1px;
  background: rgba(49, 93, 130, 0.12);
  content: "";
}

.route-flow__item {
  position: relative;
  display: grid;
  min-height: 42px;
  align-items: center;
  gap: 9px;
  grid-template-columns: 32px 13px minmax(0, 1fr);
}

.route-flow__item > span {
  color: var(--ink-faint);
  font-family: var(--font-serif);
  font-size: 0.57rem;
  font-style: italic;
  text-align: right;
}

.route-flow__item > i {
  position: relative;
  z-index: 1;
  width: 7px;
  height: 7px;
  border: 1px solid rgba(49, 93, 130, 0.3);
  border-radius: 50%;
  background: var(--theme-raised);
  justify-self: center;
}

.route-flow__item > strong {
  min-width: 0;
  overflow: hidden;
  font-size: 0.64rem;
  font-weight: 650;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.route-flow__item--transfer > i {
  border-style: dashed;
}

.route-flow__item--return > i {
  background: var(--celadon);
}

.quick-section {
  display: grid;
  gap: 11px;
  padding: 2px 1px 4px;
}

.section-heading {
  padding-inline: 2px;
}

.section-heading h2 {
  margin: 4px 0 0;
  font-size: 1.55rem;
  font-weight: 600;
  letter-spacing: -0.045em;
}

.quick-list {
  display: grid;
  gap: 8px;
}

.quick-link {
  display: grid;
  min-height: 66px;
  align-items: center;
  gap: 11px;
  padding: 12px 13px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 19px;
  background: rgba(251, 249, 244, 0.56);
  grid-template-columns: 28px minmax(0, 1fr) 24px;
}

.quick-index {
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 0.65rem;
  font-style: italic;
}

.quick-copy {
  display: grid;
  min-width: 0;
  gap: 2px;
}

.quick-copy strong {
  font-family: var(--font-serif);
  font-size: 0.84rem;
  font-weight: 600;
}

.quick-copy small {
  overflow: hidden;
  color: var(--ink-faint);
  font-size: 0.57rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.quick-arrow {
  display: grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border: 1px solid rgba(49, 93, 130, 0.12);
  border-radius: 50%;
  color: var(--cobalt);
  font-size: 0.65rem;
}

@media (max-width: 360px) {
  .hero-main {
    grid-template-columns: minmax(0, 1fr) 80px;
  }

  .hero-dish {
    width: 78px;
    height: 78px;
  }

  .hero-copy h1 {
    font-size: 2.12rem;
  }
}
</style>
