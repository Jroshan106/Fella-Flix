"use client";

import { PlayCircle, Star } from "lucide-react";
import type { Movie } from "../data/movies";
import { Poster } from "./Poster";
import { SaveTitleButton } from "./SaveTitleButton";
import { UpcomingBadge } from "./UpcomingBadge";
import { WatchLink } from "./WatchLink";

export function TitleCard({ movie, featured = false }: { movie: Movie; featured?: boolean }) {
  const href = movie.type === "series" ? `/watch/series/${movie.id}` : `/watch/${movie.id}`;
  const sizes = `(min-width: 1600px) 280px, (min-width: 1024px) 20vw, (min-width: 768px) ${featured ? 33 : 25}vw, (min-width: 640px) 50vw, 100vw`;
  const Heading = featured ? "h3" : "h2";
  return <div className="group relative overflow-hidden rounded-xl bg-card shadow-md motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:hover:scale-[1.02]">
    <WatchLink href={href} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary">
      <div className="relative aspect-[2/3] overflow-hidden bg-black">
        <Poster src={movie.poster_path} sizes={sizes}
          className={featured ? "motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]" : ""} />
        {featured && <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
          <PlayCircle className="mx-auto mb-4 size-12 text-primary" />
          <p className="mb-2 line-clamp-3 text-sm text-white">{movie.overview}</p>
        </div>}
        <UpcomingBadge releaseDate={movie.release_date} kind={movie.type} className="absolute left-3 top-3 z-10" />
      </div>
      <div className={featured ? "p-4" : "p-3"}>
        <div className="flex h-11 items-center pr-13">
          <Heading className="truncate font-bold" title={movie.title}>{movie.title}</Heading>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-foreground/70">
          <span>{movie.release_date.slice(0, 4) || "Date TBA"}</span>
          <span className="flex items-center gap-1 text-primary">
            <Star className="size-3 fill-current" aria-hidden="true" />
            {movie.has_rating === false ? "Unrated" : movie.vote_average.toFixed(1)}
          </span>
        </div>
      </div>
    </WatchLink>
    <div className={`absolute z-20 ${featured ? "bottom-10 right-4" : "bottom-9 right-3"}`}>
      <SaveTitleButton movie={movie} />
    </div>
  </div>;
}
