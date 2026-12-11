// Shapes inspired by the Material 3 expressive shape set, drawn as polar curves.
// Every shape has the same number of points, so CSS can morph clip-path between them.
const POINTS = 96;
// leaves room for the spring overshoot so morphs never get cut by the box
const INSET = 45;

type Radius = (angle: number) => number;

const lobes = (count: number, depth: number, sharpness = 1): Radius => (angle) => {
  const wave = (Math.cos(count * angle) + 1) / 2;
  return 1 - depth + depth * Math.pow(wave, sharpness);
};

const superellipse = (power: number): Radius => (angle) =>
  Math.pow(Math.pow(Math.abs(Math.cos(angle)), power) + Math.pow(Math.abs(Math.sin(angle)), power), -1 / power);

export const shapes: Record<string, Radius> = {
  circle: () => 1,
  squircle: superellipse(4),
  "cookie-4": lobes(4, 0.1),
  "cookie-6": lobes(6, 0.09),
  "cookie-9": lobes(9, 0.07),
  "cookie-12": lobes(12, 0.05),
  "clover-4": lobes(4, 0.3, 0.6),
  "clover-8": lobes(8, 0.18, 0.7),
  sunny: lobes(8, 0.06, 2),
  "very-sunny": lobes(8, 0.14, 3),
  "soft-burst": lobes(10, 0.1, 2.5),
  flower: lobes(5, 0.22, 0.8),
  puffy: lobes(7, 0.12, 0.5),
};

export type ShapeName = keyof typeof shapes;
export const shapeNames = Object.keys(shapes) as ShapeName[];

export function clipPath(name: ShapeName, rotation = 0): string {
  const radius = shapes[name];
  const samples = Array.from({ length: POINTS }, (_, index) => {
    const angle = (index / POINTS) * Math.PI * 2;
    return { angle, r: radius(angle) };
  });
  const max = Math.max(...samples.map((sample) => sample.r));
  const turn = (rotation * Math.PI) / 180;
  const points = samples.map(({ angle, r }) => {
    const x = 50 + INSET * (r / max) * Math.cos(angle + turn);
    const y = 50 + INSET * (r / max) * Math.sin(angle + turn);
    return `${x.toFixed(2)}% ${y.toFixed(2)}%`;
  });
  return `polygon(${points.join(", ")})`;
}

export function randomShape(except?: ShapeName): ShapeName {
  const pool = shapeNames.filter((name) => name !== except && name !== "circle");
  return pool[Math.floor(Math.random() * pool.length)];
}
