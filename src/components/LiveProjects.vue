<script setup lang="ts">
import { useLiveProjects } from "../composables/useLiveProjects";

const { modrinth, github, loading, failed } = useLiveProjects();
const twoWeeks = 14 * 24 * 60 * 60 * 1000;
const isFresh = (date: string) => Date.now() - new Date(date).getTime() < twoWeeks;
const shortDate = (date: string) => new Date(date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
</script>

<template>
  <div class="live">
    <p v-if="loading" class="loading" role="status">
      <img class="pixel" src="/assets/fish/neontetra.svg" alt="" width="28" />
      loading projects... please wait...
    </p>
    <p v-if="failed" class="error" role="alert">some live data could not be loaded right now. try refreshing in a bit!</p>

    <template v-if="modrinth.length">
      <h3><img src="/assets/icons/modrinth.svg" alt="" width="16" height="16" /> on Modrinth</h3>
      <table>
        <thead>
          <tr><th scope="col">mod</th><th scope="col">what it does</th><th scope="col">downloads</th></tr>
        </thead>
        <tbody>
          <tr v-for="project in modrinth" :key="project.id">
            <td class="title">
              <img :src="project.icon_url || '/assets/oc-icon.png'" alt="" width="24" height="24" loading="lazy" />
              <a :href="`https://modrinth.com/project/${project.slug}`" target="_blank" rel="noreferrer">{{ project.title }}</a>
            </td>
            <td>{{ project.description || "a project published on Modrinth." }}</td>
            <td class="num">{{ project.downloads.toLocaleString("en-US") }}</td>
          </tr>
        </tbody>
      </table>
    </template>

    <template v-if="github.length">
      <h3><img src="/assets/icons/github.svg" alt="" width="16" height="16" /> on GitHub</h3>
      <table>
        <thead>
          <tr><th scope="col">repo</th><th scope="col">about</th><th scope="col">updated</th></tr>
        </thead>
        <tbody>
          <tr v-for="repo in github" :key="repo.id">
            <td class="title">
              <a :href="repo.html_url" target="_blank" rel="noreferrer">{{ repo.name }}</a>
              <span v-if="isFresh(repo.updated_at)" class="new blink">NEW!</span>
            </td>
            <td>
              {{ repo.description || "—" }}
              <span v-if="repo.lastCommit" class="commit">last commit: “{{ repo.lastCommit }}”</span>
            </td>
            <td class="num">
              {{ shortDate(repo.updated_at) }}
              <span v-if="repo.stargazers_count" class="stars">★ {{ repo.stargazers_count }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </template>

    <p class="more"><a href="https://github.com/pxotitas" target="_blank" rel="noreferrer">» all repositories on GitHub</a></p>
  </div>
</template>

<style scoped>
h3 {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 16px;
}

.loading,
.error {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border: 1px dashed var(--ink);
  background: var(--butter);
}

.error {
  color: var(--hot);
}

.loading img {
  animation: bob 1s ease-in-out infinite;
}

table {
  width: 100%;
  border-collapse: collapse;
  border: 2px solid var(--ink);
  background: #fff;
  font-size: 12px;
}

th {
  padding: 4px 6px;
  text-align: left;
  color: var(--cream);
  background: var(--olive-dark);
}

td {
  padding: 5px 6px;
  border-top: 1px solid var(--lemon);
  vertical-align: top;
}

tbody tr:nth-child(even) {
  background: var(--butter);
}

.title {
  white-space: nowrap;
  font-weight: bold;
}

.title img {
  margin-right: 6px;
  vertical-align: middle;
  border: 1px solid var(--ink);
}

.num {
  white-space: nowrap;
  text-align: right;
  font-family: var(--font-mono);
}

.new {
  margin-left: 4px;
  padding: 0 3px;
  font-size: 9px;
  color: #fff;
  background: var(--hot);
}

.commit {
  display: block;
  margin-top: 2px;
  font: 11px var(--font-mono);
  color: var(--ink-soft);
}

.stars {
  display: block;
  color: var(--mustard);
}

.more {
  margin-top: 10px;
  text-align: right;
}

@media (max-width: 560px) {
  .title {
    white-space: normal;
  }

  th:nth-child(2),
  td:nth-child(2) {
    display: none;
  }
}
</style>
