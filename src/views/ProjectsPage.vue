<script setup lang="ts">
import AppShell from "../components/AppShell.vue";
import MdIcon from "../components/MdIcon.vue";
import FeaturedProject from "../components/FeaturedProject.vue";
import LiveProjects from "../components/LiveProjects.vue";
import { handmadeProjects } from "../data/projects";
</script>

<template>
  <AppShell current="projects">
    <header class="head">
      <h1 class="enter">ideas, made useful.</h1>
      <p class="lead enter" style="--i: 1">mods, Linux tools and experiments. some finished, most still growing.</p>
    </header>

    <FeaturedProject class="enter" style="--i: 2" />

    <section class="section">
      <h2>more in the workshop</h2>
      <ul class="workshop">
        <li v-for="(project, index) in handmadeProjects" :key="project.name" class="enter" :style="{ '--i': index + 3 }">
          <a class="card state-layer" :href="project.href" target="_blank" rel="noreferrer">
            <span class="title">{{ project.name }}</span>
            <span class="blurb">{{ project.blurb }}</span>
            <span class="foot">
              <span class="stack">{{ project.stack }}</span>
              <MdIcon name="arrow_outward" :size="20" />
            </span>
          </a>
        </li>
      </ul>
    </section>

    <section class="section">
      <h2>live from Modrinth and GitHub</h2>
      <LiveProjects />
    </section>
  </AppShell>
</template>

<style scoped>
.head {
  display: grid;
  gap: var(--space-3);
}

h1 {
  font: var(--type-display-l);
  letter-spacing: -0.01em;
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

.workshop {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}

.card {
  display: grid;
  gap: var(--space-2);
  height: 100%;
  padding: var(--space-5);
  border-radius: var(--shape-xl);
  color: var(--md-on-tertiary-container);
  text-decoration: none;
  background: var(--md-tertiary-container);
  transition: border-radius var(--dur-medium) var(--ease-spring);
}

.card:hover {
  border-radius: var(--shape-xxl);
}

.title {
  font: var(--type-title-l);
}

.blurb {
  font: var(--type-body-l);
}

.foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: var(--space-2);
  font: var(--type-label-l);
}
</style>
