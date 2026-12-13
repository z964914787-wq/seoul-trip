<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PorcelainPanel from '../../components/jiangxi/PorcelainPanel.vue'

const prepItems = [
  {
    index: '01',
    title: '城际交通',
    kicker: '从深圳出发',
    copy: '往返大交通、城市间移动和最后一公里，等地点确定后再比价。',
    state: '待地点',
  },
  {
    index: '02',
    title: '住宿位置',
    kicker: '少折返',
    copy: '优先靠近第二天的活动区域，先看位置和退改，不急着锁酒店。',
    state: '待路线',
  },
  {
    index: '03',
    title: '门票与预约',
    kicker: '需要提前看',
    copy: '庐山、博物馆、热门手作体验等是否需要预约，确认后再放进行程。',
    state: '待确认',
  },
  {
    index: '04',
    title: '天气 · 预算 · 行李',
    kicker: '出发前再补',
    copy: '元旦气温、两人预算和轻装清单，会等路线骨架稳定后一起整理。',
    state: '后置',
  },
]
</script>

<template>
  <section class="prep-view space-view" aria-labelledby="prep-title">
    <header class="prep-heading">
      <div>
        <p class="eyebrow">Before we go</p>
        <h1 id="prep-title" class="jiangxi-serif">行前，慢一点准备</h1>
      </div>
      <span class="prep-seal">备</span>
    </header>

    <p class="prep-intro">先把需要确认的项目放进固定位置。等两处地点定下来，再逐项补真实信息。</p>

    <PorcelainPanel class="prep-lead" tone="tinted">
      <span class="lead-mark" aria-hidden="true">茶</span>
      <div>
        <strong>先留位置，不做无效功课</strong>
        <p>现在只整理“需要决定什么”，不提前堆满酒店、班次和景点清单。</p>
      </div>
    </PorcelainPanel>

    <div class="prep-grid">
      <article v-for="item in prepItems" :key="item.index" class="prep-card">
        <div class="prep-card-top">
          <span class="prep-index">{{ item.index }}</span>
          <span class="prep-state">{{ item.state }}</span>
        </div>
        <div class="prep-copy">
          <span>{{ item.kicker }}</span>
          <h2 class="jiangxi-serif">{{ item.title }}</h2>
          <p>{{ item.copy }}</p>
        </div>
      </article>
    </div>

    <PorcelainPanel class="prep-next">
      <div>
        <span>下一步</span>
        <strong>地点确定后，再打开具体准备项</strong>
      </div>
      <RouterLink to="/jiangxi/places">去看看候选地点 <span aria-hidden="true">→</span></RouterLink>
    </PorcelainPanel>
  </section>
</template>

<style scoped>
.prep-view {
  display: grid;
  gap: 14px;
}

.prep-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 6px 2px 0;
}

.prep-heading h1 {
  margin: 4px 0 0;
  font-size: 1.9rem;
  font-weight: 600;
  letter-spacing: -0.055em;
}

.prep-seal {
  display: grid;
  width: 46px;
  height: 46px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(133, 105, 78, 0.2);
  border-radius: 47% 53% 48% 52%;
  color: var(--tea);
  font-family: var(--font-serif);
  font-size: 0.86rem;
  transform: rotate(4deg);
}

.prep-intro {
  max-width: 340px;
  margin: 0 2px 2px;
  color: var(--ink-muted);
  font-size: 0.65rem;
  line-height: 1.7;
}

.prep-lead {
  display: flex;
  align-items: flex-start;
  gap: 13px;
  background:
    radial-gradient(circle at 92% 10%, rgba(126, 157, 150, 0.13), transparent 9rem),
    linear-gradient(145deg, rgba(126, 157, 150, 0.11), rgba(251, 249, 244, 0.74));
}

.lead-mark {
  display: grid;
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgba(126, 157, 150, 0.25);
  border-radius: 50%;
  color: #56756e;
  font-family: var(--font-serif);
  font-size: 0.72rem;
}

.prep-lead strong {
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
}

.prep-lead p {
  margin: 3px 0 0;
  color: var(--ink-muted);
  font-size: 0.59rem;
  line-height: 1.65;
}

.prep-grid {
  display: grid;
  gap: 9px;
}

.prep-card {
  position: relative;
  overflow: hidden;
  display: grid;
  min-height: 150px;
  padding: 15px 16px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 23px;
  background:
    radial-gradient(circle at 93% 12%, rgba(49, 93, 130, 0.055), transparent 7rem),
    rgba(251, 249, 244, 0.66);
}

.prep-card::after {
  position: absolute;
  right: -27px;
  bottom: -37px;
  width: 104px;
  height: 104px;
  border: 1px solid rgba(49, 93, 130, 0.07);
  border-radius: 50%;
  content: "";
}

.prep-card:nth-child(even)::after {
  border-color: rgba(133, 105, 78, 0.08);
  border-style: dashed;
}

.prep-card-top {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.prep-index {
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 0.64rem;
  font-style: italic;
}

.prep-state {
  padding: 4px 8px;
  border-radius: 999px;
  color: var(--ink-faint);
  background: rgba(32, 38, 34, 0.045);
  font-size: 0.5rem;
  font-weight: 700;
}

.prep-copy {
  position: relative;
  z-index: 1;
  align-self: end;
  margin-top: 23px;
}

.prep-copy > span {
  color: var(--tea);
  font-size: 0.52rem;
  font-weight: 700;
  letter-spacing: 0.045em;
}

.prep-copy h2 {
  margin: 3px 0 5px;
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.035em;
}

.prep-copy p {
  max-width: 290px;
  margin: 0;
  color: var(--ink-muted);
  font-size: 0.58rem;
  line-height: 1.65;
}

.prep-next {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 2px;
  padding: 15px 16px;
}

.prep-next > div {
  display: grid;
  gap: 2px;
}

.prep-next > div span {
  color: var(--ink-faint);
  font-size: 0.52rem;
  font-weight: 650;
}

.prep-next strong {
  font-size: 0.66rem;
  font-weight: 700;
}

.prep-next a {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 5px;
  color: var(--cobalt);
  font-size: 0.58rem;
  font-weight: 700;
}

@media (min-width: 440px) {
  .prep-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 360px) {
  .prep-heading h1 {
    font-size: 1.68rem;
  }

  .prep-next {
    align-items: flex-start;
    flex-direction: column;
    gap: 9px;
  }
}
</style>
