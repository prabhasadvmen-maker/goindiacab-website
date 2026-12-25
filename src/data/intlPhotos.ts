// Guest photos for the international pages. Captions name the place only: we do not know each guest's country.

export type GuestPhoto = { src: string; width: number; height: number; caption: string; alt: string };
type Item = { src: string; width: number; height: number; place: number };

const ARRIVAL: Item[] = [
  { src: "/guest-photos/delhi-airport-garland-welcome-tempo-traveller.jpg", width: 960, height: 1280, place: 0 },
  { src: "/guest-photos/delhi-airport-pickup-welcome.jpg", width: 960, height: 1200, place: 0 },
  { src: "/guest-photos/delhi-airport-innova-guests.jpg", width: 960, height: 1200, place: 0 },
  { src: "/guest-photos/india-gate-delhi-tour-group.jpg", width: 1200, height: 900, place: 1 },
  { src: "/guest-photos/india-gate-delhi-guests-with-driver.jpg", width: 576, height: 920, place: 1 },
];
const AGRA: Item[] = [
  { src: "/guest-photos/taj-mahal-marble-wall-tour-group.jpg", width: 1200, height: 900, place: 2 },
  { src: "/guest-photos/taj-mahal-gate-agra-tour-group.jpg", width: 1200, height: 900, place: 2 },
  { src: "/guest-photos/taj-mahal-agra-youth-group.jpg", width: 1200, height: 900, place: 2 },
  { src: "/guest-photos/taj-mahal-agra-large-tour-group.jpg", width: 1200, height: 900, place: 2 },
  { src: "/guest-photos/taj-mahal-agra-group-tour.jpg", width: 1200, height: 900, place: 2 },
  { src: "/guest-photos/taj-mahal-agra-family-group.jpg", width: 1200, height: 900, place: 2 },
  { src: "/guest-photos/taj-mahal-agra-guests-on-bench.jpg", width: 960, height: 1280, place: 2 },
  { src: "/guest-photos/taj-mahal-gate-agra-large-group.jpg", width: 1200, height: 900, place: 2 },
  { src: "/guest-photos/taj-mahal-agra-guests-in-sarees.jpg", width: 1200, height: 900, place: 2 },
];
const RAJASTHAN: Item[] = [
  { src: "/guest-photos/amber-fort-jaipur-ganesh-pol-group.jpg", width: 960, height: 1280, place: 3 },
  { src: "/guest-photos/amber-fort-jaipur-steps-group.jpg", width: 960, height: 1280, place: 3 },
  { src: "/guest-photos/rajasthan-turban-garland-welcome.jpg", width: 1200, height: 900, place: 4 },
  { src: "/guest-photos/rajasthan-camel-ride-guest.jpg", width: 576, height: 1050, place: 4 },
  { src: "/guest-photos/rajasthan-traditional-dress-guests.jpg", width: 576, height: 1170, place: 4 },
];

