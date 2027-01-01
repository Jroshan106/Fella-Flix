"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Movie } from "../data/movies";
import { catalogGrid, featuredGrid, savedGrid } from "./CatalogSkeleton";
import { usePlayback } from "./usePlayback";
import { TitleCard } from "./TitleCard";

const spring = { type: "spring", stiffness: 340, damping: 28 } as const;

export function TitleGrid({ items, featured = false, saved = false, onRemove }: {
  items: Movie[];
  featured?: boolean;
  saved?: boolean;
  onRemove?: (movie: Movie) => void;
}) {
  const reduced = useReducedMotion();
  const playback = usePlayback();
  const positions = new Map(playback.map(entry => [String(entry.id), entry]));
  return <div className={saved ? savedGrid : featured ? featuredGrid : catalogGrid}>
    {items.map((movie, index) => (
      <motion.article key={`${movie.type}-${movie.id}`}
        initial={reduced ? false : { opacity: 0, y: 14 }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ ...spring, delay: (index % 5) * 0.035 }}
        whileHover={reduced ? undefined : { y: -4, transition: spring }}
        whileTap={reduced ? undefined : { scale: 0.985, transition: spring }}>
        <TitleCard movie={movie} featured={featured} saved={saved}
          position={movie.type === "movie" ? positions.get(String(movie.id)) : undefined}
          onRemove={onRemove} />
      </motion.article>
    ))}
  </div>;
}
