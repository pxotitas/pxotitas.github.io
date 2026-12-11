export interface SocialLink {
  name: string;
  note: string;
  href: string;
  icon: string;
}

export const discordHandle = "pxotitas";

export const socialLinks: SocialLink[] = [
  { name: "GitHub", note: "code & experiments", href: "https://github.com/pxotitas", icon: "/assets/icons/github.svg" },
  { name: "Modrinth", note: "mods & modpacks", href: "https://modrinth.com/user/pxotitas", icon: "/assets/icons/modrinth.svg" },
  { name: "Ko-fi", note: "a little support", href: "https://ko-fi.com/pxdritz1", icon: "/assets/icons/kofi.svg" },
  { name: "Code's Café", note: "come say hello", href: "https://discord.gg/BDKNDHvjrD", icon: "/assets/icons/discord.svg" },
  { name: "EdonMe Studios", note: "the studio i'm part of", href: "https://edonme.dev", icon: "/assets/edonme-logo.webp" },
];
