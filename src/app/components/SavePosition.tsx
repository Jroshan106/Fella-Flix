"use client";

import { useState } from "react";
import type { Movie } from "../data/movies";
import { formatTime, readPlayback, savePlayback } from "../data/playback";

export function SavePosition({ movie }: { movie: Movie }) {
  const [status, setStatus] = useState("");
  const [value, setValue] = useState(() => {
    const saved = readPlayback().find(entry => String(entry.id) === String(movie.id));
    return saved ? formatTime(saved.seconds) : "";
  });

  return <form className="mx-4 mt-4 flex flex-col gap-3 md:mx-0 md:flex-row md:flex-wrap md:items-center" onSubmit={event => {
    event.preventDefault();
    const parts = value.trim().split(":").map(Number);
    const seconds = parts.reduce((total, part) => total * 60 + part, 0);
    if (!/^(?:\d{1,2}:)?\d{1,2}:[0-5]\d$/.test(value.trim()) ||
        (parts.length === 3 && parts[1] >= 60) || seconds <= 0 || seconds > 86400) {
      setStatus("Enter a time like 12:30 or 1:05:20.");
      return;
    }
    window.dispatchEvent(new Event("fellaflix:save-position"));
    setStatus(savePlayback(movie, seconds) ? `Saved at ${formatTime(seconds)}` : "Allow browser storage to save your position.");
  }}>
    <label htmlFor="position" className="text-sm font-semibold">Save where you left off</label>
    <input id="position" value={value} onChange={event => { setValue(event.target.value); setStatus(""); }}
      placeholder="mm:ss or h:mm:ss" maxLength={8} required
      className="min-h-11 w-full rounded-lg border border-primary/30 bg-card px-3 py-2 text-base md:w-40 md:text-sm focus-visible:ring-2 focus-visible:ring-primary" />
    <button type="submit" className="min-h-11 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-background">Save time</button>
    <span role="status" className="text-sm">{status}</span>
  </form>;
}
