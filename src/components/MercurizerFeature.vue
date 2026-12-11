<script setup lang="ts">
import MdButton from "./MdButton.vue";
import { mercurizer } from "../data/highlights";
</script>

<template>
  <article class="feature">
    <div class="top">
      <img class="logo" :src="mercurizer.logo" alt="Mercurizer logo" width="112" height="112" />
      <div class="copy">
        <h3>{{ mercurizer.name }}</h3>
        <p class="blurb">{{ mercurizer.blurb }}</p>
        <p class="meta">{{ mercurizer.stack }} · {{ mercurizer.credit }}</p>
      </div>
    </div>

    <ul class="stats">
      <li v-for="stat in mercurizer.stats" :key="stat.label">
        <strong>{{ stat.value }}</strong>
        <span>{{ stat.label }}</span>
      </li>
    </ul>
    <p class="note">{{ mercurizer.statsNote }}</p>

    <ul class="features" aria-label="Mercurizer features">
      <li v-for="feature in mercurizer.features" :key="feature">{{ feature }}</li>
    </ul>

    <div class="actions">
      <MdButton :href="mercurizer.modrinth" trailing-icon="arrow_outward">get it on Modrinth</MdButton>
      <MdButton variant="outlined" :href="mercurizer.source">view source</MdButton>
    </div>
  </article>
</template>

<style scoped>
.feature {
  display: grid;
  gap: var(--space-5);
  padding: var(--space-6);
  border-radius: var(--shape-xl);
  color: var(--md-on-secondary-container);
  background:
    radial-gradient(80% 120% at 100% 0%, color-mix(in srgb, var(--md-primary-container) 70%, transparent), transparent 70%),
    var(--md-secondary-container);
}

.top {
  display: flex;
  align-items: center;
  gap: var(--space-5);
}

.logo {
  flex: none;
  border-radius: 32px;
  box-shadow: var(--elevation-2);
  transition: rotate var(--dur-long) var(--ease-snappy);
}

.feature:hover .logo {
  rotate: -6deg;
}

.copy {
  display: grid;
  gap: var(--space-2);
}

h3 {
  font: var(--type-display-s);
}

.blurb {
  max-width: 640px;
  font: var(--type-title-m);
  font-weight: 400;
}

.meta {
  font: var(--type-label-l);
  color: var(--md-tertiary);
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.stats li {
  display: grid;
  gap: var(--space-1);
  padding: var(--space-4);
  border-radius: var(--shape-l);
  background: color-mix(in srgb, var(--md-surface-container-lowest) 65%, transparent);
}

.stats strong {
  font: var(--type-headline-m);
  font-weight: 500;
  color: var(--md-primary);
}

.stats span {
  font: var(--type-body-m);
}

.note {
  margin-top: calc(-1 * var(--space-3));
  font: var(--type-body-s);
  color: var(--md-on-surface-variant);
}

.features {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.features li {
  padding: 6px var(--space-3);
  border-radius: var(--shape-s);
  font: var(--type-label-l);
  box-shadow: inset 0 0 0 1px var(--md-outline-variant);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

@media (max-width: 720px) {
  .feature {
    padding: var(--space-5);
  }

  .top {
    flex-direction: column;
    align-items: flex-start;
  }

  .stats {
    grid-template-columns: 1fr;
  }
}
</style>
