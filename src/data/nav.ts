export type PageId = "home" | "about" | "projects" | "aquarium" | "links";

export interface NavItem {
  id: PageId;
  href: string;
  label: string;
  icon: string;
  blurb: string;
}

export const navItems: NavItem[] = [
  { id: "home", href: "/", label: "home", icon: "/assets/deco/star.svg", blurb: "back to the start" },
  { id: "about", href: "/about/", label: "about me", icon: "/assets/deco/heart.svg", blurb: "who's behind the screen" },
  { id: "projects", href: "/projects/", label: "projects", icon: "/assets/deco/sparkle.svg", blurb: "mods, tools & experiments" },
  { id: "aquarium", href: "/aquarium/", label: "aquarium", icon: "/assets/fish/goldfish.svg", blurb: "say hi to the fish" },
  { id: "links", href: "/links/", label: "links & contact", icon: "/assets/deco/shell.svg", blurb: "say hello / link to me" },
];
