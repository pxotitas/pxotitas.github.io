<script setup lang="ts">
import SiteNav from "./SiteNav.vue";
import RetroWindow from "./RetroWindow.vue";
import VisitCounter from "./VisitCounter.vue";
import { statusLines } from "../data/profile";
import type { PageId } from "../data/nav";

defineProps<{ current: PageId }>();
</script>

<template>
  <aside class="sidebar">
    <SiteNav :current="current" />
    <RetroWindow title="status.txt" icon="/assets/deco/heart.svg" tone="olive">
      <dl class="status">
        <template v-for="[key, value] in statusLines" :key="key">
          <dt>{{ key }}:</dt>
          <dd>{{ value }}</dd>
        </template>
      </dl>
    </RetroWindow>
    <RetroWindow title="counter.exe" icon="/assets/deco/star.svg">
      <VisitCounter />
    </RetroWindow>
    <div class="construction" role="img" aria-label="Under construction">
      <span>UNDER</span><span>CONSTRUCTION</span>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  display: grid;
  align-content: start;
  gap: 16px;
}

.sidebar :deep(.window) {
  margin: 0;
}

.status {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2px 6px;
  margin: 0;
  font-size: 11px;
}

dt {
  font-weight: bold;
}

dd {
  margin: 0;
}

.construction {
  display: grid;
  padding: 6px;
  text-align: center;
  font: bold 12px/1.3 var(--font-mono);
  letter-spacing: 0.1em;
  color: var(--ink);
  border: 2px solid var(--ink);
  background: repeating-linear-gradient(-45deg, var(--sun) 0 10px, var(--ink) 10px 20px);
}

.construction span {
  justify-self: center;
  padding: 0 4px;
  background: var(--sun);
}

@media (max-width: 760px) {
  .sidebar {
    grid-template-columns: 1fr 1fr;
  }

  .sidebar > :first-child,
  .construction {
    grid-column: 1 / -1;
  }
}
</style>
