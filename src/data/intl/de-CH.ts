import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"
import { DE_RATES, DE_UI } from "./de-rates"

export const deCH: InternationalPage = {
  locale: "de-CH",
  code: "ch",
  country: "Schweiz",
  short: "Schweiz",
  flag: "🇨🇭",
  lang: "de",
  inlineLinks: true,
  related: ["fr-CH", "it-CH", "de-DE", "de-AT"],
  h1: "Privatwagen mit Chauffeur in Indien für Reisende aus der Schweiz",
  h1Tagline: "Komfortabel reisen: Palasthotels, Bergbahnen & Geschäftstermine",
  metaTitle: "Privatwagen mit Chauffeur in Indien für Schweizer – Komfort ab Delhi",
  metaDescription:
    "Schweizer Reisende in Indien: Privatwagen mit Chauffeur ab Flughafen Delhi, Innova Crysta oder Hycross, Rajasthan, Kalka–Shimla-Bahn und Geschäftstermine. Preise in Rupien.",
  metaDescriptionShort: "Komfortable Fahrzeuge mit Chauffeur für Reisende aus der Schweiz",
  primaryKeyword: "Privatwagen mit Chauffeur Indien",
  secondaryKeywords: ["Chauffeur Indien", "Flughafentransfer Delhi", "Innova Crysta mieten", "Kalka Shimla Bahn"],
  intro:
    "Von Zürich oder Genf nach Delhi? Buchen Sie einen Privatwagen mit Chauffeur, auf Wunsch ein grösseres Fahrzeug wie den Innova Crysta oder Hycross, für Flughafen, Rundreise oder Geschäftstermine, zum schriftlich vereinbarten Preis. Preise oben oder [per WhatsApp](" + WA + ").",
  ui: DE_UI,
  sections: [
    {
      kind: "intro",
      heading: "Indien mit Komfort und Planbarkeit",
      blocks: [
        p("Reisende aus der Schweiz schätzen zwei Dinge, die Indien nicht immer selbstverständlich bietet: **Pünktlichkeit** und **Planbarkeit**. Ein fest gebuchter Privatwagen mit Chauffeur bringt beides auf die Strasse. Der Wagen steht bereit, wenn Sie landen, der Preis ist schriftlich vereinbart und der Chauffeur bleibt auf der Rundreise derselbe."),
        p("Typische Reisen unserer Gäste aus der Schweiz: eine **Rajasthan-Rundreise** mit Übernachtungen in Palast- und Heritage-Hotels, eine Fahrt in die Vorberge des Himalaya mit der historischen **Kalka–Shimla-Bahn**, Yoga in **Rishikesh** oder **Geschäftsreisen** nach Gurgaon und Noida, oft mit einem freien Tag für den **Taj Mahal**."),
        p("**Go India Cab** ist ein Taxiunternehmen mit Sitz in Delhi. Wir stellen Fahrzeug, Chauffeur und ein schriftliches Angebot in Rupien, buchen aber keine Hotels oder Touren. Unser Team arbeitet auf Englisch und Hindi; die Chauffeure sprechen Hindi und unterschiedlich gutes Englisch."),
      ],
    },
    {
      kind: "why",
      heading: "Was Sie erwarten dürfen",
      blocks: [
        ul(
          "**Fahrzeugwahl nach Komfort** – von der Limousine bis Innova Crysta und Innova Hycross.",
          "**Schriftlicher Preis** – Kilometer, Chauffeurpauschale, Maut und Steuern der Bundesstaaten einzeln.",
          "**Abholung mit Flugverfolgung** am Terminal 3.",
          "**Wartezeit inklusive** bei Stundenpaketen für Geschäftstermine.",
          "**Derselbe Chauffeur** während der gesamten Reise.",
          "**Erreichbar rund um die Uhr** per Telefon und WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Ankunft in Delhi",
      blocks: [
        p("Flüge aus Zürich und Genf landen, direkt oder mit Umstieg, am **Terminal 3 des Indira Gandhi International Airport**. Indien ist der Schweiz im Winter **4 Stunden 30 Minuten** voraus, im Sommer 3 Stunden 30 Minuten."),
        ol(
          "Einreise mit E-Visum, Gepäck holen.",
          "Dem Chauffeur per WhatsApp schreiben; die Nummer steht in der Bestätigung.",
          "Treffpunkt im Abholbereich vor der Ankunftshalle.",
          "Aerocity-Hotels 10–15 Minuten, Gurgaon und das Zentrum 30–60 Minuten."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Fahrzeuge für mehr Komfort",
      blocks: [
        p("Für lange Etappen in Rajasthan oder auf Bergstrassen lohnt sich ein grösseres Fahrzeug. Unsere veröffentlichten Stundenpakete in Delhi zeigen die Preisunterschiede:"),
        localRates(DE_RATES),
        ul(
          "**Innova Crysta:** viel Beinfreiheit, ruhige Federung, bewährt auf langen Strecken; siehe [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Innova Hycross:** neueres Modell, ebenfalls sechs Sitze, angenehm leise.",
          "**Limousine:** für zwei Reisende im Stadtverkehr und auf dem Expressway ausreichend.",
          "**Tempo Traveller:** für Familien und Gruppen ab neun Personen; siehe [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("Für Überlandfahrten rechnen wir pro Kilometer ab:"),
        outstationRates(DE_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Bergbahn-Erlebnis: Kalka–Shimla",
      blocks: [
        p("Wer Bergbahnen liebt, sollte die **Kalka–Shimla-Bahn** kennen: eine Schmalspurbahn aus der Kolonialzeit, die sich über Brücken und durch über hundert Tunnel nach Shimla hinaufwindet und als Teil der Mountain Railways of India zum UNESCO-Welterbe gehört. Viele unserer Gäste fahren mit dem Auto von Delhi nach Kalka (rund 260 km), nehmen den Zug nach Shimla und treffen dort wieder ihren Chauffeur, der das Gepäck auf der Strasse hinaufbringt."),
        p("Zugtickets buchen Sie selbst; wir planen die Fahrzeiten so, dass der Wagen in Shimla bereitsteht. Mehr zur Strecke: [Delhi–Shimla](/delhi-to-shimla-cab-service)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Rajasthan mit Palasthotels",
      blocks: [
        table(
          ["Etappe", "Entfernung ca.", "Fahrzeit"],
          [
            ["Delhi → Agra", "230 km", "3,5–4,5 Std."],
            ["Agra → Jaipur (via Fatehpur Sikri)", "240 km", "5–6 Std."],
            ["Jaipur → Jodhpur", "340 km", "~6 Std."],
            ["Jodhpur → Udaipur (via Ranakpur)", "250 km", "~6 Std. mit Tempel"],
            ["Udaipur → Delhi", "660 km", "Flug empfohlen oder zwei Tage"],
          ],
          "Richtwerte; wir passen die Reihenfolge an Ihre Hotels an."
        ),
        p("Viele Heritage-Hotels in Rajasthan liegen in Altstädten mit engen Gassen. Der Chauffeur fährt so nah heran wie möglich; oft übernimmt das Hotel die letzten Meter mit dem eigenen Fahrzeug oder Gepäckträgern. Die Chauffeurpauschale deckt seine Verpflegung und Unterkunft; Sie müssen nichts für ihn reservieren."),
        p("Einzelstrecken: [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Jodhpur](/delhi-to-jodhpur-cab-service), [Delhi–Udaipur](/delhi-to-udaipur-cab-service)."),
      ],
    },
    {
      kind: "corporate",
      heading: "Geschäftsreisen nach Delhi NCR",
      blocks: [
        p("Gurgaon, Noida und Zentral-Delhi liegen weit auseinander; zwischen zwei Terminen kann eine Stunde Fahrzeit vergehen. Mit einem **Stundenpaket** wartet der Chauffeur zwischen den Terminen. Mehr zu den Standorten: [Taxi in Gurgaon](/taxi-service-in-gurgaon) und [Taxi in Noida](/popular-routes/cab-service-in-noida). Wenn Sie eine Rechnung für Ihr Unternehmen benötigen, geben Sie die Firmenangaben bei der Buchung an."),
      ],
    },
    {
      kind: "city",
      heading: "Weitere Ziele",
      blocks: [
        h3("Agra"),
        p("**Der Taj Mahal ist freitags geschlossen.** Eintritt für Ausländer ₹1.100 plus ₹200 für das Hauptmausoleum. Tipps zur Tageszeit: [beste Zeit für den Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi)."),
        h3("Rishikesh"),
        p("Yoga, Ayurveda und der Ganges, rund 240 km nördlich; siehe [Delhi–Rishikesh](/delhi-to-rishikesh-cab)."),
        h3("Delhi"),
        p("Humayun-Mausoleum, Lodhi-Garten, Qutub Minar und Alt-Delhi; siehe [Taxi in Delhi](/cab-service-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Preise und Bezahlung",
      blocks: [
        p("Alle Preise in **indischen Rupien**; bei Kartenzahlung rechnet Ihre Bank in Franken um. **Enthalten:** Fahrzeug, Kraftstoff, Chauffeur, vereinbarte Kilometer. **Separat:** Chauffeurpauschale bei Mehrtagesreisen, Maut, Parken, Einreisesteuern, Nachtzuschlag und GST, sofern nicht anders angegeben. Beispiel: [Maut Delhi–Agra](/delhi-to-agra-toll-charges)."),
        p("Eine kleine Anzahlung bestätigt die Buchung; der Rest wird laut Bestätigung bezahlt. Die Buchungsseite zeigt die verfügbaren Zahlungsarten. Bei abgelehnter Karte hilft unser Team per [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Praktisches",
      blocks: [
        ul(
          "**Visum:** Schweizer benötigen ein Visum; E-Visum nur über indianvisaonline.gov.in, aktuelle Regeln prüfen.",
          "**Pünktlichkeit:** Bauen Sie Puffer ein; Verkehr und Nebel (Dezember/Januar) machen Fahrzeiten schwer vorhersehbar.",
          "**Nachtfahrten:** Wir planen Etappen so, dass Sie bei Tageslicht ankommen.",
          "**Wasser:** nur abgefülltes oder gefiltertes trinken.",
          "**Trinkgeld:** freiwillig; nach einer Rundreise üblich bei Zufriedenheit.",
          "**Kindersitze:** nicht Standard; bei Bedarf eigene Sitzerhöhung mitbringen."
        ),
      ],
    },
    {
      kind: "other",
      heading: "So buchen Sie",
      blocks: [
        ol(
          "Abholort, Ziel und Datum oben eingeben oder das Programm per WhatsApp senden.",
          "Fahrzeug wählen, Preis prüfen.",
          "Anzahlung leisten.",
          "Chauffeurdaten vor der Reise erhalten."
        ),
        p("Mehr unter [internationale Reisende](/international-cab-service). Auf Französisch: [Seite für die Romandie](/fr-CH/private-car-with-driver-delhi-india); auf Italienisch: [Seite für das Tessin](/it-CH/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Ein Reisetag mit Chauffeur: so läuft er ab",
      blocks: [
        ol(
          "Am Vorabend bestätigt der Chauffeur per WhatsApp die Abfahrtszeit.",
          "Er wartet zur vereinbarten Zeit vor dem Hotel; das Gepäck lädt er ein.",
          "Unterwegs gibt es alle zwei bis drei Stunden eine Pause an einem Rastplatz oder Restaurant.",
          "An Sehenswürdigkeiten setzt er Sie am Eingang ab und wartet auf dem Parkplatz; Gepäck bleibt im verschlossenen Wagen.",
          "Am Ziel bringt er Sie zum Hotel und spricht die Abfahrt für den nächsten Tag ab.",
          "Maut- und Parkbelege bewahrt er auf; sie werden am Ende mit Ihnen abgerechnet, wenn sie nicht schon im Preis enthalten sind."
        ),
        p("Abends hat der Chauffeur frei. Brauchen Sie den Wagen nach dem Abendessen noch einmal, sagen Sie es am Morgen; späte Fahrten können einen Nachtzuschlag auslösen."),
      ],
    },
    {
      kind: "other",
      heading: "Palast- und Heritage-Hotels erreichen",
      blocks: [
        p("Viele der bekanntesten Hotels in Rajasthan sind ehemalige Paläste, Festungen oder Havelis. Einige liegen auf Hügeln oder in Altstädten, andere auf Inseln wie in Udaipur, wo ein Boot die letzten Meter übernimmt. Teilen Sie uns die Hotelnamen bei der Buchung mit, dann planen wir Zufahrt und Ankunftszeit realistisch."),
        ul(
          "**Jaipur:** viele Heritage-Hotels in ruhigen Wohnvierteln, gut erreichbar.",
          "**Jodhpur:** Hotels unter der Festung Mehrangarh liegen an engen Gassen.",
          "**Udaipur:** Hotels am Pichola-See haben eigene Bootsanleger oder Gassenzugänge.",
          "**Jaisalmer:** Unterkünfte in der Festung sind nur zu Fuß oder per Tuk-Tuk erreichbar."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Reisen mit älteren Familienmitgliedern",
      blocks: [
        p("Für Gäste, die nicht mehr so beweglich sind, ist ein höheres Fahrzeug wie der Innova Crysta oder Hycross deutlich bequemer als eine Limousine. Planen Sie kürzere Fahrtage von höchstens fünf bis sechs Stunden und regelmässige Pausen. An vielen Monumenten gibt es weite Wege und Stufen; am Taj Mahal fahren elektrische Shuttles vom Parkplatz zum Eingang. Der Chauffeur hilft beim Gepäck, ist aber keine Pflegekraft."),
      ],
    },
    {
      kind: "other",
      heading: "Wie die Strassen sind",
      blocks: [
        p("Der **Yamuna Expressway** nach Agra ist breit und gut ausgebaut. Die **NH-48** nach Jaipur ist stark von Lastwagen befahren und häufig Baustelle. In Rajasthan führen viele Strecken über Landstrassen durch Dörfer; ausserhalb der Expressways liegt der Schnitt bei 50 bis 60 km/h mit Pausen."),
        ul(
          "Hupen ist ein Signal „Achtung, ich komme“ und kein Zeichen von Ärger.",
          "Kühe, Hunde und Ziegen auf der Strasse sind normal.",
          "Sicherheitsgurte hinten sind vorhanden; bitte auf dem Highway benutzen.",
          "Im Dezember und Januar kann dichter Morgennebel Abfahrten um Stunden verschieben.",
          "Frühe Abfahrt aus Delhi spart oft eine Stunde Stau."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Yoga und Ayurveda in Rishikesh",
      blocks: [
        p("Viele Gäste aus der Schweiz schliessen eine Rundreise mit einer ruhigen Woche in Rishikesh ab. Die Ashrams und Schulen liegen um Laxman Jhula, Ram Jhula und Tapovan; Teile davon sind autofrei, der Chauffeur hält am nächsten Parkplatz. Kurse und Unterkünfte buchen Sie direkt; wir übernehmen den Transfer hin und zurück. Fleisch und Alkohol sind in der heiligen Stadt eingeschränkt, und während der Kanwar Yatra (meist Juli) ist die Strasse Delhi–Haridwar teilweise gesperrt."),
      ],
    },
    {
      kind: "other",
      heading: "Agra und Taj Mahal mit Komfort",
      blocks: [
        p("Für den Taj Mahal empfehlen viele Schweizer Gäste eine Übernachtung in Agra statt eines langen Tagesausflugs: am Nachmittag Ankunft und Besuch des Agra Fort, am nächsten Morgen der Taj Mahal bei Sonnenaufgang, wenn das Licht am schönsten und der Andrang am kleinsten ist. Vom Parkplatz fahren elektrische Shuttles zum Eingang. Danach geht es weiter über Fatehpur Sikri nach Jaipur oder zurück nach Delhi. Mehr dazu im [Tagesausflug-Ratgeber](/delhi-to-agra-one-day-trip-guide)."),
      ],
    },
    {
      kind: "book",
      heading: "Privatwagen mit Chauffeur anfragen",
      blocks: [
        p("Teilen Sie uns Reisedaten, gewünschtes Fahrzeug und Route mit. Sie erhalten ein schriftliches Angebot in Rupien und die Chauffeurdaten vor der Abreise."),
      ],
    },
  ],
  faqs: [
    { question: "Kann ich ein grösseres Fahrzeug wie den Innova Hycross buchen?", answer: "Ja. Ein 8-Stunden-Paket in Delhi kostet ₹3.800 mit dem Hycross und ₹3.500 mit dem Innova Crysta." },
    { question: "Wie funktioniert die Kombination mit der Kalka–Shimla-Bahn?", answer: "Wir fahren Sie nach Kalka, Sie nehmen den Zug, und der Chauffeur wartet mit dem Gepäck in Shimla. Zugtickets buchen Sie selbst." },
    { question: "Was kostet eine Überlandfahrt?", answer: "Limousine ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km; Chauffeurpauschale, Maut und Steuern separat." },
    { question: "Wartet der Chauffeur während Geschäftsterminen?", answer: "Ja, bei Stundenpaketen wartet er zwischen den Terminen." },
    { question: "Ist der Taj Mahal freitags geöffnet?", answer: "Nein, freitags ist er geschlossen." },
    { question: "Kann ich in Franken bezahlen?", answer: "Die Preise sind in Rupien; Ihre Bank rechnet bei Kartenzahlung um." },
    { question: "Wie gross ist die Zeitverschiebung?", answer: "Indien ist der Schweiz im Winter 4 Stunden 30 Minuten voraus, im Sommer 3 Stunden 30 Minuten." },
    { question: "Spricht der Chauffeur Deutsch?", answer: "In der Regel nicht; die Chauffeure sprechen Hindi und unterschiedlich gutes Englisch." },
    { question: "Kann ich eine Firmenrechnung erhalten?", answer: "Geben Sie Ihre Firmenangaben bei der Buchung an; wir teilen Ihnen mit, welche Rechnung wir ausstellen können." },
    { question: "Kann der Chauffeur abends noch fahren?", answer: "Ja, wenn Sie es am Morgen ankündigen. Späte Fahrten können einen Nachtzuschlag auslösen." },
    { question: "Erreicht das Auto die Heritage-Hotels in den Altstädten?", answer: "Meist bis in die Nähe; die letzten Meter übernimmt oft das Hotel mit Gepäckträgern oder eigenem Fahrzeug." },
    { question: "Lohnt sich eine Übernachtung in Agra?", answer: "Ja, besonders für den Taj Mahal bei Sonnenaufgang; der Tag wird deutlich entspannter." },
    { question: "Gibt es Kindersitze?", answer: "Nein, sie sind nicht Standard. Bringen Sie bei Bedarf eine Sitzerhöhung mit und melden Sie es bei der Buchung." },
    { question: "Wie weit ist Kalka von Delhi entfernt?", answer: "Rund 260 km, je nach Verkehr fünf bis sechs Stunden." },
    { question: "Kann ich einen Chauffeur mit gutem Englisch anfragen?", answer: "Ja, geben Sie es bei der Buchung an; wir sagen Ihnen, wer an Ihren Daten verfügbar ist." },
    { question: "Gibt es am Taj Mahal Shuttles vom Parkplatz?", answer: "Ja, elektrische Shuttles fahren vom Parkplatz zum Eingang." },
  ],
}
