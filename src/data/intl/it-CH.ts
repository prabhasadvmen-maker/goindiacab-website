import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"
import { IT_RATES, IT_UI } from "./it-rates"

export const itCH: InternationalPage = {
  locale: "it-CH",
  code: "ch-it",
  country: "Svizzera italiana",
  short: "Ticino",
  flag: "🇨🇭",
  lang: "it",
  inlineLinks: true,
  related: ["de-CH", "fr-CH", "it-IT", "de-AT"],
  h1: "Auto privata con autista in India per viaggiatori dal Ticino",
  h1Tagline: "Amritsar, il Punjab e le colline dell'Himachal, oltre al Taj Mahal",
  metaTitle: "Auto privata con autista in India dal Ticino – Amritsar e Himachal",
  metaDescription:
    "Dal Ticino all'India: auto privata con autista da Delhi ad Amritsar, Dalhousie, Dharamsala e al Taj Mahal. Veicoli comodi come l'Innova Crysta, prezzo scritto in rupie.",
  metaDescriptionShort: "Amritsar, Punjab e Himachal con autista per viaggiatori ticinesi",
  primaryKeyword: "auto con autista India",
  secondaryKeywords: ["Delhi Amritsar in auto", "Tempio d'Oro Amritsar", "Dalhousie Himachal", "transfer aeroporto Delhi"],
  intro:
    "Partite da Lugano o da Zurigo per Delhi? Prenotate un'auto privata con autista verso Amritsar, le colline dell'Himachal o il Taj Mahal, con un prezzo scritto prima del viaggio. Tariffe qui sopra o [su WhatsApp](" + WA + ").",
  ui: IT_UI,
  sections: [
    {
      kind: "intro",
      heading: "Un'India diversa: Punjab e Himalaya occidentale",
      blocks: [
        p("Chi ha già visto il Triangolo d'Oro, o chi cerca un viaggio meno affollato, trova a nord-ovest di Delhi un'India diversa: il **Punjab**, con il **Tempio d'Oro di Amritsar**, e le colline dell'**Himachal Pradesh**, con villaggi tra i cedri, vecchie stazioni climatiche britanniche come **Dalhousie** e la comunità tibetana di **McLeod Ganj**. Per chi viene da una regione di laghi e montagne, sono paesaggi in qualche modo familiari."),
        p("Sono luoghi lontani da Delhi e collegati da strade lunghe, l'ultima parte in salita. Un'**auto privata con autista**, comoda e prenotata in anticipo, rende il viaggio molto più semplice. **Go India Cab** è una compagnia di taxi con sede a Delhi: forniamo veicolo, autista e preventivo scritto in rupie. Non prenotiamo hotel o escursioni. Lo staff parla inglese e hindi; gli autisti parlano hindi e un inglese variabile."),
      ],
    },
    {
      kind: "why",
      heading: "Perché un'auto privata",
      blocks: [
        ul(
          "**Comfort sulle lunghe distanze** con Innova Crysta o Hycross.",
          "**Prezzo scritto** con chilometri, indennità dell'autista, pedaggi e tasse degli Stati separati.",
          "**Autisti abituati alle strade di collina** dell'Himachal.",
          "**Soste ai dhaba** del Punjab, famosi per la cucina.",
          "**Lo stesso autista** per tutto il viaggio.",
          "**Assistenza 24 ore su 24** per telefono e WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arrivo a Delhi",
      blocks: [
        p("I voli dalla Svizzera, con o senza scalo, arrivano al **Terminal 3 dell'aeroporto Indira Gandhi**. L'India è **4 ore e 30 minuti avanti rispetto alla Svizzera in inverno**, 3 ore e 30 in estate. Comunicateci numero di volo, passeggeri e bagagli: l'autista segue il volo e vi aspetta nella zona di ritiro davanti agli arrivi."),
        p("Dopo un volo notturno conviene dormire una notte a Delhi (gli hotel di Aerocity sono a 10–15 minuti) e partire presto il giorno dopo, prima del traffico."),
      ],
    },
    {
      kind: "other",
      heading: "Amritsar e il Tempio d'Oro",
      blocks: [
        p("[Amritsar](/delhi-to-amritsar-cab-service) dista circa 450 km da Delhi, 8–9 ore sulla NH-44 attraverso Panipat, Ambala e Ludhiana. Molti viaggiatori fanno una sosta a pranzo nei dhaba di **Murthal**, appena fuori Delhi, noti per i paratha."),
        ul(
          "**Harmandir Sahib (Tempio d'Oro):** aperto giorno e notte; il langar, la cucina comunitaria, serve pasti gratuiti a migliaia di persone. Testa coperta e piedi scalzi.",
          "**Jallianwala Bagh:** il giardino memoriale del massacro del 1919, a pochi passi dal tempio.",
          "**Cerimonia al confine di Attari–Wagah:** la cerimonia dell'ammainabandiera al confine con il Pakistan, a circa 30 km dalla città; arrivate presto, i controlli di sicurezza sono lunghi.",
          "**Città vecchia:** bazar e cucina punjabi, dal kulcha al lassi."
        ),
        p("Lungo la strada si possono spezzare le tappe a [Chandigarh](/delhi-to-chandigarh-cab), la città progettata da Le Corbusier, interessante per chi ama l'architettura moderna, o a [Ludhiana](/delhi-to-ludhiana-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Le colline dell'Himachal",
      blocks: [
        table(
          ["Da Amritsar a", "Distanza circa", "Tempo", "Per chi"],
          [
            ["Dalhousie", "~190 km", "5–6 ore", "Passeggiate tra i pini, villaggio di Khajjiar"],
            ["Dharamsala / McLeod Ganj", "~200 km", "5–6 ore", "Cultura tibetana, escursione a Triund"],
            ["Kasol (valle di Parvati)", "~350 km", "9–10 ore", "Paesaggi fluviali, atmosfera giovane"],
          ],
          "Tempi indicativi; in collina la media è di 25–35 km/h."
        ),
        p("Pagine utili: [Delhi–Dalhousie](/delhi-to-dalhousie-cab-service), [Delhi–Dharamsala](/delhi-to-dharamshala-cab-service), [Delhi–Kasol](/delhi-to-kasol-cab-service). Tra luglio e settembre il monsone può causare frane: lasciate giorni di margine. In inverno Dalhousie e McLeod Ganj sono raggiungibili ma fredde, a volte con neve."),
      ],
    },
    {
      kind: "outstation",
      heading: "Itinerario di 10 giorni",
      blocks: [
        ol(
          "Giorno 1 – Arrivo a Delhi.",
          "Giorno 2 – Delhi → Chandigarh (circa 250 km), giardino delle rocce e architettura.",
          "Giorno 3 – Chandigarh → Amritsar (circa 230 km), Tempio d'Oro la sera.",
          "Giorno 4 – Amritsar e cerimonia di Attari–Wagah.",
          "Giorno 5 – Amritsar → Dalhousie.",
          "Giorno 6 – Khajjiar e passeggiate.",
          "Giorno 7 – Dalhousie → McLeod Ganj.",
          "Giorno 8 – McLeod Ganj, Triund o monasteri.",
          "Giorno 9 – McLeod Ganj → Delhi (giornata lunga) o volo da Kangra.",
          "Giorno 10 – Partenza."
        ),
        p("L'autista resta con voi tutto il viaggio; la sua indennità giornaliera copre vitto e alloggio. Se rientrate in aereo da Kangra (Gaggal), il ritorno dell'auto a Delhi è indicato nel preventivo."),
        outstationRates(IT_RATES),
      ],
    },
    {
      kind: "city",
      heading: "Se avete un giorno in più",
      blocks: [
        h3("Agra"),
        p("Circa 230 km da Delhi. **Il Taj Mahal è chiuso il venerdì.** Ingresso per stranieri ₹1.100, più ₹200 per il mausoleo. Andata e ritorno in giornata: vedi [Agra in giornata](/delhi-to-agra-same-day-return-taxi)."),
        h3("Delhi"),
        p("Il gurdwara Bangla Sahib, ottimo dopo Amritsar, la tomba di Humayun e la Vecchia Delhi; vedi [taxi a Delhi](/cab-service-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Tariffe e pagamento",
      blocks: [
        p("Prezzi in **rupie indiane**; la banca converte in franchi svizzeri. **Inclusi:** veicolo, carburante, autista, chilometri concordati. **Esclusi:** indennità dell'autista, pedaggi, parcheggi, tasse d'ingresso degli Stati (Punjab e Himachal Pradesh hanno le loro), supplemento notturno e GST, salvo diversa indicazione. Per una giornata a Delhi:"),
        localRates(IT_RATES),
        p("Per bloccare la data basta un acconto contenuto; il resto si salda secondo quanto scritto nella conferma. I metodi di pagamento accettati sono elencati nella pagina di prenotazione. Carta svizzera rifiutata? Contattateci via [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Consigli pratici",
      blocks: [
        ul(
          "**Visto:** gli svizzeri hanno bisogno del visto; e-Visa solo su indianvisaonline.gov.in.",
          "**Stagioni:** Punjab da ottobre a marzo (dicembre–gennaio con nebbia); colline da marzo a giugno e da settembre a novembre.",
          "**Mal d'auto:** strade di collina molto tortuose; portate pastiglie e chiedete pause.",
          "**Gurdwara:** testa coperta (foulard disponibili all'ingresso), niente tabacco né alcol.",
          "**Mancia:** facoltativa; consueta a fine viaggio.",
          "**Contanti:** utili nei villaggi di collina."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Come prenotare",
      blocks: [
        ol(
          "Inserite partenza, destinazione e data qui sopra, o mandate l'itinerario su WhatsApp.",
          "Scegliete il veicolo.",
          "Confermate con l'acconto.",
          "Ricevete i dati dell'autista prima della partenza."
        ),
        p("Altre informazioni nella [pagina per i viaggiatori internazionali](/international-cab-service); in tedesco la [pagina Svizzera](/de-ch/private-car-with-driver-delhi-india), in francese la [pagina Svizzera romanda](/fr-ch/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "La cucina del Punjab lungo la strada",
      blocks: [
        p("Viaggiare in auto verso Amritsar significa anche scoprire la cucina punjabi nei **dhaba**, i ristoranti lungo la strada. Molti piatti sono vegetariani e sostanziosi: paratha ripieni con burro e yogurt, dal makhani, sarson da saag con makki di roti in inverno, e il lassi servito in grandi bicchieri. Ad Amritsar si provano l'Amritsari kulcha e il pesce fritto nei locali della città vecchia."),
        ul(
          "Chiedete \"less spicy\" se non siete abituati al piccante.",
          "Bevete acqua in bottiglia sigillata.",
          "Scegliete posti affollati: il cibo gira in fretta ed è più fresco.",
          "Il langar del Tempio d'Oro è gratuito e aperto a tutti; sedetevi a terra con gli altri."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Chandigarh e Le Corbusier",
      blocks: [
        p("Sulla strada per Amritsar o per le colline, [Chandigarh](/delhi-to-chandigarh-cab) merita una sosta per chi ama l'architettura. La città fu progettata da Le Corbusier negli anni Cinquanta; il Complesso del Campidoglio fa parte dei siti UNESCO dedicati all'opera dell'architetto svizzero. Il Rock Garden di Nek Chand, costruito con materiali di recupero, è una visita curiosa e adatta a tutti."),
      ],
    },
    {
      kind: "other",
      heading: "Viaggiare in inverno nel Punjab",
      blocks: [
        p("Da dicembre a gennaio il Punjab è freddo per gli standard indiani, con notti vicine ai 5 °C e una **nebbia fitta** al mattino che può ridurre la visibilità a pochi metri. L'autista guida con prudenza; noi spostiamo le partenze a metà mattina e accorciamo le tappe. È anche la stagione dei matrimoni, con hotel e strade affollati nei fine settimana."),
        p("Ottobre-novembre e febbraio-marzo sono i mesi più piacevoli per il Punjab; per le colline dell'Himachal sono ideali marzo-giugno e settembre-novembre."),
      ],
    },
    {
      kind: "other",
      heading: "Com'è la strada verso nord",
      blocks: [
        p("Fino a Chandigarh e Ludhiana la **NH-44** è una strada ampia a più corsie, trafficata ma scorrevole. Dopo Pathankot o verso Dharamsala le strade diventano strette e tortuose; autobus e camion arrivano in curva e si annunciano con il clacson. In collina la media scende a 25–35 km/h. Guidiamo solo di giorno sulle strade di montagna e, dopo piogge forti, l'autista può attendere che un tratto venga riaperto."),
        ul(
          "Le stazioni di servizio in collina sono meno frequenti; l'autista ne tiene conto.",
          "La copertura telefonica può mancare su alcuni tratti.",
          "In inverno alcune strade alte possono essere ghiacciate.",
          "Per il mal d'auto, sedetevi davanti e chiedete pause."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Gurdwara Bangla Sahib a Delhi",
      blocks: [
        p("Se avete visitato Amritsar, a Delhi vale una sosta al **Gurdwara Bangla Sahib**, vicino a Connaught Place: un luogo di culto sikh con una vasca sacra e un langar che serve pasti gratuiti ogni giorno. Valgono le stesse regole del Tempio d'Oro: testa coperta, piedi scalzi, niente tabacco né alcol. È facile da inserire in un pacchetto orario a Delhi il giorno dell'arrivo o della partenza."),
      ],
    },
    {
      kind: "book",
      heading: "Richiedi il tuo preventivo",
      blocks: [
        p("Diteci date, tappe e numero di viaggiatori. Rispondiamo con un preventivo scritto in rupie e un piano di viaggio realistico."),
      ],
    },
  ],
  faqs: [
    { question: "Quanto dista Amritsar da Delhi?", answer: "Circa 450 km, 8–9 ore di strada." },
    { question: "Si può vedere la cerimonia di Wagah?", answer: "Sì, il confine di Attari–Wagah è a circa 30 km da Amritsar. Arrivate presto per i controlli." },
    { question: "Quale auto per le strade di collina?", answer: "L'Innova Crysta o l'Hycross, più stabili e comode di una berlina." },
    { question: "Quanto costa l'auto con autista?", answer: "Berlina ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km fuori città, più indennità, pedaggi e tasse." },
    { question: "Posso finire il viaggio a Dharamsala?", answer: "Sì, ad esempio volando da Kangra. Il rientro dell'auto a Delhi è indicato nel preventivo." },
    { question: "L'autista parla italiano?", answer: "No, gli autisti parlano hindi e un inglese variabile." },
    { question: "Qual è la differenza di fuso orario?", answer: "L'India è 4 ore e 30 minuti avanti in inverno e 3 ore e 30 in estate." },
    { question: "Il Taj Mahal è aperto il venerdì?", answer: "No, è chiuso il venerdì." },
    { question: "Posso pagare in franchi?", answer: "I prezzi sono in rupie; la vostra banca converte." },
    { question: "Dove si mangia bene lungo la strada per Amritsar?", answer: "Nei dhaba di Murthal, appena fuori Delhi, famosi per i paratha; ad Amritsar provate l'Amritsari kulcha." },
    { question: "Quanto dista Dalhousie da Amritsar?", answer: "Circa 190 km, 5–6 ore di strada." },
    { question: "Quando si svolge la cerimonia di Attari–Wagah?", answer: "Ogni giorno nel tardo pomeriggio, prima del tramonto; l'orario cambia con le stagioni. Arrivate con largo anticipo." },
    { question: "Si può dormire a Chandigarh lungo la strada?", answer: "Sì, Chandigarh è a metà strada verso Amritsar e le colline ed è una buona tappa notturna." },
    { question: "Ci sono seggiolini per bambini?", answer: "Non sono standard nei taxi indiani; portate un rialzo se serve." },
    { question: "Quanto dista McLeod Ganj da Delhi?", answer: "Circa 480 km, 10–12 ore di strada; molti si fermano una notte a Chandigarh o arrivano da Amritsar." },
    { question: "Serve un'auto grande per due persone?", answer: "Per due persone in pianura basta una berlina; in collina l'Innova Crysta è più comoda." },
  ],
}
