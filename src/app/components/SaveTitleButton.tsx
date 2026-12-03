"use client";

import { Bookmark } from "lucide-react";
import { useEffect, useState } from "react";
import type { Movie } from "@/app/data/movies";
import { readSavedTitles, SAVED_TITLES_EVENT, saveToWatchLater, WATCH_LATER_KEY } from "@/app/data/saved-titles";

export function SaveTitleButton({ movie }: { movie: Movie }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const update = () => setSaved(readSavedTitles(WATCH_LATER_KEY).some(item => String(item.id) === String(movie.id)));
    update();
    window.addEventListener(SAVED_TITLES_EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(SAVED_TITLES_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, [movie.id]);

  return <button type="button" aria-pressed={saved} aria-label={saved ? `Remove ${movie.title} from Watch Later` : `Save ${movie.title} to Watch Later`}
    onClick={() => {
      saveToWatchLater(movie);
      setSaved(readSavedTitles(WATCH_LATER_KEY).some(item => String(item.id) === String(movie.id)));
    }}
    title={saved ? "Remove from Watch Later" : "Save to Watch Later"}
    className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-background/90 text-foreground shadow hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary">
    <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
  </button>;
}
