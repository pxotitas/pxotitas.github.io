export interface Highlight {
  name: string;
  blurb: string;
  stack: string;
  href: string;
  image: string;
  imageAlt: string;
}

export const mercurizer = {
  name: "Mercurizer",
  blurb:
    "a Sodium addon for Fabric that makes Minecraft run smoother on low-end PCs, laptops, integrated graphics and phones. it works alongside Sodium, not instead of it.",
  credit: "made by pxotitas (me), Zellior and EdonMe",
  stack: "Java · Fabric · Sodium addon",
  logo: "/assets/projects/mercurizer.webp",
  modrinth: "https://modrinth.com/mod/mercurizer",
  source: "https://github.com/ModderZellior/Mecurizer",
  stats: [
    { value: "25–30%", label: "more FPS while flying" },
    { value: "60–80%", label: "better 1% lows" },
    { value: "~4", label: "spikes per run, down from 11–19" },
  ],
  statsNote: "measured on a Samsung S20+ (Mali-G77) against Sodium alone",
  features: [
    "benchmark on first start",
    "distance meshing",
    "adaptive chunk uploads",
    "safe staging path for old GPUs",
    "stutter analysis in F3",
    "integrated GPU warning",
  ],
};

export const highlights: Highlight[] = [
  {
    name: "Octopus",
    blurb: "a cozy Material 3 desktop shell for niri, made to stay light on memory.",
    stack: "Rust · GTK4",
    href: "https://github.com/pxotitas/octopus",
    image: "/assets/projects/octopus.webp",
    imageAlt: "Octopus desktop with a yellow wallpaper, weather and contributions widgets",
  },
  {
    name: "BrainShake",
    blurb: "notes, sketches and connected ideas. a freeform canvas that stays yours.",
    stack: "TypeScript · React",
    href: "https://pxotitas.github.io/BrainShake/",
    image: "/assets/brainshake-preview.png",
    imageAlt: "BrainShake interface showing a freeform canvas and notes",
  },
];
