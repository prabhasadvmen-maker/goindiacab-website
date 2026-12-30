import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { DE_HUB as HUB, Q, S, WA, img, type ChPage } from "./shared"

// Climate figures: India Meteorological Department normals (mostly 1991–2020), rounded. Keywords: Google Keyword Planner, Switzerland, December 2026.
export const wetterCh: ChPage = {
  slug: "indien-wetter-reisezeit",
  guide: true,
  navTitle: "Indien Wetter und Klima",
  navNote: "Klimatabelle, Monsun, Wetter von Januar bis Dezember und passende Ziele für Schweizer Schulferien",
  metaTitle: "Indien Wetter 2027: beste Reisezeit, Klima, Taxipreise",
  metaDescription: "Indien Wetter und beste Reisezeit 2027: Klimatabelle für Delhi, Goa, Kerala und Rajasthan, Regenzeit, Holi, Diwali und Preise für Taxi mit Fahrer.",
  h1: "Indien Wetter 2027",
  h1Tagline: "Reisezeit und Taxipreise",
  h1Stacked: true,
  primaryKeyword: "indien wetter",
  ctaHeading: "Reisemonat gewählt? Auto mit Fahrer für Indien anfragen",
  intro: "Das **Indien Wetter** ist von November bis März am angenehmsten: sonnig, trocken und in Delhi 19 bis 31 Grad am Tag. Von April bis Juni wird es im Norden über 40 Grad heiss, von Ende Juni bis September bringt der Monsun Regen. Ladakh macht es umgekehrt und hat im Sommer Saison. Diese Seite zeigt Ihnen Monat für Monat, wohin es sich lohnt.",
  quick: {
    q: "Wann ist die beste Reisezeit für Indien?",
    a: "Für Delhi, Agra, Rajasthan, Goa und Kerala sind es die Monate **November bis März**. **Ladakh** und die hohen Bergtäler besuchen Sie von **Juni bis September**. Die Regenzeit dauert in Nordindien ungefähr von **Ende Juni bis Mitte September**. Die grösste Hitze herrscht im **Mai und Juni**.",
  },
  hero: img("uae/visitors-humayuns-tomb-delhi", "Sonniger Tag in Delhi", "Sechs ausländische Gäste in Sommerkleidung vor dem Humayun-Mausoleum in Delhi"),
  sections: [
    S("Indien Klimatabelle: Temperatur und Regen in Delhi",
      table(
        ["Monat", "Tag", "Nacht", "Regen", "Regentage"],
        [
          ["Januar", "19°", "8°", "18 mm", "2"],
          ["Februar", "24°", "11°", "20 mm", "2"],
          ["März", "31°", "15°", "22 mm", "2"],
          ["April", "37°", "21°", "11 mm", "1"],
          ["Mai", "41°", "26°", "31 mm", "3"],
          ["Juni", "41°", "27°", "72 mm", "5"],
          ["Juli", "36°", "27°", "182 mm", "9"],
          ["August", "34°", "26°", "188 mm", "9"],
          ["September", "34°", "24°", "106 mm", "5"],
          ["Oktober", "33°", "20°", "14 mm", "1"],
          ["November", "28°", "14°", "2 mm", "0"],
          ["Dezember", "22°", "8°", "5 mm", "0"],
        ],
        "Mittelwerte der Jahre 1991 bis 2020 nach dem Indischen Wetterdienst, gerundet. Einzelne Tage liegen oft 5 Grad darüber oder darunter."
      ),
      "Diese **Klimatabelle** gilt auch grob für Agra. In einem normalen Jahr fallen in Delhi rund 650 Millimeter Regen, und davon mehr als 80 Prozent zwischen Juni und September. In Zürich verteilt sich eine deutlich grössere Menge auf das ganze Jahr.",
      "Schauen Sie nicht nur auf die Tageswerte. Zwischen Mittag und Morgengrauen liegen im Winter oft 14 Grad. Das ist der Grund, warum erfahrene Gäste im Januar mit Daunenjacke am Taj Mahal stehen und zwei Stunden später im T-Shirt frühstücken."
    ),
    S("Beste Reisezeit: Delhi, Rajasthan, Goa, Kerala und Ladakh",
      table(
        ["Region", "Gut", "Mit Abstrichen", "Eher meiden"],
        [
          ["Delhi, Agra, Jaipur", "Nov, Feb, März", "Okt, Dez, Jan", "Mai, Juni"],
          ["Udaipur, Jodhpur", "Okt bis März", "Aug, Sept", "April bis Juni"],
          ["Varanasi", "Nov bis März", "Okt", "Mai bis Aug"],
          ["Goa", "Nov bis März", "Okt, April", "Juni bis Aug"],
          ["Kerala", "Dez bis März", "Sept bis Nov", "Juni, Juli"],
          ["Shimla, Dharamsala", "April bis Juni, Okt", "Nov, Winter mit Schnee", "Juli, Aug"],
          ["Ladakh", "Juni bis Sept", "Mai, Anfang Okt", "Nov bis April"],
        ]
      ),
      "Indien reicht vom Rand des Himalaya bis fast an den Äquator. **Die eine beste Reisezeit** kann es darum nicht geben. Es findet sich aber in jedem Monat eine Gegend, in der man sich wohlfühlt.",
      "Haben Sie die Ferien schon eingegeben? Dann lesen Sie die Tabelle von rechts nach links: Streichen Sie zuerst, was nicht geht, und wählen Sie aus dem Rest."
    ),
    S("Reisezeit Indien und Schweizer Schulferien",
      table(
        ["Schulferien", "Ungefähr", "Passende Ziele"],
        [
          ["Sportferien", "Ende Januar bis Ende Februar", "Rajasthan, Taj Mahal, Kerala, Goa"],
          ["Frühlingsferien", "Ende März bis Anfang Mai", "Shimla, Dharamsala, Rishikesh"],
          ["Sommerferien", "Juli bis Mitte August", "Ladakh, mit Regenjacke Udaipur"],
          ["Herbstferien", "Ende September bis Ende Oktober", "Delhi, Agra, Jaipur, ab Mitte Oktober ideal"],
          ["Weihnachtsferien", "Zwei Wochen um den Jahreswechsel", "Goa, Kerala, Udaipur"],
        ],
        "Jeder Kanton, teils jede Gemeinde, legt eigene Daten fest. Massgebend ist der Ferienkalender Ihrer Schule."
      ),
      "Basel und Luzern haben im Februar früher frei als Zürich, St. Gallen startet im Herbst später als Bern. Für Indien ist das bedeutsam: Zwischen dem 25. September und dem 20. Oktober fällt die Tagestemperatur kaum, die Luft wird aber spürbar trockener.",
      "Können Sie wählen, nehmen Sie die **Sportferien**. Während alle auf die Piste fahren, blühen in Delhi die Parks, und der Himmel über Rajasthan ist blau."
    ),
    { photo: img("jp/visitor-pool-taj-mahal", "Taj Mahal an einem klaren Tag", "Besucherin vor dem langen Wasserbecken und dem weissen Taj Mahal in Agra"), ...S("Indien Wetter Januar: Nebel im Norden, Sonne im Süden",
      "Im **Januar** ist es in Delhi mit durchschnittlich 19 Grad am Tag und 8 Grad in der Nacht kühler, als viele erwarten. Heizungen fehlen in den meisten Hotels. Fragen Sie nach einem Elektroofen und einer zusätzlichen Decke.",
      "Die eigentliche Schwierigkeit heisst **Nebel**. Er zieht nachts über die Ebene zwischen Delhi, Agra und Varanasi und hält sich manchmal bis zum Mittag. Züge kommen Stunden zu spät, Flüge werden gestrichen. Mit dem Auto starten Sie erst, wenn die Sicht reicht, also oft nach neun Uhr.",
      "Weiter südwestlich sieht es besser aus. Udaipur meldet 25 Grad am Nachmittag und praktisch keinen Regen. In Goa sind es 33, in Kochi 34 Grad. Wer im Januar Wärme sucht, fliegt nach der Landung gleich weiter.",
      "Am 26. Januar feiert Indien den Tag der Republik. Rund um die Parade sind in Delhi Strassen und Metrostationen gesperrt."
    ) },
    { photo: img("uae/travellers-amber-fort-maota-lake-jaipur", "Am Maota-See in Jaipur", "Zwei Reisende am Geländer des Maota-Sees mit dem Amber Fort im Hintergrund"), ...S("Indien Wetter Februar: der schönste Monat in Rajasthan",
      "Der **Februar** ist unser Favorit. Die Nebeltage werden seltener, in Jaipur steigt das Thermometer auf 26 Grad und in Udaipur auf 28. Nachts bleibt es mit 10 bis 12 Grad frisch genug für guten Schlaf.",
      "In Delhi blühen Dahlien und Tulpen, und der Präsidentengarten öffnet meist für einige Wochen. In den Feldern leuchtet der Senf gelb. Fotografinnen kommen wegen des weichen Lichts, Wanderer wegen der klaren Luft.",
      "Ein Jäckchen für den Morgen und Sonnencreme für den Mittag gehören in dieselbe Tasche. Mücken sind kaum unterwegs.",
      "Weil auch andere das wissen, sind gute Hotels in Agra und Jaipur früh voll. Für die Sportferien reservieren Sie am besten im Herbst."
    ) },
    { photo: img("fr/voyageurs-fete-holi-inde", "Farben beim Holi Fest", "Reisende mit farbigem Pulver im Gesicht feiern das Holi Fest in Indien"), ...S("Indien im März: Frühling und Holi Festival 2027",
      "Im **März** wechselt das Land in den Sommer. Zu Monatsbeginn sind es in Delhi angenehme 28, am Ende gut 34 Grad. Der Mittelwert liegt bei 31. Planen Sie Besichtigungen nun am Vormittag.",
      "Das **Holi Festival** findet 2027 am **22. März** statt. Am Vorabend brennen Feuer, am nächsten Morgen fliegt Farbpulver. Tragen Sie alte weisse Kleider, ölen Sie Haut und Haare ein und schützen Sie die Augen mit einer Brille.",
      "Bis in den frühen Nachmittag bleiben Geschäfte und viele Monumente geschlossen, und Autofahrten sind an diesem Tag keine gute Idee. Planen Sie zwei Nächte am selben Ort ein.",
      "Feiern Sie im Hotel oder bei einer Familie. In dichten Strassenfesten kommt es zu Belästigungen, vor allem gegenüber Frauen. Das trübt sonst einen Tag, der eigentlich zu den fröhlichsten des Jahres gehört."
    ) },
    { photo: img("my/travellers-painted-wall-rishikesh", "Unterwegs in Rishikesh", "Reisende vor einer bunt bemalten Wand in Rishikesh am Fuss des Himalaya"), ...S("Indien im April und Mai: Hitze in Delhi, Frische in den Bergen",
      "Im **April** erreicht Delhi 37, im **Mai** 41 Grad. Ein heisser Wind namens Loo weht aus der Wüste. Wer dann das Taj Mahal sehen will, steht um halb sechs auf und ist um neun Uhr wieder im klimatisierten Zimmer.",
      "Oben ist jetzt Hochsaison. **Shimla** meldet im Mai 23 Grad und nur sieben Regentage. In den Teeläden sitzen Familien aus der Ebene, die genau wie Sie der Hitze entfliehen. Am Wochenende stehen die Autos bergauf im Stau; fahren Sie unter der Woche.",
      "**Rishikesh** liegt tief und wird mit 35 bis 39 Grad ebenfalls warm. Der Ganges bleibt kalt, und genau das macht Rafting im April so beliebt.",
      "Für die Frühlingsferien empfehlen wir Familien deshalb: zwei Tage Delhi, dann sofort in die Höhe. Schwimmbad im Hotel und viel Wasser im Auto sind Pflicht."
    ) },
    S("Indien im Juni, Juli und August: Sommerferien planen",
      "Der **Juni** beginnt mit derselben Gluthitze wie der Mai, dazu kommt Feuchtigkeit. Kurz vor dem Monatsende erreichen die ersten Schauer Delhi, und die ganze Stadt atmet auf.",
      "Im **Juli** und **August** ist es mit 34 bis 36 Grad etwas kühler, aber schwül. Im Schnitt regnet es in Delhi an neun Tagen pro Monat, oft als kräftiger Guss von ein bis zwei Stunden. Danach scheint wieder die Sonne auf nasse Strassen.",
      table(
        ["Ziel im Juli", "Tag", "Regentage", "Urteil"],
        [
          ["Leh, Ladakh", "29°", "Sehr wenige", "Hauptsaison"],
          ["Jaisalmer", "38°", "4", "Trocken, aber heiss"],
          ["Udaipur", "32°", "10", "Grün und ruhig"],
          ["Agra", "36°", "10", "Machbar am Morgen"],
          ["Mumbai", "30°", "23", "Sehr nass"],
          ["Goa", "29°", "27", "Baden gefährlich"],
        ]
      ),
      "Der Sommer hat auch gute Seiten. Hotels kosten oft ein Drittel weniger, am Taj Mahal ist Platz, und die Seen von Udaipur füllen sich. Mit flexiblem Programm und Humor funktioniert das gut."
    ),
    S("Monsun Indien: wann beginnt und endet die Regenzeit?",
      table(
        ["Ort", "Beginn", "Ende"],
        [
          ["Kerala", "Um den 1. Juni", "Zweiter Regen bis November"],
          ["Goa und Mumbai", "5. bis 11. Juni", "Anfang Oktober"],
          ["Udaipur und Jaipur", "Ende Juni", "Zweite Septemberhälfte"],
          ["Delhi und Agra", "Ende Juni", "Um den 25. September"],
        ],
        "Übliche Daten. Der Beginn kann sich um eine Woche oder mehr verschieben."
      ),
      "**Monsun** bedeutet nicht Dauerregen. In Rajasthan gibt es selbst im August zwanzig trockene Tage. An der Westküste ist es anders: Mumbai erhält allein im Juli rund 920 Millimeter, also fast so viel wie Bern in einem ganzen Jahr.",
      "Auf der Strasse zählt weniger die Regenmenge als das Wasser, das nicht abfliesst. Unterführungen in Delhi laufen voll, Nebenstrassen werden zu Bächen. Rechnen Sie 20 bis 30 Prozent mehr Fahrzeit und legen Sie Flüge nicht direkt hinter eine lange Etappe.",
      "In Himachal und Uttarakhand kommt es zu Erdrutschen. Auch das EDA warnt vor Überschwemmungen und Schlammlawinen. Berge südlich der Hauptkette meiden Sie im Juli und August am besten ganz."
    ),
    { photo: img("fr/terrasse-vieille-ville-rajasthan", "Dachterrasse in der Altstadt", "Zwei Reisende sitzen auf einer Dachterrasse zwischen Sandsteinhäusern in Rajasthan"), ...S("Indien im September: grün, warm und günstig",
      "Der **September** ist der unterschätzte Monat. Anfangs regnet es noch, ab der Monatsmitte lässt der Monsun nach. Delhi zählt fünf Regentage und 34 Grad, Udaipur sechs und 32.",
      "Die Hügel rund um Udaipur sehen jetzt aus wie im Jura, die Stauseen sind voll, und in den Havelis sind Sie manchmal fast allein. Hotelpreise steigen erst im Oktober.",
      "Zwei Einschränkungen gibt es: In stehenden Pfützen brüten Mücken, und damit steigt das Risiko für Dengue. Lange Ärmel am Abend und ein gutes Schutzmittel gehören dazu. Zudem öffnet der Nationalpark Ranthambore seine Hauptzonen in der Regel erst am 1. Oktober.",
      "Für Berner und Luzerner, deren Herbstferien schon Ende September beginnen, ist Rajasthan eine gute Wahl. In Ladakh neigt sich die Saison dem Ende zu, die Luft ist dort aber kristallklar."
    ) },
    { photo: img("de/reisegruppe-hawa-mahal-jaipur", "Reisende am Hawa Mahal", "Fünf Reisende vor dem Hawa Mahal unter blauem Himmel in Jaipur"), ...S("Indien Wetter Oktober: Herbstferien in Delhi und Agra",
      "Im **Oktober** ist der Regen vorbei, doch der Sommer hält sich. Agra misst im Mittel 35, Jaipur 34 und Delhi 33 Grad. Nachts sind es um die 20 Grad, und auf der Dachterrasse braucht noch niemand eine Jacke.",
      "In der ersten Monatshälfte verlegen Sie Ihre Besichtigungen auf den Morgen und den späten Nachmittag. Danach wird es von Woche zu Woche angenehmer.",
      "Dussehra und Durga Puja sorgen im Oktober für Umzüge und volle Züge. **Diwali**, das Lichterfest, fällt 2027 auf den **29. Oktober**. Die Stadt funkelt, zugleich steigt durch Feuerwerk und Verkehr die Feinstaubbelastung.",
      "Für Familien, die nur im Herbst verreisen können, ist das die beste Gelegenheit des Jahres. Buchen Sie Zimmer mit Klimaanlage und ein Hotel mit Pool, dann passt alles."
    ) },
    { photo: img("fr/voyageuses-fort-amber-jaipur", "Amber Fort in der Trockenzeit", "Zwei Reisende vor dem Amber Fort bei tiefblauem Himmel und trockener Landschaft"), ...S("Indien Wetter November: trocken und angenehm warm",
      "Im **November** stimmt fast alles. Delhi kommt auf 28, Jaipur auf 30 Grad, dazu gibt es statistisch keinen einzigen Regentag. Abends genügt ein Pullover.",
      "Es ist die Zeit für lange Rundreisen, für Kamelmarkt und Wüstenzelt, für Frühstück im Garten. In Goa öffnen die Strandhütten, in Kerala klingen die letzten Schauer ab.",
      "Der Haken trägt den Namen Smog. Zwischen Ende Oktober und Januar ist die Luft in Delhi häufig schlecht, weil Abgase, Baustaub und Rauch von abgebrannten Feldern unter einer kalten Luftschicht hängen bleiben.",
      "Unser Vorschlag: eine Nacht in Delhi zum Ankommen, dann los. In Jaipur und erst recht in Udaipur ist die Luft meist deutlich besser."
    ) },
    { photo: img("ch/paar-tee-dachterrasse-rajasthan", "Tee auf der Terrasse", "Paar trinkt Tee an einem gedeckten Tisch auf einer Terrasse mit Palastkuppeln im Hintergrund"), ...S("Indien Wetter Dezember: Weihnachten in der Sonne",
      "Der **Dezember** beginnt mild und endet kühl. In Delhi sind es am Tag 22 und in der Nacht 8 Grad. In Udaipur liegt der Nachmittag bei 26 Grad, in Goa und Kochi bei gut 32.",
      "Ab Mitte Monat nimmt der Nebel im Norden zu. Wer über **Weihnachten** reist, plant die Etappe Delhi–Agra für den späteren Vormittag und lässt am Tag des Heimflugs viel Luft.",
      "Zwischen dem 20. Dezember und dem 5. Januar zahlen Sie in Jaipur, Udaipur und Goa Höchstpreise. Viele Häuser verlangen ein obligatorisches Galadinner an Silvester. Lesen Sie das Kleingedruckte vor der Buchung.",
      "Eine schöne Alternative für diese Tage: kleine Orte wie Bundi oder Mandawa. Dort sitzt man abends am Feuer, und niemand spricht von Zuschlägen."
    ) },
    S("Wetter Goa: Temperaturen und Badesaison",
      table(
        ["Monat in Panaji", "Tag", "Nacht", "Regen"],
        [
          ["Januar", "33°", "20°", "1 mm"],
          ["März", "33°", "23°", "0 mm"],
          ["Mai", "34°", "26°", "77 mm"],
          ["Juli", "29°", "24°", "955 mm"],
          ["September", "30°", "24°", "304 mm"],
          ["November", "34°", "23°", "21 mm"],
          ["Dezember", "33°", "21°", "3 mm"],
        ],
        "Mittelwerte des Indischen Wetterdienstes, gerundet."
      ),
      "In **Goa** ändert sich die Temperatur kaum, der Regen dagegen dramatisch. Badesaison ist von November bis März. Im April und Mai wird es drückend, und von Juni bis September wehen rote Flaggen am Strand.",
      "Ab Delhi fliegen Sie rund zweieinhalb Stunden. Drei bis fünf Tage am Meer sind nach einer Rundreise durch Rajasthan ein guter Abschluss."
    ),
    S("Wetter Kerala und Südindien: zweimal Regenzeit",
      table(
        ["Monat in Kochi", "Tag", "Regen", "Regentage"],
        [
          ["Januar", "34°", "2 mm", "0"],
          ["Februar", "35°", "15 mm", "1"],
          ["April", "34°", "116 mm", "7"],
          ["Juni", "31°", "596 mm", "23"],
          ["August", "30°", "458 mm", "18"],
          ["Oktober", "32°", "343 mm", "14"],
          ["Dezember", "33°", "53 mm", "2"],
        ],
        "Mittelwerte des Indischen Wetterdienstes, gerundet."
      ),
      "**Kerala** bekommt den Monsun als erster Bundesstaat und im Oktober einen zweiten Schub vom Golf von Bengalen. Trocken ist es von Dezember bis März. In den Teebergen von Munnar kann es dann nachts unter 10 Grad kalt werden.",
      "Freunde der **Ayurveda** kommen bewusst im Juli. In der feuchten Luft sollen Öle besser wirken, und die Kurhäuser verlangen weniger. Wer dagegen Hausboot und Strand möchte, wählt den Januar."
    ),
    S("Wetter Rajasthan: Jaipur, Udaipur und Jaisalmer",
      table(
        ["Monat", "Jaipur Tag / Nacht", "Udaipur Tag / Nacht", "Jaisalmer Tag / Nacht"],
        [
          ["Januar", "23° / 8°", "25° / 8°", "23° / 9°"],
          ["März", "32° / 17°", "34° / 16°", "33° / 18°"],
          ["Mai", "41° / 27°", "40° / 26°", "42° / 27°"],
          ["Juli", "35° / 26°", "32° / 25°", "38° / 27°"],
          ["Oktober", "34° / 20°", "33° / 18°", "36° / 22°"],
          ["Dezember", "25° / 10°", "26° / 9°", "26° / 11°"],
        ],
        "Mittelwerte des Indischen Wetterdienstes, gerundet."
      ),
      "In der Wüste bei **Jaisalmer** fallen im ganzen Jahr kaum 260 Millimeter Regen. Dafür schwankt die Temperatur im Zeltlager stark: 26 Grad am Nachmittag, im Dezember manchmal 5 Grad vor Sonnenaufgang.",
      "**Udaipur** liegt höher und ist von Hügeln umgeben. Deshalb ist es im Sommer etwas erträglicher und im Monsun sehr grün. Für die passende Strecke lesen Sie den Ratgeber [Indien Rundreise mit Fahrer](/de-ch/indien-rundreise-mit-fahrer)."
    ),
    S("Ladakh: beste Reisezeit und Temperaturen in Leh",
      table(
        ["Monat in Leh", "Tag", "Nacht"],
        [
          ["Januar", "2°", "-13°"],
          ["April", "15°", "2°"],
          ["Juni", "24°", "11°"],
          ["Juli", "29°", "16°"],
          ["September", "23°", "9°"],
          ["November", "11°", "-7°"],
        ],
        "Mittelwerte, gerundet."
      ),
      "**Ladakh** liegt im Regenschatten des Himalaya. In Leh fallen übers Jahr nur gut 100 Millimeter Niederschlag, weniger als im trockensten Winkel des Wallis. Von Juni bis September sind die Pässe in der Regel offen.",
      "Die Stadt liegt auf 3’500 Metern, höher als das Jungfraujoch. Verbringen Sie die ersten zwei Tage ohne Anstrengung und besprechen Sie das Thema Höhenkrankheit vorher mit Ihrer Ärztin.",
      "Das EDA empfiehlt, Ladakh nur per Flugzeug oder über die direkte Strasse von Manali zu besuchen und die Grenzgebiete zu meiden. Ein Flug ab Delhi dauert gut eine Stunde und startet meist frühmorgens, weil der Wind später zunimmt."
    ),
    S("Shimla, Dharamsala und Rishikesh: Klima im Himalaya",
      "Die Vorberge haben ein eigenes Jahr. **Shimla** auf 2’200 Metern erreicht im Juni 24 Grad, im Januar gerade 9 am Tag und 2 in der Nacht. Schnee fällt meist zwischen Ende Dezember und Februar, aber nicht auf Bestellung.",
      ol(
        "**April bis Mitte Juni:** warm, klar, viele einheimische Gäste.",
        "**Juli und August:** 16 bis 17 Regentage pro Monat, Gefahr von Erdrutschen.",
        "**September und Oktober:** beste Fernsicht, wenig Betrieb.",
        "**November bis März:** kalt, dafür ruhig. Ohne Schneefall gut befahrbar."
      ),
      "In **Dharamsala** regnet es im Hochsommer besonders heftig; der Ort zählt zu den nassesten in Nordindien. Kommen Sie besser im Oktober, wenn die Schneekette frei steht.",
      "**Rishikesh** eignet sich für Yoga von Oktober bis März. Im Januar sind die Morgenstunden mit 5 Grad allerdings nichts für Barfüssige. Vom 14. Januar bis 20. April 2027 zieht zudem das Ardh Kumbh Mela im nahen Haridwar sehr viele Pilger an."
    ),
    S("Luftqualität Delhi: wann ist der Smog am schlimmsten?",
      "Die **Luftqualität in Delhi** ist von **November bis Januar** am schlechtesten. An manchen Tagen übersteigen die Werte die Empfehlungen der Weltgesundheitsorganisation um ein Vielfaches. Zwischen Februar und Juni bessert es sich, im Monsun wäscht der Regen den Staub aus der Luft.",
      ol(
        "Prüfen Sie morgens den Index AQI in einer App. Unter 100 ist es ordentlich, über 300 sehr ungesund.",
        "Tragen Sie im Freien eine FFP2-Maske, wenn der Wert hoch ist.",
        "Buchen Sie ein Hotel mit Luftreiniger im Zimmer.",
        "Verlegen Sie Spaziergänge auf den Nachmittag, wenn sich die Schicht etwas löst.",
        "Verkürzen Sie den Aufenthalt und fahren Sie früher nach Rajasthan weiter."
      ),
      "Mit Asthma, Herzkrankheit, in der Schwangerschaft oder mit Kleinkindern sollten Sie die Reise in dieser Zeit ärztlich besprechen. Oft lautet die Lösung: im Februar statt im November fliegen."
    ),
    { photo: img("fr/couple-bazar-indien", "Leichte Kleidung im Basar", "Reisepaar in leichter Kleidung zwischen den Ständen eines indischen Basars"), ...S("Indien Kleidung und Packliste nach Jahreszeit",
      "Eine gute **Packliste** richtet sich nach der Nacht, nicht nach dem Tag. Diese Grundausstattung passt immer: bequeme Schuhe zum Ausziehen, lange leichte Hosen, ein grosses Tuch, Sonnenhut und Ohrstöpsel.",
      h3("Dezember bis Februar"),
      "Dazu eine dünne Daunenjacke, Socken fürs Bett und eine Mütze für Safaris. Handschuhe klingen übertrieben, bis man im offenen Jeep sitzt.",
      h3("April bis Juni"),
      "Leinen statt Baumwolljersey, Elektrolytpulver und eine Trinkflasche. Schwarze Kleidung bleibt zu Hause.",
      h3("Juli bis September"),
      "Sandalen, die nass werden dürfen, ein Schirm statt einer dichten Regenjacke und wasserfeste Beutel für Handy und Pass.",
      "Was fehlt, kaufen Sie vor Ort. Ein Baumwollhemd kostet in Jaipur wenig, und eine Wäscherei hat fast jedes Hotel. Ein halb leerer Koffer beim Hinflug ist die klügste Vorbereitung."
    ) },
    S("Autofahren bei Nebel, Hitze und Monsun",
      "Das Wetter bestimmt, wann Ihr Fahrer losfährt. So planen wir die Etappen:",
      table(
        ["Lage", "Anpassung"],
        [
          ["Nebel im Dezember und Januar", "Abfahrt nach neun Uhr, Ankunft vor dem Eindunkeln"],
          ["Hitze von April bis Juni", "Abfahrt um sechs, Pause über Mittag"],
          ["Starkregen im Juli und August", "Längere Reserve, Umfahrung überfluteter Abschnitte"],
          ["Festtage", "Einen Tag vorher fahren oder stehen bleiben"],
        ]
      ),
      "Unsere Wagen haben Klimaanlage. Bitten Sie den Fahrer, sie nicht auf die tiefste Stufe zu stellen; der Wechsel zwischen 18 und 41 Grad macht mehr Leute krank als das Essen.",
      "Fährt er bei dichtem Nebel nicht los, hat das einen guten Grund. Eine verpasste Besichtigung lässt sich nachholen. Schreiben Sie uns bei Unsicherheit einfach eine [WhatsApp](" + WA + ")."
    ),
    { photo: img("fr/voyageuse-sadhus-varanasi", "Reisende mit drei Sadhus", "Junge Reisende sitzt mit gefalteten Händen zwischen drei Sadhus mit orangefarbenen Turbanen vor einer Steinmauer"), ...S("Wetter Varanasi: Nebel, Hitze und Hochwasser am Ganges",
      "**Varanasi** liegt weiter östlich als Delhi und hat mehr Regen. Im August und September fallen dort im Schnitt 283 und 225 Millimeter. Der Ganges steigt dann so stark, dass die unteren Treppen verschwinden und Bootsfahrten oft verboten werden.",
      "Von Mitte November bis Mitte Dezember ist die Stadt am schönsten. Tagsüber sind es 24 bis 29 Grad, am Morgen liegt nur ein leichter Schleier über dem Wasser. Im Januar wird daraus dichter Nebel, und vom berühmten Sonnenaufgang bleibt manchmal nur ein heller Fleck.",
      "Im Februar steigen die Werte auf 27 Grad, im März auf 33. Danach wird es schnell unangenehm: April und Mai bringen rund 40 Grad, und die Steinstufen speichern die Hitze bis in die Nacht.",
      ol(
        "Buchen Sie im Winter den Mittagsflug statt des ersten am Morgen, denn er wird seltener wegen Nebels gestrichen.",
        "Planen Sie zwei Sonnenaufgänge ein. Klappt der erste nicht, bleibt der zweite.",
        "Nehmen Sie für die Bootsfahrt im Dezember Schal und Mütze mit; auf dem Fluss ist es kälter als in den Gassen."
      )
    ) },
    S("Indien mit Kindern: welches Klima ist zumutbar?",
      "Kinder kommen mit Wärme oft besser zurecht als mit langen Tagen. Als Faustregel gilt: Bis 32 Grad geht vieles, ab 36 Grad gehört der Nachmittag dem Pool.",
      "Mit Kleinkindern raten wir von Mai und Juni in der Ebene ab. Auch die Smogwochen im November sind für kleine Lungen keine gute Zeit. Am besten passen Februar und die zweite Oktoberhälfte.",
      "Packen Sie Fieberthermometer, Elektrolytlösung und einen Sonnenhut mit Nackenschutz ein. Und stellen Sie das Hotelzimmer nicht kälter als 24 Grad, sonst folgt auf die Hitze die Erkältung."
    ),
    S("Wetterbericht Indien: verlässliche Quellen vor der Abreise",
      "Eine Woche vor dem Flug lohnt sich der Blick auf die Prognose. Vorher sind Tageswerte Kaffeesatz.",
      ol(
        "**India Meteorological Department:** der staatliche Dienst mit Warnstufen Gelb, Orange und Rot.",
        "**MeteoSchweiz-Nutzer:** Die App deckt nur die Schweiz ab. Für Delhi brauchen Sie einen internationalen Anbieter.",
        "**EDA:** weist auf Überschwemmungen und Wirbelstürme hin, die das Reisen beeinträchtigen.",
        "**Hotel und Fahrer:** wissen, ob eine Strasse heute offen ist."
      ),
      "Wirbelstürme treffen vor allem die Ostküste, meist im Mai sowie zwischen Oktober und Dezember. Delhi und Rajasthan spüren davon höchstens Wolken und etwas Regen.",
      "Verlässt Sie die Zuversicht wegen eines Regensymbols, denken Sie an die Statistik: Im Oktober regnet es in Delhi durchschnittlich an einem Tag."
    ),
    S("Günstige Reisezeit für Indien: Hotels und Flüge",
      table(
        ["Zeitraum", "Hotels", "Flüge ab Zürich", "Andrang"],
        [
          ["Weihnachten und Neujahr", "Sehr teuer", "Sehr teuer", "Hoch"],
          ["Februar und März", "Teuer", "Mittel", "Hoch"],
          ["April bis Juni", "Günstig", "Günstig bis mittel", "Gering"],
          ["Juli und August", "Günstig", "Teuer in den Schulferien", "Gering"],
          ["September", "Günstig", "Mittel", "Gering"],
          ["Oktober und November", "Mittel bis teuer", "Mittel", "Mittel bis hoch"],
        ],
        "Allgemeine Tendenz, keine Preiszusage."
      ),
      "Unser Tarif für Auto und Fahrer ist das ganze Jahr gleich: ₹3’250 am Tag für die Limousine, rund 30 Franken. Das Wetter verändert also nur die übrigen Kosten.",
      "Auch das Visum hat eine Saison. Bei Einreise von April bis Juni kostet das 30-Tage-Visum 10 statt 25 US-Dollar. Einzelheiten stehen unter [Indien Visum für Schweizer](/de-ch/indien-visum-schweiz)."
    ),
    S("Mietwagen mit Fahrer in Indien: Preisliste 2027",
      "Hitze, Nebel und Regen machen einen **Mietwagen mit Fahrer** in Indien sinnvoller als das Selbstfahren. Die Klimaanlage läuft, das Gepäck bleibt trocken, und jemand kennt die Umleitung. Die Tabelle gilt für Januar genauso wie für August.",
      fleetTable("de", [7, 12], "Pro Fahrzeug mit Klimaanlage, 250 Kilometer am Tag und Fahrerpauschale inbegriffen. Zusätzlich fallen Maut, Parkgebühren, Abgaben der Bundesstaaten und GST an."),
      "Knapp werden nicht die Preise, sondern die Fahrzeuge. Für Weihnachten, die Woche um **Holi am 22. März 2027** und die Tage um **Diwali am 29. Oktober 2027** sollten Sie zwei bis drei Monate vorher anfragen, besonders bei Kleinbussen.",
      "In den heissen Monaten lohnt sich die grössere Klasse. Im Innova Crysta erreicht die Kühlung auch die hintere Reihe, in der Limousine wird es zu dritt eng."
    ),
    S("Reisemonat festlegen und Indien Reise planen",
      "Noch unentschlossen? Beantworten Sie der Reihe nach vier Fragen:",
      ol(
        "Müssen Sie sich nach Schulferien richten? Dann ist der Monat gegeben, und nur das Ziel ist offen.",
        "Vertragen Sie Hitze? Wenn nicht, scheiden April bis Juni in der Ebene aus.",
        "Stört Sie ein Regenguss am Nachmittag? Falls nein, sparen Sie im August und September viel Geld.",
        "Möchten Sie ein Fest erleben oder ihm ausweichen?"
      ),
      "Fahren Sie mit Freunden oder Verein, stimmen Sie den Termin früh ab; Hinweise dazu gibt der Beitrag [Gruppenreise Indien](/de-ch/gruppenreise-indien). Zu Preisen, Fahrzeugen und Abholung am Flughafen führt die Hauptseite [Indien mit Fahrer](" + HUB + ").",
      "Nennen Sie uns Monat und Reisedauer. Wir sagen Ihnen offen, wenn eine Strecke zu dieser Zeit keine Freude macht."
    ),
  ],
  faqs: [
    Q("Wie ist das Wetter in Indien im Januar?", "In Delhi sonnig bis neblig mit 19 Grad am Tag und 8 in der Nacht. In Goa und Kerala sind es 33 bis 34 Grad und trocken."),
    Q("In welchen Monaten regnet es in Indien am meisten?", "In Nordindien von Ende Juni bis Mitte oder Ende September. Kerala hat von Oktober bis November eine zweite Regenphase."),
    Q("Was kostet ein Wagen mit Fahrer in Indien 2027 in der Hochsaison?", "Gleich viel wie im Sommer: ab ₹3’250 pro Tag für die Limousine, rund 30 Franken. Nur die Verfügbarkeit ist zwischen November und März knapper."),
    Q("Wie heiss wird es in Delhi?", "Im Mai und Juni durchschnittlich 41 Grad am Tag. An einzelnen Tagen sind 45 Grad möglich."),
    Q("Welcher Monat ist am besten für das Taj Mahal?", "Februar, März und November. Dann ist die Sicht gut und die Temperatur angenehm."),
    Q("Kann man in den Sommerferien nach Indien reisen?", "Ja. Ladakh hat dann Hauptsaison. In Rajasthan ist es grün und günstig, aber schwül mit Schauern."),
    Q("Wie warm ist es in den Herbstferien?", "Im Oktober in Delhi 33 und in Agra 35 Grad am Tag, um 20 Grad in der Nacht. Regen ist selten."),
    Q("Braucht man in Indien eine Winterjacke?", "Von Mitte Dezember bis Anfang Februar im Norden eine leichte Daunenjacke, vor allem morgens und auf Safaris."),
    Q("Wann ist die Luft in Delhi am besten?", "Meist während des Monsuns von Juli bis September. Am schlechtesten ist sie von November bis Januar."),
    Q("An welchem Tag wird 2027 Holi gefeiert?", "Am 22. März 2027. Am Abend davor werden Feuer entzündet."),
    Q("Auf welches Datum fällt Diwali 2027?", "Am 29. Oktober 2027. Rund um das Fest sind Züge, Flüge und Strassen stark belegt."),
    Q("Wann liegt in Shimla Schnee?", "Am ehesten zwischen Ende Dezember und Februar. Eine Garantie gibt es nicht."),
    Q("Ist Goa im Sommer eine gute Idee?", "Für Badeferien nicht. Im Juli regnet es an rund 27 Tagen, und das Meer ist gefährlich."),
    Q("Wann soll man nach Ladakh reisen?", "Zwischen Juni und September. In Leh sind es im Juli 29 Grad am Tag und 16 in der Nacht."),
    Q("Gibt es im Monsun jeden Tag Regen?", "Nein. In Delhi sind es im August im Schnitt neun Regentage, meist mit kurzen, kräftigen Schauern."),
    Q("Ändert sich der Autopreis mit der Saison?", "Nein, der Kilometertarif bleibt gleich. Teurer werden in der Hochsaison Hotels und Flüge."),
  ],
}
