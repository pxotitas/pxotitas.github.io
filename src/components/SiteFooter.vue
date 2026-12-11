<script setup lang="ts">
import BadgeWall from "./BadgeWall.vue";
import FishStrip from "./FishStrip.vue";
</script>

<template>
  <footer class="footer">
    <FishStrip />
    <div class="bottom">
      <BadgeWall />
      <p>
        <img class="pixel" src="/assets/deco/heart.svg" alt="" width="12" height="12" />
        made by hand by Chloe · best viewed with any browser at any resolution ·
        <a href="https://github.com/pxotitas/pxotitas.github.io" target="_blank" rel="noreferrer">view source</a>
        <img class="pixel" src="/assets/deco/heart.svg" alt="" width="12" height="12" />
      </p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: 16px;
}

.bottom {
  padding: 12px;
  border: 2px solid var(--ink);
  border-top: 0;
  background: var(--cream);
  text-align: center;
  font-size: 11px;
}

.bottom p {
  margin: 10px 0 0;
}

.bottom img {
  vertical-align: -1px;
}
</style>
