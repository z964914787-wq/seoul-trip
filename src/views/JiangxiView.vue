<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import CoupleMark from '../components/brand/CoupleMark.vue'
import CandidateCard from '../components/jiangxi/CandidateCard.vue'
import PorcelainPanel from '../components/jiangxi/PorcelainPanel.vue'
import { useShortlist } from '../composables/useShortlist'
import { jiangxiCandidates, selectionGoal } from '../data/jiangxi'
import { travelers } from '../data/travelers'

const router = useRouter()
const meTraveler = travelers[0]
const partnerTraveler = travelers[1]
const { jointlyChosen, involvedCount, toggleVote, hasVote } = useShortlist()

const jointNames = computed(() => jointlyChosen.value.map((candidate) => candidate.name).join('、'))
const progressWidth = computed(() =>
  `${Math.min(100, (jointlyChosen.value.length / selectionGoal) * 100)}%`,
)
</script>

<template>
  <div class="jiangxi-page jiangxi-theme">
    <header class="plan-header">
      <button type="button" class="header-button" aria-label="返回旅行首页" @click="router.push('/')">
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="m12.5 4.5-5.5 5.5 5.5 5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <div class="plan-header-copy">
        <strong>赣北四日</strong>
        <small>2027 NEW YEAR JOURNEY</small>
      </div>
      <CoupleMark compact />
    </header>

    <main class="jiangxi-content">
      <section class="plan-hero porcelain-crackle" aria-labelledby="jiangxi-title">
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
            <p>不赶着做满四天。先把你和我都想去的地方，选成这次旅行的骨架。</p>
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
            <strong>这不是一份“整个江西”的攻略</strong>
            <p>目前只围绕赣北四日做取舍。南京是跨省候选，最终也可能不选。</p>
          </div>
        </div>
      </PorcelainPanel>

      <section class="shortlist-section" aria-labelledby="shortlist-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Shortlist</p>
            <h2 id="shortlist-title" class="jiangxi-serif">四选约二</h2>
          </div>
          <div class="selection-count" aria-label="共同选择进度">
            <strong>{{ jointlyChosen.length }}</strong>
            <span>/ {{ selectionGoal }}</span>
          </div>
        </div>

        <PorcelainPanel class="selection-summary" tone="tinted">
          <div class="summary-head">
            <div class="summary-couple">
              <CoupleMark compact />
              <div>
                <span>我们俩的选择</span>
                <strong v-if="jointNames">{{ jointNames }}</strong>
                <strong v-else>还没有共同选中</strong>
              </div>
            </div>
            <span class="involved-count">{{ involvedCount }} 个已表态</span>
          </div>

          <div class="progress-track" aria-hidden="true">
            <span :style="{ width: progressWidth }" />
          </div>

          <div class="vote-legend">
            <span><img class="legend-avatar" :src="meTraveler.avatarUrl" alt="" />{{ meTraveler.shortName }}</span>
            <span><img class="legend-avatar" :src="partnerTraveler.avatarUrl" alt="" />{{ partnerTraveler.shortName }}</span>
            <p>两边都点亮，才算共同想去。</p>
          </div>
        </PorcelainPanel>

        <div class="candidate-list">
          <CandidateCard
            v-for="candidate in jiangxiCandidates"
            :key="candidate.id"
            :candidate="candidate"
            :me="hasVote(candidate.id, 'me')"
            :partner="hasVote(candidate.id, 'partner')"
            @toggle="toggleVote"
          />
        </div>
      </section>

      <section class="next-section" aria-labelledby="next-title">
        <p class="eyebrow">Next chapter</p>
        <h2 id="next-title" class="jiangxi-serif">路线先留白</h2>
        <p class="next-copy">选好两个地方以后，再往里填路线、交通和住宿。现在不急着把四天塞满。</p>

        <div class="next-steps">
          <div class="next-step is-current">
            <span>01</span>
            <div>
              <strong>选定两处</strong>
              <small>现在在这里</small>
            </div>
          </div>
          <div class="next-step">
            <span>02</span>
            <div>
              <strong>排路线骨架</strong>
              <small>等待地点确认</small>
            </div>
          </div>
          <div class="next-step">
            <span>03</span>
            <div>
              <strong>交通与住宿</strong>
              <small>之后再补</small>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.jiangxi-page {
  min-height: calc(100dvh - var(--dock-height));
  padding-bottom: 18px;
}

