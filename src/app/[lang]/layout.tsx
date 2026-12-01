import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Grandstander } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { dictionaries } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { isLocale, LOCALES } from "@/lib/types";
import "../globals.css";

const body = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600"],
});
const heading = Grandstander({
  variable: "--font-heading",
  subsets: ["latin", "vietnamese"],
});

export const viewport: Viewport = { themeColor: "#fffcf7" };

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = dictionaries[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${t.siteName} | ${t.tagline}`, template: `%s | ${t.siteName}` },
    description: t.metaDescription,
    alternates: { canonical: `/${lang}`, languages: { en: "/en", vi: "/vi" } },
    openGraph: {
      siteName: t.siteName,
      locale: lang === "vi" ? "vi_VN" : "en_US",
      type: "website",
      images: [{ url: "/brand/og.png", width: 1200, height: 630 }],
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${body.variable} ${heading.variable} antialiased`}>
      <body className="font-sans">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-4 pt-4 sm:px-6">
          <Link href={`/${lang}`} aria-label={dictionaries[lang].siteName}>
            <Image
              src="/brand/logo.png"
              alt="Bana Boardgame"
              width={900}
              height={420}
              priority
              className="h-16 w-auto sm:h-20"
              sizes="180px"
            />
          </Link>
          <LanguageSwitch lang={lang} />
        </header>
        <main className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
