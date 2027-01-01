"use client";

import { TitleGrid } from "./TitleGrid";
import { SavedTitlesSkeleton } from "./CatalogSkeleton";
import type { Movie } from "../data/movies";
import { useEffect, useState } from "react";
import type { SavedTitle } from "@/app/data/saved-titles";
import { HISTORY_KEY, readSavedTitles, sameTitle, SAVED_TITLES_EVENT, writeSavedTitles } from "@/app/data/saved-titles";

export function SavedTitlesPage({ title, storageKey, removable = false }: { title: string; storageKey: string; removable?: boolean }) {
  const [items, setItems] = useState<SavedTitle[] | null>(null);
  useEffect(() => {
    const update = () => setItems(readSavedTitles(storageKey));
    update();
    window.addEventListener(SAVED_TITLES_EVENT, update);
    window.addEventListener("storage", update);
    window.addEventListener("pageshow", update);
    return () => {
      window.removeEventListener(SAVED_TITLES_EVENT, update);
      window.removeEventListener("storage", update);
      window.removeEventListener("pageshow", update);
    };
  }, [storageKey]);

  const remove = (movie: Movie) => {
    if (!items) return;
    const updated = items.filter(item => !sameTitle(item, movie));
    writeSavedTitles(storageKey, updated);
  };

  return <section className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-8 lg:px-12 2xl:px-16">
    <h1 className="mb-7 text-3xl font-black">{title}</h1>
    {!items ? <SavedTitlesSkeleton /> : items.length ?
      <TitleGrid items={items} saved onRemove={removable && storageKey === HISTORY_KEY ? remove : undefined} /> :
      <p className="rounded-xl border border-primary/20 bg-card p-8 text-center text-foreground/70">Nothing saved here yet.</p>}
  </section>;
}

