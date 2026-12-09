"use client";

import { useEffect, useState } from "react";
import { FALLBACK_RATING, fetchGoogleRating, type GoogleRating } from "@/src/lib/googleRating";

// One request per page load, shared by every component that shows the rating.
let shared: Promise<GoogleRating> | null = null;
let resolved: GoogleRating | null = null;

export function useGoogleRating(): GoogleRating {
  const [data, setData] = useState<GoogleRating>(resolved ?? FALLBACK_RATING);

  useEffect(() => {
    if (resolved) return;
    shared ??= fetchGoogleRating().then((r) => {
      if (r.live) resolved = r;
      else shared = null; // allow a retry on the next mount
      return r;
    });
    let alive = true;
    shared.then((r) => alive && setData(r));
    return () => {
      alive = false;
    };
  }, []);

  return data;
}
