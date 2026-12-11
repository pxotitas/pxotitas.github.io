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

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(String(response.status));
  return response.json() as Promise<T>;
}

export function useLiveProjects() {
  const modrinth = ref<ModrinthProject[]>([]);
  const github = ref<GitHubRepository[]>([]);
  const loading = ref(true);
  const failed = ref(false);

  async function load() {
    const [mods, repos] = await Promise.allSettled([
      getJson<ModrinthProject[]>(`https://api.modrinth.com/v2/user/${githubUser}/projects`),
      getJson<GitHubRepository[]>(`https://api.github.com/users/${githubUser}/repos?sort=updated&per_page=100`),
    ]);
    modrinth.value = mods.status === "fulfilled" ? [...mods.value].sort((a, b) => b.downloads - a.downloads) : [];
    github.value = repos.status === "fulfilled" ? repos.value.filter((repo) => !repo.fork && !hiddenRepos.includes(repo.name)) : [];
    failed.value = mods.status === "rejected" || repos.status === "rejected";
    loading.value = false;

    const recent = github.value.slice(0, 8);
    const commits = await Promise.all(
      recent.map((repo) =>
        getJson<{ commit: { message: string } }[]>(`https://api.github.com/repos/${githubUser}/${repo.name}/commits?per_page=1`).catch(() => []),
      ),
    );
    recent.forEach((repo, index) => {
      repo.lastCommit = commits[index][0]?.commit.message.split("\n")[0];
    });
    github.value = [...github.value];
  }

  onMounted(() => void load());

  return { modrinth, github, loading, failed };
}
