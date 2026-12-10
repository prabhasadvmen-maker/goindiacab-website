"use client";

import { useState, useEffect } from "react";
import { X, Phone, ShieldCheck, Clock, BadgeCheck } from "lucide-react";
import { siteConfig } from "@/src/config/site";

const TRUST_POINTS = [
  { icon: Clock, label: "24×7 Support" },
  { icon: ShieldCheck, label: "Safe Rides" },
  { icon: BadgeCheck, label: "Verified Drivers" },
];

const displayNumber = (n: string) => n.replace("+91-", "").replace(/-/g, " ");

export function WelcomePopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show once per session so returning visitors aren't interrupted
    const hasShownPopup = sessionStorage.getItem("hasShownWelcomePopup");

    if (!hasShownPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem("hasShownWelcomePopup", "true");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-[#1B2147]/50 transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-popup-title"
        className="relative w-full max-w-[720px] rounded-[1.5rem] bg-gradient-to-br from-primary via-primary to-primary-dark text-white p-8 sm:p-10 md:py-12 md:px-14 border border-white/15 animate-in fade-in zoom-in duration-300"
      >
        {/* Decorative rings */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.5rem]">
          <div className="absolute -top-24 -right-20 w-64 h-64 rounded-full border-[28px] border-white/[0.06]" />
          <div className="absolute -bottom-28 -left-16 w-72 h-72 rounded-full border-[32px] border-white/[0.05]" />
        </div>

        {/* Close button */}
        <button
          onClick={() => setIsOpen(false)}
          aria-label="Close"
          className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-9 h-9 sm:w-10 sm:h-10 bg-white text-primary hover:bg-primary-50 rounded-full flex items-center justify-center border-2 border-primary transition-transform hover:scale-110 z-10 cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={2.5} />
        </button>

        <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left: message */}
          <div className="flex-1 text-center md:text-left">
            <p className="inline-block text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-white bg-white/15 border border-white/20 rounded-full px-3 py-1 mb-4">
              Say hello to
            </p>
            <p id="welcome-popup-title" className="text-[2.1rem] sm:text-4xl md:text-[2.6rem] font-bold leading-[1.15] tracking-tight">
              Your <span className="text-white underline decoration-accent decoration-4 underline-offset-8">24×7</span>
              <br />
              Travel Expert
            </p>
            <p className="text-primary-100 font-medium text-sm sm:text-base pt-3">
              Get expert advice for smarter, safer travel plans.
            </p>
            <ul className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-2 pt-5">
              {TRUST_POINTS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/90">
                  <Icon className="w-4 h-4 text-primary-200" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: call actions */}
          <div className="flex flex-col items-center shrink-0 w-full md:w-auto">
            <a
              href={`tel:${siteConfig.phone.booking1}`}
              className="group bg-white rounded-full py-4 px-6 sm:px-8 flex items-center justify-center gap-3 hover:bg-primary-50 transition-colors w-full"
            >
              <span className="w-9 h-9 rounded-full bg-accent flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-white fill-white" aria-hidden />
              </span>
              <span className="text-xl sm:text-2xl md:text-[1.7rem] font-bold text-primary-deep tracking-tight whitespace-nowrap">
                {displayNumber(siteConfig.phone.booking1)}
              </span>
            </a>
            <a
              href={`tel:${siteConfig.phone.booking2}`}
              className="mt-3 text-sm font-semibold text-white/90 hover:text-white underline-offset-4 hover:underline"
            >
              or call {displayNumber(siteConfig.phone.booking2)}
            </a>
            <span className="text-primary-200 font-bold text-xs sm:text-sm tracking-[0.15em] uppercase mt-3">
              Talk to us
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
