<script setup lang="ts">
import { computed, ref } from "vue";
import { clipPath, randomShape, type ShapeName } from "../data/shapes";

withDefaults(defineProps<{ src: string; alt: string; size?: number; secondsPerTurn?: number }>(), { size: 136, secondsPerTurn: 6 });

const shape = ref<ShapeName>(randomShape());
const clip = computed(() => clipPath(shape.value));

function onLap() {
  shape.value = randomShape(shape.value);
}
</script>

<template>
  <figure class="spinning" :style="{ '--size': `${size}px`, '--lap': `${secondsPerTurn * 3}s` }">
    <span class="shape" :style="{ clipPath: clip }" aria-hidden="true" @animationiteration="onLap" />
    <img :src="src" :alt="alt" :width="size" :height="size" />
  </figure>
</template>

<style scoped>
.spinning {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: var(--size);
  height: var(--size);
  margin: 0;
}

.shape {
  position: absolute;
  inset: 0;
  background: var(--md-primary-container);
  animation: spin var(--lap) linear infinite;
  transition: clip-path var(--dur-medium) var(--ease-snappy);
}

img {
  position: relative;
  display: block;
  width: 72%;
  height: 72%;
  object-fit: cover;
  border-radius: 50%;
}

@keyframes spin {
  to {
    rotate: -1080deg;
  }
}
</style>
