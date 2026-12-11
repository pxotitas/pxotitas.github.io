<script setup lang="ts">
import MdIcon from "./MdIcon.vue";
import { highlights } from "../data/highlights";
</script>

<template>
  <ul class="grid">
    <li v-for="(item, index) in highlights" :key="item.name" class="enter" :class="item.layout" :style="{ '--i': index }">
      <a class="card state-layer" :href="item.href" target="_blank" rel="noreferrer">
        <span class="media">
          <img :src="item.image" :alt="item.imageAlt" loading="lazy" />
        </span>
        <span class="text">
          <span class="title">{{ item.name }} <MdIcon name="arrow_outward" :size="20" /></span>
          <span class="blurb">{{ item.blurb }}</span>
          <span class="stack">{{ item.stack }}</span>
        </span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}

.logo {
  grid-column: 1 / -1;
}

.card {
  display: grid;
  gap: var(--space-4);
  height: 100%;
  padding: var(--space-3);
  border-radius: var(--shape-xl);
  color: var(--md-on-surface);
  text-decoration: none;
  background: var(--md-surface-container-low);
  transition: border-radius var(--dur-medium) var(--ease-spring);
}

.card:hover {
  border-radius: 36px;
}

.media {
  display: block;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  border-radius: var(--shape-l);
  background: var(--md-surface-container-high);
}

.media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top left;
  transition: scale var(--dur-long) var(--ease-emphasized-decel);
}

.card:hover .media img {
  scale: 1.04;
}

.logo .card {
  grid-template-columns: auto 1fr;
  align-items: center;
}

.logo .media {
  display: grid;
  place-items: center;
  width: 96px;
  height: 96px;
  aspect-ratio: 1;
  border-radius: 28px;
}

.logo .media img {
  width: 72px;
  height: 72px;
  object-fit: contain;
  border-radius: var(--shape-l);
}

.text {
  display: grid;
  gap: var(--space-1);
  padding: 0 var(--space-2) var(--space-2);
}

.logo .text {
  padding: var(--space-2);
}

.title {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  font: var(--type-title-l);
}

.title :deep(.icon) {
  color: var(--md-on-surface-variant);
  transition: translate var(--dur-medium) var(--ease-spring);
}

.card:hover .title :deep(.icon) {
  translate: 2px -2px;
}

.blurb {
  font: var(--type-body-l);
  color: var(--md-on-surface-variant);
}

.stack {
  margin-top: var(--space-1);
  font: var(--type-label-l);
  color: var(--md-tertiary);
}

@media (max-width: 720px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
