"use client";

import { Bookmark } from "lucide-react";
import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Movie } from "@/app/data/movies";
import { readSavedTitles, SAVED_TITLES_EVENT, saveToWatchLater, WATCH_LATER_KEY } from "@/app/data/saved-titles";

const listeners = new Set<() => void>();
let savedKeys: Set<string> | undefined;

function refresh() {
  savedKeys = undefined;
  listeners.forEach(notify => notify());
}

function subscribe(notify: () => void) {
  if (!listeners.size) {
    window.addEventListener(SAVED_TITLES_EVENT, refresh);
    window.addEventListener("storage", refresh);
  }
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
    if (!listeners.size) {
      window.removeEventListener(SAVED_TITLES_EVENT, refresh);
      window.removeEventListener("storage", refresh);
      savedKeys = undefined;
    }
  };
}

export function SaveTitleButton({ movie }: { movie: Movie }) {
  const reduceMotion = useReducedMotion() ?? false;
  const saved = useSyncExternalStore(subscribe, () => {
    savedKeys ??= new Set(readSavedTitles(WATCH_LATER_KEY).map(item => `${item.type}:${item.id}`));
    return savedKeys.has(`${movie.type}:${movie.id}`);
  }, () => false);

  return <motion.button type="button" aria-pressed={saved} aria-label={saved ? `Remove ${movie.title} from Watch Later` : `Save ${movie.title} to Watch Later`}
    onClick={() => saveToWatchLater(movie)}
    title={saved ? "Remove from Watch Later" : "Save to Watch Later"}
    whileHover={reduceMotion ? undefined : { scale: 1.08, y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.92 }}
    transition={{ type: "spring", stiffness: 420, damping: 24 }}
    className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-background/90 text-foreground shadow hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary">
    <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
  </motion.button>;
}
