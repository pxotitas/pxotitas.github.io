<script setup lang="ts">
import AppShell from "../components/AppShell.vue";
import MdButton from "../components/MdButton.vue";
import MorphShape from "../components/MorphShape.vue";
import SocialDock from "../components/SocialDock.vue";
import HighlightGrid from "../components/HighlightGrid.vue";
import MercurizerFeature from "../components/MercurizerFeature.vue";
import SpinningShape from "../components/SpinningShape.vue";
import ProfileList from "../components/ProfileList.vue";
import LikesCard from "../components/LikesCard.vue";
import ToolDock from "../components/ToolDock.vue";
import { avatarUrl } from "../data/profile";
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
        <SocialDock class="enter" style="--i: 3" />
      </div>
      <MorphShape class="enter" style="--i: 1" src="/assets/coral/coral-pat.gif" alt="Coral Glasses getting a head pat" :size="300" :ring="8" />
    </section>

    <section class="section">
      <h2>things i've made</h2>
      <MercurizerFeature />
      <HighlightGrid />
    </section>

    <section id="about" class="section">
      <div class="intro">
        <SpinningShape :src="avatarUrl" alt="Chloe's avatar" :size="148" />
        <div class="intro-copy">
          <h2 class="big">curious by default.</h2>
          <p class="lead">
            i'm Chloe. i build mods and useful little tools with Java, Kotlin, Go and Rust, and i'm part of
            <a href="https://edonme.dev" target="_blank" rel="noreferrer">EdonMe Studios</a>.
          </p>
        </div>
      </div>
      <div class="split">
        <ProfileList />
        <LikesCard />
      </div>
    </section>

    <section class="section">
      <h2>languages, tools and a few creative companions</h2>
      <ToolDock />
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

.section {
  display: grid;
  gap: var(--space-5);
}

h2 {
  font: var(--type-headline-m);
}

.intro {
  display: flex;
  align-items: center;
  gap: var(--space-6);
}

.intro-copy {
  display: grid;
  gap: var(--space-3);
}

.big {
  font: var(--type-display-l);
  letter-spacing: -0.01em;
}

.split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
  align-items: start;
}

@media (max-width: 860px) {
  .hero {
    flex-direction: column-reverse;
    align-items: flex-start;
  }

  .hero :deep(.morph) {
    --size: 220px !important;
  }

  .split {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .intro {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
