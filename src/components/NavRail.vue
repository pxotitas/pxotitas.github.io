<script setup lang="ts">
import MdIcon from "./MdIcon.vue";
import MorphShape from "./MorphShape.vue";
import ThemeToggle from "./ThemeToggle.vue";
import { navItems, type PageId } from "../data/nav";
import { avatarUrl } from "../data/profile";

defineProps<{ current: PageId }>();
</script>

<template>
  <nav class="rail" aria-label="Site pages">
    <a class="avatar" href="/" aria-label="pxotitas, home">
      <MorphShape :src="avatarUrl" alt="" :size="52" :ring="3" mode="load" storage-key="pxotitas:rail-shape" />
    </a>
    <ul>
      <li v-for="item in navItems" :key="item.id">
        <a class="item" :href="item.href" :aria-current="item.id === current ? 'page' : undefined">
          <span class="indicator state-layer">
            <MdIcon class="glyph" :name="item.id === current ? item.activeIcon : item.icon" />
          </span>
          <span class="label">{{ item.label }}</span>
        </a>
      </li>
    </ul>
    <div class="bottom">
      <ThemeToggle />
    </div>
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
}

.bottom {
  margin-top: auto;
}

.avatar {
  display: block;
  transition: scale var(--dur-medium) var(--ease-spring);
}

.avatar:hover {
  scale: 1.06;
}

.avatar :deep(.ring) {
  background: var(--md-primary-container);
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
  border-radius: 16px;
  transition: background-color var(--dur-medium) var(--ease-standard);
}

.glyph {
  transition: translate var(--dur-medium) var(--ease-spring), scale var(--dur-medium) var(--ease-spring);
}

.item:hover .glyph {
  translate: 0 -2px;
}

.item:active .glyph {
  scale: 0.85;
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
  animation: indicator-in var(--dur-long) var(--ease-spring) both;
}

.item[aria-current="page"] .glyph {
  animation: glyph-pop var(--dur-long) var(--ease-spring) both;
}

.item[aria-current="page"] .label {
  font-weight: 700;
}

@keyframes indicator-in {
  from {
    clip-path: inset(0 16px round 16px);
  }
  to {
    clip-path: inset(0 0 round 16px);
  }
}

@keyframes glyph-pop {
  from {
    scale: 0.6;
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

  .bottom {
    margin: 0 0 0 var(--space-2);
    padding-left: var(--space-3);
    border-left: 1px solid var(--md-outline-variant);
  }
}
</style>
