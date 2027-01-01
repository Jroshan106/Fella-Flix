"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle, Maximize, Minimize, RefreshCw, SkipForward } from "lucide-react";
import { getMovieEmbedUrl, getSeriesEmbedUrl, PLAYER_SANDBOX, type StreamingServer } from "@/app/data/streaming";
import type { Movie } from "../data/movies";
import { savePlayback } from "../data/playback";

export default function FellaPlayer({ id, title, server, onNext, season, episode, movie, resumeAt = 0 }: {
  id: string; title: string; server: StreamingServer; onNext: () => void;
  season?: number; episode?: number;
  movie?: Movie; resumeAt?: number;
}) {
  const container = useRef<HTMLDivElement>(null);
  const expandButton = useRef<HTMLButtonElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const baseUrl = season !== undefined ? getSeriesEmbedUrl(server, id, season, episode ?? 0) : getMovieEmbedUrl(server, id);
  const url = baseUrl && server.id === "vidcore" && resumeAt
    ? `${baseUrl}&startAt=${Math.floor(resumeAt)}` : baseUrl;

  useEffect(() => {
    const onFullscreen = () => {
      if (document.fullscreenElement !== container.current) setExpanded(false);
    };
    document.addEventListener("fullscreenchange", onFullscreen);
    return () => document.removeEventListener("fullscreenchange", onFullscreen);
  }, []);

  useEffect(() => {
    const onPageHide = () => setExpanded(false);
    window.addEventListener("pagehide", onPageHide);
    return () => window.removeEventListener("pagehide", onPageHide);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    expandButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.fullscreenElement) setExpanded(false);
      if (event.key === "Tab") {
        const controls = container.current?.querySelectorAll<HTMLElement>("button, iframe");
        if (!controls?.length) return;
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", onKey); };
  }, [expanded]);

  const toggleExpanded = async () => {
    if (expanded) {
      if (document.fullscreenElement === container.current) await document.exitFullscreen();
      setExpanded(false);
    } else {
      setExpanded(true);
      try {
        await container.current?.requestFullscreen?.();
      } catch {
        // The expanded layout also works without browser fullscreen.
      }
    }
  };
  const reload = () => setAttempt(value => value + 1);

  return <div ref={container} role={expanded ? "dialog" : "region"} aria-modal={expanded || undefined} aria-label={`${title} video player`}
    className={expanded ? "fixed inset-0 z-[100] flex flex-col bg-black text-white w-full h-dvh overflow-y-auto overscroll-contain" : "w-full overflow-hidden bg-black text-white sm:rounded-2xl sm:border sm:border-primary/20 shadow-xl"}>
    <div className={`relative w-full ${expanded ? "flex-1 min-h-0" : "aspect-video"}`}>
      <PlayerVideo key={`${url}-${attempt}`} url={url} title={title} serverName={server.name} movie={movie} />
    </div>
    <div className="flex shrink-0 items-center gap-1 px-2 py-1.5 pl-[max(0.5rem,env(safe-area-inset-left))] pr-[max(0.5rem,env(safe-area-inset-right))] bg-zinc-950 border-t border-white/10 pb-[max(0.375rem,env(safe-area-inset-bottom))]">
      <div className="min-w-0 flex-1 px-1 md:px-2"><p className="hidden text-[10px] uppercase tracking-wider text-white/45 min-[360px]:block">FellaFLIX Player</p><p className="truncate text-xs font-semibold text-[#8fba96]">{server.name}</p></div>
      <button onClick={reload} aria-label="Reload player" title="Reload player" className="min-w-11 min-h-11 flex items-center justify-center rounded-lg hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary"><RefreshCw size={18} /></button>
      <button onClick={onNext} className="min-h-11 min-w-11 flex items-center justify-center gap-1.5 px-2 sm:px-3 rounded-lg text-xs font-semibold hover:bg-white/10"><SkipForward size={18} /><span className="sr-only min-[360px]:not-sr-only">Next server</span></button>
      <button ref={expandButton} onClick={toggleExpanded} aria-label={expanded ? "Close expanded player" : "Expand player"} title={expanded ? "Close expanded player" : "Expand player"}
        className="min-w-11 min-h-11 flex items-center justify-center rounded-lg hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary">{expanded ? <Minimize size={19} /> : <Maximize size={19} />}</button>
    </div>
  </div>;
}

function PlayerVideo({ url, title, serverName, movie }: {
  url: string | null; title: string; serverName: string; movie?: Movie;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (!url || !movie) return;
    const origin = new URL(url).origin;
    let lastWrite = 0;
    let pending: { seconds: number; duration?: number } | undefined;
    const flush = () => {
      if (!pending) return;
      savePlayback(movie, pending.seconds, pending.duration);
      pending = undefined;
      lastWrite = Date.now();
    };
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || event.origin !== origin) return;
      const message = event.data;
      const payload = message?.data ?? message;
      const action = String(payload?.event ?? payload?.type ?? message?.event ?? message?.type ?? message).toLowerCase().split(":").pop();
      if (action === "ended") {
        pending = undefined;
        savePlayback(movie, 0);
        return;
      }
      if (!action || !["play", "pause", "timeupdate", "progress", "seeked"].includes(action)) return;
      const seconds = payload?.currentTime ?? payload?.time ?? message?.currentTime ?? message?.time;
      const duration = payload?.duration ?? message?.duration;
      if (action === "pause" && !Number.isFinite(seconds)) flush();
      if (!Number.isFinite(seconds) || seconds < 0 || seconds > 86400) return;
      if (action === "play" && seconds < 1) return;
      pending = { seconds: Math.floor(seconds), duration: Number.isFinite(duration) && duration > 0 ? duration : undefined };
      if (action === "pause" || action === "seeked" || Date.now() - lastWrite >= 5000) flush();
    };
    window.addEventListener("message", onMessage);
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", flush);
    window.addEventListener("fellaflix:save-position", flush);
    return () => {
      window.removeEventListener("message", onMessage);
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", flush);
      window.removeEventListener("fellaflix:save-position", flush);
      flush();
    };
  }, [url, movie]);
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (loaded || !url) return;
    const timer = setTimeout(() => setSlow(true), 15000);
    return () => clearTimeout(timer);
  }, [loaded, url]);
  return <>
      {url ? <iframe ref={frame} src={url} loading="eager" className="absolute inset-0 w-full h-full border-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        sandbox={PLAYER_SANDBOX} referrerPolicy="strict-origin-when-cross-origin"
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen
        title={`${title} — ${serverName} player`} onLoad={() => { setLoaded(true); setSlow(false); }} /> :
        <p role="alert" className="p-3 text-center text-sm md:p-6">This title or episode is invalid. Return to browsing and select a title.</p>}
      {url && !loaded && <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 text-center text-sm" role="status">
        <LoaderCircle aria-hidden="true" className="size-8 motion-safe:animate-spin text-[#8fba96]" />
        {slow ? "Still connecting. Try Reload or Next server below." : `Opening ${serverName}…`}
      </div>}
  </>;
}
