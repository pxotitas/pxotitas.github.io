<script setup lang="ts">
withDefaults(defineProps<{ src: string; alt: string; size?: number; shape?: "blob" | "round" }>(), { size: 240, shape: "blob" });
</script>

<template>
  <figure class="coral" :class="shape" :style="{ '--size': `${size}px` }">
    <img :src="src" :alt="alt" :width="size" :height="size" />
  </figure>
</template>

<style scoped>
.coral {
  flex: none;
  width: var(--size);
  height: var(--size);
  margin: 0;
  overflow: hidden;
  background: #9a9466;
  box-shadow: 0 0 0 6px var(--md-tertiary-container);
  transition: border-radius var(--dur-long) var(--ease-spring);
}

.blob {
  border-radius: 42% 58% 55% 45% / 48% 42% 58% 52%;
}

.blob:hover {
  border-radius: 55% 45% 42% 58% / 42% 55% 45% 58%;
}

.round {
  border-radius: var(--shape-xl);
}

.round:hover {
  border-radius: var(--shape-full);
}

img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
