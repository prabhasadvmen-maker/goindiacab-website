import Link from "next/link"
import { GT_LINKS } from "@/src/data/goldenTriangle"
import { PILLAR } from "@/src/data/goldenTriangle/shared"
import { TOP_VISITOR_PLACES } from "@/src/data/goldenTriangle/topForVisitors"

/**
 * Golden Triangle link block for the international country pages (/<locale>/private-car-with-driver-delhi-india).
 * Heading, intro and group titles are in the page's language; the link labels stay in English because the
 * Golden Triangle pages themselves are in English (the intro says so).
 */

type Text = { heading: string; intro: string; routes: string; itineraries: string; airport: string; cars: string; visitors: string; main: string }

const TEXT: Record<string, Text> = {
  en: {
    heading: "The Golden Triangle by Private Car: Delhi, Agra and Jaipur",
    intro: "Planning Delhi, Agra and Jaipur? Our Golden Triangle guides cover each route, day-by-day itineraries, airport transfers and which car to choose.",
    routes: "Routes", itineraries: "Itineraries", airport: "Airport transfers", cars: "Cars", visitors: "For international visitors",
    main: "Golden Triangle Taxi Service",
  },
  de: {
    heading: "Das Goldene Dreieck mit Privatwagen: Delhi, Agra und Jaipur",
    intro: "Sie planen Delhi, Agra und Jaipur? Unsere Ratgeber zum Goldenen Dreieck beschreiben jede Strecke, Reisepläne Tag für Tag, Flughafentransfers und die Wahl des passenden Autos. Die Seiten sind auf Englisch.",
    routes: "Strecken", itineraries: "Reisepläne", airport: "Flughafentransfers", cars: "Fahrzeuge", visitors: "Für internationale Reisende",
    main: "Golden Triangle Taxi Service (Englisch)",
  },
  fr: {
    heading: "Le Triangle d'or en voiture privée : Delhi, Agra et Jaipur",
    intro: "Vous préparez Delhi, Agra et Jaipur ? Nos guides du Triangle d'or présentent chaque trajet, des itinéraires jour par jour, les transferts aéroport et le choix du véhicule. Les pages sont en anglais.",
    routes: "Trajets", itineraries: "Itinéraires", airport: "Transferts aéroport", cars: "Véhicules", visitors: "Pour les voyageurs internationaux",
    main: "Golden Triangle Taxi Service (en anglais)",
  },
  it: {
    heading: "Il Triangolo d'Oro in auto privata: Delhi, Agra e Jaipur",
    intro: "State organizzando Delhi, Agra e Jaipur? Le nostre guide al Triangolo d'Oro descrivono ogni tratta, itinerari giorno per giorno, i transfer dall'aeroporto e la scelta dell'auto. Le pagine sono in inglese.",
    routes: "Tratte", itineraries: "Itinerari", airport: "Transfer aeroporto", cars: "Auto", visitors: "Per viaggiatori internazionali",
    main: "Golden Triangle Taxi Service (in inglese)",
  },
  es: {
    heading: "El Triángulo de Oro en coche privado: Delhi, Agra y Jaipur",
    intro: "¿Planea visitar Delhi, Agra y Jaipur? Nuestras guías del Triángulo de Oro explican cada ruta, itinerarios día a día, traslados al aeropuerto y qué coche elegir. Las páginas están en inglés.",
    routes: "Rutas", itineraries: "Itinerarios", airport: "Traslados al aeropuerto", cars: "Vehículos", visitors: "Para viajeros internacionales",
    main: "Golden Triangle Taxi Service (en inglés)",
  },
  "es-latam": {
    heading: "El Triángulo de Oro en auto privado: Delhi, Agra y Jaipur",
    intro: "¿Planea visitar Delhi, Agra y Jaipur? Nuestras guías del Triángulo de Oro explican cada ruta, itinerarios día a día, traslados al aeropuerto y qué auto elegir. Las páginas están en inglés.",
    routes: "Rutas", itineraries: "Itinerarios", airport: "Traslados al aeropuerto", cars: "Vehículos", visitors: "Para viajeros internacionales",
    main: "Golden Triangle Taxi Service (en inglés)",
  },
  "pt-pt": {
    heading: "O Triângulo Dourado em carro privado: Delhi, Agra e Jaipur",
    intro: "Está a planear Delhi, Agra e Jaipur? Os nossos guias do Triângulo Dourado explicam cada percurso, roteiros dia a dia, transferes do aeroporto e que carro escolher. As páginas estão em inglês.",
    routes: "Percursos", itineraries: "Roteiros", airport: "Transferes do aeroporto", cars: "Carros", visitors: "Para viajantes internacionais",
    main: "Golden Triangle Taxi Service (em inglês)",
  },
  pt: {
    heading: "O Triângulo Dourado de carro particular: Delhi, Agra e Jaipur",
    intro: "Está planejando Delhi, Agra e Jaipur? Nossos guias do Triângulo Dourado explicam cada trajeto, roteiros dia a dia, transfers do aeroporto e qual carro escolher. As páginas estão em inglês.",
    routes: "Trajetos", itineraries: "Roteiros", airport: "Transfers do aeroporto", cars: "Carros", visitors: "Para viajantes internacionais",
    main: "Golden Triangle Taxi Service (em inglês)",
  },
  nl: {
    heading: "De Gouden Driehoek met privéauto: Delhi, Agra en Jaipur",
    intro: "Plant u Delhi, Agra en Jaipur? Onze gidsen voor de Gouden Driehoek beschrijven elke route, dagprogramma's, luchthaventransfers en welke auto u kiest. De pagina's zijn in het Engels.",
    routes: "Routes", itineraries: "Reisschema's", airport: "Luchthaventransfers", cars: "Auto's", visitors: "Voor internationale reizigers",
    main: "Golden Triangle Taxi Service (Engels)",
  },
  pl: {
    heading: "Złoty Trójkąt prywatnym samochodem: Delhi, Agra i Jaipur",
    intro: "Planujesz Delhi, Agrę i Jaipur? Nasze przewodniki po Złotym Trójkącie opisują każdą trasę, plany dzień po dniu, transfery z lotniska i wybór samochodu. Strony są w języku angielskim.",
    routes: "Trasy", itineraries: "Plany podróży", airport: "Transfery z lotniska", cars: "Samochody", visitors: "Dla podróżnych z zagranicy",
    main: "Golden Triangle Taxi Service (po angielsku)",
  },
  sv: {
    heading: "Gyllene triangeln med privat bil: Delhi, Agra och Jaipur",
    intro: "Planerar du Delhi, Agra och Jaipur? Våra guider till Gyllene triangeln beskriver varje sträcka, dag-för-dag-planer, flygplatstransfer och vilken bil du ska välja. Sidorna är på engelska.",
    routes: "Sträckor", itineraries: "Resplaner", airport: "Flygplatstransfer", cars: "Bilar", visitors: "För internationella resenärer",
    main: "Golden Triangle Taxi Service (på engelska)",
  },
  nb: {
    heading: "Den gylne triangel med privatbil: Delhi, Agra og Jaipur",
    intro: "Planlegger du Delhi, Agra og Jaipur? Våre guider til Den gylne triangel beskriver hver strekning, dag-for-dag-planer, flyplasstransfer og hvilken bil du bør velge. Sidene er på engelsk.",
    routes: "Strekninger", itineraries: "Reiseplaner", airport: "Flyplasstransfer", cars: "Biler", visitors: "For internasjonale reisende",
    main: "Golden Triangle Taxi Service (på engelsk)",
  },
  da: {
    heading: "Den Gyldne Trekant i privat bil: Delhi, Agra og Jaipur",
    intro: "Planlægger du Delhi, Agra og Jaipur? Vores guider til Den Gyldne Trekant beskriver hver strækning, dag-for-dag-planer, lufthavnstransfer og hvilken bil du skal vælge. Siderne er på engelsk.",
    routes: "Strækninger", itineraries: "Rejseplaner", airport: "Lufthavnstransfer", cars: "Biler", visitors: "For internationale rejsende",
    main: "Golden Triangle Taxi Service (på engelsk)",
  },
  fi: {
    heading: "Kultainen kolmio yksityisautolla: Delhi, Agra ja Jaipur",
    intro: "Suunnitteletko Delhiä, Agraa ja Jaipuria? Kultaisen kolmion oppaamme kertovat jokaisesta reitistä, päiväkohtaisista matkasuunnitelmista, lentokenttäkuljetuksista ja auton valinnasta. Sivut ovat englanniksi.",
    routes: "Reitit", itineraries: "Matkasuunnitelmat", airport: "Lentokenttäkuljetukset", cars: "Autot", visitors: "Kansainvälisille matkailijoille",
    main: "Golden Triangle Taxi Service (englanniksi)",
  },
  el: {
    heading: "Το Χρυσό Τρίγωνο με ιδιωτικό αυτοκίνητο: Δελχί, Άγκρα και Τζαϊπούρ",
    intro: "Σχεδιάζετε Δελχί, Άγκρα και Τζαϊπούρ; Οι οδηγοί μας για το Χρυσό Τρίγωνο καλύπτουν κάθε διαδρομή, προγράμματα ανά ημέρα, μεταφορές από το αεροδρόμιο και την επιλογή αυτοκινήτου. Οι σελίδες είναι στα αγγλικά.",
    routes: "Διαδρομές", itineraries: "Προγράμματα", airport: "Μεταφορές αεροδρομίου", cars: "Αυτοκίνητα", visitors: "Για διεθνείς ταξιδιώτες",
    main: "Golden Triangle Taxi Service (στα αγγλικά)",
  },
  cs: {
    heading: "Zlatý trojúhelník soukromým autem: Dillí, Ágra a Džajpur",
    intro: "Plánujete Dillí, Ágru a Džajpur? Naši průvodci Zlatým trojúhelníkem popisují každou trasu, plány den po dni, letištní transfery a výběr auta. Stránky jsou v angličtině.",
    routes: "Trasy", itineraries: "Plány cesty", airport: "Letištní transfery", cars: "Auta", visitors: "Pro zahraniční cestovatele",
    main: "Golden Triangle Taxi Service (anglicky)",
  },
  ro: {
    heading: "Triunghiul de Aur cu mașină privată: Delhi, Agra și Jaipur",
    intro: "Plănuiți Delhi, Agra și Jaipur? Ghidurile noastre pentru Triunghiul de Aur prezintă fiecare traseu, itinerarii zi cu zi, transferuri de la aeroport și alegerea mașinii. Paginile sunt în limba engleză.",
    routes: "Trasee", itineraries: "Itinerarii", airport: "Transferuri aeroport", cars: "Mașini", visitors: "Pentru călători internaționali",
    main: "Golden Triangle Taxi Service (în engleză)",
  },
  hu: {
    heading: "Az Aranyháromszög magánautóval: Delhi, Agra és Dzsaipur",
    intro: "Delhit, Agrát és Dzsaipurt tervezi? Aranyháromszög-útmutatóink bemutatják az egyes útvonalakat, a napról napra szóló programokat, a reptéri transzfereket és az autóválasztást. Az oldalak angol nyelvűek.",
    routes: "Útvonalak", itineraries: "Programok", airport: "Reptéri transzferek", cars: "Autók", visitors: "Nemzetközi utazóknak",
    main: "Golden Triangle Taxi Service (angolul)",
  },
  uk: {
    heading: "Золотий трикутник приватним авто: Делі, Агра і Джайпур",
    intro: "Плануєте Делі, Агру і Джайпур? Наші путівники Золотим трикутником описують кожен маршрут, програми по днях, трансфери з аеропорту та вибір авто. Сторінки англійською мовою.",
    routes: "Маршрути", itineraries: "Програми по днях", airport: "Трансфери з аеропорту", cars: "Автомобілі", visitors: "Для іноземних мандрівників",
    main: "Golden Triangle Taxi Service (англійською)",
  },
  ru: {
    heading: "Золотой треугольник на частном автомобиле: Дели, Агра и Джайпур",
    intro: "Планируете Дели, Агру и Джайпур? Наши путеводители по Золотому треугольнику описывают каждый маршрут, программы по дням, трансферы из аэропорта и выбор автомобиля. Страницы на английском языке.",
    routes: "Маршруты", itineraries: "Программы по дням", airport: "Трансферы из аэропорта", cars: "Автомобили", visitors: "Для иностранных путешественников",
    main: "Golden Triangle Taxi Service (на английском)",
  },
  tr: {
    heading: "Özel araçla Altın Üçgen: Delhi, Agra ve Jaipur",
    intro: "Delhi, Agra ve Jaipur'u mu planlıyorsunuz? Altın Üçgen rehberlerimiz her güzergâhı, gün gün programları, havalimanı transferlerini ve araç seçimini anlatır. Sayfalar İngilizcedir.",
    routes: "Güzergâhlar", itineraries: "Programlar", airport: "Havalimanı transferleri", cars: "Araçlar", visitors: "Uluslararası gezginler için",
    main: "Golden Triangle Taxi Service (İngilizce)",
  },
  ar: {
    heading: "المثلث الذهبي بسيارة خاصة: دلهي وأغرا وجايبور",
    intro: "هل تخطط لزيارة دلهي وأغرا وجايبور؟ تشرح أدلتنا للمثلث الذهبي كل طريق، وبرامج الرحلة يومًا بيوم، والنقل من المطار، واختيار السيارة المناسبة. الصفحات باللغة الإنجليزية.",
    routes: "الطرق", itineraries: "برامج الرحلة", airport: "النقل من المطار", cars: "السيارات", visitors: "للمسافرين الدوليين",
    main: "Golden Triangle Taxi Service (بالإنجليزية)",
  },
  he: {
    heading: "משולש הזהב ברכב פרטי: דלהי, אגרה וג'איפור",
    intro: "מתכננים את דלהי, אגרה וג'איפור? המדריכים שלנו למשולש הזהב מתארים כל מסלול, תוכניות יום אחר יום, העברות משדה התעופה ובחירת הרכב. הדפים באנגלית.",
    routes: "מסלולים", itineraries: "תוכניות טיול", airport: "העברות משדה התעופה", cars: "רכבים", visitors: "למטיילים מחו״ל",
    main: "Golden Triangle Taxi Service (באנגלית)",
  },
  zh: {
    heading: "专车畅游金三角：德里、阿格拉、斋浦尔",
    intro: "正在计划德里、阿格拉和斋浦尔之旅？我们的金三角指南介绍各段路线、逐日行程、机场接送和车型选择。相关页面为英文。",
    routes: "路线", itineraries: "行程", airport: "机场接送", cars: "车型", visitors: "国际旅客专区",
    main: "Golden Triangle Taxi Service（英文）",
  },
  ja: {
    heading: "ゴールデン・トライアングルを専用車で：デリー、アグラ、ジャイプール",
    intro: "デリー、アグラ、ジャイプールの旅をご計画中ですか？ゴールデン・トライアングルのガイドでは、各ルート、日程別のプラン、空港送迎、車の選び方をご紹介しています。ページは英語です。",
    routes: "ルート", itineraries: "日程プラン", airport: "空港送迎", cars: "車種", visitors: "海外からの旅行者向け",
    main: "Golden Triangle Taxi Service（英語）",
  },
  ko: {
    heading: "전용 차량으로 떠나는 골든 트라이앵글: 델리, 아그라, 자이푸르",
    intro: "델리, 아그라, 자이푸르 여행을 계획 중이신가요? 골든 트라이앵글 안내 페이지에서 구간별 경로, 일자별 일정, 공항 이동과 차량 선택 방법을 확인하세요. 페이지는 영어로 제공됩니다.",
    routes: "경로", itineraries: "일정", airport: "공항 이동", cars: "차량", visitors: "해외 여행자용",
    main: "Golden Triangle Taxi Service (영어)",
  },
  th: {
    heading: "สามเหลี่ยมทองคำด้วยรถส่วนตัว: เดลี อักรา และชัยปุระ",
    intro: "กำลังวางแผนเที่ยวเดลี อักรา และชัยปุระอยู่ใช่ไหม คู่มือสามเหลี่ยมทองคำของเราอธิบายทุกเส้นทาง แผนการเดินทางรายวัน การรับส่งสนามบิน และการเลือกรถ หน้าเว็บเป็นภาษาอังกฤษ",
    routes: "เส้นทาง", itineraries: "แผนการเดินทาง", airport: "รับส่งสนามบิน", cars: "รถยนต์", visitors: "สำหรับนักท่องเที่ยวต่างชาติ",
    main: "Golden Triangle Taxi Service (ภาษาอังกฤษ)",
  },
  id: {
    heading: "Segitiga Emas dengan mobil pribadi: Delhi, Agra, dan Jaipur",
    intro: "Merencanakan perjalanan ke Delhi, Agra, dan Jaipur? Panduan Segitiga Emas kami menjelaskan setiap rute, rencana perjalanan per hari, transfer bandara, dan pilihan mobil. Halaman tersedia dalam bahasa Inggris.",
    routes: "Rute", itineraries: "Rencana perjalanan", airport: "Transfer bandara", cars: "Mobil", visitors: "Untuk wisatawan internasional",
    main: "Golden Triangle Taxi Service (bahasa Inggris)",
  },
  vi: {
    heading: "Tam giác Vàng bằng xe riêng: Delhi, Agra và Jaipur",
    intro: "Bạn đang lên kế hoạch đi Delhi, Agra và Jaipur? Các hướng dẫn Tam giác Vàng của chúng tôi trình bày từng tuyến đường, lịch trình theo ngày, đưa đón sân bay và cách chọn xe. Các trang bằng tiếng Anh.",
    routes: "Tuyến đường", itineraries: "Lịch trình", airport: "Đưa đón sân bay", cars: "Xe", visitors: "Dành cho du khách quốc tế",
    main: "Golden Triangle Taxi Service (tiếng Anh)",
  },
}

