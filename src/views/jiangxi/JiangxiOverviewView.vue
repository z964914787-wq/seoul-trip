<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import PorcelainPanel from '../../components/jiangxi/PorcelainPanel.vue'
import { useShortlist } from '../../composables/useShortlist'
import { selectionGoal } from '../../data/jiangxi'

const { jointlyChosen, involvedCount } = useShortlist()

const jointNames = computed(() => jointlyChosen.value.map((candidate) => candidate.name).join('、'))
const progressWidth = computed(() =>
  `${Math.min(100, (jointlyChosen.value.length / selectionGoal) * 100)}%`,
)
const remainingCount = computed(() => Math.max(0, selectionGoal - jointlyChosen.value.length))
</script>

<template>
  <section class="overview-view space-view" aria-labelledby="jiangxi-title">
    <section class="plan-hero porcelain-crackle">
      <div class="hero-topline">
        <span>江西 · 赣北</span>
        <span class="hero-status"><i />规划中</span>
      </div>

      <div class="hero-main">
        <div class="hero-copy">
          <h1 id="jiangxi-title" class="jiangxi-serif">
            先选两处，<br />
            <em>慢慢走。</em>
          </h1>
          <p>不急着做满四天。先把你和我都想去的地方，选成这次旅行的骨架。</p>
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
          <span>时间</span>
          <strong>元旦 4 天</strong>
        </div>
        <div>
          <span>同行</span>
          <strong>2 人</strong>
        </div>
        <div>
          <span>目标</span>
          <strong>选 2 处</strong>
        </div>
      </div>
    </section>

    <PorcelainPanel class="province-note" tone="tinted">
      <div class="province-note__top">
        <span class="tiny-seal">赣</span>
        <div>
          <strong>先定组合，再排路线</strong>
          <p>庐山、景德镇、上饶和南昌都先保留。冬季山景会在庐山与上饶三清山之间重点比较。</p>
        </div>
      </div>
    </PorcelainPanel>

    <PorcelainPanel class="progress-panel" tone="tinted">
      <div class="progress-head">
        <div>
          <p class="eyebrow">Our shortlist</p>
          <h2 class="jiangxi-serif">我们的共同选择</h2>
        </div>
        <div class="selection-count" aria-label="共同选择进度">
          <strong>{{ jointlyChosen.length }}</strong>
          <span>/ {{ selectionGoal }}</span>
        </div>
      </div>

      <div class="progress-summary">
        <strong>{{ jointNames || '还没有共同选中' }}</strong>
        <span>{{ involvedCount }} 个地点已有人表态</span>
      </div>

      <div class="progress-track" aria-hidden="true">
        <span :style="{ width: progressWidth }" />
      </div>

      <RouterLink class="primary-link" to="/jiangxi/places">
        <span>{{ remainingCount ? '继续选地点' : '调整共同选择' }}</span>
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M4.5 10h11M11.5 6l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </RouterLink>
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
            <strong>四日行程</strong>
            <small>{{ jointlyChosen.length ? '先看四天空白骨架' : '地点选定后再开始编排' }}</small>
          </span>
          <span class="quick-arrow" aria-hidden="true">↗</span>
        </RouterLink>

        <RouterLink class="quick-link" to="/jiangxi/prep">
          <span class="quick-index">04</span>
          <span class="quick-copy">
            <strong>行前准备</strong>
            <small>交通、住宿与预约先留好位置</small>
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
    radial-gradient(circle at 92% 16%, rgba(49, 93, 130, 0.11), transparent 12rem),
    linear-gradient(150deg, rgba(255, 255, 255, 0.75), rgba(235, 232, 222, 0.72));
  box-shadow: var(--shadow-card);
}

.hero-topline {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--cobalt);
  font-size: 0.62rem;
  font-weight: 750;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.hero-status {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--ink-muted);
}

.hero-status i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--cobalt);
  box-shadow: 0 0 0 4px rgba(49, 93, 130, 0.08);
}

.hero-main {
  position: relative;
  z-index: 1;
  display: grid;
  min-height: 182px;
  align-items: center;
  gap: 8px;
  grid-template-columns: minmax(0, 1fr) 98px;
}

.hero-copy h1 {
  margin: 14px 0 12px;
  font-size: clamp(2.3rem, 10.5vw, 3rem);
  font-weight: 600;
  letter-spacing: -0.065em;
  line-height: 1.07;
}

.hero-copy h1 em {
  color: var(--cobalt-deep);
  font-style: normal;
}

.hero-copy p {
  max-width: 255px;
  margin: 0;
  color: var(--ink-muted);
  font-size: 0.69rem;
  line-height: 1.7;
}

.hero-dish {
  position: relative;
  display: grid;
  width: 94px;
  height: 94px;
  place-items: center;
  justify-self: end;
  border: 1px solid rgba(49, 93, 130, 0.22);
  border-radius: 50%;
  background:
    radial-gradient(circle at 35% 28%, rgba(255, 255, 255, 0.95), transparent 30%),
    radial-gradient(circle, rgba(49, 93, 130, 0.035), transparent 66%),
    #f1eee5;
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
  font-size: 0.65rem;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.province-note {
  margin-top: -5px;
}

.province-note__top {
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

.province-note strong {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
}

.province-note p {
  margin: 3px 0 0;
  color: var(--ink-muted);
  font-size: 0.63rem;
  line-height: 1.65;
}

.progress-panel {
  padding: 16px;
}

.progress-head,
.progress-summary {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
}

.progress-head h2 {
  margin: 4px 0 0;
  font-size: 1.35rem;
  font-weight: 600;
  letter-spacing: -0.04em;
}

.selection-count {
  display: flex;
  flex: 0 0 auto;
  align-items: baseline;
  gap: 2px;
  color: var(--ink-faint);
}

.selection-count strong {
  color: var(--cobalt-deep);
  font-family: var(--font-serif);
  font-size: 1.6rem;
  font-weight: 600;
}

.selection-count span {
  font-size: 0.62rem;
  font-weight: 650;
}

.progress-summary {
  align-items: flex-start;
  margin-top: 13px;
  flex-direction: column;
  gap: 2px;
}

.progress-summary strong {
  font-size: 0.7rem;
  font-weight: 700;
}

.progress-summary span {
  color: var(--ink-faint);
  font-size: 0.57rem;
}

.progress-track {
  height: 3px;
  margin: 12px 0 14px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(49, 93, 130, 0.09);
}

.progress-track span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--cobalt), var(--celadon));
  transition: width 240ms ease;
}

.primary-link {
  display: flex;
  min-height: 46px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 14px;
  border-radius: 15px;
  color: #fbf9f4;
  background: var(--cobalt-deep);
  font-size: 0.68rem;
  font-weight: 700;
}

.primary-link svg {
  width: 18px;
  height: 18px;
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
