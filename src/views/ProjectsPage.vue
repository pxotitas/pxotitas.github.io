<script setup lang="ts">
import SiteLayout from "../components/SiteLayout.vue";
import RetroWindow from "../components/RetroWindow.vue";
import LiveProjects from "../components/LiveProjects.vue";
import { featuredProject, handmadeProjects } from "../data/projects";
</script>

<template>
  <SiteLayout current="projects">
    <h2 class="page-title">
      <img class="pixel" src="/assets/deco/sparkle.svg" alt="" width="20" />
      ideas, made useful
      <img class="pixel" src="/assets/deco/sparkle.svg" alt="" width="20" />
    </h2>

    <RetroWindow :title="`${featuredProject.name}.exe`" icon="/assets/deco/star.svg">
      <a class="shot" :href="featuredProject.demo" target="_blank" rel="noreferrer">
        <img :src="featuredProject.image" alt="BrainShake interface showing a freeform canvas and notes" width="1378" height="757" loading="lazy" />
      </a>
      <h3>{{ featuredProject.name }} <span class="hot">★ featured ★</span></h3>
      <p>{{ featuredProject.blurb }}</p>
      <p class="stack">{{ featuredProject.stack }}</p>
      <p class="actions">
        <a class="retro-button" :href="featuredProject.demo" target="_blank" rel="noreferrer">try it »</a>
        <a class="retro-button" :href="featuredProject.source" target="_blank" rel="noreferrer">view source</a>
      </p>
    </RetroWindow>

    <RetroWindow title="more in the workshop" icon="/assets/deco/shell.svg" tone="olive">
      <ul class="handmade">
        <li v-for="project in handmadeProjects" :key="project.name">
          <img class="pixel" src="/assets/deco/star.svg" alt="" width="16" />
          <div>
            <a :href="project.href" target="_blank" rel="noreferrer"><strong>{{ project.name }}</strong></a>
            — {{ project.blurb }}
            <span class="stack">[{{ project.stack }}]</span>
          </div>
        </li>
      </ul>
    </RetroWindow>

    <RetroWindow title="live from the internet" icon="/assets/fish/neontetra.svg" tone="water">
      <LiveProjects />
    </RetroWindow>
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
  text-shadow: 2px 2px 0 var(--sun);
}

.shot {
  display: block;
  margin-bottom: 12px;
  border: 2px solid var(--ink);
}

.shot img {
  display: block;
  width: 100%;
  height: auto;
}

.hot {
  font: bold 11px var(--font-body);
  color: var(--hot);
}

.stack {
  font: 11px var(--font-mono);
  color: var(--ink-soft);
}

.actions {
  display: flex;
  gap: 10px;
}

.handmade {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.handmade li {
  display: flex;
  gap: 8px;
  align-items: start;
}

.handmade img {
  margin-top: 2px;
}
</style>