.plan-header {
  display: grid;
  align-items: center;
  gap: 12px;
  padding: calc(var(--safe-top) + 14px) var(--page-gutter) 9px;
  grid-template-columns: 44px minmax(0, 1fr) auto;
}

.header-button {
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  border: 1px solid var(--hairline);
  border-radius: 50%;
  color: var(--cobalt);
  background: rgba(255, 255, 255, 0.52);
  cursor: pointer;
}

.header-button svg {
  width: 20px;
  height: 20px;
}

.plan-header-copy {
  display: grid;
  justify-items: center;
  gap: 0;
}

.plan-header-copy strong {
  font-family: var(--font-serif);
  font-size: 0.93rem;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.plan-header-copy small {
  color: var(--ink-faint);
  font-size: 0.45rem;
  font-weight: 700;
  letter-spacing: 0.13em;
}

.jiangxi-content {
  display: grid;
  gap: 26px;
  padding: 14px var(--page-gutter) 8px;
}

.plan-hero {
  overflow: hidden;
  padding: 19px 18px 17px;
  border: 1px solid rgba(49, 93, 130, 0.13);
  border-radius: 30px;
  background:
    radial-gradient(circle at 92% 16%, rgba(49, 93, 130, 0.1), transparent 12rem),
    linear-gradient(150deg, rgba(255, 255, 255, 0.72), rgba(235, 232, 222, 0.7));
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
  align-items: center;
  gap: 8px;
  min-height: 182px;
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
  grid-template-columns: repeat(4, 1fr);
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
  margin-top: -8px;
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
  line-height: 1.6;
}

.shortlist-section {
  display: grid;
  gap: 13px;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  padding: 3px 2px 1px;
}

.section-head h2 {
  margin: 4px 0 0;
  font-size: 1.72rem;
  font-weight: 600;
  letter-spacing: -0.045em;
}

.selection-count {
  display: flex;
  align-items: baseline;
  gap: 2px;
  color: var(--ink-faint);
}

.selection-count strong {
  color: var(--cobalt-deep);
  font-family: var(--font-serif);
  font-size: 1.7rem;
  font-weight: 600;
}

.selection-count span {
  font-size: 0.66rem;
  font-weight: 650;
}

.selection-summary {
  padding: 15px;
}

.summary-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.summary-couple {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 10px;
}

.summary-couple > div:last-child {
  display: grid;
  min-width: 0;
  gap: 1px;
}

.summary-couple span {
  color: var(--ink-faint);
  font-size: 0.55rem;
  font-weight: 650;
}

.summary-couple strong {
  overflow: hidden;
  font-size: 0.7rem;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.involved-count {
  color: var(--ink-faint);
  font-size: 0.56rem;
  white-space: nowrap;
}

.progress-track {
  height: 3px;
  margin: 13px 0 10px;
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

.vote-legend {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--ink-muted);
  font-size: 0.55rem;
}

.vote-legend > span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.legend-avatar {
  width: 18px;
  height: 18px;
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 2px 6px rgba(32, 38, 34, 0.1);
}

.vote-legend p {
  margin: 0 0 0 auto;
  color: var(--ink-faint);
}

.candidate-list {
  display: grid;
  gap: 10px;
}

.next-section {
  padding: 28px 1px 4px;
  border-top: 1px solid var(--hairline);
}

.next-section h2 {
  margin: 4px 0 8px;
  font-size: 1.6rem;
  font-weight: 600;
  letter-spacing: -0.045em;
}

.next-copy {
  max-width: 320px;
  margin: 0;
  color: var(--ink-muted);
  font-size: 0.68rem;
  line-height: 1.7;
}

.next-steps {
  display: grid;
  gap: 8px;
  margin-top: 16px;
}

.next-step {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 14px;
  border: 1px solid rgba(32, 38, 34, 0.07);
  border-radius: 17px;
  background: rgba(255, 255, 255, 0.32);
}

.next-step > span {
  color: var(--ink-faint);
  font-family: var(--font-serif);
  font-size: 0.7rem;
  font-style: italic;
}

.next-step > div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  width: 100%;
  gap: 12px;
}

.next-step strong {
  font-size: 0.68rem;
  font-weight: 700;
}

.next-step small {
  color: var(--ink-faint);
  font-size: 0.56rem;
}

.next-step.is-current {
  border-color: rgba(49, 93, 130, 0.16);
  background: rgba(49, 93, 130, 0.065);
}

.next-step.is-current > span,
.next-step.is-current small {
  color: var(--cobalt);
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

  .vote-legend p {
    display: none;
  }
}
</style>
