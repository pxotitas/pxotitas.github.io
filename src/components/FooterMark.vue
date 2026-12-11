<script setup lang="ts">
import { ref } from "vue";

const turns = ref(0);
</script>

<template>
  <button type="button" class="mark" aria-label="spin the spiral" @click="turns -= 1">
    <svg class="spiral" viewBox="0 0 256 256" width="28" height="28" aria-hidden="true" :style="{ rotate: `${turns * 360}deg` }">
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
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  color: var(--md-on-surface);
  background: none;
  cursor: pointer;
}

.spiral {
  transition: rotate 900ms var(--ease-snappy);
}
</style>
