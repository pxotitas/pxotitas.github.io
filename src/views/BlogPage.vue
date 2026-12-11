<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import AppShell from "../components/AppShell.vue";
import MdButton from "../components/MdButton.vue";
import MdIcon from "../components/MdIcon.vue";
import { formatDate, posts } from "../data/posts";

const slug = ref("");
const readHash = () => (slug.value = decodeURIComponent(location.hash.slice(1)));
const open = computed(() => posts.find((post) => post.slug === slug.value));

onMounted(() => {
  readHash();
  window.addEventListener("hashchange", readHash);
});
onBeforeUnmount(() => window.removeEventListener("hashchange", readHash));
</script>

<template>
  <AppShell current="blog">
    <article v-if="open" class="post">
      <MdButton variant="text" icon="arrow_back" href="/blog/">all posts</MdButton>
      <header>
        <h1>{{ open.title }}</h1>
        <time :datetime="open.date">{{ formatDate(open.date) }}</time>
      </header>
      <div class="prose" v-html="open.html" />
    </article>

    <template v-else>
      <header class="head">
        <h1 class="enter">blog.</h1>
        <p class="lead enter" style="--i: 1">notes on what i'm building, breaking and learning.</p>
      </header>

      <ul v-if="posts.length" class="list">
        <li v-for="(post, index) in posts" :key="post.slug" class="enter" :style="{ '--i': index + 2 }">
          <a class="row state-layer" :href="`#${post.slug}`">
            <span class="main">
              <span class="title">{{ post.title }}</span>
              <span v-if="post.summary" class="sub">{{ post.summary }}</span>
            </span>
            <time :datetime="post.date">{{ formatDate(post.date) }}</time>
            <MdIcon name="arrow_outward" :size="20" />
          </a>
        </li>
      </ul>
      <div v-else class="empty enter" style="--i: 2">
        <MdIcon name="article" :size="32" />
        <p>no posts yet. the first one is on its way.</p>
      </div>
    </template>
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
  padding: var(--space-4) var(--space-5);
  color: var(--md-on-surface);
  text-decoration: none;
  background: var(--md-surface-container);
}

.main {
  flex: 1;
  display: grid;
  gap: 2px;
}

.title {
  font: var(--type-title-l);
}

.sub {
  font: var(--type-body-m);
  color: var(--md-on-surface-variant);
}

time {
  font: var(--type-label-l);
  color: var(--md-on-surface-variant);
  white-space: nowrap;
}

.empty {
  display: grid;
  justify-items: center;
  gap: var(--space-3);
  padding: var(--space-8) var(--space-5);
  border-radius: var(--shape-xl);
  color: var(--md-on-surface-variant);
  background: var(--md-surface-container-low);
  text-align: center;
}

.post {
  display: grid;
  justify-items: start;
  gap: var(--space-5);
  max-width: 720px;
}

.post header {
  display: grid;
  gap: var(--space-2);
}

.post h1 {
  font: var(--type-display-s);
}

.prose {
  font: var(--type-body-l);
  line-height: 1.7;
}

.prose :deep(p),
.prose :deep(ul),
.prose :deep(ol),
.prose :deep(pre),
.prose :deep(blockquote) {
  margin: 0 0 var(--space-4);
}

.prose :deep(h2) {
  margin: var(--space-6) 0 var(--space-3);
  font: var(--type-headline-s);
}

.prose :deep(code) {
  padding: 1px 6px;
  border-radius: var(--shape-xs);
  font-size: 0.9em;
  background: var(--md-surface-container-high);
}

.prose :deep(pre) {
  padding: var(--space-4);
  overflow-x: auto;
  border-radius: var(--shape-m);
  background: var(--md-surface-container-high);
}

.prose :deep(pre code) {
  padding: 0;
  background: none;
}

.prose :deep(blockquote) {
  padding-left: var(--space-4);
  border-left: 3px solid var(--md-primary);
  color: var(--md-on-surface-variant);
}

.prose :deep(img) {
  border-radius: var(--shape-l);
}

@media (max-width: 560px) {
  .row time {
    display: none;
  }
}
</style>
