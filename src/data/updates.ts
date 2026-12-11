export interface SiteUpdate {
  date: string;
  text: string;
  isNew?: boolean;
}

export const siteUpdates: SiteUpdate[] = [
  { date: "2026-12-11", text: "the whole site got redone, webcore edition! now with yellow, fish and Coral.", isNew: true },
  { date: "2026-12-11", text: "opened the aquarium. 8 fish moved in.", isNew: true },
  { date: "2026-12-11", text: "the gallery is gone for now. this place is all about code." },
];

export const marqueeText = "~*~ welcome to my homepage!! ~*~ mods, tools & fish ~*~ thanks for stopping by ~*~ no feeds, no algorithms, just a homepage ~*~";
