<template>
  <footer class="footer">
    <span>made by Chloe</span>
    <a href="https://github.com/pxotitas/pxotitas.github.io" target="_blank" rel="noreferrer">view source</a>
  </footer>
</template>

<style scoped>
.footer {
  display: flex;
  justify-content: space-between;
  gap: var(--space-4);
  margin-top: var(--space-8);
  padding: var(--space-5) 0;
  border-top: 1px solid var(--md-outline-variant);
  font: var(--type-body-m);
  color: var(--md-on-surface-variant);
}

a {
  color: inherit;
}
</style>
