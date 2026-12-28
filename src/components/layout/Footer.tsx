import Link from "next/link";
import { siteConfig } from "@/src/config/site";
import { MapPin, Phone, Mail, Headset } from "lucide-react";

// Footer link sections. Long lists show the first VISIBLE_LINKS, the rest open with "See more".
const VISIBLE_LINKS = 7;

const headingClass = "text-lg font-bold mb-6 pb-3 lg:min-h-[4.75rem] flex items-end relative after:absolute after:left-0 after:bottom-0 after:h-1 after:w-10 after:rounded-full after:bg-accent-bright";

const linkSections: { title: string; links: [string, string][] }[] = [
  {
    title: "Taxi Tour Packages",
    links: [
      ["/cab-service-in-delhi", "Taxi Package in Delhi"],
      ["/taxi/punjab-taxi-service-from-delhi", "Punjab Taxi Package from Delhi"],
      ["/taxi/uttar-pradesh-taxi-service-from-delhi", "Uttar Pradesh Taxi Package from Delhi"],
      ["/taxi/uttarakhand-taxi-service-from-delhi", "Uttarakhand Taxi Package from Delhi"],
      ["/taxi/rajasthan-taxi-service-from-delhi", "Rajasthan Taxi Package from Delhi"],
      ["/taxi/jammu-kashmir-taxi-service-from-delhi", "Jammu & Kashmir Taxi Package from Delhi"],
      ["/taxi/delhi-to-himachal-taxi-service", "Himachal Tour Package from Delhi"],
    ],
  },
  {
    title: "Popular Routes",
    links: [
      ["/popular-routes/cab-service-in-agra", "Cab Service in Agra"],
      ["/popular-routes/cab-service-in-ayodhya", "Cab Service in Ayodhya"],
      ["/popular-routes/cab-service-in-dehradun", "Cab Service in Dehradun"],
      ["/popular-routes/cab-service-in-jaipur", "Cab Service in Jaipur"],
      ["/popular-routes/cab-service-in-varanasi", "Cab Service in Varanasi"],
      ["/popular-routes/cab-service-in-delhi", "Cab Service in Delhi"],
      ["/popular-routes/cab-service-in-noida", "Cab Service in Noida"],
      ["/popular-routes/cab-service-in-chandigarh", "Cab Service in Chandigarh"],
      ["/popular-routes/best-cab-service-in-chandigarh", "Best Cab Service in Chandigarh"],
      ["/popular-routes/best-cab-service-in-haridwar", "Best Cab Service in Haridwar"],
      ["/taxi-service-in-gurgaon", "Taxi Service in Gurgaon"],
      ["/taxi-service-in-ghaziabad", "Taxi Service in Ghaziabad"],
      ["/taxi-service-in-faridabad", "Taxi Service in Faridabad"],
    ],
  },
  {
    title: "Out Station Taxi Services",
    links: [
      ["/taxi/delhi-to-himachal-taxi-service", "Delhi To Himachal Pradesh Taxi Service"],
      ["/taxi/uttarakhand-taxi-service-from-delhi", "Delhi To Uttarakhand Taxi Service"],
      ["/taxi/jammu-kashmir-taxi-service-from-delhi", "Delhi To Jammu Kashmir Taxi Service"],
      ["/taxi/rajasthan-taxi-service-from-delhi", "Delhi To Rajasthan Taxi Service"],
      ["/taxi/uttar-pradesh-taxi-service-from-delhi", "Delhi To Uttar Pradesh Taxi Service"],
      ["/taxi/punjab-taxi-service-from-delhi", "Delhi To Punjab Taxi Service"],
    ],
  },
  {
    title: "Tempo Traveller in Delhi",
    links: [
      ["/tempo-traveller-on-rent-in-delhi", "Tempo Traveller on Rent in Delhi"],
      ["/9-seater-tempo-traveller-in-delhi", "9 Seater Tempo Traveller"],
      ["/12-seater-tempo-traveller-in-delhi", "12 Seater Tempo Traveller"],
      ["/16-seater-tempo-traveller-in-delhi", "16 Seater Tempo Traveller"],
      ["/20-seater-tempo-traveller-in-delhi", "20 Seater Tempo Traveller"],
      ["/22-seater-tempo-traveller-in-delhi", "22 Seater Tempo Traveller"],
      ["/26-seater-tempo-traveller-in-delhi", "26 Seater Tempo Traveller"],
    ],
  },
  {
    title: "Cabs by City",
    links: [
      ["/cab-service-in-mumbai", "Cab Service in Mumbai"],
      ["/cab-service-in-bangalore", "Cab Service in Bangalore"],
      ["/outstation-cabs-in-hyderabad", "Cab Service in Hyderabad"],
      ["/cab-service-in-ahmedabad", "Cab Service in Ahmedabad"],
      ["/cab-service-in-surat", "Cab Service in Surat"],
      ["/cab-service-in-vadodara", "Cab Service in Vadodara"],
      ["/cab-service-in-rajkot", "Cab Service in Rajkot"],
      ["/cab-service-in-gandhinagar", "Cab Service in Gandhinagar"],
      ["/cab-service-in-bhuj", "Cab Service in Bhuj"],
      ["/cab-service-in-somnath", "Cab Service in Somnath"],
      ["/cab-service-in-dwarka", "Cab Service in Dwarka (Gujarat)"],
      ["/cab-service-in-jamnagar", "Cab Service in Jamnagar"],
      ["/cab-service-in-bhavnagar", "Cab Service in Bhavnagar"],
      ["/cab-service-in-junagadh", "Cab Service in Junagadh"],
      ["/cab-service-in-porbandar", "Cab Service in Porbandar"],
      ["/cab-service-in-anand", "Cab Service in Anand"],
      ["/cab-service-in-bharuch", "Cab Service in Bharuch"],
      ["/cab-service-in-vapi", "Cab Service in Vapi"],
      ["/cab-service-in-valsad", "Cab Service in Valsad"],
      ["/cab-service-in-navsari", "Cab Service in Navsari"],
      ["/cab-service-in-mehsana", "Cab Service in Mehsana"],
      ["/cab-service-in-palanpur", "Cab Service in Palanpur"],
      ["/cab-service-in-morbi", "Cab Service in Morbi"],
      ["/cab-service-in-nadiad", "Cab Service in Nadiad"],
      ["/cab-service-in-surendranagar", "Cab Service in Surendranagar"],
      ["/cab-service-in-ekta-nagar", "Cab Service in Ekta Nagar (Statue of Unity)"],
      ["/cab-service-in-lucknow", "Cab Service in Lucknow"],
      ["/cab-service-in-amritsar", "Cab Service in Amritsar"],
      ["/cab-service-in-udaipur", "Cab Service in Udaipur"],
      ["/cab-service-in-jodhpur", "Cab Service in Jodhpur"],
      ["/cab-service-in-jaisalmer", "Cab Service in Jaisalmer"],
      ["/cab-service-in-ajmer", "Cab Service in Ajmer"],
      ["/cab-service-in-pushkar", "Cab Service in Pushkar"],
      ["/cab-service-in-bikaner", "Cab Service in Bikaner"],
      ["/cab-service-in-kota", "Cab Service in Kota"],
      ["/cab-service-in-mount-abu", "Cab Service in Mount Abu"],
      ["/cab-service-in-alwar", "Cab Service in Alwar"],
      ["/cab-service-in-bharatpur", "Cab Service in Bharatpur"],
      ["/cab-service-in-ranthambore", "Cab Service in Ranthambore"],
      ["/cab-service-in-chittorgarh", "Cab Service in Chittorgarh"],
    ],
  },
  {
    title: "Char Dham from Your City",
    links: [
      ["/char-dham-yatra-taxi-service", "Char Dham Yatra Taxi Service"],
      ["/delhi-to-char-dham-yatra-taxi", "Char Dham Yatra from Delhi"],
      ["/haridwar-to-char-dham-yatra-taxi", "Char Dham Yatra from Haridwar"],
      ["/dehradun-to-char-dham-yatra-taxi", "Char Dham Yatra from Dehradun"],
      ["/rishikesh-to-char-dham-yatra-taxi", "Char Dham Yatra from Rishikesh"],
      ["/char-dham-yatra-taxi-service-from-mumbai", "Char Dham Yatra from Mumbai"],
      ["/char-dham-yatra-taxi-service-from-ahmedabad", "Char Dham Yatra from Ahmedabad"],
      ["/char-dham-yatra-taxi-service-from-pune", "Char Dham Yatra from Pune"],
      ["/char-dham-yatra-taxi-service-from-bangalore", "Char Dham Yatra from Bangalore"],
      ["/char-dham-yatra-taxi-service-from-hyderabad", "Char Dham Yatra from Hyderabad"],
      ["/char-dham-yatra-taxi-service-from-jaipur", "Char Dham Yatra from Jaipur"],
      ["/char-dham-yatra-taxi-service-from-kolkata", "Char Dham Yatra from Kolkata"],
      ["/char-dham-yatra-taxi-service-from-surat", "Char Dham Yatra from Surat"],
      ["/char-dham-yatra-taxi-service-from-rajkot", "Char Dham Yatra from Rajkot"],
      ["/char-dham-yatra-taxi-service-from-agra", "Char Dham Yatra from Agra"],
    ],
  },
  {
    title: "Golden Triangle Taxi",
    links: [
      ["/golden-triangle-with-udaipur-cab", "Golden Triangle with Udaipur"],
      ["/golden-triangle-with-ranthambore-cab", "Golden Triangle with Ranthambore"],
      ["/golden-triangle-with-varanasi-cab", "Golden Triangle with Varanasi"],
      ["/golden-triangle-with-amritsar-cab", "Golden Triangle with Amritsar"],
      ["/golden-triangle-with-ayodhya-cab", "Golden Triangle with Ayodhya"],
      ["/golden-triangle-with-jaisalmer-cab", "Golden Triangle with Jaisalmer"],
      ["/golden-triangle-with-jodhpur-cab", "Golden Triangle with Jodhpur"],
      ["/golden-triangle-with-rishikesh-cab", "Golden Triangle with Rishikesh"],
      ["/golden-triangle-with-fatehpur-sikri-cab", "Golden Triangle with Fatehpur Sikri"],
      ["/golden-triangle-with-pushkar-cab", "Golden Triangle with Pushkar"],
    ],
  },
  {
    title: "Agra & Jaipur Routes",
    links: [
      ["/delhi-to-agra-cab-service", "Delhi to Agra Cab"],
      ["/delhi-to-agra-same-day-return-taxi", "Delhi Agra Same Day Return Taxi"],
      ["/delhi-to-agra-tempo-traveller", "Delhi to Agra Tempo Traveller"],
      ["/noida-to-agra-taxi", "Noida to Agra Taxi"],
      ["/gurgaon-to-agra-taxi", "Gurgaon to Agra Taxi"],
      ["/ghaziabad-to-agra-taxi", "Ghaziabad to Agra Taxi"],
      ["/faridabad-to-agra-taxi", "Faridabad to Agra Taxi"],
      ["/agra-to-delhi-taxi", "Agra to Delhi Taxi"],
      ["/agra-to-jaipur-taxi", "Agra to Jaipur Taxi"],
      ["/delhi-to-jaipur-cab", "Delhi to Jaipur Cab"],
      ["/jaipur-to-delhi-taxi", "Jaipur to Delhi Taxi"],
    ],
  },
  {
    title: "Delhi Outstation Cabs",
    links: [
      ["/delhi-to-haridwar-cab-service", "Delhi to Haridwar Cab"],
      ["/delhi-to-shimla-cab", "Delhi to Shimla Cab"],
      ["/delhi-to-manali-cab", "Delhi to Manali Cab"],
      ["/delhi-to-nainital-cab-service", "Delhi to Nainital Cab"],
      ["/delhi-to-mussoorie-cab-service", "Delhi to Mussoorie Cab"],
      ["/delhi-to-jim-corbett-cab-service", "Delhi to Jim Corbett Cab"],
      ["/delhi-to-rishikesh-cab", "Delhi to Rishikesh Cab"],
      ["/delhi-to-amritsar-cab-service", "Delhi to Amritsar Cab"],
      ["/delhi-to-lucknow-cab-service", "Delhi to Lucknow Cab"],
      ["/delhi-to-chandigarh-cab", "Delhi to Chandigarh Cab"],
      ["/delhi-to-khatu-shyam-cab-service", "Delhi to Khatu Shyam Cab"],
      ["/delhi-to-kasol-cab-service", "Delhi to Kasol Cab"],
      ["/delhi-to-jalandhar-cab-service", "Delhi to Jalandhar Cab"],
      ["/delhi-to-ludhiana-cab-service", "Delhi to Ludhiana Cab"],
      ["/delhi-to-prayagraj-cab-service", "Delhi to Prayagraj Cab"],
      ["/delhi-to-vrindavan-cab-service", "Delhi to Vrindavan Cab"],
      ["/delhi-to-mathura-cab-service", "Delhi to Mathura Cab"],
      ["/delhi-to-pushkar-cab-service", "Delhi to Pushkar Cab"],
      ["/delhi-to-udaipur-cab-service", "Delhi to Udaipur Cab"],
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-gray-900 pt-16 border-t-4 border-primary">
      <div className="max-w-[1400px] mx-auto px-4 xl:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 items-start gap-x-8 gap-y-12 mb-16 relative z-10">
          
          {/* Column 1 - Contact Us */}
          <div>
            <h3 className={headingClass}>Contact Us</h3>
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
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="6.5" cy="13.5" r="4.5"/><circle cx="17.5" cy="13.5" r="4.5"/><circle cx="6.5" cy="13.5" r="1.4" fill="currentColor"/><circle cx="17.5" cy="13.5" r="1.4" fill="currentColor"/><path d="M1.5 7.5h3.3C6.9 6.1 9.4 5.3 12 5.3s5.1.8 7.2 2.2h3.3L20.7 10M1.5 7.5 3.3 10M10 16.5l2 2.7 2-2.7"/></svg>
              </a>
              <a href={siteConfig.social.twitter} aria-label="Go India Cab on X (Twitter)" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-primary-50 text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href={siteConfig.social.linkedin} aria-label="Go India Cab on LinkedIn" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-primary-50 text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {linkSections.map((section, i) => (
            <div key={section.title}>
              <h3 className={headingClass}>{section.title}</h3>
              {/* CSS-only toggle: every link stays in the HTML for search engines. */}
              {section.links.length > VISIBLE_LINKS && (
                <input type="checkbox" id={`footer-more-${i}`} className="peer sr-only" />
              )}
              <ul className="space-y-4 text-sm font-medium text-gray-600 peer-checked:[&>li]:list-item">
                {section.links.map(([href, label], n) => (
                  <li key={href} className={n >= VISIBLE_LINKS ? "hidden" : undefined}>
                    <Link href={href} className="hover:text-primary hover:underline underline-offset-4 transition">{label}</Link>
                  </li>
                ))}
              </ul>
              {section.links.length > VISIBLE_LINKS && (
                <label htmlFor={`footer-more-${i}`} className="mt-4 inline-flex cursor-pointer items-center rounded-full border border-primary px-4 py-1.5 text-xs font-bold text-primary hover:bg-primary hover:text-white transition peer-focus-visible:ring-2 peer-focus-visible:ring-primary [&>.less]:hidden peer-checked:[&>.less]:inline peer-checked:[&>.more]:hidden">
                  <span className="more">See more (+{section.links.length - VISIBLE_LINKS})</span>
                  <span className="less">See less</span>
                </label>
              )}
            </div>
          ))}
        </div>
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
