<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import PorcelainPanel from '../../components/jiangxi/PorcelainPanel.vue'
import { useShortlist } from '../../composables/useShortlist'
import { selectionGoal } from '../../data/jiangxi'

const { jointlyChosen } = useShortlist()

const selectionReady = computed(() => jointlyChosen.value.length >= selectionGoal)
const jointNames = computed(() => jointlyChosen.value.map((candidate) => candidate.name).join('、'))
const firstPlace = computed(() => jointlyChosen.value[0]?.name ?? '第一处待定')
const secondPlace = computed(() => jointlyChosen.value[1]?.name ?? '第二处待定')

const days = computed(() => [
  {
    index: '01',
    kicker: '抵达',
    title: `深圳 → ${firstPlace.value}`,
    note: '交通方式与到达时间待地点确认',
    tone: 'arrival',
  },
  {
    index: '02',
    kicker: '慢游',
    title: firstPlace.value,
    note: '只留一个主区域，不被景点数量绑住',
    tone: 'focus',
  },
  {
    index: '03',
    kicker: '转场',
    title: `${firstPlace.value} → ${secondPlace.value}`,
    note: '把移动安排在白天，晚上留给住处附近',
    tone: 'transfer',
  },
  {
    index: '04',
    kicker: '返程',
    title: `${secondPlace.value} → 深圳`,
    note: '返程班次、行李和退房时间之后再补',
    tone: 'return',
  },
])
</script>

<template>
  <section class="itinerary-view space-view" aria-labelledby="itinerary-title">
    <header class="itinerary-heading">
      <div>
        <p class="eyebrow">Four days</p>
        <h1 id="itinerary-title" class="jiangxi-serif">四天，不塞满</h1>
      </div>
      <span class="draft-pill">骨架版</span>
    </header>

    <p class="itinerary-intro">四日行程只负责最终时间线。候选地点和取舍仍然留在“选两处”，这里先搭好四天的位置。</p>

    <PorcelainPanel class="selection-banner" :class="{ 'is-ready': selectionReady }" tone="tinted">
      <div>
        <span>当前共同选择</span>
        <strong>{{ jointNames || '还没有共同选中' }}</strong>
      </div>
      <span class="selection-state">{{ selectionReady ? '可以搭骨架' : '等待选满两处' }}</span>
    </PorcelainPanel>

    <PorcelainPanel v-if="!selectionReady" class="empty-note">
      <span class="empty-seal">候</span>
      <div>
        <strong>先选定两处，再决定每天怎么走</strong>
        <p>下面的 DAY 01–04 会先作为占位，不会提前堆进具体景点。</p>
        <RouterLink to="/jiangxi/places">回到选两处 <span aria-hidden="true">→</span></RouterLink>
      </div>
    </PorcelainPanel>

    <section class="day-section" aria-labelledby="day-title">
      <div class="day-section-head">
        <h2 id="day-title" class="jiangxi-serif">每日骨架</h2>
        <span>2027 · 元旦</span>
      </div>

      <div class="day-list">
        <article v-for="day in days" :key="day.index" class="day-card" :class="`day-card--${day.tone}`">
          <div class="day-number" aria-hidden="true">
            <small>DAY</small>
            <strong>{{ day.index }}</strong>
          </div>
          <div class="day-copy">
            <span>{{ day.kicker }}</span>
            <h3 class="jiangxi-serif">{{ day.title }}</h3>
            <p>{{ day.note }}</p>
          </div>
          <span class="pending-dot" aria-label="待确认" />
        </article>
      </div>
    </section>

    <PorcelainPanel class="rule-panel">
      <div class="rule-head">
        <span class="rule-index">路线原则</span>
        <span>先留白</span>
      </div>
      <ul>
        <li>深圳往返，优先减少无效折返。</li>
        <li>每天只安排一个主区域，剩下交给散步和吃饭。</li>
        <li>交通、住宿和预约确认后再写入时间线。</li>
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
  font-size: 2rem;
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

.selection-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px 15px;
}

.selection-banner > div {
  display: grid;
  min-width: 0;
  gap: 2px;
}

.selection-banner > div span {
  color: var(--ink-faint);
  font-size: 0.53rem;
  font-weight: 650;
}

.selection-banner strong {
  overflow: hidden;
  font-size: 0.7rem;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.selection-state {
  flex: 0 0 auto;
  padding: 5px 8px;
  border-radius: 999px;
  color: var(--ink-faint);
  background: rgba(32, 38, 34, 0.045);
  font-size: 0.52rem;
  font-weight: 700;
}

.selection-banner.is-ready .selection-state {
  color: var(--cobalt-deep);
  background: rgba(49, 93, 130, 0.09);
}

.empty-note {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 15px;
}

.empty-seal {
  display: grid;
  width: 36px;
  height: 36px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px dashed rgba(49, 93, 130, 0.2);
  border-radius: 50%;
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 0.78rem;
}

.empty-note strong {
  display: block;
  font-size: 0.68rem;
  font-weight: 700;
}

.empty-note p {
  margin: 3px 0 8px;
  color: var(--ink-muted);
  font-size: 0.57rem;
  line-height: 1.6;
}

.empty-note a {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--cobalt);
  font-size: 0.59rem;
  font-weight: 700;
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
  font-size: 0.54rem;
  font-weight: 650;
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
  left: 25px;
  width: 1px;
  background: rgba(49, 93, 130, 0.1);
  content: "";
}

.day-card {
  position: relative;
  z-index: 1;
  display: grid;
  min-height: 105px;
  align-items: center;
  gap: 13px;
  padding: 13px 15px 13px 12px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 22px;
  background:
    radial-gradient(circle at 92% 15%, rgba(49, 93, 130, 0.055), transparent 7rem),
    rgba(251, 249, 244, 0.69);
  grid-template-columns: 48px minmax(0, 1fr) 12px;
}

.day-number {
  display: grid;
  width: 48px;
  height: 56px;
  align-content: center;
  justify-items: center;
  gap: 0;
  border: 1px solid rgba(49, 93, 130, 0.14);
  border-radius: 17px;
  background: rgba(243, 240, 232, 0.86);
}

.day-number small {
  color: var(--ink-faint);
  font-size: 0.42rem;
  font-weight: 750;
  letter-spacing: 0.12em;
}

.day-number strong {
  color: var(--cobalt-deep);
  font-family: var(--font-serif);
  font-size: 1.28rem;
  font-weight: 600;
  line-height: 1.1;
}

.day-copy {
  min-width: 0;
}

.day-copy > span {
  color: var(--cobalt);
  font-size: 0.51rem;
  font-weight: 750;
  letter-spacing: 0.08em;
}

.day-copy h3 {
  overflow: hidden;
  margin: 3px 0 3px;
  font-size: 0.86rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.day-copy p {
  margin: 0;
  color: var(--ink-faint);
  font-size: 0.55rem;
  line-height: 1.5;
}

.pending-dot {
  width: 6px;
  height: 6px;
  border: 1px solid rgba(49, 93, 130, 0.3);
  border-radius: 50%;
  justify-self: end;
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
  .selection-banner {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }

  .day-card {
    grid-template-columns: 44px minmax(0, 1fr) 8px;
    gap: 10px;
  }

  .day-number {
    width: 44px;
  }
}
</style>
