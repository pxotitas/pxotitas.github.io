<script setup lang="ts">
import MdIcon from "./MdIcon.vue";
import type { IconName } from "../data/icons";

const props = withDefaults(
  defineProps<{ variant?: "filled" | "tonal" | "outlined" | "text"; href?: string; icon?: IconName; trailingIcon?: IconName }>(),
  { variant: "filled" },
);
const external = props.href?.startsWith("http");
</script>

<template>
  <a
    v-if="href"
    class="button state-layer"
    :class="variant"
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noreferrer' : undefined"
  >
    <MdIcon v-if="icon" :name="icon" :size="18" />
    <slot />
    <MdIcon v-if="trailingIcon" :name="trailingIcon" :size="18" />
  </a>
  <button v-else type="button" class="button state-layer" :class="variant">
    <MdIcon v-if="icon" :name="icon" :size="18" />
    <slot />
    <MdIcon v-if="trailingIcon" :name="trailingIcon" :size="18" />
  </button>
</template>

<style scoped>
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  height: 40px;
  padding: 0 var(--space-5);
  border: 0;
  border-radius: var(--shape-full);
  font: var(--type-label-l);
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    border-radius var(--dur-medium) var(--ease-spring),
    box-shadow var(--dur-short) var(--ease-standard);
}

.button:active {
  border-radius: var(--shape-s);
}

.button:has(.icon:first-child) {
  padding-left: var(--space-4);
}

.filled {
  color: var(--md-on-primary);
  background: var(--md-primary);
}

.filled:hover {
  box-shadow: var(--elevation-1);
}

.tonal {
  color: var(--md-on-secondary-container);
  background: var(--md-secondary-container);
}

.outlined {
  color: var(--md-primary);
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--md-outline-variant);
}

.text {
  padding: 0 var(--space-3);
  color: var(--md-primary);
  background: transparent;
}
</style>
