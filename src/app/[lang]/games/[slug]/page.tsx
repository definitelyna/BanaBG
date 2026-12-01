import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bananas } from "@/components/Bananas";
import { VideoPlayer } from "@/components/VideoPlayer";
import { getGame, getGames } from "@/lib/games";
import { bestLabel, dictionaries, range } from "@/lib/i18n";
import { isLocale } from "@/lib/types";

export const dynamicParams = false;
export const generateStaticParams = () => getGames().map(({ slug }) => ({ slug }));

type Props = PageProps<"/[lang]/games/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const game = getGame(slug);
  if (!game || !isLocale(lang)) return {};
  const t = dictionaries[lang];
  const description = game.description[lang];
  return {
    title: game.name,
    description,
    alternates: {
      canonical: `/${lang}/games/${slug}`,
      languages: { en: `/en/games/${slug}`, vi: `/vi/games/${slug}` },
    },
    openGraph: {
      title: game.name,
      description,
      siteName: t.siteName,
      locale: lang === "vi" ? "vi_VN" : "en_US",
      type: "website",
      images: [{ url: game.image, width: 800, height: 800, alt: game.name }],
    },
  };
}

export default async function GamePage({ params }: Props) {
  const { lang, slug } = await params;
  const game = getGame(slug);
  if (!game || !isLocale(lang)) notFound();
  const t = dictionaries[lang];
  const { players, playtime, bestPlayers, video } = game;

  const seats = Math.max(players.max ?? Math.max(...bestPlayers) + 2, 4);
  const inRange = (n: number) => n >= players.min && n <= (players.max ?? Infinity);

  return (
    <article className="pt-6">
      <Link href={`/${lang}`} className="inline-flex min-h-11 items-center font-semibold underline decoration-banana decoration-2 underline-offset-4">
        <span aria-hidden className="mr-2">←</span>
        {t.back}
      </Link>

      <div className="mt-4 grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12">
        <div className="inked self-start overflow-hidden bg-white">
          <Image
            src={game.image}
            alt={game.name}
            width={800}
            height={800}
            priority
            sizes="(min-width: 768px) 420px, 100vw"
            className="mx-auto aspect-square w-full max-w-80 object-contain md:max-w-none"
          />
        </div>

        <div>
          <h1 className="font-display text-4xl font-bold text-balance sm:text-5xl">{game.name}</h1>
          <p className="mt-2 text-bark-soft">{game.types.map((x) => t.types[x]).join(", ")}</p>

          {game.openTable && (
            <div className="inked mt-5 bg-banana px-4 py-3">
              <p className="font-display text-xl font-bold">{t.walkIns}</p>
              <p className="mt-0.5">{t.walkInsNote}</p>
            </div>
          )}

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-y-2 border-bark/15 py-5">
            <Fact label={t.difficulty}>
              <span className="flex items-center gap-2">
                <Bananas level={game.difficulty} /> {t.difficulties[game.difficulty]}
              </span>
            </Fact>
            <Fact label={t.playtime}>{t.minutes(range(playtime.min, playtime.max))}</Fact>
            <Fact label={t.players}>{t.playerCount(range(players.min, players.max))}</Fact>
            <Fact label={t.best}>{t.playerCount(bestLabel(bestPlayers))}</Fact>
            <div className="col-span-2 flex flex-wrap gap-1.5" aria-hidden>
              {Array.from({ length: seats }, (_, i) => i + 1).map((n) => (
                <span
                  key={n}
                  className={`grid size-8 place-items-center rounded-full border-2 text-sm font-semibold ${
                    bestPlayers.includes(n)
                      ? "border-bark bg-banana"
                      : inRange(n)
                        ? "border-bark bg-white"
                        : "border-bark/15 text-bark/30"
                  }`}
                >
                  {n}
                </span>
              ))}
              {players.max === null && <span className="self-center pl-1 font-semibold">+</span>}
            </div>
          </dl>

          <h2 className="mt-6 font-display text-2xl font-bold">{t.aboutTheme}</h2>
          <p className="mt-2 max-w-prose leading-relaxed">{game.description[lang]}</p>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-3xl font-bold">{t.howToPlay}</h2>
        <div className="mt-4 max-w-3xl">
          <VideoPlayer id={video.youtubeId} label={t.playVideo(game.name)} />
          <p className="mt-3 text-sm text-bark-soft">{t.videoBy(video.channel, video.length)}</p>
          <div className="mt-1 flex flex-wrap gap-x-6">
            <TextLink href={`https://www.youtube.com/watch?v=${video.youtubeId}`}>{t.watchOnYoutube}</TextLink>
            {game.rulesUrl && <TextLink href={game.rulesUrl}>{t.rules}</TextLink>}
          </div>
        </div>
      </section>

      {game.expansions.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold">{t.expansions}</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {game.expansions.map((x) => (
              <li key={x.name} className="inked flex items-center gap-4 bg-white p-3">
                <Image src={x.image} alt="" width={96} height={96} className="size-24 object-contain" />
                <div>
                  <p className="font-semibold">{x.name}</p>
                  <p className="mt-1 text-sm text-bark-soft">{x.note[lang]}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-bark-soft">{label}</dt>
      <dd className="mt-0.5 text-lg font-semibold">{children}</dd>
    </div>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center font-semibold underline decoration-banana decoration-2 underline-offset-4"
    >
      {children}
    </a>
  );
}
