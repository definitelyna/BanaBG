"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/types";

const NAMES: Record<Locale, string> = { vi: "Tiếng Việt", en: "English" };

export function LanguageSwitch({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav aria-label="Language / Ngôn ngữ" className="inked flex overflow-hidden bg-white text-sm font-semibold">
      {LOCALES.map((l) => {
        const href = pathname.replace(/^\/(vi|en)(?=\/|$)/, `/${l}`);
        return (
          <Link
            key={l}
            href={href}
            lang={l}
            hrefLang={l}
            aria-label={NAMES[l]}
            aria-current={l === lang ? "true" : undefined}
            className={`grid h-11 w-12 place-items-center ${l === lang ? "bg-banana" : "hover:bg-pulp"}`}
            onClick={(e) => {
              document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
              // Keep the active filters, which live in the query string.
              if (window.location.search && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
                e.preventDefault();
                router.push(href + window.location.search);
              }
            }}
          >
            {l.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
}
