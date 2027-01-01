export function WatchLoading({ message = "Opening your video…" }: { message?: string }) {
  return <div data-watch-page role="status" className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-4 text-center">
    <span className="eyes-loader" aria-hidden="true" />
    <p className="font-semibold">{message}</p>
  </div>;
}

export function CatalogStatus({ error, retry }: { error?: string; retry: () => void }) {
  if (error) return <div role="alert" className="p-4 text-center md:p-12 text-foreground/70">
    <p>{error}</p>
    <button onClick={retry} className="mt-4 min-h-11 min-w-11 rounded-lg bg-primary px-5 py-2 text-background">Retry</button>
  </div>;

  return <div role="status" aria-label="Loading titles" className="flex min-h-48 items-center justify-center p-12">
    <span className="eyes-loader" aria-hidden="true" />
  </div>;
}
