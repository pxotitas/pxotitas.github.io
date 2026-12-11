<script setup lang="ts">
import { tools } from "../data/tools";
</script>

<template>
  <ul class="tools">
    <li v-for="(tool, index) in tools" :key="tool.name" class="enter" :style="{ '--i': index }">
      <a class="tool state-layer" :href="tool.href" target="_blank" rel="noreferrer">
        <span class="logo"><img :src="tool.icon" alt="" width="28" height="28" loading="lazy" /></span>
        <span class="name">{{ tool.name }}</span>
        <span class="note">{{ tool.note }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.tools {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.tool {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0 var(--space-3);
  align-items: center;
  height: 100%;
  padding: var(--space-3);
  border-radius: var(--shape-l);
  color: var(--md-on-surface);
  text-decoration: none;
  background: var(--md-surface-container);
  transition: border-radius var(--dur-medium) var(--ease-spring);
}

.tool:hover {
  border-radius: var(--shape-xl);
}

.logo {
  grid-row: span 2;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: var(--shape-m);
  background: #fffdf7;
}

.logo img {
  object-fit: contain;
}

.name {
  font: var(--type-title-s);
}

.note {
  font: var(--type-body-s);
  color: var(--md-on-surface-variant);
}
</style>
