<script setup lang="ts">
import SiteLayout from "../components/SiteLayout.vue";
import RetroWindow from "../components/RetroWindow.vue";
import FishTank from "../components/FishTank.vue";
import { fishes } from "../data/fish";
</script>

<template>
  <SiteLayout current="aquarium">
    <h2 class="page-title">
      <img class="pixel" src="/assets/deco/bubble.svg" alt="" width="18" />
      ~ the aquarium ~
      <img class="pixel" src="/assets/deco/bubble.svg" alt="" width="18" />
    </h2>
    <p class="center">please don't tap the glass. Bolinha gets round when surprised.</p>

    <FishTank />

    <div class="row">
      <RetroWindow title="residents.db" icon="/assets/fish/goldfish.svg" tone="water">
        <table class="roster">
          <thead>
            <tr><th scope="col">fish</th><th scope="col">name</th><th scope="col">notes</th></tr>
          </thead>
          <tbody>
            <tr v-for="fish in fishes" :key="fish.id">
              <td><img class="pixel" :src="fish.src" alt="" :width="fish.width * 3" /></td>
              <td><strong>{{ fish.name }}</strong><br /><small>{{ fish.species }}</small></td>
              <td>{{ fish.fact }}</td>
            </tr>
          </tbody>
        </table>
      </RetroWindow>
      <figure class="coral">
        <img src="/assets/coral/coral-glasses.gif" alt="Coral Glasses looking at the fish" width="160" height="164" />
        <figcaption>Coral is the aquarium keeper</figcaption>
      </figure>
    </div>
  </SiteLayout>
</template>

<style scoped>
.page-title {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  font-size: 28px;
  color: var(--ink);
  text-shadow: 2px 2px 0 var(--water-top);
}

.center {
  text-align: center;
  font-family: var(--font-mono);
}

.row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 16px;
  align-items: start;
  margin-top: 16px;
}

.roster {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

th {
  padding: 4px 6px;
  text-align: left;
  color: #fff;
  background: var(--water-bottom);
}

td {
  padding: 6px;
  border-top: 1px solid #cfe9fb;
  vertical-align: middle;
}

tbody tr:nth-child(even) {
  background: #eef8ff;
}

.coral {
  margin: 0;
  padding: 4px;
  border: 2px solid var(--ink);
  background: var(--olive);
  text-align: center;
  box-shadow: 4px 4px 0 rgba(43, 33, 8, 0.35);
}

.coral img {
  display: block;
  width: 160px;
  height: auto;
}

figcaption {
  max-width: 160px;
  font: bold 10px var(--font-mono);
  color: var(--cream);
}

@media (max-width: 640px) {
  .row {
    grid-template-columns: 1fr;
  }

  .coral {
    justify-self: center;
  }
}
</style>
