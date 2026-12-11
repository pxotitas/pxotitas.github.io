export interface Highlight {
  name: string;
  blurb: string;
  stack: string;
  href: string;
  image: string;
  imageAlt: string;
  layout: "cover" | "logo";
}

export const highlights: Highlight[] = [
  {
    name: "Octopus",
    blurb: "a cozy Material 3 desktop shell for niri, made to stay light on memory.",
    stack: "Rust · GTK4",
    href: "https://github.com/pxotitas/octopus",
    image: "/assets/projects/octopus.webp",
    imageAlt: "Octopus desktop with a yellow wallpaper, weather and contributions widgets",
    layout: "cover",
  },
  {
    name: "BrainShake",
    blurb: "notes, sketches and connected ideas. a freeform canvas that stays yours.",
    stack: "TypeScript · React",
    href: "https://pxotitas.github.io/BrainShake/",
    image: "/assets/brainshake-preview.png",
    imageAlt: "BrainShake interface showing a freeform canvas and notes",
    layout: "cover",
  },
  {
    name: "Mercurizer",
    blurb: "a render mod for low-end PCs. it adapts chunk loading on the fly, trading load speed for a steadier frame rate.",
    stack: "Java · Minecraft",
    href: "https://modrinth.com/mod/mercurizer",
    image: "/assets/projects/mercurizer.webp",
    imageAlt: "Mercurizer logo",
    layout: "logo",
  },
];
