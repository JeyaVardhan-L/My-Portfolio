// Small symbols on a 7 by 7 grid, in the manner of a site Jeya liked but drawn
// for this one. "#" cells run together into one shape, rounded on its outer and
// inner corners alike. Letters are single cells, and each letter has a move.
export const CELL = 8;

export type Move = 'blink' | 'pulse' | 'ping' | 'drop' | 'pinch' | 'scan' | 'flicker' | 'type';

interface Drawing {
  rows: string[];
  moves?: Record<string, Move>;
}

export const DRAWINGS = {
  // looking something up
  search: {
    rows: ['.###...', '##.##..', '#.a.#..', '##.##..', '.###...', '...###.', '....##.'],
    moves: { a: 'pulse' },
  },
  // things being built: a block drops into its place
  build: {
    rows: ['..aaa..', '..aaa..', '.......', '.......', '##...##', '##...##', '#######'],
    moves: { a: 'drop' },
  },
  // posts: lines being written on a page
  page: {
    rows: ['#####..', '#...##.', '#aaa.#.', '#....#.', '#bbbb#.', '#....#.', '######.'],
    moves: { a: 'type', b: 'type' },
  },
  // learning: a loss curve coming down
  curve: {
    rows: ['#......', '##.....', '.##....', '..##...', '...####', '......a', '.......'],
    moves: { a: 'ping' },
  },
  fox: {
    rows: ['##...##', '###.###', '#######', '#a###a#', '#######', '.##.##.', '..#b#..'],
    moves: { a: 'blink', b: 'pulse' },
  },
  // a file with the changed lines marked
  diff: {
    rows: ['####...', '#..##..', '#aa.#.b', '#...#..', '#.aa#.b', '#...#..', '#####..'],
    moves: { a: 'type', b: 'ping' },
  },
  rover: {
    rows: ['.....a.', '.....#.', '.#####.', '#######', '#######', '.b.b.b.', '.......'],
    moves: { a: 'ping', b: 'pulse' },
  },
  arm: {
    rows: ['....a.a', '....###', '...##..', '..##...', '.##....', '.##....', '#####..'],
    moves: { a: 'pinch' },
  },
  braces: {
    rows: ['.##.##.', '.#...#.', '.#.a.#.', '##...##', '.#.a.#.', '.#...#.', '.##.##.'],
    moves: { a: 'blink' },
  },
  target: {
    rows: ['##...##', '#.....#', '...a...', '..aaa..', '...a...', '#.....#', '##...##'],
    moves: { a: 'pulse' },
  },
  terminal: {
    rows: ['#######', '#.....#', '#a....#', '#.a...#', '#a.bb.#', '#.....#', '#######'],
    moves: { a: 'ping', b: 'blink' },
  },
  rocket: {
    rows: ['...#...', '..###..', '..#a#..', '..###..', '.#####.', '.#.#.#.', '...b...'],
    moves: { a: 'ping', b: 'flicker' },
  },
  // the gallery: a picture in its frame
  frame: {
    rows: ['#######', '#...a.#', '#.....#', '#..#..#', '#.###.#', '#######', '.......'],
    moves: { a: 'pulse' },
  },
  // about: one person
  person: {
    rows: ['..aaa..', '..aaa..', '..aaa..', '.......', '.#####.', '#######', '#######'],
    moves: { a: 'pulse' },
  },
  // the light switch
  sun: {
    rows: ['...a...', '.a...a.', '..###..', 'a.###.a', '..###..', '.a...a.', '...a...'],
    moves: { a: 'pulse' },
  },
  moon: {
    rows: ['..###..', '.##....', '###..a.', '###....', '###....', '.###..#', '..####.'],
    moves: { a: 'blink' },
  },
  // ways to reach Jeya: own marks, not the companies' logos
  mail: {
    rows: ['.......', '#######', '#a...a#', '#.a.a.#', '#..a..#', '#.....#', '#######'],
    moves: { a: 'ping' },
  },
  phone: {
    rows: ['####..a', '#..#.a.', '#..#a..', '#..#...', '#..#...', '####...', '####...'],
    moves: { a: 'ping' },
  },
  people: {
    rows: ['.##....', '.##..aa', '.....aa', '####...', '####.aa', '####.aa', '.......'],
    moves: { a: 'pulse' },
  },
  branch: {
    rows: ['.##....', '.##..aa', '..#..aa', '..#..#.', '..####.', '.##....', '.##....'],
    moves: { a: 'pulse' },
  },
  bubble: {
    rows: ['#######', '#.....#', '#a.a.a#', '#.....#', '#######', '..#....', '.#.....'],
    moves: { a: 'ping' },
  },
  links: {
    rows: ['##...aa', '##...aa', '.......', '.......', '.......', '##...##', '##...##'],
    moves: { a: 'pulse' },
  },
  calendar: {
    rows: ['.#...#.', '#######', '#.....#', '#.aa..#', '#.aa..#', '#.....#', '#######'],
    moves: { a: 'blink' },
  },
  check: {
    rows: ['.......', '......#', '.....##', '#...##.', '##.##..', '.###...', '..#....'],
  },
} satisfies Record<string, Drawing>;

