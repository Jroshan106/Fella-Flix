import type { Movie } from "./movies";

const key = "fellaflix_playback_v1";
export const PLAYBACK_CHANGED = "fellaflix:playback-changed";
export type Playback = Pick<Movie, "id" | "title" | "poster_path"> & {
  seconds: number;
  duration?: number;
};

export function readPlayback(): Playback[] {
  try {
    const entries = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (!Array.isArray(entries)) return [];
    return entries.filter(entry => entry && /^[1-9]\d{0,9}$/.test(String(entry.id)) &&
      typeof entry.title === "string" && typeof entry.poster_path === "string" &&
      Number.isFinite(entry.seconds) && entry.seconds > 0 && entry.seconds <= 86400);
  } catch {
    return [];
  }
}

export function savePlayback(movie: Pick<Movie, "id" | "title" | "poster_path">, seconds: number, duration?: number) {
  const entries = readPlayback().filter(entry => String(entry.id) !== String(movie.id));
  if (seconds > 0) {
    entries.unshift({ id: movie.id, title: movie.title, poster_path: movie.poster_path, seconds, duration });
  }
  try {
    localStorage.setItem(key, JSON.stringify(entries.slice(0, 50)));
    window.dispatchEvent(new Event(PLAYBACK_CHANGED));
    return true;
  } catch {
    return false;
  }
}

export function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = String(Math.floor(seconds % 60)).padStart(2, "0");
  return minutes < 60 ? `${minutes}:${remainder}` :
    `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}:${remainder}`;
}
