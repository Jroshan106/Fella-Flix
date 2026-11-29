export function CatalogStatus({ error, retry }: { error?: string; retry: () => void }) {
  if (error) return <div role="alert" className="p-12 text-center text-foreground/70">
    <p>{error}</p>
    <button onClick={retry} className="mt-4 rounded-lg bg-primary px-5 py-2 text-background">Retry</button>
  </div>;

  return <div role="status" aria-label="Loading titles" className="flex min-h-48 items-center justify-center p-12">
    <span className="eyes-loader" aria-hidden="true" />
  </div>;
}
