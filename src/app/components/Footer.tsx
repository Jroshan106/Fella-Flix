import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-card/50 border-t border-primary/20 backdrop-blur-sm mt-auto z-10 pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0">
      <div className="mx-auto w-full max-w-[1600px] px-4 py-6 md:py-12 sm:px-8 lg:px-12 2xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center sm:text-left">
          
          <div className="space-y-4 flex flex-col items-center sm:items-start">
            <Link href="/" className="flex min-h-11 items-center space-x-2">
              <span className="text-3xl font-black text-primary tracking-tighter uppercase">Fella<span className="text-foreground">Flix</span></span>
            </Link>
            <p className="text-sm text-foreground/70 max-w-xs mb-4">
              Your premium destination for free cinematic movies and series. Experience ad-free tracking and a massive library.
            </p>
            
            {/* Socials */}
            <div className="social-card">
              <a href="#" aria-label="Instagram" className="social-link1">
                <i className="fa-brands fa-instagram" aria-hidden="true" />
              </a>
              <a href="#" aria-label="Twitter" className="social-link2">
                <i className="fa-brands fa-twitter" aria-hidden="true" />
              </a>
              <a href="#" aria-label="Discord" className="social-link3">
                <i className="fa-brands fa-discord" aria-hidden="true" />
              </a>
              <a href="#" aria-label="WhatsApp" className="social-link4">
                <i className="fa-brands fa-whatsapp" aria-hidden="true" />
              </a>
            </div>
            <style>{`
              .social-card {
                display: flex;
                min-height: 3.125rem;
                width: min(100%, 13rem);
                gap: 10px;
              }


              .social-card .social-link1,
              .social-card .social-link2,
              .social-card .social-link3,
              .social-card .social-link4 {
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
                flex: 1;
                min-width: 2.75rem;
                color: whitesmoke;
                font-size: 24px;
                text-decoration: none;
                transition: 0.25s;
                border-radius: 50px;
                background-color: var(--card-foreground); /* Fallback base color */
                opacity: 0.8;
              }


              .social-card .social-link1:hover {
                opacity: 1;
                background: #f09433;
                background: -moz-linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
                background: -webkit-linear-gradient(45deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%);
                background: linear-gradient(45deg, #f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%);
                filter: progid:DXImageTransform.Microsoft.gradient( startColorstr='#f09433', endColorstr='#bc1888',GradientType=1 );
                animation: bounce_613 0.4s linear;
              }

              .social-card .social-link2:hover {
                opacity: 1;
                background-color: #00ccff;
                animation: bounce_613 0.4s linear;
              }

              .social-card .social-link3:hover {
                opacity: 1;
                background-color: #5865f2;
                animation: bounce_613 0.4s linear;
              }

              .social-card .social-link4:hover {
                opacity: 1;
                background-color: #12a50b;
                animation: bounce_613 0.4s linear;
              }

              @keyframes bounce_613 {
                40% { transform: scale(1.2); }
                60% { transform: scale(0.8); }
                80% { transform: scale(1.1); }
                100% { transform: scale(1); }
              }
            `}</style>
          </div>

          <div className="grid grid-cols-1 gap-6 md:col-span-2 md:grid-cols-2 md:gap-8">
            <div>
              <h3 className="text-sm font-bold text-foreground tracking-wider uppercase mb-4">Navigation</h3>
              <ul className="space-y-1">
                <li><Link href="/" className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-foreground/70 hover:text-primary transition-colors">Home</Link></li>
                <li><Link href="/movies" className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-foreground/70 hover:text-primary transition-colors">Movies</Link></li>
                <li><Link href="/series" className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-foreground/70 hover:text-primary transition-colors">Series</Link></li>
                <li><Link href="/history" className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-foreground/70 hover:text-primary transition-colors">History</Link></li>
                <li><Link href="/watch-later" className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-foreground/70 hover:text-primary transition-colors">Watch Later</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground tracking-wider uppercase mb-4">Legal</h3>
              <ul className="space-y-1">
                <li><Link href="/terms" className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-foreground/70 hover:text-primary transition-colors">Terms of Service</Link></li>
                <li><Link href="/privacy" className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-foreground/70 hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="/dmca" className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-foreground/70 hover:text-primary transition-colors">DMCA</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 md:mt-12 md:pt-8 border-t border-primary/10 flex flex-col justify-center items-center gap-4">
          <p className="text-xs text-foreground/50 text-center max-w-2xl">
            Disclaimer: FellaFLIX does not store any files on our server, we only link to the media which is hosted on 3rd party services.
          </p>
          <section aria-label="Data credits" className="flex flex-col items-center gap-3 text-center text-xs text-foreground/60">
            <a className="inline-flex min-h-11 items-center" href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer"><Image src="/images/tmdb.svg" alt="TMDB" width={100} height={40} className="h-auto" /></a>
            <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
          </section>
          <p className="text-sm font-semibold text-foreground/60 text-center">
            &copy; {new Date().getFullYear()} FellaFLIX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
