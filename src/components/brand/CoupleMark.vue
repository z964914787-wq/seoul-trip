<script setup lang="ts">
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
</script>

<template>
  <div
    class="couple-mark"
    :class="{ 'couple-mark--compact': compact, 'couple-mark--inverted': inverted }"
    aria-label="我和她，两人同行"
  >
    <span class="avatar avatar--me">我</span>
    <span class="couple-bond" aria-hidden="true">
      <svg viewBox="0 0 20 20" fill="none">
        <path
          d="M10 16.2S3.2 12.3 3.2 7.35A3.35 3.35 0 0 1 10 5.75a3.35 3.35 0 0 1 6.8 1.6C16.8 12.3 10 16.2 10 16.2Z"
          fill="currentColor"
        />
      </svg>
    </span>
    <span class="avatar avatar--partner">她</span>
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
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 50%;
  color: #fff;
  font-family: var(--font-serif);
  font-size: 0.84rem;
  font-weight: 700;
  box-shadow: 0 5px 16px rgba(33, 44, 39, 0.13);
}

.avatar--me {
  z-index: 2;
  background:
    radial-gradient(circle at 30% 22%, rgba(255, 255, 255, 0.38), transparent 38%),
    #2f5c55;
}

.avatar--partner {
  z-index: 1;
  margin-left: -7px;
  background:
    radial-gradient(circle at 68% 22%, rgba(255, 255, 255, 0.4), transparent 40%),
    #b77b63;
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
  font-size: 0.72rem;
}

.couple-mark--compact .couple-bond {
  width: 15px;
  height: 15px;
}

.couple-mark--inverted .avatar {
  border-color: rgba(255, 255, 255, 0.28);
}

.couple-mark--inverted .couple-bond {
  border-color: var(--cobalt-deep);
  background: #f8f5ee;
}
</style>
