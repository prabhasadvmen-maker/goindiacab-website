import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ol, table, WA } from "./helpers"

// Extra sections for the Netherlands page. Visa fees checked on 26 December 2026 against the official
// e-Tourist fee list dated 8 September 2026 (indianvisaonline.gov.in).
export const quickAnswers: InternationalPage["sections"][number] = {
  kind: "other",
  heading: "Kort antwoord: rondreis India met privéchauffeur",
  blocks: [
    p("**Wat kost een privéchauffeur in India?** Buiten de stad betaal je ₹11 per km in een sedan, ₹14 in een Ertiga en ₹16 in een Innova Crysta. Chauffeursvergoeding, tol, parkeren en belasting staan apart in de offerte."),
    p("**Is een visum voor India nodig?** Ja. Het officiële [e-Toeristenvisum](/nl-nl/visum-india) kost voor Nederlanders US$25 voor 30 dagen (US$10 van april t/m juni), US$40 voor een jaar en US$200 voor vijf jaar, plus 3% bankkosten."),
    p("**Hoe boek ik?** Stuur je aankomstdatum, vluchtnummer en route via [WhatsApp](" + WA + "). Je krijgt een schriftelijke prijs en bevestigt met 15% aanbetaling."),
  ],
}

export const moreSections: InternationalPage["sections"] = [
  {
    kind: "other",
    heading: "Prijslijst: taxi en auto met chauffeur vanaf Delhi",
    blocks: [
      table(
        ["Vanaf Delhi", "Sedan", "Crysta"],
        [
          ["Agra (230 km)", "ca. ₹2.530", "ca. ₹3.680"],
          ["Rishikesh (240 km)", "ca. ₹2.640", "ca. ₹3.840"],
          ["Chandigarh (260 km)", "ca. ₹2.860", "ca. ₹4.160"],
          ["Jaipur (280 km)", "ca. ₹3.080", "ca. ₹4.480"],
          ["Amritsar (460 km)", "ca. ₹5.060", "ca. ₹7.360"],
          ["Manali (540 km)", "ca. ₹5.940", "ca. ₹8.640"],
        ],
        "Enkele afstand (bij benadering) maal ₹11 of ₹16 per km, alleen om te vergelijken. Terugrit van de auto, chauffeursvergoeding, tol, parkeren en belasting komen erbij."
      ),
      p("Bij een enkele reis moet de auto leeg terug naar Delhi. Daarom ligt de echte prijs hoger dan de kilometers in de tabel. Gepubliceerde voorbeelden: **Delhi–Agra enkele reis ₹3.774**, heen en terug op één dag vanaf **₹5.311**, en **Delhi–Amritsar enkele reis ₹8.896**."),
      p("Vergelijk je aanbieders, leg dan dezelfde posten naast elkaar. Een lage prijs zonder tol, belasting en terugrit is niet goedkoper."),
    ],
  },
  {
    kind: "other",
    heading: "Visum India aanvragen als Nederlander: kosten en stappen",
    blocks: [
      table(
        ["e-Toeristenvisum", "Officiële prijs"],
        [
          ["30 dagen, juli t/m maart", "US$25"],
          ["30 dagen, april t/m juni", "US$10"],
          ["1 jaar", "US$40"],
          ["5 jaar", "US$200"],
        ],
        "Officiële lijst van 8 september 2026, plus 3% bankkosten. Gecontroleerd op 26 december 2026; kosten worden niet terugbetaald."
      ),
      ol(
        "Controleer of je paspoort bij aankomst nog zes maanden geldig is en twee lege pagina's heeft.",
        "Vraag het visum aan op [indianvisaonline.gov.in](https://indianvisaonline.gov.in/evisa/tvoa.html), minstens vier dagen voor aankomst en liever weken eerder.",
        "Upload een recente pasfoto en de fotopagina van je paspoort.",
        "Betaal, bewaar je aanvraagnummer en print de goedkeuring.",
        "Vul binnen 72 uur voor de landing de digitale aankomstkaart (e-Arrival Card) in."
      ),
      p("Let op het adres dat eindigt op **.gov.in**: veel nagemaakte sites rekenen extra. Lees ook het actuele reisadvies van de Nederlandse overheid. Wij zijn een taxibedrijf en regelen geen visa."),
    ],
  },
  {
    kind: "other",
    heading: "Rondreis India: 2 weken Noord-India",
    blocks: [
      table(
        ["Dag", "Programma"],
        [
          ["1–2", "Aankomst en Delhi"],
          ["3–4", "Agra met Taj Mahal en Agra Fort"],
          ["5–7", "Fatehpur Sikri en Jaipur"],
          ["8", "Pushkar"],
          ["9–10", "Jodhpur"],
          ["11–12", "Ranakpur en Udaipur"],
          ["13–14", "Vlucht naar Delhi en vertrek"],
        ],
        "Voorbeeldroute; wij passen de volgorde aan je vluchten aan."
      ),
      p("Twee weken is genoeg voor de [Gouden Driehoek](/nl-nl/gouden-driehoek-india) plus een stuk Rajasthan, zonder dat elke dag een lange autorit wordt. Houd één dag zonder programma over. Die heb je nodig als je moe bent of ergens langer wilt blijven."),
    ],
  },
  {
    kind: "other",
    heading: "Tien dagen, drie weken of vier weken",
    blocks: [
      p("Met **10 dagen** kies je voor Delhi, Agra en Jaipur, eventueel met Pushkar. Sla de bergen over: heen en terug kost te veel tijd."),
      p("Met **3 weken** kun je Rajasthan combineren met Rishikesh of de heuvels, zoals in de route hieronder op deze pagina. Met **4 weken** is er ruimte voor Amritsar, Himachal of Varanasi, waarbij je lange stukken beter vliegt."),
      p("Reken eerlijk: aankomstdag, vertrekdag en een ochtend jetlag tellen niet mee als volledige reisdagen."),
    ],
  },
  {
    kind: "other",
    heading: "Gouden Driehoek India: Delhi, Agra en Jaipur",
    blocks: [
      p("De **Gouden Driehoek** is de bekendste eerste route. Het rondje is ongeveer **750 km**, dus rond ₹8.250 aan kilometers in een sedan of ₹12.000 in een Innova Crysta, vóór extra's en stadsritten. Vijf tot zes dagen is prettig."),
      p("Plan je dagen zo dat je niet op vrijdag in Agra bent, want dan is de Taj Mahal dicht. In Delhi zijn onder meer het Rode Fort en de Lotustempel op maandag gesloten."),
      p("Bekijk de [Gouden Driehoek met privéauto](/golden-triangle-private-car-with-driver), de [route van 5 dagen](/golden-triangle-5-days) of die van [6 dagen](/golden-triangle-6-days)."),
    ],
  },
  {
    kind: "other",
    heading: "Rondreis Rajasthan met eigen chauffeur",
    blocks: [
      p("Rajasthan is de streek van forten, paleizen en woestijn. Na Jaipur liggen Pushkar, Jodhpur, Udaipur en verder westelijk Jaisalmer. De afstanden zijn groot: een nieuwe stad kost vaak het grootste deel van de dag."),
      p("Een slimme route rijdt niet dezelfde weg terug. Kom binnen via Jaipur en vlieg vanuit Udaipur terug naar Delhi. Je betaalt dan voor de gereden trajecten en de terugrit van de auto; vraag die in de offerte apart op."),
      p("Oktober tot en met maart is aangenaam. Vanaf april wordt het in de woestijn heel heet."),
    ],
  },
  {
    kind: "other",
    heading: "Noord-India: Amritsar en Himachal",
    blocks: [
      p("Wie na de steden rust zoekt, gaat noordwaarts. **Amritsar** met de Gouden Tempel ligt ongeveer 460 km van Delhi, acht tot negen uur rijden. Overnacht minstens één keer; de tempel is bij zonsopgang en na zonsondergang het mooist."),
      p("In **Himachal** wachten Shimla, Manali en Dharamshala. Bergwegen zijn bochtig en traag, dus plan korte etappes. Heb je last van wagenziekte, neem dan medicijnen mee en kies een hogere auto."),
      p("Zie [Delhi–Amritsar](/delhi-to-amritsar-cab-service) en [Delhi–Manali](/delhi-to-manali-cab)."),
    ],
  },
  {
    kind: "other",
    heading: "Individuele reis India of groepsrondreis?",
    blocks: [
      p("Een groepsreis van een Nederlandse reisorganisatie regelt vluchten, hotels en een reisleider in één prijs. Dat is handig als je niets wilt uitzoeken en graag in gezelschap reist. Je volgt wel het programma van de groep."),
      p("Een **individuele reis met chauffeur** geeft vrijheid: jij kiest de vertrektijd, de stops en hoe lang je bij een fort blijft. Daar staat tegenover dat je zelf vluchten en kamers boekt. Wij bieden alleen vervoer, geen pakketreis en dus ook geen pakketreisbescherming. Neem een goede reisverzekering en boek kamers liefst met gratis annulering."),
    ],
  },
  {
    kind: "other",
    heading: "Taxi India: wanneer een taxi, wanneer een auto met chauffeur",
    blocks: [
      p("Voor een rit van het vliegveld naar je hotel volstaat een **taxi**. Voor een rondreis van meerdere dagen is een **auto met vaste chauffeur** praktischer: je onderhandelt niet bij elke halte en je bagage reist mee."),
      p("In de stad kun je ook een dagpakket nemen van 8 uur en 80 km, vanaf ₹2.000 in een sedan. Extra uren en kilometers worden apart berekend."),
      p("Wij zijn gevestigd in Delhi en rijden vanuit Delhi en Noord-India. Voor Goa, Kerala of Mumbai zoek je beter een lokale aanbieder."),
    ],
  },
  {
    kind: "other",
    heading: "Auto huren in India zonder chauffeur?",
    blocks: [
      p("Veel Nederlanders huren op vakantie zelf een auto. In India raden wij dat af. Er wordt links gereden, voorrang werkt anders dan je gewend bent en op de snelweg kom je tegemoetkomend verkeer, koeien en trage tractoren tegen."),
      p("Wij verhuren alleen auto's **met chauffeur**. Het verschil in prijs met zelf rijden valt vaak mee als je verzekering, borg, brandstof en stress meetelt, en je ziet onderweg meer omdat je niet op de weg hoeft te letten."),
    ],
  },
  {
    kind: "other",
    heading: "Van Schiphol naar Delhi: aankomst zonder gedoe",
    blocks: [
      p("Vluchten landen vaak laat op de avond of ’s nachts. Een auto die al geboekt is, bespaart je het zoeken en onderhandelen. De chauffeur volgt je vluchtnummer."),
      p("Negeer mensen die zeggen dat je hotel gesloten is of dat een weg is afgezet en die je ergens anders heen willen brengen. Controleer het kenteken met wat wij je gestuurd hebben en bel bij twijfel zelf je hotel."),
      p("Aerocity, een hotelwijk vlak bij Terminal 3, is handig voor de eerste nacht."),
    ],
  },
  {
    kind: "other",
    heading: "Beste reistijd voor Nederlanders",
    blocks: [
      p("In de **herfstvakantie** is het weer in Noord-India vaak aangenaam, al kan Diwali voor drukte zorgen. De **kerstvakantie** is koel en helder, maar in Delhi en Agra kan ochtendmist het zicht beperken. De **voorjaarsvakantie** in februari is prettig."),
      p("De **zomervakantie** valt in de hitte en de moesson. Kies dan de bergen, met reservedagen voor afgesloten wegen, of bezoek de steden vroeg op de dag en rust ’s middags."),
    ],
  },
  {
    kind: "other",
    heading: "Reizen met kinderen",
    blocks: [
      p("Houd de dagen kort en stop om de twee uur. Forten met gangen en trappen vallen vaak beter in de smaak dan musea. Kies af en toe een hotel met zwembad."),
      p("Een autostoeltje is niet vanzelfsprekend in Indiase taxi's; neem een zitverhoger mee. Zorg dat elk kind een kaartje met jouw telefoonnummer bij zich heeft."),
    ],
  },
  {
    kind: "other",
    heading: "Gezondheid en veiligheid",
    blocks: [
      p("Ga zes tot acht weken voor vertrek naar een reizigersvaccinatiecentrum. Drink flessenwater, eet vers bereid eten en neem ORS mee. Bewaar medicijnen in je handbagage."),
      p("Draag voor en achter een gordel, laat geen waardevolle spullen zichtbaar in de geparkeerde auto liggen en onthoud het Indiase noodnummer **112**. Meld het meteen als de rijstijl je niet bevalt; een chauffeur past zijn tempo aan."),
    ],
  },
  {
    kind: "other",
    heading: "Geld, telefoon en stroom",
    blocks: [
      p("Pinautomaten zijn er in steden; kies afrekenen in roepies als de automaat om een keuze vraagt. Kleine zaken en riksja's willen contant geld."),
      p("Gebruik buiten de EU niet ongemerkt je data: controleer het tarief van je provider of neem een eSIM. India gebruikt 230 volt. Niet elk stopcontact past bij een Nederlandse stekker, dus een wereldstekker is handig."),
    ],
  },
  {
    kind: "other",
    heading: "Wat je controleert voordat je boekt",
    blocks: [
      h3("Vragen om te stellen"),
      ol(
        "Wat is het minimum aantal kilometers per dag?",
        "Zijn tol, parkeren en deelstaatbelasting inbegrepen?",
        "Wat kost de overnachting van de chauffeur?",
        "Kan de route onderweg nog veranderen en tegen welke prijs?",
        "Wie bel ik als er iets misgaat?"
      ),
      p("Vraag de antwoorden op schrift. Onze voorwaarden staan op [algemene voorwaarden](/terms-conditions)."),
    ],
  },
  {
    kind: "other",
    heading: "De eerste dag in Delhi",
    blocks: [
      p("Begin rustig. Bezoek in de ochtend het graf van Humayun, rijd daarna langs India Gate en lunch in de buurt. In de middag past de Qutub Minar of de sikhtempel Gurdwara Bangla Sahib, waar iedereen welkom is."),
      p("Oud-Delhi vraagt energie: ga er in de ochtend heen, neem een fietsriksja en spreek met de chauffeur af waar hij je weer ophaalt. Vier bezienswaardigheden op een dag is ruim genoeg in het drukke verkeer."),
    ],
  },
  {
    kind: "other",
    heading: "De Taj Mahal bezoeken",
    blocks: [
      p("Overnacht in Agra en ga bij zonsopgang. Koop je kaartje via de officiële weg en neem je paspoort mee. Voedsel, statieven en veel andere spullen mogen niet naar binnen."),
      p("Auto's stoppen op afstand van de poort; het laatste stuk loop je of neem je een elektrisch wagentje. In de winter kan mist het gebouw eerst verbergen. Vaak klaart het later in de ochtend op, dus haast je niet weg."),
    ],
  },
  {
    kind: "other",
    heading: "Winkelen zonder druk",
    blocks: [
      p("Sommige winkels betalen chauffeurs of gidsen voor het brengen van klanten. Wil je dat niet, zeg het op de eerste dag. Het is jouw reis."),
      p("Koop je textiel, stenen of houtsnijwerk, neem dan de tijd, vraag een bon en controleer de regels voor invoer bij terugkomst in Nederland. Verzending van grote aankopen regel je alleen op schriftelijke voorwaarden."),
    ],
  },
  {
    kind: "other",
    heading: "Zo werk je prettig samen met je chauffeur",
    blocks: [
      p("Laat de eerste ochtend je route en hotellijst zien, vertel hoe laat je wilt vertrekken en spreek af hoe jullie elkaar bereiken. Stem elke avond de volgende dag af."),
      p("Geef hem tijd om te eten en te slapen. Een uitgeruste chauffeur is het belangrijkste voor je veiligheid. Voor een late avond in de stad is een losse taxi terug soms de vriendelijkste keuze."),
    ],
  },
]

