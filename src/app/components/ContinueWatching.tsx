"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePlayback } from "./usePlayback";
import { Poster } from "./Poster";
import { WatchLink } from "./WatchLink";
import { Play, X } from "lucide-react";
import { formatTime, savePlayback } from "../data/playback";

export function ContinueWatching() {
  const items = usePlayback();
  const reduced = useReducedMotion();

  if (!items.length) return null;
  return <section className="mb-12" aria-labelledby="continue-heading">
    <h2 id="continue-heading" className="mb-5 border-l-4 border-primary pl-4 text-2xl font-bold md:text-3xl">
      Continue Watching
    </h2>
    <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-2 motion-safe:scroll-smooth lg:gap-6">
      {items.map((movie, index) => <motion.article key={movie.id}
        initial={reduced ? false : { opacity: 0, y: 12 }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 340, damping: 28, delay: (index % 5) * 0.035 }}
        whileHover={reduced ? undefined : { y: -4 }} whileTap={reduced ? undefined : { scale: 0.985 }}
        className="relative w-[70%] shrink-0 snap-start sm:w-[45%] md:w-1/4 lg:w-[18%]">
        <WatchLink href={`/watch/${movie.id}`} className="group block overflow-hidden rounded-xl bg-card focus-visible:ring-2 focus-visible:ring-primary">
          <div className="relative aspect-[2/3]">
            <Poster src={movie.poster_path} sizes="(min-width: 1024px) 20vw, (min-width: 768px) 25vw, (min-width: 640px) 45vw, 70vw" />
            {movie.duration && movie.duration > 0 && <div className="absolute inset-x-0 bottom-0 h-1 bg-black/60">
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
          onClick={() => savePlayback(movie, 0)}
          className="absolute right-2 top-2 grid size-11 place-items-center rounded-full bg-black/80 text-white focus-visible:ring-2 focus-visible:ring-primary">
          <X size={17} />
        </button>
      </motion.article>)}
    </div>
  </section>;
}
