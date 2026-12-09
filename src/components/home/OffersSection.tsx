"use client";

import { 
  Gift, 
  ArrowRight, 
  Car, 
  Star, 
  MapPin, 
  Headphones,
  Plane,
  Repeat,
  Bus,
  type LucideIcon
} from "lucide-react";
import clsx from "clsx";
import { siteConfig } from "@/src/config/site";
import { useGoogleRating } from "@/src/hooks/useGoogleRating";
import { formatCount } from "@/src/lib/googleRating";

export function OffersSection() {
  const google = useGoogleRating();
  const offers: { code: string; badgeBg: string; cardBg: string; title: string; desc: string; icon: LucideIcon; tile: string; glow: string }[] = [
    {
      code: "GOINDIA15",
      badgeBg: "bg-primary text-white",
      cardBg: "bg-gradient-to-br from-primary-100 via-primary-50 to-[#ffffff]",
      title: "Flat 15% OFF on Outstation Cabs",
      desc: "Use code GOINDIA15 on first booking. Check terms before applying.",
      icon: Car,
      tile: "from-[#7b8cf0] via-[#4054B8] to-[#26347f]",
      glow: "shadow-[0_12px_22px_-8px_rgba(64,84,184,0.7)]"
    },
    {
      code: "AIRPORT10",
      badgeBg: "bg-accent text-white",
      cardBg: "bg-gradient-to-br from-accent-100 via-accent-50 to-[#ffffff]",
      title: "Flat ₹250 OFF on Airport Transfers",
      desc: "Valid for IGI Airport cab bookings. Confirm terms at checkout.",
      icon: Plane,
      tile: "from-[#7dd3fc] via-[#0ea5e9] to-[#0369a1]",
      glow: "shadow-[0_12px_22px_-8px_rgba(14,165,233,0.7)]"
    },
    {
      code: "ROUNDTRIP",
      badgeBg: "bg-primary-dark text-white",
      cardBg: "bg-gradient-to-br from-primary-100 via-primary-50 to-[#ffffff]",
      title: "Save Extra 20% on Round Trips",
      desc: "Book a round-trip outstation cab. Check included km and terms.",
      icon: Repeat,
      tile: "from-[#6ee7b7] via-[#10b981] to-[#047857]",
      glow: "shadow-[0_12px_22px_-8px_rgba(16,185,129,0.7)]"
    },
    {
      code: "TEMPO2000",
      badgeBg: "bg-accent-dark text-white",
      cardBg: "bg-gradient-to-br from-accent-100 via-accent-50 to-[#ffffff]",
      title: "₹500 Discount on Tempo Travellers",
      desc: "Valid on 9 to 26 seater Tempo Traveller rentals. Confirm availability.",
      icon: Bus,
      tile: "from-[#fcd34d] via-[#f59e0b] to-[#b45309]",
      glow: "shadow-[0_12px_22px_-8px_rgba(245,158,11,0.7)]"
    },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-primary-50 via-[#f8fafc] to-white py-12 border-b border-gray-200/60 relative">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
        
        {/* 1. Header Row */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent-100 text-accent flex items-center justify-center shadow-xs">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 leading-none">
                Offers &amp; Deals
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 font-semibold mt-1">
                Check available offers on your next cab booking. Confirm terms before applying.
              </p>
            </div>
          </div>
        </div>

        {/* 2. 4 Offer Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {offers.map((offer) => (
            <div 
              key={offer.code}
              className={clsx(
                "group isolate p-5 rounded-2xl shadow-sm border border-gray-200/80 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between relative overflow-hidden min-h-[160px]",
                offer.cardBg
              )}
            >
              <div>
                <span className={clsx("inline-block text-[10px] font-black px-2.5 py-0.5 rounded uppercase tracking-wider mb-2", offer.badgeBg)}>
                  {offer.code}
                </span>
                
                <h3 className="font-extrabold text-sm text-gray-900 leading-tight mb-1 pr-16">
                  {offer.title}
                </h3>
                
                <p className="text-xs text-gray-600 font-medium leading-snug pr-4">
                  {offer.desc}
                </p>
              </div>

              {/* 3D offer icon */}
              <div
                aria-hidden="true"
                className={clsx(
                  "absolute right-4 top-4 w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center pointer-events-none transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-6deg]",
                  "ring-1 ring-white/40 [box-shadow:inset_0_2px_1px_rgba(255,255,255,0.45),inset_0_-5px_8px_rgba(0,0,0,0.22)]",
                  offer.tile
                )}
              >
                <span className={clsx("absolute inset-0 rounded-2xl -z-10", offer.glow)} />
                <span className="absolute inset-x-1.5 top-1 h-1/2 rounded-t-xl rounded-b-[40%] bg-gradient-to-b from-white/45 to-white/0" />
                <offer.icon className="relative w-7 h-7 text-white drop-shadow-[0_3px_2px_rgba(0,0,0,0.35)]" strokeWidth={2.2} />
              </div>

              <div className="mt-4 pt-2 border-t border-gray-200/60 text-xs font-black text-primary">
                Apply at checkout
              </div>
            </div>
          ))}
        </div>

        {/* 3. Bottom Trust Badges Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-100 text-primary flex items-center justify-center flex-shrink-0">
              <Car className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="block font-black text-sm text-gray-900">{siteConfig.stats.drivingCompleted}</span>
              <span className="text-xs text-gray-600 font-semibold">Rides Completed</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-100 text-accent-ink flex items-center justify-center flex-shrink-0">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div className="text-left">
              <span className="block font-black text-sm text-gray-900">{google.rating} / 5</span>
              <span className="text-xs text-gray-600 font-semibold">Google Rating ({formatCount(google.count)})</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="block font-black text-sm text-gray-900">{siteConfig.stats.yearsOfExperience}</span>
              <span className="text-xs text-gray-600 font-semibold">Years Experience</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-100 text-primary flex items-center justify-center flex-shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="block font-black text-sm text-gray-900">24/7</span>
              <span className="text-xs text-gray-600 font-semibold">Booking Support</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
