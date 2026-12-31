"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/src/config/site";
import { Phone, Smartphone, User, LogOut, Menu } from "lucide-react";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const check = () => setIsLoggedIn(!!localStorage.getItem("user_token"));
    check();
    window.addEventListener("user_login", check);
    window.addEventListener("storage", check);
    return () => {
      window.removeEventListener("user_login", check);
      window.removeEventListener("storage", check);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user_token");
    localStorage.removeItem("user_refresh");
    setIsLoggedIn(false);
  };

  return (
    <header className="w-full bg-white z-50 sticky top-0 border-b border-border border-t-4 border-t-primary">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Left: Brand Logo */}
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="flex-shrink-0 inline-flex items-center rounded-xl border border-gray-200 bg-white px-2 pt-2 pb-1 sm:px-3 sm:pt-2.5 sm:pb-1 shadow-sm ring-1 ring-black/[0.02] transition hover:border-primary/60 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <Image
            src={siteConfig.logo}
            alt={siteConfig.name}
            width={454}
            height={133}
            className="w-auto h-9 min-[400px]:h-10 sm:h-11 md:h-12 object-contain"
            priority
          />
        </Link>

        {/* Center: 24x7 Call Badge (Exact Savaari style badge from screenshot) */}
        <div className="hidden lg:flex items-center justify-center">
          <a
            href={`tel:${siteConfig.phone.booking1}`}
            className="inline-flex items-center rounded-lg border-2 border-accent bg-white text-primary overflow-hidden text-xs sm:text-sm font-black hover:opacity-90 transition-all shadow-sm"
          >
            <span className="bg-accent text-white px-3 py-1.5 flex items-center gap-1.5 font-bold">
              <Phone className="w-3.5 h-3.5 fill-current" />
              24x7
            </span>
            <span className="px-3.5 py-1.5 tracking-wide text-primary font-black">
              <bdi dir="ltr">{siteConfig.phone.booking1}</bdi>
            </span>
          </a>
        </div>

        {/* Right Nav Links: Blog, Download App, Login */}
        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/about-us"
            className="hidden md:inline-block whitespace-nowrap text-xs sm:text-sm font-bold text-gray-700 hover:text-primary transition-colors"
          >
            About Us
          </Link>

          <Link
            href="/blogs"
            className="hidden sm:inline-block text-xs sm:text-sm font-bold text-gray-700 hover:text-primary transition-colors"
          >
            Blog
          </Link>

          <Link
            href="/contact-us"
            className="hidden sm:inline-block whitespace-nowrap text-xs sm:text-sm font-bold text-gray-700 hover:text-primary transition-colors"
          >
            Contact Us
          </Link>

          <a
            href="https://play.google.com/store/apps/details?id=com.goindiacab.customer&pcampaignid=web_share"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex whitespace-nowrap items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 hover:border-primary text-gray-700 hover:text-primary font-bold text-xs transition-all shadow-sm"
          >
            <Smartphone className="w-3.5 h-3.5 text-primary" />
            <span>Download App</span>
          </a>

          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="hidden sm:inline-flex whitespace-nowrap items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 hover:border-red-400 text-red-500 hover:text-red-600 font-bold text-xs transition-all shadow-sm cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          ) : (
            <Link
              href="/login"
              className="hidden sm:inline-flex whitespace-nowrap items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 hover:border-primary text-gray-700 hover:text-primary font-bold text-xs transition-all shadow-sm"
            >
              <User className="w-3.5 h-3.5 text-gray-500" />
              <span>Login</span>
            </Link>
          )}

          {/* Mobile / tablet call button: shows the number so it can be read and tapped to call */}
          <a
            href={`tel:${siteConfig.phone.booking1}`}
            aria-label={`Call ${siteConfig.phone.booking1}`}
            className="lg:hidden inline-flex items-center gap-1.5 rounded-lg bg-accent hover:bg-accent-dark text-white px-2.5 py-2 text-[11px] sm:text-sm font-bold whitespace-nowrap shadow-sm active:scale-[0.98] transition"
          >
            <Phone className="w-3.5 h-3.5 fill-current shrink-0" />
            <bdi dir="ltr">{siteConfig.phone.booking1}</bdi>
          </a>

          {/* Mobile Menu Button */}
          <button
            className="xl:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition cursor-pointer"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

      </div>

      {/* Mobile Menu Drawer */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </header>
  );
}
