<script setup lang="ts">
import { computed } from "vue";
import { icons, type IconName } from "../data/icons";

const props = withDefaults(defineProps<{ name: IconName; size?: number }>(), { size: 24 });
const markup = computed(() => icons[props.name].replace(/width="48" height="48"/, `width="${props.size}" height="${props.size}" fill="currentColor"`));
</script>

<template>
  <span class="icon" aria-hidden="true" v-html="markup" />
</template>

<style scoped>
.icon {
  display: inline-flex;
  flex: none;
  line-height: 0;
}
</style>
