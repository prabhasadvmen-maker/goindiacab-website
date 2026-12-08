"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Car } from "lucide-react";

export type AreaTab = {
  name: string;
  areas: { name: string; slug: string; href: string; titlePrefix: string }[];
};

/** Tab switcher for the area links. Every panel is in the HTML (inactive ones
 *  are hidden), so search engines can follow all the links. */
export function TrustedTabs({ tabs }: { tabs: AreaTab[] }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      <div className="flex justify-center mb-12">
        <div role="tablist" aria-label="Delhi areas" className="inline-flex flex-wrap sm:flex-nowrap neo-pressed p-2 rounded-2xl gap-1">
          {tabs.map((tab, index) => (
            <button
              key={tab.name}
              id={`areas-tab-${index}`}
              role="tab"
              aria-selected={activeTab === index}
              aria-controls={`areas-panel-${index}`}
              onClick={() => setActiveTab(index)}
              type="button"
              className={clsx(
                "px-6 py-3 font-bold text-sm md:text-base transition-all whitespace-nowrap rounded-xl cursor-pointer select-none",
                activeTab === index ? "neo-flat text-primary" : "text-[#718096] hover:text-[#4a5568]"
              )}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.name}
          id={`areas-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`areas-tab-${index}`}
          hidden={activeTab !== index}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
        >
          {tab.areas.map((area, idx) => (
            <Link
              key={`${area.slug}-${idx}`}
              href={area.href}
              prefetch={false}
              className="flex items-center px-4 py-4 rounded-3xl neo-flat group transition-all duration-300 hover:-translate-y-1 border-4 border-[#e0e5ec] cursor-pointer"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center neo-pressed mr-4">
                <Car className="w-6 h-6 text-primary" />
              </div>
              <span className="text-[13px] md:text-[14px] font-extrabold text-[#4a5568] leading-snug group-hover:text-primary transition-colors">
                {area.titlePrefix}<br />{area.name}
              </span>
            </Link>
          ))}
        </div>
      ))}
    </>
  );
}
