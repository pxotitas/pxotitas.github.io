<script setup lang="ts">
import { ref } from "vue";
import RoundFrame from "./RoundFrame.vue";
import { interests } from "../data/profile";

const picked = ref(0);
</script>

<template>
  <div class="likes">
    <div class="head">
      <h3>things i like</h3>
      <RoundFrame src="/assets/things-i-like.png" alt="a very happy dog" />
    </div>
    <div class="chips" role="group" aria-label="Things Chloe likes">
      <button
        v-for="(item, index) in interests"
        :key="item.label"
        type="button"
        class="chip state-layer"
        :aria-pressed="picked === index"
        @click="picked = index"
      >
        {{ item.label }}
      </button>
    </div>
    <div class="captions" aria-live="polite">
      <p v-for="(item, index) in interests" :key="item.label" class="caption" :class="{ shown: picked === index }" :aria-hidden="picked !== index">
        {{ item.caption }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.likes {
  display: grid;
  gap: var(--space-4);
  padding: var(--space-5);
  border-radius: var(--shape-xl);
  color: var(--md-on-primary-container);
  background: var(--md-primary-container);
}

.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

h3 {
  font: var(--type-headline-s);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.chip {
  height: 32px;
  padding: 0 var(--space-4);
  border: 0;
  border-radius: var(--shape-s);
  font: var(--type-label-l);
  color: var(--md-on-surface-variant);
  background: var(--md-surface-container-lowest);
  box-shadow: inset 0 0 0 1px var(--md-outline-variant);
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-standard),
    color var(--dur-short) var(--ease-standard),
    box-shadow var(--dur-short) var(--ease-standard);
}

.chip[aria-pressed="true"] {
  color: var(--md-on-primary);
  background: var(--md-primary);
  box-shadow: none;
}

.captions {
  display: grid;
}

.caption {
  grid-area: 1 / 1;
  font: var(--type-body-l);
  opacity: 0;
  translate: 0 6px;
  transition:
    opacity var(--dur-short) var(--ease-standard),
    translate var(--dur-medium) var(--ease-emphasized-decel);
}

.caption.shown {
  opacity: 1;
  translate: 0 0;
  transition-delay: 60ms;
}
</style>
