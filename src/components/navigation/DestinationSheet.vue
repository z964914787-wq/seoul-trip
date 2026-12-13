<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import CoupleMark from '../brand/CoupleMark.vue'
import { trips, type Trip } from '../../data/trips'
import { travelers } from '../../data/travelers'
import { useDestinationSheet } from '../../composables/useDestinationSheet'

const props = defineProps<{
  open: boolean
}>()

const router = useRouter()
const meTraveler = travelers[0]
const partnerTraveler = travelers[1]
const { closeDestinations } = useDestinationSheet()
const sheetRef = ref<HTMLElement | null>(null)
let previousOverflow = ''
let previousActiveElement: HTMLElement | null = null

function selectTrip(trip: Trip) {
  closeDestinations()
  if (trip.route) {
    void router.push(trip.route)
    return
  }
  if (trip.archiveUrl) {
    window.location.assign(trip.archiveUrl)
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (!props.open) return

  if (event.key === 'Escape') {
    closeDestinations()
    return
  }

  if (event.key !== 'Tab' || !sheetRef.value) return

  const focusable = Array.from(
    sheetRef.value.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  )
  if (!focusable.length) return

  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(
  () => props.open,
  async (open) => {
    if (open) {
      previousOverflow = document.body.style.overflow
      previousActiveElement = document.activeElement as HTMLElement | null
      document.body.style.overflow = 'hidden'
      document.addEventListener('keydown', handleKeydown)
      await nextTick()
      sheetRef.value?.querySelector<HTMLElement>('[data-autofocus]')?.focus({
        preventScroll: true,
      })
    } else {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeydown)
      previousActiveElement?.focus({ preventScroll: true })
    }
  },
)

onBeforeUnmount(() => {
  document.body.style.overflow = previousOverflow
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="destination">
      <div v-if="open" class="destination-layer">
        <button
          type="button"
          class="destination-backdrop"
          aria-label="关闭目的地切换"
          @click="closeDestinations"
        />

        <section
          ref="sheetRef"
          class="destination-sheet porcelain-crackle"
          role="dialog"
          aria-modal="true"
          aria-labelledby="destination-title"
        >
          <div class="sheet-head">
            <div>
              <p class="eyebrow">Our journeys</p>
              <h2 id="destination-title" class="sheet-title">切换旅行</h2>
            </div>
            <button
              type="button"
              class="sheet-close"
              aria-label="关闭目的地切换"
              data-autofocus
              @click="closeDestinations"
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="m6 6 8 8M14 6l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
              </svg>
            </button>
          </div>

          <div class="traveler-panel">
            <CoupleMark compact />
            <div class="traveler-copy">
              <strong>{{ meTraveler.shortName }} 和 {{ partnerTraveler.shortName }} 的旅行</strong>
              <span>2 人同行 · 一起决定下一站</span>
            </div>
            <span class="traveler-badge">双人旅行夹</span>
          </div>

          <div class="trip-list">
            <button
              v-for="trip in trips"
              :key="trip.id"
              type="button"
              class="switcher-card"
              :class="`switcher-card--${trip.accent}`"
              @click="selectTrip(trip)"
            >
              <span class="switcher-mark">{{ trip.mark }}</span>
              <span class="switcher-copy">
                <span class="switcher-kicker">{{ trip.statusLabel }}</span>
                <strong>{{ trip.title }}</strong>
                <span>{{ trip.kicker }} · {{ trip.meta }}</span>
              </span>
              <span class="switcher-arrow" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none">
                  <path d="m7.5 5 5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
            </button>
          </div>

          <p class="sheet-note">切换旅程不会覆盖原有攻略。韩国攻略保持归档，新内容只发生在当前旅程里。</p>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.destination-layer {
  position: fixed;
  z-index: 90;
  inset: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.destination-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(24, 31, 28, 0.34);
  cursor: pointer;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.destination-sheet {
  position: relative;
  width: min(100%, 560px);
  max-height: min(86dvh, 720px);
  overflow-y: auto;
  padding: 24px var(--page-gutter) calc(24px + env(safe-area-inset-bottom));
  border: 1px solid rgba(255, 255, 255, 0.72);
  border-bottom: 0;
  border-radius: 32px 32px 0 0;
  background: #f6f3eb;
  box-shadow: 0 -24px 70px rgba(27, 37, 32, 0.2);
  overscroll-behavior: contain;
}

.sheet-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.sheet-title {
  margin: 5px 0 0;
  font-family: var(--font-serif);
  font-size: 2rem;
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.15;
}

.sheet-close {
  display: grid;
  width: 44px;
  height: 44px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid var(--hairline-neutral);
  border-radius: 50%;
  color: var(--ink-muted);
  background: rgba(255, 255, 255, 0.54);
  cursor: pointer;
}

.sheet-close svg {
  width: 20px;
  height: 20px;
}

.traveler-panel {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 20px 0 22px;
  padding: 15px;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 22px;
  background:
    linear-gradient(135deg, rgba(49, 93, 130, 0.08), rgba(255, 255, 255, 0.52)),
    rgba(255, 255, 255, 0.5);
}

.traveler-copy {
  display: grid;
  min-width: 0;
  gap: 2px;
}

.traveler-copy strong {
  font-family: var(--font-serif);
  font-size: 0.98rem;
  letter-spacing: -0.02em;
}

.traveler-copy span {
  color: var(--ink-muted);
  font-size: 0.7rem;
}

.traveler-badge {
  margin-left: auto;
  padding: 6px 9px;
  border-radius: 999px;
  color: var(--cobalt);
  background: rgba(255, 255, 255, 0.6);
  font-size: 0.59rem;
  font-weight: 700;
  white-space: nowrap;
}

.trip-list {
  display: grid;
  gap: 10px;
}

.switcher-card {
  display: grid;
  min-height: 92px;
  align-items: center;
  gap: 13px;
  padding: 14px;
  border: 1px solid rgba(32, 38, 34, 0.075);
  border-radius: 22px;
  text-align: left;
  cursor: pointer;
  grid-template-columns: 46px minmax(0, 1fr) 24px;
}

.switcher-card--porcelain {
  background: rgba(255, 255, 255, 0.58);
}

.switcher-card--seoul {
  color: #f8f7f2;
  background: linear-gradient(135deg, #253d49, #182d37);
}

.switcher-mark {
  display: grid;
  width: 46px;
  height: 46px;
  place-items: center;
  border: 1px solid rgba(49, 93, 130, 0.16);
  border-radius: 50%;
  color: var(--cobalt);
  font-family: var(--font-serif);
  font-size: 0.96rem;
  background: rgba(255, 255, 255, 0.5);
}

.switcher-card--seoul .switcher-mark {
  border-color: rgba(255, 255, 255, 0.16);
  color: rgba(255, 255, 255, 0.86);
  background: rgba(255, 255, 255, 0.07);
}

.switcher-copy {
  display: grid;
  min-width: 0;
  gap: 2px;
}

.switcher-kicker {
  color: var(--cobalt);
  font-size: 0.61rem;
  font-weight: 750;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.switcher-card--seoul .switcher-kicker {
  color: rgba(255, 255, 255, 0.54);
}

.switcher-copy strong {
  font-family: var(--font-serif);
  font-size: 1.08rem;
  letter-spacing: -0.02em;
}

.switcher-copy > span:last-child {
  overflow: hidden;
  color: var(--ink-muted);
  font-size: 0.68rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.switcher-card--seoul .switcher-copy > span:last-child {
  color: rgba(255, 255, 255, 0.62);
}

.switcher-arrow {
  color: var(--ink-faint);
}

.switcher-arrow svg {
  width: 20px;
  height: 20px;
}

.switcher-card--seoul .switcher-arrow {
  color: rgba(255, 255, 255, 0.5);
}

.sheet-note {
  margin: 18px 4px 0;
  color: var(--ink-faint);
  font-size: 0.66rem;
  line-height: 1.65;
}

.destination-enter-active,
.destination-leave-active {
  transition: opacity 220ms ease;
}

.destination-enter-active .destination-sheet,
.destination-leave-active .destination-sheet {
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.destination-enter-from,
.destination-leave-to {
  opacity: 0;
}

.destination-enter-from .destination-sheet,
.destination-leave-to .destination-sheet {
  transform: translateY(100%);
}

@media (min-width: 680px) {
  .destination-layer {
    align-items: center;
    padding: 28px;
  }

  .destination-sheet {
    border-bottom: 1px solid rgba(255, 255, 255, 0.72);
    border-radius: 32px;
  }
}
</style>
