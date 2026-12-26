import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"
import { DE_RATES, DE_UI } from "./de-rates"

export const deLI: InternationalPage = {
  locale: "de-LI",
  code: "li",
  country: "Liechtenstein",
  short: "Liechtenstein",
  flag: "🇱🇮",
  lang: "de",
  ui: DE_UI,
  inlineLinks: true,
  related: ["de-DE", "de-AT", "de-CH", "fr-MC", "en-LU"],
  h1: "Vom Rheintal ins Land der Maharajas",
  h1Tagline: "mit eigenem Fahrer durch Nordindien",
  metaTitle: "Privatfahrer in Indien aus Liechtenstein | Preise 2027",
  metaDescription:
    "Indienreise ab Liechtenstein mit Auto und Fahrer: Abholung in Delhi, Goldenes Dreieck, Rajasthan und Himalaya. Kilometerpreise in Rupien, schriftliches Angebot.",
  metaDescriptionShort: "Auto mit Fahrer in Indien für Gäste aus Liechtenstein",
  primaryKeyword: "Privatfahrer Indien aus Liechtenstein",
  secondaryKeywords: ["Auto mit Fahrer Indien", "Rundreise Rajasthan privat", "Flughafentransfer Delhi", "Goldenes Dreieck mit Fahrer", "Indien Individualreise Liechtenstein"],
  intro:
    "Sie planen Indien von Vaduz, Schaan oder Balzers aus? In Delhi wartet ein Fahrer, der Sie von Etappe zu Etappe begleitet. Preise oben suchen oder [per WhatsApp anfragen](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "Warum sich ein Fahrer mehr lohnt als ein Mietwagen",
      blocks: [
        p("Wer in Liechtenstein Auto fährt, kennt geordneten Verkehr, klare Spuren und kurze Wege. Nordindien ist das Gegenteil: Linksverkehr, Hupen als Verständigung, Traktoren auf der Schnellstrasse, Kühe am Fahrbahnrand und Städte, in denen Karten wenig helfen. Ein **Auto mit Fahrer in Indien** nimmt diese Last vollständig ab."),
        p("Viele Gäste aus dem Fürstentum reisen zu zweit oder als kleine Familie und möchten weder einen grossen Reisebus noch tägliche Preisverhandlungen. **Go India Cab** ist ein Taxiunternehmen aus Delhi. Wir stellen Fahrzeug und Fahrer, Sie bestimmen die Route, und der Preis steht vor der Abreise schriftlich fest."),
        p("Ehrlich gesagt: Wir sind kein Reiseveranstalter im europäischen Sinn. Wir befördern Sie auf der Strasse. Hotels, Flüge und deutschsprachige Führungen buchen Sie selbst oder über Ihr Reisebüro."),
      ],
    },
    {
      kind: "why",
      heading: "Das dürfen Sie von uns erwarten",
      blocks: [
        ul(
          "**Ein Fahrzeug nur für Ihre Gruppe**, ohne fremde Mitfahrer.",
          "**Aufgeschlüsseltes Angebot** mit Kilometern, Fahrerpauschale, Maut, Parken und Steuern.",
          "**Abholung am Flughafen** anhand Ihrer Flugnummer.",
          "**Freie Pausen** für Fotos, Tee oder einen Umweg.",
          "**Kein Einkaufszwang**: Geschäfte dürfen Sie jederzeit ablehnen.",
          "**Erreichbarkeit** per Telefon und WhatsApp während der ganzen Reise."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Anreise über Zürich: was Sie bedenken sollten",
      blocks: [
        p("Liechtenstein hat keinen eigenen Flughafen. Die meisten Reisenden starten ab **Zürich**, erreichbar mit Bahn und Bus oder dem Auto, manche auch ab München. Ob es eine Direktverbindung nach Delhi gibt oder einen Umstieg braucht, hängt vom Flugplan ab; prüfen Sie ihn bei der Buchung."),
        p("Gelandet wird am **Indira-Gandhi-Flughafen** in Delhi, meist im Terminal 3 und häufig nachts. Nach Einreise und Gepäck schreiben Sie dem Fahrer und treffen ihn am Abholpunkt der Ankunftsebene. Die Fahrt ins Hotel dauert je nach Lage 30 bis 60 Minuten."),
        p("Indien ist der Schweizer Zeit im Winter **4 Stunden 30 Minuten** voraus, im Sommer 3 Stunden 30 Minuten. Legen Sie auf den ersten Tag nichts Anstrengendes."),
        h3("Visum und Dokumente"),
        p("Die Einreisebedingungen richten sich nach Ihrem Pass. Informieren Sie sich auf dem offiziellen indischen e-Visa-Portal und bei der zuständigen Vertretung, bevor Sie teure Tickets kaufen. Nachgeahmte Visa-Webseiten verlangen oft überhöhte Gebühren."),
      ],
    },
    {
      kind: "city",
      heading: "Das Goldene Dreieck in Ruhe erleben",
      blocks: [
        h3("Delhi"),
        p("Alt-Delhi mit der Jama Masjid, den Gassen von Chandni Chowk und dem Roten Fort lohnt den Vormittag. Am Nachmittag passen Humayuns Grabmal, das India Gate und der Qutub Minar. Mit einem Stundenpaket bleibt der Wagen den ganzen Tag bei Ihnen; siehe [Taxiservice in Delhi](/cab-service-in-delhi)."),
        h3("Agra"),
        p("Rund 230 Kilometer und etwa vier Stunden trennen Delhi vom Taj Mahal. Freitags ist das Mausoleum geschlossen. Wer in Agra übernachtet, kann früh am Morgen hinein, wenn das Licht weich und der Andrang geringer ist. Das Agra Fort gehört unbedingt dazu."),
        h3("Jaipur"),
        p("Über die verlassene Residenzstadt Fatehpur Sikri geht es etwa 240 Kilometer weiter nach Jaipur. Amber Fort, Stadtpalast, die Sternwarte Jantar Mantar und der Palast der Winde füllen zwei Tage."),
      ],
    },
    {
      kind: "outstation",
      heading: "Zehn Tage Rajasthan: ein Vorschlag",
      blocks: [
        table(
          ["Tag", "Etappe", "Fahrzeit ungefähr"],
          [
            ["1", "Ankunft Delhi", "Transfer"],
            ["2", "Delhi", "Stadt"],
            ["3", "Delhi → Agra", "4 Std."],
            ["4", "Agra → Jaipur", "5–6 Std."],
            ["5", "Jaipur", "Stadt"],
            ["6", "Jaipur → Pushkar", "3 Std."],
            ["7", "Pushkar → Jodhpur", "4 Std."],
            ["8", "Jodhpur → Udaipur über Ranakpur", "6 Std. mit Besichtigung"],
            ["9", "Udaipur", "Stadt"],
            ["10", "Flug nach Delhi", "Transfer"],
          ],
          "Richtwerte; Verkehr, Wetter und Ihre Hotels verändern den Tagesablauf."
        ),
        p("[Pushkar](/delhi-to-pushkar-cab-service) ist ein kleiner Pilgerort am See, [Jodhpur](/delhi-to-jodhpur-cab-service) wird vom Fort Mehrangarh überragt, und [Udaipur](/delhi-to-udaipur-cab-service) lädt mit seinen Seen zum Verweilen ein. Fliegen Sie von dort zurück, erscheint die Leerfahrt des Wagens offen im Angebot."),
      ],
    },
    {
      kind: "other",
      heading: "Für Bergfreunde: in den indischen Himalaya",
      blocks: [
        p("Wer die Alpen vor der Haustür hat, ist neugierig auf den Himalaya. Von Delhi führen Strassen nach [Shimla](/delhi-to-shimla-cab), [Manali](/delhi-to-manali-cab) und [Dharamshala](/delhi-to-dharamshala-cab-service). Erwarten Sie keine Alpenstrassen: Fahrbahnen sind stellenweise schmal, Baustellen häufig, und für 250 Kilometer kann ein ganzer Tag vergehen."),
        p("Sanfter ist der Einstieg über [Rishikesh](/delhi-to-rishikesh-cab) am Ganges mit Yogaschulen und Abendzeremonie, oder über [Mussoorie](/delhi-to-mussoorie-cab-service). Trekking organisiert man mit örtlichen, zugelassenen Führern; unser Fahrer bringt Sie zum Ausgangspunkt, begleitet aber keine Wanderungen."),
      ],
    },
    {
      kind: "other",
      heading: "Welches Fahrzeug passt",
      blocks: [
        h3("Limousine (Dzire oder Etios)"),
        p("Für zwei Personen mit zwei Koffern, preiswert auf langen Strecken."),
        h3("Ertiga"),
        p("Mehr Sitzhöhe und flexibler Kofferraum für drei bis vier Reisende."),
        h3("Innova Crysta"),
        p("Unsere Empfehlung für Rundreisen: bequeme Sitze und ruhiges Fahrverhalten. Mehr dazu beim [Innova-Crysta-Taxi](/delhi-to-agra-innova-crysta-taxi)."),
        h3("Tempo Traveller"),
        p("Kleinbus für Vereine, Grossfamilien oder Hochzeitsgäste; siehe [Tempo Traveller mieten](/tempo-traveller-on-rent-in-delhi)."),
        p("Alle Angaben zur Sitzzahl meinen Sitze, nicht Gepäckraum. Bei voller Belegung wird es mit grossen Koffern eng; wählen Sie dann eine Nummer grösser."),
      ],
    },
    {
      kind: "other",
      heading: "Stundenpreise in Delhi",
      blocks: [p("Abgerechnet wird in indischen Rupien. Ihre Bank rechnet bei Kartenzahlung in Franken um."), localRates(DE_RATES)],
    },
    {
      kind: "other",
      heading: "Kilometerpreise für Überlandfahrten",
      blocks: [
        outstationRates(DE_RATES),
        p("Auf mehrtägigen Fahrten gilt meist eine Mindestkilometerzahl pro Tag, und die Rückfahrt nach Delhi kann berechnet werden. Lassen Sie beides im Angebot ausweisen. Mit 15 Prozent Anzahlung ist die Buchung bestätigt."),
      ],
    },
    {
      kind: "other",
      heading: "Beste Reisezeit",
      blocks: [
        ul(
          "**Oktober bis März:** ideal für Delhi, Agra und Rajasthan.",
          "**Dezember und Januar:** Morgennebel in der Ebene, kühle Nächte in der Wüste.",
          "**April bis Juni:** grosse Hitze unten, angenehm in den Bergen.",
          "**Juli bis September:** Monsun, grüne Landschaft, Erdrutsche in höheren Lagen."
        ),
        p("Zu Diwali und Holi sind Hotels rasch ausgebucht. Die Sportferien im Februar treffen in Indien auf eine sehr angenehme Jahreszeit."),
      ],
    },
    {
      kind: "other",
      heading: "Reisen mit Kindern und Grosseltern",
      blocks: [
        p("Mit eigenem Wagen halten Sie, wann jemand eine Pause braucht. Kindersitze gehören in indischen Taxis nicht zur Ausstattung; bringen Sie bei Bedarf eine Sitzerhöhung mit und melden Sie dies an. Planen Sie pro Fahrtag höchstens sechs Stunden."),
        p("Ältere Reisende sitzen auf dem Vordersitz oder in der zweiten Reihe bequemer. Forts haben Rampen und Treppen; fragen Sie vor Ort nach elektrischen Wagen oder anderen Aufstiegshilfen."),
      ],
    },
    {
      kind: "other",
      heading: "Gesundheit, Essen und Wasser",
      blocks: [
        p("Sprechen Sie vor der Reise mit einer reisemedizinischen Beratung über Impfungen. Trinken Sie nur Wasser aus verschlossenen Flaschen, essen Sie frisch Gekochtes und gehen Sie an den ersten Tagen mit Schärfe behutsam um."),
        p("Eine kleine Reiseapotheke gehört ins Handgepäck. Eine Auslandsversicherung mit Rücktransport ist sehr zu empfehlen. Der Fahrer kennt den Weg zum nächsten Spital, ersetzt aber keine ärztliche Hilfe."),
      ],
    },
    {
      kind: "other",
      heading: "Geld, Trinkgeld und Verständigung",
      blocks: [
        p("Halten Sie kleine Rupienscheine für Schuhablagen, Träger und Toiletten bereit. Trinkgeld für den Fahrer ist freiwillig und wird üblicherweise am Ende gegeben. Seine Übernachtung und Verpflegung deckt die Fahrerpauschale."),
        p("Die meisten Fahrer sprechen praktisches Englisch, kaum Deutsch. Schreiben Sie Adressen auf und wiederholen Sie wichtige Uhrzeiten. Eine indische SIM- oder eSIM-Karte erleichtert die Absprache erheblich."),
      ],
    },
    {
      kind: "other",
      heading: "Nur eine Woche: was realistisch ist",
      blocks: [
        p("Wer wenig Ferien hat, sollte nicht fünf Städte in sieben Tage pressen. Bewährt hat sich folgender Rahmen: Ankunft und Erholung in Delhi, ein voller Tag in der Hauptstadt, Fahrt nach Agra mit Übernachtung, Taj Mahal am frühen Morgen, Weiterfahrt nach Jaipur, zwei Nächte dort und Rückfahrt nach Delhi."),
        p("Die Strecke von Jaipur nach Delhi misst etwa 280 Kilometer und braucht fünf bis sechs Stunden. Bei einem Abendflug reicht eine frühe Abfahrt mit Reserve. Startet der Rückflug im Morgengrauen, übernachten Sie besser in Flughafennähe."),
      ],
    },
    {
      kind: "other",
      heading: "Varanasi, Amritsar und Nationalparks",
      blocks: [
        p("Mit drei Wochen lassen sich weitere Welten verbinden. **Varanasi** am Ganges erreicht man am bequemsten per Flug oder Nachtzug; vor Ort übernimmt ein Wagen die Wege zu den Ghats und nach Sarnath, siehe [Taxi in Varanasi](/popular-routes/cab-service-in-varanasi)."),
        p("In [Amritsar](/delhi-to-amritsar-cab-service) steht der Goldene Tempel, dessen Gemeinschaftsküche Besucher jeder Herkunft empfängt. Naturfreunde planen Ranthambore oder [Jim Corbett](/delhi-to-jim-corbett-cab-service) ein. Safarifahrten werden separat und oft lange im Voraus gebucht; eine Tigersichtung kann niemand versprechen."),
      ],
    },
    {
      kind: "other",
      heading: "Verhalten an Tempeln und unterwegs",
      blocks: [
        p("Bedecken Sie Schultern und Knie, ziehen Sie vor dem Betreten die Schuhe aus und fragen Sie, bevor Sie Menschen fotografieren. In manchen Heiligtümern sind Leder, Taschen oder Kameras nicht erlaubt. Die linke Hand gilt beim Essen und Überreichen als weniger höflich."),
        p("An bekannten Sehenswürdigkeiten sprechen Händler und selbsternannte Führer Gäste an. Ein freundliches, klares Nein genügt. Zugelassene Führer tragen einen Ausweis; vereinbaren Sie Dauer und Honorar vorab."),
      ],
    },
    {
      kind: "other",
      heading: "Wenn der Plan sich ändert",
      blocks: [
        p("Verspätete Flüge, eine Magenverstimmung oder eine gesperrte Bergstrasse kommen vor. Melden Sie sich sofort, damit wir die Etappen umstellen können. Änderungen mit Preisfolge bestätigen wir schriftlich, bevor sie ausgeführt werden."),
        p("Gefällt Ihnen die Fahrweise nicht, sagen Sie es dem Fahrer direkt und informieren Sie zugleich unser Büro. Sie müssen nie weiterfahren, wenn Sie sich unsicher fühlen."),
      ],
    },
    {
      kind: "other",
      heading: "Koffer packen für Indien",
      blocks: [
        p("Leichte, atmungsaktive Kleidung bewährt sich fast das ganze Jahr. Im Winter gehören Fleecejacke und lange Hose dazu, in den Bergen eine wind- und wasserdichte Schicht. Bequeme Schuhe, die man rasch an- und ausziehen kann, sparen an Tempeln viel Zeit."),
        p("Weiche Taschen lassen sich im Kofferraum besser stapeln als starre Schalenkoffer. Pässe, Medikamente, Ladegeräte und Wertsachen gehören ins Tagesgepäck, das Sie bei sich tragen. Ein kleines Tuch schützt an staubigen Tagen und dient an heiligen Stätten als Kopfbedeckung."),
      ],
    },
    {
      kind: "other",
      heading: "Geschäftsreisen und Messen",
      blocks: [
        p("Industriebetriebe aus dem Fürstentum pflegen Kontakte weltweit. Für Termine in Delhi, Gurugram, Noida oder Faridabad buchen Sie den Wagen tageweise. Rechnen Sie im Berufsverkehr grosszügig und senden Sie Adressen mit Ansprechpartnern am Vorabend."),
        p("Werden Rechnungen auf eine Firma benötigt, geben Sie die Angaben vor der Buchung durch, damit Unterlagen korrekt ausgestellt werden."),
      ],
    },
    {
      kind: "other",
      heading: "In fünf Schritten zur Buchung",
      blocks: [
        ol(
          "Reisedaten, Orte und Personenzahl senden.",
          "Flüge und bereits gebuchte Hotels nennen.",
          "Fahrzeug gemeinsam auswählen.",
          "Angebot und Stornobedingungen lesen.",
          "Anzahlung leisten und Fahrerdaten erhalten."
        ),
      ],
    },
    {
      kind: "other",
      heading: "So sieht ein Reisetag aus",
      blocks: [
        p("Nach dem Frühstück wird gegen acht Uhr geladen, bevor der Berufsverkehr die Ausfallstrassen verstopft. Am Vormittag gibt es eine Teepause, mittags hält man an einem Restaurant mit ordentlichen Toiletten, und am frühen Nachmittag ist das Ziel erreicht. So bleibt Zeit für eine Besichtigung ohne Hetze und ein ruhiges Abendessen."),
        p("Die Abfahrtszeit für den nächsten Morgen vereinbaren Sie am Vorabend. Der Fahrer kennt Staustellen und Öffnungszeiten, das letzte Wort über Ihre Ferien haben aber Sie. Wer ausschlafen will, sagt es, sollte jedoch die Ankunft vor Einbruch der Dunkelheit im Auge behalten."),
      ],
    },
    {
      kind: "other",
      heading: "Zwischenhalte, die sich lohnen",
      blocks: [
        p("**Fatehpur Sikri** zwischen Agra und Jaipur war für kurze Zeit Residenz der Moguln; die Höfe aus rotem Sandstein sind erstaunlich gut erhalten. Auf dem Weg nach Udaipur liegt der Jain-Tempel von **Ranakpur** mit seinen unzähligen, unterschiedlich gemeisselten Säulen. Besuchszeiten für Nicht-Gläubige sind begrenzt, deshalb vorher nachsehen."),
        p("Auch Stufenbrunnen, kleine Festungen und Dörfer mit Handwerk liegen nahe an den Routen. Melden Sie solche Wünsche früh, denn ein Abstecher verlängert die Fahrt und zählt bei den Kilometern mit."),
      ],
    },
    {
      kind: "other",
      heading: "Handwerk und Einkaufen mit Bedacht",
      blocks: [
        p("Aus Rajasthan kommen Blockdrucke, Lederwaren, Miniaturmalereien und Halbedelsteine, aus Agra Intarsien in Marmor, aus Delhi Stoffe aller Art. Vergleichen Sie in Ruhe und lassen Sie sich Material und Herkunft schriftlich bestätigen."),
        p("Seien Sie vorsichtig bei Angeboten, die Gewinn durch Weiterverkauf versprechen, besonders bei Edelsteinen. Bei Versand verlangen Sie Rechnung, Lieferbedingungen und Auskunft über Zollabgaben bei der Einfuhr. Manche Antiquitäten und Tierprodukte dürfen weder aus- noch eingeführt werden."),
      ],
    },
    {
      kind: "other",
      heading: "Feste, die man erleben kann",
      blocks: [
        p("**Holi** im Frühjahr färbt ganze Strassenzüge bunt, **Diwali** im Herbst erhellt Städte mit Lampen und Feuerwerk, und der Markt von **Pushkar** zieht Händler, Pilger und Fotografen an. Die Daten folgen dem Mondkalender und wechseln jedes Jahr."),
        p("Rund um grosse Feste sind Hotels teurer, Strassen voller und manche Sehenswürdigkeiten zeitweise geschlossen. Wer feiern möchte, plant mehr Zeit ein; wer Ruhe sucht, weicht besser um einige Tage aus."),
      ],
    },
    {
      kind: "other",
      heading: "Fotografieren auf der Reise",
      blocks: [
        p("Die schönsten Aufnahmen entstehen früh morgens. Vereinbaren Sie dafür eine zeitige Abfahrt. Stative sind an vielen Denkmälern nicht erlaubt, und in manchen Museen wird für Kameras eine Gebühr verlangt."),
        p("Fragen Sie Menschen, bevor Sie sie ablichten. Militärische Einrichtungen, Brücken und Bahnanlagen können Fotoverboten unterliegen. Drohnen sind in Indien streng geregelt; ohne geklärte Erlaubnis bleiben sie besser zu Hause."),
      ],
    },
    {
      kind: "other",
      heading: "Barrierefreiheit und ältere Gäste",
      blocks: [
        p("Viele Sehenswürdigkeiten haben Stufen, unebene Böden und lange Wege vom Parkplatz. Fragen Sie am Eingang nach Rollstühlen oder Elektrofahrzeugen. Der Einstieg in die Innova liegt höher als in einer Limousine; das sollten Gäste mit Hüft- oder Knieproblemen wissen."),
        p("Wählen Sie Hotels mit Aufzug, begrenzen Sie Fahrtage auf fünf Stunden und legen Sie Besichtigungen in die kühleren Stunden. Vor Reisen in grosse Höhen ist ärztlicher Rat angebracht."),
      ],
    },
    {
      kind: "other",
      heading: "Kleine Gruppen und Vereine",
      blocks: [
        p("Reisen mehrere Haushalte zusammen, etwa ein Verein oder ein Freundeskreis, lohnt sich ein Tempo Traveller. Benennen Sie eine Kontaktperson, senden Sie die Zahl der Koffer und legen Sie den Tagesablauf gemeinsam fest."),
        p("Fragen Sie vorab, wie Anzahlung und Stornierung geregelt sind, wenn einzelne Teilnehmer ausfallen. Für sehr grosse Gruppen rechnen wir zwei Fahrzeuge gegenüber einem Bus, damit Sie vergleichen können."),
      ],
    },
    {
      kind: "other",
      heading: "Checkliste vor der Abreise",
      blocks: [
        ul("Gültiger Reisepass und Einreisebewilligung.", "Kranken- und Rücktransportversicherung.", "Flugnummern an uns übermittelt.", "Kopien wichtiger Dokumente getrennt verwahrt.", "Medikamente im Handgepäck.", "Fahrerkontakt an Angehörige weitergegeben."),
        p("Vergleichen Sie bei der Abholung das Kennzeichen mit den zugesandten Daten. Passt etwas nicht, rufen Sie uns an, bevor Sie einsteigen. Bewahren Sie das schriftliche Angebot bis zur Schlussabrechnung auf."),
      ],
    },
    {
      kind: "other",
      heading: "Nach der Fahrt: Abrechnung und Rückmeldung",
      blocks: [
        p("Am letzten Tag gleichen Sie gemeinsam die gefahrenen Kilometer, Maut- und Parkbelege mit dem Angebot ab. Offene Beträge zahlen Sie so, wie schriftlich vereinbart, und verlangen dafür eine Quittung. Prüfen Sie den Wagen auf vergessene Gegenstände, vor allem Ladekabel und Sonnenbrillen."),
        p("Schreiben Sie uns, was gut lief und was nicht. Eine sachliche Rückmeldung hilft dem nächsten Gast und auch dem Fahrer. Wer ein zweites Mal nach Indien reist, kann nach demselben Fahrer fragen; zusagen lässt sich das erst, wenn die Termine feststehen."),
      ],
    },
    {
      kind: "other",
      heading: "Ankommen und den Zeitunterschied verkraften",
      blocks: [
        p("Nach einem Nachtflug ist der erste Tag kein Tag für lange Strecken. Schlafen Sie einige Stunden, gehen Sie nachmittags ans Tageslicht und essen Sie früh. Buchen Sie das Hotelzimmer schon für die Nacht vor der Landung, falls Sie vor dem Morgen ankommen, sonst ist es unter Umständen erst am Nachmittag bezugsbereit."),
        p("Am zweiten Tag passt ein halbtägiges Programm. So starten Sie ausgeruht in die eigentliche Rundreise und geniessen die Fahrt nach Agra, statt sie zu verschlafen."),
      ],
    },
    {
      kind: "other",
      heading: "Geld wechseln und bezahlen",
      blocks: [
        p("Franken lassen sich nicht überall wechseln. Am einfachsten heben Sie Rupien am Geldautomaten ab oder nehmen etwas Euro als Reserve mit. Informieren Sie Ihre Bank, dass Sie die Karte in Indien verwenden, und prüfen Sie die Gebühren für Fremdwährungen."),
        p("Bei Kartenzahlung wählen Sie die Abrechnung in Rupien; die angebotene Umrechnung am Terminal ist oft ungünstiger. Verwahren Sie Belege bis zur Kontrolle Ihrer Abrechnung."),
      ],
    },
    {
      kind: "other",
      heading: "Unterkünfte, die zur Autoreise passen",
      blocks: [
        p("Alte Stadthäuser in Rajasthan, sogenannte Havelis, haben viel Charme, liegen aber in Gassen, die kein Auto erreicht. Fragen Sie, wie Gäste und Gepäck zur Tür gelangen. Häuser am Stadtrand sind einfacher anzufahren und haben eher Parkplätze."),
        p("Senden Sie uns die Hotelnamen, sobald sie feststehen. Wir weisen auf schwierige Zufahrten hin und können die Abfahrtszeiten auf die Lage abstimmen."),
      ],
    },
    {
      kind: "other",
      heading: "Netz, Telefon und Erreichbarkeit",
      blocks: [
        p("Das Roaming ausserhalb Europas kann teuer sein. Eine indische SIM-Karte oder eSIM ist meist günstiger; für die physische Karte werden Pass und Foto verlangt, und die Aktivierung kann dauern. In den Bergen und auf abgelegenen Strassen fällt das Netz streckenweise aus."),
        p("Speichern Sie Offline-Karten und notieren Sie Hotelanschriften auf Papier. Angehörige sollten wissen, dass eine Funkstille von einigen Stunden unterwegs normal ist."),
      ],
    },
    {
      kind: "other",
      heading: "Strassen und Fahrzeiten realistisch einschätzen",
      blocks: [
        p("Auf der Schnellstrasse nach Agra kommt man zügig voran, auf Landstrassen oft nur mit 40 bis 50 Kilometern pro Stunde im Schnitt. Ortsdurchfahrten, Bahnübergänge und Hochzeitszüge kosten Zeit. Rechnen Sie zu jeder Angabe einer Karten-App eine Reserve hinzu."),
        p("Nachtfahrten raten wir ab, besonders bei Nebel im Winter. Kommt es doch einmal spät, informieren Sie das Hotel, damit das Zimmer gehalten wird."),
      ],
    },
    {
      kind: "other",
      heading: "Was nicht im Fahrpreis steckt",
      blocks: [
        p("Eintrittskarten, Kameragebühren, Führungen, Safaris, Mahlzeiten und Zimmer der Gäste sind vom Wagen getrennt. Maut, Parkgebühren und Steuern der Bundesstaaten werden je nach Angebot pauschal oder nach Beleg verrechnet."),
        p("Lassen Sie sich Zusatzstunden und Zusatzkilometer mit Betrag nennen. So bleibt das Reisebudget auch in Franken gut berechenbar."),
      ],
    },
    {
      kind: "other",
      heading: "Alleinreisende und ihre Sicherheit",
      blocks: [
        p("Wer allein reist, schätzt die Verlässlichkeit eines eigenen Wagens. Geben Sie Name, Telefonnummer und Kennzeichen an eine Vertrauensperson weiter, sitzen Sie hinten und planen Sie Ankünfte möglichst bei Tageslicht. Fühlen Sie sich unwohl, halten Sie an einem belebten Ort und rufen Sie unser Büro an."),
        p("Sie sind nicht verpflichtet, sich unterwegs zu unterhalten oder private Fragen zu beantworten. Ein höflicher Hinweis, dass Sie Ruhe möchten, genügt vollkommen. Ebenso dürfen Sie jederzeit bestimmen, wo gegessen oder gehalten wird."),
        p("Für abendliche Ausflüge lohnt es, den Wagen ausdrücklich mitzubuchen, statt spontan ein unbekanntes Fahrzeug zu nehmen. Klären Sie, bis wann die vereinbarten Stunden reichen und was eine Verlängerung kostet."),
      ],
    },
    {
      kind: "other",
      heading: "Ein zweiter Indienbesuch: neue Ziele",
      blocks: [
        p("Wer das Goldene Dreieck kennt, findet in Nordindien noch viel Unbekanntes. Die Region Shekhawati ist für ihre bemalten Kaufmannshäuser bekannt, Bikaner und Jaisalmer liegen am Rand der Wüste Thar, und in Uttarakhand warten Seen und Wälder rund um Nainital."),
        p("Diese Touren verlangen mehr Geduld, denn die Etappen sind länger und die Auswahl an Hotels kleiner. Buchen Sie früh und planen Sie jeden dritten Tag ohne Fahrt ein. Nennen Sie uns die Orte, die Sie schon gesehen haben, damit sich die Strecken nicht wiederholen."),
        p("Auch im Osten lässt sich neu beginnen: Von Delhi fliegt man nach Varanasi oder weiter in Richtung Bodh Gaya, wo ein örtlicher Wagen die kurzen Wege übernimmt. Besonders Gäste, die sich für Buddhismus interessieren, verbinden so Geschichte und gelebten Glauben."),
        p("Für welche Richtung Sie sich auch entscheiden: Das schriftliche Angebot nennt Fahrzeug, Kilometer und alle Nebenkosten, bevor Sie zusagen."),
      ],
    },
    {
      kind: "book",
      heading: "Ihre Indienreise ab Liechtenstein planen",
      blocks: [p("Schicken Sie uns Ihre Wunschdaten. Sie erhalten ein schriftliches Angebot in Rupien mit allen Posten.")],
    },
  ],
  faqs: [
    { question: "Gibt es unterwegs Trinkwasser im Auto?", answer: "Fragen Sie beim Fahrer nach oder kaufen Sie vor der Abfahrt verschlossene Flaschen. Füllen Sie den Vorrat bei längeren Etappen rechtzeitig auf, besonders in der heissen Jahreszeit und abseits grösserer Orte." },
    { question: "Kann ich nur den Flughafentransfer buchen?", answer: "Ja. Ein einzelner Transfer vom Flughafen Delhi zum Hotel ist möglich, auch ohne anschliessende Rundreise. Nennen Sie Flugnummer, Hoteladresse und Gepäckmenge." },
    { question: "Was geschieht, wenn mein Flug aus Zürich verspätet ist?", answer: "Schreiben Sie uns, sobald Sie es wissen. Der Fahrer richtet sich nach der neuen Ankunft; allfällige Wartekosten stehen im Angebot." },
    { question: "Darf im Wagen geraucht werden?", answer: "Bitte nicht. Für eine Pause hält der Fahrer gern an einem geeigneten Ort an." },
    { question: "Wie bezahle ich die Anzahlung?", answer: "Den Zahlungsweg nennen wir im schriftlichen Angebot. Zahlen Sie nur an die dort angegebene Stelle und bewahren Sie die Bestätigung auf." },
    { question: "Erhalte ich die Fahrerdaten vorab?", answer: "Ja, Name, Telefonnummer und Fahrzeugkennzeichen werden vor der Abholung mitgeteilt." },
    { question: "Lohnt sich ein Fahrer für eine Einzelperson?", answer: "Er ist teurer als Bahn oder App-Taxi, bietet aber Flexibilität, Gepäcksicherheit und einen festen Ansprechpartner." },
    { question: "Muss ich für den Fahrer ein Zimmer buchen?", answer: "Nein. Unterkunft und Verpflegung des Fahrers sind mit der Fahrerpauschale abgedeckt." },
    { question: "Wie früh sollte ich anfragen?", answer: "Vier bis sechs Wochen vorher, rund um Weihnachten und grosse Feste eher früher." },
    { question: "Kann ich aus Liechtenstein einen Fahrer in Indien buchen?", answer: "Ja. Anfrage per Formular, WhatsApp oder Telefon; das Angebot kommt schriftlich vor jeder Zahlung." },
    { question: "Was kostet ein Auto mit Fahrer in Indien?", answer: "Überland ab 11 Rupien pro Kilometer mit der Limousine und 16 Rupien mit der Innova Crysta, zuzüglich Fahrerpauschale, Maut und Steuern." },
    { question: "Von welchem Flughafen reist man an?", answer: "Meist ab Zürich. Verbindungen nach Delhi ändern sich, daher bitte den aktuellen Flugplan prüfen." },
    { question: "Spricht der Fahrer Deutsch?", answer: "In der Regel nicht. Er spricht praktisches Englisch; eine deutschsprachige Führung wird separat gebucht." },
    { question: "Welches Auto eignet sich für eine Familie?", answer: "Für vier Personen mit Gepäck ist die Innova Crysta die bequemste Wahl." },
    { question: "Wie viele Tage braucht das Goldene Dreieck?", answer: "Fünf bis sechs Tage sind angenehm, mit Rajasthan zehn bis vierzehn." },
    { question: "Ist eine Abholung mitten in der Nacht möglich?", answer: "Ja, rund um die Uhr, wenn die Flugnummer bekannt ist." },
    { question: "Kann ich die Route unterwegs ändern?", answer: "Kleine Abstecher sind problemlos; grössere Änderungen werden neu berechnet und bestätigt." },
    { question: "Wann ist die beste Zeit für Indien?", answer: "Oktober bis März für die Ebene, April bis Juni für die Berge." },
  ],
}
