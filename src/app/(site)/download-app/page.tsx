"use client";

import { useState } from "react";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { siteConfig } from "@/src/config/site";
import { CheckCircle2, Star, ShieldCheck, Download, Apple, QrCode, Send, Car, ArrowRight, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.goindiacab.customer&pcampaignid=web_share";

export default function DownloadAppPage() {
  const [mobileNum, setMobileNum] = useState("");
  const [sent, setSent] = useState(false);

  const handleSendLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobileNum) {
      setSent(true);
      setTimeout(() => setSent(false), 4000);
      setMobileNum("");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1380px] mx-auto px-4 py-3">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Download App" }
            ]}
          />
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 pt-8">
        
        {/* Main Banner Hero */}
        <div className="bg-white border border-primary-100 rounded-3xl overflow-hidden mb-8 relative flex flex-col lg:block">
          {/* Photo: behind the right side on desktop, below the text on phones */}
          <div className="order-last relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-[46%]">
            <Image
              src="/download-app-banner.svg"
              alt="GoIndiaCab cab on a hill road with signboards for Delhi, Agra, Jaipur, Shimla, Nainital and Haridwar"
              fill
              unoptimized
              loading="eager"
              className="object-cover object-right-bottom"
            />
          </div>

          <div className="relative p-6 sm:p-10 space-y-5 lg:w-[60%]">
            <span className="inline-flex items-center gap-2 bg-primary-50 border border-primary-100 text-primary text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-full">
              <ArrowRight className="w-4 h-4" />
              One-Way Outstation Cab Service
            </span>

            <h1 className="text-2xl sm:text-3xl xl:text-4xl font-semibold leading-tight text-gray-900">
              Book One-Way Outstation Cabs & Travel Your Way with <span className="text-primary">GoIndiaCab</span>
            </h1>

            <p className="text-gray-600 text-sm sm:text-base font-medium leading-relaxed max-w-xl">
              Travel from one city to another without paying for a round trip. Book a private one-way cab for comfortable, convenient, and hassle-free intercity travel across India.
            </p>

            <div className="grid grid-cols-3 gap-3 max-w-xl">
              <div className="bg-white/95 border border-primary-100 rounded-2xl p-3 sm:p-4 text-center shadow-sm">
                <ArrowRight className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="text-xs sm:text-sm font-black text-gray-900">One-Way Trips</div>
                <div className="text-[10px] sm:text-xs text-gray-500 font-medium">Pay for one-way travel</div>
              </div>
              <div className="bg-white/95 border border-primary-100 rounded-2xl p-3 sm:p-4 text-center shadow-sm">
                <Car className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="text-xs sm:text-sm font-black text-gray-900">Private Cabs</div>
                <div className="text-[10px] sm:text-xs text-gray-500 font-medium">Sedan, SUV &amp; Tempo Traveller</div>
              </div>
              <div className="bg-white/95 border border-primary-100 rounded-2xl p-3 sm:p-4 text-center shadow-sm">
                <ShieldCheck className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="text-xs sm:text-sm font-black text-gray-900">Reliable Travel</div>
                <div className="text-[10px] sm:text-xs text-gray-500 font-medium">Professional and experienced drivers</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-1">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent hover:bg-accent-dark text-white font-black text-sm px-6 py-3.5 rounded-2xl flex items-center gap-2 shadow-lg shadow-accent/30 transition"
              >
                <Download className="w-5 h-5" />
                Download App
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/contact-us"
                className="bg-white border border-gray-300 hover:border-primary text-gray-900 font-black text-sm px-6 py-3.5 rounded-2xl flex items-center gap-2 transition"
              >
                <Tag className="w-5 h-5 text-primary" />
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Install: store buttons and QR code */}
        <div className="bg-white border border-primary-100 rounded-3xl p-6 sm:p-10 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">Get the GoIndiaCab App</h2>

            <div className="flex flex-wrap gap-4">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-gray-300 text-gray-900 font-extrabold px-6 py-3.5 rounded-2xl flex items-center gap-3 hover:bg-gray-50 transition"
              >
                <Download className="w-6 h-6 text-primary" />
                <div className="text-left">
                  <div className="text-[10px] uppercase font-bold text-gray-500 leading-none">GET IT ON</div>
                  <div className="text-sm font-black leading-tight">Google Play</div>
                </div>
              </a>

              <div
                aria-disabled="true"
                className="bg-gray-900 text-white font-extrabold px-6 py-3.5 rounded-2xl flex items-center gap-3 opacity-70 cursor-default select-none"
              >
                <Apple className="w-6 h-6 text-white" />
                <div className="text-left">
                  <div className="text-[10px] uppercase font-bold text-gray-300 leading-none">App Store</div>
                  <div className="text-sm font-black leading-tight">Coming Soon</div>
                </div>
              </div>
            </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-xl border border-primary-100">
                  <Star className="w-5 h-5 text-accent fill-accent" />
                  <div>
                    <div className="text-xs font-bold text-gray-900">4.9 / 5 Rating</div>
                    <div className="text-[10px] text-gray-500">10K+ Active Users</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-xl border border-primary-100">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <div>
                    <div className="text-xs font-bold text-gray-900">100% Safe Rides</div>
                    <div className="text-[10px] text-gray-500">Verified Drivers</div>
                  </div>
                </div>
              </div>
          </div>

          <div className="lg:col-span-5">
              <div className="bg-primary-50 p-6 rounded-3xl border border-primary-100 text-center max-w-sm w-full mx-auto">
                <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <QrCode className="w-9 h-9" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Scan to Install</h3>
                <p className="text-xs text-gray-600 mb-4">Point your phone camera at the QR code to install GoIndiaCab from Google Play.</p>
                
                <div className="bg-white p-4 rounded-2xl inline-block shadow-inner mb-4">
                  <Image
                    src="/app-qr-playstore.svg"
                    alt="QR code to install the GoIndiaCab app from Google Play"
                    unoptimized
                    width={160}
                    height={160}
                    className="w-44 h-44 object-contain mx-auto"
                  />
                </div>

                {/* SMS Link Input */}
                <form onSubmit={handleSendLink} className="space-y-2">
                  <p className="text-xs font-bold text-gray-700">Or get app link via SMS:</p>
                  <div className="flex gap-2">
                    <input
                      type="tel"
                      value={mobileNum}
                      onChange={(e) => setMobileNum(e.target.value)}
                      placeholder="Enter 10-digit mobile"
                      required
                      className="w-full px-3 py-2 text-xs font-bold text-gray-900 bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-primary"
                    />
                    <button
                      type="submit"
                      className="bg-accent hover:bg-accent-dark text-white px-3 py-2 rounded-xl text-xs font-black flex items-center gap-1 flex-shrink-0 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Send
                    </button>
                  </div>
                  {sent && (
                    <p className="text-xs font-bold text-emerald-600 mt-1">
                      ✅ App link sent successfully!
                    </p>
                  )}
                </form>
              </div>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary flex items-center justify-center font-black">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-[17px] font-semibold text-gray-900">Instant Cab Booking</h3>
            <p className="text-xs text-gray-600 font-medium leading-relaxed">
              Book One-Way, Round-Trip, Airport Transfers & Hourly Rentals in just 3 easy steps.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-accent-50 text-accent-ink flex items-center justify-center font-black">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-[17px] font-semibold text-gray-900">Live GPS Driver Tracking</h3>
            <p className="text-xs text-gray-600 font-medium leading-relaxed">
              Track driver status, ETA, route navigation and share your trip details live with your family.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black">
              <Star className="w-6 h-6" />
            </div>
            <h3 className="text-[17px] font-semibold text-gray-900">Exclusive App Discounts</h3>
            <p className="text-xs text-gray-600 font-medium leading-relaxed">
              Enjoy FLAT ₹500 OFF on your first outstation ride when you book through our mobile app.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
