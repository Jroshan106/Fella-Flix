"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Search, Home, Film, Tv, History, Bookmark } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const showSearch = pathname === "/" || pathname === "/history" || pathname === "/watch-later";

  useEffect(() => setMounted(true), []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <>
      {/* DESKTOP NAVBAR (Hidden on mobile) */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="hidden md:block fixed w-full z-50 top-0 border-b border-primary/20 bg-background/80 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center space-x-2 group">
              {mounted ? (
                <img 
                  src={theme === 'dark' ? '/images/dark_logo.png' : '/images/light_logo.png'} 
                  alt="FellaFLIX" 
                  className="h-12 w-auto max-w-40 object-contain lg:max-w-none transform group-hover:scale-105 transition-transform"
                />
              ) : (
                <div className="h-12 w-40 bg-foreground/10 animate-pulse rounded-md"></div>
              )}
            </Link>
            
            <div className="ml-4 flex min-w-0 flex-1 items-center justify-end gap-3 lg:ml-6 lg:gap-5">
              {showSearch && <form onSubmit={handleSearch} className="relative flex min-w-0 flex-1 justify-center">
                <div className="relative w-full max-w-xs">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-foreground/40" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search movies and series..."
                    className="block min-h-11 w-full pl-9 pr-3 py-1.5 border border-primary/30 rounded-full bg-card text-sm text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all shadow-inner"
                  />
                </div>
              </form>}
              <div className="flex shrink-0 items-center justify-end gap-2 lg:gap-5">
              <Link href="/" className={`inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-medium transition-colors ${pathname === '/' ? 'text-primary font-bold' : 'text-foreground hover:text-primary'}`}>Home</Link>
              <Link href="/movies" className={`inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-medium transition-colors ${pathname === '/movies' ? 'text-primary font-bold' : 'text-foreground hover:text-primary'}`}>Movies</Link>
              <Link href="/series" className={`inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-medium transition-colors ${pathname === '/series' ? 'text-primary font-bold' : 'text-foreground hover:text-primary'}`}>Series</Link>
              <Link href="/history" className={`inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-medium transition-colors ${pathname === '/history' ? 'text-primary font-bold' : 'text-foreground hover:text-primary'}`}>History</Link>
              <Link href="/watch-later" className={`inline-flex min-h-11 min-w-11 items-center justify-center text-sm font-medium whitespace-nowrap transition-colors ${pathname === '/watch-later' ? 'text-primary font-bold' : 'text-foreground hover:text-primary'}`}>Watch Later</Link>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE TOP HEADER (Logo + Search) */}
      <div data-mobile-search={showSearch || undefined} className="md:hidden fixed top-0 w-full z-40 bg-background/90 backdrop-blur-lg border-b border-primary/20 px-4 py-3 shadow-sm">
        <div className="flex justify-between items-center gap-3">
          <Link href="/" className="flex min-h-11 min-w-0 items-center">
            {mounted ? (
              <img 
                src={theme === 'dark' ? '/images/dark_logo.png' : '/images/light_logo.png'} 
                alt="FellaFLIX" 
                className="h-10 w-auto max-w-full object-contain"
              />
            ) : (
              <div className="h-10 w-32 bg-foreground/10 animate-pulse rounded-md"></div>
            )}
          </Link>
          <ThemeToggle />
        </div>
        {showSearch && <form onSubmit={handleSearch} className="relative mt-3 w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-foreground/40" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search movies and series..."
              className="block min-h-11 w-full pl-10 pr-3 py-2.5 border border-primary/30 rounded-xl bg-card text-base text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all shadow-inner"
            />
        </form>}
      </div>

      {/* MOBILE FLOATING BOTTOM APP-NAV */}
      <motion.nav aria-label="Main navigation"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="md:hidden fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 right-3 z-50"
      >
        <div className="bg-card/90 backdrop-blur-xl border border-primary/30 rounded-2xl p-1 grid grid-cols-5 gap-1 items-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] shadow-primary/20">
          <Link href="/" className={`flex flex-col items-center justify-center min-w-0 h-12 rounded-xl transition-all ${pathname === '/' ? 'bg-primary/20 text-primary' : 'text-foreground/60 hover:text-primary hover:bg-primary/5'}`}>
            <Home className={`w-5 h-5 mb-1 ${pathname === '/' ? 'fill-primary/20' : ''}`} />
            <span className="text-[11px] font-medium">Home</span>
          </Link>
          
          <Link href="/movies" className={`flex flex-col items-center justify-center min-w-0 h-12 rounded-xl transition-all ${pathname === '/movies' ? 'bg-primary/20 text-primary' : 'text-foreground/60 hover:text-primary hover:bg-primary/5'}`}>
            <Film className={`w-5 h-5 mb-1 ${pathname === '/movies' ? 'fill-primary/20' : ''}`} />
            <span className="text-[11px] font-medium">Movies</span>
          </Link>

          <Link href="/series" className={`flex flex-col items-center justify-center min-w-0 h-12 rounded-xl transition-all ${pathname === '/series' ? 'bg-primary/20 text-primary' : 'text-foreground/60 hover:text-primary hover:bg-primary/5'}`}>
            <Tv className="w-5 h-5 mb-1" />
            <span className="text-[11px] font-medium">Series</span>
          </Link>

          <Link href="/history" className={`flex flex-col items-center justify-center min-w-0 flex-1 h-12 rounded-xl transition-all ${pathname === '/history' ? 'bg-primary/20 text-primary' : 'text-foreground/60 hover:text-primary hover:bg-primary/5'}`}>
            <History className="w-5 h-5 mb-1" />
            <span className="text-[11px] font-medium">History</span>
          </Link>
          <Link href="/watch-later" className={`flex flex-col items-center justify-center min-w-0 flex-1 h-12 rounded-xl transition-all ${pathname === '/watch-later' ? 'bg-primary/20 text-primary' : 'text-foreground/60 hover:text-primary hover:bg-primary/5'}`}>
            <Bookmark className="w-5 h-5 mb-1" />
            <span className="text-[11px] font-medium">Later</span>
          </Link>
        </div>
      </motion.nav>
    </>
  );
}
