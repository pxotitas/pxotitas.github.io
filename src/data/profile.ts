export const avatarUrl = "https://github.com/pxotitas.png?size=256";

export const profileRows: [string, string][] = [
  ["name", "Chloe"],
  ["also known as", "pxotitas, pxdritz"],
  ["pronouns", "she/her"],
  ["makes", "Minecraft mods, Linux tools and web things"],
  ["writes", "Java, Kotlin, Go, Rust, TypeScript"],
  ["works at", "EdonMe Studios"],
];

export interface Interest {
  label: string;
  caption: string;
}

export const interests: Interest[] = [
  { label: "tea breaks", caption: "tea is one of my favourite things. a quiet pause between ideas." },
  { label: "new places", caption: "i love travelling. new places tend to bring new perspectives." },
  { label: "JoJo's", caption: "a little JoJo is always welcome." },
  { label: "helping beginners", caption: "helping beginners find their way is part of what i love about code." },
  { label: "quiet moments", caption: "a moment to be still. i also like meditating." },
];
