<script setup lang="ts">
import MdIcon from "./MdIcon.vue";
import { useLiveProjects } from "../composables/useLiveProjects";

const { modrinth, github, loading, failed } = useLiveProjects();
const shortDate = (date: string) => new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const compact = new Intl.NumberFormat("en", { notation: "compact" });
</script>

<template>
  <div class="live">
    <div v-if="loading" class="progress" role="progressbar" aria-label="loading projects"><span /></div>
    <p v-if="failed" class="error" role="alert">
      <MdIcon name="error" :size="20" />
      some live data couldn't be loaded right now. try again in a bit.
    </p>

    <section v-if="modrinth.length" class="group">
      <h3><img src="/assets/icons/modrinth.svg" alt="" width="20" height="20" /> on Modrinth</h3>
      <ul class="list">
        <li v-for="(project, index) in modrinth" :key="project.id" class="enter" :style="{ '--i': index }">
          <a class="row state-layer" :href="`https://modrinth.com/project/${project.slug}`" target="_blank" rel="noreferrer">
            <img class="thumb" :src="project.icon_url || '/assets/oc-icon.png'" alt="" width="40" height="40" loading="lazy" />
            <span class="main">
              <span class="title">{{ project.title }}</span>
              <span class="sub">{{ project.description || "a project published on Modrinth." }}</span>
            </span>
            <span class="meta"><MdIcon name="download" :size="16" />{{ compact.format(project.downloads) }}</span>
          </a>
        </li>
      </ul>
    </section>

    <section v-if="github.length" class="group">
      <h3><img src="/assets/icons/github.svg" alt="" width="20" height="20" /> on GitHub</h3>
      <ul class="list">
        <li v-for="(repo, index) in github" :key="repo.id" class="enter" :style="{ '--i': Math.min(index, 10) }">
          <a class="row state-layer" :href="repo.html_url" target="_blank" rel="noreferrer">
            <span class="main">
              <span class="title">{{ repo.name }}</span>
              <span v-if="repo.description" class="sub">{{ repo.description }}</span>
              <span v-if="repo.lastCommit" class="commit"><MdIcon name="commit" :size="16" />{{ repo.lastCommit }}</span>
            </span>
            <span class="meta column">
              <span>{{ shortDate(repo.updated_at) }}</span>
              <span v-if="repo.stargazers_count" class="stars"><MdIcon name="star" :size="16" />{{ repo.stargazers_count }}</span>
            </span>
          </a>
        </li>
      </ul>
      <a class="all" href="https://github.com/pxotitas" target="_blank" rel="noreferrer">all repositories on GitHub</a>
    </section>
  </div>
</template>

<style scoped>
.live {
  display: grid;
  gap: var(--space-6);
}

.progress {
  height: 4px;
  overflow: hidden;
  border-radius: var(--shape-full);
  background: var(--md-secondary-container);
}

.progress span {
  display: block;
  width: 40%;
  height: 100%;
  border-radius: inherit;
  background: var(--md-primary);
  animation: indeterminate 1.4s var(--ease-standard) infinite;
}

@keyframes indeterminate {
  from {
    translate: -100% 0;
  }
  to {
    translate: 250% 0;
  }
}

.error {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--shape-m);
  font: var(--type-body-m);
  color: var(--md-on-error-container);
  background: var(--md-error-container);
}

.group {
  display: grid;
  gap: var(--space-3);
}

h3 {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font: var(--type-title-l);
}

h3 img {
  padding: 6px;
  border-radius: var(--shape-full);
  background: #fffdf7;
  box-sizing: content-box;
}

.list {
  display: grid;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
  border-radius: var(--shape-xl);
  overflow: hidden;
}

.row {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-3) var(--space-4);
  color: var(--md-on-surface);
  text-decoration: none;
  background: var(--md-surface-container);
}

.thumb {
  flex: none;
  border-radius: var(--shape-m);
}

.main {
  flex: 1;
  display: grid;
  gap: 2px;
  min-width: 0;
}

.title {
  font: var(--type-title-m);
}

.sub {
  font: var(--type-body-m);
  color: var(--md-on-surface-variant);
}

.commit {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  overflow: hidden;
  font: var(--type-body-s);
  color: var(--md-tertiary);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.meta {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  flex: none;
  font: var(--type-label-m);
  color: var(--md-on-surface-variant);
}

.meta.column {
  flex-direction: column;
  align-items: flex-end;
}

.stars {
  display: flex;
  align-items: center;
  gap: 2px;
  color: var(--md-primary);
}

.all {
  justify-self: end;
  font: var(--type-label-l);
}
</style>
