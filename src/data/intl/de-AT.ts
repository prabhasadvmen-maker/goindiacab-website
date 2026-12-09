import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"
import { DE_RATES, DE_UI } from "./de-rates"

export const deAT: InternationalPage = {
  locale: "de-AT",
  code: "at",
  country: "Österreich",
  short: "Österreich",
  flag: "🇦🇹",
  lang: "de",
  inlineLinks: true,
  related: ["de-DE", "de-CH", "it-IT", "pl-PL"],
  h1: "Mietwagen mit Fahrer in Indien für Reisende aus Österreich",
  h1Tagline: "Vom Taj Mahal in den Himalaya: Bergorte, Yoga & Kultur",
  metaTitle: "Mietwagen mit Fahrer in Indien ab Delhi – Taj Mahal & Himalaya",
  metaDescription:
    "Für Reisende aus Österreich: Mietwagen mit Fahrer ab Flughafen Delhi zum Taj Mahal, nach Rishikesh, Shimla, Manali und Dharamsala. Fixpreis in Rupien, ab ₹11/km.",
  metaDescriptionShort: "Kultur und Berge Nordindiens mit Auto und Fahrer, für Österreicher",
  primaryKeyword: "Mietwagen mit Fahrer Indien",
  secondaryKeywords: ["Indien Reise mit Chauffeur", "Delhi Flughafentransfer", "Himalaya mit dem Auto", "Rishikesh Yoga Reise"],
  intro:
    "Von Wien nach Delhi und dann in die Berge? Buchen Sie einen Mietwagen mit Fahrer für den Flughafentransfer, den Taj Mahal oder eine Fahrt in den Himalaya – mit Fixpreis vor der Reise. Preise im Suchfeld oben oder [per WhatsApp](" + WA + ").",
  ui: DE_UI,
  sections: [
    {
      kind: "intro",
      heading: "Nordindien zwischen Monumenten und Bergen",
      blocks: [
        p("Wer aus einem Alpenland kommt, schaut in Indien gern nach Norden: Hinter der Ebene von Delhi steigen die Vorberge des **Himalaya** auf, mit Bergorten wie **Shimla**, **Mussoorie**, **Manali** und **Dharamsala**. Viele Reisende aus Österreich verbinden das mit den Klassikern, dem **Taj Mahal** und **Jaipur**, und einigen Tagen Yoga oder Ayurveda in **Rishikesh**."),
        p("Selbst fahren ist in Indien keine gute Idee: Linksverkehr, dichter und unberechenbarer Verkehr und auf Bergstraßen enge Kurven mit Gegenverkehr von Bussen und Lkw. Ein **Mietwagen mit Fahrer** ist die übliche und entspannte Lösung."),
        p("**Go India Cab** ist ein Taxiunternehmen aus Delhi. Wir stellen Fahrzeug, Fahrer und ein schriftliches Angebot in Rupien. Touren, Hotels oder Trekking organisieren wir nicht. Unser Team spricht Englisch und Hindi; die Fahrer sprechen Hindi und unterschiedlich gutes Englisch."),
      ],
    },
    {
      kind: "why",
      heading: "Ihre Vorteile",
      blocks: [
        ul(
          "**Eigenes Auto mit Fahrer** – Fotostopps und Pausen, wann Sie wollen.",
          "**Fixpreis vorab** – Kilometer, Fahrerpauschale, Maut und Landessteuern einzeln ausgewiesen.",
          "**Fahrer mit Erfahrung auf Bergstraßen** nach Shimla, Mussoorie und Manali.",
          "**Abholung am Flughafen** mit Flugverfolgung.",
          "**Platz für Rucksack und Wanderschuhe** in Ertiga oder Innova Crysta.",
          "**Rund um die Uhr erreichbar** per Telefon und WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Ankunft in Delhi",
      blocks: [
        p("Flüge aus Wien landen mit Umstieg, etwa am Golf oder in einer europäischen Drehscheibe, am **Terminal 3 des Indira Gandhi International Airport**. Indien ist Österreich im Winter **4 Stunden 30 Minuten** voraus, im Sommer 3 Stunden 30 Minuten."),
        p("Nennen Sie uns Flugnummer, Personenzahl und Gepäck. Der Fahrer verfolgt den Flug und wartet im Abholbereich vor der Ankunftshalle. Nach einem Nachtflug empfehlen wir, eine Nacht in Delhi zu bleiben, bevor es in die Berge geht."),
      ],
    },
    {
      kind: "other",
      heading: "In die Berge: Strecken und Fahrzeiten",
      blocks: [
        table(
          ["Ab Delhi nach", "Entfernung ca.", "Fahrzeit", "Höhe ca."],
          [
            ["[Rishikesh](/delhi-to-rishikesh-cab)", "240 km", "6–7 Std.", "~370 m"],
            ["[Mussoorie](/delhi-to-mussoorie-cab-service)", "290 km", "7–8 Std.", "~2.000 m"],
            ["[Shimla](/delhi-to-shimla-cab-service)", "350 km", "7–9 Std.", "~2.200 m"],
            ["[Dharamsala / McLeod Ganj](/delhi-to-mcleodganj-cab)", "480 km", "10–12 Std.", "~1.500–2.000 m"],
            ["[Manali](/delhi-to-manali-cab-service)", "540 km", "12–14 Std.", "~2.000 m"],
          ],
          "Richtwerte; Bergetappen sind langsam und wetterabhängig."
        ),
        p("Auf Bergstraßen rechnen Sie mit 25 bis 35 km/h. Für Manali und Dharamsala lohnt eine Zwischenübernachtung in Chandigarh oder Mandi. Wir empfehlen für die Berge den **Innova Crysta**: ruhiger und stabiler als eine kleine Limousine."),
        p("**Monsun (Juli–September):** Erdrutsche können Straßen stunden- oder tagelang sperren; planen Sie Puffertage. **Winter:** Oberhalb von Manali sind Pässe oft wegen Schnee gesperrt; Shimla und Mussoorie sind erreichbar, aber kalt."),
      ],
    },
    {
      kind: "other",
      heading: "Wandern und Natur",
      blocks: [
        ul(
          "**McLeod Ganj:** Tageswanderung nach Triund mit Blick auf die Dhauladhar-Kette.",
          "**Manali:** Spaziergänge im Old Manali und nach Vashisht mit heißen Quellen; Ausgangspunkt für höhere Touren.",
          "**Mussoorie:** Camel's Back Road und Ausblicke ins Doon-Tal und auf die Schneegipfel.",
          "**Shimla:** die Ridge, Wälder um Kufri und die historische Kalka–Shimla-Bahn (UNESCO-Welterbe).",
          "**Rishikesh:** Wege zu Wasserfällen rund um die Stadt und Rafting auf dem Ganges außerhalb des Monsuns."
        ),
        p("Treks, Guides und Rafting buchen Sie direkt bei lizenzierten Anbietern vor Ort; wir übernehmen die Fahrten dorthin und zurück. Prüfen Sie, ob Ihre Reiseversicherung Trekking in der Höhe abdeckt."),
      ],
    },
    {
      kind: "city",
      heading: "Die Klassiker",
      blocks: [
        h3("Delhi"),
        p("Humayun-Mausoleum, Qutub Minar, Rotes Fort und die Gassen von Alt-Delhi; siehe [Taxi in Delhi](/cab-service-in-delhi)."),
        h3("Agra"),
        p("Rund 230 km von Delhi. **Der Taj Mahal ist freitags geschlossen.** Eintritt für Ausländer ₹1.100 plus ₹200 für das Hauptmausoleum. Ablauf im [Tagesausflug-Ratgeber](/delhi-to-agra-one-day-trip-guide); auch als [Hin- und Rückfahrt am selben Tag](/delhi-to-agra-same-day-return-taxi) möglich."),
        h3("Jaipur"),
        p("Amber Fort, Stadtpalast und Basare, rund 280 km von Delhi; siehe [Delhi–Jaipur](/delhi-to-jaipur-cab)."),
        h3("Vrindavan und Mathura"),
        p("Krishna-Tempel rund 160–180 km von Delhi, gut mit Agra kombinierbar; siehe [Delhi–Vrindavan](/delhi-to-vrindavan-cab-service)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Zwei Wochen: Goldenes Dreieck und Himalaya",
      blocks: [
        ol(
          "Tag 1–2 – Delhi.",
          "Tag 3 – Agra und Taj Mahal.",
          "Tag 4 – Fatehpur Sikri, weiter nach Jaipur.",
          "Tag 5 – Jaipur, abends zurück Richtung Delhi oder Übernachtung.",
          "Tag 6 – Delhi → Rishikesh.",
          "Tag 7–8 – Rishikesh, Ganga Aarti in Haridwar.",
          "Tag 9 – Rishikesh → Mussoorie.",
          "Tag 10–11 – Mussoorie.",
          "Tag 12 – Mussoorie → Chandigarh.",
          "Tag 13 – Chandigarh → Shimla.",
          "Tag 14 – Shimla → Delhi."
        ),
        p("Der Fahrer begleitet Sie auf allen Etappen; die tägliche Fahrerpauschale deckt seine Verpflegung und Unterkunft."),
        outstationRates(DE_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Fahrzeugwahl",
      blocks: [
        ul(
          "**Limousine:** zwei Personen mit zwei Koffern; für die Ebene ausreichend.",
          "**Ertiga oder Carens:** bis 6 Personen, gut für Freundesgruppen.",
          "**Innova Crysta:** erste Wahl für Bergstraßen; siehe [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 bis 26 Sitze, etwa für Yoga- oder Wandergruppen; siehe [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Preise und Bezahlung",
      blocks: [
        p("Alle Preise in **indischen Rupien**; Ihre Bank rechnet bei Kartenzahlung in Euro um. **Enthalten:** Fahrzeug, Kraftstoff, Fahrer, vereinbarte Kilometer. **Separat:** Fahrerpauschale, Maut, Parken, Einreisesteuern der Bundesstaaten (Himachal Pradesh und Uttarakhand erheben eigene), Nachtzuschlag und GST, sofern nicht anders angegeben."),
        localRates(DE_RATES),
        p("Eine kleine Anzahlung bestätigt die Buchung; der Rest wird laut Bestätigung bezahlt. Die Buchungsseite zeigt die verfügbaren Zahlungsarten; bei abgelehnter Karte [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Praktische Tipps",
      blocks: [
        ul(
          "**Visum:** Österreicher benötigen ein Visum; E-Visum nur über indianvisaonline.gov.in beantragen und aktuelle Regeln prüfen.",
          "**Reisezeit:** Ebene Oktober–März; Berge März–Juni und September–November.",
          "**Höhe:** langsam aufsteigen, ausreichend trinken; bei Beschwerden ärztlichen Rat einholen.",
          "**Reiseübelkeit:** Bergstraßen sind sehr kurvig; Tabletten mitnehmen und Pausen verlangen.",
          "**Heilige Städte:** In Rishikesh und Haridwar sind Fleisch und Alkohol eingeschränkt.",
          "**Trinkgeld:** freiwillig; nach mehreren Tagen ist ein Trinkgeld für den Fahrer üblich."
        ),
      ],
    },
    {
      kind: "other",
      heading: "So buchen Sie",
      blocks: [
        ol(
          "Abholort, Ziel und Datum oben eingeben oder die Route per WhatsApp senden.",
          "Fahrzeug wählen, Preisaufstellung prüfen.",
          "Mit Anzahlung bestätigen.",
          "Fahrerdaten vor Reisebeginn erhalten."
        ),
        p("Mehr auf der [Seite für internationale Reisende](/international-cab-service) oder auf der [Seite für Deutschland](/de-DE/private-car-with-driver-delhi-india) mit einer ausführlichen Rajasthan-Route."),
      ],
    },
    {
      kind: "other",
      heading: "Bergorte im Vergleich",
      blocks: [
        table(
          ["Ort", "Charakter", "Beste Zeit", "Hinweis"],
          [
            ["Mussoorie", "Kolonialer Höhenort, Aussicht auf Schneegipfel", "März–Juni, Sept.–Nov.", "Am Wochenende viel Verkehr aus Delhi"],
            ["Shimla", "Ehemalige Sommerhauptstadt, Altstadt an der Ridge", "März–Juni, Sept.–Nov.", "Zentrum weitgehend autofrei"],
            ["McLeod Ganj", "Tibetische Kultur, Wanderungen", "März–Juni, Sept.–Nov.", "Enge Straßen, Parken schwierig"],
            ["Manali", "Ausgangspunkt für Hochgebirge", "April–Juni, Sept.–Okt.", "Passstraßen nur saisonal offen"],
            ["Nainital", "Bergsee in Uttarakhand", "März–Juni, Sept.–Nov.", "Rund 300 km von Delhi"],
          ],
          "Richtwerte; Wetter und Straßenlage ändern sich von Jahr zu Jahr."
        ),
        p("Mehr zu Nainital: [Delhi–Nainital](/delhi-to-nainital-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Rishikesh: Yoga, Ganges und Wanderwege",
      blocks: [
        p("Rishikesh liegt dort, wo der Ganges aus den Bergen in die Ebene tritt. Für Reisende aus Österreich ist es oft der Ort, an dem Kultur und Bewegung zusammenkommen: morgens Yoga, mittags eine Wanderung zu einem Wasserfall, abends die Ganga Aarti in [Haridwar](/delhi-to-haridwar-cab-service) oder am Triveni Ghat."),
        ul(
          "Unterkünfte und Kurse liegen rund um Laxman Jhula, Ram Jhula und Tapovan.",
          "Einige Bereiche sind nur zu Fuß erreichbar; der Fahrer hält am nächsten Parkplatz.",
          "Rafting gibt es außerhalb des Monsuns bei lizenzierten Anbietern.",
          "Fleisch und Alkohol sind in der heiligen Stadt eingeschränkt.",
          "Während der Kanwar Yatra (meist Juli) ist die Straße Delhi–Haridwar teilweise gesperrt."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Wie lange sollte die Reise sein?",
      blocks: [
        p("Für das Goldene Dreieck allein reichen fünf bis sieben Tage. Wer in die Berge möchte, sollte mindestens zwei Wochen einplanen, denn jede Bergetappe kostet einen ganzen Tag. Drei Wochen erlauben eine entspannte Kombination aus Rajasthan, Rishikesh und einem oder zwei Bergorten. Lieber weniger Orte und mehr Zeit pro Ort: Das macht die Reise angenehmer und reduziert lange Fahrtage."),
        p("Wenn Sie nur ein Wochenende in Delhi haben, ist ein Tagesausflug nach Agra die beste Wahl; auch [Vrindavan](/delhi-to-vrindavan-cab-service) oder [Jaipur](/delhi-to-jaipur-cab) lassen sich als lange Tagestour fahren."),
      ],
    },
    {
      kind: "other",
      heading: "Wie die Straßen sind",
      blocks: [
        p("Der **Yamuna Expressway** nach Agra ist breit und schnell, die **NH-44** Richtung Chandigarh gut ausgebaut, aber stark befahren. In den Bergen werden die Straßen schmal; Busse und Lkw kommen in engen Kurven entgegen, und an Steilstücken wird oft gehupt, um sich anzukündigen. Gute Fahrer halten sich auf Bergstraßen bewusst zurück; wenn Ihnen etwas zu schnell ist, sagen Sie es."),
        ul(
          "Fahren Sie in den Bergen möglichst nur bei Tageslicht.",
          "Nach starkem Regen kann ein Abschnitt kurzfristig gesperrt sein; der Fahrer kennt Umleitungen oder wartet.",
          "Im Winter ist auf manchen Höhenstraßen mit Eis zu rechnen; Schneeketten sind nicht überall erlaubt oder verfügbar.",
          "Tankstellen sind in den Bergen seltener; der Fahrer plant das ein."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Für Gruppen und Vereine",
      blocks: [
        p("Wander- oder Yogagruppen aus Österreich reisen oft mit acht bis zwanzig Personen. Ein [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) mit 12, 16 oder 20 Sitzen hält die Gruppe zusammen; der Preis pro Kilometer wird auf alle verteilt. Für steile, enge Bergstraßen kann es sinnvoller sein, zwei kleinere Fahrzeuge zu nehmen; wir beraten Sie je nach Route."),
      ],
    },
    {
      kind: "other",
      heading: "Kulinarisches unterwegs",
      blocks: [
        p("Auf den Fahrten in die Berge halten viele Reisende an Dhabas, einfachen Restaurants an der Straße. Bekannt sind die Lokale in Murthal kurz hinter Delhi für gefüllte Paratha mit Butter. In den Bergorten gibt es tibetische Momos und Thukpa, in Rishikesh fast ausschließlich vegetarische Küche. Bitten Sie um „less spicy“, wenn Sie scharfes Essen nicht gewohnt sind, und trinken Sie nur abgefülltes Wasser."),
      ],
    },
    {
      kind: "book",
      heading: "Mietwagen mit Fahrer anfragen",
      blocks: [
        p("Senden Sie Ihre Reisedaten und Ziele, vom Taj Mahal bis zu den Bergorten. Sie erhalten einen schriftlichen Fixpreis in Rupien und einen realistischen Fahrplan."),
      ],
    },
  ],
  faqs: [
    { question: "Wie lange dauert die Fahrt von Delhi nach Manali?", answer: "Rund 540 km, meist 12 bis 14 Stunden; viele übernachten unterwegs in Chandigarh oder Mandi." },
    { question: "Welches Auto eignet sich für Bergstraßen?", answer: "Der Innova Crysta – ruhiger und stabiler auf kurvigen Straßen." },
    { question: "Was kostet ein Mietwagen mit Fahrer?", answer: "Limousine ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km; Fahrerpauschale, Maut und Steuern separat." },
    { question: "Organisieren Sie Treks oder Rafting?", answer: "Nein. Buchen Sie diese direkt bei lizenzierten Anbietern; wir übernehmen die Fahrten." },
    { question: "Sind die Bergstraßen im Monsun offen?", answer: "Meist ja, aber Erdrutsche können Abschnitte sperren. Planen Sie zwischen Juli und September Puffertage ein." },
    { question: "Ist der Taj Mahal freitags offen?", answer: "Nein, freitags ist er geschlossen." },
    { question: "Wie groß ist die Zeitverschiebung zu Österreich?", answer: "Indien ist im Winter 4 Stunden 30 Minuten voraus, im Sommer 3 Stunden 30 Minuten." },
    { question: "Kann ich in Euro bezahlen?", answer: "Die Preise sind in Rupien; Ihre Bank rechnet bei Kartenzahlung um." },
    { question: "Spricht der Fahrer Deutsch?", answer: "In der Regel nicht; die Fahrer sprechen Hindi und unterschiedlich gutes Englisch." },
    { question: "Kann eine Wandergruppe gemeinsam fahren?", answer: "Ja, mit einem Tempo Traveller für 9 bis 26 Personen oder mehreren Autos." },
    { question: "Gibt es in den Bergen Handyempfang?", answer: "In den Orten meist ja, auf manchen Strecken und Trekkingrouten nur eingeschränkt." },
    { question: "Kann ich unterwegs in Chandigarh übernachten?", answer: "Ja, Chandigarh liegt auf dem Weg nach Shimla, Dharamsala und Manali und eignet sich gut für eine Zwischenübernachtung." },
    { question: "Gibt es Kindersitze?", answer: "Nein, sie sind in indischen Taxis nicht Standard. Bringen Sie bei Bedarf eine Sitzerhöhung mit." },
    { question: "Wie weit ist Mussoorie von Delhi entfernt?", answer: "Rund 290 km, je nach Verkehr sieben bis acht Stunden." },
    { question: "Kann ich am Wochenende nach Rishikesh fahren?", answer: "Ja, aber rechnen Sie am Freitag und Sonntag mit mehr Verkehr auf der Strecke von und nach Delhi." },
  ],
}
