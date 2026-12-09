import type { InternationalPage } from "@/src/data/internationalPages"
import type { RateLabels } from "./helpers"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"

const HU_RATES: RateLabels = {
  vehicle: "Jármű",
  seats: "Ülések",
  pkg80: "8 óra / 80 km",
  pkg100: "10 óra / 100 km",
  extraKm: "Plusz km",
  perKm: "Ár / km",
  localCaption: "Óradíjas csomagok Delhiben és környékén, közzétett árak indiai rúpiában. Az útdíj, a parkolás, az államok belépési adója, az éjszakai pótdíj és a GST külön fizetendő, hacsak az ajánlat másként nem rendelkezik.",
  outCaption: "Városon kívüli utak, kilométerenkénti ár indiai rúpiában. A sofőr napidíja, az útdíj, a parkolás és az állami adók külön sorban szerepelnek az ajánlatban.",
  tempo: "Tempo Traveller (kisbusz)",
  seatsWord: "üléses",
}

export const huHU: InternationalPage = {
  locale: "hu-HU",
  code: "hu",
  country: "Magyarország",
  short: "Magyarország",
  flag: "🇭🇺",
  lang: "hu",
  inlineLinks: true,
  related: ["cs-CZ", "ro-RO", "de-AT", "pl-PL"],
  h1: "Autó sofőrrel Indiában magyar utazóknak",
  h1Tagline: "Aranyháromszög, jóga Rishikeshben és Amrita Sher-Gil nyomában",
  metaTitle: "Autó sofőrrel Indiában – Aranyháromszög és jógaút Delhiből",
  metaDescription:
    "Magyarországról Indiába? Autó sofőrrel a delhi repülőtérről a Tádzs Mahalhoz, Dzsaipurba és jógázni Rishikeshbe. Fix ár rúpiában, szedán ₹11/km-től, éjjel-nappali segítség.",
  metaDescriptionShort: "Aranyháromszög és jógautazás saját sofőrrel",
  primaryKeyword: "autó sofőrrel Indiában",
  secondaryKeywords: ["magánsofőr India", "jógaút Rishikesh", "repülőtéri transzfer Delhi", "Aranyháromszög India"],
  intro:
    "Budapestről repül Delhibe? Foglaljon autót sofőrrel a repülőtéri transzferhez, a Tádzs Mahalhoz, egy körutazáshoz vagy egy jógahéthez Rishikeshben, írásban rögzített árral. Az árakat a fenti keresőben találja, vagy [írjon nekünk WhatsAppon](" + WA + ").",
  ui: {
    hub: "Nemzetközi utazók",
    relatedServices: "Kapcsolódó szolgáltatások",
    moreWays: "További utazási lehetőségek",
    searchBook: "Keresés és foglalás",
    otherCountries: "Másik országból utazik?",
    allCountries: "Minden ország",
    faqTitle: "Gyakori kérdések",
  },
  sections: [
    {
      kind: "intro",
      heading: "Észak-India a saját tempójában",
      blocks: [
        p("A magyar utazók többsége az **Aranyháromszöggel** kezdi: Delhi, Agra a **Tádzs Mahallal** és Dzsaipur, a „rózsaszín város”. Sokan ehhez néhány nyugodtabb napot is hozzátesznek **Rishikeshben**, a Gangesz partján, amelyet a jóga egyik legismertebb központjaként tartanak számon."),
        p("Indiában vezetni nem ajánlott: bal oldali közlekedés van, a forgalom sűrű és kiszámíthatatlan, az úton teherautók, traktorok, tehenek és riksák osztoznak. A megszokott megoldás az **autó sofőrrel**: Ön dönti el az útvonalat és a megállókat, a sofőr pedig intézi a vezetést, az útdíjakat és a tájékozódást."),
        p("A **Go India Cab** delhi székhelyű taxitársaság. Biztosítjuk a járművet, a sofőrt és egy írásos ajánlatot rúpiában. Nem vagyunk utazási iroda, szállodát, jógatanfolyamot vagy idegenvezetőt nem foglalunk. Csapatunk angolul és hindiül beszél; a sofőrök hindiül és változó szinten angolul, magyarul nem. Ha fontos a jó angoltudás, jelezze foglaláskor."),
      ],
    },
    {
      kind: "why",
      heading: "Mit kap",
      blocks: [
        ul(
          "**Saját autó** – megállhat fotózni, teázni vagy kitérőt tenni, amikor csak akar.",
          "**Átlátható ár** – kilométer, sofőr napidíja, útdíjak és állami adók külön.",
          "**Repülőtéri fogadás** járatkövetéssel.",
          "**Ugyanaz a sofőr** az egész körúton.",
          "**A csomagok az autóban maradnak**, amíg a látnivalókat nézi.",
          "**Éjjel-nappal elérhetők vagyunk** telefonon és WhatsAppon."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Érkezés Delhibe",
      blocks: [
        p("Magyarországról általában átszállással, a Közel-Keleten, Isztambulon vagy egy európai csomóponton keresztül repülnek Delhibe, és az **Indira Gandhi nemzetközi repülőtér 3-as termináljára** érkeznek. India **télen 4 óra 30 perccel**, nyáron 3 óra 30 perccel jár Magyarország előtt."),
        ol(
          "Az e-vízummal haladjon át az útlevél-ellenőrzésen, és vegye fel a csomagját.",
          "Csatlakozzon a repülőtéri wifihez, és írjon a sofőrnek WhatsAppon; a szám a visszaigazolásban szerepel.",
          "Az érkezési csarnok előtti átvételi zónában találkoznak.",
          "A belvárosi szállodákig a forgalomtól függően 30–60 perc az út."
        ),
        p("Ha egyenesen Agrába menne, lásd: [taxi a delhi repülőtérről Agrába](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "other",
      heading: "Amrita Sher-Gil nyomában Delhiben",
      blocks: [
        p("Delhiben van egy különleges magyar kötődés: **Amrita Sher-Gil** festőművész, aki 1913-ban Budapesten született magyar anya és szikh apa gyermekeként, ma az indiai modern festészet egyik legfontosabb alakja. Számos műve a **National Gallery of Modern Art** gyűjteményében található, az India Gate közelében. Érdemes előre ellenőrizni, mely képei vannak éppen kiállítva."),
        p("A galéria jól beilleszthető egy delhi városnéző napba a Humájun-síremlékkel és a Lodhi-kertekkel együtt; erre egy óradíjas csomag a legkényelmesebb. Lásd: [taxi Delhiben](/cab-service-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Jóga és ájurvéda Rishikeshben",
      blocks: [
        p("[Rishikesh](/delhi-to-rishikesh-cab) Delhitől körülbelül 240 km-re északra fekszik, ott, ahol a Gangesz kilép a hegyek közül. Az út 6–7 óra. Az ásramok és jógaiskolák Laxman Jhula, Ram Jhula és Tapovan környékén vannak."),
        ul(
          "A tanfolyamokat és a szállást közvetlenül foglalja; mi a transzfert biztosítjuk oda-vissza.",
          "Egyes részek autómentesek; a sofőr a legközelebbi parkolónál tesz ki.",
          "Rishikesh és a szomszédos Haridwar szent városok, a hús és az alkohol árusítása korlátozott.",
          "[Haridwarban](/delhi-to-haridwar-cab-service) minden este Ganga Aarti szertartás van a Har Ki Pauri ghaton.",
          "A Kanwar Yatra zarándoklat idején (általában júliusban) a Delhi–Haridwar út részben lezárva."
        ),
        p("Hosszabb jógaelvonulás esetén nem kell az álló autóért fizetnie: elég az odautat és a visszautat külön lefoglalni. A visszautat néhány nappal előtte megerősítjük."),
      ],
    },
    {
      kind: "outstation",
      heading: "Tíznapos útvonal: Aranyháromszög és Rishikesh",
      blocks: [
        table(
          ["Nap", "Útvonal", "Vezetés kb."],
          [
            ["1–2", "Delhi", "városban"],
            ["3", "Delhi → Agra", "230 km, ~4 óra"],
            ["4", "Agra → Fatehpur Sikri → Dzsaipur", "240 km, ~5–6 óra"],
            ["5–6", "Dzsaipur", "városban"],
            ["7", "Dzsaipur → Delhi", "280 km, ~5–6 óra"],
            ["8", "Delhi → Rishikesh", "240 km, ~6–7 óra"],
            ["9", "Rishikesh és Haridwar", "rövid utak"],
            ["10", "Rishikesh → delhi repülőtér", "240 km, ~6–7 óra"],
          ],
          "Tájékoztató jellegű; az útvonalat a szállásaihoz és a tempójához igazítjuk."
        ),
        p("A sofőr végig Önnel lehet; napidíja fedezi az étkezését és a szállását, Önnek nem kell semmit foglalnia neki. Egyes szakaszok: [Delhi–Dzsaipur](/delhi-to-jaipur-cab), [Delhi–Agra](/delhi-to-agra-cab-service), [Agra egy nap alatt oda-vissza](/delhi-to-agra-same-day-return-taxi)."),
        outstationRates(HU_RATES),
      ],
    },
    {
      kind: "city",
      heading: "A legfontosabb látnivalók",
      blocks: [
        h3("Delhi"),
        p("Ó-Delhi a Dzsáma Maszdzsiddal és a Chandni Chowk bazárral, a Vörös Erőd, a Humájun-síremlék, a Kutub Minár és az India Gate."),
        h3("Agra és a Tádzs Mahal"),
        p("Kb. 230 km a Yamuna Expressway-n. **A Tádzs Mahal pénteken zárva tart.** A külföldiek ₹1100-at fizetnek, a fő mauzóleumba további ₹200-at. Lásd: [egynapos agrai kirándulás útmutató](/delhi-to-agra-one-day-trip-guide) és [mikor érdemes a Tádzs Mahalt meglátogatni](/best-time-to-visit-taj-mahal-from-delhi)."),
        h3("Dzsaipur"),
        p("Az Amber erőd, a Szelek palotája, a városi palota és a Dzsantar Mantar csillagvizsgáló, bazárok textilekkel és ékszerekkel."),
        h3("Ha több ideje van"),
        p("Udaipur, a tavak városa ([Delhi–Udaipur](/delhi-to-udaipur-cab-service)), vagy a hegyekben [Mussoorie](/delhi-to-mussoorie-cab-service) és [Shimla](/delhi-to-shimla-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Mikor utazzon",
      blocks: [
        table(
          ["Időszak", "Időjárás", "Tanács"],
          [
            ["Október–november", "Meleg, napos", "A Diwali idején megtelhetnek a szállodák"],
            ["December–január", "Hűvös éjszakák, reggeli köd", "Vigyen meleg ruhát; későbbi indulás reggel"],
            ["Február–március", "Nagyon kellemes", "Az egyik legjobb időszak; a Holi gyakran márciusra esik"],
            ["Április–június", "Nagyon meleg a síkságon", "Induljon korán reggel"],
            ["Július–szeptember", "Monszun", "Esők, a hegyekben földcsuszamlások"],
          ]
        ),
        p("Rishikeshben december–januárban hidegek az esték a folyóparton, és sok ásramban nincs fűtés: csomagoljon meleg ruhát."),
      ],
    },
    {
      kind: "other",
      heading: "Milyenek az utak",
      blocks: [
        p("A **Yamuna Expressway** Agra felé széles és gyors. Az **NH-48** Dzsaipur felé tele van teherautókkal, és gyakoriak az útépítések. Az autópályákon kívül a szünetekkel együtt 50–60 km/h átlaggal érdemes számolni."),
        ul(
          "A dudálás azt jelenti: „vigyázz, itt vagyok”, nem bosszúságot.",
          "Tehenek, kutyák és kecskék az úton – megszokott látvány.",
          "Hátul is van biztonsági öv; az autópályán használja.",
          "Hosszú éjszakai utakat kerülünk, nappali érkezést tervezünk.",
          "Decemberben és januárban a sűrű reggeli köd órákkal késleltetheti az indulást."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Járműválasztás",
      blocks: [
        ul(
          "**Szedán (Dzire vagy Etios):** két utas két nagy bőrönddel; a legolcsóbb.",
          "**Ertiga vagy Carens:** legfeljebb 6 fő, vagy 4 sok csomaggal.",
          "**Innova Crysta:** a legkényelmesebb a hosszú napokon; lásd: [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9–26 ülés jógacsoportoknak és baráti társaságoknak; lásd: [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Árak és fizetés",
      blocks: [
        p("Minden ár **indiai rúpiában (₹)** értendő; a bankja kártyás fizetéskor forintra vagy euróra váltja. **Az ár tartalmazza:** a járművet, az üzemanyagot, a sofőrt és a megállapodott kilométereket. **Külön fizetendő:** a sofőr napidíja többnapos utaknál, az útdíj, a parkolás, az államok belépési adója, az éjszakai pótdíj és a GST, hacsak másként nem szerepel. Példa: [útdíjak Delhi–Agra](/delhi-to-agra-toll-charges)."),
        localRates(HU_RATES),
        p("Kis előleg erősíti meg a foglalást, a fennmaradó összeget a visszaigazolás szerint kell fizetni. A foglalási oldalon láthatók az elérhető fizetési módok. Ha a kártyáját elutasítják, írjon nekünk [WhatsAppon](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Gyakorlati tanácsok",
      blocks: [
        ul(
          "**Vízum:** a magyar állampolgároknak vízum kell; az e-vízumot csak a hivatalos indianvisaonline.gov.in oldalon igényelje, és ellenőrizze az aktuális szabályokat.",
          "**Víz:** csak palackozott vagy szűrt vizet igyon.",
          "**Öltözet:** templomokban és mecsetekben fedett váll és térd; a cipőt a bejáratnál le kell venni.",
          "**Borravaló:** nem kötelező; többnapos út végén szokás a sofőrnek adni, ha elégedett.",
          "**Idegenvezető:** a sofőr nem idegenvezető; hivatalos vezetők a látnivalók bejáratánál vannak.",
          "**Vásárlás:** a megállókat Ön dönti el; ha nem szeretne üzletekbe menni, szóljon a sofőrnek."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Étkezés útközben",
      blocks: [
        p("A hosszú napokon dhabáknál, egyszerű útszéli éttermeknél állunk meg. Vegetáriánus ételek mindenhol vannak, Rishikeshben szinte csak azok. Kérjen „less spicy” ételt, ha nem szokta a csípőset, és válasszon forgalmas helyeket, ahol az étel friss."),
      ],
    },
    {
      kind: "other",
      heading: "Így foglalhat",
      blocks: [
        ol(
          "Adja meg a felvétel helyét, az úti célt és a dátumot a fenti keresőben, vagy küldje el a teljes útvonalat WhatsAppon.",
          "Válassza ki a járművet, és nézze át az ár részletezését.",
          "Erősítse meg az előleggel.",
          "Indulás előtt megkapja a sofőr nevét, telefonszámát és az autó rendszámát."
        ),
        p("További információ a [nemzetközi utazók oldalán](/international-cab-service). Lásd még a [cseh](/cs-cz/private-car-with-driver-delhi-india) és a [román](/ro-ro/private-car-with-driver-delhi-india) oldalt."),
      ],
    },
    {
      kind: "other",
      heading: "Gyerekekkel Indiában",
      blocks: [
        p("A 15 év alatti gyerekek ingyen léphetnek be a Tádzs Mahalba. Gyerekekkel naponta legfeljebb öt-hat óra vezetést tervezzen, kétóránkénti pihenővel. Gyerekülés nem alapfelszereltség az indiai taxikban, ezért hozzon ülésmagasítót, és jelezze foglaláskor. A dzsaipuri Amber erőd és a Dzsantar Mantar óriási napórái általában a gyerekek kedvencei. Kérjen enyhe ételt („no spicy”), és fogmosáshoz is palackozott vizet használjon."),
      ],
    },
    {
      kind: "other",
      heading: "Váránaszi a körút folytatásaként",
      blocks: [
        p("A szent város, **Váránaszi**, a Gangesz partján Delhitől körülbelül 820 km-re van, ezért a legtöbben repülnek, és a helyszínen használnak autót a ghatokhoz, a hajnali csónakázáshoz és Szárnáthoz, ahol Buddha az első tanítását tartotta. Az esti Ganga Aarti szertartás a Dashashwamedh ghaton sokak számára az utazás legemlékezetesebb pillanata. Lásd: [taxi Váránasziban](/popular-routes/cab-service-in-varanasi)."),
      ],
    },
    {
      kind: "other",
      heading: "Agra a Tádzs Mahalon túl",
      blocks: [
        p("Agrában érdemes egy egész napot tölteni. Az **agrai vörös erőd** a mogul császárok rezidenciája volt, márványpavilonjaiból a folyón át látszik a Tádzs Mahal. **Itimád-ud-Daula síremlékét**, amelyet gyakran „baby Tádzsnak” neveznek, a Jamuna keleti partján finom kőberakások díszítik. A **Mehtab Bagh** kert a Tádzs Mahallal szemben, a folyó túlpartján fekszik, és tömeg nélküli naplementét kínál."),
      ],
    },
    {
      kind: "other",
      heading: "Telefon, internet és kapcsolattartás a sofőrrel",
      blocks: [
        ul(
          "**Internet:** sokan helyi SIM-kártyát vagy eSIM-et vesznek; India nem tartozik az uniós roamingzónába, ezért indulás előtt nézze meg szolgáltatója díjait.",
          "**WhatsApp:** Indiában ez a legelterjedtebb üzenetküldő; a sofőr itt küldi el a helyzetét.",
          "**Címek:** a szálloda helyét térképlinkként küldje el, mert azonos nevű szállodák is lehetnek.",
          "**Menetrend:** a másnapi indulást este beszélje meg, és erősítse meg üzenetben."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Vrindávan és Mathura az agrai úton",
      blocks: [
        p("Delhi és Agra között, a Yamuna Expressway közelében fekszik Krisna két szent városa, **Mathura** és **Vrindávan**. Vrindávan templomaiban reggel és este különösen élénk a hangulat, a kitérő pedig csak néhány órával hosszabbítja meg az utat. Lásd: [Delhi–Vrindávan](/delhi-to-vrindavan-cab-service) és [Delhi–Mathura](/delhi-to-mathura-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Vonat vagy autó?",
      blocks: [
        p("Delhiből Agrába és Dzsaipurba gyorsvonatok is járnak, és sokan kombinálják a vonatot az autóval. Az autó akkor jobb, ha sok a csomag, gyerekekkel utazik, vagy egy nap alatt több helyen is megállna. Egy-egy hosszabb szakaszra a vonat is jó választás; kivisszük az állomásra, és a célállomáson várjuk. A vonatjegyet Ön veszi meg."),
      ],
    },
    {
      kind: "book",
      heading: "Kérjen ajánlatot autóra sofőrrel",
      blocks: [
        p("Küldje el az utazás dátumait, a létszámot és a helyeket, amelyeket látni szeretne. Írásos ajánlatot kap rúpiában, napokra bontott útvonaljavaslattal."),
      ],
    },
  ],
  faqs: [
    { question: "Mennyibe kerül egy autó sofőrrel Indiában?", answer: "Városon kívül: szedán ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, plusz a sofőr napidíja, útdíjak és adók. Egy nap Delhiben (8 óra, 80 km) szedánnal ₹2000-tól." },
    { question: "Hol láthatók Amrita Sher-Gil festményei?", answer: "Számos műve a delhi National Gallery of Modern Art gyűjteményében van, az India Gate közelében. Érdemes előre ellenőrizni a kiállított műveket." },
    { question: "Foglalnak jógatanfolyamot?", answer: "Nem. Csak a szállítást intézzük; a tanfolyamot és a szállást közvetlenül foglalja." },
    { question: "Beszél a sofőr magyarul?", answer: "Nem. A sofőrök hindiül és változó szinten angolul beszélnek." },
    { question: "Nyitva van a Tádzs Mahal pénteken?", answer: "Nem, pénteken zárva tart a látogatók előtt." },
    { question: "Fizethetek forintban?", answer: "Az árak rúpiában vannak; a bankja váltja át kártyás fizetéskor." },
    { question: "Mennyi az időeltolódás?", answer: "India télen 4 óra 30 perccel, nyáron 3 óra 30 perccel jár előrébb." },
    { question: "Hol alszik a sofőr?", answer: "A napidíj fedezi az étkezését és a szállását; sok szállodában van sofőrszoba." },
    { question: "Mennyi idő az út Delhiből Rishikeshbe?", answer: "Kb. 240 km, általában 6–7 óra." },
    { question: "Kell nemzetközi jogosítvány?", answer: "Nem, a sofőr vezet. Csak útlevél és vízum kell." },
    { question: "Mikor a legjobb utazni?", answer: "Októbertől márciusig; a február és a március különösen kellemes." },
    { question: "Ingyenes a Tádzs Mahal a gyerekeknek?", answer: "Igen, a 15 év alattiak ingyen léphetnek be." },
    { question: "Milyen messze van Dzsaipur Delhitől?", answer: "Körülbelül 280 km az NH-48-on, a forgalomtól függően öt-hat óra." },
    { question: "Utazhat együtt egy jógacsoport?", answer: "Igen, egy 9–26 üléses Tempo Travellerrel; a kilométerdíj megoszlik a résztvevők között." },
    { question: "Mit érdemes Agrában megnézni a Tádzs Mahalon kívül?", answer: "Az agrai vörös erődöt, Itimád-ud-Daula síremlékét és a Mehtab Bagh kertet a folyó túlpartján." },
    { question: "Kombinálható a vonat és az autó?", answer: "Igen. Kivisszük az állomásra és a célállomáson várjuk; a vonatjegyet Ön veszi meg." },
  ],
}
