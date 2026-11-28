"use client";

import { useEffect, useRef, useState } from "react";
import type { Movie, SeasonDetails } from "../data/movies";
import type { StreamingServer } from "../data/streaming";
import FellaPlayer from "./FellaPlayer";
import { useCatalog } from "./useCatalog";
import { CatalogStatus } from "./CatalogStatus";

export default function SeriesPlayer({ movie, server, onNext }: {
  movie: Movie; server: StreamingServer; onNext: () => void;
}) {
  const seasons = movie.seasons ?? [];
  const [seasonNumber, setSeasonNumber] = useState(() => seasons.find(season => season.season_number > 0)?.season_number ?? seasons[0]?.season_number ?? 1);
  const [episodeNumber, setEpisodeNumber] = useState(1);
  if (!seasons.length) return <p className="p-8 text-center">No episodes are available for this series yet.</p>;
  return <>
    <label className="block mx-4 sm:mx-0 mb-3 text-sm font-semibold">Season
      <select aria-label="Season" value={seasonNumber} onChange={event => { setSeasonNumber(Number(event.target.value)); setEpisodeNumber(1); }}
        className="ml-3 min-h-11 max-w-[70%] rounded-lg border border-primary/30 bg-card p-3 text-foreground">
        {seasons.map(season => <option key={season.season_number} value={season.season_number}>{season.name}</option>)}
      </select>
    </label>
    <SeasonPlayer key={`${movie.id}-${seasonNumber}`} id={String(movie.id)} title={movie.title} season={seasonNumber}
      episodeNumber={episodeNumber} setEpisodeNumber={setEpisodeNumber} server={server} onNext={onNext} />
  </>;
}

function SeasonPlayer({ id, title, season, episodeNumber, setEpisodeNumber, server, onNext }: {
  id: string; title: string; season: number; episodeNumber: number; setEpisodeNumber: (number: number) => void;
  server: StreamingServer; onNext: () => void;
}) {
  const { data, error, loading, retry } = useCatalog<{ season: SeasonDetails }>(`/api/catalog?kind=series&id=${id}&season=${season}`);
  if (loading || error) return <CatalogStatus error={error} retry={retry} />;
  const episodes = data?.season.episodes ?? [];
  const episode = episodes.find(item => item.episode_number === episodeNumber) ?? episodes[0];
  if (!episode) return <p className="p-8 text-center">No episodes are available in this season yet.</p>;
  const next = episodes[episodes.indexOf(episode) + 1];
  return <>
    <div className="flex flex-wrap items-end gap-3 mx-4 sm:mx-0 mb-4">
      <EpisodeDropdown episodes={episodes} selectedEpisode={episode} onSelect={setEpisodeNumber} />
      {next && <button className="min-h-11 rounded-lg bg-primary px-4 py-3 text-background text-sm font-semibold" onClick={() => setEpisodeNumber(next.episode_number)}>Next episode <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=arrow_forward_ios" /></button>}
    </div>
      <FellaPlayer key={`${id}-${season}-${episode.episode_number}`} id={id} title={`${title} — S${season} E${episode.episode_number}`}
        season={season} episode={episode.episode_number} server={server} onNext={onNext} />
  </>;
}

function EpisodeDropdown({ episodes, selectedEpisode, onSelect }: {
  episodes: SeasonDetails["episodes"]; selectedEpisode: SeasonDetails["episodes"][number]; onSelect: (number: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const items = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const focusItem = (index: number) => items.current[Math.max(0, Math.min(index, episodes.length - 1))]?.focus();

  return <div ref={root} className="relative min-w-0 flex-1 text-sm font-semibold">
    <span className="block mb-2">Episode</span>
    <button ref={button} id="episode-dropdown" type="button" aria-haspopup="menu" aria-expanded={open}
      aria-controls="episode-dropdown-menu" onClick={() => setOpen(value => !value)}
      onKeyDown={event => {
        if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (!open) setOpen(true);
          requestAnimationFrame(() => focusItem(episodes.findIndex(item => item.episode_number === selectedEpisode.episode_number)));
        }
      }}
      className="inline-flex w-full min-h-11 items-center justify-between gap-3 rounded-lg border border-primary/30 bg-card px-4 py-3 text-left text-foreground shadow-sm hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
      <span className="truncate">{selectedEpisode.episode_number}. {selectedEpisode.name}</span>
      <svg className={`size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    {open && <div id="episode-dropdown-menu" role="menu" aria-orientation="vertical" aria-labelledby="episode-dropdown"
      className="absolute left-0 right-0 top-full z-30 mt-2 max-h-72 min-w-60 overflow-y-auto rounded-lg border border-primary/20 bg-card p-1 shadow-xl">
      <div className="space-y-0.5">
        {episodes.map((item, index) => <button key={item.episode_number} ref={element => { items.current[index] = element; }}
          type="button" role="menuitemradio" aria-checked={item.episode_number === selectedEpisode.episode_number}
          onClick={() => { onSelect(item.episode_number); setOpen(false); button.current?.focus(); }}
          onKeyDown={event => {
            if (event.key === "ArrowDown") { event.preventDefault(); focusItem((index + 1) % episodes.length); }
            else if (event.key === "ArrowUp") { event.preventDefault(); focusItem((index - 1 + episodes.length) % episodes.length); }
            else if (event.key === "Home") { event.preventDefault(); focusItem(0); }
            else if (event.key === "End") { event.preventDefault(); focusItem(episodes.length - 1); }
          }}
          className={`flex min-h-10 w-full items-center rounded-lg px-3 py-2 text-left text-sm ${item.episode_number === selectedEpisode.episode_number ? "bg-primary/15 text-primary" : "text-foreground hover:bg-primary/10 focus:bg-primary/10"}`}>
          {item.episode_number}. {item.name}
        </button>)}
      </div>
    </div>}
  </div>;
}
