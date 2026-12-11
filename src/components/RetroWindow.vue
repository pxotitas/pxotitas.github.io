<script setup lang="ts">
defineProps<{ title: string; icon?: string; tone?: "yellow" | "olive" | "water" }>();
</script>

<template>
  <section class="window" :class="tone ?? 'yellow'">
    <header class="bar">
      <img v-if="icon" class="pixel" :src="icon" alt="" width="14" height="14" />
      <h2 class="title">{{ title }}</h2>
      <span class="controls" aria-hidden="true"><i>_</i><i>□</i><i>×</i></span>
    </header>
    <div class="body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.window {
  background: var(--cream);
  border: 2px solid var(--ink);
  box-shadow: 4px 4px 0 rgba(43, 33, 8, 0.35);
  margin-bottom: 16px;
}

.bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 4px 3px 6px;
  border-bottom: 2px solid var(--ink);
  background: linear-gradient(90deg, var(--honey), var(--sun) 60%, var(--lemon));
}

.olive .bar {
  background: linear-gradient(90deg, var(--olive-dark), var(--olive) 70%, #b5b07a);
  color: #fffbe0;
}

.water .bar {
  background: linear-gradient(90deg, var(--water-bottom), var(--water-top));
  color: #fff;
}

.title {
  flex: 1;
  margin: 0;
  font: bold 12px/1.4 var(--font-body);
  font-style: normal;
  color: inherit;
  text-shadow: none;
  letter-spacing: 0.04em;
}

.controls {
  display: flex;
  gap: 2px;
}

.controls i {
  display: grid;
  place-items: center;
  width: 16px;
  height: 14px;
  font: bold 10px/1 var(--font-body);
  font-style: normal;
  color: var(--ink);
  background: var(--butter);
  box-shadow: var(--bevel-out), 0 0 0 1px var(--ink);
}

.body {
  padding: 12px 14px;
}

.body :deep(> :last-child) {
  margin-bottom: 0;
}
</style>
