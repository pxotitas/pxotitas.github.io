<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import MdIcon from "./MdIcon.vue";
import { assetUrl, avatarUrl, useLanyard } from "../composables/useLanyard";
import { discordUserId, statusLabel } from "../data/discord";

const { presence } = useLanyard(discordUserId);
const now = ref(Date.now());
let timer: number | undefined;
onMounted(() => (timer = window.setInterval(() => (now.value = Date.now()), 1000)));
onBeforeUnmount(() => window.clearInterval(timer));

const custom = computed(() => presence.value?.activities.find((activity) => activity.type === 4));
const game = computed(() => presence.value?.activities.find((activity) => activity.type !== 4 && activity.type !== 2));
const spotify = computed(() => (presence.value?.listening_to_spotify ? presence.value.spotify : null));

const clock = (ms: number) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = String(total % 60).padStart(2, "0");
  return hours ? `${hours}:${String(minutes).padStart(2, "0")}:${seconds}` : `${minutes}:${seconds}`;
};

const progress = computed(() => {
  const track = spotify.value;
  if (!track) return 0;
  const { start, end } = track.timestamps;
  return Math.min(1, Math.max(0, (now.value - start) / (end - start)));
});
</script>

<template>
  <section v-if="discordUserId && presence" class="presence" :aria-label="`Chloe on Discord: ${statusLabel[presence.discord_status]}`">
    <div class="user">
      <span class="avatar">
        <img :src="avatarUrl(presence.discord_user)" alt="" width="56" height="56" />
        <span class="dot" :class="presence.discord_status" />
      </span>
      <span class="who">
        <span class="name">{{ presence.discord_user.global_name || presence.discord_user.username }}</span>
        <span class="status">
          <template v-if="custom?.state">{{ custom.emoji?.name && !custom.emoji.id ? `${custom.emoji.name} ` : "" }}{{ custom.state }}</template>
          <template v-else>{{ statusLabel[presence.discord_status] }}</template>
        </span>
      </span>
    </div>

    <a v-if="spotify" class="activity state-layer" :href="`https://open.spotify.com/track/${spotify.track_id}`" target="_blank" rel="noreferrer">
      <img class="art" :src="spotify.album_art_url" :alt="spotify.album" width="64" height="64" />
      <span class="text">
        <span class="label"><MdIcon name="music_note" :size="16" /> listening to Spotify</span>
        <span class="title">{{ spotify.song }}</span>
        <span class="sub">{{ spotify.artist }}</span>
        <span class="bar"><span :style="{ width: `${progress * 100}%` }" /></span>
      </span>
    </a>

    <div v-else-if="game" class="activity">
      <img v-if="assetUrl(game, 'large_image')" class="art" :src="assetUrl(game, 'large_image')!" :alt="game.assets?.large_text ?? ''" width="64" height="64" />
      <span v-else class="art placeholder"><MdIcon name="sports_esports" :size="28" /></span>
      <span class="text">
        <span class="label">playing</span>
        <span class="title">{{ game.name }}</span>
        <span v-if="game.details" class="sub">{{ game.details }}</span>
        <span v-if="game.state" class="sub">{{ game.state }}</span>
        <span v-if="game.timestamps?.start" class="sub"><MdIcon name="schedule" :size="14" /> {{ clock(now - game.timestamps.start) }} elapsed</span>
      </span>
    </div>
  </section>
</template>

<style scoped>
.presence {
  display: grid;
  gap: var(--space-3);
  padding: var(--space-4);
  border-radius: var(--shape-xl);
  background: var(--md-surface-container-low);
  box-shadow: var(--elevation-1);
}

.user {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.avatar {
  position: relative;
  flex: none;
}

.avatar img {
  display: block;
  border-radius: 50%;
}

.dot {
  position: absolute;
  right: -2px;
  bottom: -2px;
  width: 18px;
  height: 18px;
  border: 3px solid var(--md-surface-container-low);
  border-radius: 50%;
  background: #80848e;
}

.dot.online {
  background: #23a55a;
}

.dot.idle {
  background: #f0b232;
}

.dot.dnd {
  background: #f23f43;
}

.who {
  display: grid;
}

.name {
  font: var(--type-title-m);
}

.status {
  font: var(--type-body-m);
  color: var(--md-on-surface-variant);
}

.activity {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3);
  border-radius: var(--shape-l);
  color: var(--md-on-surface);
  text-decoration: none;
  background: var(--md-surface-container-high);
}

.art {
  flex: none;
  width: 64px;
  height: 64px;
  border-radius: var(--shape-m);
  object-fit: cover;
}

.placeholder {
  display: grid;
  place-items: center;
  color: var(--md-on-tertiary-container);
  background: var(--md-tertiary-container);
}

.text {
  display: grid;
  gap: 2px;
  min-width: 0;
  flex: 1;
}

.label {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  font: var(--type-label-m);
  color: var(--md-tertiary);
}

.title {
  overflow: hidden;
  font: var(--type-title-s);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.sub {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  overflow: hidden;
  font: var(--type-body-s);
  color: var(--md-on-surface-variant);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.bar {
  height: 4px;
  margin-top: var(--space-1);
  overflow: hidden;
  border-radius: 2px;
  background: var(--md-surface-container-highest);
}

.bar span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--md-primary);
  transition: width 1s linear;
}
</style>
