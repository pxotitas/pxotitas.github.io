<script setup lang="ts">
import SiteHeader from "./SiteHeader.vue";
import SideBar from "./SideBar.vue";
import SiteFooter from "./SiteFooter.vue";
import type { PageId } from "../data/nav";

defineProps<{ current: PageId }>();
</script>

<template>
  <div class="page">
    <a class="skip" href="#main">skip to content</a>
    <SiteHeader />
    <div class="columns">
      <SideBar :current="current" />
      <main id="main">
        <slot />
      </main>
    </div>
    <SiteFooter />
  </div>
</template>

<style scoped>
.page {
  width: min(960px, 100% - 24px);
  margin: 16px auto 24px;
}

.columns {
  display: grid;
  grid-template-columns: 210px 1fr;
  gap: 16px;
  align-items: start;
}

main {
  min-width: 0;
}

.skip {
  position: absolute;
  left: -9999px;
}

.skip:focus {
  left: 12px;
  top: 12px;
  z-index: 10;
  padding: 6px 10px;
  background: var(--cream);
}

@media (max-width: 760px) {
  .columns {
    grid-template-columns: 1fr;
  }
}
</style>
