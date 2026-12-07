export type Choice = "aime";

export const CHOICE_WORDS: Record<Choice, string> = {
  // "+": "plus",
  aime: "aime",
};

export interface Tile {
  char: string;
  origin: 0 | 1 | 2;
}

export interface LetterStep {
  letter: string;
  indices: number[];
  count: number;
}

export interface RowGroup {
  digits: number[];
  label: string;
}

export interface DigitRow {
  digits: number[];
  groups: RowGroup[];
}

export interface LoveComputation {
  display: { name1: string; name2: string };
  choice: Choice;
  tiles: Tile[];
  letterSteps: LetterStep[];
  rows: DigitRow[];
  percent: number;
}

export function cleanName(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/[^a-z]/g, "");
}

export function splitDigits(n: number): number[] {
  return String(n).split("").map(Number);
}

export function countLetters(tiles: Tile[]): LetterStep[] {
  const seen = new Set<string>();
  const steps: LetterStep[] = [];
  for (const { char } of tiles) {
    if (seen.has(char)) continue;
    seen.add(char);
    const indices: number[] = [];
    tiles.forEach((t, i) => {
      if (t.char === char) indices.push(i);
    });
    steps.push({ letter: char, indices, count: indices.length });
  }
  return steps;
}

export function reduceRow(prev: number[]): DigitRow {
  const n = prev.length;
  const groups: RowGroup[] = [];
  for (let i = 0; i < Math.floor(n / 2); i++) {
    const a = prev[i];
    const b = prev[n - 1 - i];
    groups.push({ digits: splitDigits(a + b), label: `${a}+${b}` });
  }
  if (n % 2 === 1) {
    groups.push({ digits: [prev[(n - 1) / 2]], label: "reporté" });
  }
  return { digits: groups.flatMap((g) => g.digits), groups };
}

const MAX_ROWS = 60; 

export function computeLove(
  rawName1: string,
  choice: Choice,
  rawName2: string,
): LoveComputation | null {
  const n1 = cleanName(rawName1);
  const n2 = cleanName(rawName2);
  if (!n1 || !n2) return null;

  const tiles: Tile[] = [
    ...[...n1].map((char) => ({ char, origin: 0 as const })),
    // ...[...CHOICE_WORDS[choice]].map((char) => ({ char, origin: 1 as const })),
    ...[...n2].map((char) => ({ char, origin: 2 as const })),
  ];

  const letterSteps = countLetters(tiles);

  const rows: DigitRow[] = [
    {
      digits: letterSteps.flatMap((s) => splitDigits(s.count)),
      groups: letterSteps.map((s) => ({
        digits: splitDigits(s.count),
        label: s.letter.toUpperCase(),
      })),
    },
  ];

  while (rows[rows.length - 1].digits.length > 2 && rows.length < MAX_ROWS) {
    rows.push(reduceRow(rows[rows.length - 1].digits));
  }

  const last = rows[rows.length - 1].digits;
  const percent = last.length >= 2 ? last[0] * 10 + last[1] : last[0];

  return {
    display: { name1: rawName1.trim(), name2: rawName2.trim() },
    choice,
    tiles,
    letterSteps,
    rows,
    percent,
  };
}

export function loveMessage(percent: number): string {
  if (percent < 20) return "L'amour se cache encore… mais Cupidon ne rend jamais les armes !";
  if (percent < 40) return "Une petite étincelle : il suffit de souffler dessus.";
  if (percent < 60) return "Ça se réchauffe doucement, il y a de l'espoir.";
  if (percent < 80) return "Belle complicité ! Cupidon sourit.";
  return "Coup de foudre ! La flèche est en plein cœur.";
}
