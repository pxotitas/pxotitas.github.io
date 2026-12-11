import { onMounted, ref } from "vue";
import { githubUser, hiddenRepos } from "../data/projects";

export interface ModrinthProject {
  id: string;
  title: string;
  description: string;
  slug: string;
  icon_url: string | null;
  downloads: number;
}

export interface GitHubRepository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
  lastCommit?: string;
}

interface PushEvent {
  type: string;
  repo: { name: string };
  payload: { commits?: { message: string }[] };
}

interface Snapshot {
  savedAt: number;
  modrinth: ModrinthProject[];
  github: GitHubRepository[];
}

// the GitHub API allows 60 unauthenticated requests per hour per IP, so results are cached
const CACHE_KEY = "pxotitas:live-projects";
const CACHE_TTL = 30 * 60 * 1000;

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(String(response.status));
  return response.json() as Promise<T>;
}

function readCache(): Snapshot | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as Snapshot) : null;
  } catch {
    return null;
  }
}

function writeCache(snapshot: Snapshot) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(snapshot));
  } catch {
    /* storage can be unavailable */
  }
}

function latestCommits(events: PushEvent[]): Map<string, string> {
  const messages = new Map<string, string>();
  for (const event of events) {
    if (event.type !== "PushEvent") continue;
    const name = event.repo.name.split("/")[1];
    const commits = event.payload.commits ?? [];
    const message = commits[commits.length - 1]?.message.split("\n")[0];
    if (name && message && !messages.has(name)) messages.set(name, message);
  }
  return messages;
}

export function useLiveProjects() {
  const modrinth = ref<ModrinthProject[]>([]);
  const github = ref<GitHubRepository[]>([]);
  const loading = ref(true);
  const failed = ref(false);

  function show(snapshot: Snapshot) {
    modrinth.value = snapshot.modrinth;
    github.value = snapshot.github;
  }

  async function load() {
    const cached = readCache();
    if (cached) show(cached);
    if (cached && Date.now() - cached.savedAt < CACHE_TTL) {
      loading.value = false;
      return;
    }

    const [mods, repos, events] = await Promise.allSettled([
      getJson<ModrinthProject[]>(`https://api.modrinth.com/v2/user/${githubUser}/projects`),
      getJson<GitHubRepository[]>(`https://api.github.com/users/${githubUser}/repos?sort=updated&per_page=100`),
      getJson<PushEvent[]>(`https://api.github.com/users/${githubUser}/events/public?per_page=100`),
    ]);

    const messages = events.status === "fulfilled" ? latestCommits(events.value) : new Map<string, string>();
    const snapshot: Snapshot = {
      savedAt: Date.now(),
      modrinth: mods.status === "fulfilled" ? [...mods.value].sort((a, b) => b.downloads - a.downloads) : (cached?.modrinth ?? []),
      github:
        repos.status === "fulfilled"
          ? repos.value
              .filter((repo) => !repo.fork && !hiddenRepos.includes(repo.name))
              .map((repo) => ({ ...repo, lastCommit: messages.get(repo.name) }))
          : (cached?.github ?? []),
    };

    show(snapshot);
    if (mods.status === "fulfilled" && repos.status === "fulfilled") writeCache(snapshot);
    failed.value = (mods.status === "rejected" && !snapshot.modrinth.length) || (repos.status === "rejected" && !snapshot.github.length);
    loading.value = false;
  }

  onMounted(() => void load());

  return { modrinth, github, loading, failed };
}
