import Link from "next/link";
import { fetchGoogleRating } from "@/src/lib/googleRating";
import { CheckCircle2, Award, Star, ArrowRight } from "lucide-react";
import { siteConfig } from "@/src/config/site";

export async function AboutSection() {
  const google = await fetchGoogleRating();
  const points = [
    { title: "Fare Clarity Before Confirmation", desc: "Ask for a full fare breakup including tolls, driver allowance and state taxes." },
    { title: "Verified & Experienced Drivers", desc: "Background-checked professional drivers for every trip." },
    { title: "Multiple Vehicle Options", desc: "Sedan, SUV and Tempo Traveller based on group size and route." },
    { title: "24/7 Customer Support", desc: "Dedicated support team available round the clock." },
  ];

  return (
    <section className="py-16 md:py-24 bg-white border-t border-gray-100 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Stats Grid */}
          <div className="lg:col-span-5 relative">
            <div className="bg-white rounded-3xl p-8 text-gray-900 border border-primary-100 relative z-10 overflow-hidden">
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-primary-50 rounded-full pointer-events-none" />
              
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary font-semibold text-xs mb-6 relative">
                <Award className="w-3.5 h-3.5 text-primary" />
                Trusted Cab Service Across India
              </span>

              <h3 className="text-2xl font-bold mb-6 text-gray-900 leading-snug relative">
                Serving Travellers Across India
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary-50 rounded-2xl p-4 border border-primary-100">
                  <div className="text-3xl font-extrabold text-primary">
                    {siteConfig.stats.yearsOfExperience}
                  </div>
                  <div className="text-xs text-gray-600 font-medium mt-1">Years Experience</div>
                </div>

                <div className="bg-primary-50 rounded-2xl p-4 border border-primary-100">
                  <div className="text-3xl font-extrabold text-primary">
                    {siteConfig.stats.happyCustomers}
                  </div>
                  <div className="text-xs text-gray-600 font-medium mt-1">Happy Customers</div>
                </div>

                <div className="bg-primary-50 rounded-2xl p-4 border border-primary-100">
                  <div className="text-3xl font-extrabold text-primary">
                    {siteConfig.stats.drivingCompleted}
                  </div>
                  <div className="text-xs text-gray-600 font-medium mt-1">Rides Completed</div>
                </div>

                <div className="bg-primary-50 rounded-2xl p-4 border border-primary-100">
                  <div className="flex items-center text-primary gap-1 text-2xl font-extrabold">
                    <span>{google.rating}</span>
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                  <div className="text-xs text-gray-600 font-medium mt-1">Google Rating</div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between text-xs text-gray-700 font-medium">
                <span>Verified Clean Vehicles</span>
                <span>Licensed Driver Fleet</span>
              </div>
            </div>

            {/* Background Decorative Accent */}
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-primary-50 rounded-3xl -z-0 hidden sm:block" />
          </div>

          {/* Right Column: Information & Guarantees */}
          <div className="lg:col-span-7">
            <span className="inline-block px-3.5 py-1 rounded-full bg-accent-50 text-accent-ink ring-1 ring-accent-100 font-semibold text-xs uppercase tracking-wider mb-3">
              About Go India Cab
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight mb-6">
              Cab Service in India for{" "}
              <span className="text-primary">Local, Airport &amp; Outstation Travel</span>
            </h2>

            <div className="space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
              <p className="bg-slate-50 p-4 rounded-xl border-l-4 border-primary">
                <strong className="text-gray-900 font-bold">Go India Cab</strong> helps travellers request local, airport and outstation cab services across India. Choose a vehicle based on your group size, route and travel date, and review the complete fare before confirming.
              </p>
              <p>
                With over <strong className="text-gray-900 font-bold">{siteConfig.stats.yearsOfExperience}</strong> of experience and a track record of <strong className="text-gray-900 font-bold">{siteConfig.stats.happyCustomers} happy customers</strong>, we prioritise safety, comfort and fare transparency on every journey.
              </p>
              <p>
                Planning a trip from Delhi?{" "}
                <Link href="/cab-service-in-delhi" className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dark">
                  Cab Service in Delhi
                </Link>{" "}— explore local, airport and outstation options from the capital.
              </p>
            </div>

            {/* Guarantees Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {points.map((pt) => (
                <div key={pt.title} className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-100 bg-white hover:border-primary-100 hover:shadow-sm transition-all">
                  <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">{pt.title}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{pt.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Button */}
            <Link
              href="/about-us"
              className="inline-flex items-center gap-2.5 bg-primary hover:bg-primary-dark text-white font-bold px-7 py-3.5 rounded-xl shadow-md transition-all hover:translate-x-1"
            >
              <span>Discover More About Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}

