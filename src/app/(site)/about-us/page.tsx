import { Metadata } from "next";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/common/Container";
import { SectionTitle } from "@/src/components/common/SectionTitle";
import { Breadcrumb } from "@/src/components/common/Breadcrumb";
import { Button } from "@/src/components/common/Button";
import { CheckCircle, Globe, Headset, MapPin, ShieldCheck } from "lucide-react";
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
  /** Real size of a landscape photo, which is shown whole instead of cropped into the tall frame. */
  widePhoto?: { width: number; height: number };
  text: string[];
  opening?: { heading: string; image: { src: string; width: number; height: number; alt: string; caption: string }; paragraphs: string[] };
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
    otherRole: "Co-Founder, Go My Trails Adventures Pvt. Ltd.",
    tagline: "From One Car in 1995 to a Vision for the World.",
    text: [
      "What began with a father’s hard work became a son’s dream, and today, that dream is reaching towards the world.",
    ],
    opening: {
      heading: "1995 – One Car, One Dream, and the Beginning of a Journey",
      image: { src: "/team/jay-prakash-yadav.jpg", width: 1536, height: 1024, alt: "Mr. Jay Prakash Yadav, father of Go India Cab founder Dharmendra Yadav", caption: "Mr. Jay Prakash Yadav, who started the family’s travel business with one car in 1995" },
      paragraphs: [
        "Every great story does not begin with big resources. Some begin with a small step, hard work, and a strong belief in the future.",
        "My story began in 1995, when my father, Mr. Jay Prakash Yadav, started a travel business with just one car. He personally drove the car, picking up and dropping off passengers at airports and railway stations.",
        "Those were very different times. There was no internet or online booking. Building personal connections, working hard, and earning customers’ trust were the most important parts of the business.",
        "My father worked hard to build this small business. Growing up, I watched him manage responsibilities, serve passengers, and remain dedicated to his work.",
        "At that age, I may not have fully understood it, but I was learning some of life’s most valuable lessons just by watching him.",
        "He taught me that a car is only a means of transport. The real value of this business lies in the trust a passenger places in you when they choose you for their journey.",
      ],
    },
    story: [
      {
        heading: "2015 – Taking Forward My Father’s Legacy",
        paragraphs: [
          "As time passed, life brought new responsibilities and opportunities. The year 2015 became an important turning point in my life, as I took responsibility for my father’s travel business.",
          "For me, this was much more than taking over a business. It was about carrying forward the hard work, struggles, and trust that my father had built over the years, starting with just one car.",
          "There were many challenges ahead. On one side was the reputation and customer trust built over the years. On the other was my dream of taking the business forward and adapting it to a changing world.",
          "I started working with dedication, focusing on understanding customers’ needs, making their journeys easier, and providing better travel services.",
          "Whenever a customer completed a journey and thanked us or appreciated our service, it meant much more to me than just positive feedback. It gave me the feeling that my efforts had made a difference in someone’s life.",
          "These small but meaningful moments inspired me to think bigger.",
          "I began asking myself: If we can provide a good and reliable travel experience to a few passengers, why can’t we build a system that offers the same experience to people across India and travellers from around the world?",
          "That thought became the beginning of a bigger dream.",
        ],
      },
      {
        heading: "From an Idea to a Digital Travel Platform",
        paragraphs: [
          "I understood that technology would play a major role in the future of travel. Passengers do not simply need a car. They also need convenience, clear information, transparent pricing, and reliable service.",
          "My vision was never limited to putting bookings online. I wanted to build a system where travellers could easily choose a vehicle according to their needs, make a booking, and enjoy dependable service throughout their journey.",
          "I wanted to take the trust my father had built through personal relationships and bring that same trust to thousands and eventually millions of travellers with the help of technology.",
          "It was not an easy vision to pursue, but one belief always stayed with me: no matter how small the beginning, a strong determination can lead to a much bigger dream.",
        ],
      },
      {
        heading: "Rahul Mishra :– Building a Shared Dream",
        paragraphs: [
          "Every meaningful journey becomes stronger when you have someone beside you who believes in your vision, not just your business.",
          "During this journey, my friend Rahul Mishra became an important part of my story. I brought him into the business as my partner.",
          "Our friendship, mutual trust, and shared passion for the travel industry gave us the strength to move forward together.",
          "We worked towards developing Go India Cab into a travel brand known for convenience, transparency, and reliable travel services.",
          "For us, the goal was not simply to grow a business. It was to build a brand that travellers could trust.",
        ],
      },
      {
        heading: "My Vision: – From India to the World",
        paragraphs: [
          "Today, as the Founder of Go India Cab and Co-Founder of Go My Trails Adventures Pvt. Ltd., I continue to work towards the dream that was inspired by my father’s hard work.",
          "My ambition goes beyond building a cab company. I want to develop a complete travel ecosystem that makes it easier for people from India and around the world to explore India.",
          "I want every international traveller visiting India to experience not only the country’s beauty, but also its culture, warmth, hospitality, and reliable travel services.",
          "My goal is to make sure every traveller has access to comfortable vehicles, dependable drivers, transparent prices, and a memorable journey.",
          "For me, success is not only about building a bigger company or expanding the business. Real success is when a traveller trusts us, begins their journey with us, and reaches their destination with a smile.",
        ],
      },
      {
        heading: "One Car, One Family’s Hard Work, and a Bigger Dream",
        paragraphs: [
          "Whenever I look back, the first thing that comes to my mind is my father’s one car.",
          "It was not just a vehicle. It was the beginning of our family’s hard work, struggles, hopes, and dreams.",
          "Whatever I am trying to build today stands on the foundation of my father’s dedication and the values he taught me.",
          "I feel proud to have the opportunity to carry his hard work forward. My hope is that this journey will become more than just a family or business story. I want it to inspire others who have the courage to start small and dream big.",
          "Because for us, this is not just a cab business.",
          "It is a father’s hard work, a son’s responsibility, the strength of friendship, and a journey built around helping millions of travellers reach their destinations with trust and confidence.",
          "Our story began with one car. Today, our dream is to make travelling in India easier for the world and connect travellers from across the globe with the incredible experiences India has to offer.",
          "From One Car in 1995 to a Vision for the World.",
        ],
      },
    ],
    signature: ["Dharmendra Yadav", "Founder, Go India Cab", "Co-Founder, Go My Trails Adventures Pvt. Ltd."],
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
    photo: "/team/rahul-mishra-office.jpg",
    widePhoto: { width: 1513, height: 1008 },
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
          "I envision building a globally trusted travel and hospitality brand that brings together everything an international traveller needs under one roof carefully selected hotels, reliable transportation, professional local guides, personalised itineraries and seamless travel assistance.",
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