const MORE: Record<string, string> = {
  "en": "Top 10 places to add to your Golden Triangle",
  "de": "10 beliebte Ziele zur Erweiterung des Goldenen Dreiecks",
  "fr": "10 destinations à ajouter au Triangle d'or",
  "it": "10 mete da aggiungere al Triangolo d'Oro",
  "es": "10 destinos para ampliar el Triángulo de Oro",
  "es-latam": "10 destinos para ampliar el Triángulo de Oro",
  "pt-pt": "10 destinos para acrescentar ao Triângulo Dourado",
  "pt": "10 destinos para ampliar o Triângulo Dourado",
  "nl": "10 bestemmingen om aan de Gouden Driehoek toe te voegen",
  "pl": "10 miejsc, o które warto rozszerzyć Złoty Trójkąt",
  "sv": "10 resmål att lägga till Gyllene triangeln",
  "nb": "10 reisemål å legge til Den gylne triangel",
  "da": "10 rejsemål at føje til Den Gyldne Trekant",
  "fi": "10 kohdetta Kultaisen kolmion jatkoksi",
  "el": "10 προορισμοί για να επεκτείνετε το Χρυσό Τρίγωνο",
  "cs": "10 míst, o která rozšířit Zlatý trojúhelník",
  "ro": "10 destinații de adăugat la Triunghiul de Aur",
  "hu": "10 úti cél az Aranyháromszög kiegészítésére",
  "uk": "10 місць, які варто додати до Золотого трикутника",
  "ru": "10 мест, которые стоит добавить к Золотому треугольнику",
  "tr": "Altın Üçgen'e ekleyebileceğiniz 10 yer",
  "ar": "10 وجهات تضيفها إلى المثلث الذهبي",
  "he": "10 יעדים להוספה למשולש הזהב",
  "zh": "金三角延伸行程：10个热门目的地",
  "ja": "ゴールデン・トライアングルに加えたい10の目的地",
  "ko": "골든 트라이앵글에 더할 인기 여행지 10곳",
  "th": "10 จุดหมายยอดนิยมที่เพิ่มจากสามเหลี่ยมทองคำ",
  "id": "10 destinasi tambahan untuk Segitiga Emas",
  "vi": "10 điểm đến nên thêm vào Tam giác Vàng",
}

