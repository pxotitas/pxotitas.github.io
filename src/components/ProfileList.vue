<script setup lang="ts">
import { profileRows } from "../data/profile";
</script>

<template>
  <dl class="profile">
    <div v-for="[key, value] in profileRows" :key="key" class="row">
      <dt>{{ key }}</dt>
      <dd>{{ value }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.profile {
  display: grid;
  gap: 2px;
  margin: 0;
  overflow: hidden;
  border-radius: var(--shape-xl);
}

.row {
  display: grid;
  gap: 2px;
  padding: var(--space-3) var(--space-5);
  background: var(--md-surface-container);
}

dt {
  font: var(--type-label-m);
  color: var(--md-on-surface-variant);
}

dd {
  margin: 0;
  font: var(--type-body-l);
}
</style>
