<script setup lang="ts">
import { ref } from "vue";
import AppShell from "../components/AppShell.vue";
import RoundFrame from "../components/RoundFrame.vue";
import MdIcon from "../components/MdIcon.vue";
import ToolDock from "../components/ToolDock.vue";
import { interests, profileRows } from "../data/profile";

const picked = ref(0);
</script>

<template>
  <AppShell current="about">
    <section class="intro">
      <img class="avatar enter" src="/assets/avatar.jpg" alt="Chloe's avatar" width="128" height="128" />
      <div class="copy">
        <h1 class="enter" style="--i: 1">curious by default.</h1>
        <p class="lead enter" style="--i: 2">
          i'm Chloe. i build mods and useful little tools with Java, Kotlin, Go and Rust, and i'm part of
          <a href="https://edonme.dev" target="_blank" rel="noreferrer">EdonMe Studios</a>.
        </p>
      </div>
    </section>

    <section class="split">
      <dl class="profile enter" style="--i: 3">
        <div v-for="[key, value] in profileRows" :key="key" class="row">
          <dt>{{ key }}</dt>
          <dd>{{ value }}</dd>
        </div>
      </dl>

      <div class="likes enter" style="--i: 4">
        <div class="likes-head">
          <h2>things i like</h2>
          <RoundFrame src="/assets/things-i-like.png" alt="a very happy dog" />
        </div>
        <div class="chips" role="group" aria-label="Things Chloe likes">
          <button
            v-for="(item, index) in interests"
            :key="item.label"
            type="button"
            class="chip state-layer"
            :aria-pressed="picked === index"
            @click="picked = index"
          >
            <MdIcon v-if="picked === index" name="check" :size="18" />
            {{ item.label }}
          </button>
        </div>
        <div class="captions" aria-live="polite">
          <p v-for="(item, index) in interests" :key="item.label" class="caption" :class="{ shown: picked === index }" :aria-hidden="picked !== index">
            {{ item.caption }}
          </p>
        </div>
      </div>
    </section>

    <section class="section">
      <h2>languages, tools and a few creative companions</h2>
      <ToolDock />
    </section>
  </AppShell>
</template>

<style scoped>
.intro {
  display: flex;
  align-items: center;
  gap: var(--space-6);
}

.avatar {
  flex: none;
  border-radius: var(--shape-xxl);
  box-shadow: 0 0 0 6px var(--md-primary-container);
}

.copy {
  display: grid;
  gap: var(--space-3);
}

h1 {
  font: var(--type-display-l);
  letter-spacing: -0.01em;
}

.lead {
  max-width: 620px;
  font: var(--type-title-l);
  color: var(--md-on-surface-variant);
}

.split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
  align-items: start;
}

.profile {
  display: grid;
  gap: 2px;
  margin: 0;
  overflow: hidden;
  border-radius: var(--shape-xl);
}

.row {
  display: grid;
  gap: 2px;
  padding: var(--space-3) var(--space-5);
  background: var(--md-surface-container);
}

dt {
  font: var(--type-label-m);
  color: var(--md-on-surface-variant);
}

dd {
  margin: 0;
  font: var(--type-body-l);
}

.likes {
  display: grid;
  gap: var(--space-4);
  padding: var(--space-5);
  border-radius: var(--shape-xl);
  background: var(--md-primary-container);
  color: var(--md-on-primary-container);
}

.likes-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

h2 {
  font: var(--type-headline-s);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  height: 32px;
  padding: 0 var(--space-4);
  border: 0;
  border-radius: var(--shape-s);
  font: var(--type-label-l);
  color: var(--md-on-surface-variant);
  background: var(--md-surface-container-lowest);
  box-shadow: inset 0 0 0 1px var(--md-outline-variant);
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-standard),
    padding var(--dur-medium) var(--ease-spring);
}

.chip[aria-pressed="true"] {
  padding-left: var(--space-2);
  color: var(--md-on-primary);
  background: var(--md-primary);
  box-shadow: none;
}

.captions {
  display: grid;
}

.caption {
  grid-area: 1 / 1;
  font: var(--type-body-l);
  opacity: 0;
  translate: 0 6px;
  transition:
    opacity var(--dur-short) var(--ease-standard),
    translate var(--dur-medium) var(--ease-emphasized-decel);
}

.caption.shown {
  opacity: 1;
  translate: 0 0;
  transition-delay: 60ms;
}

.section {
  display: grid;
  gap: var(--space-5);
}

.section h2 {
  font: var(--type-headline-m);
}

@media (max-width: 860px) {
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
