<script setup lang="ts">
import { travelers } from '../../data/travelers'

withDefaults(
  defineProps<{
    compact?: boolean
    inverted?: boolean
  }>(),
  {
    compact: false,
    inverted: false,
  },
)

const meTraveler = travelers[0]
const partnerTraveler = travelers[1]
</script>

<template>
  <div
    class="couple-mark"
    :class="{ 'couple-mark--compact': compact, 'couple-mark--inverted': inverted }"
    :aria-label="`${meTraveler.shortName}和${partnerTraveler.shortName}，两人同行`"
  >
    <span
      class="avatar avatar--me"
      :title="`${meTraveler.shortName} · ${meTraveler.speciesLabel}`"
    >
      <img :src="meTraveler.avatarUrl" alt="" draggable="false" />
    </span>
    <span class="couple-bond" aria-hidden="true">
      <svg viewBox="0 0 20 20" fill="none">
        <path
          d="M10 16.2S3.2 12.3 3.2 7.35A3.35 3.35 0 0 1 10 5.75a3.35 3.35 0 0 1 6.8 1.6C16.8 12.3 10 16.2 10 16.2Z"
          fill="currentColor"
        />
      </svg>
    </span>
    <span
      class="avatar avatar--partner"
      :title="`${partnerTraveler.shortName} · ${partnerTraveler.speciesLabel}`"
    >
      <img :src="partnerTraveler.avatarUrl" alt="" draggable="false" />
    </span>
  </div>
</template>

<style scoped>
.couple-mark {
  display: inline-flex;
  align-items: center;
  padding-left: 3px;
}

.avatar {
  position: relative;
  display: grid;
  width: 38px;
  height: 38px;
  overflow: hidden;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  background: #d8d4ca;
  box-shadow: 0 5px 16px rgba(33, 44, 39, 0.13);
}

.avatar img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.avatar--me {
  z-index: 2;
  background: #d9a25f;
}

.avatar--partner {
  z-index: 1;
  margin-left: -7px;
  background: #8e9293;
}

.couple-bond {
  z-index: 3;
  display: grid;
  width: 17px;
  height: 17px;
  margin-left: -5px;
  place-items: center;
  border: 2px solid var(--porcelain);
  border-radius: 50%;
  color: #a85f52;
  background: var(--porcelain-raised);
}

.couple-bond svg {
  width: 10px;
  height: 10px;
}

.couple-mark--compact .avatar {
  width: 32px;
  height: 32px;
}

.couple-mark--compact .couple-bond {
  width: 15px;
  height: 15px;
}

.couple-mark--inverted .avatar {
  border-color: rgba(255, 255, 255, 0.3);
}

.couple-mark--inverted .couple-bond {
  border-color: var(--cobalt-deep);
  background: #f8f5ee;
}
</style>