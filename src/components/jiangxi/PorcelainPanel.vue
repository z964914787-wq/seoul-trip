<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'plain' | 'tinted'
  }>(),
  {
    tone: 'plain',
  },
)
</script>

<template>
  <section class="porcelain-panel" :class="`porcelain-panel--${tone}`">
    <slot />
  </section>
</template>

<style scoped>
.porcelain-panel {
  position: relative;
  overflow: hidden;
  padding: 18px;
  border: 1px solid rgba(49, 93, 130, 0.12);
  border-radius: 26px;
  background: rgba(251, 249, 244, 0.7);
}

.porcelain-panel--tinted {
  background:
    linear-gradient(145deg, rgba(49, 93, 130, 0.075), rgba(251, 249, 244, 0.72));
}
</style>