export const moreFaqs: InternationalPage["faqs"] = [
  { question: "Wat kost een rondreis India met privéchauffeur?", answer: "Het vervoer kost buiten de stad ₹11 per km in een sedan en ₹16 in een Innova Crysta, plus chauffeursvergoeding, tol en belasting. Vluchten, hotels en entree komen daarbij." },
  { question: "Wat kost een visum voor India?", answer: "US$25 voor 30 dagen (US$10 van april t/m juni), US$40 voor een jaar en US$200 voor vijf jaar, plus 3% bankkosten." },
  { question: "Hoe lang van tevoren moet ik het visum aanvragen?", answer: "Uiterlijk vier dagen voor aankomst; een paar weken eerder is verstandig." },
  { question: "Is 2 weken genoeg voor een rondreis India?", answer: "Voor de Gouden Driehoek en een deel van Rajasthan wel." },
  { question: "Bieden jullie groepsreizen aan?", answer: "Nee. Wij leveren een auto met chauffeur; hotels en vluchten boek je zelf." },
  { question: "Hoe ver is Amritsar van Delhi?", answer: "Ongeveer 460 km, acht tot negen uur rijden." },
  { question: "Kan ik in India zelf een auto huren bij jullie?", answer: "Nee, onze auto's komen altijd met chauffeur." },
  { question: "Hoeveel aanbetaling vragen jullie?", answer: "15% bevestigt de boeking." },
  { question: "Haalt de chauffeur ons ’s nachts op?", answer: "Ja. Geef je vluchtnummer door, dan volgt hij de aankomsttijd." },
  { question: "Is de herfstvakantie een goede tijd?", answer: "Ja, het weer is dan meestal aangenaam. Houd rekening met drukte rond Diwali." },
  { question: "Rijden jullie ook in Zuid-India?", answer: "Wij zijn gevestigd in Delhi en richten ons op Delhi en Noord-India." },
]
