<script setup lang="ts">
import { travelers } from '../../data/travelers'
import type { CandidatePlace, Voter } from '../../data/jiangxi'

const meTraveler = travelers[0]
const partnerTraveler = travelers[1]

defineProps<{
  candidate: CandidatePlace
  me: boolean
  partner: boolean
}>()

defineEmits<{
  toggle: [candidateId: string, voter: Voter]
}>()
</script>

<template>
  <article
    class="candidate-card"
    :class="{ 'candidate-card--shared': me && partner }"
  >
    <div class="candidate-main">
      <div class="porcelain-dish" aria-hidden="true">
        <span class="dish-ring" />
        <span class="dish-glyph">{{ candidate.glyph }}</span>
      </div>

      <div class="candidate-copy">
        <div class="candidate-meta">
          <span class="category-pill">{{ candidate.category }}</span>
          <span class="candidate-location">{{ candidate.location }}</span>
          <span v-if="candidate.crossProvince" class="cross-province">跨省</span>
        </div>
        <h3>{{ candidate.name }}</h3>
        <p>{{ candidate.summary }}</p>
        <div class="candidate-tags" aria-label="地点特点">
          <span v-for="tag in candidate.tags" :key="tag">{{ tag }}</span>
          <span class="travel-weight" :aria-label="`移动强度 ${candidate.travelWeight} 级`">
            移动
            <i
              v-for="index in 3"
              :key="index"
              :class="{ active: index <= candidate.travelWeight }"
            />
          </span>
        </div>
      </div>
    </div>

    <div class="vote-row">
      <button
        type="button"
        class="vote-button vote-button--me"
        :class="{ 'is-active': me }"
        :aria-pressed="me"
        @click="$emit('toggle', candidate.id, 'me')"
      >
        <span class="vote-avatar"><img :src="meTraveler.avatarUrl" alt="" draggable="false" /></span>
        <span>{{ meTraveler.shortName }}{{ me ? '想去' : '也想去' }}</span>
        <svg v-if="me" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m3.5 8 3 3 6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>

      <button
        type="button"
        class="vote-button vote-button--partner"
        :class="{ 'is-active': partner }"
        :aria-pressed="partner"
        @click="$emit('toggle', candidate.id, 'partner')"
      >
        <span class="vote-avatar"><img :src="partnerTraveler.avatarUrl" alt="" draggable="false" /></span>
        <span>{{ partnerTraveler.shortName }}{{ partner ? '想去' : '也想去' }}</span>
        <svg v-if="partner" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m3.5 8 3 3 6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </div>

    <span v-if="me && partner" class="shared-mark">{{ meTraveler.shortName }}和{{ partnerTraveler.shortName }}都想去</span>
  </article>
</template>

<style scoped>
.candidate-card {
  position: relative;
  overflow: hidden;
  padding: 15px;
  border: 1px solid rgba(49, 93, 130, 0.11);
  border-radius: 24px;
  background:
    radial-gradient(circle at 92% 11%, rgba(49, 93, 130, 0.06), transparent 8rem),
    rgba(251, 249, 244, 0.78);
  box-shadow: 0 10px 30px rgba(49, 64, 57, 0.055);
  transition:
    border-color 180ms ease,
    box-shadow 180ms ease;
}

.candidate-card--shared {
  border-color: rgba(49, 93, 130, 0.28);
  box-shadow: 0 14px 34px rgba(49, 93, 130, 0.09);
}

.candidate-main {
  display: grid;
  align-items: center;
  gap: 13px;
  grid-template-columns: 66px minmax(0, 1fr);
}

.porcelain-dish {
  position: relative;
  display: grid;
  width: 66px;
  height: 66px;
  place-items: center;
  border: 1px solid rgba(49, 93, 130, 0.2);
  border-radius: 50%;
  color: var(--cobalt);
  background:
    radial-gradient(circle at 34% 28%, #fff 0, rgba(255, 255, 255, 0.66) 35%, transparent 36%),
    #f1eee5;
  box-shadow:
    inset 0 0 0 5px rgba(255, 255, 255, 0.45),
    0 5px 16px rgba(49, 93, 130, 0.06);
}

.dish-ring {
  position: absolute;
  inset: 9px;
  border: 1px dashed rgba(49, 93, 130, 0.2);
  border-radius: 50%;
}

.dish-glyph {
  position: relative;
  z-index: 1;
  font-family: var(--font-serif);
  font-size: 1.2rem;
  font-weight: 600;
}

.candidate-copy {
  min-width: 0;
}

.candidate-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow: hidden;
}

.category-pill {
  padding: 3px 7px;
  border-radius: 999px;
  color: var(--cobalt);
  background: rgba(49, 93, 130, 0.075);
  font-size: 0.55rem;
  font-weight: 750;
}

.candidate-location {
  overflow: hidden;
  color: var(--ink-faint);
  font-size: 0.6rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cross-province {
  padding: 2px 5px;
  border: 1px solid rgba(133, 105, 78, 0.2);
  border-radius: 999px;
  color: var(--tea);
  font-size: 0.5rem;
  font-weight: 700;
  white-space: nowrap;
}

.candidate-copy h3 {
  margin: 5px 0 2px;
  font-family: var(--font-serif);
  font-size: 1.42rem;
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.1;
}

.candidate-copy p {
  display: -webkit-box;
  overflow: hidden;
  margin: 0;
  color: var(--ink-muted);
  font-size: 0.67rem;
  line-height: 1.55;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.candidate-tags {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 7px;
  overflow: hidden;
  color: var(--ink-faint);
  font-size: 0.55rem;
  white-space: nowrap;
}

.candidate-tags > span:not(:last-child)::after {
  margin-left: 5px;
  color: rgba(32, 38, 34, 0.19);
  content: "·";
}

.travel-weight {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-left: auto;
}

.travel-weight i {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: rgba(32, 38, 34, 0.13);
}

.travel-weight i.active {
  background: var(--tea);
}

.vote-row {
  display: grid;
  gap: 8px;
  margin-top: 12px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.vote-button {
  display: flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0 8px;
  border: 1px solid rgba(32, 38, 34, 0.08);
  border-radius: 15px;
  color: var(--ink-muted);
  background: rgba(255, 255, 255, 0.44);
  font-size: 0.61rem;
  font-weight: 650;
  cursor: pointer;
}

.vote-button svg {
  width: 14px;
  height: 14px;
}

.vote-button--me.is-active {
  border-color: rgba(49, 93, 130, 0.18);
  color: var(--cobalt-deep);
  background: rgba(49, 93, 130, 0.085);
}

.vote-button--partner.is-active {
  border-color: rgba(133, 105, 78, 0.17);
  color: #6c523d;
  background: rgba(133, 105, 78, 0.085);
}

.vote-avatar {
  display: grid;
  width: 23px;
  height: 23px;
  flex: 0 0 auto;
  overflow: hidden;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.72);
  border-radius: 50%;
  background: #d9a25f;
  box-shadow: 0 2px 7px rgba(32, 38, 34, 0.1);
}

.vote-avatar img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.vote-button--partner .vote-avatar {
  background: #8e9293;
}

.shared-mark {
  position: absolute;
  top: 0;
  right: 18px;
  padding: 5px 9px;
  border-radius: 0 0 10px 10px;
  color: #fff;
  background: var(--cobalt);
  font-size: 0.5rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}
</style>
