<script setup lang="ts">
import { tools } from "../data/tools";
</script>

<template>
  <ul class="tools">
    <li v-for="tool in tools" :key="tool.name">
      <a :href="tool.href" target="_blank" rel="noreferrer" :title="tool.note">
        <img :src="tool.icon" alt="" width="32" height="32" loading="lazy" />
        <span class="name">{{ tool.name }}</span>
        <span class="note">{{ tool.note }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.tools {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

a {
  display: grid;
  grid-template-columns: 32px 1fr;
  gap: 0 8px;
  align-items: center;
  height: 100%;
  padding: 6px;
  color: var(--ink);
  text-decoration: none;
  background: var(--butter);
  box-shadow: var(--bevel-out), 0 0 0 1px var(--ink);
}

a:visited {
  color: var(--ink);
}

a:hover {
  background: var(--sun);
  color: var(--ink);
}

img {
  grid-row: span 2;
  object-fit: contain;
}

.name {
  font-weight: bold;
}

.note {
  font-size: 10px;
  line-height: 1.3;
  color: var(--ink-soft);
}
</style>
