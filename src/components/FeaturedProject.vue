<script setup lang="ts">
import MdButton from "./MdButton.vue";
import { featuredProject } from "../data/projects";
</script>

<template>
  <article class="featured">
    <a class="shot" :href="featuredProject.demo" target="_blank" rel="noreferrer" tabindex="-1">
      <img :src="featuredProject.image" alt="BrainShake interface showing a freeform canvas and notes" width="1378" height="757" loading="lazy" />
    </a>
    <div class="text">
      <h3>{{ featuredProject.name }}</h3>
      <p>{{ featuredProject.blurb }}</p>
      <p class="stack">{{ featuredProject.stack }}</p>
      <div class="actions">
        <MdButton :href="featuredProject.demo" trailing-icon="arrow_outward">try it</MdButton>
        <MdButton variant="outlined" :href="featuredProject.source">view source</MdButton>
      </div>
    </div>
  </article>
</template>

<style scoped>
.featured {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: var(--space-5);
  align-items: center;
  padding: var(--space-3);
  border-radius: var(--shape-xl);
  background: var(--md-surface-container-low);
  box-shadow: var(--elevation-1);
}

.shot {
  display: block;
  overflow: hidden;
  border-radius: var(--shape-l);
}

.shot img {
  display: block;
  width: 100%;
  height: auto;
  transition: scale var(--dur-long) var(--ease-emphasized-decel);
}

.shot:hover img {
  scale: 1.03;
}

.text {
  display: grid;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-4) var(--space-4) 0;
}

h3 {
  font: var(--type-headline-m);
}

p {
  color: var(--md-on-surface-variant);
}

.stack {
  font: var(--type-label-l);
  color: var(--md-tertiary);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-2);
}

@media (max-width: 860px) {
  .featured {
    grid-template-columns: 1fr;
  }

  .text {
    padding: var(--space-2) var(--space-3) var(--space-3);
  }
}
</style>
