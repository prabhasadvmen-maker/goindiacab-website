import type { InternationalPage } from "@/src/data/internationalPages"
import type { RateLabels } from "./helpers"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"

const RO_RATES: RateLabels = {
  vehicle: "Vehicul",
  seats: "Locuri",
  pkg80: "8 ore / 80 km",
  pkg100: "10 ore / 100 km",
  extraKm: "Km suplimentar",
  perKm: "Tarif pe km",
  localCaption: "Pachete pe ore în Delhi și împrejurimi, tarife publicate în rupii indiene. Taxele de drum, parcarea, taxa de intrare în state, suprataxa de noapte și GST se adaugă, dacă oferta nu precizează altfel.",
  outCaption: "Călătorii în afara orașului, tarif pe kilometru în rupii indiene. Diurna șoferului, taxele de drum, parcarea și taxele statelor apar separat în ofertă.",
  tempo: "Tempo Traveller (microbuz)",
  seatsWord: "locuri",
}

export const roRO: InternationalPage = {
  locale: "ro-RO",
  code: "ro",
  country: "România",
  short: "România",
  flag: "🇷🇴",
  lang: "ro",
  inlineLinks: true,
  related: ["hu-HU", "el-GR", "it-IT", "fr-FR"],
  h1: "Mașină cu șofer în India pentru călătorii din România",
  h1Tagline: "Triunghiul de Aur cu buget clar, calculat pe kilometru",
  metaTitle: "Mașină cu șofer în India – Triunghiul de Aur, preț clar pe km",
  metaDescription:
    "Călătoriți din România în India? Mașină cu șofer de la aeroportul din Delhi la Taj Mahal, Jaipur și Rishikesh. Preț pe km în rupii, sedan de la ₹11/km, exemple de buget complete.",
  metaDescriptionShort: "Triunghiul de Aur cu șofer privat și buget calculat dinainte",
  primaryKeyword: "mașină cu șofer în India",
  secondaryKeywords: ["șofer privat India", "Triunghiul de Aur India", "transfer aeroport Delhi", "cât costă un șofer în India"],
  intro:
    "Zburați din București sau Cluj spre Delhi? Rezervați o mașină cu șofer pentru transferul de la aeroport, Taj Mahal sau un circuit complet, cu prețul stabilit în scris înainte de plecare. Vedeți tarifele în căutarea de mai sus sau [scrieți-ne pe WhatsApp](" + WA + ").",
  ui: {
    hub: "Călători internaționali",
    relatedServices: "Servicii conexe",
    moreWays: "Alte moduri de a călători",
    searchBook: "Caută și rezervă",
    otherCountries: "Călătoriți din altă țară?",
    allCountries: "Toate țările",
    faqTitle: "Întrebări frecvente",
  },
  sections: [
    {
      kind: "intro",
      heading: "Prima călătorie în India, fără surprize la preț",
      blocks: [
        p("Pentru mulți călători din România, India este o destinație visată de mult, dar și una la care contează bugetul. Cel mai frecvent circuit pentru o primă vizită este **Triunghiul de Aur**: Delhi, Agra cu **Taj Mahal** și Jaipur, „orașul roz”. Întrebarea care apare mereu este simplă: cât costă transportul, de fapt?"),
        p("Pe această pagină găsiți răspunsul cu cifre. Prețurile noastre sunt publicate, iar pentru drumurile în afara orașului se calculează **pe kilometru**, nu pe persoană. Astfel, puteți estima singuri costul înainte să cereți oferta."),
        p("Condusul pe cont propriu nu este recomandat: se circulă pe stânga, traficul este aglomerat și imprevizibil, iar pe drum întâlniți camioane, tractoare, vaci și ricșe. Soluția obișnuită este **mașina cu șofer**. **Go India Cab** este o companie de taxi din Delhi: oferim vehiculul, șoferul și o ofertă scrisă în rupii. Nu suntem agenție de turism și nu rezervăm hoteluri sau ghizi. Echipa noastră vorbește engleză și hindi; șoferii vorbesc hindi și engleză la niveluri diferite, nu română."),
      ],
    },
    {
      kind: "why",
      heading: "Ce primiți",
      blocks: [
        ul(
          "**Mașina doar pentru voi** – opriri pentru poze, ceai sau un ocol când doriți.",
          "**Preț detaliat** – kilometri, diurna șoferului, taxe de drum și taxe ale statelor, separat.",
          "**Preluare de la aeroport** cu urmărirea zborului.",
          "**Același șofer** pe tot circuitul.",
          "**Bagajele rămân în mașină** cât vizitați.",
          "**Asistență non-stop** la telefon și pe WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Sosirea în Delhi",
      blocks: [
        p("Din România se zboară spre Delhi cu escală, de obicei prin Orientul Mijlociu, Istanbul sau un aeroport european. Aterizați la **Terminalul 3 al aeroportului Indira Gandhi**. India este **cu 3 ore și 30 de minute înaintea României iarna** și cu 2 ore și 30 de minute vara."),
        ol(
          "Treceți de controlul pașapoartelor cu viza electronică și luați bagajele.",
          "Conectați-vă la Wi-Fi-ul aeroportului și scrieți-i șoferului pe WhatsApp; numărul este în confirmare.",
          "Vă întâlniți în zona de preluare din fața sălii de sosiri.",
          "Până la hotelurile din centrul orașului durează 30–60 de minute, în funcție de trafic."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Exemple de buget pentru transport",
      blocks: [
        p("Iată cât costă doar kilometrii pentru trei trasee obișnuite, la tarifele noastre publicate:"),
        table(
          ["Traseu", "Km aprox.", "Sedan ₹11/km", "Ertiga ₹14/km", "Innova Crysta ₹16/km"],
          [
            ["Delhi → Agra → Delhi (excursie de o zi)", "460", "₹5.060", "₹6.440", "₹7.360"],
            ["Triunghiul de Aur: Delhi → Agra → Jaipur → Delhi", "750", "₹8.250", "₹10.500", "₹12.000"],
            ["Triunghiul de Aur + Rishikesh dus-întors", "1.230", "₹13.530", "₹17.220", "₹19.680"],
          ],
          "Doar costul kilometrilor. Se adaugă diurna șoferului pentru fiecare zi, taxele de drum, parcarea și taxele statelor; toate apar separat în ofertă."
        ),
        p("**Atenție la zilele fără drum:** dacă stați două zile în Jaipur și mașina rămâne cu voi, se poate aplica un minim de kilometri pe zi. Întrebați-ne la cerere și vă calculăm ambele variante: mașina pe toată durata sau doar transferurile între orașe."),
        p("Pentru patru persoane într-o Ertiga, Triunghiul de Aur înseamnă aproximativ ₹2.625 de persoană doar pentru kilometri. Un [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) pentru grupuri de 9–26 de persoane împarte costul și mai mult."),
      ],
    },
    {
      kind: "outstation",
      heading: "Itinerar de 7 zile prin Triunghiul de Aur",
      blocks: [
        ol(
          "Ziua 1 – Sosirea în Delhi, odihnă.",
          "Ziua 2 – Delhi: Fortul Roșu, moscheea Jama Masjid, Mormântul lui Humayun, Qutub Minar.",
          "Ziua 3 – Delhi → Agra (aproximativ 230 km), Fortul Agra după-amiaza.",
          "Ziua 4 – Taj Mahal la răsărit, apoi Fatehpur Sikri și drumul spre Jaipur.",
          "Ziua 5 – Jaipur: Fortul Amber, Hawa Mahal, observatorul Jantar Mantar.",
          "Ziua 6 – Dimineață liberă, întoarcere la Delhi (aproximativ 280 km).",
          "Ziua 7 – Plecarea."
        ),
        p("Rute individuale: [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Agra](/delhi-to-agra-cab-service), [Agra dus-întors în aceeași zi](/delhi-to-agra-same-day-return-taxi)."),
        outstationRates(RO_RATES),
      ],
    },
    {
      kind: "city",
      heading: "Ce vedeți pe drum",
      blocks: [
        h3("Delhi"),
        p("Vechiul Delhi cu bazarul Chandni Chowk, Fortul Roșu, Mormântul lui Humayun, Qutub Minar și Poarta Indiei. Pentru o zi întreagă se potrivește un pachet pe ore; vedeți [taxi în Delhi](/cab-service-in-delhi)."),
        h3("Agra și Taj Mahal"),
        p("**Taj Mahal este închis vinerea.** Străinii plătesc ₹1.100, plus ₹200 pentru intrarea în mausoleul principal. Programul ideal îl găsiți în [ghidul excursiei de o zi la Agra](/delhi-to-agra-one-day-trip-guide) și în articolul despre [cel mai bun moment pentru Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi)."),
        h3("Jaipur"),
        p("Fortul Amber, Palatul Vânturilor, Palatul Orașului și bazarele cu textile și bijuterii."),
        h3("Rishikesh"),
        p("Yoga, ashramuri și Gangele la poalele Himalayei, la aproximativ 240 km de Delhi; vedeți [Delhi–Rishikesh](/delhi-to-rishikesh-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "Alte cheltuieli de luat în calcul",
      blocks: [
        ul(
          "**Intrări la monumente:** Taj Mahal ₹1.100 + ₹200; celelalte monumente au propriile tarife pentru străini.",
          "**Ghid autorizat:** opțional, se plătește direct la intrarea monumentelor.",
          "**Bacșiș pentru șofer:** opțional, obișnuit la finalul unui circuit de mai multe zile.",
          "**Mâncare:** în restaurantele de pe drum (dhaba) mesele vegetariene sunt ieftine și gustoase.",
          "**Apă îmbuteliată:** beți doar apă la sticlă sau filtrată."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Când să călătoriți",
      blocks: [
        table(
          ["Perioadă", "Vremea", "Sfat"],
          [
            ["Octombrie–noiembrie", "Cald și însorit", "Diwali poate umple hotelurile"],
            ["Decembrie–ianuarie", "Nopți răcoroase, ceață dimineața", "Luați haine groase; plecări mai târzii"],
            ["Februarie–martie", "Foarte plăcut", "Una dintre cele mai bune perioade"],
            ["Aprilie–iunie", "Foarte cald în câmpie", "Plecați devreme dimineața"],
            ["Iulie–septembrie", "Muson", "Ploi și umiditate; prețuri mai mici la hoteluri"],
          ]
        ),
      ],
    },
    {
      kind: "other",
      heading: "Cum arată drumurile",
      blocks: [
        p("Autostrada **Yamuna Expressway** spre Agra este largă și rapidă. **NH-48** spre Jaipur are multe camioane și lucrări frecvente. În afara autostrăzilor, viteza medie, cu tot cu pauze, este de 50–60 km/h."),
        ul(
          "Claxonul înseamnă „atenție, sunt aici”, nu nervozitate.",
          "Vacile și câinii pe drum sunt ceva obișnuit.",
          "Există centuri de siguranță în spate; folosiți-le pe autostradă.",
          "Evităm drumurile lungi noaptea și planificăm sosirea pe lumină."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Alegerea vehiculului",
      blocks: [
        ul(
          "**Sedan (Dzire sau Etios):** două persoane cu două valize mari; cea mai ieftină variantă.",
          "**Ertiga sau Carens:** până la 6 persoane, sau 4 cu mult bagaj.",
          "**Innova Crysta:** cea mai confortabilă pentru zile lungi; vedeți [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9–26 de locuri pentru grupuri."
        ),
        p("Pentru o zi în Delhi există pachete pe ore:"),
        localRates(RO_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Plata",
      blocks: [
        p("Toate prețurile sunt în **rupii indiene (₹)**; banca vă face conversia în lei sau euro la plata cu cardul. **Inclus:** vehicul, combustibil, șofer și kilometrii stabiliți. **Separat:** diurna șoferului, taxele de drum, parcarea, taxa de intrare în state, suprataxa de noapte și GST, dacă nu se precizează altfel. Exemplu: [taxe de drum Delhi–Agra](/delhi-to-agra-toll-charges)."),
        p("Un mic avans confirmă rezervarea, iar restul se plătește conform confirmării. Pagina de rezervare arată metodele de plată disponibile. Dacă vă este refuzat cardul, scrieți-ne pe [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Sfaturi practice",
      blocks: [
        ul(
          "**Viza:** cetățenii români au nevoie de viză; aplicați pentru viza electronică doar pe portalul oficial indianvisaonline.gov.in și verificați regulile actuale.",
          "**Îmbrăcăminte:** umerii și genunchii acoperiți în temple și moschei; încălțămintea se scoate la intrare.",
          "**Cumpărături:** voi decideți opririle; dacă nu vreți să intrați în magazine, spuneți-i șoferului.",
          "**Ghizi:** șoferul nu este ghid; ghizii autorizați se găsesc la intrarea monumentelor.",
          "**Numerar:** cardurile și plățile mobile sunt comune în orașe, dar e bine să aveți câteva rupii."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Cum rezervați",
      blocks: [
        ol(
          "Introduceți locul de preluare, destinația și data în căutarea de mai sus sau trimiteți tot traseul pe WhatsApp.",
          "Alegeți vehiculul și verificați detalierea prețului.",
          "Confirmați cu avansul.",
          "Înainte de plecare primiți numele, telefonul șoferului și numărul mașinii."
        ),
        p("Mai multe informații pe [pagina pentru călători internaționali](/international-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Prelungirea spre Udaipur sau Varanasi",
      blocks: [
        p("Dacă aveți mai multe zile, două variante sunt populare. Spre vest, **Udaipur**, orașul lacurilor, aflat la aproximativ 660 km de Delhi; cei mai mulți zboară din Jaipur sau fac două zile de drum prin Ajmer. Spre est, **Varanasi**, orașul sfânt de pe Gange, la aproximativ 820 km; acolo se zboară, iar la fața locului folosiți o mașină pentru ghaturi, plimbarea cu barca la răsărit și Sarnath. Vedeți [Delhi–Udaipur](/delhi-to-udaipur-cab-service) și [taxi în Varanasi](/popular-routes/cab-service-in-varanasi)."),
      ],
    },
    {
      kind: "other",
      heading: "Cu copiii în India",
      blocks: [
        p("Copiii sub 15 ani intră gratuit la Taj Mahal. Planificați cel mult cinci–șase ore de drum pe zi, cu pauze la fiecare două ore. Scaunele pentru copii nu sunt standard în taxiurile indiene; aduceți un înălțător și anunțați-ne la rezervare. Cereți mâncare blândă („no spicy”) și folosiți apă îmbuteliată și pentru spălatul pe dinți."),
      ],
    },
    {
      kind: "other",
      heading: "Telefon, internet și legătura cu șoferul",
      blocks: [
        ul(
          "**Internet:** mulți cumpără o cartelă SIM locală sau un eSIM; India nu face parte din zona de roaming a UE, așa că verificați tarifele operatorului înainte de plecare.",
          "**WhatsApp** este cea mai folosită aplicație de mesagerie în India; șoferul vă trimite acolo locația.",
          "**Adrese:** trimiteți locația hotelului ca link de hartă, pentru că pot exista hoteluri cu același nume.",
          "**Program:** stabiliți seara ora de plecare pentru a doua zi și confirmați-o printr-un mesaj."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Tren sau mașină?",
      blocks: [
        p("Din Delhi circulă și trenuri rapide spre Agra și Jaipur, iar mulți combină trenul cu mașina. Mașina e mai potrivită când aveți mult bagaj, călătoriți cu copii sau vreți mai multe opriri într-o zi. Pentru o singură distanță lungă, trenul poate fi o variantă bună; vă ducem la gară și vă așteptăm la destinație. Biletele de tren le cumpărați voi."),
      ],
    },
    {
      kind: "book",
      heading: "Cereți o ofertă pentru mașină cu șofer",
      blocks: [
        p("Trimiteți-ne datele călătoriei, numărul de persoane și locurile pe care vreți să le vedeți. Primiți o ofertă scrisă în rupii, cu toate costurile detaliate."),
      ],
    },
  ],
  faqs: [
    { question: "Cât costă o mașină cu șofer în India?", answer: "În afara orașului: sedan ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, plus diurna șoferului, taxe de drum și taxe ale statelor. O zi în Delhi (8 ore, 80 km) de la ₹2.000 cu sedanul." },
    { question: "Cât costă Triunghiul de Aur?", answer: "Aproximativ 750 km: ₹8.250 cu sedanul doar pentru kilometri, plus diurna, taxe de drum și taxe ale statelor." },
    { question: "Prețul este pe persoană?", answer: "Nu. În afara orașului plătiți pe kilometru, iar costul se împarte între toți cei din mașină." },
    { question: "Vorbește șoferul română?", answer: "Nu. Șoferii vorbesc hindi și engleză la niveluri diferite." },
    { question: "Este Taj Mahal deschis vinerea?", answer: "Nu, este închis vizitatorilor vinerea." },
    { question: "Pot plăti în lei sau euro?", answer: "Prețurile sunt în rupii; banca face conversia la plata cu cardul." },
    { question: "Care este diferența de fus orar?", answer: "India este cu 3 ore și 30 de minute înainte iarna și cu 2 ore și 30 de minute vara." },
    { question: "Unde doarme șoferul?", answer: "Diurna zilnică acoperă masa și cazarea lui; multe hoteluri au camere pentru șoferi." },
    { question: "Pot rezerva doar transferurile între orașe?", answer: "Da. Vă calculăm atât varianta cu mașina pe toată durata, cât și varianta doar cu transferuri." },
    { question: "Am nevoie de permis internațional?", answer: "Nu, conduce șoferul. Aveți nevoie doar de pașaport și viză." },
    { question: "Intră copiii gratuit la Taj Mahal?", answer: "Da, copiii sub 15 ani au intrare gratuită." },
    { question: "Cât durează drumul de la Delhi la Jaipur?", answer: "Aproximativ 280 km pe NH-48, între cinci și șase ore, în funcție de trafic." },
    { question: "Funcționează abonamentul meu românesc în India?", answer: "Roamingul este posibil, dar India este în afara UE; verificați tarifele la operator sau cumpărați o cartelă SIM locală sau un eSIM." },
    { question: "Pot combina trenul cu mașina?", answer: "Da. Vă ducem la gară și vă preluăm la destinație; biletele de tren le cumpărați voi." },
  ],
}
