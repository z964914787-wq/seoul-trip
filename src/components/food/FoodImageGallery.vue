<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import type { FoodImage } from '../../data/jiangxi'

const props = defineProps<{
  images: FoodImage[]
  placeName: string
}>()

const activeIndex = ref<number | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
const activeImage = computed(() =>
  activeIndex.value === null ? null : props.images[activeIndex.value],
)

let bodyWasLocked = false
let previousBodyOverflow = ''
let touchStartX: number | null = null

function openViewer(index: number) {
  activeIndex.value = index
}

function closeViewer() {
  activeIndex.value = null
}

function stepViewer(direction: -1 | 1) {
  if (activeIndex.value === null || props.images.length < 2) return
  activeIndex.value =
    (activeIndex.value + direction + props.images.length) % props.images.length
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeViewer()
  if (event.key === 'ArrowLeft') stepViewer(-1)
  if (event.key === 'ArrowRight') stepViewer(1)
}

function handleTouchStart(event: TouchEvent) {
  touchStartX = event.changedTouches[0]?.clientX ?? null
}

function handleTouchEnd(event: TouchEvent) {
  if (touchStartX === null) return
  const endX = event.changedTouches[0]?.clientX
  if (endX === undefined) return
  const distance = endX - touchStartX
  touchStartX = null
  if (Math.abs(distance) > 46) stepViewer(distance > 0 ? -1 : 1)
}

watch(activeIndex, async (index) => {
  if (index !== null) {
    if (!bodyWasLocked) {
      previousBodyOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeydown)
      bodyWasLocked = true
    }
    await nextTick()
    closeButton.value?.focus()
    return
  }

  if (bodyWasLocked) {
    document.body.style.overflow = previousBodyOverflow
    window.removeEventListener('keydown', handleKeydown)
    bodyWasLocked = false
  }
})

