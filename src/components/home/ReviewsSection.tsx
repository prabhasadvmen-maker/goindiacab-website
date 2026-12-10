"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "../common/Container";
import { Star, Quote, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import clsx from "clsx";
import { siteConfig } from "@/src/config/site";
import { useGoogleRating } from "@/src/hooks/useGoogleRating";
import { formatCount, type GoogleReview } from "@/src/lib/googleRating";

const AUTOPLAY_MS = 5000;

const FALLBACK_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${siteConfig.fullName} ${siteConfig.address}`
)}`;

function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09A6.6 6.6 0 0 1 5.49 12c0-.73.13-1.43.35-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
    </svg>
  );
}

function ReviewCard({ review }: { review: GoogleReview }) {
  const [open, setOpen] = useState(false);
  const long = review.text.length > 260;

  return (
    <article className="h-full bg-white border border-gray-200 rounded-3xl p-6 sm:p-7 flex flex-col shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-0.5" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={clsx("w-4 h-4", i < review.rating ? "fill-accent text-accent" : "text-gray-300")} />
          ))}
        </div>
        <GoogleG className="w-5 h-5" />
      </div>

      <div className="relative flex-1">
        <Quote className="w-8 h-8 text-primary opacity-15 absolute -top-1 -left-1" aria-hidden="true" />
        <p
          dir="auto"
          className={clsx(
            "relative text-[15px] text-gray-700 leading-relaxed pt-3 whitespace-pre-line text-start",
            !open && long && "line-clamp-6"
          )}
        >
          {review.text}
        </p>
        {long && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="mt-1 min-h-6 py-0.5 text-sm font-bold text-primary hover:underline"
          >
            {open ? "Show less" : "Read more"}
          </button>
        )}
      </div>

      <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-100">
        {review.photoUrl ? (
          // Google profile photos come from googleusercontent and must be requested without a referrer.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={review.photoUrl}
            alt=""
            width={44}
            height={44}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-11 h-11 rounded-full object-cover"
          />
        ) : (
          <div className="w-11 h-11 rounded-full bg-primary-50 text-primary font-extrabold text-lg flex items-center justify-center">
            {review.name.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="min-w-0">
          {review.authorUrl ? (
            <a
              href={review.authorUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="block font-extrabold text-gray-900 truncate hover:text-primary"
            >
              {review.name}
            </a>
          ) : (
            <span className="block font-extrabold text-gray-900 truncate">{review.name}</span>
          )}
          <p className="text-xs font-medium text-gray-500">{review.date} · Google review</p>
        </div>
      </div>
    </article>
  );
}

export function ReviewsSection() {
  const google = useGoogleRating();
  const reviews = google.reviews;
  const mapsUrl = google.mapsUrl || FALLBACK_MAPS_URL;

  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(1);
  const [paused, setPaused] = useState(false);

  const measure = useCallback(() => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(track).columnGap || "0");
    const perView = Math.max(1, Math.round((track.clientWidth + 1) / step));
    setPages(Math.max(1, reviews.length - perView + 1));
    setActive(Math.round(track.scrollLeft / step));
  }, [reviews.length]);

  const goTo = useCallback((i: number) => {
    const track = trackRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  // Autoplay: one card at a time, back to the start after the last page.
  useEffect(() => {
    if (paused || pages <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => goTo(active + 1 >= pages ? 0 : active + 1), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [active, pages, paused, goTo]);

  return (
    <section className="py-20 neo-bg" aria-labelledby="reviews-heading">
      <Container>
        <div className="text-center mb-12">
          <h2 id="reviews-heading" className="title-bar title-bar-center text-3xl md:text-4xl font-extrabold mb-4 text-[#2d3748]">
            What Travellers Say
          </h2>
          <div className="w-24 h-1 bg-primary opacity-50 mx-auto rounded-full mb-6"></div>
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-5 bg-white border border-gray-200 rounded-2xl px-5 py-3 shadow-sm">
            <div className="flex items-center gap-2">
              <GoogleG className="w-7 h-7" />
              <span className="text-2xl font-black text-gray-900">{google.rating}</span>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
            </div>
            <span className="text-sm text-gray-600 font-semibold">
              Based on {formatCount(google.count)} Google reviews
            </span>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
            >
              See all on Google <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {reviews.length > 0 ? (
          <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
          >
            <div
              ref={trackRef}
              onScroll={measure}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              role="region"
              aria-roledescription="carousel"
              aria-label="Google reviews"
            >
              {reviews.map((review, i) => (
                <div
                  key={`${review.name}-${i}`}
                  className="snap-start shrink-0 basis-full md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Review ${i + 1} of ${reviews.length}`}
                >
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>

            {pages > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => goTo(active <= 0 ? pages - 1 : active - 1)}
                  aria-label="Previous review"
                  className="hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border border-gray-200 shadow-md items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(active + 1 >= pages ? 0 : active + 1)}
                  aria-label="Next review"
                  className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border border-gray-200 shadow-md items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="flex flex-wrap justify-center mt-8">
                  {[...Array(pages)].map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Go to review ${i + 1}`}
                      aria-current={i === active}
                      className="group flex h-6 min-w-6 items-center justify-center"
                    >
                      <span
                        className={clsx(
                          "block h-2.5 rounded-full transition-all",
                          i === active ? "w-8 bg-primary" : "w-2.5 bg-gray-300 group-hover:bg-gray-400"
                        )}
                      />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <p className="text-center text-gray-600">
            Read what our travellers say{" "}
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:underline">
              on Google
            </a>
            .
          </p>
        )}

        <p className="text-center text-xs text-gray-500 mt-8">
          Latest Google reviews for {siteConfig.fullName}, fetched from Google and refreshed regularly.
        </p>
      </Container>
    </section>
  );
}
