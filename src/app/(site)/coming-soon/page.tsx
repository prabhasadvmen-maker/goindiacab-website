"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/src/config/site";

export default function ComingSoonPage() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date();
    target.setDate(target.getDate() + 30);

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = target.getTime() - now;

      if (diff <= 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-50 rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary-50 rounded-full pointer-events-none" />

      {/* Logo */}
      <div className="mb-8 relative z-10">
        <Image
          src={siteConfig.logo}
          alt={siteConfig.name}
          width={454}
          height={133}
          className="h-14 w-auto bg-white p-1.5 rounded-xl shadow-lg"
          priority
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-2xl w-full">

        {/* Badge */}
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-bold mb-6">
          <Clock className="w-3.5 h-3.5" />
          Something Exciting is Coming
        </span>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 mb-4 leading-tight">
          Coming <span className="text-primary-200">Soon</span>
        </h1>

        <p className="text-gray-600 text-sm sm:text-base mb-10 max-w-md mx-auto leading-relaxed">
          We're working hard to bring you something amazing. Stay tuned for updates!
        </p>

        {/* Countdown Timer */}
        <div className="grid grid-cols-4 gap-3 sm:gap-4 mb-10">
          {[
            { label: "Days", value: timeLeft.days },
            { label: "Hours", value: timeLeft.hours },
            { label: "Minutes", value: timeLeft.minutes },
            { label: "Seconds", value: timeLeft.seconds },
          ].map(({ label, value }) => (
            <div key={label} className="bg-primary-50 border border-primary-100 rounded-2xl p-3 sm:p-4">
              <div className="text-3xl sm:text-4xl font-black text-primary tabular-nums">
                {String(value).padStart(2, "0")}
              </div>
              <div className="text-[10px] sm:text-xs text-gray-500 font-semibold mt-1 uppercase tracking-wider">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-16 h-1 bg-accent-bright rounded-full mx-auto mb-8" />

        {/* Contact Info */}
        <p className="text-gray-600 text-sm mb-4">Need a cab right now? Contact us:</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <a
            href={`tel:${siteConfig.phone.booking1}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-dark transition-all"
          >
            <Phone className="w-4 h-4" />
            {siteConfig.phone.booking1}
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-primary font-bold text-sm hover:bg-primary-50 transition-all border border-primary"
          >
            <Mail className="w-4 h-4" />
            {siteConfig.email}
          </a>
        </div>

        {/* Back to Home */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-primary text-sm font-medium transition-colors"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
