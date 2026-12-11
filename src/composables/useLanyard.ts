import { onBeforeUnmount, onMounted, ref } from "vue";

export interface LanyardActivity {
  type: number;
  name: string;
  details?: string;
  state?: string;
  application_id?: string;
  timestamps?: { start?: number; end?: number };
  assets?: { large_image?: string; large_text?: string; small_image?: string };
  emoji?: { name: string; id?: string; animated?: boolean };
}

export interface LanyardPresence {
  discord_user: { id: string; username: string; global_name?: string | null; avatar: string | null };
  discord_status: "online" | "idle" | "dnd" | "offline";
  activities: LanyardActivity[];
  listening_to_spotify: boolean;
  spotify: {
    song: string;
    artist: string;
    album: string;
    album_art_url: string;
    track_id: string;
    timestamps: { start: number; end: number };
  } | null;
}

export function useLanyard(userId: string) {
  const presence = ref<LanyardPresence | null>(null);
  const failed = ref(false);
  let socket: WebSocket | null = null;
  let heartbeat: number | undefined;
  let retry: number | undefined;
  let closed = false;

  async function fetchOnce() {
    try {
      const response = await fetch(`https://api.lanyard.rest/v1/users/${userId}`);
      const body = await response.json();
      if (body.success) presence.value = body.data;
      else failed.value = true;
    } catch {
      failed.value = true;
    }
  }

  function connect() {
    socket = new WebSocket("wss://api.lanyard.rest/socket");
    socket.addEventListener("message", (message) => {
      const payload = JSON.parse(message.data);
      if (payload.op === 1) {
        socket?.send(JSON.stringify({ op: 2, d: { subscribe_to_id: userId } }));
        window.clearInterval(heartbeat);
        heartbeat = window.setInterval(() => socket?.send(JSON.stringify({ op: 3 })), payload.d.heartbeat_interval);
      } else if (payload.op === 0 && (payload.t === "INIT_STATE" || payload.t === "PRESENCE_UPDATE")) {
        presence.value = payload.d;
        failed.value = false;
      }
    });
    socket.addEventListener("close", () => {
      window.clearInterval(heartbeat);
      if (!closed) retry = window.setTimeout(connect, 5000);
    });
  }

  onMounted(() => {
    if (!userId) return;
    void fetchOnce();
    connect();
  });

  onBeforeUnmount(() => {
    closed = true;
    window.clearInterval(heartbeat);
    window.clearTimeout(retry);
    socket?.close();
  });

  return { presence, failed };
}

export function assetUrl(activity: LanyardActivity, key: "large_image" | "small_image"): string | null {
  const asset = activity.assets?.[key];
  if (!asset) return null;
  if (asset.startsWith("mp:external/")) return `https://media.discordapp.net/external/${asset.slice("mp:external/".length)}`;
  if (asset.startsWith("spotify:")) return `https://i.scdn.co/image/${asset.slice("spotify:".length)}`;
  if (activity.application_id) return `https://cdn.discordapp.com/app-assets/${activity.application_id}/${asset}.png`;
  return null;
}

export function avatarUrl(user: LanyardPresence["discord_user"]): string {
  if (!user.avatar) return "https://cdn.discordapp.com/embed/avatars/0.png";
  const extension = user.avatar.startsWith("a_") ? "gif" : "webp";
  return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${extension}?size=128`;
}
