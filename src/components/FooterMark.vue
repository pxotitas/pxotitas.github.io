<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { clipPath, randomShape, type ShapeName } from "../data/shapes";

const shape = ref<ShapeName>("circle");
const turns = ref(0);
const clip = computed(() => clipPath(shape.value));

function spin() {
  shape.value = randomShape(shape.value);
  turns.value -= 1;
}

onMounted(() => requestAnimationFrame(() => (shape.value = randomShape())));
</script>

<template>
  <button type="button" class="mark" aria-label="spin the spiral" @click="spin">
    <span class="shape" :style="{ clipPath: clip }" aria-hidden="true" />
    <svg class="spiral" viewBox="0 0 256 256" width="34" height="34" aria-hidden="true" :style="{ rotate: `${turns * 360}deg` }">
      <path
        d="M190 52C145 15 69 42 55 105c-17 78 52 123 116 92 54-26 48-92 6-109-37-15-73 11-66 45 5 25 34 32 49 15"
        fill="none"
        stroke="currentColor"
        stroke-width="20"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </button>
</template>

<style scoped>
.mark {
  position: relative;
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  padding: 0;
  border: 0;
  color: var(--md-on-primary-container);
  background: none;
  cursor: pointer;
}

.shape {
  position: absolute;
  inset: 0;
  background: var(--md-primary-container);
  transition: clip-path var(--dur-long) var(--ease-snappy);
}

.spiral {
  position: relative;
  transition: rotate 900ms var(--ease-snappy);
}

.mark:active .shape {
  scale: 0.94;
}
</style>
