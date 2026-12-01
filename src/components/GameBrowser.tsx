"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useMemo, useState, useSyncExternalStore } from "react";
import { Bananas } from "@/components/Bananas";
import { bestLabel, dictionaries, range, type Dict } from "@/lib/i18n";
import { DIFFICULTIES, GAME_TYPES, type GameSummary, type Locale } from "@/lib/types";

const PLAYER_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const TIME_OPTIONS = [15, 30, 45, 60];

/* Filters live in the query string so a filtered list can be shared. The page
   itself is static, so the server snapshot is always "no filters". */
const CHANGE = "filterschange";
const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  window.addEventListener(CHANGE, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(CHANGE, cb);
  };
};
function setQuery(params: URLSearchParams) {
  const qs = params.toString();
  window.history.replaceState(null, "", window.location.pathname + (qs ? `?${qs}` : ""));
  window.dispatchEvent(new Event(CHANGE));
}

/** Lowercase without diacritics, so "ban tau" finds "Bắn tàu". */
const fold = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase();

export function GameBrowser({ games, lang }: { games: GameSummary[]; lang: Locale }) {
  const t = dictionaries[lang];
  const router = useRouter();
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const get = (k: string) => params.get(k) ?? "";
  const set = (k: string, v: string) => {
    const next = new URLSearchParams(window.location.search);
    if (v) next.set(k, v);
    else next.delete(k);
    setQuery(next);
  };

  const q = get("q");
  const players = Number(get("players")) || 0;
  const time = Number(get("time")) || 0;
  const difficulty = get("difficulty");
  const type = get("type");
  const sort = get("sort");

  const shown = useMemo(() => {
    const needle = fold(q.trim());
    const list = games.filter(
      (g) =>
        (!needle || [g.name, ...g.aliases].some((n) => fold(n).includes(needle))) &&
        (!players || (players >= g.players.min && players <= (g.players.max ?? Infinity))) &&
        (!time || g.playtime.max <= time) &&
        (!difficulty || g.difficulty === difficulty) &&
        (!type || (g.types as string[]).includes(type)),
    );
    if (sort === "time") list.sort((a, b) => a.playtime.max - b.playtime.max);
    if (sort === "difficulty")
      list.sort((a, b) => DIFFICULTIES.indexOf(a.difficulty) - DIFFICULTIES.indexOf(b.difficulty));
    return list;
  }, [games, q, players, time, difficulty, type, sort]);

  const filtered = Boolean(q || players || time || difficulty || type);
  const [expanded, setExpanded] = useState(false);
  const usedTypes = GAME_TYPES.filter((x) => games.some((g) => g.types.includes(x)));

  return (
    <>
      <div className="grid grid-cols-2 gap-x-3 gap-y-4 rounded-3xl bg-pulp p-4 sm:p-5 lg:grid-cols-5">
        <fieldset className="col-span-2 min-w-0 lg:col-span-5">
          <legend className="mb-1.5 text-sm font-semibold">{t.players}</legend>
          <div className="flex flex-wrap gap-1.5">
            <PlayerButton active={!players} onClick={() => set("players", "")}>
              {t.any}
            </PlayerButton>
            {PLAYER_OPTIONS.map((n) => (
              <PlayerButton key={n} active={players === n} onClick={() => set("players", players === n ? "" : `${n}`)}>
                {n}
              </PlayerButton>
            ))}
          </div>
        </fieldset>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="more-filters"
          onClick={() => setExpanded(!expanded)}
          className="col-span-2 -my-2 min-h-11 text-left font-semibold underline decoration-bark/40 decoration-2 underline-offset-4 sm:hidden"
        >
          {expanded ? t.fewerFilters : t.moreFilters}
        </button>
        <div id="more-filters" className={expanded ? "contents" : "hidden sm:contents"}>
        <label className="col-span-2 block lg:col-span-1">
          <span className="mb-1.5 block text-sm font-semibold">{t.search}</span>
          <input type="search" value={q} onChange={(e) => set("q", e.target.value)} className="field" autoComplete="off" />
        </label>
        <Select label={t.time} value={get("time")} onChange={(v) => set("time", v)} options={[["", t.any], ...TIME_OPTIONS.map((n): [string, string] => [`${n}`, t.upTo(n)])]} />
        <Select label={t.difficulty} value={difficulty} onChange={(v) => set("difficulty", v)} options={[["", t.any], ...DIFFICULTIES.map((d): [string, string] => [d, t.difficulties[d]])]} />
        <Select label={t.type} value={type} onChange={(v) => set("type", v)} options={[["", t.any], ...usedTypes.map((x): [string, string] => [x, t.types[x]])]} />
        <Select label={t.sort} value={sort} onChange={(v) => set("sort", v)} options={[["", t.sortName], ["time", t.sortTime], ["difficulty", t.sortDifficulty]]} />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
        <p className="text-lg font-semibold" aria-live="polite">{t.results(shown.length)}</p>
        {filtered && (
          <button type="button" onClick={() => setQuery(new URLSearchParams())} className="min-h-11 font-semibold underline decoration-banana decoration-2 underline-offset-4">
            {t.clear}
          </button>
        )}
        {shown.length > 1 && (
          <button
            type="button"
            className="btn w-full sm:ml-auto sm:w-auto"
            onClick={() => router.push(`/${lang}/games/${shown[Math.floor(Math.random() * shown.length)].slug}`)}
          >
            {t.pick}
          </button>
        )}
      </div>

      {shown.length === 0 ? (
        <p className="py-16 text-center text-lg">{t.noResults}</p>
      ) : (
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((g, i) => (
            <Card key={g.slug} game={g} lang={lang} t={t} players={players} eager={i < 4} />
          ))}
        </ul>
      )}
    </>
  );
}

