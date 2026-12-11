<script setup lang="ts">
import { computed, ref } from "vue";
import { useDockMagnify } from "../composables/useDockMagnify";
import { tools } from "../data/tools";

const dock = ref<HTMLElement | null>(null);
const { active } = useDockMagnify(dock);
const caption = computed(() => (active.value >= 0 ? `${tools[active.value].name} / ${tools[active.value].note}` : "a few things i like working with."));
</script>

<template>
  <div class="orbit">
    <div class="wrap">
      <div ref="dock" class="dock" aria-label="Languages and tools">
        <template v-for="(tool, index) in tools" :key="tool.name">
          <a
            class="item"
            :class="{ active: active === index }"
            :href="tool.href"
            target="_blank"
            rel="noreferrer"
            :data-dock-index="index"
            :aria-label="tool.name"
          >
            <span class="icon"><img :src="tool.icon" alt="" width="30" height="30" /></span>
            <span class="tooltip">{{ tool.name }}</span>
          </a>
          <span v-if="index === 4" class="divider" aria-hidden="true" />
        </template>
      </div>
    </div>
    <p class="caption" aria-live="polite">{{ caption }}</p>
  </div>
</template>

<style scoped>
.orbit {
  padding: var(--space-5) var(--space-4) var(--space-4);
  border-radius: var(--shape-xl);
  background: var(--md-surface-container-low);
}

.wrap {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  min-height: 132px;
  padding: var(--space-7) var(--space-4) var(--space-2);
}

.dock {
  display: flex;
  align-items: flex-end;
  gap: var(--space-3);
  padding: var(--space-3) 14px;
  border-radius: 24px;
  background: color-mix(in srgb, var(--md-surface-container-lowest) 88%, transparent);
  box-shadow: var(--elevation-2), inset 0 0 0 1px var(--md-outline-variant);
}

.item {
  position: relative;
  display: block;
  width: 48px;
  height: 48px;
  border-radius: var(--shape-m);
  transform-origin: bottom center;
  will-change: transform;
}

.icon {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  border-radius: var(--shape-m);
  background: var(--md-surface-container);
  transition: background-color var(--dur-short) var(--ease-standard);
}

.icon img {
  object-fit: contain;
  filter: grayscale(1) contrast(0.8);
  opacity: 0.8;
  transition: filter var(--dur-short) var(--ease-standard), opacity var(--dur-short) var(--ease-standard);
}

.item.active .icon,
.item:focus-visible .icon {
  background: var(--md-primary-container);
}

.item.active img,
.item:focus-visible img {
  filter: none;
  opacity: 1;
}

.divider {
  width: 1px;
  height: 28px;
  margin: 10px 2px;
  background: var(--md-outline-variant);
}

.tooltip {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  padding: 4px var(--space-2);
  border-radius: var(--shape-xs);
  font: var(--type-body-s);
  color: var(--md-inverse-on-surface);
  background: var(--md-inverse-surface);
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  translate: -50% 4px;
  transition: opacity var(--dur-short) var(--ease-standard), translate var(--dur-short) var(--ease-standard);
}

.item.active .tooltip,
.item:focus-visible .tooltip {
  opacity: 1;
  translate: -50% 0;
}

.caption {
  min-height: 1.5em;
  margin-top: var(--space-3);
  text-align: center;
  font: var(--type-body-l);
  color: var(--md-on-surface-variant);
}

@media (max-width: 860px) {
  .wrap {
    overflow-x: auto;
    justify-content: flex-start;
  }

  .dock {
    flex: none;
    gap: var(--space-2);
  }
}

@media (max-width: 600px) {
  .wrap {
    min-height: 0;
    padding: 0;
    overflow: visible;
  }

  .dock {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    width: 100%;
  }

  .item {
    justify-self: center;
  }

  .divider,
  .tooltip {
    display: none;
  }
}
</style>