export type DrawingName = keyof typeof DRAWINGS;

/** where each letter of a drawing sits, in grid squares */
export const cells = (name: DrawingName, letter: string) =>
  DRAWINGS[name].rows.flatMap((row, y) => [...row].flatMap((c, x) => (c === letter ? [[x, y] as const] : [])));

type Point = [number, number];

/** one path round all the "#" cells */
export function outline(name: DrawingName, radius = 3) {
  const rows: string[] = DRAWINGS[name].rows;
  const on = (x: number, y: number) => rows[y]?.[x] === '#';
  // the sides of filled cells that face an empty one, going clockwise
  const edges = new Map<string, Point[]>();
  const add = (from: Point, to: Point) => {
    const k = from.join();
    edges.set(k, [...(edges.get(k) ?? []), to]);
  };
  rows.forEach((row, y) =>
    [...row].forEach((_, x) => {
      if (!on(x, y)) return;
      if (!on(x, y - 1)) add([x, y], [x + 1, y]);
      if (!on(x + 1, y)) add([x + 1, y], [x + 1, y + 1]);
      if (!on(x, y + 1)) add([x + 1, y + 1], [x, y + 1]);
      if (!on(x - 1, y)) add([x, y + 1], [x, y]);
    }),
  );

  let d = '';
  while (edges.size) {
    const start = edges.keys().next().value as string;
    let p = start.split(',').map(Number) as Point;
    let way: Point = [0, 0];
    const walked: Point[] = [];
    do {
      const k = p.join();
      const next = edges.get(k)!;
      // where two shapes meet at a corner, turn right so they stay apart
      const right = next.findIndex((q) => q[0] - p[0] === -way[1] && q[1] - p[1] === way[0]);
      const [q] = next.splice(Math.max(0, right), 1);
      if (!next.length) edges.delete(k);
      walked.push(p);
      way = [q[0] - p[0], q[1] - p[1]];
      p = q;
    } while (p.join() !== start);

    const corners = walked.filter((c, i) => {
      const a = walked[(i - 1 + walked.length) % walked.length];
      const b = walked[(i + 1) % walked.length];
      return (a[0] === c[0]) !== (c[0] === b[0]);
    });
    corners.forEach((c, i) => {
      const near = (o: Point) => [c[0] * CELL + Math.sign(o[0] - c[0]) * radius, c[1] * CELL + Math.sign(o[1] - c[1]) * radius];
      const before = near(corners[(i - 1 + corners.length) % corners.length]);
      const after = near(corners[(i + 1) % corners.length]);
      d += `${i ? 'L' : 'M'}${before}Q${[c[0] * CELL, c[1] * CELL]} ${after}`;
    });
    d += 'Z';
  }
  return d;
}
