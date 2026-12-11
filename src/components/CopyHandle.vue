<script setup lang="ts">
import MdButton from "./MdButton.vue";
import { useCopy } from "../composables/useCopy";
import { discordHandle } from "../data/links";

const { copied, copy } = useCopy();
</script>

<template>
  <MdButton variant="tonal" :icon="copied ? 'check' : 'content_copy'" @click="copy(discordHandle)">
    discord: {{ discordHandle }}
  </MdButton>
  <Teleport to="body">
    <Transition name="snackbar">
      <div v-if="copied" class="snackbar" role="status">copied {{ discordHandle }} to your clipboard</div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.snackbar {
  position: fixed;
  left: 50%;
  bottom: var(--space-5);
  z-index: 30;
  translate: -50% 0;
  padding: 14px var(--space-4);
  border-radius: var(--shape-xs);
  font: var(--type-body-m);
  color: var(--md-inverse-on-surface);
  background: var(--md-inverse-surface);
  box-shadow: var(--elevation-3);
}

.snackbar-enter-active {
  transition:
    opacity var(--dur-medium) var(--ease-emphasized-decel),
    transform var(--dur-medium) var(--ease-emphasized-decel);
}

.snackbar-leave-active {
  transition:
    opacity var(--dur-short) var(--ease-emphasized-accel),
    transform var(--dur-short) var(--ease-emphasized-accel);
}

.snackbar-enter-from,
.snackbar-leave-to {
  opacity: 0;
  transform: translateY(16px);
}

@media (max-width: 720px) {
  .snackbar {
    bottom: 96px;
  }
}
</style>
