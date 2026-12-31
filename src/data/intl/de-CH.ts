import type { InternationalPage } from "@/src/data/internationalPages"
import { fleetTable } from "./fleet"
import { p, h3, ol, table, WA } from "./helpers"
import { DE_UI } from "./de-rates"

// CHF amounts: published rupee rates, 1 CHF = ₹108 (end of December 2026). Swiss spelling (ss, no ß).
// Visa fees: official e-Tourist fee table (row "Switzerland"), checked 30 December 2026.
// Keywords: Google Keyword Planner, Switzerland, December 2026.
export const deCH: InternationalPage = {
  locale: "de-CH",
  code: "ch",
  country: "Schweiz",
  short: "Schweiz",
  flag: "🇨🇭",
  lang: "de",
  inlineLinks: true,
  related: ["fr-CH", "it-CH", "de-DE", "de-AT"],
  h1: "Indien Reise mit Fahrer",
  h1Tagline: "Taxi ab Delhi für Schweizer",
  h1Stacked: true,
  metaTitle: "Indien Reise 2027: Taxi mit Fahrer ab Delhi in Franken",
  metaDescription: "Indien Reise 2027 im Taxi mit Fahrer: Preisliste für Auto und Kleinbus ab 30 Franken pro Tag. Routen nach Agra, Jaipur und Shimla, Visum und Wetter.",
  metaDescriptionShort: "Privatauto mit Fahrer für Reisende aus der Schweiz",
  primaryKeyword: "Indien Reise mit Fahrer",
  secondaryKeywords: ["Indien mit Fahrer", "Chauffeur Indien", "Indien Ferien", "Indien Reise Kosten"],
  intro:
    "Eine **Indien Reise mit Fahrer** kostet ab Delhi rund **30 Franken pro Tag für das ganze Auto**, inklusive 250 Kilometer, Treibstoff und Fahrer. Sie landen aus Zürich oder Genf in Delhi, der Wagen steht bereit und bringt Sie in Ihrem Tempo nach Agra, Jaipur, Rajasthan oder in die Berge. Den Preis erhalten Sie vor der Abreise schriftlich, zum Beispiel [per WhatsApp](" + WA + ").",
  ui: DE_UI,
  sections: [
    {
      kind: "intro",
      heading: "Indien mit Fahrer bereisen: so funktioniert es",
      blocks: [
        p("**Indien mit Fahrer** heisst: Ein Wagen gehört für die Dauer Ihrer Ferien nur Ihnen, und am Steuer sitzt jemand, der die Strassen kennt. Sie legen Orte, Hotels und Pausen fest. Abends hat der Fahrer frei, am nächsten Morgen steht er zur abgemachten Zeit wieder vor der Tür."),
        p("Für Reisende aus der Schweiz ist das ungewohnt günstig. Ein Tag mit Auto, Benzin und Fahrer kostet weniger als manche Taxifahrt vom Flughafen Zürich in die Stadt. Dafür fällt alles weg, was in Indien Nerven kostet: Fahrkarten organisieren, Koffer durch Bahnhöfe tragen, an jeder Ecke neu verhandeln."),
        p("**Go India Cab** ist ein Taxibetrieb in Delhi und kein Reisebüro. Von uns kommen Fahrzeug, Fahrer und Kostenaufstellung. Unterkünfte, Eintritte und Flüge buchen Sie selbst und direkt, ohne versteckte Vermittlung. Wir schreiben Englisch und Hindi; Deutsch spricht unser Team in der Regel nicht."),
      ],
    },
    {
      kind: "other",
      heading: "Indien Reise Kosten 2027: Auto mit Fahrer in Franken",
      blocks: [
        p("Die **Kosten einer Indien Reise** mit Fahrer bestehen aus zwei festen Teilen: dem Kilometerpreis und ₹500 Fahrerpauschale pro Tag. Gerechnet wird mit mindestens 250 Kilometern täglich."),
        fleetTable("de", [7, 14], "Preis pro Fahrzeug, nicht pro Person. Umgerechnet mit 1 CHF = ₹108, Stand Ende Dezember 2026; der Kurs schwankt."),
        p("Hinzu kommen Autobahngebühren, Parkplätze, Abgaben beim Übertritt in andere Bundesstaaten und die indische Mehrwertsteuer GST. In der Offerte steht jeder Posten auf einer eigenen Zeile. Was die Strecke nach Agra an Maut kostet, zeigt die Übersicht [Maut Delhi–Agra](/delhi-to-agra-toll-charges)."),
        p("Fahren Sie an einem Tag weiter als 250 Kilometer, zahlen Sie die Mehrkilometer zum gleichen Satz: ₹11 für die Limousine, ₹14 für den Ertiga, ₹16 für den Innova Crysta."),
      ],
    },
    {
      kind: "other",
      heading: "Zwei Wochen Indien: was ein Paar insgesamt bezahlt",
      blocks: [
        table(
          ["Posten", "Zwei Personen, 14 Tage"],
          [
            ["Flüge Zürich–Delhi retour", "ca. 1’500 CHF"],
            ["Limousine mit Fahrer", "421 CHF"],
            ["Maut, Parkplätze, Steuern", "ca. 90 CHF"],
            ["13 Nächte, gute Mittelklasse", "ca. 900 CHF"],
            ["Essen und Getränke", "ca. 420 CHF"],
            ["Eintritte und lokale Guides", "ca. 230 CHF"],
            ["Zwei e-Visa", "ca. 45 CHF"],
            ["Summe", "ca. 3’600 CHF"],
          ],
          "Eigene Schätzung, gerundet. Flugpreise und Hotels ändern sich stark mit der Saison."
        ),
        p("Der grösste Hebel ist der Flug, nicht das Auto. Wer ausserhalb der Weihnachtszeit reist und früh bucht, spart mehr als mit jedem kleineren Wagen. Umgekehrt lässt sich das Budget leicht verdoppeln, wenn Sie in Udaipur oder Jaipur in einem ehemaligen Palast übernachten."),
        p("Planen Sie zusätzlich eine Reserve von etwa zehn Prozent ein: für einen zweiten Koffer, ein spontanes Abendessen auf der Dachterrasse oder einen Inlandflug, falls Sie die Route kürzen möchten."),
      ],
    },
    {
      kind: "airport",
      heading: "Flug Zürich–Delhi: Ankunft und Abholung",
      blocks: [
        p("**Von Zürich nach Delhi** fliegt SWISS ohne Zwischenstopp, die Flugzeit liegt bei rund acht Stunden. Ab Genf und Basel steigen Sie um, meist in Zürich, Frankfurt, Istanbul oder am Golf. Zielflughafen ist der **Indira Gandhi International Airport**, Terminal 3."),
        ol(
          "Schicken Sie uns Flugnummer, Anzahl Personen und Anzahl Koffer.",
          "Verspätet sich die Maschine, passen wir die Abholung an.",
          "Nach Passkontrolle und Gepäckband verbinden Sie sich mit dem WLAN und melden sich beim Fahrer.",
          "Er wartet mit Namensschild im Ankunftsbereich und führt Sie zum Parkhaus."
        ),
        p("Der Direktflug kommt häufig spät am Abend an. Buchen Sie die erste Nacht deshalb in **Aerocity**, zehn bis fünfzehn Minuten vom Terminal, und starten Sie ausgeschlafen. Bis ins Zentrum sind es 45 bis 75 Minuten, je nach Tageszeit."),
        p("Die Uhr stellen Sie im Winter **viereinhalb Stunden** vor, in der Sommerzeit dreieinhalb. Welche Wege es sonst in die Stadt gibt, beschreibt unser Ratgeber zum [Taxi am Flughafen Delhi](/de-de/flughafen-delhi-taxi)."),
      ],
    },
    {
      kind: "other",
      heading: "Visum für Indien: e-Visa oder Botschaft in Bern?",
      blocks: [
        p("Schweizerinnen und Schweizer brauchen für Indien ein **Visum**, auch für eine einzige Woche. Für Ferien genügt das **e-Visa**, das Sie online beantragen. Offiziell ist nur das Portal [indianvisaonline.gov.in](https://indianvisaonline.gov.in/evisa/). Formular, Foto und Fristen erklärt der Beitrag [Indien Visum für Schweizer](/de-ch/indien-visum-schweiz)."),
        table(
          ["e-Visa für Touristen", "Amtliche Gebühr"],
          [
            ["30 Tage, Einreise April bis Juni", "10 US-Dollar"],
            ["30 Tage, Einreise Juli bis März", "25 US-Dollar"],
            ["1 Jahr", "40 US-Dollar"],
            ["5 Jahre", "200 US-Dollar"],
          ],
          "Gebührentabelle der indischen Regierung, Zeile «Switzerland», abgerufen am 30. Dezember 2026. Dazu kommen 3 % Bankspesen."
        ),
        ol(
          "Pass prüfen: Er sollte bei der Einreise noch sechs Monate gültig sein und zwei leere Seiten haben.",
          "Passfoto mit hellem Hintergrund und Scan der Passseite bereitlegen.",
          "Antrag mindestens vier Tage vor der Ankunft einreichen, besser zwei Wochen vorher.",
          "Bewilligung ausdrucken und ins Handgepäck legen.",
          "In den letzten 72 Stunden vor der Landung die kostenlose **e-Arrival Card** ausfüllen."
        ),
        p("Viele private Seiten sehen dem Amtsportal ähnlich und verlangen ein Mehrfaches. Vorschriften ändern sich; lesen Sie vor dem Bezahlen nochmals die Angaben auf dem Portal."),
      ],
    },
    {
      kind: "other",
      heading: "Delhi Sehenswürdigkeiten: Neu-Delhi und Altstadt",
      blocks: [
        p("**Delhi** ist laut, grün, chaotisch und erstaunlich vielfältig. Die wichtigsten **Sehenswürdigkeiten** verteilen sich auf zwei Welten: das enge Alt-Delhi der Moguln und das weitläufige Neu-Delhi mit Alleen, Gärten und Botschaften. Für beide zusammen brauchen Sie anderthalb Tage."),
        ol(
          "**Humayun-Mausoleum:** Vorbild des Taj Mahal und deutlich ruhiger, am schönsten im Abendlicht.",
          "**Jama Masjid:** die grosse Freitagsmoschee mit Blick über die Dächer der Altstadt.",
          "**Chandni Chowk:** Gewürze, Silber und Stoffe; hier steigen Sie auf eine Velorikscha um.",
          "**Qutub Minar:** eine 73 Meter hohe Siegessäule aus Sandstein mit Bauteilen aus acht Jahrhunderten.",
          "**Lotustempel:** montags geschlossen, ebenso wie das Rote Fort."
        ),
        p("Bis zum 21. März 2027 läuft die **India Biennale**. In dieser Zeit gilt an elf Denkmälern ein Pass ab ₹100 statt der üblichen Einzelkarten, berichtet die Lokalpresse. Fragen Sie an der ersten Kasse danach."),
        p("Der Wagen setzt Sie am Rand der Altstadt ab, denn in die Gassen passt kein Auto. Weitere Ideen: [Taxi in Delhi](/cab-service-in-delhi)."),
      ],
    },
    {
      kind: "city",
      heading: "Taj Mahal und Agra mit dem Auto ab Delhi",
      blocks: [
        p("Bis zum **Taj Mahal** sind es ab Delhi gut 230 Kilometer, mehrheitlich Autobahn. Rechnen Sie mit dreieinhalb bis viereinhalb Stunden. Ein Tagesausflug mit der Limousine kostet **₹6’048, rund 56 Franken**, und dauert zwölf bis vierzehn Stunden."),
        p("Schöner ist eine Nacht in Agra. Sie kommen nachmittags an, besichtigen das rote Fort und stehen am nächsten Morgen bei Türöffnung vor dem Mausoleum. Um diese Zeit liegt oft ein feiner Dunst über dem Fluss, und die Reisecars aus Delhi sind noch unterwegs."),
        ol(
          "**Freitags geschlossen:** Legen Sie Agra nie auf diesen Tag.",
          "**Eintritt:** ₹1’100 plus ₹200 für das Innere, zusammen etwa 12 Franken. Kinder unter 15 Jahren zahlen nichts.",
          "**Letzte Strecke:** Private Autos halten ausserhalb, Elektrobusse fahren bis zum Tor.",
          "**Gepäck:** Grosse Taschen, Stative und Esswaren bleiben im Wagen."
        ),
        p("Welche Stunde sich für Fotos eignet, lesen Sie unter [beste Zeit für den Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Delhi, Agra, Jaipur: Goldenes Dreieck in 6 Tagen",
      blocks: [
        table(
          ["Tag", "Programm", "Fahrt"],
          [
            ["1", "Ankunft, Nacht in Aerocity", "15 Minuten"],
            ["2", "Alt-Delhi, Humayun-Mausoleum, Qutub Minar", "Stadtverkehr"],
            ["3", "Nach Agra, Rotes Fort, Blick über den Yamuna", "230 km"],
            ["4", "Taj Mahal, Fatehpur Sikri, weiter nach Jaipur", "240 km"],
            ["5", "Amber Fort, Stadtpalast, Hawa Mahal", "Kurze Wege"],
            ["6", "Rückfahrt nach Delhi, Flug in der Nacht", "280 km"],
          ]
        ),
        p("Das **Goldene Dreieck** ist der klassische Einstieg und passt in eine Schulferienwoche mit zwei Wochenenden. Alle drei Städte liegen vier bis sechs Stunden auseinander, sodass jeder Tag Zeit für Besichtigungen lässt."),
        p("Haben Sie zwei Tage mehr, dann schieben Sie den Nationalpark **Ranthambore** zwischen Agra und Jaipur ein. Safaris am frühen Morgen sind schnell ausgebucht und müssen Wochen vorher reserviert werden. Tiger lassen sich allerdings nicht bestellen."),
        p("Sollte der vierte Reisetag ein Freitag sein, tauschen Sie die Reihenfolge und fahren zuerst nach Jaipur. Am Preis ändert das nichts."),
      ],
    },
    {
      kind: "other",
      heading: "Rajasthan Reise: Paläste, Forts und Wüste",
      blocks: [
        p("**Rajasthan** ist für viele der Grund, überhaupt nach Indien zu fliegen. Jede Stadt hat ihre Farbe: Jaipur Rosa, Jodhpur Blau, Jaisalmer Sandgelb, Udaipur Weiss. Zwischen ihnen liegen Dörfer, Senffelder und Strassen, auf denen Kamelkarren Vorfahrt haben."),
        ol(
          "**Jodhpur:** Die Festung Mehrangarh erhebt sich senkrecht über der Altstadt. Planen Sie drei Stunden und gute Schuhe ein.",
          "**Udaipur:** Seen, Bootsfahrten und Dachrestaurants. Der beste Ort für zwei Nächte ohne Programm.",
          "**Jaisalmer:** Eine bewohnte Festung am Rand der Thar-Wüste, weit im Westen. Lohnend ab elf Reisetagen.",
          "**Ranakpur:** Ein Jain-Tempel mit mehr als tausend Marmorsäulen, ideal als Halt zwischen Jodhpur und Udaipur.",
          "**Pushkar:** Kleine Pilgerstadt am See, eine ruhige Pause vor der Rückreise."
        ),
        p("Mit zehn Tagen schaffen Sie Jaipur, Jodhpur und Udaipur in Ruhe. Von Udaipur nach Delhi sind es rund 660 Kilometer; viele fliegen diese Strecke und verabschieden den Fahrer dort. Die leere Rückfahrt wird dann mitgerechnet."),
        p("Eine ausführliche Tagesplanung bietet der Ratgeber [Indien Rundreise mit Fahrer](/de-ch/indien-rundreise-mit-fahrer)."),
      ],
    },
    {
      kind: "other",
      heading: "Shimla und die Kalka-Bahn: Bergbahn im Himalaya",
      blocks: [
        p("Wer mit der Rhätischen Bahn aufgewachsen ist, wird hier schmunzeln. Die **Schmalspurbahn von Kalka nach Shimla** klettert auf 96 Kilometern durch über hundert Tunnel und zählt wie die Albula- und Berninastrecke zum UNESCO-Welterbe. Nur dass unterwegs Tee aus Pappbechern verkauft wird und Affen auf den Bahnsteigen sitzen."),
        ol(
          "Der Fahrer bringt Sie von Delhi nach Kalka, etwa 260 Kilometer.",
          "Sie steigen in den Zug und geniessen rund fünf Stunden Aussicht.",
          "Der Wagen fährt mit dem Gepäck auf der Strasse voraus.",
          "In **Shimla**, auf gut 2’200 Metern, treffen Sie sich wieder."
        ),
        p("Zugbillette sind rasch vergriffen, vor allem im Mai, im Juni und um Weihnachten. Sie reservieren diese selbst; wir richten die Abfahrt danach. Übernachten Sie vorher in Kalka oder Chandigarh, wenn Sie einen Morgenzug nehmen."),
        p("Im Zentrum von Shimla ist die Hauptpromenade autofrei. Lassen Sie sich vom Hotel sagen, wo Fahrzeuge halten dürfen. Zur Strecke: [Delhi–Shimla mit dem Taxi](/delhi-to-shimla-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "Chandigarh: die Stadt des Schweizers Le Corbusier",
      blocks: [
        p("Rund 250 Kilometer nördlich von Delhi liegt ein Stück Schweizer Architekturgeschichte. **Le Corbusier**, geboren in La Chaux-de-Fonds, plante ab 1951 die Hauptstadt des neuen Punjab: rechtwinklige Sektoren, breite Alleen und viel Sichtbeton. Mitgearbeitet hat sein Genfer Cousin Pierre Jeanneret, dessen Stühle heute an Auktionen Höchstpreise erzielen."),
        p("Sehenswert ist der **Capitol Complex** mit Parlament, Gericht und der «Offenen Hand», seit 2016 Welterbe. Man besucht ihn auf einer Führung; nehmen Sie den Pass mit. Ebenso spannend ist der **Rock Garden**, ein verwinkelter Skulpturenpark aus Scherben und Altmaterial."),
        p("Chandigarh liegt am Weg nach Shimla und passt deshalb gut als Zwischenhalt. Nach dem Trubel von Delhi wirkt die Stadt fast schweizerisch: Es gibt Velowege, Grünflächen und Autos, die an der Ampel tatsächlich stehen bleiben."),
      ],
    },
    {
      kind: "other",
      heading: "Dharamsala: Reise zum Sitz des Dalai Lama",
      blocks: [
        p("**Dharamsala** und der höher gelegene Ortsteil McLeod Ganj sind das Zentrum der Tibeter im Exil. Weil die Schweiz früh tibetische Flüchtlinge aufnahm, haben viele Besucher aus Zürich oder dem Tösstal eine persönliche Verbindung hierher."),
        p("Ab Delhi sind es etwa 475 Kilometer, also ein sehr langer Fahrtag oder besser zwei mit Halt in Chandigarh. Zurück geht es nach Wunsch über Amritsar mit dem Goldenen Tempel. Für diese Schleife sollten Sie acht bis neun Tage reservieren."),
        ol(
          "Den Haupttempel Tsuglagkhang besuchen und den Gebetsrundweg mitgehen.",
          "Im Tibet-Museum die Geschichte der Flucht nachlesen.",
          "Einen ganzen Tag für die Wanderung zum Aussichtspunkt **Triund** einplanen, sofern das Wetter stabil ist.",
          "Momos, die tibetischen Teigtaschen, in einem kleinen Lokal probieren."
        ),
        p("Öffentliche Unterweisungen des Dalai Lama werden auf seiner offiziellen Webseite angekündigt. Buchen Sie erst, wenn die Termine bestätigt sind, denn Programm und Unterkünfte ändern sich kurzfristig."),
      ],
    },
    {
      kind: "other",
      heading: "Rishikesh: Yoga und Ayurveda am Ganges",
      blocks: [
        p("**Rishikesh** liegt 240 Kilometer nördlich von Delhi, dort, wo der Ganges die Berge verlässt. Yogaschulen, Ashrams und Ayurveda-Praxen reihen sich an beiden Ufern. Die Fahrt dauert fünf bis sechs Stunden, am Freitagabend und an Feiertagen deutlich länger."),
        p("Für einen Kurs genügt der Transfer hin und zurück; ein Wagen, der eine Woche lang vor dem Ashram steht, wäre verschenktes Geld. Sagen Sie uns einfach beide Daten. Wer nur zwei Nächte bleibt, behält den Fahrer meistens."),
        p("Achten Sie bei Ayurveda auf ausgebildete Ärzte, eine schriftliche Kostenliste und saubere Räume. Nehmen Sie regelmässig Medikamente, dann besprechen Sie Kräuterpräparate vorher mit Ihrem Hausarzt. Einige Mittel vertragen sich nicht mit Blutverdünnern oder Herztabletten."),
        p("Alkohol und Fleisch sind im heiligen Bezirk nicht erhältlich. Infos zur Route: [Delhi–Rishikesh](/delhi-to-rishikesh-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "Varanasi und Ladakh: besser mit dem Flugzeug",
      blocks: [
        p("Zwei Ziele stehen auf vielen Wunschlisten, eignen sich aber nicht für die Anfahrt auf der Strasse. Hier raten wir ehrlich zum Inlandflug:"),
        h3("Varanasi"),
        p("Bis zur heiligen Stadt am Ganges sind es 820 Kilometer. In der Luft dauert das anderthalb Stunden, im Auto zwei Tage. Bleiben Sie zwei Nächte, damit Sie sowohl die Zeremonie am Abend als auch eine Bootsfahrt bei Sonnenaufgang erleben."),
        h3("Ladakh"),
        p("**Ladakh** liegt über 3’000 Meter hoch. Die Passstrassen sind nur etwa von Juni bis September befahrbar. Wer nach Leh fliegt, muss die ersten zwei Tage ruhen, auch wenn er am Matterhorn trainiert hat: Höhenkrankheit trifft Sportliche genauso. Vor Ort nehmen Sie ein lokal zugelassenes Fahrzeug."),
        p("Wir fahren Sie in beiden Fällen zum Flughafen Delhi und holen Sie bei der Rückkehr wieder ab. Ihr grosses Gepäck können Sie in der Zwischenzeit im Hotel lassen."),
      ],
    },
    {
      kind: "other",
      heading: "Indien Wetter: Reisezeit nach Schweizer Schulferien",
      blocks: [
        table(
          ["Schulferien", "Wetter in Nordindien", "Unser Rat"],
          [
            ["Sportferien, Februar", "Sonnig, 22–26 Grad, kühle Nächte", "Ideal für Rajasthan und Agra"],
            ["Frühlingsferien, April", "35 Grad und mehr", "Früh starten oder in die Berge"],
            ["Sommerferien, Juli und August", "Monsun, schwül", "Ladakh per Flug, sonst eher meiden"],
            ["Herbstferien, Oktober", "Trocken, 30–34 Grad, klar", "Sehr gut, vor allem ab Monatsmitte"],
            ["Weihnachtsferien", "Tags 20 Grad, morgens Nebel", "Schön, aber teuer und mit Verspätungen"],
          ],
          "Richtwerte für Delhi, Agra und Jaipur. Die Feriendaten unterscheiden sich je nach Kanton."
        ),
        p("Am angenehmsten ist das **Wetter in Indien** von Mitte Oktober bis Mitte März. In der Hauptstadt steigt die Luftbelastung allerdings zwischen Ende Oktober und Januar stark. Mit Asthma oder kleinen Kindern ist der Februar die klügere Wahl."),
        p("Wer nicht an Schulferien gebunden ist, fährt Ende Februar oder in der ersten Märzhälfte. Dann blühen die Gärten, und am 22. März 2027 feiert das Land **Holi**, das Fest der Farben. Monat für Monat finden Sie alles unter [Indien Wetter und Klima](/de-ch/indien-wetter-reisezeit)."),
      ],
    },
    {
      kind: "other",
      heading: "Holi Festival, Diwali und Kumbh Mela 2027",
      blocks: [
        p("Ein Fest kann der Höhepunkt der Reise sein oder den Zeitplan sprengen. Drei Termine sollten Sie für 2027 kennen:"),
        ol(
          "**Holi Festival, 22. März:** Farbpulver, Musik und nasse Kleider. Am Vormittag fahren kaum Autos, Geschäfte bleiben geschlossen. Ziehen Sie etwas an, das Sie danach wegwerfen können.",
          "**Diwali, 29. Oktober:** Millionen Öllampen und Feuerwerk. Die Stimmung in Jaipur ist grossartig, die Luft in Delhi danach schlecht.",
          "**Ardh Kumbh Mela, 14. Januar bis 20. April:** Pilgerfest in Haridwar. An den grossen Badetagen sind die Strassen Richtung Rishikesh gesperrt."
        ),
        p("Hotels verlangen an Festtagen höhere Preise, und Fahrer sind früh vergeben. Reservieren Sie mindestens zwei Monate vorher. Wer Trubel meidet, reist eine Woche später und findet entspannte Städte vor."),
        p("Holi feiert man am schönsten im kleinen Rahmen, etwa im Innenhof eines Gästehauses. Schützen Sie Augen und Kamera, reiben Sie Haut und Haare vorher mit Öl ein und lehnen Sie Getränke von Unbekannten ab."),
      ],
    },
    {
      kind: "other",
      heading: "Indien Ferien: Route für 1, 2 oder 3 Wochen",
      blocks: [
        table(
          ["Dauer", "Route", "Fahrtage"],
          [
            ["1 Woche", "Delhi, Agra, Jaipur", "3"],
            ["10 Tage", "Dazu Ranthambore oder Shimla", "5"],
            ["2 Wochen", "Delhi, Agra, Jaipur, Jodhpur, Udaipur", "6"],
            ["3 Wochen", "Rajasthan, Varanasi per Flug, Rishikesh", "9"],
          ]
        ),
        p("Die häufigste Panne in der Planung ist ein zu voller Kalender. Ein Schweizer Tagesausflug umfasst mühelos 300 Kilometer und drei Halte. In Indien füllt dieselbe Distanz den ganzen Tag. Mehr als sechs Stunden im Wagen sollten die Ausnahme sein."),
        p("Eine einfache Faustregel hilft: zwei Nächte pro Ort, nach jeder dritten Etappe ein freier Tag. Lassen Sie im Zweifel eine Stadt weg. Niemand kommt nach Hause und bereut, zu wenig im Auto gesessen zu haben."),
        p("Für Kombinationen mit Khajuraho und Orchha lohnt sich ein Blick auf die [Nordindien-Rundreise](/de-de/nordindien-rundreise). Reisen Sie mit Freunden oder Verein, hilft der Beitrag [Gruppenreise Indien](/de-ch/gruppenreise-indien)."),
      ],
    },
    {
      kind: "other",
      heading: "Indien Individualreise oder Gruppenreise?",
      blocks: [
        table(
          ["Kriterium", "Individuell mit Fahrer", "Organisierte Gruppe"],
          [
            ["Tempo", "Sie entscheiden", "Fixer Stundenplan"],
            ["Preis", "Günstig ab zwei Personen", "Planbar, oft höher"],
            ["Sprache", "Englisch", "Meist deutschsprachige Leitung"],
            ["Aufwand vorher", "Hotels selbst buchen", "Fast keiner"],
            ["Kontakt", "Viel mit Einheimischen", "Vor allem mit Mitreisenden"],
          ]
        ),
        p("Eine **Individualreise** passt, wenn Sie gern selbst planen und sich auf Englisch verständigen. Wünschen Sie Betreuung auf Deutsch und möchten sich um nichts kümmern, ist ein Schweizer Veranstalter die bessere Adresse. Das sagen wir offen, auch wenn wir daran nichts verdienen."),
        p("Dazwischen gibt es einen Mittelweg: Sie buchen den Wagen bei uns und nehmen in Agra oder Jaipur für einen halben Tag einen deutschsprachigen Guide dazu. Solche Guides sind gefragt; reservieren Sie in der Hochsaison mehrere Wochen vorher."),
      ],
    },
    {
      kind: "other",
      heading: "Mietwagen in Indien selbst fahren? Lieber nicht",
      blocks: [
        p("Einen **Mietwagen in Indien** kann man in grossen Städten zwar übernehmen, wir raten Gästen aus der Schweiz aber davon ab. Es herrscht Linksverkehr, die Fahrspuren gelten als Vorschlag, und nachts sind unbeleuchtete Traktoren unterwegs."),
        ol(
          "**Haftung:** Nach einem Unfall wird es für Ausländer schnell kompliziert, selbst ohne Schuld.",
          "**Papierkram:** Strassensteuern, Mautkonto und Dokumente der Bundesstaaten sind verschieden.",
          "**Kosten:** Zusammen mit Kaution und Versicherung sparen Sie kaum etwas.",
          "**Müdigkeit:** Statt die Landschaft zu sehen, starren Sie auf die nächste Kuh."
        ),
        p("Im Schnitt kommen Sie ausserhalb der Autobahnen mit 50 Kilometern pro Stunde voran. Gehupt wird ständig, und zwar freundlich gemeint, als Hinweis: Ich bin neben dir. Auf dem Rücksitz gewöhnt man sich nach einem Tag daran. Am Steuer vermutlich nie."),
      ],
    },
    {
      kind: "other",
      heading: "Chauffeur in Indien: was der Fahrer übernimmt",
      blocks: [
        p("Ein **Chauffeur in Indien** ist Fahrer, Wegweiser und oft ein wenig Übersetzer. Er kümmert sich um Tanken, Maut und Parkplatz, lädt das Gepäck ein und kennt saubere Raststätten. Was er nicht ist: Reiseleiter, Kindermädchen oder Verkäufer."),
        p("Für sein Zimmer und seine Mahlzeiten müssen Sie nicht sorgen, dafür ist die Tagespauschale da. **Trinkgeld** ist freiwillig. Waren Sie zufrieden, sind ₹300 bis ₹500 pro Tag für das ganze Auto üblich, übergeben am letzten Tag."),
        ol(
          "Legen Sie am Abend die Startzeit für den nächsten Morgen fest.",
          "Sagen Sie deutlich, wenn Sie langsamer fahren oder anhalten möchten.",
          "Lehnen Sie Einkaufshalte ab, die Sie nicht wünschen. Ein kurzes «No shopping, please» genügt.",
          "Melden Sie Probleme sofort bei unserem Büro, nicht erst nach der Heimkehr."
        ),
        p("Sie legen Wert auf gutes Englisch? Schreiben Sie es in die Anfrage. Wir sagen Ihnen dann, wer an Ihren Daten frei ist."),
      ],
    },
    {
      kind: "other",
      heading: "Geschäftsreise nach Delhi, Gurgaon oder Noida",
      blocks: [
        p("Seit dem 1. Oktober 2025 gilt das Freihandelsabkommen zwischen den EFTA-Staaten und Indien, das Schweizer Firmen den Marktzugang erleichtert. Die Büros in der Region Delhi verteilen sich auf Gurgaon, Noida und das Zentrum; dazwischen vergeht im Berufsverkehr rasch eine Stunde."),
        table(
          ["Wagen in Delhi", "8 Std. / 80 km", "10 Std. / 100 km"],
          [
            ["Limousine", "₹2’000 (19 CHF)", "₹2’400 (22 CHF)"],
            ["Ertiga", "₹2’500 (23 CHF)", "₹3’000 (28 CHF)"],
            ["Innova Crysta", "₹3’500 (32 CHF)", "₹4’000 (37 CHF)"],
            ["Innova Hycross", "₹3’800 (35 CHF)", "₹4’300 (40 CHF)"],
          ],
          "Maut, Parkplatz, Nachtzuschlag und GST kommen hinzu, falls in der Offerte nicht anders vermerkt."
        ),
        p("Der Fahrer wartet zwischen den Terminen, Laptop und Muster bleiben im abgeschlossenen Auto. Brauchen Sie eine Rechnung auf die Firma, geben Sie Name und Adresse schon bei der Bestellung an. Mehr zu den Bürovierteln: [Taxi in Gurgaon](/taxi-service-in-gurgaon) und [Taxi in Noida](/popular-routes/cab-service-in-noida)."),
      ],
    },
    {
      kind: "other",
      heading: "Indien Reise mit Kindern, Eltern oder zu zweit",
      blocks: [
        h3("Mit Kindern"),
        p("Kurze Etappen, ein Hotel mit Pool und Elefanten aus der Ferne: So bleibt die Stimmung gut. Kindersitze gehören in Indien nicht zur Ausstattung. Bringen Sie einen eigenen mit und fragen Sie nach einem Wagen mit passenden Gurten."),
        h3("Mit den Eltern"),
        p("Der höhere Einstieg im Innova Crysta schont Knie und Rücken. Beschränken Sie sich auf vier Stunden Fahrt pro Tag. Am Amber Fort und am Taj Mahal gibt es Fahrzeuge für die letzten Meter, bei vielen Palästen dagegen nur Treppen."),
        h3("Zu zweit"),
        p("Für Paare reicht die Limousine mit zwei mittelgrossen Koffern. Feiern Sie einen runden Geburtstag oder die Pensionierung, dann gönnen Sie sich zwei Nächte in einem Palasthotel und sparen dafür unterwegs."),
        p("Ab sieben Personen fahren Sie im [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) am bequemsten, weil alle beieinander sitzen und das Gepäck Platz hat."),
      ],
    },
    {
      kind: "other",
      heading: "Indien Sicherheit: Reisehinweise des EDA",
      blocks: [
        p("Massgebend sind die [Reisehinweise des EDA für Indien](https://www.eda.admin.ch/de/reisehinweise-fuer-indien). Lesen Sie diese vor der Buchung und nochmals vor dem Abflug. Registrieren Sie Ihre Reise zudem in der **Travel Admin App**, damit der Bund Sie im Notfall erreicht."),
        ol(
          "**Helpline EDA, rund um die Uhr:** +41 800 24-7-365.",
          "**Schweizer Botschaft in Neu-Delhi:** Nyaya Marg, Chanakyapuri, Telefon +91 11 4995 9500.",
          "**Indischer Notruf:** 112.",
          "**Medizinische Hilfe:** die Notfallnummer Ihrer Reiseversicherung oder der Rega-Gönnerschaft mitführen."
        ),
        p("Auf den üblichen Routen erleben Gäste eher Aufdringlichkeit als Gefahr. Verbreitet sind angebliche Beamte am Bahnhof, falsche Touristenbüros und Juwelen, die Sie «mit Gewinn» weiterverkaufen sollen. Gehen Sie weiter und rufen Sie im Zweifel uns an."),
        p("Alleinreisende Frauen fahren mit einem festen Fahrer entspannter als mit wechselnden Taxis. Teilen Sie den Standort mit jemandem zu Hause und planen Sie die Ankunft vor dem Eindunkeln."),
      ],
    },
    {
      kind: "other",
      heading: "Impfungen für Indien und Gesundheit unterwegs",
      blocks: [
        p("Welche **Impfungen für Indien** sinnvoll sind, klären Sie sechs bis acht Wochen vorher mit Ihrem Hausarzt oder einem Tropeninstitut. Schweizer Empfehlungen stehen auf healthytravel.ch. Häufig besprochen werden Hepatitis A, Typhus, Starrkrampf und je nach Reiseart Tollwut."),
        ol(
          "Trinken Sie nur Wasser aus verschlossenen Flaschen, auch zum Zähneputzen.",
          "Essen Sie Gekochtes und Heisses; Salat und Eiswürfel lieber in guten Hotels.",
          "Packen Sie Elektrolytbeutel, ein Mittel gegen Durchfall und Mückenschutz ein.",
          "Halten Sie Abstand zu Hunden und Affen. Nach einem Biss sofort waschen und noch am selben Tag ins Spital."
        ),
        p("Ihre Grundversicherung deckt Behandlungen im Ausland nur begrenzt. Fragen Sie die Krankenkasse nach einer Zusatzdeckung mit Rücktransport. Quittungen aus Indien sollten auf Englisch ausgestellt sein."),
      ],
    },
    {
      kind: "other",
      heading: "Indien Reisetipps: Geld, Stecker und Handy",
      blocks: [
        table(
          ["Thema", "Kurz erklärt"],
          [
            ["Bargeld", "Rupien am Bankomaten in Delhi beziehen, kleine Noten verlangen"],
            ["Karten", "Hotels und gute Restaurants ja, Märkte und Tempel nein"],
            ["Stecker", "Der dreipolige Schweizer Stecker passt nicht, Adapter Typ D oder Universaladapter"],
            ["Spannung", "230 Volt wie zu Hause"],
            ["Handy", "Indien liegt ausserhalb vieler Roamingpakete, eSIM vorher kaufen"],
            ["Zoll bei der Heimkehr", "Waren bis 150 Franken pro Person sind steuerfrei"],
          ]
        ),
        p("Verzichten Sie auf Souvenirs aus Elfenbein, Korallen oder Shahtoosh-Wolle; sie werden am Schweizer Zoll eingezogen. Auch Fleisch und Käse aus Indien dürfen nicht mitgebracht werden. Gewürze und Tee in Originalpackungen sind unproblematisch."),
        p("Tragen Sie in Tempeln und Moscheen Kleidung, die Schultern und Knie bedeckt, und ziehen Sie die Schuhe aus. Ein Paar alte Socken im Tagesrucksack ist Gold wert, wenn der Marmor glüht."),
      ],
    },
    {
      kind: "other",
      heading: "Indien Reise buchen: in vier Schritten zum Auto",
      blocks: [
        ol(
          "**Anfragen:** Reisedaten, Orte, Personenzahl und Koffer oben eingeben oder [per WhatsApp senden](" + WA + ").",
          "**Prüfen:** Sie erhalten Kilometer, Tagespauschale und Zusatzkosten schriftlich in Rupien.",
          "**Bestätigen:** 15 Prozent Anzahlung reservieren den Wagen.",
          "**Losfahren:** Vor der Ankunft bekommen Sie Name, Telefonnummer und Kontrollschild."
        ),
        p("Den Rest begleichen Sie gemäss Bestätigung in Rupien. Zahlen Sie mit einer Schweizer Karte, rechnet Ihre Bank in Franken um; achten Sie auf die Gebühr für Fremdwährungen."),
        p("Für Februar, Oktober und die Festtage empfehlen wir vier bis sechs Wochen Vorlauf. In den übrigen Monaten reichen meist einige Tage. Lesen Sie lieber auf Französisch oder Italienisch? Es gibt eigene Seiten für die [Romandie](/fr-ch/private-car-with-driver-delhi-india) und das [Tessin](/it-ch/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Auto mit Fahrer in Indien anfragen",
      blocks: [
        p("Nennen Sie uns Ankunftstag, Wunschorte und Anzahl Personen. Wir prüfen die Etappen und schicken Ihnen eine schriftliche Offerte mit allen Posten."),
      ],
    },
  ],
  faqs: [
    { question: "Was kostet eine Indien Reise mit Fahrer?", answer: "Ab rund 30 Franken pro Tag für eine Limousine, inklusive 250 Kilometer, Treibstoff und Fahrerpauschale. Maut, Parkplätze und Steuern kommen dazu." },
    { question: "Gilt der Preis pro Person oder pro Auto?", answer: "Pro Auto. Zu viert im Innova Crysta sind es gut 10 Franken pro Person und Tag, ohne Maut und Steuern." },
    { question: "Gibt es Direktflüge von Zürich nach Delhi?", answer: "Ja, SWISS fliegt die Strecke ohne Zwischenstopp in rund acht Stunden. Den aktuellen Flugplan zeigt die Airline." },
    { question: "Brauchen Schweizer ein Visum für Indien?", answer: "Ja. Das touristische e-Visa für 30 Tage kostet je nach Einreisemonat 10 oder 25 US-Dollar plus 3 Prozent Bankspesen." },
    { question: "Wie lange im Voraus soll ich das e-Visa beantragen?", answer: "Spätestens vier Tage vor der Ankunft, sicherer sind zwei Wochen. Nutzen Sie nur das Portal der indischen Regierung." },
    { question: "Wie viele Tage brauche ich für Delhi, Agra und Jaipur?", answer: "Fünf bis sechs Tage. Mit einer Woche bleibt Zeit für einen Ruhetag oder einen Abstecher." },
    { question: "Wann ist die beste Reisezeit für Indien?", answer: "Von Mitte Oktober bis Mitte März. Für Schweizer Familien eignen sich die Sport- und die Herbstferien am besten." },
    { question: "Kann ich in den Sommerferien nach Indien reisen?", answer: "Ja, aber in Nordindien ist dann Monsun. Trockener ist es in Ladakh, das Sie von Delhi aus mit dem Flugzeug erreichen." },
    { question: "Spricht der Fahrer Deutsch?", answer: "In der Regel nicht. Die Fahrer sprechen Hindi und einfaches bis gutes Englisch. Deutschsprachige Guides gibt es in den grossen Städten." },
    { question: "Muss ich dem Fahrer Hotel und Essen bezahlen?", answer: "Nein. Beides ist mit der Tagespauschale von 500 Rupien abgedeckt." },
    { question: "Wie viel Trinkgeld ist üblich?", answer: "Bei Zufriedenheit etwa 300 bis 500 Rupien pro Tag für das ganze Auto. Es bleibt freiwillig." },
    { question: "Passt der Schweizer Stecker in Indien?", answer: "Nein, der dreipolige Stecker passt nicht. Nehmen Sie einen Adapter für Typ D oder einen Universaladapter mit." },
    { question: "Kann ich in Franken bezahlen?", answer: "Abgerechnet wird in Rupien. Bei Kartenzahlung wandelt Ihre Bank den Betrag in Franken um." },
    { question: "Lässt sich die Kalka–Shimla-Bahn mit dem Auto verbinden?", answer: "Ja. Der Fahrer bringt Sie nach Kalka und wartet mit dem Gepäck in Shimla. Die Zugbillette buchen Sie selbst." },
    { question: "Ist Indien für Schweizer Touristen sicher?", answer: "Die klassischen Routen werden jedes Jahr von sehr vielen Gästen bereist. Beachten Sie die Reisehinweise des EDA und vermeiden Sie Nachtfahrten." },
    { question: "Bucht Go India Cab auch Hotels und Flüge?", answer: "Nein. Wir stellen Auto und Fahrer. Unterkünfte, Flüge und Eintritte buchen Sie direkt." },
  ],
}
