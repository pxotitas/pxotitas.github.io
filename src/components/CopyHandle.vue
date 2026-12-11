<script setup lang="ts">
import { useCopy } from "../composables/useCopy";
import { discordHandle } from "../data/links";

const { copied, copy } = useCopy();
</script>

<template>
  <div class="copy">
    <button type="button" class="retro-button" @click="copy(discordHandle)">
      <img src="/assets/icons/discord.svg" alt="" width="20" height="20" />
      <span>discord: <strong>{{ discordHandle }}</strong></span>
    </button>
    <span class="status" aria-live="polite">{{ copied ? "copied! ✓" : "← click to copy" }}</span>
  </div>
</template>

<style scoped>
.copy {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.retro-button {
  padding: 6px 14px;
  font-size: 14px;
}

.status {
  font: bold 12px var(--font-mono);
  color: var(--ink-soft);
}
</style>