onBeforeUnmount(() => {
  if (!bodyWasLocked) return
  document.body.style.overflow = previousBodyOverflow
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div
    v-if="images.length"
    class="food-gallery"
    :class="{ 'is-single': images.length === 1 }"
  >
    <button
      v-for="(image, index) in images"
      :key="image.src"
      type="button"
      class="food-photo"
      :aria-label="`查看 ${placeName} 的${image.label}大图`"
      @click="openViewer(index)"
    >
      <img :src="image.src" :alt="image.alt" loading="lazy" decoding="async" />
      <span class="food-photo-shade" aria-hidden="true"></span>
      <span class="food-photo-kind">{{ image.kind }}</span>
      <span v-if="images.length > 1" class="food-photo-count">
        {{ index + 1 }}/{{ images.length }}
      </span>
    </button>
  </div>

  <Teleport to="body">
    <Transition name="viewer">
      <div
        v-if="activeImage"
        class="food-viewer"
        role="dialog"
        aria-modal="true"
        :aria-label="`${placeName} 美食图片`"
        @click.self="closeViewer"
        @touchstart.passive="handleTouchStart"
        @touchend.passive="handleTouchEnd"
      >
        <section class="food-viewer-card" @click.stop>
          <header class="food-viewer-head">
            <div>
              <span>{{ activeImage.kind }}</span>
              <strong>{{ placeName }}</strong>
            </div>
            <button
              ref="closeButton"
              type="button"
              class="food-viewer-close"
              aria-label="关闭图片"
              @click="closeViewer"
            >
              ×
            </button>
          </header>

          <div class="food-viewer-stage">
            <img
              :src="activeImage.src"
              :alt="activeImage.alt"
              class="food-viewer-image"
            />
            <button
              v-if="images.length > 1"
              type="button"
              class="viewer-arrow is-prev"
              aria-label="上一张"
              @click="stepViewer(-1)"
            >
              ‹
            </button>
            <button
              v-if="images.length > 1"
              type="button"
              class="viewer-arrow is-next"
              aria-label="下一张"
              @click="stepViewer(1)"
            >
              ›
            </button>
          </div>

          <footer class="food-viewer-caption">
            <span>{{ activeImage.label }}</span>
            <small>
              {{ (activeIndex ?? 0) + 1 }} / {{ images.length }}
              <template v-if="images.length > 1"> · 左右滑动切换</template>
            </small>
          </footer>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.food-gallery {
  display: grid;
  gap: 7px;
  margin-top: 11px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.food-gallery.is-single {
  grid-template-columns: minmax(0, 1fr);
}

.food-photo {
  position: relative;
  overflow: hidden;
  width: 100%;
  aspect-ratio: 1.22;
  padding: 0;
  border: 1px solid rgba(49, 93, 130, 0.1);
  border-radius: 12px;
  background: var(--porcelain-deep);
  cursor: zoom-in;
  isolation: isolate;
}

.food-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 300ms ease;
}

.food-photo:active img {
  transform: scale(1.025);
}

.food-photo-shade {
  position: absolute;
  inset: 45% 0 0;
  background: linear-gradient(transparent, rgba(19, 25, 22, 0.64));
  pointer-events: none;
}

.food-photo-kind,
.food-photo-count {
  position: absolute;
  z-index: 1;
  color: #fff;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.food-photo-kind {
  bottom: 7px;
  left: 8px;
  padding: 3px 7px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 999px;
  background: rgba(22, 30, 26, 0.34);
  backdrop-filter: blur(10px);
}

.food-photo-count {
  top: 7px;
  right: 8px;
  padding: 2px 6px;
  border-radius: 999px;
  background: rgba(22, 30, 26, 0.4);
  font-variant-numeric: tabular-nums;
}

.food-viewer {
  position: fixed;
  z-index: 120;
  inset: 0;
  display: grid;
  place-items: center;
  padding:
    calc(env(safe-area-inset-top, 0px) + 12px)
    12px
    calc(env(safe-area-inset-bottom, 0px) + 12px);
  background:
    radial-gradient(circle at 50% 20%, rgba(126, 157, 150, 0.18), transparent 28rem),
    rgba(16, 21, 19, 0.94);
  backdrop-filter: blur(18px);
  touch-action: pan-y;
}

.food-viewer-card {
  display: grid;
  width: min(100%, 760px);
  height: 100%;
  min-height: 0;
  gap: 10px;
  grid-template-rows: auto minmax(0, 1fr) auto;
}

.food-viewer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 2px 3px 8px;
  color: #f7f4ec;
}

.food-viewer-head > div {
  display: grid;
  min-width: 0;
  gap: 2px;
}

.food-viewer-head span {
  color: rgba(219, 229, 223, 0.68);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.food-viewer-head strong {
  overflow: hidden;
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.food-viewer-close {
  width: 38px;
  height: 38px;
  flex: 0 0 auto;
  padding: 0 0 2px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  font-family: var(--font-sans);
  font-size: 1.5rem;
  font-weight: 300;
  line-height: 1;
}

.food-viewer-stage {
  position: relative;
  display: grid;
  min-height: 0;
  place-items: center;
}

.food-viewer-image {
  display: block;
  max-width: 100%;
  max-height: 100%;
  border-radius: 14px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.32);
  object-fit: contain;
}

.viewer-arrow {
  position: absolute;
  top: 50%;
  display: grid;
  width: 38px;
  height: 48px;
  padding: 0 0 2px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  background: rgba(16, 21, 19, 0.5);
  color: rgba(255, 255, 255, 0.9);
  font-family: var(--font-serif);
  font-size: 2rem;
  font-weight: 300;
  line-height: 1;
  place-items: center;
  transform: translateY(-50%);
  backdrop-filter: blur(12px);
}

.viewer-arrow.is-prev {
  left: 8px;
}

.viewer-arrow.is-next {
  right: 8px;
}

.food-viewer-caption {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 4px 3px 0;
  color: rgba(247, 244, 236, 0.88);
}

.food-viewer-caption span {
  font-size: 0.8rem;
  font-weight: 700;
}

.food-viewer-caption small {
  color: rgba(219, 229, 223, 0.55);
  font-size: 0.7rem;
}

.viewer-enter-active,
.viewer-leave-active {
  transition: opacity 180ms ease;
}

.viewer-enter-active .food-viewer-card,
.viewer-leave-active .food-viewer-card {
  transition: transform 220ms ease;
}

.viewer-enter-from,
.viewer-leave-to {
  opacity: 0;
}

.viewer-enter-from .food-viewer-card,
.viewer-leave-to .food-viewer-card {
  transform: scale(0.985);
}
</style>