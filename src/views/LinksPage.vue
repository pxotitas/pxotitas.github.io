<script setup lang="ts">
import AppShell from "../components/AppShell.vue";
import MorphShape from "../components/MorphShape.vue";
import CopyHandle from "../components/CopyHandle.vue";
import MdIcon from "../components/MdIcon.vue";
import DiscordPresence from "../components/DiscordPresence.vue";
import { socialLinks } from "../data/links";
</script>

<template>
  <AppShell current="links">
    <section class="hello">
      <div class="copy">
        <h1 class="enter">let's make something nice.</h1>
        <p class="lead enter" style="--i: 1">for a project, a collab, or just a hello. Discord is the fastest way to reach me.</p>
        <div class="enter" style="--i: 2"><CopyHandle /></div>
        <DiscordPresence class="enter presence-card" style="--i: 3" />
      </div>
      <MorphShape class="enter" style="--i: 1" src="/assets/contact-pat.gif" alt="a hand patting someone on the head" :size="220" :ring="6" />
    </section>

    <section class="section">
      <h2>find me elsewhere</h2>
      <ul class="list">
        <li v-for="(link, index) in socialLinks" :key="link.name" class="enter" :style="{ '--i': index + 2 }">
          <a class="row state-layer" :href="link.href" target="_blank" rel="noreferrer">
            <span class="logo"><img :src="link.icon" alt="" width="24" height="24" /></span>
            <span class="main">
              <span class="title">{{ link.name }}</span>
              <span class="sub">{{ link.note }}</span>
            </span>
            <MdIcon name="arrow_outward" />
          </a>
        </li>
      </ul>
    </section>
  </AppShell>
</template>

<style scoped>
.hello {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-7);
}

.copy {
  display: grid;
  justify-items: start;
  gap: var(--space-4);
  max-width: 580px;
}

h1 {
  font: var(--type-display-l);
  letter-spacing: -0.01em;
}

.presence-card {
  width: min(420px, 100%);
  margin-top: var(--space-2);
}

.lead {
  font: var(--type-title-l);
  color: var(--md-on-surface-variant);
}

.section {
  display: grid;
  gap: var(--space-5);
}

h2 {
  font: var(--type-headline-m);
}

.list {
  display: grid;
  gap: 2px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  list-style: none;
  border-radius: var(--shape-xl);
}

.row {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-3) var(--space-5);
  color: var(--md-on-surface);
  text-decoration: none;
  background: var(--md-surface-container);
}

.logo {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: var(--shape-full);
  background: #fffdf7;
}

.logo img {
  object-fit: contain;
}

.main {
  flex: 1;
  display: grid;
}

.title {
  font: var(--type-title-m);
}

.sub {
  font: var(--type-body-m);
  color: var(--md-on-surface-variant);
}

.row > :last-child {
  color: var(--md-on-surface-variant);
  transition: translate var(--dur-medium) var(--ease-spring);
}

.row:hover > :last-child {
  translate: 2px -2px;
}

@media (max-width: 720px) {
  .hello {
    flex-direction: column-reverse;
    align-items: flex-start;
  }
}
</style>
