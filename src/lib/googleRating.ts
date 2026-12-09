import { siteConfig } from "@/src/config/site";

const BASE = process.env.NEXT_PUBLIC_API_URL || "";

export type GoogleReview = {
  name: string;
  rating: number;
  text: string;
  date: string;
  photoUrl: string;
  authorUrl?: string;
  reviewUrl?: string;
};

export type GoogleRating = {
  rating: string; // e.g. "4.9"
  count: number; // e.g. 528
  reviews: GoogleReview[];
  mapsUrl: string; // Google Maps listing (all reviews)
  live: boolean; // false = fallback from siteConfig
};

export const FALLBACK_RATING: GoogleRating = {
  rating: siteConfig.googleRating,
  count: parseInt(siteConfig.googleReviewCount, 10),
  reviews: [],
  mapsUrl: "",
  live: false,
};

// The backend caches the Google Places response for 6 hours, so this is cheap.
// On the server it is revalidated on the same schedule; on any failure the fallback is used.
export async function fetchGoogleRating(): Promise<GoogleRating> {
  try {
    const res = await fetch(`${BASE}/api/google-reviews`, {
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 21600 },
    } as RequestInit);
    if (!res.ok) return FALLBACK_RATING;
    const data = await res.json();
    const rating = Number(data.rating);
    const count = Number(data.totalReviews);
    if (!rating || !count) return FALLBACK_RATING;
    return {
      rating: rating.toFixed(1),
      count,
      reviews: Array.isArray(data.reviews) ? data.reviews : [],
      mapsUrl: typeof data.mapsUrl === "string" ? data.mapsUrl : "",
      live: true,
    };
  } catch {
    return FALLBACK_RATING;
  }
}

export const formatCount = (n: number) => n.toLocaleString("en-IN");
