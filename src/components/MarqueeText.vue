<script setup lang="ts">
defineProps<{ text: string }>();
</script>

<template>
  <div class="marquee" role="marquee" :aria-label="text">
    <div class="track" aria-hidden="true">
      <span>{{ text }}</span>
      <span>{{ text }}</span>
    </div>
  </div>
</template>

<style scoped>
.marquee {
  overflow: hidden;
  border: 2px solid var(--ink);
  background: var(--ink);
  color: var(--sun);
  font: bold 12px/24px var(--font-mono);
  white-space: nowrap;
}

.track {
  display: inline-flex;
  animation: scroll 28s linear infinite;
}

.track span {
  padding-right: 48px;
}

@keyframes scroll {
  to {
    transform: translateX(-50%);
  }
}
</style>
