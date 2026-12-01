export const LOCALES = ["vi", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const isLocale = (v: string): v is Locale =>
  (LOCALES as readonly string[]).includes(v);

export const DIFFICULTIES = ["easy", "medium", "hard"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

export const GAME_TYPES = [
  "strategy",
  "party",
  "family",
  "cards",
  "bluffing",
  "hiddenRoles",
  "clues",
  "deduction",
  "pressYourLuck",
  "classic",
  "twoPlayer",
] as const;
export type GameType = (typeof GAME_TYPES)[number];

/** The fields the list page needs, in one language. */
export type GameSummary = {
  slug: string;
  name: string;
  aliases: string[];
  types: GameType[];
  difficulty: Difficulty;
  playtime: { min: number; max: number };
  players: { min: number; max: number | null };
  bestPlayers: number[];
  openTable: boolean;
  image: string;
};
