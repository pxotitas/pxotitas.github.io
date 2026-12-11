export interface Fish {
  id: string;
  name: string;
  species: string;
  src: string;
  width: number;
  fact: string;
}

const src = (file: string) => `/assets/fish/${file}.svg`;

export const fishes: Fish[] = [
  { id: "goldfish", name: "Mango", species: "goldfish", src: src("goldfish"), width: 16, fact: "the first resident. thinks every bubble is food." },
  { id: "bluetang", name: "Bluey", species: "blue tang", src: src("bluetang"), width: 16, fact: "forgets where she was swimming, then remembers. repeat." },
  { id: "clownfish", name: "Pip", species: "clownfish", src: src("clownfish"), width: 16, fact: "tells the worst jokes in the tank." },
  { id: "lemontang", name: "Limão", species: "yellow tang", src: src("lemontang"), width: 16, fact: "matches the wallpaper on purpose." },
  { id: "pufferfish", name: "Bolinha", species: "pufferfish", src: src("pufferfish"), width: 16, fact: "gets round when surprised. please don't tap the glass." },
  { id: "angelfish", name: "Halo", species: "angelfish", src: src("angelfish"), width: 13, fact: "very serious. has never laughed at Pip's jokes." },
  { id: "neontetra", name: "Zap", species: "neon tetra", src: src("neontetra"), width: 14, fact: "fastest in the tank. glows a little at night." },
  { id: "koi", name: "Sushi", species: "koi", src: src("koi"), width: 16, fact: "the name is a joke. she does not find it funny." },
];

export interface SwimLane {
  fish: Fish;
  top: number;
  duration: number;
  delay: number;
  size: number;
}

export function swimLanes(list: Fish[], seed = 1): SwimLane[] {
  let state = seed;
  const random = () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
  return list.map((fish, index) => ({
    fish,
    top: 8 + ((index * 83) % 70),
    duration: 14 + Math.round(random() * 16),
    delay: -Math.round(random() * 20),
    size: 3 + Math.round(random() * 2),
  }));
}
