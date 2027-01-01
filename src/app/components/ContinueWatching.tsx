"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { WatchLink } from "./WatchLink";
import { Play, X } from "lucide-react";
import { formatTime, readPlayback, savePlayback, type Playback } from "../data/playback";

export function ContinueWatching() {
  const [items, setItems] = useState<Playback[]>([]);
  useEffect(() => {
    const refresh = () => setItems(readPlayback());
    refresh();
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  if (!items.length) return null;
  return <section className="mb-12" aria-labelledby="continue-heading">
    <h2 id="continue-heading" className="mb-5 border-l-4 border-primary pl-4 text-2xl font-bold md:text-3xl">
      Continue Watching
    </h2>
    <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-2 motion-safe:scroll-smooth lg:gap-6">
      {items.map(movie => <article key={movie.id} className="relative w-[70%] shrink-0 snap-start sm:w-[45%] md:w-1/4 lg:w-[18%]">
        <WatchLink href={`/watch/${movie.id}?resume=1`} className="group block overflow-hidden rounded-xl bg-card focus-visible:ring-2 focus-visible:ring-primary">
          <div className="relative aspect-[2/3]">
            <Image src={movie.poster_path || "/images/no-poster.png"} alt="" fill sizes="(min-width: 1024px) 20vw, 45vw"
              className="object-cover" onError={event => {
                event.currentTarget.srcset = "";
                event.currentTarget.src = "/images/no-poster.png";
              }} />
            {movie.duration && <div className="absolute inset-x-0 bottom-0 h-1 bg-black/60">
              <div className="h-full bg-primary" style={{ width: `${Math.min(100, movie.seconds / movie.duration * 100)}%` }} />
            </div>}
          </div>
          <div className="p-3">
            <h3 className="truncate font-bold">{movie.title}</h3>
            <span className="mt-1 flex flex-wrap items-center gap-2 text-sm text-primary">
              <Play size={14} fill="currentColor" /> Resume at {formatTime(movie.seconds)}
            </span>
          </div>
        </WatchLink>
        <button type="button" aria-label={`Remove ${movie.title} from Continue Watching`}
          onClick={() => { savePlayback(movie, 0); setItems(readPlayback()); }}
          className="absolute right-2 top-2 grid size-11 place-items-center rounded-full bg-black/80 text-white focus-visible:ring-2 focus-visible:ring-primary">
          <X size={17} />
        </button>
      </article>)}
    </div>
  </section>;
}
