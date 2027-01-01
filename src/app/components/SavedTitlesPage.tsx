"use client";

import { Poster } from "./Poster";
import { WatchLink } from "./WatchLink";
import { SavedTitlesSkeleton, savedGrid } from "./CatalogSkeleton";
import { useEffect, useState } from "react";
import type { SavedTitle } from "@/app/data/saved-titles";
import { readSavedTitles, sameTitle, SAVED_TITLES_EVENT, writeSavedTitles } from "@/app/data/saved-titles";

export function SavedTitlesPage({ title, storageKey, removable = false }: { title: string; storageKey: string; removable?: boolean }) {
  const [items, setItems] = useState<SavedTitle[] | null>(null);
  useEffect(() => {
    const update = () => setItems(readSavedTitles(storageKey));
    update();
    window.addEventListener(SAVED_TITLES_EVENT, update);
    window.addEventListener("storage", update);
    return () => { window.removeEventListener(SAVED_TITLES_EVENT, update); window.removeEventListener("storage", update); };
  }, [storageKey]);

  const remove = (movie: SavedTitle) => {
    if (!items) return;
    const updated = items.filter(item => !sameTitle(item, movie));
    writeSavedTitles(storageKey, updated);
  };

  return <section className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-8 lg:px-12 2xl:px-16">
    <h1 className="mb-7 text-3xl font-black">{title}</h1>
    {!items ? <SavedTitlesSkeleton /> : items.length ? <div className={savedGrid}>
      {items.map(movie => <article key={`${movie.type}-${movie.id}`} className="overflow-hidden rounded-xl bg-card shadow">
        <WatchLink href={movie.type === "series" ? `/watch/series/${movie.id}` : `/watch/${movie.id}`} className="block">
          <div className="relative aspect-[2/3] bg-black">
            <Poster src={movie.poster_path} sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw" />
          </div>
          <h2 className="truncate p-3 font-semibold">{movie.title}</h2>
        </WatchLink>
        {removable && <button onClick={() => remove(movie)} aria-label={`Remove ${movie.title}`} className="mx-3 mb-3 min-h-11 min-w-11 rounded-md border border-primary/30 px-3 py-2 text-xs hover:bg-primary/10">Remove</button>}
      </article>)}
    </div> : <p className="rounded-xl border border-primary/20 bg-card p-8 text-center text-foreground/70">Nothing saved here yet.</p>}
  </section>;
}