function Card({ game: g, lang, t, players, eager }: { game: GameSummary; lang: Locale; t: Dict; players: number; eager: boolean }) {
  const isBest = players > 0 && g.bestPlayers.includes(players);
  return (
    <li>
      <Link href={`/${lang}/games/${g.slug}`} className="inked group flex h-full flex-col overflow-hidden bg-white">
        <span className="relative block">
          <Image
            src={g.image}
            alt=""
            width={400}
            height={400}
            loading={eager ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 270px, (min-width: 768px) 33vw, 50vw"
            className="aspect-square w-full object-contain p-2 transition-transform duration-200 group-hover:-rotate-2 group-hover:scale-[1.03] motion-reduce:transform-none"
          />
          {isBest && (
            <span className="absolute inset-x-2 bottom-1 rounded-full border-2 border-bark bg-banana px-2 py-0.5 text-center text-xs font-semibold">
              {t.bestAt(players)}
            </span>
          )}
        </span>
        <span className="flex grow flex-col gap-1 border-t-2 border-bark p-3">
          <span className="font-display text-lg leading-tight font-bold sm:text-xl">{g.name}</span>
          {g.openTable && (
            <span className="self-start rounded-full bg-bark px-2.5 py-0.5 text-xs font-semibold text-cream">{t.walkIns}</span>
          )}
          <span className="text-sm text-bark-soft">
            {t.playerCount(range(g.players.min, g.players.max))}
            <span className="block">{t.best} {bestLabel(g.bestPlayers)}</span>
            <span className="block">{t.minutes(range(g.playtime.min, g.playtime.max))}</span>
          </span>
          <span className="mt-auto flex items-center gap-2 pt-1 text-sm font-semibold">
            <Bananas level={g.difficulty} /> {t.difficulties[g.difficulty]}
          </span>
        </span>
      </Link>
    </li>
  );
}

function PlayerButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`h-11 min-w-11 rounded-full border-2 border-bark px-2.5 font-semibold ${active ? "bg-bark text-cream" : "bg-white hover:bg-cream"}`}
    >
      {children}
    </button>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  const id = useId();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="field">
        {options.map(([v, text]) => (
          <option key={v} value={v}>{text}</option>
        ))}
      </select>
    </div>
  );
}
