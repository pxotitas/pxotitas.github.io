<script setup lang="ts">
import NavRail from "./NavRail.vue";
import SiteFooter from "./SiteFooter.vue";
import type { PageId } from "../data/nav";

defineProps<{ current: PageId }>();
</script>

<template>
  <a class="skip" href="#main">skip to content</a>
  <NavRail :current="current" />
  <div class="shell">
    <div class="inner">
      <main id="main">
        <slot />
      </main>
      <SiteFooter />
    </div>
  </div>
</template>

<style scoped>
.shell {
  padding: var(--space-7) var(--space-5) 0 calc(96px + var(--space-5));
}

.inner {
  max-width: var(--content-width);
  margin: 0 auto;
}

main {
  display: grid;
  gap: var(--space-8);
}

.skip {
  position: absolute;
  left: -9999px;
}

.skip:focus {
  left: var(--space-4);
  top: var(--space-4);
  z-index: 20;
  padding: var(--space-2) var(--space-4);
  border-radius: var(--shape-full);
  color: var(--md-on-primary);
  background: var(--md-primary);
}

@media (max-width: 720px) {
  .shell {
    padding: var(--space-6) var(--space-4) 104px;
  }
}
</style>
