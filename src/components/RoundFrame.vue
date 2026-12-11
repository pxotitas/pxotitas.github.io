<script setup lang="ts">
withDefaults(defineProps<{ src: string; alt: string; size?: number }>(), { size: 88 });
</script>

<template>
  <figure class="frame" :style="{ '--size': `${size}px` }">
    <img :src="src" :alt="alt" :width="size" :height="size" />
  </figure>
</template>

<style scoped>
.frame {
  flex: none;
  width: var(--size);
  height: var(--size);
  margin: 0;
  overflow: hidden;
  border-radius: var(--shape-xl);
  background: #fff;
  box-shadow: 0 0 0 4px var(--md-surface-container-lowest);
  transition: border-radius var(--dur-long) var(--ease-spring);
}

.frame:hover {
  border-radius: 44px;
}

img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
