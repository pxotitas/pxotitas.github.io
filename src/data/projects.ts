export interface HandmadeProject {
  name: string;
  blurb: string;
  stack: string;
  href: string;
}

export const featuredProject = {
  name: "BrainShake",
  blurb: "notes, sketches and connected ideas. a freeform canvas that stays yours.",
  stack: "TypeScript · React · local-first",
  demo: "https://pxotitas.github.io/BrainShake/",
  source: "https://github.com/pxotitas/BrainShake",
  image: "/assets/brainshake-preview.png",
};

export const handmadeProjects: HandmadeProject[] = [
  { name: "Octopus", blurb: "a cozy Material 3 desktop shell for niri.", stack: "Rust · GTK4", href: "https://github.com/pxotitas/octopus" },
  { name: "Rusted Light", blurb: "a quick little launcher for Linux.", stack: "Rust · GTK4", href: "https://github.com/pxotitas/rusted-light" },
  { name: "Chloe's design hub", blurb: "a growing home for creative tools.", stack: "early exploration", href: "https://github.com/pxotitas/chloe-s-design-hub" },
];

export const githubUser = "pxotitas";

export const hiddenRepos = ["chloewallpapers", "pxotitas.github.io"];
