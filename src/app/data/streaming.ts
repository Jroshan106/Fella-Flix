// Provider ad policies are self-reported, not guarantees. See docs/streaming-providers.md.
export const STREAMING_SERVERS = [
  { id: "yapgrid", name: "YapGrid", url: (id: string) => `https://yapgrid.com/embed/movie/${id}?autoplay=0&lang=en` },
  { id: "binge", name: "Binge", url: (id: string) => `https://bingeapi.st/embed/movie/${id}?autoPlay=0` },
  { id: "vidfast", name: "Vidfast", url: (id: string) => `https://vidfast.vc/movie/${id}?autoPlay=true` },
  { id: "vidcore", name: "VidCore(ads)", url: (id: string) => `https://vidcore.org/embed/movie/${id}?theme=8fba96&autoplay=false` },
  { id: "embedmaster", name: "EmbedMaster", url: (id: string) => `https://embedmaster.link/movie/${id}` },
] as const;

export type StreamingServer = typeof STREAMING_SERVERS[number];
// TV embeds use TMDB TV IDs followed by the selected season and episode.
const SERIES_URLS: Record<StreamingServer["id"], (id: string, season: number, episode: number) => string> = {
  yapgrid: (id, season, episode) => `https://yapgrid.com/embed/tv/${id}/${season}/${episode}?autoplay=0&lang=en`,
  binge: (id, season, episode) => `https://bingeapi.st/embed/tv/${id}/${season}/${episode}?autoPlay=0&autoNext=0`,
  vidfast: (id, season, episode) => `https://vidfast.vc/tv/${id}/${season}/${episode}?autoPlay=true`,
  vidcore: (id, season, episode) => `https://vidcore.org/embed/tv/${id}/${season}/${episode}?theme=8fba96&autoplay=false`,
  embedmaster: (id, season, episode) => `https://embedmaster.link/tv/${id}/${season}/${episode}`,
};
export const PLAYER_SANDBOX = "allow-scripts allow-same-origin allow-presentation";
export const SERVER_STORAGE_KEY = "fellaflix_streaming_provider_v2";

export function getStreamingServer(id: string | null): StreamingServer {
  const serverId = id === "nexstream" ? "embedmaster" : id;
  return STREAMING_SERVERS.find(server => server.id === serverId) ?? STREAMING_SERVERS[0];
}

export function getMovieEmbedUrl(server: StreamingServer, movieId: string): string | null {
  return /^[1-9]\d{0,9}$/.test(movieId) ? server.url(movieId) : null;
}

export function getSeriesEmbedUrl(server: StreamingServer, id: string, season: number, episode: number): string | null {
  if (!/^[1-9]\d{0,9}$/.test(id) || !Number.isInteger(season) || season < 0 || season > 9999 ||
      !Number.isInteger(episode) || episode < 1 || episode > 9999) return null;
  return SERIES_URLS[server.id](id, season, episode);
}
