import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import { MapPin, Phone, Mail, Headset } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-gray-900 pt-16 border-t-4 border-primary">
      <div className="max-w-[1400px] mx-auto px-4 xl:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-12 mb-16 relative z-10">
          
          {/* Column 1 - Contact Us */}
          <div>
            <h3 className="text-lg font-bold mb-8 pb-3 relative after:absolute after:left-0 after:bottom-0 after:h-1 after:w-10 after:rounded-full after:bg-accent-bright">Contact Us</h3>
            <ul className="space-y-4 text-sm font-medium text-gray-600">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-primary shrink-0 mt-1" />
                <span className="leading-snug">{siteConfig.address}</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-3 text-primary shrink-0" fill="currentColor" />
                <span>Booking: <a href={`tel:${siteConfig.phone.booking1}`} className="hover:text-primary hover:underline underline-offset-4 transition">{siteConfig.phone.booking1}</a></span>
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-3 text-primary shrink-0" fill="currentColor" />
                <span>Booking: <a href={`tel:${siteConfig.phone.booking2}`} className="hover:text-primary hover:underline underline-offset-4 transition">{siteConfig.phone.booking2}</a></span>
              </li>
              <li className="flex items-center">
                <Headset className="w-4 h-4 mr-3 text-primary shrink-0" />
                <span>Support: <a href={`tel:${siteConfig.phone.support}`} className="hover:text-primary hover:underline underline-offset-4 transition">{siteConfig.phone.support}</a></span>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-3 text-primary shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-primary hover:underline underline-offset-4 transition">{siteConfig.email}</a>
              </li>
            </ul>

            <div className="flex items-center space-x-3 mt-8">
              <a href={siteConfig.social.instagram} aria-label="Go India Cab on Instagram" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-primary-50 text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href={siteConfig.social.facebook} aria-label="Go India Cab on Facebook" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-primary-50 text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href={siteConfig.social.tripadvisor} aria-label="Go India Cab on Tripadvisor" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-primary-50 text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12c0 3.82 2.14 7.14 5.31 8.82l-1.07 2.15c-.17.34-.03.75.31.92.34.17.75.03.92-.31l1.1-2.21c1.1.38 2.29.6 3.53.6s2.43-.22 3.53-.6l1.1 2.21c.17.34.58.48.92.31.34-.17.48-.58.31-.92l-1.07-2.15C19.86 19.14 22 15.82 22 12c0-5.52-4.48-10-10-10zm-3 12c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm6 0c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/></svg>
              </a>
              <a href={siteConfig.social.twitter} aria-label="Go India Cab on X (Twitter)" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-primary-50 text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href={siteConfig.social.linkedin} aria-label="Go India Cab on LinkedIn" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-primary-50 text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2 - Taxi Tour Packages */}
          <div>
            <h3 className="text-lg font-bold mb-8 pb-3 relative after:absolute after:left-0 after:bottom-0 after:h-1 after:w-10 after:rounded-full after:bg-accent-bright">Taxi Tour Packages</h3>
            <ul className="space-y-4 text-sm font-medium text-gray-600">
              <li><Link href="/cab-service-in-delhi" className="hover:text-primary hover:underline underline-offset-4 transition">Taxi Package in Delhi</Link></li>
              <li><Link href="/taxi/punjab-taxi-service-from-delhi" className="hover:text-primary hover:underline underline-offset-4 transition">Punjab Taxi Package from Delhi</Link></li>
              <li><Link href="/taxi/uttar-pradesh-taxi-service-from-delhi" className="hover:text-primary hover:underline underline-offset-4 transition">Uttar Pradesh Taxi Package from Delhi</Link></li>
              <li><Link href="/taxi/uttarakhand-taxi-service-from-delhi" className="hover:text-primary hover:underline underline-offset-4 transition">Uttarakhand Taxi Package from Delhi</Link></li>
              <li><Link href="/taxi/rajasthan-taxi-service-from-delhi" className="hover:text-primary hover:underline underline-offset-4 transition">Rajasthan Taxi Package from Delhi</Link></li>
              <li><Link href="/taxi/jammu-kashmir-taxi-service-from-delhi" className="hover:text-primary hover:underline underline-offset-4 transition">Jammu & Kashmir Taxi Package from Delhi</Link></li>
              <li><Link href="/taxi/delhi-to-himachal-taxi-service" className="hover:text-primary hover:underline underline-offset-4 transition">Himachal Tour Package from Delhi</Link></li>
            </ul>
          </div>

          {/* Column 3 - Popular Routes */}
          <div>
            <h3 className="text-lg font-bold mb-8 pb-3 relative after:absolute after:left-0 after:bottom-0 after:h-1 after:w-10 after:rounded-full after:bg-accent-bright">Popular Routes</h3>
            <ul className="space-y-4 text-sm font-medium text-gray-600">
              <li><Link href="/popular-routes/cab-service-in-agra" className="hover:text-primary hover:underline underline-offset-4 transition">Cab Service in Agra</Link></li>
              <li><Link href="/popular-routes/cab-service-in-ayodhya" className="hover:text-primary hover:underline underline-offset-4 transition">Cab Service in Ayodhya</Link></li>
              <li><Link href="/popular-routes/cab-service-in-dehradun" className="hover:text-primary hover:underline underline-offset-4 transition">Cab Service in Dehradun</Link></li>
              <li>
                <Link href="/popular-routes/cab-service-in-jaipur" className="block pb-4 border-b border-gray-200 hover:text-primary hover:underline underline-offset-4 transition">Cab Service in Jaipur</Link>
              </li>
              <li className="pt-2"><Link href="/popular-routes/cab-service-in-varanasi" className="hover:text-primary hover:underline underline-offset-4 transition">Cab Service in Varanasi</Link></li>
              <li><Link href="/taxi-service-in-gurgaon" className="hover:text-primary hover:underline underline-offset-4 transition">Taxi Service in Gurgaon</Link></li>
              <li><Link href="/taxi-service-in-ghaziabad" className="hover:text-primary hover:underline underline-offset-4 transition">Taxi Service in Ghaziabad</Link></li>
              <li><Link href="/taxi-service-in-faridabad" className="hover:text-primary hover:underline underline-offset-4 transition">Taxi Service in Faridabad</Link></li>
            </ul>
          </div>

          {/* Column 4 - Out Station Taxi Services */}
          <div>
            <h3 className="text-lg font-bold mb-8 pb-3 relative after:absolute after:left-0 after:bottom-0 after:h-1 after:w-10 after:rounded-full after:bg-accent-bright">Out Station Taxi Services</h3>
            <ul className="space-y-4 text-sm font-medium text-gray-600">
              <li><Link href="/taxi/delhi-to-himachal-taxi-service" className="hover:text-primary hover:underline underline-offset-4 transition">Delhi To Himachal Pradesh Taxi Service</Link></li>
              <li><Link href="/taxi/uttarakhand-taxi-service-from-delhi" className="hover:text-primary hover:underline underline-offset-4 transition">Delhi To Uttarakhand Taxi Service</Link></li>
              <li><Link href="/taxi/jammu-kashmir-taxi-service-from-delhi" className="hover:text-primary hover:underline underline-offset-4 transition">Delhi To Jammu Kashmir Taxi Service</Link></li>
              <li><Link href="/taxi/rajasthan-taxi-service-from-delhi" className="hover:text-primary hover:underline underline-offset-4 transition">Delhi To Rajasthan Taxi Service</Link></li>
              <li><Link href="/taxi/uttar-pradesh-taxi-service-from-delhi" className="hover:text-primary hover:underline underline-offset-4 transition">Delhi To Uttar Pradesh Taxi Service</Link></li>
              <li><Link href="/taxi/punjab-taxi-service-from-delhi" className="hover:text-primary hover:underline underline-offset-4 transition">Delhi To Punjab Taxi Service</Link></li>
            </ul>
          </div>
        </div>
        <nav aria-label="Cab service by city" className="border-t border-gray-200 py-6 text-sm font-medium text-gray-600 flex flex-wrap gap-x-5 gap-y-2">
          <span className="font-semibold text-gray-900">Cabs by city:</span>
          <Link href="/cab-service-in-mumbai" className="hover:text-primary hover:underline underline-offset-4 transition">Mumbai</Link>
          <Link href="/cab-service-in-bangalore" className="hover:text-primary hover:underline underline-offset-4 transition">Bangalore</Link>
          <Link href="/outstation-cabs-in-hyderabad" className="hover:text-primary hover:underline underline-offset-4 transition">Hyderabad</Link>
          <Link href="/cab-service-in-ahmedabad" className="hover:text-primary hover:underline underline-offset-4 transition">Ahmedabad</Link>
          <Link href="/cab-service-in-lucknow" className="hover:text-primary hover:underline underline-offset-4 transition">Lucknow</Link>
          <Link href="/cab-service-in-kanpur" className="hover:text-primary hover:underline underline-offset-4 transition">Kanpur</Link>
          <Link href="/cab-service-in-amritsar" className="hover:text-primary hover:underline underline-offset-4 transition">Amritsar</Link>
          <Link href="/cab-service-in-ludhiana" className="hover:text-primary hover:underline underline-offset-4 transition">Ludhiana</Link>
          <Link href="/cab-service-in-jalandhar" className="hover:text-primary hover:underline underline-offset-4 transition">Jalandhar</Link>
          <Link href="/cab-service-in-ambala" className="hover:text-primary hover:underline underline-offset-4 transition">Ambala</Link>
          <Link href="/cab-service-in-azamgarh" className="hover:text-primary hover:underline underline-offset-4 transition">Azamgarh</Link>
        </nav>
      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-50 border-t border-gray-200 py-5">
        <div className="max-w-[1400px] mx-auto px-4 xl:px-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-gray-600">
          <p>Copyright 2021 - {currentYear} Go India Cab – A Unit of Go My Trails Adventures Pvt. Ltd All Rights Reserved</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/international-cab-service" className="hover:text-primary hover:underline underline-offset-4 transition flex items-center">
              <span className="text-[10px] mr-2">◉</span> International Travellers
            </Link>
            <Link href="/privacy-policy" className="hover:text-primary hover:underline underline-offset-4 transition flex items-center">
              <span className="text-[10px] mr-2">◉</span> Privacy
            </Link>
            <Link href="/terms-conditions" className="hover:text-primary hover:underline underline-offset-4 transition flex items-center">
              <span className="text-[10px] mr-2">◉</span> term & conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
