import type { InternationalPage } from "@/src/data/internationalPages"
import type { RateLabels } from "./helpers"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"

const CS_RATES: RateLabels = {
  vehicle: "Vozidlo",
  seats: "Místa",
  pkg80: "8 hod. / 80 km",
  pkg100: "10 hod. / 100 km",
  extraKm: "Km navíc",
  perKm: "Cena za km",
  localCaption: "Hodinové balíčky v Dillí a okolí, zveřejněné ceny v indických rupiích. Mýtné, parkování, vstupní daň jednotlivých států, noční příplatek a GST se připočítávají, pokud nabídka neuvádí jinak.",
  outCaption: "Jízdy mimo město, cena za kilometr v indických rupiích. Diety řidiče, mýtné, parkování a daně států jsou v nabídce uvedeny zvlášť.",
  tempo: "Tempo Traveller (minibus)",
  seatsWord: "míst",
}

export const csCZ: InternationalPage = {
  locale: "cs-CZ",
  code: "cz",
  country: "Česko",
  short: "Česko",
  flag: "🇨🇿",
  lang: "cs",
  inlineLinks: true,
  related: ["pl-PL", "hu-HU", "de-AT", "de-DE"],
  h1: "Auto s řidičem v Indii pro cestovatele z Česka",
  h1Tagline: "Rádžasthán, Amritsar a Himálaj na jedné cestě",
  metaTitle: "Auto s řidičem v Indii – Rádžasthán a Himálaj z Dillí",
  metaDescription:
    "Cestujete z Česka do Indie? Auto s řidičem z letiště v Dillí k Tádž Mahalu, do Rádžasthánu, Amritsaru, Dharamsaly a Manáli. Pevná cena v rupiích, sedan od ₹11/km.",
  metaDescriptionShort: "Okruh Rádžasthán–Paňdžáb–Himálaj s vlastním řidičem",
  primaryKeyword: "auto s řidičem v Indii",
  secondaryKeywords: ["soukromý řidič Indie", "Indie na vlastní pěst", "transfer z letiště Dillí", "Dillí Ágra autem"],
  intro:
    "Letíte z Prahy do Dillí? Objednejte si auto s řidičem na transfer z letiště, k Tádž Mahalu nebo na celý okruh Rádžasthánem a do hor, s písemnou cenou předem. Ceny najdete ve vyhledávání výše, nebo [nám napište na WhatsApp](" + WA + ").",
  ui: {
    hub: "Zahraniční cestovatelé",
    relatedServices: "Související služby",
    moreWays: "Další možnosti cestování",
    searchBook: "Vyhledat a rezervovat",
    otherCountries: "Cestujete z jiné země?",
    allCountries: "Všechny země",
    faqTitle: "Časté otázky",
  },
  sections: [
    {
      kind: "intro",
      heading: "Indie na vlastní pěst, ale bez řízení",
      blocks: [
        p("Čeští cestovatelé jezdí do Indie často na vlastní pěst a chtějí toho vidět hodně: pevnosti a paláce **Rádžasthánu**, **Tádž Mahal**, Zlatý chrám v **Amritsaru** a nakonec hory – tibetskou komunitu v **McLeod Ganji**, údolí kolem **Manáli** nebo odlehlé údolí **Spiti**. Taková trasa měří tisíce kilometrů a veřejnou dopravou zabere spoustu času."),
        p("Řídit sám se nevyplácí: jezdí se vlevo, provoz je hustý a nevyzpytatelný a na silnici potkáte kamiony, traktory, krávy i rikši. Na horských cestách přibývají ostré zatáčky a protijedoucí autobusy. Proto většina cestovatelů volí **auto s řidičem**: trasu a zastávky určujete vy, řidič se stará o jízdu, mýtné a navigaci."),
        p("**Go India Cab** je taxislužba se sídlem v Dillí. Zajišťujeme vozidlo, řidiče a písemnou nabídku v rupiích. Nejsme cestovní kancelář a nerezervujeme hotely, treky ani průvodce. Náš tým mluví anglicky a hindsky; řidiči mluví hindsky a anglicky na různé úrovni, česky ne. Pokud chcete řidiče s dobrou angličtinou, napište to při rezervaci."),
      ],
    },
    {
      kind: "why",
      heading: "Co dostanete",
      blocks: [
        ul(
          "**Vlastní auto** – zastavíte na fotku, čaj nebo odbočku, kdy chcete.",
          "**Přehledná cena** – kilometry, diety řidiče, mýtné a daně států zvlášť.",
          "**Vyzvednutí na letišti** se sledováním letu.",
          "**Řidiči zvyklí na horské silnice** do Himáčalpradéše.",
          "**Místo na batohy a vybavení** v Ertize nebo Innově Crysta.",
          "**Nonstop kontakt** po telefonu a přes WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Přílet do Dillí",
      blocks: [
        p("Z Česka se do Dillí létá s přestupem, obvykle přes Blízký východ, Istanbul nebo evropský uzel. Přistanete na **terminálu 3 letiště Indira Gandhi**. Indie je **v zimě o 4 hodiny 30 minut** napřed oproti Česku, v létě o 3 hodiny 30 minut."),
        ol(
          "Projděte pasovou kontrolou s elektronickým vízem a vyzvedněte zavazadla.",
          "Připojte se k letištní Wi-Fi a napište řidiči na WhatsApp; číslo najdete v potvrzení.",
          "Setkáte se v zóně pro vyzvednutí před příletovou halou.",
          "Do hotelů v centru Dillí je to podle provozu 30–60 minut."
        ),
        p("Chcete rovnou do Ágry? Viz [taxi z letiště v Dillí do Ágry](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Třítýdenní okruh: poušť, Paňdžáb a hory",
      blocks: [
        table(
          ["Dny", "Trasa", "Vzdálenost cca"],
          [
            ["1–2", "Dillí", "ve městě"],
            ["3", "Dillí → Ágra", "230 km"],
            ["4", "Ágra → Fatehpur Síkrí → Džajpur", "240 km"],
            ["5–6", "Džajpur", "ve městě"],
            ["7", "Džajpur → Puškar", "145 km"],
            ["8–9", "Puškar → Džódhpur", "190 km"],
            ["10", "Džódhpur → Dillí (let) nebo zpět autem", "—"],
            ["11", "Dillí → Amritsar", "450 km"],
            ["12", "Amritsar a hraniční ceremonie Attari–Wagah", "~30 km"],
            ["13–15", "Amritsar → McLeod Ganj", "~200 km"],
            ["16–19", "McLeod Ganj → Manáli", "~230–250 km, celý den"],
            ["20–21", "Manáli → Dillí", "~540 km, s přespáním po cestě"],
          ],
          "Orientační; trasu přizpůsobíme vašim hotelům a tempu."
        ),
        p("Řidič s vámi může jet celou cestu; jeho denní diety pokrývají jídlo a ubytování. Můžete si ale objednat i jen jednotlivé úseky a mezitím cestovat vlakem nebo letadlem. Ceny jednotlivých tras: [Dillí–Džajpur](/delhi-to-jaipur-cab), [Dillí–Amritsar](/delhi-to-amritsar-cab-service), [Dillí–McLeod Ganj](/delhi-to-mcleodganj-cab), [Dillí–Manáli](/delhi-to-manali-cab-service)."),
        outstationRates(CS_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Amritsar a Zlatý chrám",
      blocks: [
        p("**Harmandir Sahib**, Zlatý chrám sikhů, je otevřený ve dne i v noci. Langar, společná kuchyně, zdarma nasytí tisíce lidí denně a každý návštěvník je vítán. Hlava musí být zakrytá (šátky jsou u vstupu), boty se nechávají v úschovně. Kousek od chrámu je pamětní zahrada **Džalianvála Bág**. Večer se mnoho návštěvníků vydává na ceremonii stahování vlajek na hranici s Pákistánem u Attari–Wagah, asi 30 km od města; dorazte včas, bezpečnostní kontroly trvají dlouho."),
      ],
    },
    {
      kind: "other",
      heading: "Do Himálaje: co čekat",
      blocks: [
        ul(
          "**McLeod Ganj (cca 2 000 m):** tibetská kultura, kláštery a celodenní výstup na Triund s výhledem na hřeben Dhauládhár.",
          "**Manáli (cca 2 000 m):** výchozí bod pro výšší túry, horké prameny ve Vašišt a staré Manáli.",
          "**Kasol a údolí Párvatí:** klidné stezky podél řeky; viz [Dillí–Kasol](/delhi-to-kasol-cab-service).",
          "**Údolí Spiti:** vysokohorská poušť nad 3 500 m s kláštery Key a Tabo, sjízdné hlavně v létě; viz [Dillí–Spiti](/delhi-to-spiti-valley-cab-service).",
          "**Dalhousie:** klidné horské městečko s borovými lesy; viz [Dillí–Dalhousie](/delhi-to-dalhousie-cab-service)."
        ),
        p("V horách je průměrná rychlost 25–35 km/h. Během monzunu (červenec–září) mohou sesuvy uzavřít silnice na hodiny i dny, v zimě bývají vysoké průsmyky zavřené sněhem. Nad 3 000 m se aklimatizujte pomalu a ověřte si, zda vaše pojištění kryje vysokohorskou turistiku. Treky si rezervujete u licencovaných místních agentur; my vás dovezeme na start a vyzvedneme."),
      ],
    },
    {
      kind: "city",
      heading: "Klasika: Dillí, Ágra, Džajpur",
      blocks: [
        h3("Dillí"),
        p("Staré Dillí s mešitou Džáma Masdžid a bazarem Čandní Čauk, Rudá pevnost, Humájúnova hrobka a Kutb Minár. Na celý den se hodí hodinový balíček; viz [taxi v Dillí](/cab-service-in-delhi)."),
        h3("Ágra a Tádž Mahal"),
        p("Asi 230 km po dálnici Yamuna Expressway. **Tádž Mahal je v pátek zavřený.** Cizinci platí ₹1 100 a dalších ₹200 za vstup do hlavního mauzolea. Viz [průvodce jednodenním výletem do Ágry](/delhi-to-agra-one-day-trip-guide)."),
        h3("Džajpur"),
        p("Pevnost Amber, Palác větrů a observatoř Džantar Mantar; trhy s textilem a šperky."),
        h3("Váránasí"),
        p("Posvátné město na Gangě je od Dillí asi 820 km; většina cestovatelů letí nebo jede nočním vlakem a na místě použije auto; viz [taxi ve Váránasí](/popular-routes/cab-service-in-varanasi)."),
      ],
    },
    {
      kind: "other",
      heading: "Kdy jet",
      blocks: [
        table(
          ["Období", "Nížiny a Rádžasthán", "Hory"],
          [
            ["Říjen–listopad", "Ideální", "Jasno, chladné noci"],
            ["Prosinec–leden", "Příjemné dny, ranní mlhy", "Zima, průsmyky zavřené"],
            ["Únor–březen", "Ideální", "Ještě chladno, místy sníh"],
            ["Duben–červen", "Velmi horko", "Nejlepší sezóna"],
            ["Červenec–září", "Monzun", "Sesuvy, Spiti otevřené"],
          ]
        ),
        p("Kombinace Rádžasthánu a hor proto nejlépe vychází na **říjen** nebo **březen–duben**, kdy je v nížinách ještě snesitelně a v horách už ne příliš chladno."),
      ],
    },
    {
      kind: "other",
      heading: "Jaké jsou silnice",
      blocks: [
        p("**Yamuna Expressway** do Ágry je široká a rychlá. **NH-48** do Džajpuru je plná kamionů, **NH-44** na sever do Paňdžábu je čtyřproudá, ale vytížená. Mimo dálnice počítejte s průměrem 50–60 km/h včetně přestávek."),
        ul(
          "Troubení znamená „pozor, jedu“, ne zlost.",
          "Krávy, psi a kozy na silnici jsou běžné.",
          "Vzadu jsou bezpečnostní pásy; na dálnici je používejte.",
          "Dlouhé noční jízdy nejezdíme; plánujeme příjezd za světla.",
          "V prosinci a lednu může hustá ranní mlha posunout odjezd o hodiny."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Kolik to stojí ve skupině",
      blocks: [
        p("Mimo město se platí za kilometr, ne za osobu, takže se cena dělí mezi všechny v autě. Příklad: Ertiga pro čtyři osoby z Dillí do Amritsaru (asi 450 km) vychází na zhruba ₹6 300 za kilometry, tedy kolem ₹1 575 na osobu, plus diety řidiče, mýtné a daně uvedené v nabídce. Pro větší skupiny je tu [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) s 9 až 26 místy."),
        localRates(CS_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Platba",
      blocks: [
        p("Všechny ceny jsou v **indických rupiích (₹)**; banka je při platbě kartou přepočítá na koruny. **V ceně:** vozidlo, palivo, řidič a dohodnuté kilometry. **Navíc:** diety řidiče na vícedenních cestách, mýtné, parkování, vstupní daně států, noční příplatek a GST, pokud není uvedeno jinak. Příklad: [mýtné Dillí–Ágra](/delhi-to-agra-toll-charges)."),
        p("Rezervaci potvrdíte malou zálohou, zbytek zaplatíte podle potvrzení. Dostupné způsoby platby najdete na rezervační stránce. Pokud vám karta nebude přijata, napište nám na [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Praktické rady",
      blocks: [
        ul(
          "**Vízum:** Češi potřebují vízum; o elektronické vízum žádejte jen na oficiálním portálu indianvisaonline.gov.in a ověřte si aktuální pravidla.",
          "**Voda:** pijte jen balenou nebo filtrovanou.",
          "**Oblečení:** v chrámech a mešitách zakrytá ramena a kolena; boty se zouvají u vchodu.",
          "**Spropitné:** dobrovolné; po vícedenní cestě je běžné dát řidiči spropitné, pokud jste spokojeni.",
          "**Hotovost:** v horských vesnicích je bankomatů málo.",
          "**Nevolnost z jízdy:** horské silnice jsou velmi klikaté; vezměte si tablety a žádejte přestávky."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Jak rezervovat",
      blocks: [
        ol(
          "Zadejte místo vyzvednutí, cíl a datum do vyhledávání výše, nebo pošlete celou trasu na WhatsApp.",
          "Vyberte vozidlo a zkontrolujte rozpis ceny.",
          "Potvrďte zálohou.",
          "Před cestou dostanete jméno a telefon řidiče a SPZ vozu."
        ),
        p("Více na [stránce pro zahraniční cestovatele](/international-cab-service). Viz také stránky pro [Polsko](/pl-pl/private-car-with-driver-delhi-india) a [Maďarsko](/hu-hu/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Jídlo na cestě",
      blocks: [
        p("Na dlouhých přejezdech zastavujeme v dhábách, jednoduchých silničních restauracích. Ty v Murthalu, kousek za Dillí směrem na Čandígarh, jsou známé plněnými parathami s máslem. V horách ochutnáte tibetské momo a polévku thukpa, v Amritsaru kulču a lassí. Pokud nejste zvyklí na ostré jídlo, řekněte si o „less spicy“, pijte jen balenou vodu a vybírejte místa s mnoha hosty, kde je jídlo čerstvé."),
      ],
    },
    {
      kind: "other",
      heading: "Čandígarh po cestě",
      blocks: [
        p("Na půli cesty do hor leží [Čandígarh](/delhi-to-chandigarh-cab), město navržené Le Corbusierem. Kapitolský komplex je součástí památky UNESCO věnované jeho dílu a Skalní zahrada Neka Čanda, postavená z odpadového materiálu, je příjemná zastávka. Noc v Čandígarhu rozdělí dlouhou cestu do Dharamsaly, Šimly nebo Manáli."),
      ],
    },
    {
      kind: "other",
      heading: "Telefon, internet a spojení s řidičem",
      blocks: [
        ul(
          "**Internet:** mnoho lidí si kupuje místní SIM kartu nebo eSIM; Indie nepatří do roamingové zóny EU, proto si před odjezdem ověřte ceny u svého operátora.",
          "**WhatsApp** je v Indii nejpoužívanější aplikace na zprávy; řidič vám v ní pošle svou polohu.",
          "**Adresy:** posílejte polohu hotelu jako odkaz na mapu, protože hotely se stejným jménem nejsou výjimkou.",
          "**V horách:** v údolích bývá signál slabý nebo žádný; domluvte si čas a místo setkání předem."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Vrindávan a Mathura cestou do Ágry",
      blocks: [
        p("Mezi Dillí a Ágrou, nedaleko dálnice Yamuna Expressway, leží Krišnova posvátná města **Mathura** a **Vrindávan**. V chrámech Vrindávanu je nejživěji ráno a večer a zastávka prodlouží cestu jen o pár hodin. Viz [Dillí–Vrindávan](/delhi-to-vrindavan-cab-service) a [Dillí–Mathura](/delhi-to-mathura-cab-service)."),
      ],
    },
    {
      kind: "book",
      heading: "Požádejte o nabídku auta s řidičem",
      blocks: [
        p("Napište nám termín, počet osob a místa, která chcete vidět. Pošleme písemnou nabídku v rupiích s rozepsanými náklady a návrh denních etap."),
      ],
    },
  ],
  faqs: [
    { question: "Kolik stojí auto s řidičem v Indii?", answer: "Mimo město: sedan ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, plus diety řidiče, mýtné a daně. Den v Dillí (8 hod., 80 km) od ₹2 000 se sedanem." },
    { question: "Jak dlouho trvá cesta z Dillí do Manáli?", answer: "Asi 540 km, obvykle 12–14 hodin; mnoho lidí přespí cestou v Čandígarhu nebo Mandí." },
    { question: "Organizujete treky?", answer: "Ne. Dovezeme vás na start a vyzvedneme; trek si rezervujte u místní licencované agentury." },
    { question: "Mluví řidič česky?", answer: "Ne. Řidiči mluví hindsky a anglicky na různé úrovni." },
    { question: "Je Tádž Mahal v pátek otevřený?", answer: "Ne, v pátek je pro návštěvníky zavřený." },
    { question: "Mohu platit v korunách?", answer: "Ceny jsou v rupiích; banka přepočítá při platbě kartou." },
    { question: "Jaký je časový rozdíl?", answer: "Indie je v zimě o 4 hodiny 30 minut napřed, v létě o 3 hodiny 30 minut." },
    { question: "Kde spí řidič?", answer: "Denní diety pokrývají jeho jídlo a ubytování; mnoho hotelů má pokoje pro řidiče." },
    { question: "Mohu si objednat jen některé úseky?", answer: "Ano. Platíte jen za úseky, které pojedete autem, plus případnou zpáteční cestu vozu." },
    { question: "Kdy je nejlepší kombinovat Rádžasthán a hory?", answer: "V říjnu nebo v březnu až dubnu." },
    { question: "Je Spiti otevřené v zimě?", answer: "Průsmyky od Manáli jsou v zimě zavřené; trasa přes Kinnaur bývá sjízdná, ale podmínky jsou náročné. Zeptejte se na aktuální stav." },
    { question: "Jak daleko je z Dillí do Amritsaru?", answer: "Asi 450 km, 8–9 hodin jízdy po NH-44." },
    { question: "Mohu jet jen část trasy autem a zbytek vlakem?", answer: "Ano. Odvezeme vás na nádraží a vyzvedneme v cíli; jízdenky si koupíte sami." },
    { question: "Bude v Indii fungovat můj český tarif?", answer: "Roaming je možný, ale Indie je mimo EU; ověřte si ceny u operátora nebo si kupte místní SIM či eSIM." },
    { question: "Dá se cestou do Ágry zastavit ve Vrindávanu?", answer: "Ano, leží nedaleko trasy; zastávka prodlouží cestu o několik hodin." },
  ],
}
