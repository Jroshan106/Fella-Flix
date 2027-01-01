"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Movie, SeasonDetails } from "../data/movies";
import type { StreamingServer } from "../data/streaming";
import FellaPlayer from "./FellaPlayer";
import { useCatalog } from "./useCatalog";
import { CatalogStatus, WatchLoading } from "./CatalogStatus";

type DropdownOption = { value: number; label: string };

export default function SeriesPlayer({ movie, server, onNext }: {
  movie: Movie; server: StreamingServer; onNext: () => void;
}) {
  const seasons = movie.seasons ?? [];
  const [seasonNumber, setSeasonNumber] = useState(() => seasons.find(season => season.season_number > 0)?.season_number ?? seasons[0]?.season_number ?? 1);
  const [episodeNumber, setEpisodeNumber] = useState(1);
  if (!seasons.length) return <p className="p-8 text-center">No episodes are available for this series yet.</p>;
  return <>
    <div className="mx-4 mb-3 flex flex-col gap-2 text-sm font-semibold md:mx-0 md:flex-row md:items-center md:gap-3">
      <span>Season</span>
      <EpisodeDropdown id="season-dropdown" options={seasons.map(season => ({ value: season.season_number, label: season.name }))}
        selectedValue={seasonNumber} onSelect={value => { setSeasonNumber(value); setEpisodeNumber(1); }} />
    </div>
    <SeasonPlayer key={`${movie.id}-${seasonNumber}`} id={String(movie.id)} title={movie.title} season={seasonNumber}
      episodeNumber={episodeNumber} setEpisodeNumber={setEpisodeNumber} server={server} onNext={onNext} />
  </>;
}

function SeasonPlayer({ id, title, season, episodeNumber, setEpisodeNumber, server, onNext }: {
  id: string; title: string; season: number; episodeNumber: number; setEpisodeNumber: (number: number) => void;
  server: StreamingServer; onNext: () => void;
}) {
  const { data, error, loading, retry } = useCatalog<{ season: SeasonDetails }>(`/api/catalog?kind=series&id=${id}&season=${season}`);
  if (loading) return <WatchLoading message="Loading episodes…" />;
  if (error) return <CatalogStatus error={error} retry={retry} />;
  const episodes = data?.season.episodes ?? [];
  const episode = episodes.find(item => item.episode_number === episodeNumber) ?? episodes[0];
  if (!episode) return <p className="p-8 text-center">No episodes are available in this season yet.</p>;
  const next = episodes[episodes.indexOf(episode) + 1];
  return <>
    <div className="mx-4 mb-4 flex flex-col gap-3 md:mx-0 md:flex-row md:items-end">
      <EpisodeDropdown label="Episode" id="episode-dropdown" options={episodes.map(item => ({ value: item.episode_number, label: `${item.episode_number}. ${item.name}` }))}
        selectedValue={episode.episode_number} onSelect={setEpisodeNumber} />
      {next && <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-background"
        onClick={() => setEpisodeNumber(next.episode_number)}>Next episode <ArrowRight size={16} aria-hidden="true" /></button>}
    </div>
    <FellaPlayer key={`${id}-${season}-${episode.episode_number}`} id={id} title={`${title} — S${season} E${episode.episode_number}`}
      season={season} episode={episode.episode_number} server={server} onNext={onNext} />
  </>;
}

function EpisodeDropdown({ label, id, options, selectedValue, onSelect }: {
  label?: string; id: string; options: DropdownOption[]; selectedValue: number; onSelect: (value: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const items = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedIndex = options.findIndex(option => option.value === selectedValue);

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

  const focusItem = (index: number) => items.current[Math.max(0, Math.min(index, options.length - 1))]?.focus();
  const selected = options[selectedIndex] ?? options[0];
  if (!selected) return null;

  return <div ref={root} className={`relative min-w-0 text-sm font-semibold ${label ? "md:flex-1" : "md:max-w-xs"}`}>
    {label && <span className="mb-2 block">{label}</span>}
    <button ref={button} id={id} type="button" aria-label={`${label ? `${label}: ` : ""}${selected.label}`} aria-haspopup="menu" aria-expanded={open}
      aria-controls={`${id}-menu`} onClick={() => setOpen(value => !value)}
      onKeyDown={event => {
        if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (!open) setOpen(true);
          requestAnimationFrame(() => focusItem(Math.max(0, selectedIndex)));
        }
      }}
      className={`inline-flex min-h-11 max-w-full items-center justify-between gap-3 rounded-lg border border-primary/30 bg-card px-4 py-3 text-left text-foreground shadow-sm hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary w-full ${label ? "" : "md:min-w-28"}`}>
      <span className="truncate">{selected.label}</span>
      <svg className={`size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    {open && <div id={`${id}-menu`} role="menu" aria-orientation="vertical" aria-labelledby={id}
      className="absolute left-0 top-full z-30 mt-2 max-h-[min(18rem,40dvh)] w-full overflow-y-auto overscroll-contain md:min-w-60 md:max-w-sm rounded-lg border border-primary/20 bg-card p-1 shadow-xl">
      <div className="space-y-0.5">
        {options.map((option, index) => <button key={option.value} ref={element => { items.current[index] = element; }}
          type="button" role="menuitemradio" aria-checked={option.value === selected.value}
          onClick={() => { onSelect(option.value); setOpen(false); button.current?.focus(); }}
          onKeyDown={event => {
            if (event.key === "ArrowDown") { event.preventDefault(); focusItem((index + 1) % options.length); }
            else if (event.key === "ArrowUp") { event.preventDefault(); focusItem((index - 1 + options.length) % options.length); }
            else if (event.key === "Home") { event.preventDefault(); focusItem(0); }
            else if (event.key === "End") { event.preventDefault(); focusItem(options.length - 1); }
          }}
          className={`flex min-h-11 w-full items-center wrap-anywhere rounded-lg px-3 py-2 text-left text-sm ${option.value === selected.value ? "bg-primary/15 text-primary" : "text-foreground hover:bg-primary/10 focus:bg-primary/10"}`}>
          {option.label}
        </button>)}
      </div>
    </div>}
  </div>;
}