const CAPTIONS: Record<string, string[]> = {
  "en": [
    "Airport welcome in Delhi",
    "Guests at India Gate, Delhi",
    "Guests at the Taj Mahal, Agra",
    "Guests at Amber Fort, Jaipur",
    "Guests enjoying Rajasthan"
  ],
  "ar": [
    "استقبال في مطار دلهي",
    "ضيوفنا عند بوابة الهند في دلهي",
    "ضيوفنا في تاج محل، أغرا",
    "ضيوفنا في قلعة آمر، جايبور",
    "ضيوفنا يستمتعون براجستان"
  ],
  "cs": [
    "Přivítání na letišti v Dillí",
    "Hosté u Brány Indie v Dillí",
    "Hosté u Tádž Mahalu v Ágře",
    "Hosté v pevnosti Amber v Džajpuru",
    "Hosté v Rádžasthánu"
  ],
  "da": [
    "Velkomst i Delhi lufthavn",
    "Gæster ved India Gate i Delhi",
    "Gæster ved Taj Mahal i Agra",
    "Gæster ved Amber Fort i Jaipur",
    "Gæster på oplevelse i Rajasthan"
  ],
  "de": [
    "Empfang am Flughafen Delhi",
    "Gäste am India Gate in Delhi",
    "Gäste am Taj Mahal in Agra",
    "Gäste am Amber Fort in Jaipur",
    "Gäste unterwegs in Rajasthan"
  ],
  "el": [
    "Υποδοχή στο αεροδρόμιο του Δελχί",
    "Επισκέπτες στην Πύλη της Ινδίας, Δελχί",
    "Επισκέπτες στο Ταζ Μαχάλ, Άγκρα",
    "Επισκέπτες στο φρούριο Αμπέρ, Τζαϊπούρ",
    "Επισκέπτες στο Ρατζαστάν"
  ],
  "es": [
    "Bienvenida en el aeropuerto de Delhi",
    "Viajeros en la Puerta de la India, Delhi",
    "Viajeros en el Taj Mahal, Agra",
    "Viajeros en el Fuerte Amber, Jaipur",
    "Viajeros disfrutando de Rajastán"
  ],
  "fi": [
    "Vastaanotto Delhin lentoasemalla",
    "Vieraita India Gatella Delhissä",
    "Vieraita Taj Mahalilla Agrassa",
    "Vieraita Amberin linnoituksella Jaipurissa",
    "Vieraita Rajasthanissa"
  ],
  "fr": [
    "Accueil à l'aéroport de Delhi",
    "Voyageurs à l'India Gate, Delhi",
    "Voyageurs au Taj Mahal, Agra",
    "Voyageurs au fort d'Amber, Jaipur",
    "Voyageurs au Rajasthan"
  ],
  "he": [
    "קבלת פנים בשדה התעופה של דלהי",
    "אורחים בשער הודו, דלהי",
    "אורחים בטאג' מאהל, אגרה",
    "אורחים במבצר אמבר, ג'איפור",
    "אורחים נהנים מרג'סטאן"
  ],
  "hu": [
    "Fogadás a delhi repülőtéren",
    "Vendégek az India kapunál, Delhiben",
    "Vendégek a Tádzs Mahalnál, Agrában",
    "Vendégek az Amber erődnél, Dzsaipurban",
    "Vendégek Rádzsasztánban"
  ],
  "id": [
    "Penyambutan di bandara Delhi",
    "Tamu di India Gate, Delhi",
    "Tamu di Taj Mahal, Agra",
    "Tamu di Benteng Amber, Jaipur",
    "Tamu menikmati Rajasthan"
  ],
  "it": [
    "Accoglienza all'aeroporto di Delhi",
    "Ospiti all'India Gate, Delhi",
    "Ospiti al Taj Mahal, Agra",
    "Ospiti al Forte Amber, Jaipur",
    "Ospiti in Rajasthan"
  ],
  "ja": [
    "デリー空港でのお出迎え",
    "デリーのインド門を訪れたお客様",
    "アグラのタージ・マハルを訪れたお客様",
    "ジャイプールのアンベール城を訪れたお客様",
    "ラジャスタンを楽しむお客様"
  ],
  "ko": [
    "델리 공항 환영",
    "델리 인디아 게이트를 방문한 고객",
    "아그라 타지마할을 방문한 고객",
    "자이푸르 암베르 성을 방문한 고객",
    "라자스탄을 즐기는 고객"
  ],
  "nb": [
    "Velkomst på Delhi flyplass",
    "Gjester ved India Gate i Delhi",
    "Gjester ved Taj Mahal i Agra",
    "Gjester ved Amber Fort i Jaipur",
    "Gjester på opplevelse i Rajasthan"
  ],
  "nl": [
    "Ontvangst op de luchthaven van Delhi",
    "Gasten bij de India Gate in Delhi",
    "Gasten bij de Taj Mahal in Agra",
    "Gasten bij Amber Fort in Jaipur",
    "Gasten in Rajasthan"
  ],
  "pl": [
    "Powitanie na lotnisku w Delhi",
    "Goście przy Bramie Indii w Delhi",
    "Goście przy Tadż Mahal w Agrze",
    "Goście w Forcie Amber w Dźajpurze",
    "Goście w Radżastanie"
  ],
  "pt": [
    "Receção no aeroporto de Deli",
    "Viajantes na Porta da Índia, Deli",
    "Viajantes no Taj Mahal, Agra",
    "Viajantes no Forte Amber, Jaipur",
    "Viajantes a desfrutar do Rajastão"
  ],
  "ro": [
    "Întâmpinare la aeroportul din Delhi",
    "Oaspeți la Poarta Indiei, Delhi",
    "Oaspeți la Taj Mahal, Agra",
    "Oaspeți la Fortul Amber, Jaipur",
    "Oaspeți în Rajasthan"
  ],
  "ru": [
    "Встреча в аэропорту Дели",
    "Гости у Ворот Индии в Дели",
    "Гости у Тадж-Махала в Агре",
    "Гости в форте Амбер в Джайпуре",
    "Гости в Раджастхане"
  ],
  "sv": [
    "Välkomnande på Delhis flygplats",
    "Gäster vid India Gate i Delhi",
    "Gäster vid Taj Mahal i Agra",
    "Gäster vid Amber Fort i Jaipur",
    "Gäster i Rajasthan"
  ],
  "th": [
    "ต้อนรับที่สนามบินเดลี",
    "ผู้เดินทางที่ประตูอินเดีย เดลี",
    "ผู้เดินทางที่ทัชมาฮาล อัครา",
    "ผู้เดินทางที่ป้อมแอมเบอร์ ชัยปุระ",
    "ผู้เดินทางเพลิดเพลินในราชสถาน"
  ],
  "tr": [
    "Delhi Havalimanı'nda karşılama",
    "Delhi'de Hindistan Kapısı'nda misafirler",
    "Agra'da Tac Mahal'de misafirler",
    "Jaipur'da Amber Kalesi'nde misafirler",
    "Rajasthan'ın tadını çıkaran misafirler"
  ],
  "uk": [
    "Зустріч в аеропорту Делі",
    "Гості біля Воріт Індії в Делі",
    "Гості біля Тадж-Махала в Агрі",
    "Гості у форті Амбер у Джайпурі",
    "Гості в Раджастхані"
  ],
  "zh": [
    "德里机场迎接客人",
    "德里印度门前的客人",
    "阿格拉泰姬陵前的客人",
    "斋浦尔琥珀堡的客人",
    "在拉贾斯坦游览的客人"
  ],
  "vi": [
    "Đón khách tại sân bay Delhi",
    "Du khách tại Cổng Ấn Độ, Delhi",
    "Du khách tại đền Taj Mahal, Agra",
    "Du khách tại pháo đài Amber, Jaipur",
    "Du khách vui chơi ở Rajasthan"
  ]
};

/** Three photos for one page (arrival and Delhi, Agra, Jaipur and Rajasthan), rotated so neighbouring pages differ. */
export function guestPhotos(index: number, lang: string, heading: string): GuestPhoto[] {
  const captions = CAPTIONS[lang.split("-")[0].toLowerCase()] ?? CAPTIONS.en;
  return [ARRIVAL, AGRA, RAJASTHAN].map((pool) => {
    const { place, ...p } = pool[index % pool.length];
    return { ...p, caption: captions[place], alt: `${captions[place]} – ${heading}` };
  });
}
