import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { DE_HUB as HUB, EVISA, Q, S, WA, img, type ChPage } from "./shared"

const EDA = "https://www.eda.admin.ch/de/reisehinweise-fuer-indien"

// e-Visa fees: official table, row "Switzerland". Paper visa: VFS India Switzerland fee table. EDA advice: 30 December 2026.
// CHF amounts for the e-Visa: about 1 US$ = 0.85 CHF. Keywords: Google Keyword Planner, Switzerland, December 2026.
export const visumCh: ChPage = {
  slug: "indien-visum-schweiz",
  guide: true,
  navTitle: "Indien Visum für Schweizer",
  navNote: "e-Visa beantragen, Kosten in Franken, Foto, Fristen, VFS Bern und e-Arrival Card",
  metaTitle: "Indien Visum für Schweizer 2027: Kosten, e-Visa, Taxi",
  metaDescription: "Indien Visum 2027 für Schweizer: e-Visa für 30 Tage ab 9 Franken. Portal, Foto, Fristen, VFS Bern, e-Arrival Card und Preise für Taxi mit Fahrer.",
  h1: "Indien Visum für Schweizer",
  h1Tagline: "Kosten 2027 und Taxi",
  h1Stacked: true,
  primaryKeyword: "indien visum schweiz",
  ctaHeading: "Visum erhalten? Reservieren Sie den Fahrer ab Delhi",
  intro: "Ein **Indien Visum für Schweizer** beantragen Sie am einfachsten online als **e-Visa**. Für Ferien bis 30 Tage kostet es **10 oder 25 US-Dollar**, also ungefähr 9 bis 22 Franken. Eine Reise nach Bern ist dafür nicht nötig. Hier lesen Sie, welche Seite die richtige ist, was ins Formular gehört und wann Sie starten sollten.",
  quick: {
    q: "Wie bekomme ich als Schweizer ein Visum für Indien?",
    a: "Beantragen Sie das **e-Visa** auf **indianvisaonline.gov.in**, spätestens vier Tage vor der Landung. Es kostet für 30 Tage **10 US-Dollar bei Einreise von April bis Juni** und **25 US-Dollar von Juli bis März**, dazu 3 % Bankspesen. Sie brauchen einen Pass, ein quadratisches Foto und eine Kreditkarte.",
  },
  hero: img("de/ankunft-flughafen-delhi-gaeste-mit-goindiacab-schild", "Ankunft am Flughafen Delhi", "Vier winkende Reisende mit Gepäck und einem GoIndiaCab-Schild vor dem Flughafen Delhi"),
  sections: [
    S("Visum Indien: Schweizer Fragen kurz beantwortet",
      table(
        ["Frage", "Antwort für den Schweizer Pass"],
        [
          ["Visum nötig?", "Ja, vom ersten Tag an"],
          ["Einreise nur mit der ID?", "Nein, es braucht einen Pass"],
          ["Übliche Form", "e-Visa für Touristen, 30 Tage"],
          ["Gebühr", "10, 25, 40 oder 200 US-Dollar plus 3 %"],
          ["Antragsfenster", "120 bis 4 Tage vor Ankunft"],
          ["Botschaft besuchen?", "Nur für ein Papiervisum, über VFS"],
          ["Am Flughafen kaufen?", "Nicht möglich"],
        ],
        "Stand 30. Dezember 2026. Verbindlich sind das indische Portal und die Botschaft in Bern."
      ),
      "Die gute Nachricht zuerst: Der Antrag ist lang, aber nicht schwierig. Wer Pass, Foto und Hoteladresse bereitliegen hat, ist nach einer guten halben Stunde fertig.",
      "Entscheidend ist die Staatsangehörigkeit und nicht der Wohnort. Leben Sie mit einem deutschen, portugiesischen oder kosovarischen Pass in der Schweiz, gelten Gebühr und Regeln dieses Landes. Eine Niederlassungsbewilligung ändert daran nichts."
    ),
    S("Visum Indien Kosten: Gebühren in Dollar und Franken",
      table(
        ["Touristisches e-Visa", "Gebühr", "Mit 3 % Spesen", "Ungefähr in Franken"],
        [
          ["30 Tage, April bis Juni", "10 US$", "10.30 US$", "9 CHF"],
          ["30 Tage, Juli bis März", "25 US$", "25.75 US$", "22 CHF"],
          ["1 Jahr", "40 US$", "41.20 US$", "35 CHF"],
          ["5 Jahre", "200 US$", "206 US$", "176 CHF"],
        ],
        "Amtliche Gebührentabelle, Zeile «Switzerland». Den genauen Frankenbetrag bestimmt Ihre Karte."
      ),
      "Eine Familie mit zwei Kindern bezahlt für Herbstferien also rund 88 Franken. Im Frühling wären es knapp 36 Franken. Auch für ein Baby fällt die volle Gebühr an.",
      "Das Geld ist weg, sobald der Antrag geprüft wird, selbst bei einer Absage oder einer stornierten Reise. Bezahlen Sie deshalb erst, wenn Flug und Daten feststehen.",
      "Im Netz kursieren noch ältere Zahlen für das fünfjährige Visum, meist 80 Dollar. In der aktuellen Tabelle stehen für die Schweiz 200 Dollar. Für einmalige Ferien ist diese Variante unnötig teuer."
    ),
    S("Indian Visa Online: so erkennen Sie die echte Seite",
      "Wer «**Indian Visa Online**» sucht, sieht zuerst Werbung. Etliche Anbieter kopieren Farben, Löwenwappen und Wortlaut des Staates. Bezahlt man dort, kostet derselbe Antrag schnell 80 bis 150 Franken.",
      ol(
        "Tippen Sie [indianvisaonline.gov.in](" + EVISA + ") direkt in die Adresszeile.",
        "Achten Sie auf die Endung **.gov.in**. Zusätze wie .com, .org oder .ch gehören Privatfirmen.",
        "Wird Ihnen ein Expresszuschlag angeboten, sind Sie falsch. Der Staat kennt keinen.",
        "Preise in Franken oder Euro sind ebenfalls ein Warnzeichen, denn das Amt rechnet in Dollar ab.",
        "Schliessen Sie die Seite, wenn vor dem Formular eine Telefonnummer oder ein Chat aufpoppt."
      ),
      "Auch die indische Botschaft in Bern warnt auf ihrer Webseite vor falschen e-Visa-Portalen. Haben Sie bereits an einen Vermittler bezahlt, erhalten Sie meist trotzdem ein gültiges Visum, nur eben zu einem stolzen Preis. Reagiert er nicht, sprechen Sie mit Ihrer Kartenherausgeberin über eine Rückbuchung."
    ),
    S("Visum Indien beantragen: der Ablauf in 9 Schritten",
      ol(
        "Portal öffnen und **Apply here for e-visa** wählen.",
        "Nationalität «Switzerland», Ankunftsflughafen und voraussichtliches Datum eintragen.",
        "Unter den Visumarten **e-Tourist Visa** mit der passenden Dauer ankreuzen.",
        "Die provisorische Antragsnummer abschreiben oder fotografieren.",
        "Persönliche Angaben genau nach Pass übernehmen.",
        "Fragen zu Eltern, Beruf und früheren Reisen beantworten.",
        "Porträt als JPEG und Passseite als PDF hochladen.",
        "Alles prüfen, dann mit Kreditkarte bezahlen.",
        "Auf die E-Mail warten und den Status im Portal kontrollieren. Dort muss «Granted» stehen."
      ),
      "Speichern Sie nach jeder Seite. Das System beendet eine Sitzung ohne Vorwarnung, und mit der Antragsnummer können Sie später weitermachen.",
      "Die Bewilligung heisst **ETA**. Drucken Sie sie aus, am besten doppelt. Das eigentliche Visum setzt der Beamte als Stempel in den Pass, wenn Sie gelandet sind."
    ),
    S("Indien Visum Antrag: Stolpersteine für Schweizer",
      "Das Formular wurde nicht für die Schweiz gemacht. An diesen Stellen gibt es darum regelmässig Rückfragen:",
      table(
        ["Feld", "Richtig ausfüllen"],
        [
          ["Place of birth", "Ihr Geburtsort, nicht der **Heimatort** aus dem Pass"],
          ["Citizenship / National ID No.", "Nummer der Identitätskarte oder «NA», nie die AHV-Nummer"],
          ["Surname", "Schreibweise aus den untersten zwei Passzeilen"],
          ["Visible identification marks", "Narbe oder Muttermal, sonst «none»"],
          ["Reference name in India", "Name, Adresse und Telefon des ersten Hotels"],
          ["Reference name in Switzerland", "Eine Person, die zu Hause bleibt"],
          ["Permanent address", "Wohnadresse mit Kanton statt Bundesstaat"],
        ]
      ),
      "Der **Heimatort** ist die häufigste Falle. Im Schweizer Pass steht nicht, wo Sie geboren wurden, sondern woher Ihre Familie stammt. Das indische Formular will aber den tatsächlichen Geburtsort wissen.",
      "Umlaute versteht das System nicht. Schreiben Sie ae, oe und ue, genau wie in der maschinenlesbaren Zeile. Bei Doppelnamen gilt dasselbe: Was dort steht, kommt ins Formular, ohne Bindestrich, falls dieser fehlt.",
      "Die Frage nach der Religion dürfen Sie mit «others» beantworten. Sie hat für Touristen keinen Einfluss auf den Entscheid."
    ),
    S("Indien Visum Foto: Format und Grösse",
      table(
        ["Datei", "Vorgabe"],
        [
          ["Porträt", "JPEG zwischen 10 KB und 1 MB"],
          ["Form", "Quadratisch, Gesicht in der Mitte"],
          ["Hintergrund", "Weiss oder sehr hell, ohne Schatten"],
          ["Brille", "Abnehmen"],
          ["Passkopie", "PDF zwischen 10 und 300 KB, ganze Datenseite"],
        ]
      ),
      "Schweizer Passbilder aus dem Automaten sind hochformatig und passen deshalb nicht. Schneiden Sie sie quadratisch zu, statt sie zu verzerren. Einfacher ist ein neues Bild vor einer weissen Wand bei Tageslicht, aufgenommen von einer zweiten Person.",
      "Die Datenseite des Schweizer Passes besteht aus Kunststoff und spiegelt stark. Scannen Sie sie flach auf einem Gerät, zum Beispiel im Copyshop oder in der Bibliothek. Bei einer Handyaufnahme verschwindet oft gerade die Passnummer im Lichtreflex.",
      "Ist das PDF zu schwer, reduzieren Sie die Auflösung schrittweise. Lesbar bleiben müssen vor allem die beiden Zeilen mit den spitzen Klammern am unteren Rand."
    ),
    S("Reisepass für Indien: Gültigkeit und Erneuerung",
      "Die **Gültigkeit des Reisepasses** muss beim Antrag noch mindestens sechs Monate betragen. Wir empfehlen, sechs Monate ab dem Rückflug zu rechnen, weil Fluggesellschaften beim Check-in eigene Kontrollen machen. Dazu braucht es zwei freie Seiten.",
      "Einen neuen Pass bestellen Sie beim Passbüro Ihres Wohnkantons. Erwachsene bezahlen 140 Franken plus Porto, Kinder 60 Franken plus Porto. Normalerweise liegt das Dokument innert zehn Arbeitstagen im Briefkasten. Vor den Sommer- und Herbstferien sind Termine für die biometrischen Daten allerdings knapp.",
      "Beantragen Sie zuerst den Pass und erst danach das Visum. Die Bewilligung ist mit der Passnummer verknüpft. Wechseln Sie das Dokument später doch, nehmen Sie beide Pässe mit und lesen Sie auf dem Portal, wie die Nummer übertragen wird.",
      "Mit einem **provisorischen Pass** sollten Sie nicht ohne Abklärung losfliegen. Fragen Sie zuerst bei der indischen Botschaft nach, ob er für Ihren Fall akzeptiert wird."
    ),
    S("Touristenvisum Indien: 30 Tage, 1 Jahr oder 5 Jahre",
      table(
        ["Dauer", "Frist beginnt", "Sinnvoll für"],
        [
          ["30 Tage", "Mit der ersten Einreise", "Eine Rundreise von ein bis drei Wochen"],
          ["1 Jahr", "Mit der Erteilung", "Zwei Reisen oder einen langen Aufenthalt"],
          ["5 Jahre", "Mit der Erteilung", "Regelmässige Besuche bei Familie oder Freunden"],
        ],
        "Mehrfache Einreisen sind bei allen drei erlaubt. Mit der ein- und fünfjährigen Variante sind höchstens 180 Tage pro Kalenderjahr möglich."
      ),
      "Planen Sie genau vier Wochen Ferien? Dann rechnen Sie nach. Der Ankunftstag zählt mit, und ein gestrichener Rückflug kann Sie über die Grenze schieben. Das Jahresvisum kostet rund 13 Franken mehr und nimmt diesen Druck weg.",
      "Beim Jahresvisum läuft die Uhr ab der Bewilligung. Beantragen Sie es darum nicht schon im Frühling, wenn Sie erst im Dezember und dann nochmals im Frühling darauf fliegen.",
      "Verlängern oder in Indien umwandeln lässt sich ein e-Visa grundsätzlich nicht. Ausnahmen gibt es nur in echten Notlagen über die Ausländerbehörde FRRO."
    ),
    S("Indien Visum Dauer: wann Sie den Antrag stellen",
      table(
        ["Zeitpunkt", "Aufgabe"],
        [
          ["4 Monate vorher", "Pässe aller Mitreisenden kontrollieren"],
          ["8 Wochen vorher", "Termin für die Impfberatung vereinbaren"],
          ["3 Wochen vorher", "e-Visa beantragen und bezahlen"],
          ["1 Woche vorher", "Status prüfen, ETA ausdrucken"],
          ["3 Tage vorher", "e-Arrival Card und Gesundheitserklärung ausfüllen"],
        ]
      ),
      "Das Portal öffnet 120 Tage vor der geplanten Ankunft und schliesst vier Tage davor. Viele Bewilligungen treffen nach zwei bis vier Tagen ein. Garantiert ist das nicht, und an indischen Feiertagen steht die Bearbeitung teilweise still.",
      "Drei Wochen Reserve haben sich bewährt. Wird das Foto zurückgewiesen, bleibt genug Zeit für einen zweiten Versuch, ohne dass jemand nervös wird.",
      "Das angegebene Ankunftsdatum ist nicht in Stein gemeisselt. Innerhalb des Zeitraums, der auf der ETA steht, dürfen Sie auch später einreisen."
    ),
    S("Visum bezahlen: Kreditkarte, 3-D Secure und Belege",
      "Akzeptiert werden die gängigen Kreditkarten und PayPal, sofern die Option gerade verfügbar ist. TWINT funktioniert nicht. Die meisten Probleme entstehen, weil die Schweizer Bank eine Zahlung nach Indien vorsorglich blockiert.",
      ol(
        "Auslandzahlungen und Internetkäufe in der Karten-App freischalten.",
        "Handy für die Bestätigung bereithalten.",
        "Während der Abbuchung weder zurückklicken noch neu laden.",
        "Bei einer Fehlermeldung zuerst die Kontobewegungen ansehen.",
        "Über **Verify Payment** prüfen, ob das Geld angekommen ist.",
        "Erst dann eine zweite Karte versuchen."
      ),
      "Reisen Sie zu viert, dann erledigen Sie die Anträge einzeln. So blockiert ein Fehler nicht gleich alle. Legen Sie die Quittungen in einen Ordner, denn ohne Antragsnummer kann der Helpdesk nicht helfen."
    ),
    S("Indische Botschaft in Bern und VFS: wann Sie sie brauchen",
      "Die **indische Botschaft in Bern** ist auch für Liechtenstein zuständig. Seit dem 1. Juli 2025 nimmt sie Visumanträge nicht mehr selbst entgegen, sondern hat diese Arbeit an die Firma **VFS Global** übergeben.",
      table(
        ["Papiervisum über VFS", "Angabe"],
        [
          ["Adresse", "Weststrasse 2, 3005 Bern"],
          ["Schalter", "Montag, Mittwoch, Freitag, 9 bis 12 Uhr"],
          ["Bis 1 Jahr, Schweizer Pass", "109 CHF"],
          ["1 bis 5 Jahre, Schweizer Pass", "197 CHF"],
          ["Bearbeitung laut VFS", "3 bis 5 Arbeitstage"],
        ],
        "Angaben von VFS und der Botschaft, geprüft im Dezember 2026. Prüfen Sie Öffnungszeiten und Preise vor dem Besuch."
      ),
      "Für normale Ferien lohnt sich dieser Weg nicht. Er kostet ein Mehrfaches und verlangt den Originalpass. Nötig wird er zum Beispiel, wenn Sie auf dem Landweg einreisen, als Journalist arbeiten, eine Stelle in Indien antreten oder Ihre Familie pakistanische Wurzeln hat.",
      "Das Zentrum in Genf war zuletzt vorübergehend geschlossen. Wer in der Westschweiz wohnt, sollte sich vor der Fahrt auf der VFS-Seite erkundigen."
    ),
    S("e-Visa oder Papiervisum: der direkte Vergleich",
      table(
        ["Merkmal", "e-Visa", "Papiervisum"],
        [
          ["Antrag", "Zu Hause am Computer", "Formular online, Unterlagen an VFS"],
          ["Pass abgeben", "Nein", "Ja"],
          ["Preis für 30 Tage", "9 bis 22 CHF", "Ab 109 CHF"],
          ["Einreise", "Zugelassene Flughäfen und einzelne weitere Punkte", "Alle offiziellen Grenzübergänge"],
          ["Geeignet für", "Ferien, kurze Kurse, Geschäftstermine", "Arbeit, Journalismus, Sonderfälle"],
        ]
      ),
      "Planen Sie Indien und **Nepal** auf derselben Reise? Fliegen Sie zwischen Delhi und Kathmandu, dann bleibt das e-Visa unkompliziert. Möchten Sie die Grenze mit dem Bus überqueren, holen Sie vorher eine schriftliche Auskunft in Bern ein. Laut EDA sind nur ausgewählte Übergänge für e-Visa offen.",
      "Für **Bhutan** gilt Ähnliches. Der Rückweg über Bagdogra oder Kolkata sollte zur Bewilligung passen. Beide Städte haben Flughäfen; ob sie gerade auf der e-Visa-Liste stehen, zeigt das Portal."
    ),
    S("Indien e-Arrival Card: kostenlos und Pflicht",
      "Die **e-Arrival Card für Indien** ersetzt den Papierzettel, der früher im Flugzeug verteilt wurde. Sie ist kein Visum, sondern eine Anmeldung.",
      ol(
        "Ausfüllen können Sie sie frühestens 72 Stunden vor der Landung.",
        "Sie brauchen Passnummer, Flugnummer und die Adresse der ersten Nacht.",
        "Als Flug zählt derjenige, mit dem Sie in Indien landen, nicht der Zubringer ab Zürich.",
        "Jede Person füllt eine eigene Karte aus, auch Kinder.",
        "Verlangt eine Seite Geld dafür, verlassen Sie sie."
      ),
      "Am Ende erhalten Sie eine Bestätigung mit Code. Machen Sie einen Screenshot, falls das Netz am Flughafen streikt. Bilder zu jedem Schritt zeigt unser englischer Beitrag zur [e-Arrival Card](/blog/india-e-arrival-card)."
    ),
    S("Air Suvidha: Gesundheitserklärung vor dem Abflug",
      "Neben Visum und Ankunftskarte verlangt Indien derzeit eine **Gesundheitserklärung**. Sie läuft über das Portal **Air Suvidha** und hängt mit Kontrollen wegen Ebola-Ausbrüchen in Afrika zusammen. Das deutsche und das italienische Aussenministerium weisen auf diese Pflicht hin.",
      "Ausgefüllt wird sie wenige Tage vor der Landung unter airsuvidha.civilaviation.gov.in. Halten Sie Pass, Flugdaten und die Reiseländer der letzten Wochen bereit. Wer kürzlich in einem betroffenen Gebiet war, sollte die Reise vorher mit der Airline und einem Arzt besprechen.",
      "Solche Regeln verschwinden oft so schnell, wie sie gekommen sind. Schauen Sie darum in der Abflugwoche nochmals nach. Die Fluggesellschaft prüft beim Einchecken, was am Reisetag gilt.",
      "Merken Sie sich die Reihenfolge: zuerst Visum, dann Ankunftskarte, dann Gesundheitserklärung. Drei Formulare, drei Bestätigungen."
    ),
    { photo: img("ch/zwei-reisende-neben-auto-indien", "Gut angekommen in Indien", "Zwei Reisende in weissen Oberteilen stehen lachend zwischen zwei weissen Autos, eine hält die Hand an die Stirn"), ...S("Einreise Indien: Ankunft in Delhi mit e-Visa",
      "Nach der Landung folgen Sie den Schildern zu **Immigration** und stellen sich beim Schalter für e-Visa an. Bereithalten sollten Sie Pass, gedruckte ETA, Ankunftskarte und Hoteladresse.",
      "Der Beamte nimmt Fingerabdrücke, macht ein Foto und stempelt den Pass. Lesen Sie das Datum sofort. Ein falscher Stempel lässt sich in diesem Moment in einer Minute berichtigen, drei Wochen später hingegen kaum.",
      "Rechnen Sie nach dem Direktflug aus Zürich mit 45 bis 90 Minuten bis zum Ausgang. Danach gilt: keine Hilfe von Fremden annehmen. Sätze wie «Ihr Hotel ist abgebrannt» oder «Die Innenstadt ist gesperrt» gehören zu einem alten Trick.",
      "Das EDA empfiehlt, den Transfer vorher zu organisieren und nachts auf unnötige Fahrten zu verzichten. Wenn unser Fahrer Sie abholt, vergleichen Sie Name und Kontrollschild mit der Nachricht auf Ihrem Handy. Alles Weitere steht auf der Seite [Indien mit Fahrer](" + HUB + ")."
    ) },
    S("Flughäfen mit e-Visa: Delhi, Mumbai, Bengaluru",
      "Mit dem e-Visa landen Sie an über zwei Dutzend Flughäfen. Für Gäste aus der Schweiz sind vor allem drei wichtig:",
      h3("Delhi"),
      "Der beste Startpunkt für Taj Mahal, Rajasthan und Himalaya. SWISS fliegt ohne Halt ab Zürich.",
      h3("Mumbai"),
      "Praktisch für Goa, Ajanta und Ellora. Bis Rajasthan ist es weit; nehmen Sie einen Inlandflug nach Udaipur.",
      h3("Bengaluru"),
      "Seit dem 28. Oktober 2026 fliegt SWISS auch diese Stadt ab Zürich ohne Zwischenstopp an, im Winterflugplan fünfmal pro Woche. Interessant für Südindien und Geschäftsreisen.",
      "Ausreisen dürfen Sie über jeden offiziellen Grenzpunkt. Sie können also in Delhi ankommen und ab Mumbai heimfliegen. Im Antrag zählt nur der Ort der ersten Einreise. Ändert er sich nachträglich, ist das bei zugelassenen Flughäfen normalerweise kein Hindernis."
    ),
    { photo: img("uae/family-with-children-taj-mahal-agra", "Familie in Agra", "Familie mit Kindern vor dem Taj Mahal in Agra"), ...S("Visum für Kinder und Familien aus der Schweiz",
      "Für jedes Kind sind ein eigenes Reisedokument und ein separater Antrag nötig. Einträge im Pass der Eltern gibt es nicht mehr. Unterschreiben dürfen Sie für Minderjährige selbst.",
      "Für das Babyfoto legen Sie das Kind auf ein weisses Leintuch und fotografieren von oben. Nuggi, Hände und Spielzeug müssen aus dem Bild. Ein neutraler Blick genügt, perfekte Haltung verlangt niemand.",
      "Reist nur ein Elternteil mit, nehmen Sie eine unterschriebene **Einverständniserklärung** des anderen und eine Kopie des Familienausweises mit. Bei unterschiedlichen Nachnamen verkürzt das jede Diskussion am Schalter.",
      "Grosseltern, die mit Enkeln unterwegs sind, sollten zusätzlich eine Vollmacht für medizinische Entscheide mitführen, idealerweise auf Englisch."
    ) },
    { photo: img("de/reisegruppe-vor-dem-agra-fort", "Reisegruppe am Agra Fort", "Reisegruppe vor den roten Mauern des Agra Fort"), ...S("Visum für Gruppen, Vereine und Firmenreisen",
      "Ein Sammelantrag existiert beim e-Visa nicht. Jede Person füllt ihr Formular selbst aus. Damit bei zwölf Leuten nichts liegen bleibt, hilft klare Arbeitsteilung:",
      ol(
        "Eine Person führt die Liste mit Passablauf und Status.",
        "Alle verwenden dieselbe Hoteladresse und denselben Ankunftsflughafen.",
        "Ein gemeinsamer Abend mit Laptop und Scanner erspart viele Telefonate.",
        "Passkopien gehören nicht in den Gruppenchat, sondern in einen geschützten Ordner.",
        "Zehn Tage vor Abflug meldet jeder seine Bewilligung."
      ),
      "Steht die Personenzahl fest, planen wir das Fahrzeug. Wie sich ein Kleinbus ab neun Personen rechnet, erklärt der Ratgeber [Gruppenreise Indien](/de-ch/gruppenreise-indien)."
    ) },
    S("Business Visum, Yoga-Kurs und andere Reisezwecke",
      table(
        ["Zweck", "Passende Kategorie"],
        [
          ["Ferien, Besuch bei Freunden", "e-Tourist"],
          ["Kurzer Yogakurs ohne Diplom", "e-Tourist"],
          ["Verhandlungen, Messe, Einkauf", "e-Business"],
          ["Operation oder Zahnbehandlung", "e-Medical"],
          ["Studium", "e-Student"],
          ["Anstellung bei einer indischen Firma", "Employment Visa auf Papier"],
        ],
        "Übersicht zur Orientierung. Die Zuteilung im Einzelfall trifft die Behörde."
      ),
      "Geben Sie den wahren Zweck an. Wer als Tourist einreist und dann eine Maschine installiert, riskiert eine Busse und ein Einreiseverbot. Das **Business Visum** verlangt ein Einladungsschreiben und eine Visitenkarte; die Gebühr steht in einer eigenen Tabelle auf dem Portal.",
      "Bei Yogalehrer-Ausbildungen über 200 Stunden ist die Lage weniger eindeutig, weil am Ende ein Zertifikat steht. Lassen Sie sich von der Schule schriftlich bestätigen, welches Visum frühere Teilnehmer hatten, und fragen Sie im Zweifel in Bern nach."
    ),
    S("Transitvisum Indien: Umsteigen in Delhi",
      "Ein **Transitvisum** benötigen Sie, sobald Sie den internationalen Bereich verlassen: etwa um Gepäck neu aufzugeben, das Terminal zu wechseln oder im Hotel zu schlafen. Liegen beide Flüge auf einem Ticket und bleibt der Koffer im System, reicht meistens die Bordkarte.",
      "Fragen Sie bei getrennten Buchungen unbedingt die Airline. Viele Reisende nach Nepal oder auf die Malediven bemerken erst am Gate, dass sie ihr Gepäck selbst abholen müssten.",
      "Weil das 30-Tage-Visum nur wenig kostet, ist es oft die entspanntere Lösung. Bei zehn Stunden Aufenthalt schaffen Sie dann sogar einen Ausflug zum Humayun-Mausoleum und zum India Gate. Eine Limousine für acht Stunden kostet ₹2’000, rund 19 Franken."
    ),
    S("EDA Reisehinweise Indien: was Sie wissen sollten",
      "Das Visum erlaubt die Einreise, sagt aber nichts über die Sicherheit einzelner Gebiete. Lesen Sie daher die [Reisehinweise des EDA](" + EDA + "). Ende Dezember 2026 steht dort unter anderem:",
      ol(
        "Von Reisen in den Bundesstaat **Jammu und Kashmir** und in das gesamte Grenzgebiet zu Pakistan wird abgeraten.",
        "Nach **Ladakh** soll man nur fliegen oder über die Strasse von Manali fahren.",
        "Von nächtlichen Überlandfahrten wird abgeraten.",
        "Statt selbst zu fahren, empfiehlt das EDA einen Wagen mit Chauffeurin oder Chauffeur.",
        "Satellitentelefone, Drohnen und GPS-Geräte dürfen nur mit Bewilligung eingeführt werden, auch im Transit.",
        "E-Zigaretten sind verboten."
      ),
      "Nehmen Sie also den Garmin vom letzten Skitourenwochenende aus dem Rucksack. Und notieren Sie die **Helpline EDA**: +41 800 24-7-365, sieben Tage die Woche, auch nachts."
    ),
    S("Visum abgelehnt oder zu spät dran: Lösungen",
      h3("Weniger als vier Tage bis zum Flug"),
      "Online geht dann nichts mehr. Rufen Sie die Airline an und verschieben Sie, bevor der Tarif verfällt. Ein Papiervisum dauert laut VFS drei bis fünf Arbeitstage und ist deshalb selten schneller.",
      h3("Status bleibt auf «Under Process»"),
      "Schauen Sie in den Spamordner. Häufig wartet dort die Bitte um ein besseres Foto. Nach fünf Arbeitstagen schreiben Sie dem Helpdesk des Portals und nennen Antrags- und Passnummer.",
      h3("Absage"),
      "Gründe werden kaum genannt. Vergleichen Sie jeden Buchstaben mit dem Pass, korrigieren Sie das Foto und reichen Sie neu ein. Die Gebühr zahlen Sie dabei ein zweites Mal.",
      h3("Aufenthalt überschritten"),
      "Wer länger bleibt als erlaubt, braucht vor dem Abflug eine Ausreisebewilligung der FRRO. Dazu kommen Bussen. Lassen Sie es nicht darauf ankommen."
    ),
    S("Impfungen Indien: was vor der Reise zu klären ist",
      "Für das Visum brauchen Sie **keinen Impfausweis**. Direkt aus der Schweiz kommend, verlangt Indien keine Impfung. Anders sieht es aus, wenn Sie kurz vorher in einem **Gelbfiebergebiet** waren, etwa in Kenia oder Brasilien. Dann muss das gelbe Büchlein mit.",
      "Welche Impfungen sinnvoll sind, bespricht eine Hausärztin oder ein reisemedizinisches Zentrum mit Ihnen. Das Bundesamt für Gesundheit verweist dafür auf **healthytravel.ch**. Diese Punkte kommen in der Beratung häufig zur Sprache:",
      ol(
        "Auffrischung von Starrkrampf, Diphtherie und Kinderlähmung.",
        "Hepatitis A, allenfalls auch Hepatitis B.",
        "Typhus, vor allem bei einfachen Unterkünften.",
        "Tollwut bei langen Aufenthalten oder Reisen mit kleinen Kindern.",
        "Schutz vor Mücken und je nach Region Tabletten gegen Malaria."
      ),
      "Reiseimpfungen bezahlen Sie in der Regel selbst. Fragen Sie Ihre Zusatzversicherung, denn manche übernimmt einen Teil. Weil einzelne Präparate zwei Termine brauchen, sind acht Wochen Vorlauf vernünftig."
    ),
    S("OCI Card und ausländischer Pass in der Schweiz",
      h3("Sie haben eine OCI Card"),
      "Personen mit indischen Wurzeln und einer gültigen **OCI Card** reisen ohne Visum ein. Haben Sie seit der Ausstellung einen neuen Schweizer Pass erhalten, prüfen Sie auf der Seite der Botschaft, ob die Daten nachgeführt werden müssen. Die Ankunftskarte ist für Ausländer trotzdem ein Thema.",
      h3("Sie besitzen zwei Pässe"),
      "Benutzen Sie für Antrag, Flugbuchung und Einreise immer denselben. Ein schweizerisch-italienisches Paar kann also zwei verschiedene Gebührenzeilen haben, muss sich aber nicht verbiegen: Für beide Länder gelten zurzeit gleiche Beträge.",
      h3("Sie leben mit B- oder C-Ausweis hier"),
      "Beantragt wird mit dem Heimatpass. Denken Sie an den Rückweg: Der Schweizer Ausländerausweis muss bei der Heimkehr noch gültig sein, sonst wird das Einchecken in Delhi mühsam.",
      h3("Eltern oder Grosseltern aus Pakistan"),
      "In diesem Fall verweist das Portal auf das reguläre Verfahren. Rechnen Sie mit deutlich längerer Bearbeitung und buchen Sie den Flug erst nach dem Entscheid."
    ),
    S("Indien Einreisebestimmungen: Zoll, Geld und Medikamente",
      "Nach der Passkontrolle folgt der Zoll. Die meisten Feriengäste gehen ohne Halt durch. Wer etwas anzumelden hat, nimmt den roten Ausgang.",
      table(
        ["Mitgebracht", "Was gilt"],
        [
          ["Bargeld", "Noten im Wert von über 5’000 US-Dollar deklarieren"],
          ["Bargeld und Checks zusammen", "Ab 10’000 US-Dollar deklarieren"],
          ["Indische Rupien", "Nicht aus der Schweiz mitbringen, vor Ort beziehen"],
          ["Wein oder Spirituosen", "Bis 2 Liter pro erwachsene Person"],
          ["Medikamente", "Originalpackung und Rezept mitführen"],
          ["Schweizer Sackmesser", "Nur im aufgegebenen Gepäck"],
        ],
        "Für Reisende aus der Schweiz ausgewählt. Den vollständigen Text veröffentlicht der indische Zoll."
      ),
      "Starke Schmerzmittel, Beruhigungsmittel und Präparate gegen ADHS können in Indien unter strengere Regeln fallen. Das EDA rät, sich vor der Abreise bei der Botschaft zu erkundigen. Lassen Sie sich ausserdem von der Arztpraxis eine kurze Bestätigung auf Englisch ausstellen.",
      "Käse und Schokolade als Gastgeschenk sind beliebt. Bei Fleischwaren ist Zurückhaltung klüger: Bündnerfleisch bleibt besser daheim, auch aus Rücksicht auf vegetarische Gastgeber."
    ),
    S("Beispiel: Zeitplan für Herbstferien in Indien",
      "Familie Muster aus Winterthur ist erfunden, ihr Kalender aber realistisch. Vier Personen wollen am **9. Oktober 2027** ab Zürich nach Delhi fliegen.",
      ol(
        "**Mai:** Der Pass des Sohnes läuft im Dezember ab. Die Eltern bestellen gleich einen neuen.",
        "**Juni:** Flug gebucht, erste Beratung wegen der Impfungen.",
        "**11. Juni:** Ab jetzt wäre der Antrag technisch möglich. Die Familie wartet bewusst ab.",
        "**15. September:** Zwei Erwachsene und zwei Kinder, vier Formulare, ein Abend am Küchentisch.",
        "**20. September:** Drei Bewilligungen sind da. Beim jüngsten Kind fehlt ein besseres Foto, es wird nachgereicht.",
        "**7. Oktober:** Ankunftskarten und Gesundheitserklärungen sind ausgefüllt.",
        "**9. Oktober:** Landung kurz vor Mitternacht."
      ),
      "Ein Detail wird leicht übersehen: Die SWISS-Maschine aus Zürich setzt je nach Flugplan sehr spät am Abend auf. Kommt sie verspätet nach Mitternacht an, zählt bereits der nächste Kalendertag. Planen Sie deshalb beim 30-Tage-Visum nie auf den letzten möglichen Tag."
    ),
    S("Checkliste: Unterlagen für die Einreise nach Indien",
      ol(
        "Reisepass mit zwei leeren Seiten.",
        "ETA auf Papier und als Datei.",
        "Bestätigung der e-Arrival Card.",
        "Nachweis der Gesundheitserklärung.",
        "Ticket für die Rück- oder Weiterreise.",
        "Adresse und Telefon der ersten Unterkunft.",
        "Versicherungskarte mit Notfallnummer.",
        "Rezepte für Medikamente, auf Englisch.",
        "Kontakt des Fahrers oder Hotels für die Abholung."
      ),
      "Stecken Sie diese Papiere ins Handgepäck und nicht in den aufgegebenen Koffer. Es klingt banal, wird beim Packen aber leicht vergessen.",
      "Laden Sie zusätzlich alles in einen Ordner auf dem Handy, der ohne Internet funktioniert. Und lassen Sie eine Kopie bei einer Vertrauensperson in der Schweiz."
    ),
    S("Auto mit Fahrer Indien: Preise und Fahrzeuge 2027",
      "Das Visum ist meist der kleinste Posten im Budget. Mehr Gewicht hat die Frage, wie Sie nach der Landung weiterkommen. Diese Liste zeigt, was ein **Auto mit Fahrer in Indien** kostet, vom Paar bis zum Verein.",
      fleetTable("de", [3, 10], "Gilt für das ganze Fahrzeug. Fahrer, Treibstoff und 250 Kilometer pro Tag sind drin; Maut, Parkplätze, Staatssteuern und GST nicht. Kurs: 1 Franken = ₹108."),
      "Die Spalte mit drei Tagen passt für Delhi und das Taj Mahal, jene mit zehn Tagen für eine erste Runde bis Jaipur und Jodhpur. Nehmen Sie bei zwei grossen Koffern pro Person lieber eine Klasse höher.",
      "Für die Reservation brauchen Sie das Visum noch nicht. Ankunftsdatum und Flugnummer genügen, die ETA können Sie nachreichen."
    ),
    { photo: img("de/reisende-mit-gepaeck-goindiacab-schild-parkhaus", "Bereit für die Abfahrt", "Zwei Reisende mit Koffern und einem GoIndiaCab-Schild neben einem weissen Auto im Parkhaus"), ...S("Nach dem Visum: Indien Reise ab Delhi planen",
      "Mit der Bewilligung in der Tasche wird es konkret. Die meisten Erstbesucher aus der Schweiz beginnen in Delhi und fahren dann nach Agra und Jaipur. Wer zwei Wochen hat, hängt Rajasthan an.",
      ol(
        "Reisemonat wählen: siehe [Wetter in Indien](/de-ch/indien-wetter-reisezeit).",
        "Strecke festlegen: Vorschläge bietet die [Indien Rundreise](/de-ch/indien-rundreise-mit-fahrer).",
        "Hotels für die ersten zwei Nächte buchen, denn diese Adresse brauchen Sie im Antrag.",
        "Wagen reservieren, sobald die ETA da ist."
      ),
      "Schreiben Sie uns Ankunftszeit und Personenzahl [per WhatsApp](" + WA + "). Eine Limousine mit Fahrer kostet ₹3’250 am Tag, etwa 30 Franken, bei 250 Kilometern. Beim Visum selbst dürfen und können wir nicht helfen: Den Antrag stellt immer die reisende Person."
    ) },
  ],
  faqs: [
    Q("Brauche ich als Schweizer ein Visum für Indien?", "Ja, für jeden Aufenthalt, auch für ein Wochenende. Für Ferien reicht das touristische e-Visa."),
    Q("Was kostet das Visum für Indien in Franken?", "Das e-Visa für 30 Tage kostet umgerechnet etwa 9 Franken von April bis Juni und 22 Franken in den übrigen Monaten, inklusive 3 % Spesen."),
    Q("Was kostet ein Auto mit Fahrer in Indien 2027?", "Ab 30 Franken pro Tag für die Limousine und 42 Franken für den Innova Crysta, jeweils für das ganze Auto mit 250 Kilometern. Maut, Parkplätze und Steuern kommen dazu."),
    Q("Wo beantrage ich das e-Visa für Indien?", "Nur auf indianvisaonline.gov.in, dem Portal der indischen Regierung. Andere Seiten sind private Vermittler."),
    Q("Wie lange dauert die Bewilligung?", "Oft zwei bis vier Tage. Eine Garantie gibt es nicht, planen Sie deshalb drei Wochen ein."),
    Q("Wie früh kann ich den Antrag stellen?", "Frühestens 120 Tage und spätestens vier Tage vor der geplanten Ankunft."),
    Q("Muss ich zur indischen Botschaft nach Bern?", "Für das e-Visa nicht. Papiervisa laufen über VFS Global an der Weststrasse 2 in Bern."),
    Q("Was trage ich bei «Place of birth» ein?", "Ihren tatsächlichen Geburtsort. Der Heimatort im Schweizer Pass ist nicht gemeint."),
    Q("Reicht die Identitätskarte für Indien?", "Nein. Verlangt wird ein Pass mit sechs Monaten Restgültigkeit und zwei leeren Seiten."),
    Q("Kann ich das Visum mit TWINT bezahlen?", "Nein. Nutzen Sie eine Kreditkarte, die für Zahlungen im Ausland freigeschaltet ist."),
    Q("Ist die e-Arrival Card dasselbe wie das Visum?", "Nein. Sie ist eine kostenlose Anmeldung in den letzten 72 Stunden vor der Landung und kommt zusätzlich dazu."),
    Q("Darf ich mit dem e-Visa über Land einreisen?", "Nur an ausgewählten Übergängen. Klären Sie das vorher mit der indischen Botschaft oder dem Bureau of Immigration."),
    Q("Kann ich das 30-Tage-Visum verlängern?", "Grundsätzlich nicht. Wer länger bleiben will, beantragt von Anfang an das Jahresvisum."),
    Q("Müssen Babys und Kinder ein Visum haben?", "Ja, vom Säugling an, mit eigenem Pass und voller Gebühr."),
    Q("Gilt für Liechtensteiner dasselbe?", "Ja. In der amtlichen Tabelle stehen für Liechtenstein dieselben Beträge: 10, 25, 40 und 200 US-Dollar."),
    Q("Hilft Go India Cab beim Visum?", "Nein, den Antrag stellen Sie selbst. Wir übernehmen Abholung, Auto und Fahrer in Indien."),
  ],
}