/** Locale-specific variants first (es-ES uses "coche", pt-PT European Portuguese), then the language. */
function textFor(locale: string, lang: string): Text {
  const l = locale.toLowerCase()
  if (l === "pt-pt") return TEXT["pt-pt"]
  if (lang === "es" && l !== "es-es") return TEXT["es-latam"]
  return TEXT[lang] ?? TEXT.en
}

const GROUPS: { key: keyof Pick<Text, "routes" | "itineraries" | "airport" | "cars" | "visitors">; slugs: string[] }[] = [
  { key: "routes", slugs: ["delhi-to-agra-cab-service", "agra-to-jaipur-taxi", "jaipur-to-delhi-taxi", "agra-to-delhi-taxi", "delhi-to-jaipur-cab"] },
  { key: "itineraries", slugs: ["golden-triangle-3-days", "golden-triangle-4-days", "golden-triangle-5-days", "golden-triangle-6-days"] },
  { key: "airport", slugs: ["delhi-airport-to-agra-taxi", "delhi-airport-to-jaipur-taxi", "golden-triangle-airport-transfer"] },
  { key: "cars", slugs: ["golden-triangle-sedan-taxi", "golden-triangle-ertiga-taxi", "golden-triangle-innova-crysta-taxi"] },
  { key: "visitors", slugs: ["golden-triangle-private-car-with-driver", "golden-triangle-taxi-for-foreign-tourists"] },
]

