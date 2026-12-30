import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { HUB, Q, S, WA, img, type ItPage } from "./shared"

const VISTO = "/it-it/visto-india"
const TRI = "/it-it/triangolo-d-oro-india"
const QUANDO = "/it-it/quando-andare-in-india"
const NORD = "/it-it/tour-india-del-nord"
const VAR = "/it-it/varanasi-cosa-vedere"

// Day hire (8 h / 80 km) and Delhi–Agra day return: approved rates, 1 € = ₹99.75.
// India Biennale pass, Akshardham hours and closed days: same verified figures as our UAE guide to Delhi (December 2026).
// Keywords: Google Keyword Planner, Italy, December 2026.
export const delhi: ItPage = {
  slug: "delhi-cosa-vedere",
  navTitle: "Cosa vedere a Delhi",
  navNote: "Forte Rosso, Qutub Minar, Old Delhi, templi, mercati e giorni di chiusura",
  metaTitle: "Cosa vedere a Delhi nel 2027: luoghi e taxi con autista",
  metaDescription: "Cosa vedere a Delhi nel 2027: 12 luoghi, orari e biglietti, itinerario di 2 giorni in taxi con autista e listino dei veicoli in rupie e in euro.",
  h1: "Cosa vedere a Delhi 2027",
  h1Tagline: "Tour in taxi con autista",
  h1Stacked: true,
  primaryKeyword: "cosa vedere a delhi",
  ctaHeading: "Prenotate un'auto per visitare Delhi",
  intro: "**Cosa vedere a Delhi?** Le tappe principali sono **Forte Rosso, Jama Masjid, Chandni Chowk, Tomba di Humayun, Qutub Minar, India Gate e Tempio del Loto**. Due giorni bastano per vederle senza correre, uno solo obbliga a scegliere. Un'auto con autista per 8 ore costa **₹2.000, circa 20 €**, e vi evita di attraversare la città in cerca di un taxi.",
  quick: {
    q: "Cosa vedere a Nuova Delhi in due giorni?",
    a: "**Primo giorno:** Forte Rosso, Jama Masjid, Chandni Chowk e India Gate. **Secondo giorno:** Tomba di Humayun, Lodi Gardens, Tempio del Loto e Qutub Minar. Evitate il **lunedì** per Forte Rosso, Tempio del Loto e Akshardham. Fino al **21 marzo 2027** undici monumenti si visitano con il pass della India Biennale, da ₹100 al giorno.",
  },
  hero: img("uae/couple-red-fort-delhi", "Davanti al Forte Rosso di Delhi", "Coppia di viaggiatori con cappello davanti alle mura di arenaria del Forte Rosso a Delhi"),
  sections: [
    S("Nuova Delhi cosa vedere: le 12 attrazioni principali",
      table(
        ["Luogo", "Zona", "Tempo", "Chiusura"],
        [
          ["Forte Rosso", "Old Delhi", "2 ore", "Lunedì"],
          ["Jama Masjid", "Old Delhi", "45 minuti", "Pause durante la preghiera"],
          ["Chandni Chowk", "Old Delhi", "2 ore", "Molti negozi la domenica"],
          ["Raj Ghat", "Lungofiume", "30 minuti", "Lunedì"],
          ["India Gate", "Centro", "45 minuti", "Mai"],
          ["Gurudwara Bangla Sahib", "Centro", "1 ora", "Mai"],
          ["Tomba di Humayun", "Sud-est", "1 ora e mezza", "Nessuna fissa"],
          ["Lodi Gardens", "Sud", "1 ora", "Mai"],
          ["Tempio del Loto", "Sud", "1 ora", "Lunedì"],
          ["Qutub Minar", "Sud", "1 ora e mezza", "Nessuna fissa"],
          ["Hauz Khas", "Sud", "1 ora", "Nessuna fissa"],
          ["Akshardham", "Est", "3 ore", "Lunedì"],
        ],
        "Orari e chiusure possono cambiare per festività e lavori: verificateli il giorno prima."
      ),
      "La capitale è in realtà una somma di città. Ogni dinastia ne ha costruita una accanto alla precedente, senza cancellarla. Per questo una torre del XII secolo e un ministero degli anni Trenta possono trovarsi a mezz'ora di distanza.",
      "Il modo giusto di orientarsi è pensare a tre blocchi: **Old Delhi** a nord, il centro monumentale attorno all'India Gate e il sud con giardini, tombe e quartieri moderni."
    ),
    S("Taxi con autista a Delhi: listino 2027 per i giorni fuori città",
      "In città conviene il pacchetto da otto ore. Quando partite per Agra o Jaipur, il taxi si paga a giornata.",
      fleetTable("it", [2, 5], "Tariffe 2027 per veicolo: 250 km al giorno e ₹500 per l'autista compresi. Cambio indicativo: 1 € = ₹99,75. Pedaggi, parcheggi, tasse e GST a parte."),
      "In quattro con le valigie scegliete la Innova Crysta: nel traffico di Delhi un sedile comodo vale più di un museo in più."
    ),
    S("Delhi cosa vedere in un giorno: itinerario ora per ora",
      table(
        ["Ora", "Tappa"],
        [
          ["8:00", "Jama Masjid, prima dei gruppi"],
          ["9:00", "Risciò tra i vicoli di Chandni Chowk"],
          ["10:30", "Forte Rosso"],
          ["12:30", "Pranzo e spostamento verso sud"],
          ["14:30", "Tomba di Humayun"],
          ["16:30", "Qutub Minar con la luce calda"],
          ["18:30", "India Gate illuminato"],
        ],
        "Di lunedì sostituite il Forte Rosso con il Gurudwara Bangla Sahib."
      ),
      "Vedere **Delhi in un giorno** è possibile a tre condizioni: partire presto, pranzare in fretta e non aggiungere nulla. Il tratto più lento è quello di mezzogiorno, da Old Delhi alla zona sud, che può richiedere un'ora.",
      "Avete soltanto uno scalo di otto o dieci ore? Uscite dall'aeroporto solo con il visto già approvato e limitatevi a due luoghi vicini tra loro, per esempio Qutub Minar e Lodi Gardens. Rientrate almeno quattro ore prima del volo."
    ),
    S("Cosa visitare a Delhi in 2 o 3 giorni",
      h3("Primo giorno: la città dei Moghul"),
      "Mattina a Old Delhi con moschea, mercato e fortezza. Dopo pranzo riposatevi: il caldo e il rumore pesano più del previsto. Verso le cinque raggiungete Kartavya Path e camminate fino all'India Gate.",
      h3("Secondo giorno: giardini, tombe e torri"),
      "Cominciate dalla Tomba di Humayun, attraversate i Lodi Gardens, fermatevi al Tempio del Loto e chiudete al Qutub Minar. Cenate a Mehrauli o a Hauz Khas, dove i ristoranti sono tanti e di buon livello.",
      h3("Terzo giorno: a scelta"),
      "Tre idee diverse: il complesso di **Akshardham** con lo spettacolo d'acqua serale, una mattina di musei e una di shopping, oppure la gita ad Agra. L'andata e ritorno in giornata per il Taj Mahal costa **₹6.048 con la berlina**, circa 61 €, e dura dalle dodici alle quattordici ore.",
      "Chi vuole proseguire con calma verso Agra e Jaipur trova il percorso nella guida al [Triangolo d'Oro in India](" + TRI + ")."
    ),
    S("Biglietti a Delhi: il pass per 11 monumenti fino al 21 marzo 2027",
      "Una novità che poche guide riportano. Dal **4 dicembre 2026 al 21 marzo 2027**, durante la **India Biennale**, undici monumenti protetti della città non vendono il normale biglietto singolo: si entra con un pass.",
      table(
        ["Pass", "Prezzo indicato", "Per chi"],
        [
          ["1 giorno", "₹100, circa 1 €", "Chi ha una sola giornata"],
          ["3 giorni", "₹200, circa 2 €", "Chi resta due o tre giorni"],
        ],
        "Prezzi riportati da Time Out Delhi a dicembre 2026. Verificate le condizioni all'ingresso."
      ),
      "Tra i luoghi inclusi ci sono **Forte Rosso, Qutub Minar e Tomba di Humayun**. Rispetto alle tariffe abituali per stranieri il risparmio è notevole. Dal 22 marzo dovrebbero tornare i biglietti ordinari, salvo proroghe.",
      "Templi, moschee e gurdwara hanno regole proprie e nella maggior parte dei casi sono gratuiti. Il Taj Mahal, che si trova ad Agra, non rientra nel pass."
    ),
    S("Forte Rosso di Delhi: cosa sapere prima della visita",
      "Il **Forte Rosso** fu la reggia di Shah Jahan, lo stesso imperatore del Taj Mahal, quando nel 1638 decise di spostare la corte da Agra a Delhi. Le mura di arenaria corrono per oltre due chilometri. Ogni 15 agosto, dal bastione principale, il primo ministro parla alla nazione.",
      "Si entra dalla **Porta di Lahore** e si attraversa un bazar coperto, un tempo riservato ai fornitori della corte. In fondo si aprono i giardini, con la sala delle udienze pubbliche, i bagni e i padiglioni di marmo. Molte decorazioni furono asportate nell'Ottocento, perciò serve un po' di immaginazione.",
      ol(
        "Arrivate alle nove e mezza, quando la fila dei controlli è breve.",
        "Lasciate in auto power bank, attrezzi e cibo.",
        "Dedicate mezz'ora ai musei dentro le vecchie caserme.",
        "Uscite dal lato di Chandni Chowk, se volete proseguire a piedi."
      ),
      "Il **Red Fort**, come lo troverete sui cartelli, è chiuso il lunedì. Anche nei giorni vicini al 26 gennaio e al 15 agosto l'accesso può essere sospeso."
    ),
    { photo: img("jp/friends-rickshaw-old-delhi", "Un giro in risciò a Old Delhi", "Quattro ragazze sorridenti intorno al manubrio di un risciò a pedali in una via trafficata di Delhi"), ...S("Old Delhi e Chandni Chowk: la vecchia città",
      "**Old Delhi**, la **Vecchia Delhi**, è il quartiere che vi resterà addosso. Fili elettrici aggrovigliati, carretti, scimmie sui cornicioni, profumo di cardamomo e di fritto. **Chandni Chowk** è la sua arteria principale, in parte pedonale durante il giorno.",
      "Ogni vicolo vende una cosa sola. In **Dariba Kalan** si lavora l'argento, a **Kinari Bazar** si trovano nastri e bordi dorati, a **Khari Baoli** sacchi di curcuma e peperoncino alti come una persona. Salite sulla terrazza sopra il mercato delle spezie per una vista che ripaga le scale.",
      "Il **risciò a pedali** è il mezzo più adatto. Stabilite in anticipo durata e cifra per tutto il gruppo, non a persona, e mostrate il punto di ritorno sul telefono. Per capire davvero la zona, però, almeno mezz'ora va fatta a piedi.",
      "Tenete lo zaino davanti e una sola banconota in tasca. I borseggi non sono frequenti, ma la calca è il posto ideale per distrarsi."
    ) },
    S("Jama Masjid: visitare la grande moschea di Delhi",
      "La **Jama Masjid** è la **moschea di Delhi** per eccellenza, voluta da Shah Jahan e completata nel 1656. Il cortile può accogliere circa venticinquemila fedeli. Dalla scalinata orientale si vede tutta la città vecchia, con il Forte Rosso sullo sfondo.",
      "I visitatori possono entrare fuori dagli orari di preghiera. Servono braccia e gambe coperte; all'ingresso si noleggiano tuniche colorate. Le scarpe si lasciano a un custode, a cui si dà una piccola mancia, oppure si portano in una borsa.",
      "Per fotocamere e telefoni può essere chiesto un pagamento. Pagate soltanto allo sportello, facendovi dare una ricevuta: capita che qualcuno, sulle scale, si inventi tariffe.",
      "Uscendo dalla porta sud vi trovate tra le griglie di **Matia Mahal**, la strada dei kebab. La sera, durante il Ramadan, è uno degli spettacoli gastronomici più intensi dell'India."
    ),
    { photo: img("my/friends-fountain-humayuns-tomb-delhi", "La Tomba di Humayun, Delhi", "Sei amici accanto a una fontana con la cupola bianca e l'arenaria rossa della Tomba di Humayun alle spalle"), ...S("Tomba di Humayun: il modello del Taj Mahal",
      "La **Tomba di Humayun** è, per molti visitatori, la più bella sorpresa della capitale. La commissionò la vedova dell'imperatore, Haji Begum, intorno al 1565. Fu il primo grande mausoleo-giardino del subcontinente e anticipa di quasi un secolo quello più famoso di Agra.",
      "Percorrete il vialetto centrale senza fermarvi, poi giratevi: l'effetto della cupola che cresce tra i canali d'acqua è studiato apposta. Nel complesso ci sono altre tombe, tra cui quella ottagonale di **Isa Khan**, più antica e spesso deserta.",
      "Il momento migliore è l'ultima ora prima della chiusura, con l'arenaria che passa dall'arancio al viola. Nelle vicinanze si trova il **santuario di Nizamuddin**: il giovedì sera i musicisti cantano qawwali, i canti mistici sufi. È un luogo di fede molto affollato, da visitare con rispetto e senza borse ingombranti.",
      "A dieci minuti c'è anche **Sunder Nursery**, un parco restaurato perfetto per un picnic con i bambini."
    ) },
    S("Qutub Minar: la torre simbolo di Delhi",
      "Il **Qutub Minar**, scritto anche **Qutb Minar**, è un minareto di mattoni alto quasi **73 metri**. I lavori iniziarono alla fine del XII secolo, dopo la conquista della città da parte dei sultani, e proseguirono per generazioni. Le fasce scolpite mescolano versetti del Corano e motivi vegetali.",
      "La torre non si può salire, ma il parco archeologico attorno merita almeno un'ora. Cercate la **colonna di ferro**: ha circa sedici secoli e quasi nessuna traccia di ruggine, un piccolo mistero spiegato dalla sua composizione ricca di fosforo.",
      "Accanto restano gli archi della moschea Quwwat-ul-Islam, costruita con pietre di templi più antichi, e la base di una seconda torre mai finita, che avrebbe dovuto essere alta il doppio.",
      "Gli aerei in atterraggio passano proprio dietro il minareto. Con un po' di pazienza porterete a casa una foto che unisce ottocento anni in un solo scatto."
    ),
    { photo: img("uae/couple-lotus-temple-delhi", "Al Tempio del Loto di Delhi", "Ragazza e ragazzo con occhiali da sole nei giardini del Tempio del Loto a Delhi"), ...S("Tempio del Loto: architettura e silenzio",
      "Il **Tempio del Loto di Delhi** appartiene alla fede bahá'í ed è aperto a chiunque, di qualsiasi religione o di nessuna. È formato da **27 petali di marmo** e fu inaugurato nel 1986 su progetto dell'architetto iraniano Fariborz Sahba.",
      "Dentro non ci sono altari, statue o prediche. Ci si siede e si tace. In una città che non smette mai di suonare il clacson, quei dieci minuti valgono la deviazione.",
      ol(
        "L'ingresso è gratuito, ma nei fine settimana la coda può superare un'ora.",
        "Si entra scalzi: all'ingresso danno un sacchetto per le scarpe.",
        "All'interno non si scattano foto.",
        "Il **lunedì è chiuso**, e gli orari cambiano tra estate e inverno."
      ),
      "Il **Lotus Temple** si raggiunge bene anche in metropolitana, con la fermata Kalkaji Mandir. Per la fotografia frontale arrivate a metà mattina, quando il sole illumina i petali verso l'ingresso."
    ) },
    { photo: img("uae/couple-gurudwara-bangla-sahib-delhi", "Gurudwara Bangla Sahib, Delhi", "Coppia di viaggiatori davanti al tempio sikh Bangla Sahib con le cupole dorate"), ...S("Gurudwara Bangla Sahib: il tempio sikh in centro",
      "Il **Gurudwara Bangla Sahib** è il più importante luogo di culto sikh della capitale, a pochi passi da Connaught Place. Le cupole d'oro si riflettono in una grande vasca, e la musica sacra accompagna i visitatori dall'alba a notte inoltrata.",
      "È sempre aperto e gratuito, il che lo rende perfetto per un lunedì o per la sera dell'arrivo. Prima di entrare si lasciano le scarpe, si lavano i piedi e ci si copre il capo. C'è un ufficio per gli stranieri che presta i foulard e, spesso, offre una breve spiegazione.",
      "Non perdete il **langar**, la mensa comunitaria. Ci si siede per terra in lunghe file, senza distinzione di religione o di ceto, e si mangia ciò che i volontari hanno cucinato. Potete aiutare a stendere le focacce, come fanno in molti.",
      "Non serve un'offerta fissa. Se volete contribuire usate le cassette ufficiali, non le mani di chi vi avvicina fuori."
    ) },
    S("Akshardham: orari, spettacolo e regole d'ingresso",
      "Il **Tempio Akshardham** sorge sulla riva orientale dello Yamuna ed è stato inaugurato nel 2005. Sembra antichissimo, invece è opera recente di migliaia di artigiani che hanno scolpito pietra rosa e marmo senza struttura in acciaio.",
      table(
        ["Informazione", "Dettaglio"],
        [
          ["Giorni", "Da martedì a domenica"],
          ["Primo e ultimo ingresso", "10:00 e 18:30"],
          ["Complesso", "Gratuito"],
          ["Mostre", "₹260, circa 2,60 €"],
          ["Spettacolo d'acqua", "₹110, circa 1,10 €"],
        ],
        "Dati del sito ufficiale raccolti a dicembre 2026."
      ),
      "Le regole sono severe: **telefoni, fotocamere e borse** si depositano all'ingresso. Lasciate tutto in auto e portate con voi soltanto documento e contanti. Le spalle devono essere coperte.",
      "Calcolate tre ore, meglio nel tardo pomeriggio, per vedere anche lo spettacolo al tramonto. Non abbinatelo al Qutub Minar nello stesso giorno: si trovano agli estremi opposti della città."
    ),
    { photo: img("guest-photos/india-gate-delhi-guests-with-driver.jpg", "All'India Gate con il nostro autista", "Tre viaggiatrici e un autista in posa davanti all'India Gate a Delhi"), ...S("India Gate e il centro monumentale",
      "L'**India Gate** è un arco di 42 metri progettato da Edwin Lutyens, l'architetto che disegnò la capitale britannica. Sulle pareti sono incisi migliaia di nomi di soldati. Accanto si trova il National War Memorial, più recente e molto curato.",
      "Da qui parte **Kartavya Path**, il lungo viale che arriva al palazzo presidenziale. La sera diventa il salotto della città: famiglie, venditori di palloncini, ragazzi che si fotografano. È il posto ideale per osservare la vita quotidiana senza fare nulla di particolare.",
      "A pochi minuti ci sono il **Museo Nazionale**, con i reperti della civiltà dell'Indo, e **Connaught Place**, la grande piazza circolare con portici bianchi, bar e librerie. Sotto terra, nell'**Agrasen ki Baoli**, un pozzo a gradini medievale resta nascosto tra i palazzi di uffici.",
      "L'autista non può sostare davanti all'arco: vi lascia lungo il viale e vi riprende in un punto concordato."
    ) },
    S("Lodi Gardens, Hauz Khas e Raj Ghat: la Delhi verde",
      h3("Lodi Gardens"),
      "I **Lodi Gardens** sono un parco pubblico con tombe del Quattrocento e del Cinquecento tra palme e prati. All'alba ci trovate gruppi di yoga della risata, corridori e coppie anziane con il thermos.",
      h3("Hauz Khas"),
      "**Hauz Khas** unisce le rovine di una scuola coranica del Trecento, un laghetto e un villaggio di boutique e locali. Venite un'ora prima del tramonto e restate a cena.",
      h3("Raj Ghat"),
      "**Raj Ghat** è il memoriale di **Gandhi**: una lastra di marmo nero, una fiamma e un prato. Si visita in silenzio e senza scarpe. Chi vuole approfondire può andare al Gandhi Smriti, la casa dove il Mahatma trascorse gli ultimi mesi e fu assassinato nel 1948.",
      "Sono tre luoghi facili da inserire quando siete stanchi di file e metal detector. Costano poco o nulla e mostrano un lato della capitale che pochi si aspettano."
    ),
    { photo: img("uae/visitors-gurudwara-community-kitchen", "Nella cucina di un gurdwara", "Due visitatori scalzi nella grande cucina comunitaria di un tempio sikh, con le piastre per il pane"), ...S("Cosa fare a Delhi: esperienze oltre i monumenti",
      "**Cosa fare a Delhi** quando avete già visto forti e tombe? Provate una di queste esperienze, tutte realizzabili in mezza giornata:",
      ol(
        "Dare una mano nella cucina di un tempio sikh, come i visitatori della foto.",
        "Seguire una lezione di cucina in una casa privata, spesa al mercato compresa.",
        "Camminare tra i murales del **Lodhi Art District**.",
        "Prendere il trenino del **Museo Ferroviario** con i bambini.",
        "Ascoltare un concerto o vedere una mostra all'India Habitat Centre.",
        "Visitare un'associazione che accompagna ex ragazzi di strada come guide del loro quartiere."
      ),
      "Per ciò che riguarda bambini e comunità fragili scegliete solo organizzazioni conosciute e lasciate la fotocamera in borsa. Le visite agli slum organizzate come attrazione, invece, le evitiamo.",
      "Di sera la città offre jazz, birrerie artigianali e cucina di ogni regione indiana. L'età minima per consumare alcol varia a seconda della bevanda e del luogo: portate un documento."
    ) },
    S("Shopping a Delhi: mercati e prezzi",
      table(
        ["Mercato", "Cosa comprare", "Si tratta?"],
        [
          ["Dilli Haat", "Artigianato da tutta l'India", "Poco"],
          ["Janpath", "Abiti leggeri, bigiotteria, borse", "Molto"],
          ["Khan Market", "Libri, tè, cosmetici ayurvedici", "No"],
          ["Sarojini Nagar", "Moda a prezzi minimi", "Poco"],
          ["Khari Baoli", "Spezie e frutta secca", "Sì"],
          ["Central Cottage Industries", "Qualità garantita, prezzo fisso", "No"],
        ]
      ),
      "Per lo **shopping a Delhi** partite dal negozio a prezzo fisso, anche senza comprare. Vi farete un'idea dei valori reali e nei mercati saprete quando fermarvi.",
      "Gli **emporium** suggeriti da sconosciuti o da certi tuk-tuk pagano una commissione a chi vi porta, che poi ritrovate nel conto. Se volete tappeti o gioielli cercate da soli un indirizzo recensito.",
      "Le spezie intere durano più di quelle macinate e passano senza problemi in valigia. Fatele sigillare bene: il profumo del cumino resta nei maglioni per mesi."
    ),
    S("Metro di Delhi, tuk-tuk o auto con autista?",
      table(
        ["Mezzo", "Vantaggi", "Limiti"],
        [
          ["Metro", "Puntuale, economica, climatizzata", "Affollata dalle 8 alle 10 e dalle 17 alle 20"],
          ["Tuk-tuk", "Agile su tragitti brevi", "Trattativa e smog"],
          ["Auto con autista", "Bagagli, attesa, aria condizionata", "Soggetta al traffico"],
        ]
      ),
      "La **metro di Delhi** è tra le migliori dell'Asia e ha una carrozza riservata alle donne. Funziona benissimo per spostamenti singoli, meno per collegare cinque luoghi in una giornata.",
      "Un'auto a disposizione per **8 ore e 80 km** costa ₹2.000 con la berlina (20 €), ₹2.500 con la Ertiga (25 €) e ₹3.500 con la Innova Crysta (35 €). Pedaggi, parcheggi e tasse si aggiungono. Ciò che pagate, in fondo, è il fatto di non dover cercare un mezzo a ogni uscita.",
      "Dentro i vicoli della città vecchia l'auto non entra. Il sistema migliore è farsi lasciare al parcheggio e proseguire in risciò."
    ),
    S("Taxi a Delhi con autista: prezzi 2027 per veicolo",
      "Per girare la città non si paga al chilometro ma a **pacchetto orario**. Il **taxi a Delhi con autista** resta con voi tra una visita e l'altra, e a fine giornata vi riporta in hotel. Ecco il listino completo, dal veicolo per due persone al minibus.",
      table(
        ["Veicolo", "Persone", "8 ore / 80 km", "10 ore / 100 km", "Km extra"],
        [
          ["Berlina (Dzire, Etios)", "2–3", "₹2.000 (20 €)", "₹2.400 (24 €)", "₹12"],
          ["Maruti Ertiga", "3–4", "₹2.500 (25 €)", "₹3.000 (30 €)", "₹15"],
          ["Toyota Innova", "4–5", "₹3.000 (30 €)", "₹3.500 (35 €)", "₹18"],
          ["Toyota Innova Crysta", "4–5", "₹3.500 (35 €)", "₹4.000 (40 €)", "₹20"],
          ["Toyota Innova Hycross", "4–5", "₹3.800 (38 €)", "₹4.300 (43 €)", "₹22"],
          ["Tempo Traveller 12 posti", "8–10", "₹5.500 (55 €)", "₹6.000 (60 €)", "₹25"],
          ["Tempo Traveller 16 posti", "11–14", "₹6.000 (60 €)", "₹6.800 (68 €)", "₹28"],
        ],
        "Pacchetti orari a Delhi e dintorni, prezzo del veicolo intero, 1 € = ₹99,75. Pedaggi, parcheggi, tasse d'ingresso, supplemento notturno e GST non compresi."
      ),
      "Il pacchetto da 8 ore basta per quattro o cinque luoghi. Scegliete quello da 10 se volete anche la cena in centro o lo spettacolo serale di Akshardham. Superato il limite, si paga solo la differenza indicata nell'ultima colonna.",
      "Per uscire dalla città, ad esempio verso Agra o Jaipur, vale invece la tariffa al chilometro spiegata nella pagina [viaggio in India con autista](/it-it/private-car-with-driver-delhi-india)."
    ),
    { photo: img("my/couple-red-roses-delhi-arrivals-hall", "Accoglienza all'aeroporto di Delhi", "Coppia di viaggiatori con un mazzo di rose rosse accolta nella sala arrivi dell'aeroporto di Delhi"), ...S("Dall'aeroporto di Delhi al centro",
      "L'**aeroporto di Nuova Delhi**, Indira Gandhi, si trova a 15–20 km dal centro. I voli intercontinentali usano il **Terminal 3**. Tra controllo passaporti e bagagli mettete in conto da un'ora a un'ora e mezza.",
      ol(
        "**Airport Express:** treno veloce fino alla stazione di Nuova Delhi in circa venti minuti.",
        "**Taxi prepagato:** si compra al banco ufficiale prima dell'uscita.",
        "**Autista con cartello:** vi aspetta agli arrivi e segue il ritardo del volo."
      ),
      "Dopo un volo notturno la terza opzione toglie molti pensieri. Mandate numero di volo e terminal, collegatevi al Wi-Fi e scrivete quando avete le valigie.",
      "Ignorate chi vi avvicina dicendo che il vostro hotel è chiuso o che la strada è bloccata. È il trucco più vecchio dell'aeroporto e termina sempre in un'agenzia «ufficiale» che ufficiale non è."
    ) },
    S("Dove dormire a Delhi: quartieri a confronto",
      table(
        ["Quartiere", "Ideale per", "Da sapere"],
        [
          ["Aerocity", "Arrivi tardivi e voli all'alba", "Moderno, senza atmosfera"],
          ["Connaught Place", "Prima visita", "Centrale, prezzi medio-alti"],
          ["Karol Bagh", "Budget contenuto", "Traffico intenso"],
          ["Sud: Greater Kailash, Hauz Khas", "Coppie e soggiorni lunghi", "B&B eleganti, buoni ristoranti"],
          ["Paharganj", "Zaino in spalla", "Rumoroso, qualità molto variabile"],
        ]
      ),
      "**Dove dormire a Delhi** dipende dall'orario dei voli più che dal gusto. Per una sola notte tra due aerei Aerocity è imbattibile. Per due o tre notti il sud offre case accoglienti con colazione, spesso gestite da famiglie.",
      "Chiedete se la camera dà sulla strada e se l'acqua calda è disponibile a tutte le ore. In inverno domandate anche un purificatore d'aria: molti hotel ne hanno, ma lo consegnano solo su richiesta."
    ),
    S("Cosa mangiare a Delhi",
      "La capitale raccoglie cuochi da ogni Stato, quindi potete assaggiare mezza India senza muovervi. I sapori locali, però, sono questi:",
      ol(
        "**Chole bhature:** ceci speziati con pane fritto gonfio, una colazione impegnativa.",
        "**Paratha di Paranthe Wali Gali:** ripieni di patate, cavolfiore o formaggio, in un vicolo dedicato.",
        "**Butter chicken:** nato qui, si dice, negli anni Cinquanta.",
        "**Nihari e kebab:** specialità musulmane vicino alla grande moschea.",
        "**Jalebi:** spirali dolci e croccanti, da mangiare appena uscite dall'olio.",
        "**Momo:** ravioli tibetani al vapore, serviti con salsa piccante."
      ),
      "Lo street food è parte del gioco, con un po' di prudenza. Aspettate il secondo o terzo giorno, scegliete banchi con molto ricambio e bevete solo da bottiglie chiuse.",
      "Se avete nostalgia di casa, a sud esistono pizzerie dignitose. Ma sarebbe un vero peccato."
    ),
    S("Delhi è pericolosa? Sicurezza, truffe e inquinamento",
      "La maggior parte dei visitatori non ha problemi. I fastidi più probabili sono insistenza, sovrapprezzi e raffreddore. Alcune abitudini riducono quasi tutto:",
      ol(
        "Dopo il buio spostatevi con un mezzo prenotato, non a piedi in zone vuote.",
        "Verificate la targa prima di salire e sedetevi dietro.",
        "Non seguite chi vi offre mappe gratis attorno a Connaught Place.",
        "Portate con voi una fotocopia del passaporto e lasciate l'originale in cassaforte, quando non serve.",
        "Salvate il **112** e l'indirizzo dell'Ambasciata d'Italia, nel quartiere di Chanakyapuri."
      ),
      "L'**inquinamento a Delhi** è un tema serio, soprattutto da fine ottobre a gennaio. Controllate l'indice AQI al mattino. Quando supera i 300 rimandate le visite all'aperto, usate una mascherina FFP2 e scegliete i musei.",
      "Consultate sempre gli avvisi di [Viaggiare Sicuri](https://www.viaggiaresicuri.it/find-country/country/IND) prima della partenza, e di nuovo quando arrivate."
    ),
    S("Visitare Delhi con bambini o con poco movimento",
      "Con i **bambini** alternate un monumento e un gioco. Il Museo Ferroviario, i prati dell'India Gate e il Museo delle Bambole funzionano meglio di tre tombe di fila. Un giro in risciò vale più di qualunque lezione di storia.",
      "Per chi **cammina con fatica** le scelte più semplici sono Qutub Minar, India Gate e Bangla Sahib, quasi interamente in piano. Al Forte Rosso le distanze interne sono lunghe, mentre alla Jama Masjid bisogna salire una scalinata.",
      "Pianificate una pausa vera tra l'una e le quattro. Tornare in hotel sembra una perdita di tempo, ma nessuno apprezza il quinto monumento quando ha sete e i piedi gonfi.",
      "Una sedia a rotelle pieghevole entra nel bagagliaio di una Innova Crysta. Avvisateci prima, così lasciamo libero lo spazio e scegliamo punti di discesa vicini agli ingressi."
    ),
    S("Quando visitare Delhi",
      "I mesi più piacevoli sono **febbraio, marzo e la seconda metà di ottobre**. A dicembre e gennaio il sole di mezzogiorno è gentile, però la nebbia rallenta tutto. Tra maggio e giugno la pietra dei monumenti diventa rovente.",
      "Attorno al **26 gennaio** le strade del centro vengono chiuse per le prove della parata, e nei primi giorni di agosto la zona del Forte Rosso è presidiata. Se capitate in quelle date dedicate il tempo ai quartieri del sud.",
      "Temperature mese per mese e feste sono nella guida su [quando andare in India](" + QUANDO + ").",
      "Per chi arriva dall'Europa c'è un vantaggio nascosto: il fuso è di quattro ore e mezza in avanti in inverno e di tre e mezza in estate. Vi sveglierete tardi il primo giorno, quindi programmate i monumenti del mattino dal secondo."
    ),
    S("Dopo Delhi: dove andare",
      table(
        ["Meta", "Distanza", "Come"],
        [
          ["Agra", "230 km", "Auto o treno"],
          ["Jaipur", "280 km", "Auto"],
          ["Rishikesh", "240 km", "Auto"],
          ["Varanasi", "820 km", "Aereo o treno"],
          ["Amritsar", "450 km", "Treno o aereo"],
        ],
        "Distanze arrotondate dal centro."
      ),
      "Con cinque giorni il passo naturale è verso Agra e Jaipur. Con dieci potete raggiungere il Gange: leggete [cosa vedere a Varanasi](" + VAR + ") prima di fissare il volo.",
      "Chi ha due settimane trova un percorso completo, con tempi e costi, nella pagina dedicata al [tour dell'India del Nord](" + NORD + ")."
    ),
    S("Come prenotare un'auto con autista a Delhi",
      ol(
        "Mandate su [WhatsApp](" + WA + ") data, hotel e luoghi che volete vedere.",
        "Mettiamo le tappe in ordine e segnaliamo le chiusure.",
        "Ricevete il prezzo scritto per 8 ore e 80 km, con la tariffa degli extra.",
        "Confermate con il **15% di acconto** e ricevete nome, telefono e targa."
      ),
      "Un **tour di Delhi** organizzato così è privato: decidete voi quanto fermarvi e quando pranzare. L'autista non è una guida e non entra nei monumenti, ma conosce parcheggi e scorciatoie.",
      "Non avete ancora i documenti? Partite dalla pagina sul [visto per l'India](" + VISTO + "). Tariffe per più giorni e modalità di pagamento sono spiegate in [viaggio in India con autista](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Cosa vedere assolutamente a Delhi?", "Forte Rosso, Jama Masjid, Chandni Chowk, Tomba di Humayun e Qutub Minar. Se avete tempo aggiungete Tempio del Loto e Bangla Sahib."),
    Q("Quanti giorni servono per visitare Delhi?", "Due giorni per i luoghi principali. Uno basta per un assaggio, tre permettono Akshardham o una gita ad Agra."),
    Q("Quanto costa un minibus con autista a Delhi nel 2027?", "Il Tempo Traveller da 12 posti costa 5.500 rupie per 8 ore e 80 km, circa 55 euro. Quello da 16 posti costa 6.000 rupie, circa 60 euro. Extra a parte."),
    Q("Che differenza c'è tra Delhi e Nuova Delhi?", "Nuova Delhi è il distretto della capitale costruito dai britannici. Delhi è l'intera metropoli, che comprende anche la città vecchia."),
    Q("Cosa è chiuso a Delhi il lunedì?", "Forte Rosso, Tempio del Loto e Akshardham. Restano aperti Qutub Minar, Tomba di Humayun, Lodi Gardens e Bangla Sahib."),
    Q("Quanto costa entrare al Forte Rosso?", "Fino al 21 marzo 2027 si usa il pass della India Biennale, da 100 rupie al giorno secondo la stampa locale. Dopo dovrebbero tornare i biglietti ordinari."),
    Q("Quanto costa un'auto con autista a Delhi per un giorno?", "2.000 rupie con la berlina, circa 20 euro, per 8 ore e 80 km. Parcheggi, pedaggi e tasse sono a parte."),
    Q("Si può visitare Delhi in un giorno?", "Sì, limitandosi a cinque o sei tappe e partendo alle otto. Old Delhi al mattino e la zona sud nel pomeriggio."),
    Q("Come si arriva dall'aeroporto al centro?", "Con il treno Airport Express in circa venti minuti, con un taxi prepagato o con un autista prenotato."),
    Q("Come ci si veste per la Jama Masjid?", "Con spalle, braccia e gambe coperte e senza scarpe. All'ingresso si possono noleggiare tuniche."),
    Q("Il Tempio del Loto è gratuito?", "Sì. È chiuso il lunedì e nei fine settimana si formano code lunghe."),
    Q("Si può vedere il Taj Mahal partendo da Delhi?", "Sì, in giornata, con 12–14 ore totali. Il monumento è ad Agra, a 230 km, ed è chiuso il venerdì."),
    Q("Delhi è sicura per una donna sola?", "Di giorno, nelle zone turistiche, in genere sì. Di sera usate un mezzo prenotato, evitate strade isolate e tenete attivo il telefono."),
    Q("Quando l'aria di Delhi è peggiore?", "Da fine ottobre a gennaio. Controllate l'indice AQI e portate mascherine FFP2."),
    Q("Cosa fare a Delhi la sera?", "Una passeggiata all'India Gate, la cena a Hauz Khas o a Mehrauli, oppure una visita al Bangla Sahib illuminato."),
    Q("Vale la pena fermarsi a Delhi?", "Sì, almeno una notte. Permette di recuperare il fuso e di vedere monumenti che spiegano il resto del viaggio."),
  ],
}
