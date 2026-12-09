import type { InternationalPage } from "@/src/data/internationalPages"
import type { RateLabels } from "./helpers"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"

const PL_RATES: RateLabels = {
  vehicle: "Pojazd",
  seats: "Miejsca",
  pkg80: "8 godz. / 80 km",
  pkg100: "10 godz. / 100 km",
  extraKm: "Dodatkowy km",
  perKm: "Stawka za km",
  localCaption: "Pakiety godzinowe w Delhi i NCR, opublikowane ceny w rupiach indyjskich. Opłaty drogowe, parking, podatek wjazdowy stanów, dopłata nocna i GST są doliczane, chyba że oferta stanowi inaczej.",
  outCaption: "Przejazdy poza miasto, cena za kilometr w rupiach indyjskich. Dieta kierowcy, opłaty drogowe, parking i podatki stanowe są wykazane osobno w ofercie.",
  tempo: "Tempo Traveller (minibus)",
  seatsWord: "miejsc",
}

export const plPL: InternationalPage = {
  locale: "pl-PL",
  code: "pl",
  country: "Polska",
  short: "Polska",
  flag: "🇵🇱",
  lang: "pl",
  inlineLinks: true,
  related: ["de-DE", "ru-RU", "nl-NL", "de-AT"],
  h1: "Samochód z kierowcą w Indiach dla podróżnych z Polski",
  h1Tagline: "Himalaje, trekking i Tadż Mahal – z ceną znaną z góry",
  metaTitle: "Samochód z kierowcą w Indiach – Himalaje i Tadż Mahal z Delhi",
  metaDescription:
    "Podróż po północnych Indiach z własnym kierowcą: odbiór z lotniska w Delhi, Tadż Mahal, Manali, Spiti, McLeod Ganj. Cena za km w rupiach, sedan od ₹11/km, kontakt 24/7.",
  metaDescriptionShort: "Himalaje, trekking i klasyki Indii z kierowcą, dla Polaków",
  primaryKeyword: "samochód z kierowcą Indie",
  secondaryKeywords: ["kierowca w Indiach cena", "Indie trekking Himalaje", "transfer lotnisko Delhi", "Delhi Manali samochodem"],
  intro:
    "Lecisz z Warszawy lub Krakowa do Delhi? Zarezerwuj samochód z kierowcą na przylot, wycieczkę do Tadż Mahal albo drogę w Himalaje, z ceną ustaloną na piśmie przed wyjazdem. Ceny w wyszukiwarce powyżej lub [napisz na WhatsApp](" + WA + ").",
  ui: {
    hub: "Podróżni z zagranicy",
    relatedServices: "Powiązane usługi",
    moreWays: "Inne sposoby podróżowania",
    searchBook: "Szukaj i rezerwuj",
    otherCountries: "Podróżujesz z innego kraju?",
    allCountries: "Wszystkie kraje",
    faqTitle: "Najczęstsze pytania",
  },
  sections: [
    {
      kind: "intro",
      heading: "Indie z plecakiem, ale bez nocnych autobusów",
      blocks: [
        p("Polscy podróżnicy często wybierają Indie na samodzielną wyprawę: kilka dni klasyki – **Delhi**, **Agra** z **Tadż Mahal**, może **Jaipur** – a potem góry. **Himalaje** w stanach Himachal Pradesh i Uttarakhand przyciągają miłośników trekkingu: **McLeod Ganj**, **Manali**, dolina **Parvati** czy surowa dolina **Spiti**."),
        p("Nocne autobusy są tanie, ale męczące i nie zatrzymują się tam, gdzie chcesz. Samodzielna jazda wynajętym autem to zły pomysł: ruch lewostronny, chaos na drogach i wąskie górskie serpentyny. Rozsądnym rozwiązaniem, szczególnie w grupie kilku osób, jest **samochód z kierowcą**, a koszt dzielony na wszystkich bywa zaskakująco przystępny."),
        p("**Go India Cab** to firma taksówkowa z Delhi. Zapewniamy pojazd, kierowcę i pisemną ofertę w rupiach. Nie organizujemy trekkingów ani noclegów. Nasz zespół mówi po angielsku i w hindi; kierowcy mówią w hindi i w różnym stopniu po angielsku, nie po polsku. Przyda się aplikacja do tłumaczenia."),
      ],
    },
    {
      kind: "why",
      heading: "Co dostajesz",
      blocks: [
        ul(
          "**Własny samochód** – postoje na zdjęcia, herbatę czy posiłek, kiedy chcesz.",
          "**Pełna rozpiska ceny** – kilometry, dieta kierowcy, opłaty drogowe i podatki stanowe osobno.",
          "**Kierowcy znający górskie drogi** do Manali, Shimli i McLeod Ganj.",
          "**Odbiór z lotniska** ze śledzeniem lotu.",
          "**Miejsce na plecaki i sprzęt** w Ertidze lub Innovie Crysta.",
          "**Kontakt 24/7** telefonicznie i przez WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Przylot do Delhi",
      blocks: [
        p("Loty z Polski, zwykle z przesiadką w Zatoce Perskiej, Europie lub Turcji, lądują w **Terminalu 3 lotniska Indira Gandhi**. Indie wyprzedzają Polskę o **4 godziny 30 minut zimą** i o 3 godziny 30 minut latem."),
        ol(
          "Przejdź kontrolę paszportową z e-Wizą i odbierz bagaż.",
          "Połącz się z Wi-Fi lotniska i napisz do kierowcy na WhatsApp; numer jest w potwierdzeniu.",
          "Kierowca czeka w strefie odbioru przed halą przylotów.",
          "Do hoteli w centrum Delhi jedzie się 30–60 minut."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Ile to kosztuje w grupie",
      blocks: [
        p("Poza miastem płacisz za kilometr, nie za osobę, więc w grupie koszt szybko się dzieli:"),
        table(
          ["Trasa (w jedną stronę)", "Ok. km", "Sedan ₹11/km", "Ertiga ₹14/km", "Innova Crysta ₹16/km"],
          [
            ["Delhi → Rishikesh", "240", "₹2 640", "₹3 360", "₹3 840"],
            ["Delhi → Shimla", "350", "₹3 850", "₹4 900", "₹5 600"],
            ["Delhi → McLeod Ganj", "480", "₹5 280", "₹6 720", "₹7 680"],
            ["Delhi → Manali", "540", "₹5 940", "₹7 560", "₹8 640"],
          ],
          "Sama stawka za kilometry; do tego dieta kierowcy, opłaty drogowe, podatki stanowe i powrót auta, jeśli dotyczy. Dokładną kwotę zawsze podajemy w ofercie."
        ),
        p("Na przykład Ertiga z czterema osobami do Manali to ok. ₹7 560 za kilometry, czyli niecałe ₹1 900 na osobę przed dodatkami. Przy jeździe w jedną stronę oferta może uwzględniać pusty powrót auta – zawsze widzisz to osobno."),
        outstationRates(PL_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Trekking: dokąd i kiedy",
      blocks: [
        ul(
          "**Triund (McLeod Ganj, ~2 850 m):** dzień lub nocleg z widokiem na Dhauladhar; dobre na start. Zobacz [Delhi–McLeod Ganj](/delhi-to-mcleodganj-cab).",
          "**Dolina Parvati (Kasol):** wędrówki wzdłuż rzeki, wioski Chalal i Tosh; zobacz [Delhi–Kasol](/delhi-to-kasol-cab-service).",
          "**Manali:** baza do wyższych tras i przełęczy; zobacz [Delhi–Manali](/delhi-to-manali-cab-service).",
          "**Spiti:** wysoka, pustynna dolina z klasztorami, dostępna głównie od czerwca do października; zobacz [Delhi–Spiti](/delhi-to-spiti-valley-cab-service).",
          "**Uttarakhand:** z Rishikesh i [Dehradun](/delhi-to-dehradun-cab-service) dojedziesz do punktów startowych tras w Garhwalu."
        ),
        p("Trekkingi rezerwuj w licencjonowanych lokalnych agencjach; my dowozimy na start i odbieramy po zejściu. Powyżej 3 000 m aklimatyzuj się powoli. Sprawdź, czy twoje ubezpieczenie obejmuje trekking wysokogórski."),
        p("**Sezony:** wiosna (marzec–czerwiec) i jesień (wrzesień–listopad) są najlepsze. **Monsun (lipiec–wrzesień)** przynosi osuwiska i zamknięte drogi. **Zimą** wyższe przełęcze są zasypane, a Shimla i McLeod Ganj są dostępne, ale zimne."),
      ],
    },
    {
      kind: "outstation",
      heading: "Przykładowy plan: 18 dni",
      blocks: [
        ol(
          "Dni 1–2 – Delhi.",
          "Dzień 3 – Agra i Tadż Mahal, wieczorem powrót lub nocleg.",
          "Dzień 4 – Delhi → Rishikesh.",
          "Dni 5–6 – Rishikesh, aarti w Haridwarze.",
          "Dzień 7 – Rishikesh → Chandigarh.",
          "Dzień 8 – Chandigarh → McLeod Ganj.",
          "Dni 9–10 – Triund.",
          "Dzień 11 – McLeod Ganj → Manali (ok. 230 km, cały dzień).",
          "Dni 12–14 – Manali i okolice.",
          "Dzień 15 – Manali → Kasol.",
          "Dni 16–17 – dolina Parvati.",
          "Dzień 18 – Kasol → Delhi (całodzienna jazda lub nocleg po drodze)."
        ),
        p("Kierowca może towarzyszyć przez całą podróż albo możesz rezerwować osobne odcinki – w czasie trekkingu nie płacisz za stojące auto. Zapytaj, co wychodzi taniej przy twoim planie."),
      ],
    },
    {
      kind: "city",
      heading: "Klasyka na początek lub koniec",
      blocks: [
        h3("Agra"),
        p("Ok. 230 km od Delhi. **Tadż Mahal jest zamknięty w piątki.** Bilet dla cudzoziemców ₹1 100 plus ₹200 za wejście do mauzoleum. Plan dnia: [przewodnik po jednodniowej wycieczce do Agry](/delhi-to-agra-one-day-trip-guide)."),
        h3("Delhi"),
        p("Stare Delhi z Jama Masjid, Czerwony Fort, grobowiec Humajuna, Kutb Minar. Zobacz [taksówka w Delhi](/cab-service-in-delhi)."),
        h3("Jaipur"),
        p("Ok. 280 km: forty i bazary; zobacz [Delhi–Jaipur](/delhi-to-jaipur-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "Wybór pojazdu",
      blocks: [
        ul(
          "**Sedan:** dwie osoby z plecakami; najtańszy.",
          "**Ertiga lub Carens:** do 6 osób; najlepszy stosunek ceny do miejsca dla grupy.",
          "**Innova Crysta:** najwygodniejsza w górach; zobacz [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** od 9 do 26 miejsc dla większych grup; zobacz [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("Na dzień w Delhi są pakiety godzinowe:"),
        localRates(PL_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Płatność i praktyczne wskazówki",
      blocks: [
        p("Ceny w **rupiach indyjskich**; bank przelicza na złote przy płatności kartą. Niewielka zaliczka potwierdza rezerwację; resztę płacisz zgodnie z potwierdzeniem. Strona rezerwacji pokazuje dostępne metody płatności; jeśli karta zostanie odrzucona, napisz na [WhatsApp](" + WA + ")."),
        ul(
          "**Wiza:** Polacy potrzebują wizy; e-Wizę składaj tylko na oficjalnym portalu indianvisaonline.gov.in.",
          "**Choroba lokomocyjna:** górskie drogi są bardzo kręte; weź tabletki i proś o postoje.",
          "**Gotówka:** w górskich wioskach bankomatów jest mało.",
          "**Woda:** tylko butelkowana lub filtrowana.",
          "**Napiwek:** nieobowiązkowy; po kilku dniach podróży zwyczajowy, jeśli jesteś zadowolony.",
          "**Nocna jazda:** unikamy jej na trasach; planujemy przyjazd za dnia."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Jak zarezerwować",
      blocks: [
        ol(
          "Wpisz miejsce odbioru, cel i datę powyżej lub wyślij całą trasę na WhatsApp.",
          "Wybierz pojazd i sprawdź rozpiskę ceny.",
          "Potwierdź zaliczką.",
          "Przed wyjazdem otrzymasz imię i telefon kierowcy oraz numer rejestracyjny."
        ),
        p("Więcej na [stronie dla podróżnych z zagranicy](/international-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Jak wyglądają drogi",
      blocks: [
        p("Do Agry prowadzi szeroka i szybka **autostrada Yamuna**. **NH-48** do Jaipuru jest zatłoczona ciężarówkami. Do Chandigarh i dalej w kierunku Himachal Pradesh jedzie się **NH-44**, a ostatnie odcinki w górach są wąskie i kręte. Poza autostradami średnia prędkość to 50–60 km/h, a w górach 25–35 km/h."),
        ul(
          "Klakson oznacza „uwaga, jestem tu”, a nie złość.",
          "Na drogach są krowy, psy i kozy, także na trasach przy wsiach.",
          "Zimą (grudzień–styczeń) gęsta mgła poranna może opóźnić wyjazd.",
          "Nocą unikamy długich tras: ciężarówki, słabe oświetlenie, mgła.",
          "Na przełęczach pogoda zmienia się szybko; kierowca może zdecydować o przerwie lub zawróceniu ze względów bezpieczeństwa."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Wysokość i zdrowie w górach",
      blocks: [
        p("McLeod Ganj i Manali leżą na wysokości około 2 000 metrów, co zwykle nie sprawia problemów. Wyżej, w dolinie Spiti, wiele miejsc leży powyżej 3 500 metrów, a przełęcze jeszcze wyżej. Tam choroba wysokościowa jest realnym ryzykiem."),
        ul(
          "Wjeżdżaj stopniowo i zaplanuj noc na średniej wysokości.",
          "Pij dużo wody, unikaj alkoholu w pierwszych dniach.",
          "Ból głowy, nudności i duszność to sygnał, by zejść niżej.",
          "Przed wyjazdem porozmawiaj z lekarzem, zwłaszcza jeśli przyjmujesz leki.",
          "Na trasach do Spiti zasięg telefonu bywa słaby; poinformuj bliskich o planie."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Rishikesh: joga i rafting",
      blocks: [
        p("[Rishikesh](/delhi-to-rishikesh-cab) leży ok. 240 km od Delhi, tam gdzie Ganges wypływa z gór. To dobre miejsce na kilka dni odpoczynku po trekkingu: joga w aśramach, spacery do wodospadów i rafting poza monsunem, organizowany przez licencjonowane firmy. W pobliskim [Haridwarze](/delhi-to-haridwar-cab-service) codziennie wieczorem odbywa się ceremonia Ganga Aarti. W obu świętych miastach mięso i alkohol są ograniczone."),
      ],
    },
    {
      kind: "other",
      heading: "Dolina Spiti: co trzeba wiedzieć",
      blocks: [
        p("Spiti to wysokogórska pustynia z klasztorami Key i Tabo oraz wioskami na wysokości ponad 3 500 metrów. Wjazd od strony Manali prowadzi przez przełęcze, które zwykle są otwarte tylko latem i wczesną jesienią; trasa przez Kinnaur od strony Shimli jest dłuższa, ale dostępna przez większą część roku, choć zimą bywa trudna. Drogi są miejscami nieutwardzone, a sieć komórkowa ograniczona. Zaplanuj co najmniej tydzień i dzień zapasu na wypadek zamknięcia drogi."),
      ],
    },
    {
      kind: "other",
      heading: "Jedzenie w drodze",
      blocks: [
        p("Na długich trasach zatrzymujemy się w dhabach, prostych przydrożnych restauracjach. Te w Murthal, tuż za Delhi w stronę Chandigarh, słyną z nadziewanych paratha z masłem. W górach zjesz tybetańskie momo i zupę thukpa, a w Rishikesh niemal wyłącznie kuchnię wegetariańską. Poproś o „less spicy”, jeśli nie lubisz ostrego jedzenia, pij tylko wodę butelkowaną i wybieraj miejsca, w których jest dużo gości."),
      ],
    },
    {
      kind: "book",
      heading: "Zapytaj o samochód z kierowcą",
      blocks: [
        p("Napisz, ile osób jedzie, jakie masz daty i dokąd chcesz dotrzeć. Odpowiemy pisemną ofertą w rupiach z rozpisanymi kosztami."),
      ],
    },
  ],
  faqs: [
    { question: "Ile kosztuje samochód z kierowcą w Indiach?", answer: "Poza miastem: sedan ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, plus dieta kierowcy, opłaty drogowe i podatki. Dzień w Delhi (8 godz., 80 km) od ₹2 000." },
    { question: "Czy organizujecie trekkingi?", answer: "Nie. Dowozimy na start trasy i odbieramy; trekking rezerwuj w lokalnej agencji." },
    { question: "Jak długo jedzie się z Delhi do Manali?", answer: "Ok. 540 km, zwykle 12–14 godzin; wiele osób nocuje po drodze." },
    { question: "Czy kierowca mówi po polsku?", answer: "Nie. Kierowcy mówią w hindi i w różnym stopniu po angielsku." },
    { question: "Czy muszę płacić za auto podczas trekkingu?", answer: "Nie, jeśli zarezerwujesz osobne odcinki. Zapytaj, która opcja jest tańsza przy twoim planie." },
    { question: "Kiedy najlepiej jechać w Himalaje?", answer: "Marzec–czerwiec i wrzesień–listopad. W monsunie zdarzają się osuwiska." },
    { question: "Czy Tadż Mahal jest otwarty w piątek?", answer: "Nie, w piątki jest zamknięty." },
    { question: "Jaka jest różnica czasu?", answer: "Indie wyprzedzają Polskę o 4 godz. 30 min zimą i 3 godz. 30 min latem." },
    { question: "Czy mogę płacić w złotówkach?", answer: "Ceny są w rupiach; bank przelicza przy płatności kartą." },
    { question: "Czy do Spiti można jechać zimą?", answer: "Przełęcze od strony Manali są zimą zamknięte. Trasa przez Kinnaur bywa przejezdna, ale warunki są trudne; zapytaj o aktualną sytuację." },
    { question: "Gdzie nocuje kierowca?", answer: "Dieta kierowcy pokrywa jego jedzenie i nocleg; wiele hoteli ma pokoje dla kierowców." },
    { question: "Czy można jechać nocnym autobusem i wrócić samochodem?", answer: "Tak. Możesz zarezerwować tylko wybrane odcinki, np. powrót z gór do Delhi." },
    { question: "Jak długo jedzie się z Delhi do McLeod Ganj?", answer: "Ok. 480 km, zwykle 10–12 godzin; wiele osób nocuje po drodze w Chandigarh." },
    { question: "Czy można wynająć auto tylko na dzień w Delhi?", answer: "Tak, są pakiety 8 godzin/80 km i 10 godzin/100 km; sedan od ₹2 000." },
    { question: "Jak daleko jest z Delhi do Jaipuru?", answer: "Ok. 280 km drogą NH-48, pięć do sześciu godzin w zależności od ruchu." },
    { question: "Czy mogę poprosić o kierowcę dobrze mówiącego po angielsku?", answer: "Tak, napisz o tym przy rezerwacji; powiemy, który kierowca jest dostępny w twoich terminach." },
    { question: "Czy są foteliki dla dzieci?", answer: "Nie są standardem w indyjskich taksówkach. Zabierz podstawkę i zgłoś to przy rezerwacji." },
  ],
}
