"use client";

import { useId, useState } from "react";
import { CheckCircle, User, Phone, MapPin, Navigation, ArrowRight, ShieldCheck, MessageCircle } from "lucide-react";
import clsx from "clsx";
import { siteConfig } from "@/src/config/site";
import { track } from "@/src/lib/analytics";

interface BookingFormProps {
  variant?: 'hero' | 'sidebar' | 'page';
}

/** Booking number in international format for wa.me links (e.g. 919792000555). */
const WA_NUMBER = siteConfig.phone.booking1.replace(/\D/g, "");

/**
 * The enquiry is sent to Go India Cab on WhatsApp: submitting opens WhatsApp (app or web) with the
 * details already typed in, and the visitor taps Send. The page it was sent from is included so the
 * team knows which route or service the visitor was looking at.
 */
function whatsappUrl(form: HTMLFormElement): string {
  const v = (name: string) => String(new FormData(form).get(name) ?? "").trim();
  const lines = [
    "Hi Go India Cab, I want to book a cab.",
    "",
    `Name: ${v("name")}`,
    `Phone: ${v("phone")}`,
    `Pickup: ${v("pickup")}`,
    `Drop: ${v("drop")}`,
    "",
    `Page: ${document.title.split("|")[0].trim()}`,
    window.location.href.split("#")[0],
  ];
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function BookingForm({ variant = 'hero' }: BookingFormProps) {
  const [status, setStatus] = useState<'idle' | 'success'>('idle');
  const [waLink, setWaLink] = useState("");
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = whatsappUrl(e.currentTarget);
    setWaLink(url);
    // Opened straight from the submit click so pop-up blockers allow it; if a new tab is still
    // blocked, open WhatsApp in this tab instead.
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = url;
    track("enquiry_submit", { form: "booking" });
    setStatus('success');
  };

  const containerClass = clsx(
    "bg-white rounded-2xl border border-gray-100 shadow-xl p-6 md:p-8 w-full transition-all duration-300",
    variant === 'hero' ? "max-w-md mx-auto xl:mx-0 xl:ml-auto" : "max-w-4xl mx-auto"
  );

  if (status === 'success') {
    return (
      <div className={clsx(containerClass, "flex flex-col items-center justify-center text-center py-12")}>
        <div className="w-16 h-16 rounded-full bg-green-50 text-green-600 flex items-center justify-center mb-4">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Almost done!</h3>
        <p className="text-gray-600 text-sm max-w-sm">
          WhatsApp has opened with your booking details. Tap <strong>Send</strong> there and our team will reply with the fare.
        </p>
        {/* A button, not a link: the address holds name and phone, which Analytics would record as a link click. */}
        <button
          type="button"
          onClick={() => {
            track("whatsapp_click", { page_path: window.location.pathname });
            window.open(waLink, "_blank", "noopener,noreferrer");
          }}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-whatsapp hover:bg-whatsapp-dark text-white font-bold px-5 py-3 transition"
        >
          <MessageCircle className="w-4 h-4" /> Open WhatsApp again
        </button>
        <p className="text-gray-500 text-xs mt-4">
          No WhatsApp? Call us on <a href={`tel:${siteConfig.phone.booking1}`} className="font-semibold text-primary">{siteConfig.phone.booking1}</a>
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-3 text-xs font-semibold text-gray-500 underline underline-offset-2 hover:text-primary">
          Send another enquiry
        </button>
      </div>
    );
  }

  const isPageVariant = variant === 'page';

  return (
    <div className={containerClass}>
      {variant !== 'page' && (
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
          <div>
            <h3 className="text-xl font-bold text-gray-900">
              {variant === 'hero' ? 'Get Instant Fare Quote' : 'Book Your Ride'}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">Lowest Prices Guaranteed Across India</p>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-primary-50 text-primary">
            <ShieldCheck className="w-3.5 h-3.5 mr-1" />
            100% Safe
          </span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" aria-label="Cab booking enquiry">
        <div className={clsx("grid gap-4", isPageVariant ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1")}>
          {/* Full Name */}
          <div>
            <label htmlFor={id("name")} className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">
              Full Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                id={id("name")}
                name="name"
                required
                className="w-full pl-10 pr-4 py-3 bg-gray-50/80 border border-gray-200 rounded-xl text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                placeholder="e.g. Rahul Sharma"
              />
            </div>
          </div>

          {/* Contact Number */}
          <div>
            <label htmlFor={id("phone")} className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">
              Contact Number
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <Phone className="w-4 h-4" />
              </div>
              <input
                type="tel"
                id={id("phone")}
                name="phone"
                required
                pattern="[0-9]{10}"
                title="Please enter a valid 10-digit phone number"
                className="w-full pl-10 pr-4 py-3 bg-gray-50/80 border border-gray-200 rounded-xl text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                placeholder="9876543210"
              />
            </div>
          </div>

          {/* Pickup Location */}
          <div>
            <label htmlFor={id("pickup")} className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">
              Pickup Location
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-primary">
                <MapPin className="w-4 h-4" />
              </div>
              <input
                type="text"
                id={id("pickup")}
                name="pickup"
                required
                className="w-full pl-10 pr-4 py-3 bg-gray-50/80 border border-gray-200 rounded-xl text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                placeholder="e.g. Delhi Airport / Connaught Place"
              />
            </div>
          </div>

          {/* Drop Location */}
          <div>
            <label htmlFor={id("drop")} className="block text-xs font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">
              Drop Location
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-accent">
                <Navigation className="w-4 h-4" />
              </div>
              <input
                type="text"
                id={id("drop")}
                name="drop"
                required
                className="w-full pl-10 pr-4 py-3 bg-gray-50/80 border border-gray-200 rounded-xl text-sm font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                placeholder="e.g. Jaipur / Agra / Shimla"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-4 bg-accent hover:bg-accent-dark text-white font-bold py-3.5 px-6 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.99] disabled:opacity-75"
        >
          <span>Get Best Price Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

