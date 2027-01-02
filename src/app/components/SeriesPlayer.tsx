"use client";

import { useState } from "react";
import { WatchDropdown } from "./WatchDropdown";
import type { Movie, SeasonDetails } from "../data/movies";
import type { StreamingServer } from "../data/streaming";
import FellaPlayer from "./FellaPlayer";
import { useCatalog } from "./useCatalog";
import { CatalogStatus, WatchLoading } from "./CatalogStatus";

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
      <WatchDropdown id="season-dropdown" options={seasons.map(season => ({ value: season.season_number, label: season.name }))}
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
      <WatchDropdown label="Episode" id="episode-dropdown" options={episodes.map(item => ({ value: item.episode_number, label: `${item.episode_number}. ${item.name}` }))}
        selectedValue={episode.episode_number} onSelect={setEpisodeNumber} />
      {next && <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-background"
        onClick={() => setEpisodeNumber(next.episode_number)}>Next episode <i className="fa-solid fa-arrow-right" aria-hidden="true" /></button>}
    </div>
    <FellaPlayer key={`${id}-${season}-${episode.episode_number}`} id={id} title={`${title} — S${season} E${episode.episode_number}`}
      season={season} episode={episode.episode_number} server={server} onNext={onNext} />
  </>;
}