const heroHighlights = [
  { icon: MapPin, title: "Delhi NCR Base", text: "Where our journey began" },
  { icon: Globe, title: "Across India", text: "City rides to multi-day tours" },
  { icon: ShieldCheck, title: "Professional Drivers", text: "Careful and courteous" },
  { icon: Headset, title: "Trip Support", text: "From booking to drop" },
];

const founderSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.fullName,
  url: siteConfig.url,
  founder: founders.map((f) => ({ "@type": "Person", name: f.name, jobTitle: f.role, image: `${siteConfig.url}${f.photo}` })),
};

export default function AboutPage() {
  const story = [
    "At Go India Cab, we believe that every journey is more than just travelling from one destination to another it is an experience built on trust, comfort, reliability and memorable moments.",
    "Established over a decade ago, Go India Cab has evolved from a humble beginning into a growing mobility and travel services brand, with its roots in Delhi NCR and a vision that extends across India. What began with a simple commitment to delivering dependable cab services has grown into a comprehensive travel network, serving individuals, families, corporate travellers and international guests.",
    "As a travel and mobility brand under Go My Trails Adventures Pvt. Ltd., we bring together professional transportation services, thoughtfully planned journeys and a customer-first approach to make travelling across India seamless and convenient.",
    "From premium airport transfers and local city rides to intercity transportation, corporate mobility and customised multi-day holiday journeys, our services are designed to meet the diverse travel needs of modern India.",
    "Our growing network connects travellers to some of India’s most celebrated destinations, including Delhi, Agra, Jaipur, Udaipur, Jodhpur, Jaisalmer, Rishikesh, Manali and beyond.",
    "What truly defines us is not just where we take you, but how we make you feel along the way. With a strong focus on service quality, transparent communication, professional coordination and passenger comfort, we strive to make every journey a smooth and dependable experience.",
    "As we continue to expand our reach and strengthen our presence in the Indian travel industry, our vision remains unchanged to set higher standards in mobility, create lasting customer relationships and become a trusted travel partner for people exploring India."
  ];

  const mission = [
    "At Go India Cab, our mission is to make every journey across India comfortable, reliable and hassle-free. We are committed to providing quality transportation services that combine professional service, well-maintained vehicles and a genuine understanding of our customers’ travel needs.",
    "We aim to build long-term relationships through honest pricing, dependable service and attention to every detail. Whether it is a short city ride, an airport transfer, a corporate journey or a complete holiday across India, we believe every customer deserves the same level of care and commitment.",
    "Our goal is to make travelling easier, bring destinations closer and become a name people trust whenever they plan their next journey."
  ];

  const whyChooseUs = [
    { title: "Reliable Service", text: "We understand the value of your time. Our team works to ensure timely pickups, proper coordination and a hassle-free travel experience." },
    { title: "Wide Travel Network", text: "From local city transfers to long-distance journeys, we serve multiple destinations across India, helping travellers reach where they need to be." },
    { title: "Comfortable Vehicles", text: "We offer a range of vehicles to suit different travel requirements, whether you are travelling alone, with family, in a group or for business." },
    { title: "Professional Drivers", text: "Our focus is on responsible driving, courteous behaviour and making passengers feel comfortable throughout their journey." },
    { title: "Transparent Pricing", text: "We believe customers should know what they are paying for. Our approach is to maintain clear communication about fares and travel arrangements." },
    { title: "Personalised Travel Assistance", text: "Every journey is different. Whether you need an airport pickup, a business transfer or a multi-day holiday package, our team helps arrange travel according to your requirements." },
    { title: "Support When You Need It", text: "From booking confirmation to the completion of your trip, our team remains available to assist with travel-related queries and coordination." },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="border-b border-border bg-gradient-to-br from-primary/10 via-gray-light to-white py-10 md:py-14">
        <Container>
          <Breadcrumb items={[{ label: "About Us" }]} />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
            <div>
              <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-primary shadow-sm">Pan India Cab Service</span>
              <h1 className="mt-4 text-3xl md:text-4xl font-semibold text-dark">About <span className="text-primary">Go India Cab</span></h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-gray-text">
                A cab and travel brand with roots in Delhi NCR, helping families, business travellers and international guests move across India with comfort and confidence.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="#founders">
                  <Button size="lg" className="w-full sm:w-auto">Meet Our Founders</Button>
                </Link>
                <a href={`tel:${siteConfig.phone.booking1}`}>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">Call {siteConfig.phone.booking1}</Button>
                </a>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4">
              {heroHighlights.map(({ icon: Icon, title, text }) => (
                <li key={title} className="rounded-2xl border border-border bg-white p-4 sm:p-5 shadow-sm">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-3 font-bold text-dark">{title}</p>
                  <p className="mt-1 text-sm text-gray-text">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </div>

      <Container className="py-20">
        <div className="max-w-3xl mx-auto mb-24">
          <h2 className="text-2xl font-semibold text-dark mb-3">Our Story</h2>
          <p className="text-lg font-bold text-primary mb-4">Driven by Trust. Defined by Excellence. Connecting India, One Journey at a Time.</p>
          <div className="w-16 h-1 bg-accent-bright mb-6 rounded-full"></div>
          {story.map((t) => (
            <p key={t} className="text-gray-text mb-4 leading-relaxed">{t}</p>
          ))}
          <p className="font-bold text-dark">Go India Cab More Than a Ride, It’s a Better Way to Travel.</p>

          <h2 className="mt-12 text-2xl font-semibold text-dark mb-3">Our Mission</h2>
          <div className="w-16 h-1 bg-accent-bright mb-6 rounded-full"></div>
          {mission.map((t) => (
            <p key={t} className="text-gray-text mb-4 leading-relaxed">{t}</p>
          ))}
          <p className="font-bold text-dark">Our Promise: Your Journey, Our Responsibility.</p>
        </div>

        <section id="founders" className="mb-24 scroll-mt-24">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(founderSchema) }} />
          <SectionTitle title="Meet Our Founders" subtitle="The people behind Go India Cab." />
          <div className="max-w-5xl mx-auto space-y-10">
            {founders.map((f, i) => {
              const story = f.story?.map((block) => (
                <div key={block.paragraphs[0]} className="mt-6">
                  {block.heading && <h4 className="mb-2 text-lg font-bold text-dark">{block.heading}</h4>}
                  {block.paragraphs.map((t) => (
                    <p key={t} className="mb-3 text-gray-text leading-relaxed">{t}</p>
                  ))}
                </div>
              ));
              // Text flows around the photo, so the space below it is never empty
              const wraps = !!f.opening || !!f.widePhoto;
              return (
              <article key={f.name} className="rounded-3xl border border-border bg-gray-50 p-5 sm:p-8">
                {f.opening && (
                  <div className="mb-8 flow-root border-b border-border pb-6">
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">Where it all began, in {f.name}’s words</span>
                    <h3 className="mb-4 mt-3 text-lg md:text-xl font-semibold text-dark">{f.opening.heading}</h3>
                    <figure className="mb-4 w-full max-w-md sm:float-left sm:mr-6">
                      <Image src={f.opening.image.src} alt={f.opening.image.alt} width={f.opening.image.width} height={f.opening.image.height} sizes="(max-width: 640px) 100vw, 448px" className="h-auto w-full rounded-2xl shadow-lg" />
                      <figcaption className="mt-2 text-center text-sm text-gray-500">{f.opening.image.caption}</figcaption>
                    </figure>
                    {f.opening.paragraphs.map((t) => (
                      <p key={t} className="mb-3 text-gray-text leading-relaxed">{t}</p>
                    ))}
                  </div>
                )}
                <div className={wraps ? "flow-root" : `flex flex-col gap-8 ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}>
                  {f.widePhoto ? (
                    <div className="mb-6 w-full sm:float-right sm:ml-6 sm:w-1/2">
                      <Image src={f.photo} alt={`${f.name}, ${f.role} of Go India Cab`} width={f.widePhoto.width} height={f.widePhoto.height} sizes="(max-width: 768px) 100vw, 600px" className="h-auto w-full rounded-2xl shadow-lg" />
                    </div>
                  ) : (
                    <div className={`relative w-full max-w-sm mx-auto shrink-0 aspect-[4/5] overflow-hidden rounded-2xl shadow-lg md:mx-0 md:w-80 ${f.opening ? "mb-8 md:float-left md:mr-8 md:mb-4" : "md:aspect-auto md:self-stretch md:min-h-[420px]"}`}>
                      <Image src={f.photo} alt={`${f.name}, ${f.role} of Go India Cab`} fill sizes="(max-width: 768px) 384px, 320px" className="object-cover object-center" />
                    </div>
                  )}
                  <div className={wraps ? "" : "flex-1"}>
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">{f.role}</span>
                    <h3 className="mt-3 text-xl md:text-3xl font-semibold text-dark">{f.name}</h3>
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
                    {wraps && story}
                  </div>
                </div>
                {!wraps && story}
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
                      <span className="block font-bold text-dark">{f.signature[0]}</span>
                      {f.signature.slice(1).map((line) => (
                        <span key={line} className="block text-sm">{line}</span>
                      ))}
                    </p>
                  )}
                </div>
              </article>
              );
            })}
          </div>
        </section>

        <div className="mb-24">
          <SectionTitle title="Why Choose Go India Cab?" subtitle="Choosing the right travel partner makes all the difference. At Go India Cab, we focus on the things that matter most to our customers — a comfortable ride, dependable service and a smooth travel experience from beginning to end." />
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {whyChooseUs.map((item, index) => (
              <li key={item.title} className="p-6 rounded-2xl bg-gray-50 border border-border">
                <h3 className="font-semibold text-dark">{index + 1}. {item.title}</h3>
                <p className="mt-2 text-gray-text leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ol>
          <div className="max-w-3xl mx-auto mt-12 text-center">
            <h3 className="text-xl font-semibold text-dark">Travel With Confidence</h3>
            <p className="mt-3 text-gray-text leading-relaxed">At Go India Cab, we value the trust our customers place in us. Every booking is an opportunity to serve better, build a lasting relationship and make the journey worth remembering.</p>
            <p className="mt-3 font-bold text-dark">Go India Cab – Your Trusted Partner on Every Journey.</p>
          </div>
        </div>

      </Container>
      
      <StatsSection />
      
      <Container className="py-20 text-center">
        <h2 className="text-2xl font-semibold text-dark mb-6">Ready for a comfortable ride?</h2>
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
