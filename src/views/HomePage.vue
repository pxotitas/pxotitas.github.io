<script setup lang="ts">
import AppShell from "../components/AppShell.vue";
import MdButton from "../components/MdButton.vue";
import CoralFrame from "../components/CoralFrame.vue";
import FeaturedProject from "../components/FeaturedProject.vue";
import { socialLinks } from "../data/links";
</script>

<template>
  <AppShell current="home">
    <section class="hero">
      <div class="copy">
        <h1 class="enter">hi, i'm <span class="name">chloe.</span></h1>
        <p class="lead enter" style="--i: 1">
          i build Minecraft mods and useful little tools with Java, Kotlin, Go and Rust. simple solutions, elegant code,
          and details that feel a little alive.
        </p>
        <div class="actions enter" style="--i: 2">
          <MdButton href="/projects/" trailing-icon="arrow_outward">see my projects</MdButton>
          <MdButton variant="tonal" href="/links/">say hello</MdButton>
        </div>
        <ul class="socials enter" style="--i: 3" aria-label="Elsewhere">
          <li v-for="link in socialLinks" :key="link.name">
            <a class="social state-layer" :href="link.href" target="_blank" rel="noreferrer" :title="link.name">
              <img :src="link.icon" :alt="link.name" width="20" height="20" />
            </a>
          </li>
        </ul>
      </div>
      <CoralFrame class="enter" style="--i: 1" src="/assets/coral/coral-glasses.gif" alt="Coral Glasses with a hand over her face" :size="300" />
    </section>

    <section class="section">
      <h2>something i made</h2>
      <FeaturedProject />
    </section>
  </AppShell>
</template>

<style scoped>
.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-7);
  padding: var(--space-6) 0;
}

.copy {
  display: grid;
  gap: var(--space-5);
  max-width: 600px;
}

h1 {
  font: var(--type-display-l);
  font-size: clamp(48px, 8vw, 88px);
  font-variation-settings: "wdth" 110;
  letter-spacing: -0.02em;
}

.name {
  color: var(--md-primary);
}

.lead {
  font: var(--type-title-l);
  color: var(--md-on-surface-variant);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.socials {
  display: flex;
  gap: var(--space-1);
  margin: 0;
  padding: 0;
  list-style: none;
}

.social {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: var(--shape-full);
  color: var(--md-on-surface-variant);
}

.social {
  background: #fffdf7;
  box-shadow: inset 0 0 0 1px var(--md-outline-variant);
}

.section {
  display: grid;
  gap: var(--space-5);
}

h2 {
  font: var(--type-headline-m);
}

@media (max-width: 860px) {
  .hero {
    flex-direction: column-reverse;
    align-items: flex-start;
    min-height: 0;
  }

  .hero :deep(.coral) {
    --size: 200px !important;
  }
}
</style>
