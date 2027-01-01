"use client";

import { useEffect, useState } from "react";
import { PLAYBACK_CHANGED, readPlayback, type Playback } from "../data/playback";

export function usePlayback() {
  const [items, setItems] = useState<Playback[]>([]);
  useEffect(() => {
    const refresh = () => setItems(readPlayback());
    refresh();
    window.addEventListener(PLAYBACK_CHANGED, refresh);
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(PLAYBACK_CHANGED, refresh);
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return items;
}
