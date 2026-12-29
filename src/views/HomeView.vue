<script setup lang="ts">
import { useRouter } from 'vue-router'
import CoupleMark from '../components/brand/CoupleMark.vue'
import TripCard from '../components/trip/TripCard.vue'
import { useDestinationSheet } from '../composables/useDestinationSheet'
import { archivedTrips, currentTrip, type Trip } from '../data/trips'
import { travelers } from '../data/travelers'

const router = useRouter()
const { openDestinations } = useDestinationSheet()
const archiveTrip = archivedTrips[0]
const meTraveler = travelers[0]
const partnerTraveler = travelers[1]

function openTrip(trip: Trip) {
  if (trip.route) {
    void router.push(trip.route)
    return
  }
  if (trip.archiveUrl) window.location.assign(trip.archiveUrl)
}
</script>

<template>
  <div class="home-page">
    <div class="home-glow home-glow--one" aria-hidden="true" />
    <div class="home-glow home-glow--two" aria-hidden="true" />

    <header class="home-header">
      <div class="brand-lockup">
        <span class="brand-seal">旅</span>
        <span class="brand-copy">
          <strong>我们的旅行夹</strong>
          <small>OUR TRAVEL FOLDER</small>
        </span>
      </div>
      <button type="button" class="switch-button" @click="openDestinations">
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M4 6.2h10.8l-2.3-2.3M16 13.8H5.2l2.3 2.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span>切换</span>
      </button>
    </header>

    <div class="home-content">
      <section class="welcome" aria-labelledby="welcome-title">
        <div class="couple-row">
          <CoupleMark />
          <span class="couple-names"><strong>{{ meTraveler.shortName }}</strong><i>&</i><strong>{{ partnerTraveler.shortName }}</strong></span>
          <span class="together-pill">2 人同行</span>
        </div>

        <p class="eyebrow">Our little journeys</p>
        <h1 id="welcome-title" class="welcome-title">
          我们的<br />
          <span>旅行夹</span>
        </h1>
        <p class="welcome-copy">两个人一起，把想去的地方变成共同回忆。</p>
      </section>

      <section class="current-section" aria-labelledby="current-title">
        <div class="section-heading">
          <div>
            <p class="section-kicker">下一段旅程</p>
            <h2 id="current-title">正在一起计划</h2>
          </div>
          <span class="section-index">01</span>
        </div>

        <TripCard :trip="currentTrip" featured @open="openTrip" />

        <div class="trip-glance glass-panel" aria-label="南昌景德镇三日行程概要">
          <div class="glance-item">
            <strong>3</strong>
            <span>天</span>
          </div>
          <span class="glance-divider" />
          <div class="glance-item">
            <strong>2</strong>
            <span>人</span>
          </div>
          <span class="glance-divider" />
          <div class="glance-choice">
            <span>路线已定</span>
            <strong>南昌两晚 · 景德镇一日</strong>
          </div>
        </div>
      </section>

      <section class="archive-section" aria-labelledby="archive-title">
        <div class="section-heading section-heading--archive">
          <div>
            <p class="section-kicker">我们的足迹</p>
            <h2 id="archive-title">已经一起走过</h2>
          </div>
          <span class="section-index">02</span>
        </div>

        <TripCard v-if="archiveTrip" :trip="archiveTrip" @open="openTrip" />
      </section>

      <div class="home-note">
        <span class="note-line" aria-hidden="true" />
        <p>去程、南昌酒店、景德镇车票和行李寄存已经落定，接下来重点盯返程补票续乘。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  position: relative;
  min-height: calc(100dvh - var(--dock-height));
  overflow: hidden;
}

.home-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(2px);
  pointer-events: none;
}

.home-glow--one {
  top: -150px;
  right: -120px;
  width: 360px;
  height: 360px;
  background: radial-gradient(circle, rgba(126, 157, 150, 0.2), transparent 68%);
}

.home-glow--two {
  top: 340px;
  left: -170px;
  width: 340px;
  height: 340px;
  background: radial-gradient(circle, rgba(232, 221, 209, 0.75), transparent 70%);
}

.home-header {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: calc(var(--safe-top) + 15px) var(--page-gutter) 8px;
}

