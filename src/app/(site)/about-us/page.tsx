import { Metadata } from "next";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/common/Container";
import { SectionTitle } from "@/src/components/common/SectionTitle";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { Button } from "@/src/components/common/Button";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { StatsSection } from "@/src/components/home/StatsSection";

export const metadata: Metadata = {
  title: "About Us – Our Founders | Go India Cab",
  description: "About Go India Cab, a Pan India cab service based in Delhi: our story, mission and founders Dharmendra Yadav and Rahul Mishra.",
  alternates: { canonical: `${siteConfig.url}/about-us` }
};

const founders: {
  name: string;
  role: string;
  otherRole?: string;
  photo: string;
  text: string[];
  story?: { heading?: string; paragraphs: string[] }[];
  signature?: string[];
  points: string[];
  tagline?: string;
  vision?: string;
  quote?: string;
}[] = [
  {
    name: "Dharmendra Yadav",
    role: "Founder",
    photo: "/team/dharmendra-yadav.jpg",
    tagline: "Building India's Next Travel-Tech Brand 🇮🇳",
    text: [
      "Dharmendra Yadav is the Founder of Go India Cab, with a vision to build India's next travel-tech brand, one that brings technology and genuine hospitality together.",
      "He believes that booking a ride should be as easy as sending a message: a clear fare, a confirmed driver and support that answers when it matters. Under his leadership, Go India Cab is working towards a simpler, smarter and more transparent way to travel across India.",
    ],
    vision: "To make Go India Cab a trusted Indian travel-tech brand for travellers at home and from around the world.",
    points: [
      "Technology that makes booking simple",
      "Transparent and fair pricing",
      "Reliable drivers and well-maintained vehicles",
      "Customer support that stays with the journey",
    ],
    quote: "We are not just moving people from one place to another. We are building a travel experience India can be proud of.",
  },
  {
    name: "Rahul Mishra",
    role: "Co-Founder",
    otherRole: "Founder, Go My Trails Adventures Pvt. Ltd.",
    photo: "/team/rahul-mishra.jpg",
    tagline: "Taking Indian Travel to the World 🌍",
    text: [
      "My journey in the travel industry is not just a story of building a business; it is a story of belief, determination, relationships and a dream that started long before the company existed.",
      "My connection with the travel industry goes back to 2012, when I first became familiar with the world of travel through my family’s legacy. What began as an interest gradually developed into a vision to create something meaningful of my own.",
      "In 2018, alongside my friend and business partner Dharmendra, I took the first step towards that vision by establishing Go India Cab. We had no established network, no marketing support, no big office setup and very limited financial resources. What we had was the courage to start, the willingness to work hard and the determination to earn people’s trust.",
    ],
    story: [
      {
        paragraphs: [
          "We personally visited offices, met people, walked from one place to another and introduced our services. Every meeting, every challenge and every small opportunity became a building block of our journey.",
          "With time, that small beginning evolved into a bigger vision, leading to the establishment of Go My Trails Adventures Private Limited, where I serve as the Founder, while also continuing my journey as Co-Founder of Go India Cab.",
          "Today, our ambition is to make travelling across India a seamless, comfortable and memorable experience for people from every corner of the world.",
        ],
      },
      {
        heading: "My Vision: Taking Indian Travel to the World",
        paragraphs: [
          "I envision building a globally trusted travel and hospitality brand that brings together everything an international traveller needs under one roof — carefully selected hotels, reliable transportation, professional local guides, personalised itineraries and seamless travel assistance.",
          "I strongly believe that international travellers deserve more than just a holiday package. They deserve authentic experiences, transparent services, genuine hospitality and a team that takes responsibility for every detail of their journey.",
        ],
      },
      {
        heading: "Beyond Business, A Lifelong Mission",
        paragraphs: [
          "I don’t see travel as just an industry or a source of business. I see it as an opportunity to connect cultures, create memories, build relationships and showcase the incredible diversity of India to the world.",
          "My goal is not simply to build another travel company. It is to create a name that international travellers, travel agencies and global business partners recognise for trust, quality, commitment and excellence.",
          "The journey that started with limited resources in 2018 continues with an unlimited vision today.",
        ],
      },
    ],
    signature: ["Rahul Mishra", "Founder, Go My Trails Adventures Private Limited", "Co-Founder, Go India Cab"],
    points: ["International travellers", "Global travel partnerships", "Customised itineraries", "Transparent service"],
    quote: "We started with a dream. We are building it with dedication. And we aspire to take it to the world.",
  },
];

const founderSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.fullName,
  url: siteConfig.url,
  founder: founders.map((f) => ({ "@type": "Person", name: f.name, jobTitle: f.role, image: `${siteConfig.url}${f.photo}` })),
};

