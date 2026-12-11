import type { IconName } from "./icons";

export type PageId = "home" | "projects" | "blog" | "links";

export interface NavItem {
  id: PageId;
  href: string;
  label: string;
  icon: IconName;
  activeIcon: IconName;
}

export const navItems: NavItem[] = [
  { id: "home", href: "/", label: "home", icon: "home", activeIcon: "home-fill" },
  { id: "projects", href: "/projects/", label: "projects", icon: "code_blocks", activeIcon: "code_blocks-fill" },
  { id: "blog", href: "/blog/", label: "blog", icon: "article", activeIcon: "article-fill" },
  { id: "links", href: "/links/", label: "contact", icon: "forum", activeIcon: "forum-fill" },
];
