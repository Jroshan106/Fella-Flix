"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useState } from "react";
import { useMounted } from "./useMounted";
import { motion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/", label: "Home", icon: "fa-house" },
  { href: "/movies", label: "Movies", icon: "fa-film" },
  { href: "/series", label: "Series", icon: "fa-tv" },
  { href: "/history", label: "History", icon: "fa-clock-rotate-left" },
  { href: "/watch-later", label: "Watch Later", icon: "fa-bookmark" },
];

export function Navbar() {
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const showSearch = pathname === "/" || pathname === "/history" || pathname === "/watch-later";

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
                  src={resolvedTheme === 'dark' ? '/images/dark_logo.png' : '/images/light_logo.png'} 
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
                    <i aria-hidden="true" className="fa-solid fa-magnifying-glass text-foreground/40" />
                  </div>
                  <input
                    type="search" aria-label="Search movies and series"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search movies and series..."
                    className="block min-h-11 w-full pl-9 pr-3 py-1.5 border border-primary/30 rounded-full bg-card text-sm text-foreground placeholder-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all shadow-inner"
                  />
                </div>
              </form>}
              <div className="flex shrink-0 items-center justify-end gap-2 lg:gap-5">
                {links.map(({ href, label }) => (
                  <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap text-sm font-medium hover:text-primary aria-[current=page]:font-bold aria-[current=page]:text-primary">
                    {label}
                  </Link>
                ))}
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
                src={resolvedTheme === 'dark' ? '/images/dark_logo.png' : '/images/light_logo.png'} 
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
              <i aria-hidden="true" className="fa-solid fa-magnifying-glass text-foreground/40" />
            </div>
            <input
              type="search" aria-label="Search movies and series"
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
          {links.map(({ href, label, icon }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} aria-label={label}
              className="flex h-12 min-w-0 flex-col items-center justify-center rounded-xl text-foreground/60 hover:bg-primary/5 hover:text-primary aria-[current=page]:bg-primary/20 aria-[current=page]:text-primary">
              <i className={`fa-solid ${icon} mb-1 text-lg`} aria-hidden="true" />
              <span className="text-[11px] font-medium">{href === "/watch-later" ? "Later" : label}</span>
            </Link>
          ))}
        </div>
      </motion.nav>
    </>
  );
}
