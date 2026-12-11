export interface Badge {
  src: string;
  alt: string;
  href?: string;
}

const badge = (slug: string) => `/assets/badges/${slug}.svg`;

export const siteBadge: Badge = { src: badge("pxotitas"), alt: "pxotitas — chloe's page", href: "https://pxotitas.github.io/" };

export const badges: Badge[] = [
  siteBadge,
  { src: badge("vue"), alt: "powered by Vue", href: "https://vuejs.org/" },
  { src: badge("rust"), alt: "Rust user", href: "https://www.rust-lang.org/" },
  { src: badge("linux"), alt: "Linux now!" },
  { src: badge("modrinth"), alt: "Modrinth modder", href: "https://modrinth.com/user/pxotitas" },
  { src: badge("edonme"), alt: "EdonMe Studios", href: "https://edonme.dev" },
  { src: badge("handmade"), alt: "handmade web" },
  { src: badge("anybrowser"), alt: "best viewed with any browser" },
  { src: badge("fish"), alt: "fish friendly", href: "/aquarium/" },
  { src: badge("tea"), alt: "tea powered" },
];
