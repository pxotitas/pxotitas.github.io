<script setup lang="ts">
import { navItems } from "../data/nav";

const doors = navItems.filter((item) => item.id !== "home");
</script>

<template>
  <ul class="doors">
    <li v-for="door in doors" :key="door.id">
      <a :href="door.href">
        <img class="pixel" :src="door.icon" alt="" width="40" height="40" />
        <strong>{{ door.label }}</strong>
        <span>{{ door.blurb }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.doors {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

a {
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 12px 8px;
  text-align: center;
  text-decoration: none;
  color: var(--ink);
  background: linear-gradient(var(--cream), var(--lemon));
  box-shadow: var(--bevel-out), 0 0 0 2px var(--ink);
}

a:visited {
  color: var(--ink);
}

a:hover {
  color: var(--ink);
  background: linear-gradient(var(--lemon), var(--sun));
}

a:hover img {
  animation: bob 0.8s ease-in-out infinite;
}

img {
  object-fit: contain;
}

span {
  font-size: 11px;
  color: var(--ink-soft);
}
</style>
