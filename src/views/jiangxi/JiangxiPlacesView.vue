<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import CoupleMark from '../../components/brand/CoupleMark.vue'
import CandidateCard from '../../components/jiangxi/CandidateCard.vue'
import PorcelainPanel from '../../components/jiangxi/PorcelainPanel.vue'
import { useShortlist } from '../../composables/useShortlist'
import { jiangxiCandidates, selectionGoal } from '../../data/jiangxi'
import { travelers } from '../../data/travelers'

const meTraveler = travelers[0]
const partnerTraveler = travelers[1]
const { jointlyChosen, involvedCount, toggleVote, hasVote } = useShortlist()

const jointNames = computed(() => jointlyChosen.value.map((candidate) => candidate.name).join('、'))
const progressWidth = computed(() =>
  `${Math.min(100, (jointlyChosen.value.length / selectionGoal) * 100)}%`,
)
const remainingCount = computed(() => Math.max(0, selectionGoal - jointlyChosen.value.length))
</script>

<template>
  <section class="places-view space-view" aria-labelledby="places-title">
    <header class="places-heading">
      <div>
        <p class="eyebrow">Choose together</p>
        <h1 id="places-title" class="jiangxi-serif">四选约二</h1>
      </div>
      <div class="selection-count" aria-label="共同选择进度">
        <strong>{{ jointlyChosen.length }}</strong>
        <span>/ {{ selectionGoal }}</span>
      </div>
    </header>

    <p class="places-intro">你们各自点亮想去的地方。只有两个人都点亮，才会进入共同选择。</p>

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

    <RouterLink v-if="remainingCount === 0" class="next-link" to="/jiangxi/itinerary">
      <span>共同选择已就绪，去看四日骨架</span>
      <span aria-hidden="true">→</span>
    </RouterLink>
    <PorcelainPanel v-else class="remainder-note">
      <span class="remainder-index">{{ remainingCount }}</span>
      <div>
        <strong>还差 {{ remainingCount }} 处共同选择</strong>
        <p>不用一次决定完，先把两个人都真正想去的地方留下来。</p>
      </div>
    </PorcelainPanel>
  </section>
</template>

<style scoped>
.places-view {
  display: grid;
  gap: 13px;
}

.places-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  padding: 6px 2px 0;
}

.places-heading h1 {
  margin: 4px 0 0;
  font-size: 2rem;
  font-weight: 600;
  letter-spacing: -0.055em;
}

.places-intro {
  max-width: 330px;
  margin: 0 2px 2px;
  color: var(--ink-muted);
  font-size: 0.65rem;
  line-height: 1.7;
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

.next-link {
  display: flex;
  min-height: 50px;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 3px;
  padding: 0 16px;
  border-radius: 17px;
  color: #fbf9f4;
  background: var(--cobalt-deep);
  font-size: 0.66rem;
  font-weight: 700;
}

.remainder-note {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 3px;
  padding: 14px 16px;
}

.remainder-index {
  display: grid;
  width: 36px;
  height: 36px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px dashed rgba(49, 93, 130, 0.2);
  border-radius: 50%;
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 1rem;
}

.remainder-note strong {
  display: block;
  font-size: 0.68rem;
  font-weight: 700;
}

.remainder-note p {
  margin: 2px 0 0;
  color: var(--ink-muted);
  font-size: 0.57rem;
  line-height: 1.55;
}

@media (max-width: 360px) {
  .vote-legend p {
    display: none;
  }
}
</style>
