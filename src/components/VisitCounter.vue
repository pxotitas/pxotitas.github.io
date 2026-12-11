<script setup lang="ts">
import { computed } from "vue";
import { useVisits } from "../composables/useVisits";

const { visits } = useVisits();
const digits = computed(() => String(visits.value).padStart(6, "0").split(""));
</script>

<template>
  <div class="counter">
    <p>you've visited</p>
    <div class="digits" :aria-label="`${visits} times`">
      <span v-for="(digit, index) in digits" :key="index" aria-hidden="true">{{ digit }}</span>
    </div>
    <p>times! (in this browser)</p>
  </div>
</template>

<style scoped>
.counter {
  text-align: center;
  font-size: 11px;
}

p {
  margin: 0;
}

.digits {
  display: inline-flex;
  gap: 2px;
  margin: 4px 0;
  padding: 3px;
  background: var(--ink);
}

.digits span {
  width: 14px;
  font: bold 16px/22px var(--font-mono);
  color: #7dff5a;
  background: linear-gradient(180deg, #111 50%, #222 50%);
}
</style>
