"use client";

import Image from "next/image";
import { useState } from "react";

const fallback = "/images/no-poster.png";

export function Poster({ src, sizes, className = "" }: {
  src: string;
  sizes: string;
  className?: string;
}) {
  const [failed, setFailed] = useState<string>();
  const missing = !src || src === "/images/no-results.png" || failed === src;
  return <Image src={missing ? fallback : src} alt="" fill sizes={sizes}
    loading="lazy" decoding="async" className={`object-cover ${className}`}
    onError={missing ? undefined : () => setFailed(src)} />;
}
