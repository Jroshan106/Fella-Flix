"use client";

import { useState } from "react";
import { TitleGrid } from "./TitleGrid";
import Image from "next/image";
import type { CatalogPage } from "@/app/data/movies";
import { useCatalog } from "./useCatalog";
import { CatalogStatus } from "./CatalogStatus";
import { CatalogSkeleton } from "./CatalogSkeleton";
import { GenreDropdown } from "./GenreDropdown";
import { Pagination } from "./Pagination";

export default function CatalogBrowser({ kind = "movie", initialQuery = "", initialGenreIds = [] }: {
  kind?: "movie" | "series"; initialQuery?: string; initialGenreIds?: string[];
}) {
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
        <h1 className="text-3xl font-black md:text-4xl">{kind === "series" ? "Series & Animes" : initialQuery ? "Search Results" : "Movies"}</h1>
        <p className="mt-2 text-foreground/70">{kind === "series" ? "Discover and search TV series & Animes" : "Discover and search movies"}</p>
      </div>
      <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
        {!query.trim() && genreList.length > 0 && <GenreDropdown allGenres={genreList.map(genre => genre.name)}
          selectedGenres={selectedGenres} onChange={value => { setSelectedGenreIds(genreList.filter(genre => value.includes(genre.name)).map(genre => String(genre.id))); setPage(1); }} />}
        <input aria-label={kind === "series" ? "Search series" : "Search movies"} placeholder={kind === "series" ? "Search series…" : "Search movies…"}
          value={query} maxLength={200} onChange={event => { setQuery(event.target.value); setSelectedGenreIds([]); setPage(1); }}
          className="min-h-11 w-full min-w-0 rounded-xl border border-primary/30 bg-card px-4 py-3 text-base text-foreground md:w-auto" />
      </div>
    </div>
    {loading ? <CatalogSkeleton /> : error ? <CatalogStatus error={error} retry={retry} /> : <>
      <p className="mb-5 text-sm text-foreground/60">{data?.total_results.toLocaleString()} results</p>
      {data?.results.length ? <TitleGrid items={data.results} /> : <div className="flex flex-col items-center py-10 text-center">
        <Image src="/images/no-results-light.jpg" alt="No results. Search something else." width={350} height={350} className="no-results-light max-h-80 max-w-full w-auto object-contain" />
        <Image src="/images/no-results.jpg" alt="No results. Search something else." width={350} height={350} className="no-results-dark max-h-80 max-w-full w-auto object-contain" />
        <p className="mt-4 text-foreground/60">No titles found. Try another search or genre.</p>
      </div>}
      <Pagination currentPage={page} totalPages={data?.total_pages ?? 0} onPageChange={setPage} />
    </>}
  </div>;
}
