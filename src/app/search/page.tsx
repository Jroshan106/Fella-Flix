"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import CatalogBrowser from "../components/CatalogBrowser";
import { CatalogPageSkeleton } from "../components/CatalogSkeleton";
function SearchResults() {
  const query = useSearchParams().get("q") || "";
  return <CatalogBrowser key={query} initialQuery={query} />;
}
export default function SearchPage() {
  return <Suspense fallback={<CatalogPageSkeleton />}><SearchResults /></Suspense>;
}
