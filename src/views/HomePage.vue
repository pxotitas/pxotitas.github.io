<script setup lang="ts">
import SiteLayout from "../components/SiteLayout.vue";
import RetroWindow from "../components/RetroWindow.vue";
import PageDoors from "../components/PageDoors.vue";
import { siteUpdates } from "../data/updates";
import { fishes } from "../data/fish";
</script>

<template>
  <SiteLayout current="home">
    <RetroWindow title="welcome.txt" icon="/assets/deco/sparkle.svg">
      <div class="welcome">
        <figure class="coral">
          <img src="/assets/coral/coral-glasses.gif" alt="Coral Glasses with a hand on her face" width="180" height="184" />
          <figcaption>Coral approves this site</figcaption>
        </figure>
        <div>
          <h2>hi!! welcome in <img class="pixel" src="/assets/deco/heart.svg" alt="" width="18" height="18" /></h2>
          <p>
            i'm <strong>Chloe</strong>, also known as <strong>pxotitas</strong>. i build Minecraft mods and useful little tools
            with Java, Kotlin, Go and Rust.
          </p>
          <p>
            this is my little corner of the web. no feeds, no algorithms, just a homepage made by hand,
            painted yellow, with a few fish living in it.
          </p>
          <p>grab a tea, look around, and don't forget to visit the <a href="/aquarium/">aquarium</a>!</p>
          <p class="sign">~ Chloe <img class="pixel" src="/assets/fish/goldfish.svg" alt="" width="24" /></p>
        </div>
      </div>
    </RetroWindow>

    <RetroWindow title="where to?" icon="/assets/deco/star.svg" tone="olive">
      <PageDoors />
    </RetroWindow>

    <div class="row">
      <RetroWindow title="site updates" icon="/assets/deco/shell.svg">
        <ul class="updates">
          <li v-for="(update, index) in siteUpdates" :key="index">
            <time :datetime="update.date">{{ update.date }}</time>
            <span v-if="update.isNew" class="new blink">NEW!</span>
            {{ update.text }}
          </li>
        </ul>
      </RetroWindow>
      <RetroWindow title="residents" icon="/assets/fish/clownfish.svg" tone="water">
        <a class="residents" href="/aquarium/" aria-label="Meet the fish in the aquarium">
          <img v-for="fish in fishes" :key="fish.id" class="pixel" :src="fish.src" alt="" :width="fish.width * 3" />
        </a>
        <p class="small">8 fish live here. <a href="/aquarium/">go say hi »</a></p>
      </RetroWindow>
    </div>
  </SiteLayout>
</template>

<style scoped>
.welcome {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 16px;
  align-items: start;
}

.coral {
  margin: 0;
  padding: 4px;
  border: 2px solid var(--ink);
  background: var(--olive);
  text-align: center;
}

.coral img {
  display: block;
  width: 180px;
  height: auto;
}

figcaption {
  margin-top: 4px;
  font: bold 10px var(--font-mono);
  color: var(--cream);
}

h2 img {
  vertical-align: -2px;
}

.sign {
  font: italic 16px var(--font-title);
}

.sign img {
  vertical-align: middle;
}

.row {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 16px;
}

.updates {
  margin: 0;
  padding-left: 18px;
  list-style-image: url("/assets/deco/star.svg");
}

.updates li {
  margin-bottom: 6px;
}

time {
  font: bold 11px var(--font-mono);
  color: var(--olive-dark);
}

.new {
  margin: 0 4px;
  padding: 0 3px;
  font-size: 9px;
  font-weight: bold;
  color: #fff;
  background: var(--hot);
}

.residents {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  padding: 10px;
  border: 2px solid var(--ink);
  background: linear-gradient(var(--water-top), var(--water-bottom));
}

.residents:hover {
  background: linear-gradient(var(--water-top), var(--water-bottom));
}

.residents img:nth-child(odd) {
  animation: bob 2s ease-in-out infinite;
}

.residents img:nth-child(even) {
  animation: bob 2.6s ease-in-out -1s infinite;
}

.small {
  margin-top: 8px;
  font-size: 11px;
}

@media (max-width: 640px) {
  .welcome,
  .row {
    grid-template-columns: 1fr;
  }

  .coral {
    justify-self: center;
  }
}
</style>
