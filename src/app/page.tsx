"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Movie } from "./data/movies";
import { useCatalog } from "./components/useCatalog";
import { CatalogStatus } from "./components/CatalogStatus";
import { HomeSkeleton } from "./components/CatalogSkeleton";
import { ArrowRight, Star, PlayCircle } from "lucide-react";
import Image from "next/image";
import { UpcomingBadge } from "./components/UpcomingBadge";
import { TitleGrid } from "./components/TitleGrid";
import { ContinueWatching } from "./components/ContinueWatching";
import { WatchLink } from "./components/WatchLink";

const MovieGrid = ({ title, items, viewAllLink }: { title: string, items: Movie[], viewAllLink?: string }) => (
  <div className="mb-12">
    <div className="mb-6 flex items-center justify-between gap-2 border-l-4 border-primary pl-3 md:pl-4">
      <h2 className="text-2xl font-bold text-foreground tracking-tight md:text-3xl">{title}</h2>
      {viewAllLink && (
        <Link href={viewAllLink} className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline">
          View All <ArrowRight aria-hidden="true" size={16} />
        </Link>
      )}
    </div>
    <TitleGrid items={items} featured />
  </div>
);

function FeaturedBanner({ movies, reduceMotion }: { movies: Movie[]; reduceMotion: boolean }) {
  const sliderMovies = useMemo(() => movies.filter(movie => movie.backdrop_path).slice(0, 5), [movies]);

  const [currentSlide, setCurrentSlide] = useState(0);
  const banner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion || sliderMovies.length < 2) return;
    const timer = setInterval(() => {
      if (banner.current?.querySelector('[role="status"]')) return;
      setCurrentSlide((prev) => (prev + 1) % sliderMovies.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [sliderMovies.length, reduceMotion]);

  if (!sliderMovies.length) return null;
  return (
    <div ref={banner} className="relative w-full aspect-[4/5] min-h-80 sm:aspect-video md:aspect-auto md:min-h-[31.25rem] lg:min-h-[37.5rem] rounded-3xl overflow-hidden mb-12 shadow-2xl border border-primary/20 group">
      {sliderMovies.map((movie, index) => (
        <motion.div
          key={movie.id}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: index === currentSlide ? 1 : 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
          className="absolute inset-0 z-0" aria-hidden={index !== currentSlide} inert={index !== currentSlide}
          style={{ pointerEvents: index === currentSlide ? 'auto' : 'none' }}
        >
          <Image src={movie.backdrop_path} alt={movie.title} fill sizes="100vw" fetchPriority={index === 0 ? "high" : "auto"} loading={index === 0 ? "eager" : "lazy"} decoding="async" className="object-cover transform scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 w-full p-4 pb-16 md:w-2/3 md:p-10 lg:p-16">
            <motion.h1 
              initial={reduceMotion ? false : { y: 20, opacity: 0 }}
              animate={{ y: index === currentSlide ? 0 : 20, opacity: index === currentSlide ? 1 : 0 }}
              transition={reduceMotion ? { duration: 0 } : { delay: 0.2 }}
              className="line-clamp-3 break-words text-3xl font-black leading-tight text-white mb-3 drop-shadow-lg tracking-tighter md:text-5xl lg:text-6xl"
            >
              {movie.title}
            </motion.h1>
            <motion.div 
              initial={reduceMotion ? false : { y: 20, opacity: 0 }}
              animate={{ y: index === currentSlide ? 0 : 20, opacity: index === currentSlide ? 1 : 0 }}
              transition={reduceMotion ? { duration: 0 } : { delay: 0.3 }}
              className="flex flex-wrap items-center gap-2 text-sm text-white/90 font-medium md:gap-4 md:text-base"
            >
              <span className="flex items-center text-primary"><Star className="w-5 h-5 mr-1 fill-current" /> {movie.vote_average.toFixed(1)}</span>
              <span>{movie.release_date.split('-')[0]}</span>
              <span className="px-2 py-1 bg-primary/20 text-primary border border-primary/30 rounded text-xs uppercase tracking-wider">{movie.type}</span>
              <UpcomingBadge releaseDate={movie.release_date} kind={movie.type} />
            </motion.div>
            <motion.div
              initial={reduceMotion ? false : { y: 20, opacity: 0 }}
              animate={{ y: index === currentSlide ? 0 : 20, opacity: index === currentSlide ? 1 : 0 }}
              transition={reduceMotion ? { duration: 0 } : { delay: 0.4 }}
              className="mt-4 md:mt-6"
            >
              <WatchLink inline href={`/watch/${movie.id}`} className="inline-flex items-center px-8 py-3 bg-primary text-background font-bold rounded-xl hover:bg-primary/90 hover:scale-105 transition-all shadow-lg shadow-primary/30">
                <PlayCircle className="w-5 h-5 mr-2" /> Watch Now
              </WatchLink>
            </motion.div>
          </div>
        </motion.div>
      ))}
      
      <div className="absolute inset-x-0 bottom-2 z-10 flex justify-center md:left-auto md:right-4">
        {sliderMovies.map((_, idx) => (
          <button 
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Show slide ${idx + 1}`}
            aria-pressed={idx === currentSlide}
            className="grid size-11 place-items-center rounded-full focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className={`size-2 rounded-full ${idx === currentSlide ? "bg-primary scale-125" : "bg-white/40"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion() ?? false;
  const { data, error, loading, retry } = useCatalog<{ movies: Movie[]; series: Movie[] }>("/api/catalog?view=home");
  const movies = data?.movies ?? [];
  const series = data?.series ?? [];
  return (
    <div className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-8 lg:px-12 2xl:px-16">
      {!loading && !error && <FeaturedBanner movies={movies} reduceMotion={reduceMotion} />}
      <ContinueWatching />
      {loading ? <HomeSkeleton /> : error ? <CatalogStatus error={error} retry={retry} /> : <>
        <MovieGrid title="Featured Movies" items={movies} viewAllLink="/movies" />
        <MovieGrid title="Featured Series" items={series} viewAllLink="/series" />
      </>}
      
      <div className="flex flex-col md:flex-row justify-center items-center gap-4 mt-8">
        <Link href="/movies" className="w-full md:w-auto px-8 py-4 bg-primary text-background font-black rounded-full hover:bg-primary/90 hover:scale-105 transition-all shadow-lg shadow-primary/20 text-center">
          BROWSE MOVIES
        </Link>
        <Link href="/series" className="w-full md:w-auto px-8 py-4 bg-card text-foreground font-black rounded-full border-2 border-primary/20 hover:border-primary/60 hover:scale-105 transition-all shadow-lg text-center">
          BROWSE SERIES
        </Link>
      </div>
    </div>
  );
}
