"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Movie } from "./data/movies";
import { useCatalog } from "./components/useCatalog";
import { CatalogStatus } from "./components/CatalogStatus";
import { ArrowRight, Star, PlayCircle } from "lucide-react";
import Image from "next/image";
import { UpcomingBadge } from "./components/UpcomingBadge";
import { SaveTitleButton } from "./components/SaveTitleButton";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const MovieGrid = ({ title, items, viewAllLink }: { title: string, items: Movie[], viewAllLink?: string }) => (
  <div className="mb-12">
    <div className="flex items-center justify-between mb-6 border-l-4 border-primary pl-4">
      <h2 className="text-3xl font-bold text-foreground tracking-tight">{title}</h2>
      {viewAllLink && (
        <Link href={viewAllLink} className="text-primary font-semibold hover:underline text-sm mr-2">
          View All <ArrowRight aria-hidden="true" size={16} />
        </Link>
      )}
    </div>
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
    >
      {items.map((movie) => (
        <motion.div key={movie.id} variants={item} className="relative">
          <Link href={movie.type === "series" ? `/watch/series/${movie.id}` : `/watch/${movie.id}`} className="group block relative rounded-xl overflow-hidden bg-card shadow-md transition-all duration-500 hover:scale-[1.03] hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(143,186,150,0.4)] hover:ring-2 hover:ring-primary/50">
            <div className="aspect-[2/3] relative">
              <Image 
                src={movie.poster_path || "/images/no-poster.png"}
                alt={movie.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                onError={event => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.srcset = "";
                  event.currentTarget.src = "/images/no-poster.png";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <PlayCircle className="w-12 h-12 text-primary mx-auto mb-4 transform scale-50 group-hover:scale-100 transition-transform duration-300" />
                <p className="text-white text-sm line-clamp-3 mb-2">{movie.overview}</p>
              </div>
              <UpcomingBadge releaseDate={movie.release_date} kind={movie.type} className="absolute top-3 left-3 z-10" />
            </div>
            <div className="p-4 relative z-10 bg-card">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-card-foreground truncate" title={movie.title}>{movie.title}</h3>
                <SaveTitleButton movie={movie} />
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-card-foreground/70">{movie.release_date.split('-')[0]}</span>
                <div className="flex items-center text-primary">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  <span className="text-xs font-semibold">{movie.has_rating === false ? "Unrated" : movie.vote_average.toFixed(1)}</span>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  </div>
);

export default function Home() {
  const { data, error, loading, retry } = useCatalog<{ movies: Movie[]; series: Movie[] }>("/api/catalog?view=home");
  const movies = data?.movies ?? [];
  const series = data?.series ?? [];
  const sliderMovies = movies.filter(movie => movie.backdrop_path).slice(0, 5);

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (sliderMovies.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderMovies.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [sliderMovies.length]);

  if (loading || error) return <CatalogStatus error={error} retry={retry} />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      {sliderMovies.length > 0 && (
        <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden mb-12 shadow-2xl border border-primary/20 group">
          {sliderMovies.map((movie, index) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: index === currentSlide ? 1 : 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 z-0"
              style={{ pointerEvents: index === currentSlide ? 'auto' : 'none' }}
            >
              <Image src={movie.backdrop_path} alt={movie.title} fill priority={index === 0} className="object-cover transform scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-8 md:p-16 w-full md:w-2/3">
                <motion.h1 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: index === currentSlide ? 0 : 20, opacity: index === currentSlide ? 1 : 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-4xl md:text-6xl font-black text-white mb-4 drop-shadow-lg tracking-tighter"
                >
                  {movie.title}
                </motion.h1>
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: index === currentSlide ? 0 : 20, opacity: index === currentSlide ? 1 : 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center space-x-4 mb-4 text-white/90 font-medium"
                >
                  <span className="flex items-center text-primary"><Star className="w-5 h-5 mr-1 fill-current" /> {movie.vote_average.toFixed(1)}</span>
                  <span>{movie.release_date.split('-')[0]}</span>
                  <span className="px-2 py-1 bg-primary/20 text-primary border border-primary/30 rounded text-xs uppercase tracking-wider">{movie.type}</span>
                  <UpcomingBadge releaseDate={movie.release_date} kind={movie.type} />
                </motion.div>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: index === currentSlide ? 0 : 20, opacity: index === currentSlide ? 1 : 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-6"
                >
                  <Link href={`/watch/${movie.id}`} className="inline-flex items-center px-8 py-3 bg-primary text-background font-bold rounded-xl hover:bg-primary/90 hover:scale-105 transition-all shadow-lg shadow-primary/30">
                    <PlayCircle className="w-5 h-5 mr-2" /> Watch Now
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
          
          <div className="absolute bottom-6 right-6 z-10 flex space-x-2">
            {sliderMovies.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition-all ${idx === currentSlide ? 'bg-primary scale-125' : 'bg-white/30 hover:bg-white/50'}`}
              />
            ))}
          </div>
        </div>
      )}

      <MovieGrid title="Featured Movies" items={movies} viewAllLink="/movies" />
      <MovieGrid title="Featured Series" items={series} viewAllLink="/series" />
      
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8">
        <Link href="/movies" className="w-full sm:w-auto px-8 py-4 bg-primary text-background font-black rounded-full hover:bg-primary/90 hover:scale-105 transition-all shadow-lg shadow-primary/20 text-center">
          BROWSE MOVIES
        </Link>
        <Link href="/series" className="w-full sm:w-auto px-8 py-4 bg-card text-foreground font-black rounded-full border-2 border-primary/20 hover:border-primary/60 hover:scale-105 transition-all shadow-lg text-center">
          BROWSE SERIES
        </Link>
      </div>
    </div>
  );
}
