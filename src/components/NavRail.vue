<script setup lang="ts">
import MdIcon from "./MdIcon.vue";
import { navItems, type PageId } from "../data/nav";

defineProps<{ current: PageId }>();
</script>

<template>
  <nav class="rail" aria-label="Site pages">
    <a class="avatar" href="/" aria-label="pxotitas, home">
      <img src="/assets/avatar.jpg" alt="" width="40" height="40" />
    </a>
    <ul>
      <li v-for="item in navItems" :key="item.id">
        <a class="item" :href="item.href" :aria-current="item.id === current ? 'page' : undefined">
          <span class="indicator state-layer">
            <MdIcon :name="item.id === current ? item.activeIcon : item.icon" />
          </span>
          <span class="label">{{ item.label }}</span>
        </a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.rail {
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-6);
  width: 96px;
  padding: var(--space-5) 0;
  view-transition-name: rail;
}

.avatar img {
  display: block;
  border-radius: var(--shape-m);
  transition: border-radius var(--dur-medium) var(--ease-spring);
}

.avatar:hover img {
  border-radius: var(--shape-full);
}

ul {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}

.item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
  color: var(--md-on-surface-variant);
  text-decoration: none;
}

.indicator {
  display: grid;
  place-items: center;
  width: 56px;
  height: 32px;
  border-radius: var(--shape-full);
  transition:
    background-color var(--dur-medium) var(--ease-standard),
    width var(--dur-medium) var(--ease-spring);
}

.label {
  font: var(--type-label-m);
}

.item[aria-current="page"] {
  color: var(--md-on-surface);
}

.item[aria-current="page"] .indicator {
  color: var(--md-on-secondary-container);
  background: var(--md-secondary-container);
  animation: grow var(--dur-long) var(--ease-spring);
}

.item[aria-current="page"] .label {
  font-weight: 700;
}

@keyframes grow {
  from {
    width: 24px;
  }
}

@media (max-width: 720px) {
  .rail {
    inset: auto 0 0;
    flex-direction: row;
    justify-content: center;
    width: auto;
    height: 80px;
    padding: var(--space-3) var(--space-2) var(--space-4);
    background: color-mix(in srgb, var(--md-surface-container) 82%, transparent);
    backdrop-filter: blur(20px) saturate(1.4);
    -webkit-backdrop-filter: blur(20px) saturate(1.4);
  }

  .avatar {
    display: none;
  }

  ul {
    flex: 1;
    flex-direction: row;
    justify-content: space-around;
    max-width: 480px;
  }

  .item {
    min-width: 64px;
  }
}
</style>
