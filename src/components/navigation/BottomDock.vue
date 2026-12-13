<script setup lang="ts">
export type DockTab = 'travel' | 'destinations' | 'guide' | 'us'
export type DockTheme = 'folder' | 'jiangxi'

withDefaults(
  defineProps<{
    active: DockTab
    theme?: DockTheme
  }>(),
  {
    theme: 'folder',
  },
)

defineEmits<{
  navigate: [tab: DockTab]
}>()

const items: { id: DockTab; label: string }[] = [
  { id: 'travel', label: '旅行' },
  { id: 'destinations', label: '目的地' },
  { id: 'guide', label: '攻略' },
  { id: 'us', label: '我们' },
]
</script>

<template>
  <nav class="bottom-dock" :class="`bottom-dock--${theme}`" aria-label="主导航">
    <button
      v-for="item in items"
      :key="item.id"
      type="button"
      class="dock-item"
      :class="{ 'is-active': active === item.id }"
      :aria-current="item.id !== 'destinations' && active === item.id ? 'page' : undefined"
      :aria-haspopup="item.id === 'destinations' ? 'dialog' : undefined"
      :aria-expanded="item.id === 'destinations' ? active === 'destinations' : undefined"
      @click="$emit('navigate', item.id)"
    >
      <span class="dock-icon" aria-hidden="true">
        <svg v-if="item.id === 'travel'" viewBox="0 0 24 24" fill="none">
          <path d="M4.5 10.2 12 4l7.5 6.2v8.3a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5v-8.3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
          <path d="M9 20v-5.3h6V20" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
        </svg>
        <svg v-else-if="item.id === 'destinations'" viewBox="0 0 24 24" fill="none">
          <path d="M12 21s6.2-5.35 6.2-11A6.2 6.2 0 0 0 5.8 10c0 5.65 6.2 11 6.2 11Z" stroke="currentColor" stroke-width="1.6" />
          <circle cx="12" cy="9.8" r="2.2" stroke="currentColor" stroke-width="1.6" />
        </svg>
        <svg v-else-if="item.id === 'guide'" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="5.5" width="16" height="14.5" rx="3" stroke="currentColor" stroke-width="1.6" />
          <path d="M8 3.8v3.4M16 3.8v3.4M4 10h16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          <path d="m9 14 2 2 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none">
          <circle cx="9" cy="9" r="3" stroke="currentColor" stroke-width="1.6" />
          <circle cx="16.2" cy="10.2" r="2.4" stroke="currentColor" stroke-width="1.5" />
          <path d="M3.8 19c.4-3.2 2.2-5 5.2-5s4.8 1.8 5.2 5M14.2 15c2.8-.5 5.2.8 5.8 3.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
        </svg>
      </span>
      <span class="dock-label">{{ item.label }}</span>
    </button>
  </nav>
</template>

<style scoped>
.bottom-dock {
  position: fixed;
  z-index: 50;
  right: 12px;
  bottom: max(10px, env(safe-area-inset-bottom));
  left: 12px;
  display: grid;
  width: min(calc(100% - 24px), 532px);
  min-height: 66px;
  margin: 0 auto;
  padding: 7px 8px;
  border: 1px solid rgba(255, 255, 255, 0.76);
  border-radius: 24px;
  background: rgba(251, 249, 244, 0.9);
  box-shadow:
    0 14px 38px rgba(35, 47, 40, 0.16),
    inset 0 0 0 1px rgba(32, 38, 34, 0.035);
  grid-template-columns: repeat(4, 1fr);
  backdrop-filter: blur(24px) saturate(170%);
  -webkit-backdrop-filter: blur(24px) saturate(170%);
}

.dock-item {
  position: relative;
  display: flex;
  min-width: 0;
  min-height: 52px;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border-radius: 18px;
  color: var(--ink-faint);
  background: transparent;
  cursor: pointer;
  flex-direction: column;
  transition:
    color 160ms ease,
    background-color 160ms ease,
    transform 160ms ease;
}

.dock-item:active {
  transform: scale(0.96);
}

.dock-item.is-active {
  color: var(--cobalt-deep);
  background: rgba(49, 93, 130, 0.075);
}

.dock-icon {
  width: 22px;
  height: 22px;
}

.dock-icon svg {
  width: 100%;
  height: 100%;
}

.dock-label {
  font-size: 0.61rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.bottom-dock--jiangxi {
  border-color: rgba(49, 93, 130, 0.12);
  background: rgba(244, 244, 237, 0.93);
  box-shadow:
    0 14px 38px rgba(35, 47, 40, 0.15),
    inset 0 0 0 1px rgba(49, 93, 130, 0.035);
}

.bottom-dock--jiangxi .dock-item.is-active {
  color: var(--cobalt-deep);
  background: rgba(49, 93, 130, 0.095);
}

@media (min-width: 680px) {
  .bottom-dock {
    bottom: 34px;
  }
}
</style>