export default function AboutPage() {
  const whyChooseUs = [
    "100% Guaranteed Lowest Price",
    "Verified & Experienced Drivers",
    "No Hidden Charges",
    "24/7 Customer Support",
    "Well-Maintained Fleets",
    "On-Time Service Guarantee"
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-gray-light py-12 md:py-16 border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: "About Us" }]} />
          <h1 className="text-4xl md:text-5xl font-bold text-dark mt-4">About <span className="text-primary">Go India Cab</span></h1>
        </Container>
      </div>

      <Container className="py-20">
        <div className="max-w-3xl mx-auto mb-24">
          <div>
            <h2 className="text-3xl font-bold text-dark mb-6">Our Story</h2>
            <div className="w-16 h-1 bg-accent-bright mb-6 rounded-full"></div>
            <p className="text-gray-text mb-4 leading-relaxed">
              Founded over a decade ago, <strong>Go India Cab</strong> has grown to become one of the most trusted and reliable Pan India cab service providers, with its home base in Delhi NCR. What started with a small fleet of cars has now expanded into a comprehensive travel solutions network.
            </p>
            <p className="text-gray-text mb-8 leading-relaxed">
              We are a unit of Go My Trails Adventures Pvt. Ltd, offering safe, comfortable and affordable cab service across India, from Delhi, Mumbai and Bangalore to Jaipur, Chandigarh and Amritsar. Whether it&apos;s a quick local drop, a corporate trip, or a multi-day outstation tour, we treat every journey with the utmost care and professionalism.
            </p>

            <h3 className="text-xl font-bold text-dark mb-4">Mission & Vision</h3>
            <p className="text-gray-text leading-relaxed">
              Our mission is to redefine the travel experience by offering unmatched customer service, transparent pricing, and uncompromising safety standards. We envision becoming the leading choice for mobility across India, connecting people to their destinations with smiles.
            </p>
          </div>
        </div>

        <section id="founders" className="mb-24 scroll-mt-24">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(founderSchema) }} />
          <SectionTitle title="Meet Our Founders" subtitle="The people behind Go India Cab." />
          <div className="max-w-5xl mx-auto space-y-10">
            {founders.map((f, i) => (
              <article key={f.name} className="rounded-3xl border border-border bg-gray-50 p-5 sm:p-8">
                <div className={`flex flex-col gap-8 ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}>
                  <div className="relative w-full max-w-sm mx-auto shrink-0 aspect-[4/5] overflow-hidden rounded-2xl shadow-lg md:mx-0 md:w-80 md:aspect-auto md:self-stretch md:min-h-[420px]">
                    <Image src={f.photo} alt={`${f.name}, ${f.role} of Go India Cab`} fill sizes="(max-width: 768px) 384px, 320px" className="object-cover object-center" />
                  </div>
                  <div className="flex-1">
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">{f.role}</span>
                    <h3 className="mt-3 text-2xl md:text-3xl font-bold text-dark">{f.name}</h3>
                    {f.otherRole && <p className="mt-1 text-sm font-semibold text-gray-text">{f.otherRole}</p>}
                    {f.tagline && (
                      <p className="mt-1 text-lg font-bold text-primary">
                        {f.tagline.replace(" 🇮🇳", "")}
                        {f.tagline.includes("🇮🇳") && (
                          // Windows has no flag emoji, so the flag is drawn here
                          <span role="img" aria-label="India" className="ml-2 inline-block h-3.5 w-5 rounded-[2px] border border-border bg-[linear-gradient(#ff9933_33%,#fff_33%_66%,#138808_66%)]" />
                        )}
                      </p>
                    )}
                    <div className="my-4 h-1 w-12 rounded-full bg-accent-bright"></div>
                    {f.text.map((t) => (
                      <p key={t} className="mb-3 text-gray-text leading-relaxed">{t}</p>
                    ))}
                    {f.vision && (
                      <>
                        <h4 className="mt-5 text-lg font-bold text-dark">Vision</h4>
                        <p className="mt-1 text-gray-text leading-relaxed">{f.vision}</p>
                      </>
                    )}
                  </div>
                </div>
                {f.story?.map((block) => (
                  <div key={block.paragraphs[0]} className="mt-6">
                    {block.heading && <h4 className="mb-2 text-lg font-bold text-dark">{block.heading}</h4>}
                    {block.paragraphs.map((t) => (
                      <p key={t} className="mb-3 text-gray-text leading-relaxed">{t}</p>
                    ))}
                  </div>
                ))}
                <div className="mt-8 border-t border-border pt-6">
                  <h4 className="text-lg font-bold text-dark">Focus areas</h4>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {f.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 font-semibold text-dark">
                        <CheckCircle className="w-5 h-5 shrink-0 text-accent" /> {point}
                      </li>
                    ))}
                  </ul>
                  {f.quote && (
                    <blockquote className="mt-6 border-l-4 border-accent pl-4 text-lg italic text-dark">&ldquo;{f.quote}&rdquo;</blockquote>
                  )}
                  {f.signature && (
                    <p className="mt-4 text-gray-text">
                      <span className="block font-bold text-dark">— {f.signature[0]}</span>
                      {f.signature.slice(1).map((line) => (
                        <span key={line} className="block text-sm">{line}</span>
                      ))}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="mb-24">
          <SectionTitle title="Why Choose Us" subtitle="We stand out from the competition because we put our customers first." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {whyChooseUs.map((point, index) => (
              <div key={index} className="flex items-start p-6 rounded-2xl bg-gray-50 border border-border">
                <CheckCircle className="w-6 h-6 text-accent shrink-0 mr-4 mt-0.5" />
                <p className="font-semibold text-dark">{point}</p>
              </div>
            ))}
          </div>
        </div>

      </Container>
      
      <StatsSection />
      
      <Container className="py-20 text-center">
        <h2 className="text-3xl font-bold text-dark mb-6">Ready for a comfortable ride?</h2>
        <p className="text-gray-text mb-8 max-w-2xl mx-auto text-lg">Book your cab today and experience the difference with Go India Cab. Our drivers are waiting to serve you.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/paynow">
            <Button size="lg">Book Your Ride Now</Button>
          </Link>
          <a href={`tel:${siteConfig.phone.booking1}`}>
            <Button size="lg" variant="outline">Call {siteConfig.phone.booking1}</Button>
          </a>
        </div>
      </Container>
    </div>
  );
}
