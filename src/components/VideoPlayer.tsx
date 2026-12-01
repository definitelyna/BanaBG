"use client";

import Image from "next/image";
import { useState } from "react";

/** Nothing loads from YouTube's player until the visitor presses play. */
export function VideoPlayer({ id, label }: { id: string; label: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="inked relative aspect-video overflow-hidden bg-bark">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={label}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={label} className="group absolute inset-0 size-full cursor-pointer">
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            fill
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
          <span className="absolute inset-0 m-auto grid size-20 place-items-center rounded-full border-2 border-bark bg-banana transition-transform group-hover:scale-105 motion-reduce:transition-none">
            <svg viewBox="0 0 24 24" className="ml-1 size-9 fill-bark" aria-hidden>
              <path d="M6 3.5v17L20.5 12z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
