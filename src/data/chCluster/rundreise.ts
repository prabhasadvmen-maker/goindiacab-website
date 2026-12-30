import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { DE_HUB as HUB, Q, S, WA, img, type ChPage } from "./shared"

// Prices: rate card, 1 CHF = ₹108 (December 2026). Keywords: Google Keyword Planner, Switzerland, December 2026.
export const rundreiseCh: ChPage = {
  slug: "indien-rundreise-mit-fahrer",
  navTitle: "Indien Rundreise mit Fahrer",
  navNote: "Reiserouten für 10 Tage, 2 und 3 Wochen durch Delhi, Agra und Rajasthan mit Preisen in Franken",
  metaTitle: "Indien Rundreise 2027: Taxi mit Fahrer, Route und Preise",
  metaDescription: "Indien Rundreise 2027 im Taxi: Routen für 10 Tage, 2 und 3 Wochen durch Rajasthan, Agra und Delhi. Mit Fahrzeugliste, Karte und Preisen in Franken.",
  h1: "Indien Rundreise 2027",
  h1Tagline: "Privates Taxi mit Fahrer",
  h1Stacked: true,
  primaryKeyword: "indien rundreise",
  ctaHeading: "Offerte für Ihre Indien Rundreise anfordern",
  intro: "Eine **Indien Rundreise mit Fahrer** führt in zwei Wochen von Delhi zum Taj Mahal und weiter nach Jaipur, Jodhpur und Udaipur. Der private Wagen kostet dafür rund **421 Franken**, nicht pro Person, sondern für alle zusammen. Unten finden Sie drei fertige Reiserouten mit Kilometern, dazu die Orte, die sich lohnen, und jene, die Sie getrost auslassen können.",
  quick: {
    q: "Welche Route eignet sich für eine Indien Rundreise?",
    a: "Für den ersten Besuch passt **Delhi – Agra – Jaipur – Pushkar – Jodhpur – Udaipur – Bundi – Ranthambore – Delhi**. Dafür brauchen Sie 14 Tage und fahren rund 1’900 Kilometer. In zehn Tagen reicht es bis Udaipur, in drei Wochen kommen Bikaner und die Wüste bei Jaisalmer dazu.",
  },
  hero: img("de/rajasthan-rundreise-innova-crysta-fahrer-gaeste", "Unterwegs mit Fahrer und Innova Crysta", "Ausländische Gäste und ihr Fahrer stehen vor einem weissen Innova Crysta auf einer Rundreise durch Rajasthan"),
  sections: [
    S("Indien Reiserouten im Vergleich: 10, 14 oder 21 Tage",
      table(
        ["Dauer", "Strecke", "Kilometer", "Limousine"],
        [
          ["10 Tage", "Delhi, Agra, Jaipur, Jodhpur, Udaipur, Rückflug", "ca. 1’000", "ab 301 CHF"],
          ["14 Tage", "Dazu Pushkar, Bundi, Ranthambore, zurück nach Delhi", "ca. 1’900", "421 CHF"],
          ["21 Tage", "Dazu Mandawa, Bikaner und Jaisalmer", "ca. 2’700", "632 CHF"],
        ],
        "Preis für das ganze Auto mit Fahrer und Treibstoff. Maut, Parkplätze, Abgaben der Bundesstaaten und GST kommen dazu."
      ),
      "Welche Variante passt, entscheidet weniger das Budget als die Geduld. Rechnen Sie in Indien mit **45 bis 55 Kilometern pro Stunde**. Was auf der Karte wie Zürich–Bern aussieht, dauert gern doppelt so lang.",
      "Alle drei Routen beginnen in Delhi, weil dort der Direktflug aus Zürich landet. Sie lassen sich kürzen, verlängern und umdrehen. Keine davon ist ein Paket mit fixem Datum."
    ),
    S("Indien Rundreise 2 Wochen: Reiseroute Tag für Tag",
      table(
        ["Tag", "Etappe", "Distanz"],
        [
          ["1", "Landung in Delhi, Transfer ins Hotel", "15 km"],
          ["2", "Delhi: Humayun-Mausoleum, Altstadt, India Gate", "Stadt"],
          ["3", "Delhi – Agra", "230 km"],
          ["4", "Taj Mahal, dann Fatehpur Sikri und Jaipur", "250 km"],
          ["5", "Jaipur mit Amber Fort", "Stadt"],
          ["6", "Jaipur – Pushkar", "150 km"],
          ["7", "Pushkar – Jodhpur", "190 km"],
          ["8", "Jodhpur", "Stadt"],
          ["9", "Jodhpur – Ranakpur – Udaipur", "265 km"],
          ["10", "Udaipur", "Stadt"],
          ["11", "Udaipur – Chittorgarh – Bundi", "270 km"],
          ["12", "Bundi – Ranthambore", "130 km"],
          ["13", "Safari am Morgen, dann Delhi", "390 km"],
          ["14", "Reserve und Heimflug", "15 km"],
        ],
        "Distanzen gerundet. Der freie letzte Tag ist Absicht: Er fängt Pannen, Nebel und Müdigkeit auf."
      ),
      "Diese **Indien Reiseroute für 2 Wochen** hat nur zwei wirklich lange Fahrtage, den elften und den dreizehnten. Fällt Ihnen das zu schwer, streichen Sie Bundi und fahren in zwei Etappen über Ajmer zurück.",
      "Freitag ist beim Taj Mahal Ruhetag. Fällt Tag 4 auf einen Freitag, tauschen Sie einfach: zuerst Jaipur, dann Agra. Der Fahrer kennt beide Richtungen."
    ),
    S("Indien Rundreise 3 Wochen: mit Bikaner und Jaisalmer",
      "Drei Wochen sind das schönste Mass. Sie sehen die Wüste, ohne jeden zweiten Morgen den Koffer zu schliessen. So verteilen sich die Nächte:",
      ol(
        "**Delhi, 2 Nächte:** ankommen, ausschlafen, erste Besichtigungen.",
        "**Mandawa, 1 Nacht:** bemalte Kaufmannshäuser in der Region Shekhawati, 260 Kilometer ab Delhi.",
        "**Bikaner, 1 Nacht:** Junagarh Fort und Süssigkeitenläden, 190 Kilometer.",
        "**Jaisalmer, 3 Nächte:** Festung, Havelis und Dünen, 330 Kilometer ab Bikaner.",
        "**Jodhpur, 2 Nächte:** 285 Kilometer durch flaches Land.",
        "**Udaipur, 3 Nächte:** über Ranakpur, 265 Kilometer.",
        "**Bundi, 1 Nacht:** Stufenbrunnen und ein Palast voller Wandmalereien.",
        "**Ranthambore, 2 Nächte:** zwei Chancen auf Tiger.",
        "**Jaipur, 2 Nächte:** 160 Kilometer, viel zu sehen, viel zu kaufen.",
        "**Agra, 1 Nacht:** das Taj Mahal als Schlusspunkt.",
        "**Delhi, 2 Nächte:** letzte Einkäufe, Heimflug."
      ),
      "Den Höhepunkt an den Schluss zu setzen, ist kein Zufall. Wer das Taj Mahal am dritten Tag sieht, vergleicht danach alles damit. Am achtzehnten Tag wissen Sie, wie viel Handwerk in diesem Bau steckt.",
      "Der Wagen kostet für 21 Tage 632 Franken als Limousine, 778 Franken als Ertiga und 875 Franken als Innova Crysta."
    ),
    S("10 Tage Indien: Delhi, Agra und Rajasthan",
      "Zehn Tage reichen, wenn Sie in Udaipur aufhören und nach Delhi zurückfliegen. Der Inlandflug dauert etwa anderthalb Stunden und spart gut 660 Kilometer Strasse.",
      ol(
        "Tag 1 und 2: Delhi.",
        "Tag 3: Fahrt nach Agra, abends Mehtab Bagh am Flussufer.",
        "Tag 4: Sonnenaufgang am Taj Mahal, Fahrt nach Jaipur.",
        "Tag 5: Jaipur.",
        "Tag 6: Jodhpur, rund 340 Kilometer.",
        "Tag 7: Mehrangarh am Morgen, Nachmittag frei.",
        "Tag 8: Ranakpur und Udaipur.",
        "Tag 9: Udaipur mit Bootsfahrt.",
        "Tag 10: Flug nach Delhi und Anschluss nach Zürich."
      ),
      "Lassen Sie zwischen Inland- und Heimflug mindestens fünf Stunden, besser eine Nacht. Bei getrennten Tickets wartet niemand auf Sie.",
      "Das Auto muss ohne Gäste nach Delhi zurück. Diese Leerfahrt steht als eigene Zeile in der Offerte, damit Sie Flug und Rückfahrt sauber vergleichen können."
    ),
    S("Indien Rundreise 2027 Preise: Auto mit Fahrer für 2 und 3 Wochen",
      fleetTable("de", [14, 21], "Preis für das ganze Fahrzeug bei 250 Kilometern pro Tag plus ₹500 Fahrerpauschale, 1 Franken zu ₹108. Maut, Parkplätze, Steuern der Bundesstaaten und GST separat."),
      "Verrechnet werden 14 mal 250, also 3’500 Kilometer. Die Route selbst braucht nur rund 1’900. Es bleiben daher reichlich Kilometer für Abstecher, Restaurants und Umwege, ohne dass die Rechnung steigt.",
      "Warum dann nicht weniger bezahlen? Weil Wagen und Fahrer auch an Ihrem freien Tag in Udaipur für Sie reserviert sind. Dieses Mindestmass gilt in ganz Indien und ist kein Zuschlag für Touristen.",
      "Bei der Buchung zahlen Sie 15 Prozent an, den Rest gemäss Offerte während der Reise. Zu zweit im Doppelzimmer landen viele Paare mit Hotels, Essen und Eintritten bei 1’300 bis 2’000 Franken pro Person, Flug nicht mitgezählt."
    ),
    S("Indien Karte: Distanzen und Fahrzeiten",
      table(
        ["Strecke", "Kilometer", "Fahrzeit"],
        [
          ["Delhi – Agra", "230", "3½ bis 4 h"],
          ["Agra – Jaipur", "240", "4½ bis 5 h"],
          ["Jaipur – Pushkar", "150", "3 h"],
          ["Jaipur – Jodhpur", "340", "6 bis 7 h"],
          ["Jodhpur – Jaisalmer", "285", "5 h"],
          ["Jodhpur – Udaipur", "250", "5 h"],
          ["Udaipur – Bundi", "270", "5 bis 6 h"],
          ["Jaipur – Ranthambore", "160", "3½ h"],
          ["Jaipur – Delhi", "280", "5 h"],
        ],
        "Reine Fahrzeit ohne Mittagspause. In der Nebelzeit und während des Monsuns braucht es Reserve."
      ),
      "Wer die **Indien Karte** zum ersten Mal vor sich hat, unterschätzt das Land. Rajasthan allein ist gut achtmal so gross wie die Schweiz. Von Jaisalmer bis Varanasi ist es weiter als von Genf nach Kopenhagen.",
      "Markieren Sie deshalb zuerst die zwei Orte, die Sie auf keinen Fall verpassen wollen. Alles dazwischen ergibt sich aus der Strasse. Varanasi, Goa und Ladakh gehören bei zwei Wochen nicht auf dieselbe Karte."
    ),
    { photo: img("jp/friends-humayun-tomb", "Humayun-Mausoleum in Delhi", "Sechs Reisende am Wasserbecken vor dem Humayun-Mausoleum in Delhi"), ...S("Delhi Sehenswürdigkeiten für den ersten Reisetag",
      "Nach dem Nachtflug hilft ein ruhiger Einstieg. Das **Humayun-Mausoleum** liegt in einem grossen Garten und öffnet früh. Es entstand rund siebzig Jahre vor dem Taj Mahal und zeigt, woher dessen Form kommt.",
      "Mittags wird es in **Chandni Chowk** laut. Steigen Sie in eine Fahrradrikscha, halten Sie die Tasche vor dem Bauch und lassen Sie sich zum Gewürzmarkt bringen. Eine Stunde genügt, um zu verstehen, was Stadt in Indien heisst.",
      "Den Abend beschliessen Sie am **India Gate**, wo Familien picknicken und Kinder Seifenblasen verkaufen. Museum, Moschee und Qutub Minar heben Sie sich für die Rückkehr auf.",
      "Montags sind einige Häuser geschlossen, darunter das Rote Fort und der Lotustempel. Legen Sie Ihre Besichtigungen entsprechend."
    ) },
    { photo: img("ch/reisegruppe-khas-mahal-agra-fort", "Marmorpavillon im Roten Fort von Agra", "Fünf Freunde sitzen vor einem weissen Marmorpavillon mit geschwungenen Bögen im Agra Fort"), ...S("Agra Indien: Taj Mahal, Agra Fort und Mehtab Bagh",
      "Das **Taj Mahal** ist der Ort, an dem auch abgeklärte Reisende still werden. Der Eintritt beträgt für ausländische Gäste ₹1’100, der Zugang zum Grabraum weitere ₹200. Zusammen sind das etwa 12 Franken. Kinder unter 15 Jahren zahlen nichts.",
      "Weniger bekannt ist, wie eng das **Agra Fort** mit dem Grabmal verbunden ist. Shah Jahan, der das Taj Mahal für seine verstorbene Frau errichten liess, wurde später von seinem eigenen Sohn hier festgehalten. Von den weissen Pavillons blickte er bis zum Tod auf die Kuppel.",
      "Der dritte Ort heisst **Mehtab Bagh** und liegt gegenüber am anderen Ufer. Eine Stunde vor Sonnenuntergang sehen Sie das Mausoleum von hinten, ohne Schlange und ohne Gedränge.",
      "Kaufen Sie die Billette online und nehmen Sie nur Wasser, Handy und Portemonnaie mit. Grosse Rucksäcke, Stative und Esswaren bleiben beim Fahrer im Auto."
    ) },
    { photo: img("fr/voyageurs-porte-city-palace-jaipur", "Palasttor in Jaipur", "Drei Reisende zwischen zwei Palastwächtern mit roten Turbanen vor einem grossen Holztor in Jaipur"), ...S("Jaipur Indien: Sehenswürdigkeiten in der rosa Stadt",
      "**Jaipur** wurde 1727 am Reissbrett entworfen, mit breiten Achsen und neun Quartieren. Für einen Ort dieses Alters ist das erstaunlich geordnet, zumindest auf dem Plan.",
      ol(
        "**Amber Fort:** Seien Sie um acht Uhr da. Der Aufstieg zu Fuss dauert fünfzehn Minuten; Jeeps fahren ebenfalls hinauf.",
        "**Hawa Mahal:** Die Fassade mit den 953 kleinen Fenstern fotografiert man am besten vom Café gegenüber.",
        "**Stadtpalast:** Im Innenhof mit den vier bemalten Toren steht jede Jahreszeit für sich.",
        "**Jantar Mantar:** Eine riesige Sonnenuhr misst die Zeit auf zwei Sekunden genau. Uhrenfreunde bleiben hier länger als geplant.",
        "**Nahargarh:** Festung über der Stadt, ideal für den Abend."
      ),
      "Auf Ritte zum Amber Fort mit Elefanten verzichten wir in unseren Vorschlägen. Die Tiere tragen den ganzen Tag schwere Lasten auf heissem Pflaster.",
      "Im Basar gilt: lächeln, die Hälfte bieten, weitergehen. Für Edelsteine und teure Teppiche braucht es Fachwissen. Wer keines hat, kauft lieber ein Tuch."
    ) },
    { photo: img("uae/visitor-with-decorated-camel-rajasthan", "Begegnung mit einem geschmückten Kamel", "Lachender Reisender mit Sonnenbrille neben einem bunt geschmückten Kamel in Rajasthan"), ...S("Pushkar: Pilgerstadt, See und Kamelmarkt",
      "**Pushkar** ist klein, staubig und wunderbar langsam. Rund um den See führen 52 Treppenanlagen ins Wasser, dahinter stehen Hunderte Tempel. Einer davon ist Brahma geweiht, was in Indien selten vorkommt.",
      "Fleisch, Eier und Alkohol werden im Ort nicht serviert. Dafür gibt es gute Falafel, denn seit Jahrzehnten kommen Rucksackreisende vorbei und haben Spuren auf den Speisekarten hinterlassen.",
      "Am Ufer drücken Ihnen Männer manchmal eine Blume in die Hand und bitten danach um eine grosse Spende. Danken Sie, geben Sie die Blume zurück und gehen Sie weiter. Ein ernst gemeintes Gebet kostet, was Sie geben möchten.",
      "Im Herbst findet der **Kamelmarkt** statt. Züchter aus ganz Rajasthan lagern dann in den Dünen. Zimmer sind in dieser Woche um ein Vielfaches teurer und müssen Monate im Voraus reserviert werden."
    ) },
    { photo: img("fr/couple-maison-bleue-jodhpur", "Blau gestrichenes Haus in der Altstadt", "Reisepaar vor einem leuchtend blau gestrichenen Haus in der Altstadt von Jodhpur"), ...S("Jodhpur: Mehrangarh Fort und die blaue Altstadt",
      "Schon zwanzig Kilometer vor **Jodhpur** taucht die Festung am Horizont auf. **Mehrangarh** steht auf einem Felsen, 120 Meter über den Dächern, und gehört bis heute der Fürstenfamilie. Der Audioguide auf Deutsch ist im Eintritt für ausländische Gäste meist inbegriffen und ausgezeichnet gemacht.",
      "Unterhalb beginnt das Quartier Brahmpuri mit seinen blau gestrichenen Häusern. Warum blau? Man erzählt von Priesterkasten, von Kühlung und von Termitenschutz. Wahrscheinlich stimmt von allem etwas.",
      "Nehmen Sie sich für die Gassen einen halben Tag ohne Ziel. Der Wagen kommt dort nicht hinein; der Fahrer setzt Sie am Uhrturm ab und wartet, bis Sie anrufen.",
      "Im Sardar Market kaufen Einheimische Gewürze, Tee und Kochtöpfe. Probieren Sie **Makhaniya Lassi**, ein dickes Joghurtgetränk mit Safran und Butter. Danach entfällt das Abendessen."
    ) },
    { photo: img("uae/travellers-palace-garden-selfie-rajasthan", "Pause im Palastgarten", "Reisende machen ein Selbstporträt in einem gepflegten Palastgarten in Rajasthan"), ...S("Udaipur: Stadtpalast, Pichola-See und Ranakpur",
      "**Udaipur** erinnert manche Gäste an ein Tessiner Seedorf, nur mit Palästen. Der Stadtpalast wuchs über vier Jahrhunderte entlang des Pichola-Sees und besteht aus elf ineinander verschachtelten Gebäuden.",
      "Buchen Sie die Bootsfahrt am späten Nachmittag. Dann liegt die weisse Fassade in der tiefen Sonne. Im Wasser liegt der frühere Sommerpalast, heute ein Luxushotel, das nur Hausgäste betreten.",
      "Auf dem Weg von Jodhpur lohnt **Ranakpur**. Der Jain-Tempel aus hellem Marmor stammt aus dem 15. Jahrhundert, und keine seiner Säulen gleicht der anderen. Für Besucher anderer Religionen ist er erst ab Mittag offen. Leder muss draussen bleiben, auch der Gürtel.",
      "Planen Sie in Udaipur mindestens einen Tag ohne Programm. Kochkurs, Miniaturmalerei oder einfach ein Buch auf der Dachterrasse: Nach zehn Tagen Eindrücken tut das gut."
    ) },
    S("Jaisalmer: goldene Festung und Wüste Thar",
      "Ganz im Westen liegt **Jaisalmer**, die Stadt aus gelbem Sandstein. In der Festung wohnen noch immer mehrere tausend Menschen, mit Läden, Tempeln und Wäscheleinen. Abends leuchtet die Mauer, als hätte jemand Licht darunter gelegt.",
      "Schlafen Sie besser unterhalb statt innerhalb der Festung. Das Abwasser der vielen Hotels hat den Untergrund aufgeweicht, und mehrere Bastionen sind bereits eingestürzt.",
      "Für die **Dünen** gibt es zwei Möglichkeiten. In Sam erwarten Sie Lautsprecher, Quads und Zeltcamps in Reihen. Ruhiger ist die Gegend um Khuri. Eine Stunde auf dem Kamel genügt den meisten Hüften.",
      "Beachten Sie die Grenze: Das EDA rät von Reisen in das ganze Grenzgebiet zu Pakistan ab, und Jaisalmer liegt weit im Westen. Lesen Sie die Reisehinweise kurz vor der Abfahrt und fragen Sie Ihre Versicherung, wie sie dieses Gebiet behandelt. Wer unsicher ist, ersetzt die Stadt durch Bundi und zwei zusätzliche Tage in Udaipur."
    ),
    S("Ranthambore: Tiger Safari auf der Indien Rundreise",
      "Der Nationalpark **Ranthambore** liegt praktisch zwischen Jaipur und Agra. In den trockenen Monaten kommen die Tiger zu den Seen, zuweilen mitten am Tag. Eine Garantie gibt es nicht, und wer sie verspricht, verkauft Ihnen etwas anderes.",
      ol(
        "Reservieren Sie, sobald die Reisedaten feststehen. Das Kontingent ist begrenzt.",
        "Wählen Sie den **Gypsy** mit sechs Plätzen, falls verfügbar. Der grosse Canter fasst zwanzig Personen.",
        "Buchen Sie zwei Ausfahrten statt einer.",
        "Der Name auf der Reservation muss zum Pass passen.",
        "Morgens im Winter braucht es Mütze und Daunenjacke, denn die Wagen sind offen."
      ),
      "Von Juli bis September sind die Kernzonen in der Regel geschlossen. Safari und Parkgebühr bezahlen Sie direkt beim Forstamt oder über das Hotel, sie sind nicht Teil des Autopreises.",
      "Ohne Tiger war es kein verlorener Morgen. Krokodile, Sambarhirsche, Eisvögel und eine tausendjährige Burg mitten im Park gehören zum Bild."
    ),
    S("Bundi und Chittorgarh: Rajasthan abseits der Busse",
      "In **Bundi** hält kaum ein Reisecar. Genau darum lohnt es sich. Über dem Ort klebt ein Palast am Hang, den der Schriftsteller Rudyard Kipling eher Kobolden als Menschen zuschrieb. Die türkisfarbenen Wandbilder im Inneren gehören zum Feinsten, was Rajasthan zu bieten hat.",
      "Dazu kommen Dutzende **Stufenbrunnen**. Der schönste, Raniji ki Baori, liegt mitten im Zentrum und führt 46 Meter in die Tiefe.",
      "**Chittorgarh** auf dem Weg dorthin ist die grösste Festungsanlage Indiens. Sie zieht sich über einen fünf Kilometer langen Tafelberg. Mit dem Auto fahren Sie oben von Tempel zu Tempel und steigen für den Siegesturm aus.",
      "Beide Orte haben einfache, herzliche Unterkünfte in alten Familienhäusern. Fünfsternkomfort suchen Sie hier vergeblich, Gespräche beim Abendessen nicht."
    ),
    { photo: img("ch/gaeste-turban-tanz-rajasthan", "Empfang mit Turban und Tanz", "Eine Frau und ein Mann mit bunten Turbanen und Blumenketten neben einer Tänzerin im gelben Kleid"), ...S("Rajasthan Reise: Musik, Handwerk und Gastfreundschaft",
      "Monumente bleiben auf Fotos, Begegnungen im Gedächtnis. In vielen Havelis empfängt man Gäste mit Stirnpunkt, Blumenkette und Turban. Abends spielen Musiker aus Wüstenfamilien, die ihre Lieder seit Generationen weitergeben.",
      ol(
        "**Blockdruck in Bagru oder Sanganer:** Stempel aus Holz, Farbe aus Indigo, eine Stunde Mitmachen.",
        "**Töpfer bei Jodhpur:** in den Bishnoi-Dörfern, wo Gazellen als heilig gelten.",
        "**Puppenspiel in Udaipur:** kurz, farbig und auch für Kinder verständlich.",
        "**Kochen bei einer Familie:** Linsen, Brot aus Hirse und die Einsicht, wie viel Butter hineingehört."
      ),
      "Fragen Sie den Fahrer, bei wem das Geld ankommt. Ein Besuch in einer Werkstatt ist schön, eine Verkaufsshow mit Tee und Türsteher weniger. Sie dürfen jederzeit Nein sagen; Umwege über Läden sind bei uns nicht vorgesehen."
    ) },
    S("Privatreise Indien: was der Fahrer macht und was nicht",
      "Bei einer **Privatreise** haben Sie denselben Fahrer von Anfang bis Ende. Nach drei Tagen weiss er, wer vorne sitzen möchte und wann der erste Kaffee fällig ist.",
      table(
        ["Der Fahrer", "Sie selbst"],
        [
          ["Fährt, tankt und wäscht den Wagen", "Buchen die Hotels"],
          ["Kennt Raststätten mit sauberen WCs", "Kaufen Eintritte"],
          ["Setzt Sie am Eingang ab und holt Sie dort", "Bestimmen Startzeit und Pausen"],
          ["Spricht einfaches Englisch", "Nehmen bei Bedarf einen Guide dazu"],
          ["Organisiert sein eigenes Zimmer", "Geben Trinkgeld nach Zufriedenheit"],
        ]
      ),
      "In den Monumenten begleitet er Sie nicht, dafür sind lizenzierte Guides da. In Jaipur und Agra finden sich auch deutschsprachige; fragen Sie früh.",
      "Lange Tage enden bei uns vor der Dunkelheit. Das deckt sich mit dem Rat des EDA, nachts keine Überlandfahrten zu unternehmen. Wenn Sie Allergien, Reisekrankheit oder Rückenschmerzen haben, sagen Sie es gleich am ersten Morgen."
    ),
    S("Indien Rundreise individuell oder organisiert buchen?",
      h3("Individuell mit Fahrer"),
      "Sie wählen Hotels und Tempo selbst und bezahlen nur, was Sie nutzen. Das verlangt ein paar Abende Vorbereitung und etwas Englisch.",
      h3("Organisiert über ein Schweizer Reisebüro"),
      "Flug, Hotels und Führungen kommen aus einer Hand, und es gilt das Schweizer Pauschalreisegesetz mit Kundengeldabsicherung. Dafür bezahlen Sie deutlich mehr. Unsere Fahrten sind keine Pauschalreise und fallen nicht darunter.",
      h3("Mit dem Zug"),
      "Für Delhi–Agra ist die Bahn schnell. In Rajasthan wird es mühsamer, weil Bahnhöfe ausserhalb liegen und Billette früh weg sind.",
      "Reisen Sie zu acht oder mehr, verändert sich die Rechnung noch einmal. Dann lesen Sie besser den Ratgeber zur [Gruppenreise in Indien](/de-ch/gruppenreise-indien)."
    ),
    S("Südindien, Kerala oder Goa an die Rundreise anhängen",
      table(
        ["Ziel", "Ab Delhi", "Empfohlene Zeit"],
        [
          ["Kerala", "Flug nach Kochi, gut 3 h", "5 bis 7 Tage"],
          ["Goa", "Flug, etwa 2½ h", "4 Tage"],
          ["Varanasi", "Flug, etwa 1½ h", "2 Tage"],
          ["Rishikesh", "Auto, etwa 5 bis 6 h", "2 bis 3 Tage"],
        ]
      ),
      "**Kerala** wirkt nach Rajasthan wie ein anderes Land: grün, feucht, gemächlich. Hausboote bei Alappuzha und Teegärten in Munnar stehen auf fast jeder Wunschliste. Für den Süden buchen Sie vor Ort einen eigenen Wagen, denn eine Fahrt ab Delhi wäre sinnlos.",
      "**Goa** eignet sich zum Ausruhen vor dem Rückflug. Zwischen Juni und September sind allerdings viele Strandlokale zu, und das Baden ist gefährlich.",
      "Seit Ende Oktober 2026 fliegt SWISS auch ab Bengaluru nach Zürich. Eine Reise kann also im Norden beginnen und im Süden enden, ohne dass Sie nach Delhi zurückmüssen."
    ),
    S("Hotels auf der Rundreise: Haveli, Palast oder Zeltcamp",
      "Eine **Haveli** ist das ehemalige Haus einer Kaufmannsfamilie, mit Innenhof, dicken Mauern und wenigen Zimmern. Für 60 bis 120 Franken pro Doppelzimmer finden Sie in Jodhpur oder Udaipur Häuser, an die Sie sich lange erinnern.",
      ol(
        "Fragen Sie nach einem Zimmer weg von der Strasse. Hupen gehört zum indischen Alltag.",
        "Prüfen Sie, ob das Haus einen Lift hat. Steile Treppen sind in Havelis normal.",
        "Im Dezember und Januar sind alte Gemäuer kühl. Eine zweite Decke oder ein kleiner Ofen hilft.",
        "Klären Sie, ob der Wagen bis vor die Tür fahren kann.",
        "Lesen Sie Bewertungen der letzten drei Monate, nicht die Gesamtnote."
      ),
      "Buchen Sie direkt oder über ein Portal, bei dem Sie kostenlos stornieren können. Bestellen Sie das Frühstück mit, denn früh am Morgen haben Cafés noch zu.",
      "Senden Sie uns die Adressen, sobald alles steht. Daraus wird der Fahrplan, und der Fahrer weiss am Abend, welche Gasse er nehmen muss."
    ),
    S("Beste Reisezeit für eine Rundreise durch Rajasthan",
      "Angenehm ist es von **Oktober bis März**. Tagsüber scheint fast immer die Sonne, abends sitzt man mit Pullover auf der Terrasse. In der zweiten Dezemberhälfte steigen die Zimmerpreise kräftig, dazu kommt im Norden Nebel.",
      "Für die Herbstferien in den meisten Kantonen passt die Route gut, auch wenn das Thermometer Anfang Oktober noch 34 Grad zeigt. Die Sportferien im Februar treffen das beste Wetter überhaupt: trocken, klar und um 25 Grad.",
      "April bis Juni ist Wüstenhitze mit Spitzen über 42 Grad. Dann besichtigen Sie nur zwischen sechs und zehn Uhr. Im Juli und August wird das Land grün, die Strassen sind leer und die Hotels günstig.",
      "Alle Monate mit Temperaturen und Kantonsferien finden Sie im Beitrag [Indien Wetter und Klima](/de-ch/indien-wetter-reisezeit)."
    ),
    S("Indien Highlights: was Sie weglassen dürfen",
      "Jede Rundreise wird besser, wenn etwas gestrichen wird. Diese Empfehlungen sind persönlich und dürfen gern auf Widerspruch stossen:",
      ol(
        "**Agra ohne zweite Nacht:** Nach Taj Mahal und Fort ist das Wesentliche gesehen.",
        "**Nur eine Wüste:** Kamelritt in Jaisalmer oder Pushkar, nicht beides.",
        "**Drei Festungen genügen:** Amber, Mehrangarh und eine nach Wahl.",
        "**Keine Tageswanderung durch Museen:** Das Albert Hall Museum in Jaipur ist von aussen am schönsten.",
        "**Rattentempel in Deshnok:** eindrücklich, aber man geht barfuss."
      ),
      "Bleibt dadurch ein Nachmittag frei, wird er oft zum besten der Reise. Ein Tee beim Schneider, ein Cricketspiel im Park, eine Blaskapelle, die um die Ecke biegt: Das lässt sich nicht planen, nur zulassen."
    ),
    S("Indien Trinkgeld, Bargeld und kleine Ausgaben",
      table(
        ["Situation", "Üblicher Betrag"],
        [
          ["Gepäckträger im Hotel", "₹50 bis ₹100 pro Zimmer"],
          ["Restaurant ohne Servicezuschlag", "5 bis 10 Prozent"],
          ["Schuhwächter am Tempel", "₹10 bis ₹20"],
          ["Guide für einen halben Tag", "₹300 bis ₹500"],
          ["Bootsmann oder Rikschafahrer", "Aufrunden"],
        ],
        "Richtwerte, keine Pflicht."
      ),
      "Hundert Rupien sind nicht einmal ein Franken. Trotzdem fehlt im richtigen Moment immer das Kleingeld. Wechseln Sie grosse Noten im Hotel oder an der Tankstelle.",
      "Karten funktionieren in Hotels und besseren Lokalen. Auf dem Land zählt Bargeld. Ziehen Sie es an Automaten in Bankfilialen und lehnen Sie die Umrechnung in Franken ab, wenn das Gerät danach fragt."
    ),
    S("Indien Reisetipps für lange Fahrtage",
      ol(
        "Starten Sie um acht. Dann sind die Stadtausfahrten noch frei und Sie kommen bei Tageslicht an.",
        "Legen Sie Feuchttücher, Taschentücher und Kleingeld griffbereit auf den Sitz.",
        "Laden Sie die Karte offline herunter, falls das Mobilnetz ausfällt.",
        "Essen Sie unterwegs vegetarisch und frisch gekocht. Ein volles Lokal ist ein gutes Zeichen.",
        "Nehmen Sie weiche Taschen statt Hartschalenkoffer, das hilft im Kofferraum.",
        "Tragen Sie hinten die Gurte und verlangen Sie, dass sie nicht unter dem Polster stecken.",
        "Bitten Sie um langsameres Fahren, sobald Ihnen unwohl ist. Das ist nicht unhöflich."
      ),
      "Ein typischer Reisetag sieht so aus: Frühstück um halb acht, Abfahrt, Teepause nach zwei Stunden, ein Halt an einem Tempel oder Brunnen, Mittagessen, Ankunft gegen drei. Danach bleibt Zeit für einen Spaziergang, bevor die Sonne untergeht."
    ),
    S("Indien Reise buchen: Angaben für Ihre Offerte",
      "Je genauer Ihre Nachricht, desto genauer der Preis. Kopieren Sie diese Punkte in eine [WhatsApp](" + WA + ") oder füllen Sie das Formular auf dieser Seite aus:",
      ol(
        "Ankunft und Abflug mit Datum und Flugnummer.",
        "Anzahl Erwachsene und Kinder, mit Alter.",
        "Zahl der grossen Koffer.",
        "Orte, die sein müssen, und Orte, die sein dürfen.",
        "Gewünschtes Fahrzeug.",
        "Hotels, falls bereits gebucht."
      ),
      "Sie erhalten eine schriftliche Offerte mit Route, Kilometern, Fahrzeug und allen Zuschlägen. Gefällt sie Ihnen, reservieren Sie mit 15 Prozent Anzahlung. Vor der Abreise schicken wir Name und Telefonnummer des Fahrers.",
      "Fehlt noch die Einreisebewilligung, hilft der Beitrag zum [Indien Visum für Schweizer](/de-ch/indien-visum-schweiz). Preise und Fahrzeuge im Überblick zeigt die Hauptseite [Indien mit Fahrer](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Wie viel kostet eine Indien Rundreise mit Fahrer?", "Für 14 Tage kostet die Limousine 421 Franken, der Ertiga 519 und der Innova Crysta 583 Franken, jeweils für das ganze Auto. Maut, Parkplätze und Steuern kommen hinzu."),
    Q("Wie viele Tage braucht man für Rajasthan und Agra?", "Zehn Tage sind das Minimum, vierzehn sind angenehm. Mit Jaisalmer sollten Sie drei Wochen einplanen."),
    Q("Welches Auto passt für eine Indien Rundreise 2027 zu zweit?", "Zu zweit reicht die Limousine für 30 Franken pro Tag. Mit grossen Koffern oder für lange Etappen ist der Innova Crysta für 42 Franken bequemer."),
    Q("Welche Reiseroute ist für zwei Wochen am besten?", "Delhi, Agra, Jaipur, Pushkar, Jodhpur, Udaipur, Bundi, Ranthambore und zurück nach Delhi, zusammen rund 1’900 Kilometer."),
    Q("Wie viele Stunden fährt man pro Tag?", "An Fahrtagen meist drei bis sechs Stunden. Dazwischen liegen Tage ganz ohne Etappe."),
    Q("Bleibt der Fahrer die ganze Rundreise bei uns?", "Ja, im Normalfall von der ersten bis zur letzten Etappe. Nur bei Krankheit oder Panne springt jemand ein."),
    Q("In welcher Sprache verständigen wir uns mit dem Fahrer?", "Auf Englisch, in einfachen Sätzen. Deutschsprachige Guides können Sie in Agra und Jaipur stundenweise buchen."),
    Q("Sind Hotels im Preis enthalten?", "Nein. Sie buchen die Hotels selbst und bleiben dadurch frei in Stil und Budget."),
    Q("Kann die Route unterwegs geändert werden?", "Ja, solange Hotels und Kilometer dazu passen. Mehrkosten nennen wir Ihnen, bevor Sie zustimmen."),
    Q("Ist Jaisalmer sicher?", "Die Stadt wird viel besucht, liegt aber im Westen nahe der pakistanischen Grenzregion. Prüfen Sie vor der Fahrt die aktuellen Reisehinweise des EDA."),
    Q("Welcher Wagen ist für vier Erwachsene richtig?", "Mit grossen Koffern der Innova Crysta. Ein Ertiga genügt bei leichtem Gepäck."),
    Q("Kann die Rundreise in Udaipur enden?", "Ja. Sie fliegen dann nach Delhi oder Mumbai. Die leere Rückfahrt des Wagens wird separat ausgewiesen."),
    Q("Wann soll ich buchen?", "Für die Hauptsaison im Winterhalbjahr rund ein Vierteljahr vorher, über Weihnachten noch früher. In der Nebensaison reichen oft zwei Wochen."),
    Q("Wann ist das Taj Mahal geschlossen?", "Jeden Freitag. Legen Sie die Etappe nach Agra auf einen anderen Tag."),
    Q("Passt Varanasi in eine zweiwöchige Rundreise?", "Nur, wenn Sie dafür Jodhpur oder Udaipur streichen und einen Flug nehmen."),
    Q("Wie viel Trinkgeld erhält der Fahrer?", "Üblich sind ₹300 bis ₹500 pro Tag für den ganzen Wagen, wenn Sie zufrieden waren."),
  ],
}
