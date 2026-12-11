<script setup lang="ts">
import { ref } from "vue";
import MdIcon from "./MdIcon.vue";
import { applyTheme, theme } from "../theme";
import { swapBehindCurtain } from "../curtain";

const busy = ref(false);

async function toggle() {
  if (busy.value) return;
  busy.value = true;
  const next = theme.value === "dark" ? "light" : "dark";
  await swapBehindCurtain(() => applyTheme(next), next);
  busy.value = false;
}
</script>

<template>
  <button
    type="button"
    class="toggle state-layer"
    :class="theme"
    :aria-label="theme === 'dark' ? 'switch to light mode' : 'switch to dark mode'"
    :aria-pressed="theme === 'dark'"
    @click="toggle"
  >
    <MdIcon class="sun" name="light_mode" />
    <MdIcon class="moon" name="dark_mode" />
  </button>
</template>

<style scoped>
.toggle {
  position: relative;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: 16px;
  color: var(--md-on-tertiary-container);
  background: var(--md-tertiary-container);
  cursor: pointer;
  transition: border-radius var(--dur-medium) var(--ease-snappy);
}

.toggle:hover {
  border-radius: 24px;
}

.sun,
.moon {
  grid-area: 1 / 1;
  transition:
    opacity var(--dur-short) var(--ease-standard),
    rotate var(--dur-long) var(--ease-snappy),
    scale var(--dur-long) var(--ease-snappy);
}

.light .moon,
.dark .sun {
  opacity: 0;
  rotate: -90deg;
  scale: 0.4;
}
</style>
