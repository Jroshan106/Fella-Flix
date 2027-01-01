"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { SavedTitle } from "@/app/data/saved-titles";
import { readSavedTitles, SAVED_TITLES_EVENT, writeSavedTitles } from "@/app/data/saved-titles";

export function SavedTitlesPage({ title, storageKey, removable = false }: { title: string; storageKey: string; removable?: boolean }) {
  const [items, setItems] = useState<SavedTitle[]>([]);
  useEffect(() => {
    const update = () => setItems(readSavedTitles(storageKey));
    update();
    window.addEventListener(SAVED_TITLES_EVENT, update);
    window.addEventListener("storage", update);
    return () => { window.removeEventListener(SAVED_TITLES_EVENT, update); window.removeEventListener("storage", update); };
  }, [storageKey]);

  const remove = (id: MovieId) => {
    const updated = items.filter(item => String(item.id) !== String(id));
    setItems(updated);
    writeSavedTitles(storageKey, updated);
  };

  return <section className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-8 lg:px-12 2xl:px-16">
    <h1 className="mb-7 text-3xl font-black">{title}</h1>
    {items.length ? <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5 lg:gap-6 2xl:grid-cols-6">
      {items.map(movie => <article key={`${movie.type}-${movie.id}`} className="overflow-hidden rounded-xl bg-card shadow">
        <Link href={movie.type === "series" ? `/watch/series/${movie.id}` : `/watch/${movie.id}`} className="block">
          <div className="relative aspect-[2/3] bg-black">
            <Image src={movie.poster_path || "/images/no-poster.png"} alt={movie.title} fill sizes="(max-width: 640px) 50vw, 16vw" loading="lazy" decoding="async" className="object-cover"
              onError={event => { event.currentTarget.onerror = null; event.currentTarget.srcset = ""; event.currentTarget.src = "/images/no-poster.png"; }} />
          </div>
          <h2 className="truncate p-3 font-semibold">{movie.title}</h2>
        </Link>
        {removable && <button onClick={() => remove(movie.id)} className="mx-3 mb-3 rounded-md border border-primary/30 px-3 py-2 text-xs hover:bg-primary/10">Remove</button>}
      </article>)}
    </div> : <p className="rounded-xl border border-primary/20 bg-card p-8 text-center text-foreground/70">Nothing saved here yet.</p>}
  </section>;
}

type MovieId = SavedTitle["id"];
