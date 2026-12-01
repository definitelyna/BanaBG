import { DIFFICULTIES, type Difficulty } from "@/lib/types";

/** Difficulty as one to three bananas. Decorative: always paired with a text label. */
export function Bananas({ level }: { level: Difficulty }) {
  const filled = DIFFICULTIES.indexOf(level) + 1;
  return (
    <span className="inline-flex" aria-hidden>
      {DIFFICULTIES.map((d, i) => (
        <svg key={d} viewBox="0 0 20 24" className={`h-5 w-auto ${i < filled ? "" : "opacity-25"}`}>
          <path
            d="M13.2 1.5 15.8 2.6C15.2 4.6 13.4 5.4 13 7.2C12.2 11.4 13.4 16.4 16.4 20.6C13.2 22.8 8.4 23 5.6 21.4C2.4 14.8 4 8.4 10.4 5.6C11.6 4.8 12.4 3.2 13.2 1.5Z"
            fill={i < filled ? "#E9BF67" : "none"}
            stroke="#59441E"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </span>
  );
}
