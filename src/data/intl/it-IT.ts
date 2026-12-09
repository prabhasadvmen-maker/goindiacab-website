import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"
import { IT_RATES, IT_UI } from "./it-rates"

export const itIT: InternationalPage = {
  locale: "it-IT",
  code: "it",
  country: "Italia",
  short: "Italia",
  flag: "🇮🇹",
  lang: "it",
  inlineLinks: true,
  related: ["it-CH", "es-ES", "fr-FR", "de-DE"],
  h1: "Auto con autista in India per viaggiatori italiani",
  h1Tagline: "Triangolo d'Oro, Rajasthan, viaggio di nozze e Varanasi",
  metaTitle: "Auto con autista in India – Triangolo d'Oro e Rajasthan da Delhi",
  metaDescription:
    "Viaggio in India con auto e autista privato: accoglienza all'aeroporto di Delhi, Taj Mahal, Jaipur, Udaipur, Varanasi. Prezzo fisso in rupie, berlina da ₹11/km, assistenza 24 ore su 24.",
  metaDescriptionShort: "Triangolo d'Oro, Rajasthan e viaggio di nozze con autista",
  primaryKeyword: "auto con autista India",
  secondaryKeywords: ["autista privato India", "viaggio di nozze India", "Triangolo d'Oro India", "transfer aeroporto Delhi"],
  intro:
    "Voli da Roma o Milano per Delhi? Prenota un'auto con autista per l'arrivo, il Taj Mahal o il tuo itinerario nel Rajasthan, con il prezzo concordato per iscritto prima della partenza. Tariffe nel modulo qui sopra o [su WhatsApp](" + WA + ").",
  ui: IT_UI,
  sections: [
    {
      kind: "intro",
      heading: "L'India del Nord con un autista tutto per voi",
      blocks: [
        p("Per molti italiani l'India è il viaggio di una vita, spesso il **viaggio di nozze** o le vacanze lunghe di agosto o di Natale. L'itinerario più amato è il **Triangolo d'Oro** (Delhi, Agra e Jaipur), allungato verso i palazzi di **Udaipur** e **Jodhpur**, o verso est fino a **Varanasi** sul Gange."),
        p("Guidare da soli in India è sconsigliato: si guida a sinistra, il traffico è caotico e sulle strade si incontrano camion, trattori, mucche e risciò. La scelta più diffusa è l'**auto con autista**: decidete voi tappe e soste, l'autista pensa alla strada, ai pedaggi e alle indicazioni."),
        p("**Go India Cab** è una compagnia di taxi con sede a Delhi. Forniamo il veicolo, l'autista e un preventivo scritto in rupie. Non siamo un tour operator e non prenotiamo hotel o visite guidate. Il nostro staff parla inglese e hindi; gli autisti parlano hindi e un inglese più o meno fluente, quasi mai l'italiano. Un'app di traduzione sul telefono aiuta molto."),
      ],
    },
    {
      kind: "why",
      heading: "Cosa è incluso",
      blocks: [
        ul(
          "**Auto riservata a voi** – soste per foto, chai o deviazioni quando volete.",
          "**Preventivo dettagliato** – chilometri, indennità dell'autista, pedaggi, parcheggi e tasse degli Stati su righe separate.",
          "**Accoglienza in aeroporto** con monitoraggio del volo.",
          "**Lo stesso autista** per tutto l'itinerario.",
          "**Bagagli al sicuro** in auto durante le visite.",
          "**Assistenza 24 ore su 24** per telefono e WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arrivo a Delhi",
      blocks: [
        p("I voli dall'Italia, diretti o con scalo nel Golfo, atterrano al **Terminal 3 dell'aeroporto internazionale Indira Gandhi**. In India sono **4 ore e 30 minuti avanti rispetto all'Italia in inverno**, 3 ore e 30 in estate."),
        ol(
          "Passate l'immigrazione con l'e-Visa e ritirate i bagagli.",
          "Collegatevi al Wi-Fi dell'aeroporto e scrivete all'autista su WhatsApp; il numero è nella conferma.",
          "Lo trovate nella zona di ritiro davanti alla sala arrivi.",
          "Fino agli hotel del centro di Delhi servono 30–60 minuti."
        ),
        p("Per andare subito ad Agra, vedi [taxi dall'aeroporto di Delhi ad Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "other",
      heading: "India in viaggio di nozze",
      blocks: [
        p("Per le coppie in luna di miele, un'auto privata significa ritmi lenti e nessun orario di gruppo. Alcune idee che funzionano bene:"),
        ul(
          "**Alba al Taj Mahal:** arrivate all'apertura per la luce migliore e meno folla.",
          "**Udaipur:** la città dei laghi, con tramonti sul lago Pichola e hotel affacciati sull'acqua.",
          "**Jaipur:** il Forte di Amber e i palazzi rosa; molti hotel storici sono ex residenze reali.",
          "**Un tocco di montagna:** due notti a [Shimla](/delhi-to-shimla-cab-service) o [Mussoorie](/delhi-to-mussoorie-cab-service) per il fresco.",
          "**Rishikesh:** yoga e Gange per chi cerca un finale più spirituale."
        ),
        p("Hotel e cene li prenotate voi o la vostra agenzia; noi garantiamo gli spostamenti, con un **Innova Crysta** consigliato per comfort e spazio per le valigie."),
      ],
    },
    {
      kind: "outstation",
      heading: "Itinerario di 12 giorni: Triangolo d'Oro e Rajasthan",
      blocks: [
        table(
          ["Giorni", "Tappa", "Strada circa"],
          [
            ["1–2", "Delhi", "in città"],
            ["3", "Delhi → Agra", "230 km, ~4 ore"],
            ["4", "Agra → Fatehpur Sikri → Jaipur", "240 km, ~5–6 ore"],
            ["5–6", "Jaipur", "in città"],
            ["7", "Jaipur → Jodhpur", "340 km, ~6 ore"],
            ["8", "Jodhpur", "in città"],
            ["9", "Jodhpur → Ranakpur → Udaipur", "~250 km, ~6 ore con il tempio"],
            ["10–11", "Udaipur", "in città"],
            ["12", "Volo Udaipur → Delhi", "—"],
          ],
          "Indicativo; adattiamo le tappe ai vostri hotel."
        ),
        p("L'autista vi accompagna per tutto il viaggio. La sua **indennità giornaliera** copre vitto e alloggio: non dovete prenotare nulla per lui. Se il viaggio finisce a Udaipur, il rientro dell'auto a Delhi è indicato chiaramente nel preventivo."),
        p("Tratte singole: [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Jodhpur](/delhi-to-jodhpur-cab-service), [Delhi–Udaipur](/delhi-to-udaipur-cab-service), [Delhi–Jaisalmer](/delhi-to-jaisalmer-cab-service)."),
        outstationRates(IT_RATES),
      ],
    },
    {
      kind: "city",
      heading: "Le tappe principali",
      blocks: [
        h3("Delhi"),
        p("La Vecchia Delhi con la Jama Masjid e Chandni Chowk, il Forte Rosso, la tomba di Humayun, il Qutub Minar e l'India Gate. Vedi [taxi a Delhi](/cab-service-in-delhi)."),
        h3("Agra"),
        p("Circa 230 km dall'autostrada Yamuna. **Il Taj Mahal è chiuso il venerdì.** Gli stranieri pagano ₹1.100, più ₹200 per il mausoleo principale. Programma nella [guida alla gita di un giorno ad Agra](/delhi-to-agra-one-day-trip-guide); orari migliori in [quando visitare il Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi)."),
        h3("Varanasi"),
        p("Circa 820 km da Delhi: quasi tutti volano e usano un'auto sul posto per i ghat e Sarnath. Vedi [taxi a Varanasi](/popular-routes/cab-service-in-varanasi)."),
        h3("Vrindavan e Mathura"),
        p("I templi di Krishna, a 160–180 km da Delhi, facili da abbinare ad Agra; vedi [Delhi–Vrindavan](/delhi-to-vrindavan-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Quando partire",
      blocks: [
        table(
          ["Periodo", "Clima nel Nord", "Consiglio"],
          [
            ["Ottobre–marzo", "Secco e mite; dicembre–gennaio freschi con nebbia al mattino", "Periodo migliore per pianura e Rajasthan"],
            ["Aprile–giugno", "Molto caldo, spesso oltre 40 °C", "Meglio la montagna"],
            ["Luglio–settembre (agosto)", "Monsone: piogge, umidità, verde", "Fattibile, con ritmi più lenti; frane in montagna"],
            ["Natale e Capodanno", "Fresco, nebbia", "Hotel pieni: prenotare presto"],
          ]
        ),
        p("Molti italiani partono ad **agosto**, in pieno monsone. Si può viaggiare: piove a scrosci, non tutto il giorno, e i prezzi degli hotel sono più bassi. Pianificate tappe più corte e lasciate margine per il traffico."),
      ],
    },
    {
      kind: "other",
      heading: "Scegliere il veicolo",
      blocks: [
        ul(
          "**Berlina (Dzire o Etios):** due persone con due valigie grandi; la più economica.",
          "**Ertiga o Carens:** fino a 6 persone, o 4 con molti bagagli.",
          "**Innova Crysta:** la più comoda per le lunghe tappe; vedi [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** da 9 a 26 posti per gruppi; vedi [noleggio Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Tariffe e pagamento",
      blocks: [
        p("Prezzi in **rupie indiane (₹)**; la vostra banca converte in euro con il pagamento con carta. **Inclusi:** veicolo, carburante, autista e chilometri concordati. **Esclusi:** indennità dell'autista su più giorni, pedaggi, parcheggi, tasse d'ingresso degli Stati, supplemento notturno e GST, salvo diversa indicazione. Esempio: [pedaggi Delhi–Agra](/delhi-to-agra-toll-charges)."),
        localRates(IT_RATES),
        p("Un piccolo acconto conferma la prenotazione; il saldo si paga come indicato nella conferma. La pagina di prenotazione mostra i metodi disponibili; se la carta viene rifiutata, scriveteci su [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Consigli pratici",
      blocks: [
        ul(
          "**Visto:** gli italiani hanno bisogno del visto; richiedete l'e-Visa solo sul portale ufficiale indianvisaonline.gov.in.",
          "**Acqua:** solo in bottiglia o filtrata.",
          "**Abbigliamento:** spalle e ginocchia coperte nei luoghi di culto; scarpe tolte all'ingresso.",
          "**Mancia:** non obbligatoria; a fine viaggio è consuetudine lasciarne una all'autista se siete soddisfatti.",
          "**Guide:** l'autista non è una guida; ci sono guide autorizzate all'ingresso dei monumenti.",
          "**Strade di notte:** le evitiamo il più possibile; arrivo in hotel con la luce."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Come prenotare",
      blocks: [
        ol(
          "Inserite partenza, destinazione e data qui sopra, o mandate l'itinerario su WhatsApp.",
          "Scegliete il veicolo e controllate il dettaglio del prezzo.",
          "Confermate con l'acconto.",
          "Ricevete nome, telefono dell'autista e targa prima della partenza."
        ),
        p("Altre informazioni nella [pagina per i viaggiatori internazionali](/international-cab-service). Dal Ticino? Vedi la [pagina Svizzera italiana](/it-ch/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Com'è la strada in India",
      blocks: [
        p("L'**autostrada Yamuna** verso Agra è ampia e scorrevole; la **NH-48** verso Jaipur è trafficata da camion e spesso in lavori. Le strade secondarie del Rajasthan attraversano villaggi e sono più lente. Fuori dalle autostrade la media è di 50–60 km/h, soste comprese."),
        p("Il clacson si usa di continuo per segnalare la propria presenza, non per protestare. Evitiamo il più possibile la guida notturna sulle statali, per via dei camion, della scarsa illuminazione e della nebbia invernale, e partire presto dalle grandi città fa risparmiare anche un'ora."),
      ],
    },
    {
      kind: "other",
      heading: "Combinare auto, treno e voli interni",
      blocks: [
        p("Molti italiani mescolano mezzi diversi: un treno veloce tra Delhi e Agra per l'esperienza, un volo interno per Varanasi o Udaipur per risparmiare tempo, e l'auto con autista per tutto il resto. Funziona bene: vi accompagniamo alla stazione o all'aeroporto e vi riprendiamo all'arrivo, oppure l'autista parte in anticipo con i bagagli. Biglietti di treno e voli li prenotate voi."),
        ul(
          "Un treno all'alba da Delhi permette di essere ad Agra in mattinata.",
          "Da Udaipur e Jaipur partono voli interni per Delhi e altre città.",
          "Per Varanasi il volo da Delhi è la soluzione più pratica.",
          "Nel preventivo indichiamo chiaramente i giorni in cui l'auto non serve."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Shopping e souvenir",
      blocks: [
        p("Jaipur è famosa per tessuti stampati a mano, gioielli e pietre; Agra per il marmo intarsiato; Delhi per i mercati come Dilli Haat e Khan Market. Le soste per lo shopping le decidete voi: se non volete fermarvi in negozi, ditelo all'autista. Contrattare è normale nei mercati, meno nei negozi a prezzo fisso."),
      ],
    },
    {
      kind: "other",
      heading: "Rishikesh e il Gange",
      blocks: [
        p("Chi cerca un finale più tranquillo può aggiungere [Rishikesh](/delhi-to-rishikesh-cab), a circa 240 km da Delhi, dove il Gange esce dalle montagne. Ashram e scuole di yoga si trovano intorno a Laxman Jhula e Ram Jhula; alcune zone sono pedonali e l'autista si ferma al parcheggio più vicino. La sera, la cerimonia del Ganga Aarti a [Haridwar](/delhi-to-haridwar-cab-service) è uno spettacolo intenso. Corsi e alloggi si prenotano direttamente; carne e alcol sono limitati nelle città sante."),
      ],
    },
    {
      kind: "book",
      heading: "Richiedi la tua auto con autista",
      blocks: [
        p("Mandateci date e luoghi che volete vedere. Rispondiamo con un preventivo scritto in rupie e una proposta di itinerario giorno per giorno."),
      ],
    },
  ],
  faqs: [
    { question: "Quanto costa un'auto con autista in India?", answer: "Fuori città: berlina ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, più indennità dell'autista, pedaggi e tasse. Una giornata a Delhi (8 ore, 80 km) da ₹2.000 in berlina." },
    { question: "Dove dorme l'autista?", answer: "L'indennità giornaliera copre vitto e alloggio; molti hotel hanno stanze per gli autisti." },
    { question: "L'autista parla italiano?", answer: "Quasi mai. Gli autisti parlano hindi e un inglese variabile; il nostro staff parla inglese e hindi." },
    { question: "Il Taj Mahal è aperto il venerdì?", answer: "No, il venerdì è chiuso ai visitatori." },
    { question: "Si può viaggiare ad agosto?", answer: "Sì, durante il monsone. Piove a tratti; prevedete tappe più brevi e margine per il traffico." },
    { question: "Posso pagare in euro?", answer: "I prezzi sono in rupie; la vostra banca converte." },
    { question: "Qual è la differenza di fuso orario?", answer: "L'India è 4 ore e 30 minuti avanti in inverno e 3 ore e 30 in estate." },
    { question: "Serve la patente internazionale?", answer: "No, guida l'autista. Servono solo passaporto e visto." },
    { question: "Che auto consigliate per un viaggio di nozze?", answer: "L'Innova Crysta, per comfort e spazio per le valigie." },
    { question: "Si può combinare auto e treno?", answer: "Sì. Vi accompagniamo in stazione e vi riprendiamo all'arrivo; i biglietti del treno li prenotate voi." },
    { question: "L'autista ci porta nei negozi?", answer: "Solo se lo chiedete. Le soste le decidete voi." },
    { question: "Quanti giorni servono per il Triangolo d'Oro?", answer: "Da cinque a sette giorni per Delhi, Agra e Jaipur; dodici giorni o più per aggiungere Jodhpur e Udaipur." },
    { question: "Ci sono seggiolini per bambini?", answer: "Non sono standard nei taxi indiani. Portate un rialzo e segnalatelo alla prenotazione." },
    { question: "Si può chiedere un autista con un buon inglese?", answer: "Sì, ditelo al momento della prenotazione e vi diremo chi è disponibile per le vostre date." },
  ],
}
