<script setup lang="ts">
import FooterMark from "./FooterMark.vue";
</script>

<template>
  <footer class="footer">
    <div class="who">
      <FooterMark />
      <span>made by chloe of course :p</span>
    </div>
    <a href="https://github.com/pxotitas/pxotitas.github.io" target="_blank" rel="noreferrer">view source</a>
  </footer>
</template>

<style scoped>
.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-8);
  padding: var(--space-4) 0 var(--space-5);
  border-top: 1px solid var(--md-outline-variant);
  font: var(--type-body-m);
  color: var(--md-on-surface-variant);
}

.who {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

a {
  color: inherit;
}
</style>
