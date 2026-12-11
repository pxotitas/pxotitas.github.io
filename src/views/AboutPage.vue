<script setup lang="ts">
import { ref } from "vue";
import SiteLayout from "../components/SiteLayout.vue";
import RetroWindow from "../components/RetroWindow.vue";
import ToolGrid from "../components/ToolGrid.vue";
import { interests, profileRows } from "../data/profile";

const picked = ref(0);
</script>

<template>
  <SiteLayout current="about">
    <RetroWindow title="about_me.txt" icon="/assets/deco/heart.svg">
      <div class="intro">
        <img class="avatar" src="/assets/avatar.jpg" alt="Chloe's avatar" width="120" height="120" />
        <div>
          <h2>curious by default.</h2>
          <p>
            i'm Chloe. i build mods and useful little tools with Java, Kotlin, Go and Rust, and i'm part of
            <a href="https://edonme.dev" target="_blank" rel="noreferrer">EdonMe Studios</a>.
          </p>
          <p>i like simple solutions, elegant code, and visual details that feel a little alive.</p>
        </div>
      </div>
      <hr class="hr-fish" />
      <table class="profile">
        <caption>~ my profile ~</caption>
        <tbody>
          <tr v-for="[key, value] in profileRows" :key="key">
            <th scope="row">{{ key }}</th>
            <td>{{ value }}</td>
          </tr>
        </tbody>
      </table>
    </RetroWindow>

    <div class="row">
      <RetroWindow title="things i like" icon="/assets/deco/star.svg" tone="olive">
        <div class="likes" role="group" aria-label="Things Chloe likes">
          <button
            v-for="(item, index) in interests"
            :key="item.label"
            type="button"
            class="retro-button"
            :aria-pressed="picked === index"
            @click="picked = index"
          >
            {{ item.label }}
          </button>
        </div>
        <p class="caption" aria-live="polite">
          <img class="pixel" src="/assets/deco/sparkle.svg" alt="" width="14" />
          {{ interests[picked].caption }}
        </p>
      </RetroWindow>
      <figure class="coral">
        <img src="/assets/coral/coral-pat.gif" alt="Coral Glasses getting a head pat" width="120" height="120" />
        <figcaption>*pat pat*</figcaption>
      </figure>
    </div>

    <RetroWindow title="my toolbox" icon="/assets/deco/shell.svg">
      <p>languages, tools &amp; a few creative companions:</p>
      <ToolGrid />
    </RetroWindow>
  </SiteLayout>
</template>

<style scoped>
.intro {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 16px;
  align-items: center;
}

.avatar {
  display: block;
  border: 3px double var(--ink);
  padding: 3px;
  background: var(--sun);
}

.profile {
  width: 100%;
  border-collapse: collapse;
  border: 2px solid var(--ink);
}

caption {
  margin-bottom: 4px;
  font: italic bold 15px var(--font-title);
}

th,
td {
  padding: 4px 8px;
  border: 1px solid var(--olive);
  text-align: left;
}

th {
  width: 30%;
  background: var(--lemon);
}

td {
  background: #fff;
}

.row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 16px;
  align-items: start;
}

.likes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.likes [aria-pressed="true"] {
  background: var(--honey);
  box-shadow: var(--bevel-in), 0 0 0 1px var(--ink);
}

.caption {
  margin-top: 12px;
  padding: 8px;
  border: 1px dashed var(--olive-dark);
  background: var(--butter);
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
  image-rendering: pixelated;
}

figcaption {
  font: bold 11px var(--font-mono);
  color: var(--cream);
}

@media (max-width: 560px) {
  .intro,
  .row {
    grid-template-columns: 1fr;
  }

  .coral {
    justify-self: center;
  }
}
</style>
