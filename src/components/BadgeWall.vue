<script setup lang="ts">
import { badges } from "../data/badges";
</script>

<template>
  <ul class="badges">
    <li v-for="badge in badges" :key="badge.src">
      <a v-if="badge.href" :href="badge.href" :target="badge.href.startsWith('http') ? '_blank' : undefined" rel="noreferrer">
        <img :src="badge.src" :alt="badge.alt" width="88" height="31" />
      </a>
      <img v-else :src="badge.src" :alt="badge.alt" width="88" height="31" />
    </li>
  </ul>
</template>

<style scoped>
.badges {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

a,
img {
  display: block;
}

a:hover {
  background: none;
}

a:hover img {
  transform: translate(-1px, -1px);
  filter: drop-shadow(2px 2px 0 var(--ink));
}
</style>
