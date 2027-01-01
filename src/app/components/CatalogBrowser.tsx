"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { WatchLink } from "./WatchLink";
import Image from "next/image";
import type { CatalogPage } from "@/app/data/movies";
import { useCatalog } from "./useCatalog";
import { CatalogStatus } from "./CatalogStatus";
import { CatalogSkeleton, catalogGrid } from "./CatalogSkeleton";
import { GenreDropdown } from "./GenreDropdown";
import { Pagination } from "./Pagination";
import { UpcomingBadge } from "./UpcomingBadge";
import { SaveTitleButton } from "./SaveTitleButton";

export default function CatalogBrowser({ kind = "movie", initialQuery = "", initialGenreIds = [] }: {
  kind?: "movie" | "series"; initialQuery?: string; initialGenreIds?: string[];
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const [query, setQuery] = useState(initialQuery);
  const [page, setPage] = useState(1);
  const [selectedGenreIds, setSelectedGenreIds] = useState(initialGenreIds);
  const genres = useCatalog<{ genres: { id: number; name: string }[]; provider: string }>(`/api/catalog?view=genres&kind=${kind}`);
  const genreList = genres.data?.genres ?? [];
  const selectedGenres = genreList.filter(genre => selectedGenreIds.includes(String(genre.id))).map(genre => genre.name);
  const params = new URLSearchParams({ kind, page: String(page) });
  if (query.trim()) params.set("q", query.trim());
  else if (selectedGenreIds.length) params.set("genres", selectedGenreIds.join(","));
  const { data, error, loading, retry } = useCatalog<CatalogPage>(`/api/catalog?${params}`);

  return <div className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-8 lg:px-12 2xl:px-16">
    <div className="mb-6 flex flex-col gap-4 md:mb-8 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-6">
      <div className="border-l-4 border-primary pl-4">
        <h1 className="text-3xl font-black md:text-4xl">{kind === "series" ? "Series" : initialQuery ? "Search Results" : "Movies"}</h1>
        <p className="mt-2 text-foreground/70">{kind === "series" ? "Discover and search TV series on TMDB" : "Discover and search movies on TMDB"}</p>
      </div>
      <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
        {!query.trim() && genreList.length > 0 && <GenreDropdown allGenres={genreList.map(genre => genre.name)}
          selectedGenres={selectedGenres} onChange={value => { setSelectedGenreIds(genreList.filter(genre => value.includes(genre.name)).map(genre => String(genre.id))); setPage(1); }} />}
        {<input aria-label={kind === "series" ? "Search series" : "Search movies"} placeholder={kind === "series" ? "Search series…" : "Search movies…"}
          value={query} maxLength={200} onChange={event => { setQuery(event.target.value); setSelectedGenreIds([]); setPage(1); }}
          className="min-h-11 w-full min-w-0 rounded-xl border border-primary/30 bg-card px-4 py-3 text-base text-foreground md:w-auto" />}
      </div>
    </div>
    {loading ? <CatalogSkeleton /> : error ? <CatalogStatus error={error} retry={retry} /> : <>
      <p className="mb-5 text-sm text-foreground/60">{data?.total_results.toLocaleString()} results</p>
      {data?.results.length ? <motion.div className={catalogGrid}
        initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.06 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: reduceMotion ? 0 : 0.035 } } }}>
        {data.results.map(movie => <motion.article key={movie.id} className="relative"
          variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 14 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 28 } } }}
          whileHover={reduceMotion ? undefined : { y: -4 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }} transition={{ type: "spring", stiffness: 360, damping: 28 }}>
        <WatchLink href={movie.type === "series" ? `/watch/series/${movie.id}` : `/watch/${movie.id}`}
          className="group block rounded-xl overflow-hidden bg-card shadow-md transition-transform duration-300 ease-out hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <div className="aspect-[2/3] relative bg-black">
            <Image src={movie.poster_path || "/images/no-poster.png"} alt={movie.title} fill
              sizes="(min-width: 1600px) 280px, (min-width: 1024px) 20vw, (min-width: 768px) 25vw, (min-width: 640px) 50vw, 100vw" loading="lazy" decoding="async" className="object-cover"
              onError={event => {
                event.currentTarget.onerror = null;
                event.currentTarget.srcset = "";
                event.currentTarget.src = "/images/no-poster.png";
              }} />
            <UpcomingBadge releaseDate={movie.release_date} kind={movie.type} className="absolute top-2 left-2 z-10" />
          </div>
          <div className="p-3">
            <div className="flex h-11 items-center pr-13">
              <h2 className="font-bold truncate" title={movie.title}>{movie.title}</h2>
            </div>
            <div className="flex justify-between mt-2 text-xs text-foreground/70">
              <span>{movie.release_date.slice(0, 4) || "Date TBA"}</span><span>{movie.has_rating === false ? "Unrated" : `★ ${movie.vote_average.toFixed(1)}`}</span>
            </div>
          </div>
        </WatchLink>
        <div className="absolute bottom-9 right-3 z-20"><SaveTitleButton movie={movie} /></div>
        </motion.article>)}
      </motion.div> : <div className="flex flex-col items-center py-10 text-center">
        <Image src="/images/no-results-light.jpg" alt="No results. Search something else." width={350} height={350} className="no-results-light max-h-80 max-w-full w-auto object-contain" />
        <Image src="/images/no-results.jpg" alt="No results. Search something else." width={350} height={350} className="no-results-dark max-h-80 max-w-full w-auto object-contain" />
        <p className="mt-4 text-foreground/60">No titles found. Try another search or genre.</p>
      </div>}
      <Pagination currentPage={page} totalPages={data?.total_pages ?? 0} onPageChange={setPage} />
    </>}
  </div>;
}
