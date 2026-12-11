export interface Tool {
  name: string;
  href: string;
  icon: string;
  note: string;
}

const icon = (file: string) => `/assets/icons/${file}.svg`;

export const tools: Tool[] = [
  { name: "TypeScript", href: "https://www.typescriptlang.org/", icon: icon("typescript"), note: "web experiments & BrainShake" },
  { name: "Java", href: "https://www.java.com/", icon: icon("java"), note: "Minecraft plugins & little tools" },
  { name: "Kotlin", href: "https://kotlinlang.org/", icon: icon("kotlin"), note: "part of my Minecraft toolkit" },
  { name: "Rust", href: "https://www.rust-lang.org/", icon: icon("rust"), note: "native Linux tools, like Rusted Light" },
  { name: "Go", href: "https://go.dev/", icon: icon("go"), note: "another language in my toolbox" },
  { name: "Git", href: "https://git-scm.com/", icon: icon("git"), note: "keeping every small change in place" },
  { name: "Zed", href: "https://zed.dev/", icon: icon("zed"), note: "one of the editors in my orbit" },
  { name: "Arch Linux", href: "https://archlinux.org/", icon: icon("archlinux"), note: "my corner of the Linux world" },
  { name: "Godot", href: "https://godotengine.org/", icon: icon("godot"), note: "a place to play with interactive ideas" },
  { name: "Krita", href: "https://krita.org/", icon: icon("krita"), note: "pixels becoming a little more personal" },
  { name: "Figma", href: "https://www.figma.com/", icon: icon("figma"), note: "shapes, interfaces & ideas" },
  { name: "Obsidian", href: "https://obsidian.md/", icon: icon("obsidian"), note: "a home for connected thoughts" },
];
