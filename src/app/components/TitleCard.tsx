"use client";

import { PlayCircle, Star, X } from "lucide-react";
import { formatTime, type Playback } from "../data/playback";
import type { Movie } from "../data/movies";
import { Poster } from "./Poster";
import { SaveTitleButton } from "./SaveTitleButton";
import { UpcomingBadge } from "./UpcomingBadge";
import { WatchLink } from "./WatchLink";

export function TitleCard({ movie, featured = false, saved = false, position, onRemove }: {
  movie: Movie;
  featured?: boolean;
  saved?: boolean;
  position?: Playback;
  onRemove?: (movie: Movie) => void;
}) {
  const href = movie.type === "series" ? `/watch/series/${movie.id}` : `/watch/${movie.id}`;
  const sizes = `(min-width: 1600px) 280px, (min-width: 1024px) 20vw, (min-width: 768px) ${featured || saved ? 33 : 25}vw, 50vw`;
  const Heading = featured ? "h3" : "h2";
  return <div className="group relative overflow-hidden rounded-xl bg-card shadow-md motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:hover:scale-[1.02]">
    <WatchLink href={href} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary">
      <div className="relative aspect-[2/3] overflow-hidden bg-black">
        <Poster src={movie.poster_path} sizes={sizes}
          className={featured || saved ? "motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]" : ""} />
        {(featured || saved) && <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
          <PlayCircle className="mx-auto mb-4 size-9 text-primary sm:size-12" />
          <p className={`hidden text-sm text-white sm:line-clamp-3 ${position ? "mb-12" : "mb-2"}`}>{movie.overview}</p>
        </div>}
        <UpcomingBadge releaseDate={movie.release_date} kind={movie.type} className="absolute left-3 top-3 z-10" />
        {position && <span className="absolute bottom-2 left-2 rounded-lg bg-black/85 px-2 py-1 text-xs font-semibold text-white sm:px-3 sm:py-2 sm:text-sm">
          Resume <span className="hidden sm:inline">at </span>{formatTime(position.seconds)}
        </span>}
      </div>
      <div className={featured ? "p-2 sm:p-4" : "p-2 sm:p-3"}>
        <div className="flex h-11 items-center pr-12 sm:pr-13">
          <Heading className="min-w-0 break-words text-sm font-bold leading-tight max-sm:line-clamp-2 sm:truncate sm:text-base" title={movie.title}>{movie.title}</Heading>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-foreground/70">
          <span>{movie.release_date?.slice(0, 4) || "Date TBA"}</span>
          <span className="flex items-center gap-1 text-primary">
            <Star className="size-3 fill-current" aria-hidden="true" />
            {movie.has_rating === false || !Number.isFinite(movie.vote_average) ? "Unrated" : movie.vote_average.toFixed(1)}
          </span>
        </div>
      </div>
    </WatchLink>
    {onRemove && <button type="button" aria-label={`Remove ${movie.title} from History`} title="Remove from History"
      onClick={() => onRemove(movie)}
      className="absolute right-2 top-2 z-20 grid size-11 place-items-center rounded-full bg-black/80 text-white focus-visible:ring-2 focus-visible:ring-primary">
      <X size={18} />
    </button>}
    <div className={`absolute bottom-8 right-2 z-20 ${featured ? "sm:bottom-10 sm:right-4" : "sm:bottom-9 sm:right-3"}`}>
      <SaveTitleButton movie={movie} />
    </div>
  </div>;
}
