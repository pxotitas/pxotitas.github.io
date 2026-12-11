<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { clipPath, randomShape, type ShapeName } from "../data/shapes";

const props = withDefaults(
  defineProps<{ src: string; alt: string; size?: number; ring?: number; mode?: "click" | "load"; storageKey?: string }>(),
  { size: 240, ring: 6, mode: "click" },
);

const shape = ref<ShapeName>("circle");
const rotation = ref(0);
const clip = computed(() => clipPath(shape.value, rotation.value));

function next() {
  shape.value = randomShape(shape.value);
  rotation.value = Math.round(Math.random() * 360);
}

onMounted(() => {
  let previous: ShapeName | undefined;
  try {
    if (props.storageKey) previous = (sessionStorage.getItem(props.storageKey) as ShapeName | null) ?? undefined;
  } catch {
    previous = undefined;
  }
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      shape.value = randomShape(previous);
      rotation.value = Math.round(Math.random() * 360);
      try {
        if (props.storageKey) sessionStorage.setItem(props.storageKey, shape.value);
      } catch {
        /* storage can be unavailable */
      }
    }),
  );
});
</script>

<template>
  <component
    :is="mode === 'click' ? 'button' : 'div'"
    :type="mode === 'click' ? 'button' : undefined"
    class="morph"
    :class="mode"
    :style="{ '--size': `${size}px`, '--ring': `${ring}px`, '--clip': clip }"
    :aria-label="mode === 'click' ? `${alt}. click to change the frame shape` : undefined"
    @click="mode === 'click' && next()"
  >
    <span class="ring" aria-hidden="true" />
    <img :src="src" :alt="mode === 'click' ? '' : alt" :width="size" :height="size" />
  </component>
</template>

<style scoped>
.morph {
  position: relative;
  flex: none;
  display: grid;
  width: var(--size);
  height: var(--size);
  padding: 0;
  border: 0;
  background: none;
}

.click {
  cursor: pointer;
}

.ring,
img {
  grid-area: 1 / 1;
  clip-path: var(--clip);
}

.ring {
  background: var(--md-tertiary-container);
}

img {
  display: block;
  width: calc(100% - 2 * var(--ring));
  height: calc(100% - 2 * var(--ring));
  margin: var(--ring);
  object-fit: cover;
  background: #9a9466;
}

.click:active .ring,
.click:active img {
  scale: 0.96;
}

.ring,
img {
  transition:
    clip-path var(--dur-long) var(--ease-spring),
    scale var(--dur-short) var(--ease-standard);
}

.click:focus-visible {
  outline: none;
}

.click:focus-visible .ring {
  background: var(--md-primary);
}
</style>
