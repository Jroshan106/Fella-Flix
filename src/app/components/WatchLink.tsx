"use client";

import Link, { useLinkStatus } from "next/link";
import { LoaderCircle } from "lucide-react";
import type { ReactNode } from "react";

function OpeningStatus({ inline }: { inline: boolean }) {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return <span role="status" className={inline
    ? "absolute inset-0 flex items-center justify-center gap-2 rounded-xl bg-primary text-background"
    : "absolute inset-0 z-20 flex items-center justify-center gap-2 bg-black/75 text-sm font-semibold text-white"}>
    <LoaderCircle aria-hidden="true" size={20} className="motion-safe:animate-spin" />
    Opening…
  </span>;
}

export function WatchLink({ href, className, children, inline = false }: {
  href: string;
  className: string;
  children: ReactNode;
  inline?: boolean;
}) {
  return <Link href={href} className={`relative ${className}`}>
    {children}
    <OpeningStatus inline={inline} />
  </Link>;
}
