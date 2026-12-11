<script setup lang="ts">
import { ref } from "vue";
import { fishes, swimLanes, type Fish } from "../data/fish";

const lanes = swimLanes(fishes, 3);
const selected = ref<Fish | null>(null);
const bubbles = Array.from({ length: 10 }, (_, index) => ({
  left: 6 + ((index * 37) % 88),
  size: 6 + (index % 3) * 4,
  duration: 5 + (index % 4),
  delay: -index * 0.9,
}));
</script>

<template>
  <div class="tank-wrap">
    <div class="tank">
      <img
        v-for="bubble in bubbles"
        :key="bubble.left"
        class="bubble pixel"
        src="/assets/deco/bubble.svg"
        alt=""
        :style="{ left: `${bubble.left}%`, width: `${bubble.size}px`, animationDuration: `${bubble.duration}s`, animationDelay: `${bubble.delay}s` }"
      />
      <button
        v-for="lane in lanes"
        :key="lane.fish.id"
        type="button"
        class="swimmer"
        :class="{ active: selected?.id === lane.fish.id }"
        :aria-label="`${lane.fish.name} the ${lane.fish.species}`"
        :style="{ top: `${lane.top}%`, animationDuration: `${lane.duration}s`, animationDelay: `${lane.delay}s` }"
        @click="selected = lane.fish"
      >
        <img class="pixel" :src="lane.fish.src" alt="" :width="lane.fish.width * lane.size" />
      </button>
      <img class="decor pixel weed-a" src="/assets/deco/seaweed.svg" alt="" />
      <img class="decor pixel weed-b" src="/assets/deco/seaweed.svg" alt="" />
      <img class="decor pixel weed-c" src="/assets/deco/seaweed.svg" alt="" />
      <img class="decor pixel shell" src="/assets/deco/shell.svg" alt="" />
      <img class="decor pixel star" src="/assets/deco/star.svg" alt="" />
    </div>
    <p class="hint" aria-live="polite">
      <template v-if="selected">
        <img class="pixel" :src="selected.src" alt="" :width="selected.width * 2" />
        <strong>{{ selected.name }}</strong> the {{ selected.species }}: {{ selected.fact }}
      </template>
      <template v-else>click a fish to meet it! (they swim fast, good luck)</template>
    </p>
  </div>
</template>

<style scoped>
.tank-wrap {
  border: 4px solid var(--ink);
  background: var(--ink);
}

.tank {
  position: relative;
  height: 380px;
  overflow: hidden;
  background:
    linear-gradient(transparent 88%, var(--sand) 88%),
    repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.08) 0 2px, transparent 2px 60px),
    linear-gradient(var(--water-top), var(--water-bottom));
}

.tank::before {
  content: "";
  position: absolute;
  inset: 0 0 auto;
  height: 14px;
  background: rgba(255, 255, 255, 0.35);
}

.swimmer {
  position: absolute;
  z-index: 2;
  padding: 0;
  border: 0;
  background: none;
  animation: swim-across linear infinite;
}

.swimmer img {
  display: block;
  animation: bob 2.4s ease-in-out infinite;
}

.swimmer:hover img,
.swimmer.active img {
  filter: drop-shadow(0 0 4px #fff) drop-shadow(0 0 2px var(--sun));
}

.bubble {
  position: absolute;
  bottom: 10%;
  z-index: 1;
  animation: rise linear infinite;
}

.decor {
  position: absolute;
  z-index: 3;
  pointer-events: none;
}

.weed-a {
  left: 6%;
  bottom: 6%;
  height: 150px;
}

.weed-b {
  left: 42%;
  bottom: 6%;
  height: 100px;
}

.weed-c {
  right: 8%;
  bottom: 6%;
  height: 180px;
}

.shell {
  left: 24%;
  bottom: 3%;
  width: 50px;
}

.star {
  right: 26%;
  bottom: 3%;
  width: 36px;
}

.hint {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  margin: 0;
  padding: 8px 12px;
  color: var(--sun);
  font: bold 12px var(--font-mono);
}

@keyframes rise {
  from {
    transform: translateY(0);
    opacity: 0.9;
  }
  to {
    transform: translateY(-340px);
    opacity: 0;
  }
}
</style>
