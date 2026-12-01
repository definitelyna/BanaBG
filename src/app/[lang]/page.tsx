import { notFound } from "next/navigation";
import { GameBrowser } from "@/components/GameBrowser";
import { getGames, toSummary } from "@/lib/games";
import { dictionaries } from "@/lib/i18n";
import { isLocale } from "@/lib/types";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaries[lang];
  return (
    <>
      <div className="pt-8 pb-6 sm:pt-12">
        <h1 className="font-display text-4xl font-bold text-balance sm:text-5xl">{t.tagline}</h1>
        <p className="mt-3 max-w-prose text-bark-soft">{t.intro}</p>
      </div>
      <GameBrowser games={getGames().map(toSummary)} lang={lang} />
    </>
  );
}
