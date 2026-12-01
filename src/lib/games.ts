import "server-only";
import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { DIFFICULTIES, GAME_TYPES, type GameSummary } from "./types";

const PLACEHOLDER = "/brand/coming-soon.jpg";
const text = z.object({ en: z.string().min(1), vi: z.string().min(1) });
const image = z
  .string()
  .refine((p) => fs.existsSync(path.join(process.cwd(), "public", p)), {
    error: "image file not found in /public",
  })
  .default(PLACEHOLDER);

const gameSchema = z
  .strictObject({
    name: z.string().min(1),
    /** Other names people may search for. Not displayed. */
    aliases: z.array(z.string()).default([]),
    types: z.array(z.enum(GAME_TYPES)).min(1),
    difficulty: z.enum(DIFFICULTIES),
    /** Minutes. */
    playtime: z.object({ min: z.int().positive(), max: z.int().positive() }),
    /** max: null means no upper limit. */
    players: z.object({
      min: z.int().positive(),
      max: z.int().positive().nullable(),
    }),
    bestPlayers: z.array(z.int().positive()).min(1),
    /** Publicly hosted by a Game Master, open to walk-ins. */
    openTable: z.boolean().default(false),
    image,
    video: z.object({
      youtubeId: z.string().regex(/^[\w-]{11}$/),
      channel: z.string(),
      length: z.string(),
    }),
    description: text,
    rulesUrl: z.url().optional(),
    expansions: z
      .array(z.object({ name: z.string(), image, note: text }))
      .default([]),
  })
  .refine((g) => g.playtime.min <= g.playtime.max, {
    error: "playtime.min is greater than playtime.max",
  })
  .refine(
    (g) =>
      g.bestPlayers.every(
        (n) => n >= g.players.min && n <= (g.players.max ?? Infinity),
      ),
    { error: "bestPlayers is outside the player range" },
  );

export type Game = z.infer<typeof gameSchema> & { slug: string };

const DIR = path.join(process.cwd(), "content/games");

function load(): Game[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((file) => {
      const raw = JSON.parse(fs.readFileSync(path.join(DIR, file), "utf8"));
      const result = gameSchema.safeParse(raw);
      if (!result.success) {
        throw new Error(`content/games/${file}\n${z.prettifyError(result.error)}`);
      }
      return { ...result.data, slug: file.replace(/\.json$/, "") };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export const getGames = load;
export const getGame = (slug: string) => load().find((g) => g.slug === slug);

export const toSummary = (g: Game): GameSummary => ({
  slug: g.slug,
  name: g.name,
  aliases: g.aliases,
  types: g.types,
  difficulty: g.difficulty,
  playtime: g.playtime,
  players: g.players,
  bestPlayers: g.bestPlayers,
  openTable: g.openTable,
  image: g.image,
});
