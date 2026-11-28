import Image from "next/image";

export function CatalogStatus({ error, retry }: { error?: string; retry: () => void }) {
  if (error) return <div role="alert" className="p-12 text-center text-foreground/70">
    <p>{error}</p>
    <button onClick={retry} className="mt-4 rounded-lg bg-primary px-5 py-2 text-background">Retry</button>
  </div>;

  return <div role="status" aria-label="Loading FellaFLIX" className="fellaflix-loader-overlay">
    <div className="fellaflix-badge-wrap" aria-hidden="true">
      <div className="fellaflix-spinner" />
      <div className="fellaflix-emblem">
        <svg viewBox="0 0 300 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <clipPath id="badgeClip"><circle cx="150" cy="150" r="138" /></clipPath>
            <clipPath id="slateBaseClip"><path d="M 62 124 L 242 124 L 242 226 Q 242 238 230 238 L 74 238 Q 62 238 62 226 Z" /></clipPath>
            <clipPath id="characterPeekClip"><path d="M 55 110 L 249 110 L 249 226 Q 249 238 230 238 L 74 238 Q 55 238 55 226 Z" /></clipPath>
            <clipPath id="clapperArmClip"><rect x="62" y="96" width="180" height="28" rx="3" /></clipPath>
          </defs>
          <circle cx="150" cy="150" r="142" fill="#2f4233" />
          <circle cx="150" cy="150" r="136" fill="#88ab8e" />
          <g clipPath="url(#badgeClip)">
            <g className="clapper-arm">
              <rect x="62" y="96" width="180" height="28" rx="3" fill="#2f4233" />
              <g clipPath="url(#clapperArmClip)" fill="#88ab8e">
                <polygon points="72,96 92,96 112,124 92,124" /><polygon points="112,96 132,96 152,124 132,124" />
                <polygon points="152,96 172,96 192,124 172,124" /><polygon points="192,96 212,96 232,124 212,124" />
              </g>
              <circle cx="71" cy="117" r="3" fill="#88ab8e" />
            </g>
            <text x="157" y="118" fill="#2f4233" fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif" fontWeight="800" fontSize="18.5" letterSpacing="-0.4">FellaFLIX</text>
            <g clipPath="url(#slateBaseClip)">
              <rect x="62" y="124" width="180" height="114" fill="#2f4233" />
              <g fill="#88ab8e">
                <polygon points="92,124 112,124 92,146 72,146" /><polygon points="132,124 152,124 132,146 112,146" />
                <polygon points="172,124 192,124 172,146 152,146" /><polygon points="212,124 232,124 212,146 192,146" />
              </g>
              <line x1="62" y1="146" x2="242" y2="146" stroke="#88ab8e" strokeWidth="3" />
              <line x1="78" y1="176" x2="226" y2="176" stroke="#88ab8e" strokeWidth="3" strokeLinecap="round" />
              <line x1="78" y1="204" x2="226" y2="204" stroke="#88ab8e" strokeWidth="3" strokeLinecap="round" />
              <line x1="118" y1="160" x2="118" y2="204" stroke="#88ab8e" strokeWidth="3" strokeLinecap="round" />
            </g>
            <g clipPath="url(#characterPeekClip)">
              <image href="/images/fellaflix-mascot.png" x="101" y="141" width="102" height="102" preserveAspectRatio="xMidYMax meet" />
            </g>
          </g>
        </svg>
      </div>
    </div>
    <span className="fellaflix-loader-label">Loading FellaFLIX…</span>
  </div>;
}
