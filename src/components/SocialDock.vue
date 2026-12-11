<script setup lang="ts">
import { ref } from "vue";
import { useDockMagnify } from "../composables/useDockMagnify";
import { socialLinks } from "../data/links";

const dock = ref<HTMLElement | null>(null);
const { active } = useDockMagnify(dock, { maxScale: 0.45, reach: 140, spread: 40, lift: 28 });
</script>

<template>
  <ul ref="dock" class="socials" aria-label="Elsewhere">
    <li v-for="(link, index) in socialLinks" :key="link.name" :data-dock-index="index" class="slot">
      <a class="social" :class="{ active: active === index }" :href="link.href" target="_blank" rel="noreferrer" :aria-label="link.name">
        <img :src="link.icon" alt="" width="22" height="22" />
        <span class="tooltip">{{ link.name }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.socials {
  position: relative;
  display: flex;
  align-items: flex-end;
  gap: var(--space-2);
  min-height: 56px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.slot {
  transform-origin: bottom center;
  will-change: transform;
}

.social {
  position: relative;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 20px;
  background: #fffdf7;
  box-shadow: inset 0 0 0 1px var(--md-outline-variant);
}

.social img {
  max-width: 30px;
  max-height: 26px;
  object-fit: contain;
}

.social.active {
  box-shadow: inset 0 0 0 1px var(--md-primary), var(--elevation-1);
}

.tooltip {
  position: absolute;
  top: calc(100% + 8px);
  left: 50%;
  padding: 4px var(--space-2);
  border-radius: var(--shape-xs);
  font: var(--type-body-s);
  color: var(--md-inverse-on-surface);
  background: var(--md-inverse-surface);
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  translate: -50% -4px;
  transition: opacity var(--dur-short) var(--ease-standard), translate var(--dur-short) var(--ease-standard);
}

.social.active .tooltip,
.social:focus-visible .tooltip {
  opacity: 1;
  translate: -50% 0;
}
</style>