export function GoldenTriangleIntlLinks({ locale, lang = "en" }: { locale: string; lang?: string }) {
  const t = textFor(locale, lang)
  const more = MORE[Object.keys(TEXT).find((k) => TEXT[k] === t) ?? "en"]
  return (
    <section id="golden-triangle" className="rounded-2xl border border-primary-100 bg-primary-50 p-6 md:p-8">
      <h2 className="text-xl md:text-2xl font-semibold text-dark">{t.heading}</h2>
      <p className="text-gray-text mt-3 leading-relaxed">{t.intro}</p>
      <p className="mt-4">
        <Link href={PILLAR.href} lang="en" className="inline-flex rounded-xl bg-primary text-white font-bold px-5 py-2.5 hover:opacity-90 transition">
          {t.main}
        </Link>
      </p>
      <h3 className="text-[17px] font-semibold text-dark mt-6 mb-3">{more}</h3>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2" lang="en" dir="ltr">
        {TOP_VISITOR_PLACES.map((p, i) => (
          <li key={p.slug}>
            <Link href={p.href} className="flex items-center gap-3 rounded-xl bg-white border border-border p-3 hover:border-primary hover:shadow-md transition">
              <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
              <strong className="text-sm text-dark">{p.label}</strong>
            </Link>
          </li>
        ))}
      </ul>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
        {GROUPS.map((g) => (
          <div key={g.key}>
            <h3 className="text-base font-semibold text-dark mb-2">{t[g.key]}</h3>
            <ul className="flex flex-wrap gap-2" lang="en">
              {g.slugs.map((s) => GT_LINKS[s]).filter(Boolean).map((l) => (
                <li key={l.slug}>
                  <Link href={l.href} className="inline-block rounded-full bg-white border border-border px-3.5 py-1.5 text-sm font-semibold text-dark hover:border-primary hover:text-primary transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
