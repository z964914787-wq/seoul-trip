<script setup lang="ts">
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import CoupleMark from '../components/brand/CoupleMark.vue'

const route = useRoute()
const router = useRouter()

const tabs = [
  { name: 'jiangxi-itinerary', label: '行程', to: '/jiangxi' },
  { name: 'jiangxi-prep', label: '准备', to: '/jiangxi/prep' },
  { name: 'jiangxi-expenses', label: '花费', to: '/jiangxi/expenses' },
]

function isActive(name: string) {
  return String(route.name) === name
}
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
        <strong>南昌 · 景德镇</strong>
        <small>2027.01.01—01.03</small>
      </div>

      <CoupleMark compact />
    </header>

    <div class="space-nav-wrap">
      <nav class="space-nav" aria-label="江西攻略分区">
        <RouterLink
          v-for="tab in tabs"
          :key="tab.name"
          :to="tab.to"
          class="space-tab"
          :class="{ 'is-active': isActive(tab.name) }"
          :aria-current="isActive(tab.name) ? 'page' : undefined"
        >
          {{ tab.label }}
        </RouterLink>
      </nav>
    </div>

    <main class="jiangxi-content">
      <RouterView v-slot="{ Component }">
        <Transition name="space-page" mode="out-in">
          <component :is="Component" :key="String(route.name)" />
        </Transition>
      </RouterView>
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
  padding: calc(var(--safe-top) + 14px) var(--page-gutter) 12px;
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
  background: rgba(255, 255, 255, 0.58);
  cursor: pointer;
}

.header-button:active {
  transform: scale(0.96);
}

.header-button svg {
  width: 20px;
  height: 20px;
}

.plan-header-copy {
  display: grid;
  justify-items: center;
  gap: 2px;
}

.plan-header-copy strong {
  font-family: var(--font-serif);
  font-size: 1.08rem;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.plan-header-copy small {
  color: var(--ink-muted);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.space-nav-wrap {
  position: sticky;
  z-index: 20;
  top: calc(var(--safe-top) + 8px);
  padding: 2px var(--page-gutter) 8px;
}

.space-nav {
  display: grid;
  gap: 4px;
  padding: 5px;
  border: 1px solid rgba(49, 93, 130, 0.12);
  border-radius: 22px;
  background: rgba(247, 244, 236, 0.9);
  box-shadow:
    0 9px 28px rgba(45, 58, 51, 0.07),
    inset 0 0 0 1px rgba(255, 255, 255, 0.42);
  grid-template-columns: repeat(3, minmax(0, 1fr));
  backdrop-filter: blur(20px) saturate(150%);
  -webkit-backdrop-filter: blur(20px) saturate(150%);
}

.space-tab {
  display: grid;
  min-width: 0;
  min-height: 46px;
  place-items: center;
  border-radius: 17px;
  color: var(--ink-muted);
  font-size: 0.88rem;
  font-weight: 750;
  letter-spacing: 0.04em;
  transition:
    color 160ms ease,
    background-color 160ms ease,
    box-shadow 160ms ease,
    transform 160ms ease;
}

.space-tab:active {
  transform: scale(0.97);
}

.space-tab.is-active {
  color: var(--cobalt-deep);
  background: rgba(255, 255, 255, 0.78);
  box-shadow:
    0 5px 15px rgba(49, 93, 130, 0.08),
    inset 0 0 0 1px rgba(49, 93, 130, 0.07);
}

.jiangxi-content {
  padding: 10px var(--page-gutter) 10px;
}
</style>
