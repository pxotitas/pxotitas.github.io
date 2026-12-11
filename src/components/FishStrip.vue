<script setup lang="ts">
import { fishes, swimLanes } from "../data/fish";

const lanes = swimLanes(fishes.slice(0, 5), 7).map((lane, index) => ({
  ...lane,
  top: 6 + ((index * 17) % 44),
}));
</script>

<template>
  <a class="strip" href="/aquarium/" aria-label="Visit the aquarium">
    <img
      v-for="lane in lanes"
      :key="lane.fish.id"
      class="swimmer pixel"
      :src="lane.fish.src"
      alt=""
      :style="{ top: `${lane.top}px`, width: `${lane.fish.width * 2.5}px`, animationDuration: `${lane.duration + 10}s`, animationDelay: `${lane.delay}s` }"
    />
    <img class="weed pixel" src="/assets/deco/seaweed.svg" alt="" style="left: 8%" />
    <img class="weed pixel" src="/assets/deco/seaweed.svg" alt="" style="left: 63%" />
    <img class="weed pixel" src="/assets/deco/seaweed.svg" alt="" style="left: 88%" />
  </a>
</template>

<style scoped>
.strip {
  position: relative;
  display: block;
  height: 80px;
  overflow: hidden;
  border: 2px solid var(--ink);
  background:
    linear-gradient(transparent 82%, var(--sand) 82%),
    linear-gradient(var(--water-top), var(--water-bottom));
}

.strip:hover {
  background:
    linear-gradient(transparent 82%, var(--sand) 82%),
    linear-gradient(var(--water-top), var(--water-bottom));
}

.swimmer {
  position: absolute;
  z-index: 1;
  animation: swim-across linear infinite;
}

.weed {
  position: absolute;
  bottom: 4px;
  height: 56px;
}
</style>