.brand-lockup {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-seal {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border: 1px solid rgba(49, 93, 130, 0.17);
  border-radius: 12px;
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 0.91rem;
  font-weight: 650;
  background:
    linear-gradient(145deg, rgba(255, 255, 255, 0.78), rgba(49, 93, 130, 0.055));
  box-shadow: 0 6px 20px rgba(49, 93, 130, 0.07);
}

.brand-copy {
  display: grid;
  gap: 0;
}

.brand-copy strong {
  font-size: 0.84rem;
  font-weight: 700;
  letter-spacing: 0.025em;
}

.brand-copy small {
  color: var(--ink-faint);
  font-size: 0.48rem;
  font-weight: 700;
  letter-spacing: 0.13em;
}

.switch-button {
  display: inline-flex;
  min-width: 70px;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 0 12px;
  border: 1px solid var(--hairline-neutral);
  border-radius: 999px;
  color: var(--ink-muted);
  background: rgba(255, 255, 255, 0.46);
  font-size: 0.68rem;
  font-weight: 650;
  cursor: pointer;
}

.switch-button svg {
  width: 16px;
  height: 16px;
}

.home-content {
  position: relative;
  z-index: 1;
  padding: 22px var(--page-gutter) 8px;
}

.welcome {
  position: relative;
  padding: 16px 0 36px;
}

.couple-row {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 27px;
}

.couple-names {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--ink-muted);
  font-family: var(--font-serif);
  font-size: 0.76rem;
  white-space: nowrap;
}

.couple-names strong {
  font-weight: 600;
}

.couple-names i {
  color: #a85f52;
  font-family: var(--font-sans);
  font-size: 0.62rem;
  font-style: normal;
}

.together-pill {
  padding: 6px 10px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 999px;
  color: var(--cobalt);
  background: rgba(255, 255, 255, 0.46);
  font-size: 0.61rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.welcome .eyebrow {
  margin-bottom: 9px;
}

.welcome-title {
  max-width: 380px;
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(3.75rem, 18vw, 5.15rem);
  font-weight: 600;
  letter-spacing: -0.08em;
  line-height: 0.94;
}

.welcome-title span {
  position: relative;
  display: inline-block;
  color: var(--cobalt-deep);
}

.welcome-title span::after {
  position: absolute;
  right: 1px;
  bottom: -7px;
  left: 7px;
  height: 8px;
  border-top: 1px solid rgba(49, 93, 130, 0.25);
  border-radius: 50%;
  content: "";
  transform: rotate(-1deg);
}

.welcome-copy {
  max-width: 290px;
  margin: 23px 0 0;
  color: var(--ink-muted);
  font-size: 0.84rem;
  line-height: 1.75;
}

.current-section,
.archive-section {
  padding-top: 12px;
}

.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 13px;
  padding: 0 2px;
}

.section-kicker {
  margin: 0 0 2px;
  color: var(--ink-faint);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.section-heading h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.38rem;
  font-weight: 600;
  letter-spacing: -0.035em;
}

.section-index {
  color: rgba(32, 38, 34, 0.18);
  font-family: var(--font-serif);
  font-size: 0.74rem;
  font-style: italic;
}

.trip-glance {
  display: grid;
  min-height: 78px;
  align-items: center;
  gap: 13px;
  margin: -14px 13px 0;
  padding: 15px 16px 12px;
  border-radius: 0 0 22px 22px;
  grid-template-columns: auto auto 1fr;
}

.glance-item {
  display: flex;
  align-items: baseline;
  gap: 3px;
  white-space: nowrap;
}

.glance-item strong {
  font-family: var(--font-serif);
  font-size: 1.52rem;
  font-weight: 600;
}

.glance-item span {
  color: var(--ink-muted);
  font-size: 0.64rem;
  font-weight: 600;
}

.glance-divider {
  width: 1px;
  height: 25px;
  background: var(--hairline-neutral);
}

.glance-choice {
  display: grid;
  min-width: 0;
  gap: 2px;
}

.glance-choice span {
  color: var(--ink-faint);
  font-size: 0.58rem;
  font-weight: 650;
}

.glance-choice strong {
  overflow: hidden;
  font-size: 0.66rem;
  font-weight: 650;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.archive-section {
  margin-top: 44px;
}

.section-heading--archive {
  margin-bottom: 12px;
}

.home-note {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin: 30px 4px 6px;
  padding: 14px 0 0;
  border-top: 1px solid var(--hairline-neutral);
}

.note-line {
  width: 26px;
  height: 1px;
  margin-top: 9px;
  flex: 0 0 auto;
  background: var(--cobalt);
}

.home-note p {
  margin: 0;
  color: var(--ink-faint);
  font-family: var(--font-serif);
  font-size: 0.72rem;
  line-height: 1.75;
}

@media (max-width: 360px) {
  .welcome-title {
    font-size: 3.5rem;
  }

  .trip-glance {
    grid-template-columns: auto auto;
  }

  .glance-choice {
    grid-column: 1 / -1;
  }
}
</style>
