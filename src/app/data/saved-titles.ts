import type { Movie } from "./movies";

export type SavedTitle = Movie & { savedAt: number };
export const WATCH_LATER_KEY = "fellaflix_watch_later_v1";
export const HISTORY_KEY = "fellaflix_history_v1";
export const SAVED_TITLES_EVENT = "fellaflix:saved-titles-change";

export function readSavedTitles(key: string): SavedTitle[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is SavedTitle => item && typeof item === "object" && "id" in item && "title" in item);
  } catch { return []; }
}

export function writeSavedTitles(key: string, items: SavedTitle[]) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
    window.dispatchEvent(new Event(SAVED_TITLES_EVENT));
  } catch { /* Storage may be unavailable or full. */ }
}

export function saveToWatchLater(movie: Movie) {
  const items = readSavedTitles(WATCH_LATER_KEY);
  const id = String(movie.id);
  if (items.some(item => String(item.id) === id)) {
    writeSavedTitles(WATCH_LATER_KEY, items.filter(item => String(item.id) !== id));
  } else {
    writeSavedTitles(WATCH_LATER_KEY, [{ ...movie, savedAt: Date.now() }, ...items]);
  }
}

export function addToHistory(movie: Movie) {
  const id = String(movie.id);
  const items = readSavedTitles(HISTORY_KEY).filter(item => String(item.id) !== id);
  writeSavedTitles(HISTORY_KEY, [{ ...movie, savedAt: Date.now() }, ...items].slice(0, 100));
}
