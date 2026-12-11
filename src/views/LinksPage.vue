<script setup lang="ts">
import SiteLayout from "../components/SiteLayout.vue";
import RetroWindow from "../components/RetroWindow.vue";
import CopyHandle from "../components/CopyHandle.vue";
import BadgeWall from "../components/BadgeWall.vue";
import { socialLinks } from "../data/links";
import { siteBadge } from "../data/badges";

const linkCode = `<a href="${siteBadge.href}"><img src="https://pxotitas.github.io${siteBadge.src}" alt="${siteBadge.alt}" width="88" height="31"></a>`;
</script>

<template>
  <SiteLayout current="links">
    <RetroWindow title="say_hello.txt" icon="/assets/deco/heart.svg">
      <div class="hello">
        <img class="coral" src="/assets/coral/coral-pat.gif" alt="Coral Glasses getting a head pat" width="96" height="96" />
        <div>
          <h2>let's make something nice.</h2>
          <p>for a project, a collab, or just a hello. the fastest way to reach me is Discord:</p>
          <CopyHandle />
        </div>
      </div>
    </RetroWindow>

    <RetroWindow title="find me elsewhere" icon="/assets/deco/star.svg" tone="olive">
      <ul class="socials">
        <li v-for="link in socialLinks" :key="link.name">
          <a :href="link.href" target="_blank" rel="noreferrer">
            <img :src="link.icon" alt="" width="28" height="28" />
            <span><strong>{{ link.name }}</strong><br /><small>{{ link.note }}</small></span>
          </a>
        </li>
      </ul>
    </RetroWindow>

    <RetroWindow title="link to me!" icon="/assets/deco/sparkle.svg">
      <p>want to link my site on yours? grab my button:</p>
      <p class="mine"><img :src="siteBadge.src" :alt="siteBadge.alt" width="88" height="31" /></p>
      <label for="link-code">copy this code:</label>
      <textarea id="link-code" readonly rows="3" :value="linkCode" @focus="($event.target as HTMLTextAreaElement).select()"></textarea>
    </RetroWindow>

    <RetroWindow title="button collection" icon="/assets/deco/shell.svg" tone="water">
      <BadgeWall />
    </RetroWindow>
  </SiteLayout>
</template>

<style scoped>
.hello {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 16px;
  align-items: center;
}

.coral {
  display: block;
  border: 2px solid var(--ink);
  background: var(--olive);
}

.socials {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.socials a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  color: var(--ink);
  text-decoration: none;
  background: var(--butter);
  box-shadow: var(--bevel-out), 0 0 0 1px var(--ink);
}

.socials a:visited {
  color: var(--ink);
}

.socials a:hover {
  background: var(--sun);
}

.socials img {
  object-fit: contain;
}

.mine {
  text-align: center;
}

label {
  font-weight: bold;
}

textarea {
  display: block;
  width: 100%;
  margin-top: 4px;
  padding: 6px;
  font: 11px var(--font-mono);
  color: var(--ink);
  background: #fff;
  border: 2px inset var(--olive);
  resize: vertical;
}

@media (max-width: 560px) {
  .hello {
    grid-template-columns: 1fr;
    justify-items: center;
  }
}
</style>
