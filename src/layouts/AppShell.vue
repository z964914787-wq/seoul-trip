<script setup lang="ts">
import { computed, watch } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import BottomDock, { type DockTab } from '../components/navigation/BottomDock.vue'
import DestinationSheet from '../components/navigation/DestinationSheet.vue'
import { useDestinationSheet } from '../composables/useDestinationSheet'

const route = useRoute()
const router = useRouter()
const {
  isDestinationSheetOpen,
  openDestinations,
  closeDestinations,
} = useDestinationSheet()

const currentSpace = computed(() => String(route.meta.space ?? 'folder'))
const spaceClass = computed(() => `app-frame--${currentSpace.value}`)
const viewKey = computed(() => String(route.matched[0]?.name ?? route.name ?? route.path))
const dockTheme = computed(() => (currentSpace.value === 'jiangxi' ? 'jiangxi' : 'folder'))

const activeTab = computed<DockTab>(() => {
  if (isDestinationSheetOpen.value) return 'destinations'
  if (currentSpace.value === 'jiangxi') return 'guide'
  if (currentSpace.value === 'us') return 'us'
  return 'travel'
})

function handleNavigation(tab: DockTab) {
  closeDestinations()

  if (tab === 'destinations') {
    openDestinations()
    return
  }

  const target = tab === 'guide' ? '/jiangxi' : tab === 'us' ? '/us' : '/'
  if (route.path !== target) void router.push(target)
}

watch(
  () => route.fullPath,
  () => closeDestinations(),
)
</script>

<template>
  <div class="app-frame" :class="spaceClass">
    <a class="skip-link" href="#main-content">跳到主要内容</a>

    <main id="main-content" class="app-main">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="viewKey" />
        </Transition>
      </RouterView>
    </main>

    <BottomDock :active="activeTab" :theme="dockTheme" @navigate="handleNavigation" />
    <DestinationSheet :open="isDestinationSheetOpen" />
  </div>
</template>

<style scoped>
.skip-link {
  position: fixed;
  z-index: 200;
  top: 12px;
  left: 50%;
  padding: 10px 16px;
  border-radius: 999px;
  color: #fff;
  background: var(--cobalt-deep);
  opacity: 0;
  transform: translate(-50%, -160%);
  transition:
    opacity 150ms ease,
    transform 150ms ease;
}

.skip-link:focus {
  opacity: 1;
  transform: translate(-50%, 0);
}
</style>
