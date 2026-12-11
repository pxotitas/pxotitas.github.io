<script setup lang="ts">
import { navItems, type PageId } from "../data/nav";

defineProps<{ current: PageId }>();
</script>

<template>
  <nav class="nav" aria-label="Site pages">
    <p class="label">~ navigation ~</p>
    <ul>
      <li v-for="item in navItems" :key="item.id">
        <a :href="item.href" :aria-current="item.id === current ? 'page' : undefined">
          <img class="pixel" :src="item.icon" alt="" width="18" height="18" />
          <span>{{ item.label }}</span>
        </a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.nav {
  border: 2px solid var(--ink);
  background: var(--olive);
  padding: 8px;
  box-shadow: 4px 4px 0 rgba(43, 33, 8, 0.35);
}

.label {
  margin: 0 0 6px;
  text-align: center;
  font: bold 11px var(--font-mono);
  color: var(--cream);
}

ul {
  display: grid;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

a {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 8px;
  color: var(--ink);
  background: var(--butter);
  box-shadow: var(--bevel-out), 0 0 0 1px var(--ink);
  font-weight: bold;
  text-decoration: none;
}

a:visited {
  color: var(--ink);
}

a:hover {
  background: var(--sun);
  color: var(--ink);
}

a[aria-current="page"] {
  background: var(--honey);
  box-shadow: var(--bevel-in), 0 0 0 1px var(--ink);
}

a[aria-current="page"]::after {
  content: "◄";
  margin-left: auto;
  color: var(--hot);
}

img {
  flex: none;
  object-fit: contain;
}

@media (max-width: 760px) {
  ul {
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  }
}
</style>
