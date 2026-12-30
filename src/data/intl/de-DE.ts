import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ol, table, localRates, outstationRates, WA } from "./helpers"
import { DE_RATES, DE_UI } from "./de-rates"

export const deDE: InternationalPage = {
  locale: "de-DE",
  code: "de",
  country: "Deutschland",
  short: "Deutschland",
  flag: "🇩🇪",
  lang: "de",
  inlineLinks: true,
  related: ["de-AT", "de-CH", "nl-NL", "pl-PL"],
  h1: "Privatfahrer in Indien",
  h1Tagline: "mit Auto ab Delhi",
  h1Stacked: true,
  metaTitle: "Privatfahrer Indien: Auto mit Fahrer ab Delhi & Preise",
  metaDescription:
    "Privatfahrer in Indien buchen: Auto mit Fahrer für Rajasthan, Taj Mahal und Nordindien. Limousine ab ₹11/km, Kosten, Routen, Visum und Reisezeit.",
  metaDescriptionShort: "Individuelle Rajasthan- und Nordindien-Rundreise mit Fahrer",
  primaryKeyword: "Privatfahrer Indien",
  secondaryKeywords: ["Indien Rundreise mit Fahrer", "Auto mit Fahrer Indien", "Flughafentransfer Delhi", "Rajasthan Rundreise individuell"],
  intro:
    "Mit einem **Privatfahrer in Indien** reisen Sie im eigenen Auto und müssen nicht selbst fahren. Eine Limousine kostet ab **₹11 pro Kilometer**. Buchen Sie ein Auto mit Fahrer für den [Flughafentransfer in Delhi](/de-de/flughafen-delhi-taxi), den Taj Mahal oder Ihre eigene Rajasthan-Rundreise – mit schriftlichem Festpreis vor der Reise. Preise im Suchfeld oben oder [per WhatsApp anfragen](" + WA + ").",
  ui: DE_UI,
  sections: [
    {
      kind: "intro",
      heading: "Indien-Reise individuell: Auto mit eigenem Fahrer",
      blocks: [
        p("Deutsche Reisende planen Indien gern selbst: eine [Nordindien-Rundreise](/de-de/nordindien-rundreise) von drei Wochen, eine Route durch [Rajasthan](/de-de/rajasthan-rundreise-mit-fahrer), der [Taj Mahal](/de-de/taxi-delhi-agra), dazu ein paar Tage Yoga in **Rishikesh** oder die Ghats von **Varanasi**. Pauschalreisen mit festem Busprogramm passen nicht zu diesem Stil, ein Mietwagen zum Selbstfahren aber auch nicht: In Indien herrscht Linksverkehr, auf den Straßen teilen sich Lkw, Traktoren, Motorräder, Kühe und Rikschas die Fahrbahn, und Verkehrsregeln werden sehr frei ausgelegt."),
        p("Die bewährte Lösung ist ein **Auto mit Fahrer**. Sie bestimmen Route und Tempo, der Fahrer übernimmt Verkehr, Maut und Wegfindung. **Go India Cab** ist ein Taxiunternehmen mit Sitz in Delhi. Wir stellen Fahrzeug, Fahrer und ein schriftliches Angebot in Rupien. Wir sind kein Reiseveranstalter und buchen keine Hotels oder Eintrittskarten."),
        p("Unser Buchungsteam arbeitet auf Englisch und Hindi; die Fahrer sprechen Hindi und unterschiedlich gutes Englisch, Deutsch in der Regel nicht. Eine Übersetzungs-App auf dem Handy ist hilfreich. Wenn Ihnen gutes Englisch wichtig ist, sagen Sie es bei der Buchung."),
      ],
    },
    {
      kind: "why",
      heading: "Privatfahrer Indien: diese Leistungen bekommen Sie",
      blocks: [
        ol(
          "**Ihr eigenes Fahrzeug** – keine Sammeltransfers, Halt für Fotos, Chai oder einen Abstecher jederzeit.",
          "**Transparenter Preis** – Kilometer, Fahrerpauschale, Maut, Parken und Steuern der Bundesstaaten einzeln aufgeführt.",
          "**Flughafenabholung** mit Flugverfolgung.",
          "**Derselbe Fahrer** während der gesamten Rundreise.",
          "**Gepäck bleibt im Auto**, während Sie Forts und Tempel besichtigen.",
          "**Erreichbar rund um die Uhr** per Telefon und WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Flughafen Delhi: Abholung mit Fahrer",
      blocks: [
        p("Flüge aus Deutschland, direkt oder mit Umstieg am Golf, landen am **Terminal 3 des Indira Gandhi International Airport**. Viele Ankünfte liegen nachts oder am frühen Morgen. Nennen Sie uns bei der Buchung Ihre Flugnummer, die Zahl der Reisenden und Gepäckstücke. Preise, Fahrzeiten und Treffpunkt erklärt der Ratgeber [Taxi am Flughafen Delhi](/de-de/flughafen-delhi-taxi)."),
        ol(
          "Einreise mit dem ausgedruckten E-Visum und Gepäck abholen.",
          "Im Flughafen-WLAN dem Fahrer per WhatsApp schreiben; die Nummer steht in der Bestätigung.",
          "Treffpunkt ist der Abholbereich vor der Ankunftshalle.",
          "Bis zu Hotels im Zentrum von Delhi dauert es je nach Verkehr 30 bis 60 Minuten."
        ),
        p("Indien ist Deutschland im Winter **4 Stunden 30 Minuten voraus**, während der Sommerzeit 3 Stunden 30 Minuten. Vor dem Abflug hilft der Ratgeber [Indien-Visum für Deutsche](/de-de/indien-visum-fuer-deutsche). Direkt weiter nach Agra? Siehe [Taxi vom Flughafen Delhi nach Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "other",
      heading: "Was kostet ein Privatfahrer in Indien?",
      blocks: [
        p("Ein **Privatfahrer in Indien** kostet mit einer Limousine **₹3.250 pro Tag, rund 33 Euro**. Darin stecken 250 Kilometer zu ₹11 und die Fahrerpauschale von ₹500. Kraftstoff ist enthalten. Maut, Parken, Steuern der Bundesstaaten und GST stehen einzeln im Angebot."),
        table(["Fahrzeug","Personen","Pro Tag","7 Tage","14 Tage"], [["Limousine","1–3","₹3.250 (33 €)","₹22.750 (228 €)","₹45.500 (456 €)"],["Ertiga","3–5","₹4.000 (40 €)","₹28.000 (281 €)","₹56.000 (561 €)"],["Innova Crysta","4–6","₹4.500 (45 €)","₹31.500 (316 €)","₹63.000 (632 €)"],["Tempo Traveller, 12 Sitze","7–11","₹6.000 (60 €)","₹42.000 (421 €)","₹84.000 (842 €)"]], "Preis pro Fahrzeug, mindestens 250 km pro Tag. Umgerechnet mit rund ₹99,75 für 1 Euro; der Kurs ändert sich täglich."),
        p("Zu viert in einer Innova Crysta sind das für zwei Wochen etwa **158 Euro pro Person**. Der Preis gilt pro Auto. Je mehr Plätze Sie sinnvoll nutzen, desto günstiger wird die Fahrt für jeden."),
      ],
    },
    {
      kind: "other",
      heading: "Mietwagen mit Fahrer in Indien oder selbst fahren?",
      blocks: [
        p("Ein **Mietwagen mit Fahrer** ist in Indien der Normalfall. Selbst zu fahren ist rechtlich möglich, wenn die Papiere stimmen, aber für einen Urlaub selten eine gute Idee."),
        table(["Frage","Auto mit Fahrer","Selbst fahren"], [["Verkehr","Der Fahrer kennt Tempo und Regeln","Linksverkehr, Tiere und Handkarren auf der Straße"],["Papiere","Reisepass und Visum genügen","Zusätzlich passender Führerschein und Versicherung"],["Parken","Der Fahrer wartet beim Auto","Sie suchen selbst einen Platz"],["Panne","Wir kümmern uns um Hilfe","Sie verhandeln mit dem Vermieter"],["Erholung","Schlafen, lesen, aus dem Fenster sehen","Volle Konzentration, jeden Tag"]], "Vergleich für touristische Rundreisen in Nordindien."),
        p("Auch gegenüber dem Taxi vor dem Hotel gibt es einen Unterschied: Beim vorgebuchten **Auto mit Fahrer** steht der Preis fest, bevor Sie einsteigen. Sie müssen nicht an jedem Morgen neu verhandeln."),
      ],
    },
    {
      kind: "other",
      heading: "Indien-Rundreise: 1, 2 oder 3 Wochen?",
      blocks: [
        p("Die richtige **Indien-Rundreise** hängt zuerst von Ihren freien Tagen ab. Diese Übersicht hilft bei der Auswahl:"),
        table(["Reisedauer","Route","Für wen?"], [["1 Woche","Delhi, Agra, Jaipur","Erste Reise, wenig Urlaub"],["2 Wochen","Goldenes Dreieck, Pushkar und Rishikesh","Kultur und einige ruhige Tage"],["2 Wochen","Rajasthan mit Jodhpur, Jaisalmer und Udaipur","Paläste, Wüste, lange Fahrten"],["3 Wochen","Rajasthan, Rishikesh und ein Flug nach Varanasi","Viel sehen, ohne zu hetzen"]], "Volle Tage im Land, ohne Flugtage aus Deutschland."),
        p("Eine **Indien-Rundreise in 2 Wochen** sollte höchstens sechs Orte haben. Bei **3 Wochen** dürfen es acht oder neun sein, wenn Sie einen Inlandsflug einbauen. Alle Etappen mit Kilometern finden Sie im Ratgeber [Nordindien-Rundreise](/de-de/nordindien-rundreise)."),
      ],
    },
    {
      kind: "other",
      heading: "Goldenes Dreieck Indien: Delhi, Agra und Jaipur",
      blocks: [
        p("Das **Goldene Dreieck in Indien** verbindet drei Städte, die alle auf der Straße gut erreichbar sind. Zusammen sind es etwa 750 Kilometer. Fünf Tage reichen, sieben sind schöner."),
        ol("**Tag 1:** Delhi, Humayun-Mausoleum und India Gate.", "**Tag 2:** Alt-Delhi am Morgen, am Nachmittag Fahrt nach Agra.", "**Tag 3:** Taj Mahal zum Sonnenaufgang, danach über Fatehpur Sikri nach Jaipur.", "**Tag 4:** Amber Fort, Stadtpalast und Hawa Mahal.", "**Tag 5:** Rückfahrt nach Delhi, rund 280 Kilometer."),
        p("Legen Sie den dritten Tag nicht auf einen **Freitag**, denn dann bleibt der Taj Mahal geschlossen. Für fünf Tage kostet die Limousine ₹16.250, also etwa 163 Euro, zuzüglich Maut und Steuern."),
      ],
    },
    {
      kind: "other",
      heading: "Taxi Delhi–Agra und Taj Mahal Eintritt",
      blocks: [
        p("Die schnellste erste Tour ist ein Tagesausflug. Das **Taxi von Delhi nach Agra** kostet als Limousine **₹5.311 hin und zurück am selben Tag**, eine einfache Fahrt ₹3.774. Für die rund 230 Kilometer brauchen Sie etwa vier Stunden pro Richtung."),
        p("Der **Taj Mahal Eintritt** beträgt für Gäste aus Deutschland ₹1.100, das Hauptmausoleum kostet ₹200 extra. Zusammen sind das ungefähr 13 Euro. Kaufen Sie Karten über die offizielle Website und nehmen Sie den Reisepass mit. Den Zeitplan für einen Tag zeigt der Ratgeber [Taxi Delhi–Agra](/de-de/taxi-delhi-agra)."),
      ],
    },
    {
      kind: "other",
      heading: "Indien-Gruppenreise, Kleingruppe oder Privatreise?",
      blocks: [
        p("Viele suchen zuerst nach einer **Indien-Gruppenreise**. Ob sie passt, erkennen Sie schnell an drei Fragen: Wollen Sie eine deutschsprachige Reiseleitung? Möchten Sie andere Reisende kennenlernen? Stört es Sie nicht, wenn das Programm feststeht? Bei dreimal Ja ist ein Veranstalter die richtige Adresse."),
        p("Eine **Indien-Rundreise in der Kleingruppe** liegt dazwischen: weniger Menschen, ähnliche Regeln. Bei einer Privatreise bestimmen Sie Abfahrt, Pausen und Tempo selbst."),
        ol("**Paar:** Limousine, viel Freiheit, einfache Abstimmung.", "**Familie mit zwei Kindern:** Ertiga oder Innova Crysta.", "**Sechs Freunde:** Innova Crysta mit wenig Gepäck, sonst ein Kleinbus.", "**Verein oder Chor mit 12 bis 26 Personen:** Tempo Traveller in passender Größe.", "**Alleinreisende:** Zug und Gruppenreise sind oft günstiger als ein eigenes Auto."),
        p("Wir bieten keine Gruppenreisen mit festen Terminen an. Steht Ihre Gruppe schon, stellen wir das Fahrzeug und den Fahrer."),
      ],
    },
    {
      kind: "other",
      heading: "Indien-Visum für Deutsche: Kosten und e-Arrival Card",
      blocks: [
        p("Deutsche brauchen für Indien ein **Visum**. Für den Urlaub reicht meist das E-Visum, das Sie online beantragen."),
        table(["Visum","Gebühr","Passt für"], [["30 Tage, Ankunft Juli bis März","25 US-Dollar","Eine Rundreise"],["30 Tage, Ankunft April bis Juni","10 US-Dollar","Reise in die Berge"],["1 Jahr","40 US-Dollar","Zwei Reisen oder viel Puffer"],["5 Jahre","200 US-Dollar","Häufige Besuche"]], "Gebührenliste auf indianvisaonline.gov.in, geprüft am 29. Dezember 2026. Hinzu kommt eine Zahlungsgebühr."),
        p("Stellen Sie den Antrag nur auf dem offiziellen Portal und spätestens vier Tage vor der Ankunft, besser zwei bis drei Wochen vorher. Kurz vor dem Flug füllen Sie zusätzlich die kostenlose **e-Arrival Card** aus. Passfoto, Formular und typische Fehler erklärt der Ratgeber [Indien-Visum für Deutsche](/de-de/indien-visum-fuer-deutsche)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Rajasthan-Rundreise mit Fahrer in 15 Tagen",
      blocks: [
        table(
          ["Tage", "Route", "Fahrt ca."],
          [
            ["1–2", "Delhi", "nur Stadt"],
            ["3", "Delhi → Agra", "230 km, ~4 Std."],
            ["4", "Agra → Fatehpur Sikri → Jaipur", "240 km, ~5–6 Std."],
            ["5–6", "Jaipur", "nur Stadt"],
            ["7", "Jaipur → Pushkar", "145 km, ~3 Std."],
            ["8–9", "Pushkar → Jodhpur", "190 km, ~4 Std."],
            ["10–11", "Jodhpur → Jaisalmer", "~285 km, ~5–6 Std."],
            ["12", "Jaisalmer → Jodhpur", "~285 km, ~5–6 Std."],
            ["13–14", "Jodhpur → Udaipur über Ranakpur", "~250 km, ~6 Std. mit Tempelbesuch"],
            ["15", "Udaipur → Flug nach Delhi", "—"],
          ],
          "Richtwerte; wir passen die Route an Ihre Hotels und Ihr Tempo an."
        ),
        p("Ihr Fahrer begleitet Sie die ganze Rundreise. Die **tägliche Fahrerpauschale** deckt seine Verpflegung und Unterkunft; viele Hotels in Rajasthan haben Fahrerzimmer, Sie müssen nichts für ihn buchen. Endet die Reise in Udaipur, weisen wir die Rückfahrt des Wagens nach Delhi offen im Angebot aus."),
        p("Einzelne Strecken finden Sie auf unseren Seiten [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Udaipur](/delhi-to-udaipur-cab-service), [Delhi–Jodhpur](/delhi-to-jodhpur-cab-service), [Delhi–Jaisalmer](/delhi-to-jaisalmer-cab-service) und [Delhi–Pushkar](/delhi-to-pushkar-cab-service). Routen für 10, 14 und 16 Tage mit Kosten stehen im Ratgeber [Rajasthan-Rundreise mit Fahrer](/de-de/rajasthan-rundreise-mit-fahrer)."),
        outstationRates(DE_RATES),
      ],
    },
    {
      kind: "city",
      heading: "Nordindien: Sehenswürdigkeiten für Ihre Rundreise",
      blocks: [
        h3("Delhi"),
        p("Alt-Delhi mit Jama Masjid und Chandni Chowk, das Rote Fort, Humayun-Mausoleum, Qutub Minar, India Gate und der Akshardham-Tempel. Für einen ganzen Tag eignet sich ein Stundenpaket; siehe [Taxi in Delhi](/cab-service-in-delhi)."),
        h3("Agra und der Taj Mahal"),
        p("Rund 230 km über den Yamuna Expressway. **Der Taj Mahal ist freitags geschlossen.** Ausländer zahlen ₹1.100 Eintritt plus ₹200 für das Hauptmausoleum. Preise, Zeitplan und Eintritt im Ratgeber [Taxi von Delhi nach Agra](/de-de/taxi-delhi-agra), Tipps zur Tageszeit unter [beste Zeit für den Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi)."),
        h3("Varanasi"),
        p("Die heilige Stadt am Ganges liegt rund 820 km von Delhi entfernt. Die meisten Reisenden fliegen und nutzen vor Ort ein Auto für Ghats und Sarnath; siehe [Taxi in Varanasi](/popular-routes/cab-service-in-varanasi)."),
        h3("Rishikesh und Haridwar"),
        p("Yoga, Ashrams und die abendliche Ganga Aarti, rund 240 km nördlich von Delhi; siehe [Rishikesh-Reise ab Delhi](/de-de/rishikesh-reise-ab-delhi)."),
        h3("Himalaya"),
        p("[Shimla](/delhi-to-shimla-cab), [Manali](/delhi-to-manali-cab) und [McLeod Ganj](/delhi-to-mcleodganj-cab) bei Dharamsala sind lange, aber lohnende Fahrten in die Berge."),
      ],
    },
    {
      kind: "other",
      heading: "Rajasthan-Reise: welche Städte lohnen sich?",
      blocks: [
        p("Eine **Rajasthan-Reise** steht und fällt mit der Auswahl der Orte. Jede Stadt hat ihren eigenen Charakter:"),
        ol("**Jaipur:** rosa Altstadt, Amber Fort und gute Werkstätten für Blockdruck. Zwei Nächte sind sinnvoll.", "**Pushkar:** ein kleiner Ort am heiligen See, ideal für einen langsamen Tag zwischen zwei Fahrten.", "**Jodhpur:** blaue Häuser unter der gewaltigen Festung Mehrangarh. Gehen Sie früh hinauf.", "**Jaisalmer:** Sandstein, Dünen und Kamele. Die Stadt liegt weit im Westen und kostet zwei zusätzliche Fahrtage.", "**Udaipur:** Seen, Paläste und Dachterrassen. Viele Gäste beenden ihre Reise hier.", "**Ranakpur:** ein Jain-Tempel aus hellem Marmor auf dem Weg nach Udaipur."),
        p("Bei zehn Tagen lassen Sie Jaisalmer weg. Bei zwei Wochen passt alles hinein, wenn Sie nicht jeden Tag das Hotel wechseln. Ein **Privatfahrer** ist gerade in Rajasthan praktisch, weil viele Stufenbrunnen, Dörfer und kleine Forts nicht am Bahnhof liegen."),
      ],
    },
    {
      kind: "other",
      heading: "Yoga-Reise nach Rishikesh mit Transfer ab Delhi",
      blocks: [
        p("Für eine **Yoga-Reise** ist Rishikesh der bekannteste Ort Nordindiens. Von Delhi sind es rund 250 Kilometer, für die Sie fünf bis sechs Stunden einplanen. Fahren Sie möglichst nicht am Freitagabend, denn dann verlassen viele Einheimische die Hauptstadt."),
        p("Ein **Yoga-Retreat** oder einen Platz im Ashram reservieren Sie direkt beim Anbieter. Fragen Sie nach Sprache, Kursniveau und Ruhezeiten. Wir holen Sie am Flughafen oder am Hotel ab, bringen Sie zur Unterkunft und holen Sie nach dem Kurs wieder ab. Der Wagen muss in dieser Zeit nicht vor Ort warten; zwei getrennte Fahrten sind bei längeren Kursen meist günstiger."),
      ],
    },
    {
      kind: "other",
      heading: "Hotels und Essen auf der Rundreise",
      blocks: [
        p("Buchen Sie Hotels mit Parkplatz oder in der Nähe einer befahrbaren Straße. In Altstädten wie Jodhpur und Udaipur endet die Zufahrt oft einige Hundert Meter vor der Haveli; das Gepäck kommt dann mit der Rikscha oder einem Träger. Lesen Sie neuere Bewertungen und achten Sie auf Hinweise zu Lärm und Heizung."),
        p("Beim Essen fahren Sie mit einer einfachen Regel gut: warm, frisch und dort, wo viele Familien sitzen. Dal, Reis, Brot aus dem Tandoor und Gemüsegerichte bekommen Sie fast überall. Bestellen Sie „less spicy“, wenn Sie es mild mögen. In heiligen Städten wie Rishikesh und Pushkar gibt es in vielen Lokalen weder Fleisch noch Alkohol."),
        p("Für lange Fahrtage gehören Bananen, Nüsse und Wasser ins Auto. Eine kleine Reiseapotheke mit Elektrolytpulver, Pflaster und Ihren gewohnten Medikamenten erspart Ihnen die Suche nach einer Apotheke am Abend."),
      ],
    },
    {
      kind: "other",
      heading: "Delhi mit Fahrer: Stadtrundfahrt am ersten Tag",
      blocks: [
        p("**Delhi mit eigenem Fahrer** lohnt sich besonders am ersten Tag, wenn der Jetlag noch in den Beinen steckt. Beginnen Sie am Vormittag mit dem Humayun-Mausoleum, essen Sie in Ruhe zu Mittag und fahren Sie danach zum Qutub Minar. Am Abend hält der Wagen in der Nähe von India Gate."),
        p("Alt-Delhi heben Sie sich für den zweiten Morgen auf. Dort geht es zu Fuß oder mit der Fahrradrikscha weiter, denn die Gassen um Chandni Chowk sind für Autos zu eng. Das Stundenpaket mit 8 Stunden und 80 Kilometern kostet als Limousine **₹2.000, rund 20 Euro**. Viele Museen und einige Denkmäler schließen montags; prüfen Sie die Zeiten vorher. So bleibt genug Kraft für die Weiterfahrt nach Agra am nächsten Tag, und niemand muss schon in der ersten Nacht einen Wecker stellen."),
      ],
    },
    {
      kind: "other",
      heading: "Autofahren in Indien: wie die Straßen wirklich sind",
      blocks: [
        p("Der **Yamuna Expressway** nach Agra ist breit und schnell. Die **NH-48** nach Jaipur ist stark von Lkw befahren und oft Baustelle. Die Landstraßen in Rajasthan sind schmaler und führen durch Dörfer. Rechnen Sie außerhalb der Expressways mit 50 bis 60 km/h im Schnitt, Pausen eingeschlossen."),
        p("Am langsamsten ist meist die Ein- und Ausfahrt großer Städte. Wer Delhi vor 7 Uhr verlässt, spart oft eine Stunde. Nachtfahrten auf Fernstraßen vermeiden wir möglichst: viele Lkw, schlechte Beleuchtung und im Dezember und Januar dichter Nebel. Wir planen so, dass Sie Ihr Hotel bei Tageslicht erreichen."),
      ],
    },
    {
      kind: "other",
      heading: "Beste Reisezeit für Indien: Wetter, Monsun und Feste",
      blocks: [
        ol(
          "**Oktober–März:** beste Reisezeit für Ebene und Rajasthan; Dezember und Januar kühl mit Morgennebel, nachts 5–8 °C.",
          "**April–Juni:** sehr heiß, oft über 40 °C; Zeit für die Berge.",
          "**Juli–September:** Monsun, grüne Landschaft, in den Bergen Erdrutschgefahr.",
          "**Diwali (Oktober/November):** Lichterfest, Hotels voll, viel Verkehr.",
          "**Pushkar-Kamelmarkt (meist November):** sehr fotogen, früh buchen.",
          "**Holi (Februar/März):** Farbenfest; Kleidung tragen, die schmutzig werden darf."
        ),
        p("Wetter und Klima für jeden Monat und jede Region finden Sie im Ratgeber [beste Reisezeit für Indien](/de-de/beste-reisezeit-indien)."),
      ],
    },
    {
      kind: "other",
      heading: "Welches Auto mit Fahrer passt zu Ihnen?",
      blocks: [
        ol(
          "**Limousine (Dzire oder Etios):** zwei Reisende mit zwei großen Koffern, am günstigsten.",
          "**Ertiga oder Carens:** bis 6 Personen oder 4 mit viel Gepäck.",
          "**Innova Crysta:** am komfortabelsten für lange Rundreisetage; siehe [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 bis 26 Sitze für Gruppen; siehe [Tempo Traveller mieten](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("Kindersitze gehören in indischen Taxis nicht zur Standardausstattung. Bringen Sie bei Bedarf eine Sitzerhöhung mit und geben Sie es bei der Buchung an."),
      ],
    },
    {
      kind: "other",
      heading: "Taxi in Delhi: Stundenpreise und Bezahlung",
      blocks: [
        p("Alle Preise in **indischen Rupien (₹)**; bei Kartenzahlung rechnet Ihre Bank in Euro um. **Enthalten:** Fahrzeug, Kraftstoff, Fahrer und die vereinbarten Kilometer. **Separat:** Fahrerpauschale bei Mehrtagesreisen, Maut, Parken, Einreisesteuern der Bundesstaaten, Nachtzuschlag und GST, sofern nicht anders angegeben. Ein Beispiel zur Maut: [Maut Delhi–Agra](/delhi-to-agra-toll-charges)."),
        localRates(DE_RATES),
        p("Eine kleine Anzahlung bestätigt die Buchung; der Rest wird wie in der Bestätigung angegeben bezahlt. Die Buchungsseite zeigt die verfügbaren Zahlungsarten. Wird Ihre Karte abgelehnt, melden Sie sich per [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Indien-Reise: praktische Hinweise",
      blocks: [
        ol(
          "**Visum:** Deutsche brauchen ein Visum. Kosten, Fristen und Antrag erklärt unser Ratgeber [Indien-Visum für Deutsche](/de-de/indien-visum-fuer-deutsche).",
          "**Trinkgeld:** keine Pflicht; nach einer mehrtägigen Rundreise ist ein Trinkgeld für den Fahrer üblich, wenn Sie zufrieden waren.",
          "**Wasser:** nur abgefülltes oder gefiltertes Wasser trinken.",
          "**Kleidung:** in Tempeln, Moscheen und Gurdwaras Schultern und Knie bedecken, Schuhe ausziehen.",
          "**Bargeld:** in kleineren Orten wenige Geldautomaten; etwas Rupien dabeihaben.",
          "**Führungen:** Der Fahrer ist kein Reiseleiter; lizenzierte Guides gibt es an den Eingängen der Monumente."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Privatfahrer in Indien buchen: vier Schritte",
      blocks: [
        ol(
          "Abholort, Ziel und Datum im Suchfeld oben eingeben oder die ganze Route per WhatsApp schicken.",
          "Fahrzeug wählen und Preisaufstellung prüfen.",
          "Mit der Anzahlung bestätigen.",
          "Vor der Reise erhalten Sie Name, Telefonnummer des Fahrers und das Kennzeichen."
        ),
        p("Mehr auf der [Seite für internationale Reisende](/international-cab-service). Aus Österreich oder der Schweiz? Siehe [Österreich](/de-at/private-car-with-driver-delhi-india) und [Schweiz](/de-ch/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Rishikesh, Yoga und Varanasi als Verlängerung",
      blocks: [
        p("Viele Reisende aus Deutschland hängen an die Rajasthan-Rundreise eine ruhigere Woche an. **Rishikesh** ist die bekannteste Adresse für Yoga: Ashrams und Schulen rund um Laxman Jhula und Tapovan bieten Kurse von einem Tag bis zu mehreren Wochen. Einige Bereiche sind autofrei; der Fahrer hält am nächsten Parkplatz, das letzte Stück gehen Sie zu Fuß. Kurse und Unterkünfte buchen Sie direkt, wir übernehmen nur den Transfer. Preise und Reisepläne: [Rishikesh ab Delhi](/de-de/rishikesh-reise-ab-delhi)."),
        p("**Varanasi** ist mit rund 820 km Straße zu weit für eine bequeme Autofahrt. Die übliche Lösung: Flug von Delhi nach Varanasi und vor Ort ein Wagen für die Ghats, den Sonnenaufgang auf dem Ganges und Sarnath, wo Buddha seine erste Lehrrede hielt. Wer die Strecke trotzdem fahren möchte, plant zwei Tage mit Übernachtung in Lucknow oder Agra. Wie Varanasi und Rishikesh in einen Reiseplan passen, zeigt der Ratgeber [Nordindien-Rundreise](/de-de/nordindien-rundreise)."),
      ],
    },
    {
      kind: "other",
      heading: "Indien-Rundreise: was deutsche Reisende überrascht",
      blocks: [
        ol(
          "**Hupen gehört dazu:** Es bedeutet „Achtung, ich bin hier“ und ist kein Zeichen von Ärger.",
          "**Abstand und Spuren** werden locker gehandhabt; die Fahrer sind daran gewöhnt.",
          "**Pünktlichkeit:** Termine sind im indischen Verkehr schwer planbar; rechnen Sie Puffer ein.",
          "**Shopping-Stopps:** Sie entscheiden selbst, wo angehalten wird. Möchten Sie keine Geschäfte besuchen, sagen Sie es einfach.",
          "**Fotografieren:** an Militäranlagen, in manchen Tempeln und von Personen ohne Erlaubnis nicht gestattet.",
          "**Luftqualität:** im November und Dezember in Delhi zeitweise schlecht; eine Maske ist sinnvoll."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Auto mit Fahrer und Zug kombinieren",
      blocks: [
        p("Manche Reisende kombinieren Auto und Bahn, etwa mit einem Schnellzug von Delhi nach Agra oder einem Nachtzug nach Varanasi. Das geht gut: Wir bringen Sie zum Bahnhof und holen Sie am Zielort ab, oder der Fahrer fährt mit dem Gepäck voraus. Zugtickets buchen Sie selbst über die offiziellen Kanäle der indischen Bahn."),
      ],
    },
    {
      kind: "other",
      heading: "Indien-Reise mit Kindern",
      blocks: [
        p("Familien aus Deutschland reisen oft in den Herbst- oder Osterferien. Planen Sie dann höchstens fünf bis sechs Stunden Fahrt pro Tag und eine Pause alle zwei Stunden. Kindersitze sind nicht Standard; bringen Sie eine Sitzerhöhung mit. Kinder unter 15 Jahren haben am Taj Mahal freien Eintritt. Hotels mit Pool machen lange Rundreisetage für Kinder deutlich angenehmer."),
      ],
    },
    {
      kind: "other",
      heading: "Ein Reisetag mit Fahrer: so läuft er ab",
      blocks: [
        p("Wer noch nie mit einem eigenen Fahrer unterwegs war, stellt sich den Alltag oft kompliziert vor. Er ist es nicht."),
        ol("**Am Vorabend** vereinbaren Sie die Abfahrtszeit.", "**Morgens** lädt der Fahrer die Koffer ein. Prüfen Sie kurz, ob nichts im Zimmer liegt.", "**Unterwegs** halten Sie etwa alle zwei Stunden: Tee, Toilette, ein Foto.", "**Mittags** essen Sie in einem Lokal Ihrer Wahl. Der Fahrer isst meistens getrennt und bezahlt selbst.", "**Am Ziel** setzt er Sie am Eingang ab und wartet auf dem Parkplatz. Schreiben Sie ihm zehn Minuten, bevor Sie fertig sind.", "**Abends** besprechen Sie den nächsten Tag. Danach hat er Feierabend."),
        p("In vielen Altstädten sind die Gassen zu schmal für Autos. Die letzten Meter gehen Sie zu Fuß oder nehmen eine Rikscha. Sagen Sie dem Fahrer, wenn Ihnen etwas zu schnell geht. Ein ruhiger Satz am ersten Tag ist besser als Ärger am fünften."),
      ],
    },
    {
      kind: "other",
      heading: "Ist eine Reise nach Indien sicher?",
      blocks: [
        p("Die üblichen Reiseorte in Nordindien empfangen jeden Tag viele Gäste. Trotzdem gelten einfache Regeln. Lesen Sie vor der Buchung die Hinweise des **Auswärtigen Amts**. Für einige Gebiete, etwa Kaschmir und das Grenzgebiet zu Pakistan, gibt es Warnungen."),
        ol("Steigen Sie nur in das Auto, dessen Kennzeichen in der Bestätigung steht.", "Teilen Sie Ihren Standort mit jemandem zu Hause.", "Tragen Sie Pass und Bargeld nah am Körper, Kopien getrennt davon.", "Fahren Sie lange Strecken am Tag.", "Lehnen Sie freundlich ab, wenn Fremde behaupten, Ihr Hotel oder ein Denkmal sei geschlossen.", "Trinken Sie Wasser aus verschlossenen Flaschen oder aus einem guten Filter."),
        p("Frauen, die allein reisen, buchen am besten eine Ankunft mit Abholung und ein gut bewertetes Hotel für die ersten Nächte. Die Notrufnummer in Indien ist **112**."),
      ],
    },
    {
      kind: "other",
      heading: "Beispielkosten: 14 Tage Indien-Rundreise zu zweit",
      blocks: [
        p("Eine Rechnung hilft mehr als jeder Prospekt. Das folgende Beispiel ist eine Planung und kein Angebot. Nur die Zeile für das Auto stammt aus unserer Preisliste."),
        table(["Posten","Für zwei Personen","Anmerkung"], [["Limousine mit Fahrer, 14 Tage","456 €","Maut, Parken und Steuern extra"],["13 Hotelnächte zu 60 €","780 €","Gute Mittelklasse, Doppelzimmer"],["Essen, 18 € pro Person und Tag","504 €","Einfache bis mittlere Restaurants"],["Eintritte","160 €","Taj Mahal, Forts und Paläste"],["Trinkgeld, Rikscha, Wasser","120 €","Nach Zufriedenheit"],["**Summe ohne Flüge und Visum**","**2.020 €**","rund 1.010 € pro Person"]], "Hotel, Essen und Nebenkosten sind Schätzwerte für die Planung."),
        p("In der Hochsaison um Weihnachten steigen vor allem die Hotelpreise. Wer im Februar oder im frühen November reist, bekommt oft mehr Zimmer für dasselbe Geld. Fordern Sie für den Transport immer ein schriftliches Angebot an, in dem auch das steht, was **nicht** enthalten ist."),
      ],
    },
    {
      kind: "other",
      heading: "Checkliste vor dem Abflug nach Delhi",
      blocks: [
        p("Eine Woche vor der Reise sollten diese Punkte erledigt sein:"),
        ol("Reisepass prüfen: mindestens sechs Monate gültig und mit freien Seiten.", "E-Visum ausdrucken und auf dem Handy speichern.", "e-Arrival Card ausfüllen, sobald das Zeitfenster offen ist.", "Auslandskrankenversicherung abschließen und die Notrufnummer notieren.", "Impfungen rechtzeitig mit einer Ärztin oder einem Arzt besprechen.", "Zwei Bankkarten einpacken und getrennt aufbewahren.", "Adressen der Hotels an den Fahrer schicken.", "Offline-Karten und eine Übersetzungs-App laden.", "Für Dezember und Januar eine warme Jacke einpacken, Zimmer in Delhi sind oft kühl."),
        p("Senden Sie uns zum Schluss Ihre Flugnummer. Dann weiß der Fahrer, wann Sie wirklich landen."),
      ],
    },
    {
      kind: "book",
      heading: "Auto mit Fahrer in Indien anfragen",
      blocks: [
        p("Schicken Sie uns Ihre Reisedaten und die Orte, die Sie sehen möchten. Sie erhalten ein schriftliches Angebot in Rupien und einen Vorschlag für den Tagesablauf, den Sie beliebig anpassen können."),
      ],
    },
  ],
  faqs: [
    { question: "Was kostet ein Mietwagen mit Fahrer in Indien pro Tag?", answer: "Eine Limousine kostet ₹3.250, etwa 33 Euro, für 250 Kilometer inklusive Fahrerpauschale. Maut, Parken und Steuern kommen dazu." },
    { question: "Wie lange sollte eine Indien-Rundreise dauern?", answer: "Für Delhi, Agra und Jaipur genügt eine Woche. Mit Rajasthan sind zwei Wochen gut, drei Wochen erlauben auch Varanasi oder Rishikesh." },
    { question: "Organisieren Sie Gruppenreisen nach Indien?", answer: "Nein, keine festen Gruppenreisen. Für bestehende Gruppen stellen wir Tempo Traveller mit 9 bis 26 Sitzen und Fahrer." },
    { question: "Brauchen Deutsche ein Visum für Indien?", answer: "Ja. Für Urlaub gibt es das E-Visum auf indianvisaonline.gov.in, zum Beispiel 30 Tage für 25 US-Dollar von Juli bis März." },
    { question: "Was kostet ein Privatfahrer in Indien?", answer: "Überlandfahrten: Limousine ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, dazu Fahrerpauschale, Maut und Steuern separat. Ein Tag in Delhi (8 Std., 80 km) ab ₹2.000 mit der Limousine." },
    { question: "Wo übernachtet der Fahrer?", answer: "Die tägliche Fahrerpauschale deckt Essen und Unterkunft; viele Hotels haben Fahrerzimmer." },
    { question: "Spricht der Fahrer Deutsch?", answer: "In der Regel nicht. Die Fahrer sprechen Hindi und unterschiedlich gutes Englisch; unser Team arbeitet auf Englisch und Hindi." },
    { question: "Ist der Taj Mahal freitags geöffnet?", answer: "Nein, freitags ist er für Besucher geschlossen." },
    { question: "Kann ich in Euro bezahlen?", answer: "Die Preise sind in Rupien; bei Kartenzahlung rechnet Ihre Bank um." },
    { question: "Kann ich die Rundreise in Udaipur beenden?", answer: "Ja. Die Rückfahrt des Wagens nach Delhi wird im Angebot offen ausgewiesen." },
    { question: "Wie groß ist die Zeitverschiebung?", answer: "Indien ist Deutschland im Winter 4 Stunden 30 Minuten voraus, im Sommer 3 Stunden 30 Minuten." },
    { question: "Brauche ich einen internationalen Führerschein?", answer: "Nein, Sie fahren nicht selbst. Sie brauchen nur Reisepass und Visum." },
    { question: "Wann ist die beste Reisezeit für Rajasthan?", answer: "Oktober bis März." },
    { question: "Kann ich Zug und Auto kombinieren?", answer: "Ja. Wir bringen Sie zum Bahnhof und holen Sie am Ziel ab; Zugtickets buchen Sie selbst." },
    { question: "Fährt der Fahrer zu Geschäften, in denen er Provision bekommt?", answer: "Sie bestimmen die Stopps. Wenn Sie keine Geschäfte besuchen möchten, sagen Sie es einfach." },
    { question: "Wie viele Tage braucht man für Rajasthan?", answer: "Für eine Runde mit Jaipur, Jodhpur, Jaisalmer und Udaipur sind zwei Wochen ideal; mit Taj Mahal und Delhi eher 15 bis 16 Tage." },
    { question: "Gibt es Kindersitze?", answer: "Sie sind in indischen Taxis nicht Standard. Bringen Sie eine Sitzerhöhung mit und geben Sie es bei der Buchung an." },
    { question: "Kann ich einen Fahrer mit gutem Englisch anfragen?", answer: "Ja, sagen Sie es bei der Buchung. Wir teilen Ihnen mit, welcher Fahrer für Ihre Daten verfügbar ist." },
    { question: "Wie weit ist Jaipur von Delhi entfernt?", answer: "Rund 280 km über die NH-48, je nach Verkehr fünf bis sechs Stunden." },
  ],
}
