import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { DE_HUB as HUB, Q, S, WA, img, type ChPage } from "./shared"

// Prices: Tempo Traveller rate card, 1 CHF = ₹108 (December 2026). Keywords: Google Keyword Planner, Switzerland, December 2026.
export const gruppeCh: ChPage = {
  slug: "gruppenreise-indien",
  navTitle: "Gruppenreise Indien",
  navNote: "Delhi, Agra und Jaipur mit 6 bis 26 Personen: Programm, Kleinbus und Kosten pro Kopf",
  metaTitle: "Gruppenreise Indien 2027: Kleinbus und Taxi, Preise",
  metaDescription: "Gruppenreise Indien 2027 für 6 bis 26 Personen: Preisliste für Taxi und Kleinbus ab 51 Franken pro Tag, Route Delhi, Agra, Jaipur und Kosten pro Kopf.",
  h1: "Gruppenreise Indien 2027",
  h1Tagline: "Kleinbus und Taxi ab Delhi",
  h1Stacked: true,
  primaryKeyword: "gruppenreise indien",
  ctaHeading: "Kleinbus für Ihre Gruppenreise in Indien anfragen",
  intro: "Eine **Gruppenreise in Indien** muss nicht aus dem Katalog kommen. Freunde, Vereine und Familien ab sechs Personen mieten einen Kleinbus mit Fahrer und fahren ihre eigene Route. Sechs Tage **Delhi, Agra und Jaipur** kosten mit zwölf Plätzen rund **333 Franken für den ganzen Bus**. Bei zehn Mitreisenden sind das gut 33 Franken pro Kopf.",
  quick: {
    q: "Was kostet eine private Gruppenreise durch Indien?",
    a: "Der **Kleinbus mit Fahrer** kostet je nach Grösse **51 bis 79 Franken pro Tag**, inklusive 250 Kilometer und Treibstoff. Für sechs Tage Delhi, Agra und Jaipur zahlt eine Zehnergruppe rund **33 Franken pro Person**. Hotels, Eintritte, Maut, Parkplätze, GST und Flug kommen dazu.",
  },
  hero: img("ch/reisegruppe-india-gate-delhi", "Eine Reisegruppe am India Gate", "Sieben Reisende stehen gemeinsam vor dem India Gate in Neu-Delhi"),
  sections: [
    S("Kleinbus Indien 2027: Fahrzeuge und Preise pro Tag",
      fleetTable("de", [6], "Ganzes Fahrzeug, 250 Kilometer pro Tag und ₹500 Fahrerpauschale eingerechnet. Ohne Maut, Parkplätze, Abgaben der Bundesstaaten und GST."),
      "Ein **Tempo Traveller** ist ein klimatisierter Kleinbus mit verstellbaren Einzelsitzen und einem Gang in der Mitte. In Indien ist er das Standardfahrzeug für Gruppen, ähnlich wie bei uns der Vereinsbus, nur höher und mit grösseren Fenstern.",
      "Nehmen Sie immer zwei oder drei Plätze mehr, als Sie Köpfe zählen. Zwölf Erwachsene mit zwölf Koffern in einem Zwölfplätzer: Das geht auf dem Papier, aber nicht auf der Strasse."
    ),
    S("Gruppenreise Delhi, Agra, Jaipur: Programm für 6 Tage",
      table(
        ["Tag", "Vormittag", "Nachmittag und Abend"],
        [
          ["1", "Flug ab Zürich", "Ankunft, Kleinbus zum Hotel"],
          ["2", "Altstadt von Delhi mit Rikschas", "India Gate, Willkommensessen"],
          ["3", "Fahrt nach Agra", "Rotes Fort, Sonnenuntergang am Fluss"],
          ["4", "Taj Mahal bei Türöffnung", "Fatehpur Sikri, Ankunft in Jaipur"],
          ["5", "Amber Fort", "Stadtpalast, Zeit im Basar"],
          ["6", "Rückfahrt nach Delhi", "Abschiedsessen, Nachtflug"],
        ],
        "Rund 800 Kilometer auf der Strasse. Nicht an einem Freitag in Agra einplanen, dann ist das Taj Mahal zu."
      ),
      "Das **Goldene Dreieck** eignet sich für Gruppen besonders gut, weil die Hotels gross genug sind und niemand länger als fünf Stunden am Stück sitzt. Es genügt eine Ferienwoche mit beiden Wochenenden.",
      "Legen Sie pro Tag nur zwei feste Treffpunkte fest, einen am Morgen und einen am Abend. Alles dazwischen dürfen kleinere Grüppchen selbst gestalten. Das nimmt Druck aus dem Programm und aus der Stimmung."
    ),
    S("Kosten pro Person: Rechnung für 10 Reisende",
      table(
        ["Posten für 6 Tage", "Ganze Gruppe", "Pro Kopf"],
        [
          ["Kleinbus mit 12 Plätzen und Fahrer", "333 CHF", "33 CHF"],
          ["Maut, Parkplätze, Steuern", "ca. 90 CHF", "9 CHF"],
          ["5 Hotelnächte im Doppelzimmer", "1’750 CHF", "175 CHF"],
          ["Mittag- und Abendessen", "900 CHF", "90 CHF"],
          ["Eintritte", "600 CHF", "60 CHF"],
          ["Lokale Guides an drei Tagen", "150 CHF", "15 CHF"],
          ["Zusammen ohne Flug und Visum", "3’823 CHF", "rund 382 CHF"],
        ],
        "Beispiel mit Mittelklassehotels zu 70 Franken pro Zimmer. Hotels, Essen und Guides sind Schätzungen, keine Offerte von uns."
      ),
      "Der Transport macht also nicht einmal einen Zehntel aus. Sparen am Bus bringt wenig; ein Platz mehr für Gepäck und Beine bringt viel.",
      "Fragen Sie bei den Hotels nach **Gruppenkonditionen**. Ab etwa acht Zimmern erhalten Sie oft ein Freizimmer für die Leitung oder ein Abendessen dazu. Verhandeln Sie direkt per E-Mail und nicht über ein Buchungsportal."
    ),
    S("Tempo Traveller oder zwei Autos für Ihre Gruppe?",
      table(
        ["Personen", "Empfehlung", "Warum"],
        [
          ["6", "Zwei Ertigas oder ein 9-Plätzer", "Bus für Geselligkeit, Autos für Tempo"],
          ["7 bis 9", "12-Plätzer", "Platz für Koffer"],
          ["10 bis 13", "16-Plätzer", "Jeder hat einen Fensterblick"],
          ["14 bis 17", "20-Plätzer", "Eine Gruppe, ein Treffpunkt"],
          ["18 bis 22", "26-Plätzer oder zwei kleinere", "Kleinere Busse kommen näher an Hotels"],
        ]
      ),
      "Ab etwa sieben Leuten ist der gemeinsame Bus meist günstiger und vor allem lustiger. Bei zwei Autos verliert man sich garantiert vor der ersten Mautstelle.",
      "Für Gäste mit langen Beinen sind die Sitze direkt hinter dem Fahrer und an der Schiebetür am angenehmsten. Tauschen Sie täglich, dann streitet niemand. Möchten Sie ein neueres Modell mit mehr Stehhöhe, fragen Sie nach der **Force Urbania**; Verfügbarkeit und Preis nennen wir auf Anfrage.",
      "Die einzelnen Modelle mit Sitzplänen zeigt die englische Seite zum [Tempo Traveller in Delhi](/tempo-traveller-on-rent-in-delhi)."
    ),
    { photo: img("de/reisegruppe-mit-force-urbania-am-dhaba", "Mittagshalt mit dem Kleinbus", "Reisegruppe steht vor einer Force Urbania bei einem Halt an einem Strassenrestaurant in Indien"), ...S("Kleingruppenreise Indien: warum 6 bis 12 ideal sind",
      "Mit sechs bis zwölf Personen finden Sie in fast jedem Restaurant ohne Voranmeldung einen Tisch. Der Bus passt durch die meisten Zufahrten, und beim Einsteigen muss niemand Listen abhaken.",
      "Darüber beginnt das Reisen in Etappen. Zwanzig Leute brauchen für eine Toilettenpause dreissig Minuten. Das ist kein Vorwurf, nur Arithmetik. Planen Sie bei grossen Gruppen deshalb eine Sehenswürdigkeit weniger pro Tag ein.",
      "Eine **Kleingruppenreise** hat noch einen Vorteil: Einladungen. Eine Teepflückerin, ein Schulleiter oder die Familie des Hotelbesitzers bitten acht Personen gern herein, einen vollen Reisecar eher nicht.",
      "Sind Sie zu fünft oder weniger, reicht ein Innova Crysta. Er kostet 42 Franken am Tag und ist wendiger. Dazu passt die [Indien Rundreise mit Fahrer](/de-ch/indien-rundreise-mit-fahrer)."
    ) },
    { photo: img("uae/friends-cycle-rickshaw-old-delhi-street", "Mit der Rikscha durch Alt-Delhi", "Freunde fahren in einer Fahrradrikscha durch eine belebte Strasse in der Altstadt von Delhi"), ...S("Delhi Tour für Gruppen: Altstadt, Tempel und Gärten",
      "In **Delhi** ist Grösse ein Nachteil. Der Kleinbus darf tagsüber nicht in jede Gasse, und in Chandni Chowk ist der Verkehr stark eingeschränkt. Steigen Sie am Rand aus und verteilen Sie sich auf Fahrradrikschas, zwei Personen pro Wagen.",
      "Machen Sie vorher ein Gruppenfoto und legen Sie einen Sammelpunkt fest, den jeder findet, zum Beispiel das Tor des Roten Forts. Einer fährt vorne, einer hinten. So geht im Gewühl niemand verloren.",
      "Danach tut Ruhe gut. Im **Lodi-Garten** spazieren Sie zwischen Grabmälern aus dem 15. Jahrhundert. Im Sikh-Tempel **Gurudwara Bangla Sahib** können Sie die Gemeinschaftsküche besuchen, in der jeden Tag Tausende gratis essen. Freiwillige Helfer beim Brotrollen sind willkommen.",
      "Bis zum 21. März 2027 gibt es wegen der India Biennale einen Sammelpass für elf Monumente in Delhi, für ₹100 am Tag oder ₹200 für drei Tage. Prüfen Sie beim Kauf, ob er auch für ausländische Gäste gilt."
    ) },
    { photo: img("my/tour-group-front-of-taj-mahal-agra", "Gruppenbild am Taj Mahal", "Reisegruppe posiert auf dem Weg vor dem Taj Mahal in Agra"), ...S("Taj Mahal mit der Gruppe: Tickets und Ablauf",
      "Vor dem **Taj Mahal** halten Busse auf einem Parkplatz ausserhalb. Die letzten Meter legen Sie mit Elektrowagen oder zu Fuss zurück, weil Abgase dem Marmor schaden.",
      ol(
        "Kaufen Sie die Eintritte am Vorabend online, mit Passnummer und Nationalität jeder Person.",
        "Treffen Sie sich dreissig Minuten vor Sonnenaufgang in der Hotelhalle.",
        "An der Sicherheitskontrolle stehen Frauen und Männer in getrennten Schlangen. Vereinbaren Sie einen Treffpunkt dahinter.",
        "Machen Sie das Gruppenbild sofort, solange die Wege leer sind.",
        "Geben Sie danach eine Stunde frei.",
        "Schuhüberzüge gehören zum Billett. Damit betreten Sie die Marmorplattform."
      ),
      "Der Eintritt kostet ₹1’100 plus ₹200 für das Mausoleum, pro Person etwa 12 Franken. Einen Rabatt für Gruppen gibt es nicht. Kinder unter 15 Jahren gehen gratis hinein, brauchen aber den Pass als Altersnachweis."
    ) },
    { photo: img("jp/friends-hawa-mahal-jaipur", "Vor dem Hawa Mahal in Jaipur", "Fünf junge Frauen in bunter Kleidung vor der rosa Fassade des Hawa Mahal in Jaipur"), ...S("Jaipur mit der Gruppe: Amber Fort und Basare",
      "In **Jaipur** lohnen sich zwei Nächte. Am Morgen fährt die Gruppe zum **Amber Fort**. Der Bus bleibt unten, der Weg hinauf dauert zu Fuss eine Viertelstunde. Wer nicht gut geht, nimmt einen Jeep.",
      "Am Nachmittag trennen Sie sich am besten. Die einen möchten Stoffe kaufen, andere wollen zur Sternwarte, wieder andere an den Pool. Der Fahrer setzt alle am **Hawa Mahal** ab und holt sie um sechs Uhr am selben Ort.",
      "Einkaufen ist mit der Gruppe ein Vergnügen und eine Gefahr. Wer führt, bekommt von Händlern oft eine Provision angeboten. Lehnen Sie das ab und sagen Sie es offen, das schafft Vertrauen.",
      "Für den Abend reservieren Sie ein Lokal mit Dachterrasse. Ab zehn Personen ist ein Menü zum Fixpreis einfacher als zehn Einzelrechnungen in Rupien."
    ) },
    S("Vereinsreise nach Indien: Planung in 8 Schritten",
      "Ob Männerriege, Chor, Landfrauen oder Fotoclub: Eine **Vereinsreise** steht und fällt mit einer guten Vorbereitung. Dieser Ablauf hat sich bewährt:",
      ol(
        "**12 Monate vorher:** Interesse abfragen, ohne Zusage. Meist fährt am Ende die Hälfte mit.",
        "**10 Monate:** Zwei Termine zur Wahl stellen und abstimmen.",
        "**9 Monate:** Budget pro Kopf nennen, mit einer Reserve von 15 Prozent.",
        "**8 Monate:** Anzahlung einziehen. Erst jetzt zählt die Teilnehmerliste.",
        "**7 Monate:** Flüge als Gruppe anfragen, das ist meist ab zehn Personen möglich.",
        "**5 Monate:** Hotels und Kleinbus reservieren.",
        "**2 Monate:** Infoabend mit Impfungen, Visum und Packliste.",
        "**1 Monat:** Notfallkontakte und Versicherungen sammeln."
      ),
      "Eröffnen Sie ein eigenes Konto oder eine Kasse, die zwei Personen einsehen. Geld ist der häufigste Grund für schlechte Laune, und volle Transparenz ist das einfachste Gegenmittel.",
      "Wer eine Reise für andere organisiert und dafür Geld verlangt, kann in der Schweiz unter das Pauschalreisegesetz fallen. Klären Sie das vorher ab, etwa bei einem Reisebüro oder der Rechtsberatung Ihres Verbands."
    ),
    { photo: img("ch/zwei-freundinnen-palast-indien", "Zu zweit im Palast", "Zwei junge Frauen mit Schirmmützen lächeln vor weissen, verzierten Palastbögen"), ...S("Frauenreise Indien: gemeinsam unterwegs",
      "Eine **Frauenreise** nach Indien ist für viele Freundinnen ein lang gehegter Plan. Zu mehreren fühlt sich manches leichter an, und an Orten wie Frauenkooperativen oder Kochkursen entstehen Gespräche, die eine gemischte Gruppe kaum führen würde.",
      "Das EDA rät Frauen in Indien allerdings zu erhöhter Vorsicht, ausdrücklich auch in Frauengruppen. Nehmen Sie das ernst, ohne sich die Freude nehmen zu lassen:",
      ol(
        "Nach Einbruch der Dunkelheit nicht zu Fuss, sondern mit dem eigenen Fahrer unterwegs sein.",
        "Hotels mit Reception rund um die Uhr wählen, Zimmer nicht im Erdgeschoss.",
        "Schultern und Knie bedecken. Ein grosses Tuch löst fast jedes Problem.",
        "Fotowünsche fremder Männer höflich, aber klar ablehnen.",
        "Im Zug das Abteil oder den Wagen für Frauen bevorzugen.",
        "Notruf 112 speichern und den Standort in der Gruppe teilen."
      ),
      "Wünschen Sie eine weibliche Reiseführerin in Delhi oder Jaipur? Es gibt lizenzierte Kolleginnen, sie sind aber gefragt. Fahrerinnen sind in Indien selten; wir können sie nicht zusichern."
    ) },
    S("Singlereise nach Indien: allein buchen, zusammen reisen",
      "Bei einer **Singlereise** schliessen sich Menschen zusammen, die sich vorher nicht kannten. Schweizer Veranstalter bieten dafür feste Termine an. Wir vermitteln keine Mitreisenden, fahren aber Gruppen, die sich selbst gefunden haben, zum Beispiel über einen Sportverein oder ein Forum.",
      "Damit das gutgeht, helfen klare Abmachungen vor dem Flug. Wer teilt sich ein Zimmer? Wie viel darf ein Abendessen kosten? Steht man um sechs oder um neun auf? Drei ehrliche Antworten ersparen zehn Diskussionen.",
      "Einzelzimmer kosten in Indien fast so viel wie Doppelzimmer. Rechnen Sie für sechs Tage mit rund 175 Franken Aufpreis pro Person, wenn Sie Hotels zu 70 Franken wählen.",
      "Reisen Sie lieber ganz allein? Dann ist die Limousine für 30 Franken am Tag oft günstiger als der Zuschlag einer Gruppenreise."
    ),
    { photo: img("de/reisegruppe-innenhof-moschee-fatehpur-sikri", "Führung in Fatehpur Sikri", "Reisegruppe im weiten Innenhof der Moschee von Fatehpur Sikri"), ...S("Geführte Reise Indien: Guides auf Deutsch",
      "Unser Preis enthält den Fahrer, aber keine Reiseleitung. Für eine **geführte Reise** haben Sie drei Möglichkeiten.",
      h3("Lokaler Guide pro Stadt"),
      "Das ist die beliebteste Lösung. In Delhi, Agra und Jaipur wartet jeweils eine lizenzierte Person am Eingang. Rechnen Sie mit etwa 25 bis 60 Franken für die ganze Gruppe und den halben Tag, auf Deutsch eher am oberen Ende.",
      h3("Durchgehende Begleitung"),
      "Eine Person fährt die ganze Strecke mit, regelt Hotels und übersetzt. Dafür braucht es einen Sitzplatz, ein Tageshonorar und ein Zimmer. Ab vierzehn Teilnehmern lohnt sich das.",
      h3("Eigene Leitung"),
      "Jemand aus der Gruppe bereitet die Orte vor und erzählt im Bus. Das klingt bescheiden, wird aber oft zum schönsten Teil. Verteilen Sie die Themen: Moguln, Hinduismus, Bollywood, indische Eisenbahn.",
      "Echte Guides tragen einen Ausweis des indischen Tourismusministeriums um den Hals. Wer Sie vor dem Tor anspricht und keinen hat, ist keiner."
    ) },
    S("Gruppenreise Rajasthan: 12 Tage mit Udaipur",
      "Haben alle zwei Wochen Ferien, dann hängen Sie nach Jaipur den Süden von **Rajasthan** an. Zwölf Tage mit dem 16-Plätzer kosten 750 Franken, bei zwölf Mitreisenden also rund 63 Franken pro Person.",
      ol(
        "Tag 1 bis 2: Delhi.",
        "Tag 3: Agra.",
        "Tag 4 bis 5: Jaipur.",
        "Tag 6 bis 7: Jodhpur mit Festung und Stadtspaziergang.",
        "Tag 8 bis 9: Udaipur über den Tempel von Ranakpur.",
        "Tag 10: Ajmer oder Pushkar.",
        "Tag 11: zurück nach Delhi, rund 400 Kilometer.",
        "Tag 12: freier Vormittag und Heimflug."
      ),
      "Die Strecke von Udaipur nach Pushkar misst etwa 280 Kilometer. Sie ist lang, aber gut ausgebaut. Planen Sie nach zwei Stunden eine Pause ein und nach vier das Mittagessen.",
      "In Jodhpur und Udaipur sind viele Havelis für Gruppen zu klein. Buchen Sie ein ganzes Haus oder zwei benachbarte, und schreiben Sie den Zimmerplan schon zu Hause."
    ),
    S("Yoga, Ayurveda oder Wandern: Gruppen mit Thema",
      table(
        ["Thema", "Ort ab Delhi", "Dauer"],
        [
          ["Yogawoche", "Rishikesh, etwa 240 km", "5 bis 8 Tage"],
          ["Tibetische Kultur", "Dharamsala, etwa 480 km", "6 bis 7 Tage"],
          ["Architektur", "Chandigarh und Delhi", "4 Tage"],
          ["Bergbahn", "Kalka nach Shimla", "4 bis 5 Tage"],
          ["Fotografie", "Bundi, Pushkar, Jodhpur", "9 bis 10 Tage"],
        ]
      ),
      "Leiten Sie eine **Yogagruppe**, reservieren Sie den Ashram oder das Zentrum zuerst. Diese Häuser haben wenige Zimmer und klare Regeln zu Essen, Lautstärke und Anreisezeit. Der Bus richtet sich danach.",
      "In den Bergen fährt der Kleinbus langsamer, und nicht jede Strasse ist für ihn offen. Oberhalb von Dharamsala, in McLeod Ganj, steigen grössere Gruppen in lokale Taxis um. Das ist kein Ärgernis, sondern eine schöne Kurvenfahrt durch den Zedernwald."
    ),
    S("Kleinbus mieten in Indien: was inbegriffen ist",
      table(
        ["Im Tagespreis", "Kommt dazu"],
        [
          ["Kleinbus mit Klimaanlage", "Autobahnmaut"],
          ["Fahrer samt Pauschale", "Parkplätze"],
          ["Treibstoff", "Abgaben der Bundesstaaten"],
          ["250 Kilometer pro Tag", "Zusätzliche Kilometer zum Tarif"],
          ["Abholung und Rückfahrt in Delhi", "GST und allfälliger Nachtzuschlag"],
        ]
      ),
      "Die Kilometer werden über die ganze Reise zusammengezählt. Fahren Sie an einem Tag 380 und am nächsten nur 40, dann gleicht sich das aus.",
      "Lassen Sie sich drei Dinge schriftlich geben: Anzahl der Sitze, Klimaanlage auf allen Reihen und Baujahr des Fahrzeugs. Verlangen Sie auch ein aktuelles Foto. Jede seriöse Firma schickt es innert Minuten.",
      "Eine Anzahlung von 15 Prozent sichert den Bus. Ändert sich die Personenzahl später, tauschen wir das Modell, solange noch eines frei ist."
    ),
    { photo: img("de/reisegruppe-mit-gepaeckwagen-bei-nacht-indien", "Ankunft der Gruppe am Abend", "Reisegruppe mit beladenen Gepäckwagen bei Nacht vor dem Flughafen in Indien"), ...S("Ankunft in Delhi: Abholung der ganzen Gruppe",
      "Die SWISS landet je nach Flugplan spät am Abend. Bis alle durch die Passkontrolle sind, vergeht mit zwölf Leuten gern eine Stunde. Warten Sie beim Gepäckband aufeinander und verlassen Sie die Halle gemeinsam.",
      "Der Fahrer steht mit einem Schild im Ankunftsbereich. Der Kleinbus selbst parkt etwas weiter entfernt, denn vor dem Ausgang darf er nur kurz halten. Nehmen Sie Gepäckwagen und bleiben Sie zusammen.",
      ol(
        "Eine Person kauft Wasser, eine holt Rupien am Automaten, eine zählt die Koffer.",
        "SIM-Karten für alle besorgen Sie besser am nächsten Tag. Für den Abend reicht das WLAN.",
        "Kommen Teilnehmer aus Genf mit einem anderen Flug? Bis zwei Stunden Unterschied wartet man, danach lohnt sich ein separates Auto."
      ),
      "Buchen Sie für die erste Nacht ein Hotel in Flughafennähe. Nichts strapaziert eine Gruppe mehr als eine Stadtfahrt um ein Uhr früh."
    ) },
    S("Visum für die Gruppe: Aufgaben richtig verteilen",
      "Jede Person beantragt ihr e-Visa selbst. Ein gemeinsames Formular gibt es nicht. Bestimmen Sie jemanden, der die Übersicht behält, ohne die Anträge für andere auszufüllen.",
      ol(
        "Tabelle anlegen: Name laut Pass, Ablaufdatum, Antrag gestellt, bewilligt.",
        "Gemeinsame Hoteladresse und Kontakttelefon verschicken.",
        "Zwei freiwillige Helfer für Mitglieder ohne Computer benennen.",
        "Stichtag drei Wochen vor dem Abflug setzen.",
        "Am Infoabend Fotos vor einer weissen Wand machen."
      ),
      "Fehlt eine Bewilligung am Reisetag, fliegt diese Person nicht mit. Klären Sie vorher, was dann mit Hotel und Buskosten passiert. Kosten in Franken, Fotoformat und typische Fehler stehen im Beitrag [Indien Visum für Schweizer](/de-ch/indien-visum-schweiz)."
    ),
    S("Essen für die Gruppe: vegetarisch, mild und sicher",
      "Nordindien ist ein Paradies für Vegetarier. Für eine Gruppe bestellt man sechs oder sieben Gerichte in die Mitte, dazu Brot und Reis. So probiert jeder alles und niemand sitzt vor der falschen Schüssel.",
      ol(
        "Schreiben Sie Allergien auf Englisch und Hindi auf eine Karte.",
        "Bestellen Sie ausdrücklich «not spicy» und Joghurt dazu.",
        "Verzichten Sie auf Salat, Eiswürfel und aufgeschnittene Früchte.",
        "Lassen Sie Wasserflaschen ungeöffnet an den Tisch bringen.",
        "Rechnen Sie pro Mahlzeit mit einer guten Stunde."
      ),
      "Erwischt es jemanden am Magen, bleibt diese Person einen Tag im Hotel und eine zweite bei ihr. Der Bus fährt mit den anderen los. Diese Regel sprechen Sie am besten schon vor der Reise ab, damit sich später niemand schuldig fühlt.",
      "Bier und Wein sind in vielen Restaurants erhältlich, aber nicht überall. In Pushkar wird kein Alkohol ausgeschenkt, und an staatlichen Feiertagen bleiben auch andernorts die Bars geschlossen."
    ),
    S("Beste Monate für eine Gruppenreise nach Indien",
      "Gruppen brauchen planbares Wetter. Am sichersten sind **Ende Oktober bis Anfang Dezember** und **Februar bis Mitte März**. Dann ist es trocken, und es gibt weder grosse Hitze noch viel Nebel.",
      "Mit schulpflichtigen Kindern bleiben meist Herbst- und Sportferien. Vereine ohne Schulkalender fahren am besten im November: Die Landschaft ist nach dem Regen noch grün, und die Hotelpreise steigen erst vor Weihnachten.",
      "2027 fällt **Holi** auf den 22. März. Das Farbenfest ist grossartig, in einer grossen Gruppe aber schwer zu überblicken. Feiern Sie im Innenhof Ihres Hotels statt auf der Strasse. **Diwali** ist am 29. Oktober 2027; dann sind Züge und Strassen voll.",
      "Temperaturen, Regen und Kantonsferien haben wir im Ratgeber [Indien Wetter und Reisezeit](/de-ch/indien-wetter-reisezeit) zusammengestellt."
    ),
    { photo: img("jp/visitors-gurudwara-kitchen", "In der Gemeinschaftsküche", "Zwei barfüssige Gäste mit bedecktem Kopf in der grossen Gemeinschaftsküche eines Sikh-Tempels"), ...S("Ausflüge für Gruppen: Kochen, Tanz und Begegnung",
      "Gruppen erinnern sich an das, was sie gemeinsam getan haben. Bauen Sie jeden zweiten Tag etwas ein, bei dem alle mitmachen:",
      ol(
        "**Brot backen im Sikh-Tempel:** kostenlos, herzlich, mit bedecktem Kopf.",
        "**Bollywood-Tanzstunde in Jaipur:** neunzig Minuten, danach tut der Bauch vom Lachen weh.",
        "**Drachen steigen lassen:** im Januar, wenn der Himmel über Jaipur voll davon ist.",
        "**Cricket im Park:** Irgendein Team sucht immer Verstärkung.",
        "**Blockdruck-Werkstatt:** Jeder bedruckt ein Tuch als Andenken."
      ),
      "Vermeiden Sie Besuche in Waisenhäusern und Schulen, bei denen Kinder vorgeführt werden. Möchten Sie helfen, spenden Sie an eine geprüfte Organisation, statt Kugelschreiber zu verteilen.",
      "Gute Kurse sind in der Hochsaison zwei bis vier Wochen vorher voll. Buchen Sie diese Programmpunkte vor den Restaurants."
    ) },
    S("Sicherheit: EDA Hinweise für Gruppenreisen",
      "Eine Gruppe fällt auf. Das hat Vorteile, zieht aber auch Taschendiebe und selbst ernannte Helfer an. Das EDA empfiehlt, sich über die Lage zu informieren, Menschenansammlungen zu meiden und nachts keine langen Strecken zu fahren.",
      ol(
        "Kopien aller Pässe verschlüsselt bei zwei Personen ablegen.",
        "Eine Karte mit Hoteladresse an alle verteilen.",
        "Reiseapotheke zentral im Bus lagern, Medikamente persönlich tragen.",
        "Versicherung mit Rücktransport prüfen, zum Beispiel Rega-Gönnerschaft plus Reiseversicherung.",
        "Helpline EDA einspeichern: +41 800 24-7-365.",
        "Die Reise in der Travel Admin App des EDA erfassen."
      ),
      "Eine Rega-Gönnerschaft ersetzt keine Versicherung. Sie ist eine Spende mit der Aussicht auf Hilfe, kein Rechtsanspruch.",
      "Lassen Sie Tagesetappen vor Sonnenuntergang enden. Wir planen Gruppenfahrten so, dass der Bus um spätestens sechs Uhr am Hotel steht, sofern Verkehr und Wetter mitspielen."
    ),
    S("Hotels für Gruppen in Delhi, Agra und Jaipur",
      "Bei Gruppen entscheidet die Zufahrt über das Hotel. Ein hübsches Haus in einer Gasse nützt wenig, wenn zwölf Koffer 400 Meter weit getragen werden müssen.",
      ol(
        "**Delhi:** Aerocity für die erste und letzte Nacht, Karol Bagh oder Connaught Place für den Stadtaufenthalt.",
        "**Agra:** Fatehabad Road, breit genug für Busse und nahe beim Osttor des Taj Mahal.",
        "**Jaipur:** Bani Park oder C-Scheme, ruhig und zehn bis fünfzehn Minuten von der Altstadt."
      ),
      "Schicken Sie dem Hotel eine Zimmerliste mit Bettenwunsch. «Twin» bedeutet zwei Einzelbetten, «double» ein grosses Bett. In Indien wird das gern verwechselt, und um Mitternacht mag niemand Möbel rücken.",
      "Vereinbaren Sie das Frühstück für sechs Uhr dreissig, wenn an diesem Tag gefahren wird. Viele Häuser stellen ohne Vorbestellung erst um acht Uhr Kaffee hin. Am Tag des Taj Mahal bitten Sie um Lunchpakete."
    ),
    S("Mit Senioren in der Gruppe reisen: Tempo und Komfort",
      "In vielen Schweizer Gruppen liegt das Alter zwischen dreissig und achtzig. Das funktioniert, wenn Sie das Programm nach der langsamsten Person richten und den Schnellen Zusatzrunden anbieten.",
      ol(
        "Zimmer im Erdgeschoss oder ein Haus mit Lift bestellen.",
        "Pro Tag höchstens eine Festung mit vielen Stufen besuchen.",
        "Klappstock und Sitzkissen einpacken, denn Bänke sind rar.",
        "Am Taj Mahal lassen sich Rollstühle am Eingang ausleihen; fragen Sie das Personal beim Tor.",
        "Alle neunzig Minuten anhalten, auch wenn niemand danach fragt."
      ),
      "Der Einstieg in einen Tempo Traveller ist recht hoch. Ein kleiner Tritt hilft, und unser Fahrer reicht gern die Hand. Wer Mühe mit Knien oder Hüfte hat, sagt es uns vor der Reise, dann stellen wir für diese Person allenfalls ein zusätzliches Auto bereit.",
      "Regelmässige Medikamente gehören ins Handgepäck, dazu eine Liste mit Wirkstoffen auf Englisch. Der Tagesablauf mit frühem Start und langer Mittagspause kommt übrigens auch den Jüngeren entgegen."
    ),
    S("Beispiel: Männerchor mit 14 Personen im November",
      "Diese Gruppe ist erfunden, die Zahlen stammen aus unserer Preisliste. Vierzehn Sänger aus dem Emmental möchten acht Tage reisen und an zwei Orten auftreten.",
      ol(
        "Fahrzeug: Tempo Traveller mit 20 Plätzen, sechs davon für Notenkoffer und Taschen.",
        "Preis: 8 Tage zu ₹7’500, also ₹60’000 oder rund 556 Franken.",
        "Anteil pro Sänger: knapp 40 Franken.",
        "Route: Delhi, Agra, zwei Nächte Jaipur, zwei Nächte Pushkar, Delhi.",
        "Auftritt: ein Lied im Innenhof des Hotels in Jaipur, vorher mit der Direktion abgesprochen."
      ),
      "Was würden wir dieser Gruppe raten? In Tempeln und Moscheen nur singen, wenn der Vorsteher zugestimmt hat. Vor Monumenten ist Musik meist untersagt. Und einen halben Tag Pause vor dem Konzert, denn Staub und Klimaanlage setzen den Stimmen zu."
    ),
    S("Gruppenreise nach Indien anfragen: Checkliste",
      "Schicken Sie uns diese Angaben [per WhatsApp](" + WA + ") oder über das Formular. Sie müssen noch nicht endgültig sein:",
      ol(
        "Wie viele Personen, davon Kinder und Senioren?",
        "Wunschtermin und ein Ersatztermin.",
        "Ankunftsflug und Heimflug.",
        "Route oder Städte.",
        "Anzahl grosse Koffer.",
        "Besonderes: Rollstuhl, Musikinstrumente, Yogamatten.",
        "Wer entscheidet und wer bezahlt?"
      ),
      "Sie erhalten eine Offerte für den ganzen Bus und können sie direkt an die Gruppe weiterleiten. Rechnungen stellen wir an eine Person oder den Verein aus, nicht an jedes Mitglied einzeln.",
      "Wie Buchung, Abholung und Bezahlung ablaufen, lesen Sie auf der Hauptseite [Indien mit Fahrer](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Ab wie vielen Personen lohnt sich ein Kleinbus in Indien?", "Ab etwa sieben Personen. Darunter sind ein Innova Crysta oder zwei Ertigas meist praktischer."),
    Q("Wie viel kostet ein Kleinbus mit Fahrer pro Tag?", "Zwischen 51 Franken für 9 Plätze und 79 Franken für 26 Plätze, inklusive 250 Kilometer. Maut, Parkplätze und Steuern kommen dazu."),
    Q("Was kostet eine Gruppenreise nach Indien 2027?", "Der Kleinbus mit 12 Plätzen kostet 2027 nach unserer Preisliste 56 Franken pro Tag. Geteilt durch zehn sind das knapp 6 Franken pro Person und Tag, ohne Hotel und Flug."),
    Q("Was kostet die Gruppenreise Delhi, Agra und Jaipur pro Person?", "Der Bus kostet bei zehn Personen rund 33 Franken pro Kopf für sechs Tage. Mit Hotels, Essen und Eintritten sind es ungefähr 380 Franken ohne Flug."),
    Q("Können wir uns einer bestehenden Gruppe anschliessen?", "Nein. Wir fahren nur private Gruppen und verkaufen keine einzelnen Plätze."),
    Q("Wie viele Tage brauchen wir für das Goldene Dreieck?", "Fünf bis sechs Tage. Mit Ranthambore oder Udaipur sollten es neun bis zwölf sein."),
    Q("Ist eine deutschsprachige Reiseleitung dabei?", "Im Buspreis nicht. Lokale Guides auf Deutsch lassen sich in Delhi, Agra und Jaipur dazubuchen."),
    Q("Haben alle Sitze Gurte und Klimaanlage?", "Klimaanlage ja. Gurte unterscheiden sich je nach Modell. Schreiben Sie uns, wenn Sie Gurte auf allen Plätzen brauchen."),
    Q("Wie viel Gepäck passt in den Tempo Traveller?", "Etwa ein mittlerer Koffer und ein Handgepäckstück pro Person, wenn zwei bis drei Plätze frei bleiben."),
    Q("Können Teilnehmer an verschiedenen Tagen ankommen?", "Ja. Für Nachzügler organisieren wir ein separates Auto ab dem Flughafen Delhi."),
    Q("Ist eine Frauenreise durch Nordindien empfehlenswert?", "Ja, mit Vorsicht und guter Planung. Das EDA rät Frauen auch in Gruppen zu erhöhter Aufmerksamkeit, besonders nach Einbruch der Dunkelheit."),
    Q("Wie früh müssen Gruppen buchen?", "Für November bis März vier bis sechs Monate vorher, vor allem wegen der Hotels."),
    Q("Gilt das Schweizer Pauschalreisegesetz?", "Für unsere reine Fahrleistung in Indien nicht. Buchen Sie ein Komplettpaket bei einem Schweizer Veranstalter, dann schon."),
    Q("Darf im Bus gegessen und getrunken werden?", "Wasser und Snacks sind kein Problem. Alkohol im fahrenden Bus lassen Sie besser, die Regeln der Bundesstaaten sind streng."),
    Q("Können Kinder und ältere Personen mitfahren?", "Ja. Sagen Sie uns das Alter, dann planen wir kürzere Etappen und mehr Pausen."),
    Q("Wie wird der Bus bezahlt?", "15 Prozent Anzahlung bei der Buchung, der Rest nach dem Zahlungsplan in der Offerte."),
  ],
}
