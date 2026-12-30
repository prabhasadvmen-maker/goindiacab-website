import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { HUB, Q, S, WA, img, type ItPage } from "./shared"

const VISTO = "/it-it/visto-india"
const RAJ = "/it-it/tour-rajasthan-con-autista"
const TRI = "/it-it/triangolo-d-oro-india"
const GRUPPO = "/it-it/viaggi-di-gruppo-india"
const QUANDO = "/it-it/quando-andare-in-india"
const DELHI = "/it-it/delhi-cosa-vedere"
const VAR = "/it-it/varanasi-cosa-vedere"

// Fares: 250 km per day at the approved rate per km plus ₹500 driver allowance per day, 1 € = ₹99.75.
// Distances as on our French and German North India guides. Keywords: Google Keyword Planner, Italy, December 2026.
export const nord: ItPage = {
  slug: "tour-india-del-nord",
  navTitle: "Tour India del Nord",
  navNote: "Delhi, Agra, Khajuraho, Varanasi e Rishikesh in 10, 12 o 15 giorni",
  metaTitle: "Tour India del Nord 2027 in taxi privato: rotta e prezzi",
  metaDescription: "Tour India del Nord 2027 da Delhi: itinerari di 10, 12 o 15 giorni con Agra, Jaipur, Khajuraho e Varanasi, elenco dei veicoli e prezzi del taxi in euro.",
  h1: "Tour India del Nord 2027",
  h1Tagline: "In taxi privato da Delhi",
  h1Stacked: true,
  primaryKeyword: "tour india del nord",
  ctaHeading: "Costruiamo il vostro tour dell'India del Nord",
  intro: "Un **tour dell'India del Nord** collega **Delhi, Agra, Jaipur, Khajuraho, Varanasi e Rishikesh** e richiede da 10 a 15 giorni. La soluzione più comoda è mista: **auto con autista** fino a Khajuraho, poi un volo o un treno per il Gange. La berlina costa circa **33 € al giorno per tutta l'auto**, autista e 250 km compresi.",
  quick: {
    q: "Qual è il miglior itinerario per l'India del Nord?",
    a: "In **15 giorni**: Delhi, Jaipur, Agra, Orchha, Khajuraho, Varanasi e Rishikesh. In **10 giorni** togliete Khajuraho e Rishikesh e raggiungete Varanasi in aereo. Le tappe fino a Khajuraho si fanno bene **in auto**; per gli **820 km tra Delhi e Varanasi** conviene il volo o il treno notturno. Il periodo migliore va da ottobre a marzo.",
  },
  hero: img("fr/couple-jardins-taj-mahal-agra", "Agra, tappa centrale del tour dell'India del Nord", "Un uomo con maglietta rosa e una donna con abito blu fantasia nei giardini del Taj Mahal"),
  sections: [
    S("Mappa dell'India del Nord: tappe e notti consigliate",
      table(
        ["Tappa", "Perché andarci", "Notti"],
        [
          ["Delhi", "Bazar, moschee e capitale coloniale", "2"],
          ["Agra", "Il mausoleo di marmo e la fortezza", "1–2"],
          ["Jaipur", "Palazzi e forti del Rajasthan", "2"],
          ["Orchha", "Residenze reali sul fiume, quasi senza turisti", "1"],
          ["Khajuraho", "Templi medievali scolpiti", "1–2"],
          ["Varanasi", "Il Gange e i suoi riti", "2–3"],
          ["Rishikesh", "Yoga, foreste e acqua limpida", "2–3"],
        ]
      ),
      "Sulla **mappa dell'India del Nord** questi luoghi disegnano una grande L: verso sud-est fino a Varanasi, verso nord fino alle prime montagne. Tra Delhi e Varanasi ci sono circa 820 km, più che da Milano a Napoli. Ecco perché percorrere tutto su strada sarebbe un errore.",
      "Questa pagina segue la pianura del Gange. Chi sogna soprattutto deserto e fortezze troverà più adatta la guida al [tour Rajasthan con autista](" + RAJ + ")."
    ),
    S("Tour India del Nord di 15 giorni: itinerario completo",
      table(
        ["Giorno", "Programma", "Come"],
        [
          ["1", "Arrivo a Delhi, riposo", "Auto"],
          ["2", "Delhi antica e moderna", "Auto e risciò"],
          ["3", "Delhi – Jaipur", "280 km, 5–6 ore"],
          ["4", "Jaipur", "Auto"],
          ["5", "Jaipur – Fatehpur Sikri – Agra", "240 km, 5–6 ore"],
          ["6", "Agra", "Auto"],
          ["7", "Agra – Gwalior – Orchha", "245 km, 6 ore"],
          ["8", "Orchha – Khajuraho", "175 km, 4 ore"],
          ["9", "Templi di Khajuraho", "A piedi o in bici"],
          ["10", "Khajuraho – Varanasi", "Aereo o treno"],
          ["11–12", "Varanasi e Sarnath", "A piedi, barca, tuk-tuk"],
          ["13", "Volo per Delhi o Dehradun, poi Rishikesh", "Aereo e auto"],
          ["14", "Rishikesh", "A piedi"],
          ["15", "Rishikesh – Delhi, volo di notte", "240 km, circa 6 ore"],
        ],
        "Distanze e durate indicative. I collegamenti aerei cambiano con la stagione: verificateli prima di fissare le date."
      ),
      "Il **tour dell'India del Nord di 15 giorni** alterna due giornate piene e una leggera. L'auto vi segue dal primo al nono giorno; dopo bastano un trasferimento a Varanasi e una seconda vettura per la montagna. Così non pagate chilometri a vuoto.",
      "Il sesto giorno non deve essere un venerdì, perché il Taj Mahal resta chiuso. Se la data non si può spostare, scambiate Agra con Jaipur."
    ),
    S("Tour India di 10 giorni: Delhi, Agra, Jaipur e Varanasi",
      ol(
        "**Giorni 1 e 2:** Delhi, con la prima mattina dedicata al sonno.",
        "**Giorno 3:** strada per Agra e fortezza nel pomeriggio.",
        "**Giorno 4:** visita all'alba, poi Fatehpur Sikri e arrivo a Jaipur.",
        "**Giorno 5:** forti e botteghe della città rosa.",
        "**Giorno 6:** volo per Varanasi, diretto o con scalo a Delhi.",
        "**Giorni 7 e 8:** barca al mattino, vicoli, cerimonia serale.",
        "**Giorno 9:** rientro a Delhi e ultime spese.",
        "**Giorno 10:** partenza."
      ),
      "Il **tour dell'India di 10 giorni** è il più richiesto da chi ha una sola settimana di ferie e due weekend. Preferite la natura? Mettete Rishikesh al posto di Varanasi. Entrambe nello stesso viaggio, così breve, diventano una corsa.",
      "Per orari, biglietti e soste della prima parte leggete la pagina sul [Triangolo d'Oro](" + TRI + ")."
    ),
    S("Tour India di 12 giorni sulla strada dei templi",
      "Con **12 giorni** potete lasciare Jaipur a un altro viaggio e seguire una linea più originale, quella che unisce capitali moghul, regni rajput e città sante.",
      ol(
        "**Giorni 1–2:** Delhi.",
        "**Giorni 3–4:** Agra e dintorni.",
        "**Giorno 5:** Gwalior e notte a Orchha.",
        "**Giorno 6:** Orchha senza fretta, con un tramonto sul fiume Betwa.",
        "**Giorni 7–8:** Khajuraho.",
        "**Giorni 9–11:** Varanasi.",
        "**Giorno 12:** volo per Delhi e rientro."
      ),
      "È il percorso preferito da chi è già stato in India una volta. Si incontrano pochi pullman, gli alberghi costano meno e tra una tappa e l'altra non si superano mai le sei ore.",
      "Con bambini, invece, sconsigliamo questa versione: i templi scolpiti stancano presto. Meglio Delhi, Agra e tre notti a Rishikesh."
    ),
    S("Auto, treno o aereo: come muoversi nell'India del Nord",
      table(
        ["Tratta", "Distanza", "Scelta migliore"],
        [
          ["Delhi – Agra", "230 km", "Auto, 3 ore e mezza – 4"],
          ["Agra – Jaipur", "240 km", "Auto, con sosta a Fatehpur Sikri"],
          ["Agra – Khajuraho", "400 km", "Auto, dormendo a Orchha"],
          ["Khajuraho – Varanasi", "400 km", "Aereo o treno, se gli orari aiutano"],
          ["Delhi – Varanasi", "820 km", "Aereo oppure treno"],
          ["Delhi – Rishikesh", "240 km", "Auto, circa 6 ore"],
        ],
        "Distanze arrotondate."
      ),
      "La regola è semplice: l'auto vince quando c'è qualcosa da vedere lungo la strada, perde quando la giornata supera le sette ore al volante.",
      "In treno scegliete la classe **AC Chair Car** di giorno e **AC 2-Tier** di notte. I posti si esauriscono presto e la registrazione sul sito delle ferrovie richiede pazienza. Legate la valigia con un cavetto e tenete documenti e telefono addosso.",
      "Una combinazione intelligente consiste nel lasciare l'auto a Khajuraho o ad Agra. Il ritorno del veicolo a Delhi viene indicato nel prezzo, così potete confrontarlo con il costo di due giornate in più."
    ),
    S("Tour India del Nord: prezzi 2027 e veicoli con autista",
      fleetTable("it", [9, 12], "Per veicolo, con 250 km al giorno e indennità dell'autista. Cambio usato: 1 € = ₹99,75."),
      "Quattro amici con una Innova Crysta pagano circa **101 € ciascuno** per nove giorni di strada. In proporzione l'hotel pesa molto di più.",
      "Ogni Stato attraversato applica una propria tassa sui veicoli turistici. In questo giro ne toccate almeno quattro: Haryana, Rajasthan, Uttar Pradesh e Madhya Pradesh. Chiedete che il preventivo le elenchi insieme a pedaggi, soste e GST, in modo da non trovare sorprese a metà viaggio."
    ),
    { photo: img("my/tour-group-india-gate-new-delhi", "All'India Gate, Nuova Delhi", "Sette viaggiatori in fila davanti all'India Gate a Nuova Delhi"), ...S("Delhi: la prima tappa dell'India del Nord",
      "Quasi tutti vogliono scappare da Delhi, e quasi tutti se ne pentono. Due notti servono per riprendersi dal volo, abituare lo stomaco e capire come funziona il Paese prima di lanciarsi sulle strade.",
      "Il contrasto è netto. Attorno a Chandni Chowk la vita scorre in vicoli larghi un metro; qualche chilometro più a sud si aprono viali alberati, ambasciate e giardini con tombe del Quattrocento. L'**India Gate**, alle spalle del gruppo nella foto, ricorda i soldati indiani caduti nella Prima guerra mondiale.",
      "Organizzate la visita per zone, mai per singoli monumenti. L'ordine migliore, i giorni di chiusura e il pass attivo fino al 21 marzo 2027 sono nella guida su [cosa vedere a Delhi](" + DELHI + ").",
      "Un suggerimento di buon senso: fissate la partenza per Agra o Jaipur dopo le nove e mezza, quando l'ora di punta mattutina si è allentata."
    ) },
    { photo: img("de/reisegruppe-innenhof-moschee-fatehpur-sikri", "Nel cortile della moschea di Fatehpur Sikri", "Gruppo di viaggiatori scalzi nel grande cortile di arenaria rossa della moschea di Fatehpur Sikri"), ...S("Agra e Fatehpur Sikri: il cuore moghul",
      "Per due secoli i sovrani moghul hanno governato da qui uno degli imperi più ricchi del mondo. Agra conserva la loro opera più famosa e la loro reggia fortificata; Fatehpur Sikri mostra che cosa succede quando una capitale viene abbandonata.",
      "Dedicate alla città almeno un pomeriggio e un'alba. Se restate due notti, usate la seconda giornata per i mausolei minori e per i giardini oltre il fiume, dove i residenti vanno a passeggiare.",
      "A **Fatehpur Sikri** la moschea ha un cortile enorme che si attraversa scalzi. A mezzogiorno, in primavera, la pietra brucia: portate un paio di calzini. L'ingresso alla parte religiosa è libero, quello ai palazzi si paga.",
      "Proseguendo verso ovest arriverete a Jaipur, verso sud a Gwalior. È qui che decidete se il vostro viaggio parlerà più di maharaja o di templi."
    ) },
    { photo: img("fr/visiteurs-temples-khajuraho", "Davanti alle sculture di Khajuraho", "Visitatori con cappelli da sole osservano una parete di tempio interamente scolpita"), ...S("Templi di Khajuraho: cosa vedere e quanto fermarsi",
      "I **templi di Khajuraho** furono costruiti dalla dinastia Chandela tra il X e l'XI secolo. Dopo la caduta del regno la giungla li nascose, e proprio l'isolamento li ha salvati. Dei circa ottantacinque originari ne restano poco più di venti, protetti dall'UNESCO.",
      "Tutti conoscono le scene erotiche, che però sono una piccola parte. Sulle pareti sfilano musicisti, elefanti, soldati e donne colte in gesti quotidiani: una si trucca, un'altra toglie una spina dal piede. Prendete un binocolo, perché i dettagli migliori sono in alto.",
      ol(
        "**Gruppo occidentale:** i templi maggiori, da visitare all'apertura. Il Kandariya Mahadeva supera i trenta metri.",
        "**Gruppo orientale:** santuari giainisti, più piccoli e silenziosi, raggiungibili in bicicletta.",
        "**Gruppo meridionale:** isolato tra i campi, suggestivo a fine giornata."
      ),
      "Una notte basta per il primo gruppo, due per vedere tutto con calma. Qui una guida autorizzata vale davvero la spesa: senza spiegazioni le figure si confondono."
    ) },
    S("Orchha e Gwalior: soste tra Agra e Khajuraho",
      h3("Gwalior"),
      "La fortezza di **Gwalior** occupa un lungo sperone di roccia. Il palazzo Man Mandir ha la facciata decorata con piastrelle turchesi e una fila di paperelle gialle, un tocco giocoso in mezzo a tanta pietra. Lungo la salita, enormi statue giainiste sono scavate nella parete.",
      h3("Orchha"),
      "**Orchha** significa «luogo nascosto», e lo è ancora. Un ponte porta a un'isola con tre palazzi, le cupole dei cenotafi si specchiano nella Betwa e gli avvoltoi fanno il nido sui tetti. La sera, nel tempio di Ram Raja, si canta insieme agli abitanti.",
      "Fermatevi una notte e chiedete una camera vista fiume. Dopo il rumore di Agra il silenzio sembra quasi irreale. Al mattino, il tratto fino a Khajuraho dura circa quattro ore e attraversa villaggi dove i turisti sono ancora una novità.",
      "D'estate questa zona del Madhya Pradesh diventa un forno. Tra aprile e giugno riducete le visite alle prime due ore di luce."
    ),
    { photo: img("fr/voyageuse-sadhus-varanasi", "Un namaste con i sadhu", "Viaggiatrice sorridente a mani giunte seduta tra tre sadhu con turbanti arancioni"), ...S("Varanasi: il Gange e la città più sacra",
      "Nessuna tappa divide tanto quanto **Varanasi**, la vecchia Benares. C'è chi conta le ore per ripartire e chi cambia il biglietto per restare. Di sicuro nessuno la dimentica.",
      "La città si vive sull'acqua e a piedi. Prima dell'alba le barche scivolano davanti alle gradinate, mentre sulla riva si prega, si lava, si fa ginnastica. La sera migliaia di persone assistono al rito del fuoco.",
      "I **sadhu**, come quelli della foto, sono asceti che hanno lasciato casa e beni. Alcuni posano volentieri in cambio di una piccola offerta, altri preferiscono essere lasciati in pace. Domandate sempre prima di scattare.",
      "Calcolate due notti piene, tre se siete lenti. Ghat, orari, regole sulle cremazioni e indirizzi per dormire sono raccolti nella guida su [cosa vedere a Varanasi](" + VAR + ")."
    ) },
    { photo: img("uae/travellers-we-love-rishikesh-wall", "Un murale colorato a Rishikesh", "Due viaggiatrici con cappello davanti a un murale con ali di farfalla e la scritta We Love Rishikesh"), ...S("Rishikesh: cosa vedere tra yoga e montagne",
      "A **Rishikesh** il Gange è un fiume di montagna, freddo e veloce. La città si allunga sulle due rive tra ponti pedonali, caffè e scuole di **yoga**. Dopo giorni di traffico, l'aria sembra appena lavata.",
      ol(
        "**Ashram dei Beatles:** edifici abbandonati nel bosco, coperti di murales, dove il gruppo soggiornò nel 1968.",
        "**Triveni Ghat e Parmarth Niketan:** la cerimonia serale, più raccolta che a Varanasi.",
        "**Kunjapuri:** un tempio sulla cresta da cui, con cielo pulito, si vedono le cime innevate.",
        "**Rafting:** discese da 12 a oltre 25 km, da fine settembre a giugno."
      ),
      "Per dormire in un ashram chiedete in anticipo programma, regole e costi. Alcuni prevedono silenzio, sveglia alle cinque e partecipazione alle lezioni; altri somigliano a una pensione.",
      "Carne e alcol non vengono serviti. Il percorso dalla capitale è spiegato nella pagina [Delhi–Rishikesh](/delhi-to-rishikesh-cab)."
    ) },
    S("Jaipur o Khajuraho? Come scegliere la deviazione",
      table(
        ["Se vi interessa", "Scegliete", "Perché"],
        [
          ["Architettura reale e bazar", "Jaipur", "Forti, stoffe, gioielli, hotel d'epoca"],
          ["Arte sacra e poca folla", "Khajuraho", "Sculture uniche e ritmi lenti"],
          ["Primo viaggio in India", "Jaipur", "Collegamenti facili e più servizi"],
          ["Secondo viaggio", "Khajuraho", "Un volto meno conosciuto"],
          ["Bambini al seguito", "Jaipur", "Attività varie e piscine"],
        ]
      ),
      "In 15 giorni entrano entrambe. In 12 dovete decidere, e nessuna delle due scelte è sbagliata. Chiedetevi cosa ricorderete tra dieci anni: una sala di specchi o una parete di pietra piena di vita?",
      "Esiste anche una via di mezzo. Da Agra si raggiunge **Bharatpur**, con la sua riserva di uccelli, in poco più di un'ora. In inverno è una mattina di pace assoluta, senza aggiungere vere tappe al percorso."
    ),
    S("Amritsar e il Tempio d'Oro: quando aggiungerli",
      "**Amritsar** è la città santa dei sikh e custodisce il **Tempio d'Oro**, che si riflette in una grande vasca. È aperto a tutti, giorno e notte. La mensa comune offre pasti gratuiti a decine di migliaia di persone ogni giorno, e chi vuole può aiutare a lavare i piatti.",
      "Si trova a circa 450 km da Delhi, quindi treno e aereo battono l'auto. Dormite in città almeno una notte: il tempio illuminato alle dieci di sera e quello immerso nella luce delle sei del mattino sembrano due luoghi diversi.",
      "A pochi passi c'è il **Jallianwala Bagh**, il giardino che ricorda la strage del 1919. È una visita breve e intensa, utile per capire la storia recente del Paese.",
      "Molti programmi aggiungono la cerimonia al confine con il Pakistan. Prima di decidere leggete gli avvisi aggiornati su [Viaggiare Sicuri](https://www.viaggiaresicuri.it/find-country/country/IND): l'area di frontiera è soggetta a restrizioni."
    ),
    S("Haridwar nel 2027: attenzione all'Ardh Kumbh Mela",
      "Chi sale verso Rishikesh passa da **Haridwar**, dove il fiume entra nella pianura. Normalmente è una sosta affascinante per assistere al rito della sera tra famiglie indiane.",
      "Nel **2027**, però, la città ospita l'**Ardh Kumbh Mela**, in programma dal **14 gennaio al 20 aprile**. Nei giorni dei bagni principali arrivano folle immense, le auto vengono fermate lontano dal centro e gli hotel alzano molto le tariffe.",
      ol(
        "Controllate il calendario ufficiale dei bagni prima di comprare i voli.",
        "Evitate di attraversare la zona alla vigilia e nel giorno stesso.",
        "Valutate il volo per Dehradun, che accorcia il percorso su strada.",
        "Se volete partecipare, dormite sul posto e stabilite un punto di ritrovo."
      ),
      "Possiamo dirvi quali giorni sembrano gestibili e quali no. In alcune date la risposta onesta sarà di cambiare meta."
    ),
    S("Viaggio spirituale in India: gesti e buone maniere",
      "Tanti italiani scelgono il nord per un **viaggio spirituale in India**. Non occorre essere credenti né esperti di meditazione: basta un po' di attenzione.",
      ol(
        "Togliete le scarpe prima di templi, gurdwara e abitazioni.",
        "Nei luoghi sikh coprite il capo; all'ingresso prestano un foulard.",
        "Porgete e ricevete le cose con la mano destra.",
        "Girate attorno ai santuari in senso orario.",
        "Rifiutate con dolcezza benedizioni e fili al polso non richiesti.",
        "Accettate che alcune sale siano riservate agli indù."
      ),
      "Un **namaste** a mani giunte funziona in ogni occasione e toglie l'imbarazzo della stretta di mano. Quanto al celebre dondolio della testa, di solito vuol dire «sì», «va bene» o «ti ascolto». Dopo una settimana lo farete anche voi."
    ),
    S("Quanto costa un tour dell'India del Nord: 15 giorni in due",
      table(
        ["Spesa", "Per due persone"],
        [
          ["Berlina con autista, 12 giorni", "391 €"],
          ["14 notti a 55 €", "770 €"],
          ["Pasti, 17 € a testa al giorno", "510 €"],
          ["Due voli interni a testa", "circa 280 €"],
          ["Ingressi, barche e guide", "circa 160 €"],
          ["Extra e mance", "circa 120 €"],
          ["Totale senza volo internazionale", "circa 2.231 €"],
        ],
        "Stima nostra: i voli interni oscillano parecchio. Pedaggi, tasse e GST a parte."
      ),
      "Fanno circa **1.115 € a persona** sul posto. Usando pensioni familiari e treni si resta sotto gli 800 €; con palazzi storici e guide private si superano facilmente i 2.000 €.",
      "Il modo più efficace per spendere meno è togliere una città. Eliminate un trasferimento, una notte cara e un risveglio alle cinque, e quasi nessuno ne sente la mancanza."
    ),
    S("Tour India del Nord e Rajasthan: tre settimane insieme",
      "Chi dispone di **venti o ventuno giorni** può unire le due regioni senza forzature. Il deserto occupa la prima metà, la pianura sacra la seconda, e in mezzo c'è Agra a fare da cerniera.",
      ol(
        "**Giorni 1–2:** Delhi.",
        "**Giorni 3–4:** Mandawa e Bikaner, tra case affrescate e fortezze.",
        "**Giorni 5–7:** Jodhpur e la sosta di Ranakpur.",
        "**Giorni 8–9:** Udaipur, per riposare.",
        "**Giorni 10–12:** Pushkar e Jaipur.",
        "**Giorni 13–14:** Agra.",
        "**Giorni 15–17:** volo e permanenza a Varanasi.",
        "**Giorni 18–20:** Rishikesh.",
        "**Giorno 21:** rientro a Delhi e partenza."
      ),
      "Una combinazione di **Rajasthan e Varanasi** funziona anche in sedici giorni, eliminando Bikaner e la montagna. Sotto questa soglia vi consigliamo di scegliere: due viaggi brevi e curati lasciano più di uno solo fatto di corsa.",
      "In un percorso così lungo inserite due giornate senza programma, idealmente a Udaipur e a Rishikesh. Servono a lavare i vestiti, chiamare casa e lasciar sedimentare le impressioni."
    ),
    S("Dove dormire nell'India del Nord",
      table(
        ["Città", "Zona consigliata", "Particolarità"],
        [
          ["Delhi", "Sud o Aerocity", "Vicino alle uscite verso Agra e Jaipur"],
          ["Agra", "Fatehabad Road", "Ampia scelta e parcheggio"],
          ["Orchha", "Lungo la Betwa", "Giardini e vista sui cenotafi"],
          ["Khajuraho", "Area dei templi occidentali", "Tutto raggiungibile a piedi"],
          ["Varanasi", "Assi o ghat centrali", "Ultimo tratto senza auto"],
          ["Rishikesh", "Tapovan e Laxman Jhula", "Caffè, yoga e sentieri"],
        ]
      ),
      "Fuori dalle grandi città cercate le **residenze storiche**: spesso costano quanto un tre stelle moderno e hanno cortili, terrazze e una cucina familiare. Controllate però data delle recensioni e temperatura dell'acqua, i due punti deboli più comuni.",
      "Prenotate con cancellazione gratuita le tappe che dipendono da un volo interno. Se la nebbia vi blocca una notte a Delhi, non perderete anche la camera successiva."
    ),
    S("Quante ore di auto al giorno sono sensate?",
      "Sulle autostrade nuove si viaggia bene. Altrove una media realistica è di **50 km all'ora**, perché biciclette, bufali e cortei condividono la carreggiata con voi.",
      "Programmate quattro o cinque ore al giorno e una sola tappa lunga alla settimana. La giornata ideale comincia alle otto, prevede un chai verso le dieci, il pranzo per strada e l'arrivo alle due del pomeriggio. Restano una doccia e la luce migliore per uscire.",
      "Non accettiamo itinerari con notti intere al volante. Un autista stanco è un pericolo per tutti, e un paesaggio visto al buio non è un ricordo.",
      "Tenete a bordo cuscino da viaggio, salviette, acqua e qualche snack salato. Chi soffre il mal d'auto si sieda davanti o nella fila centrale della Crysta e avvisi prima delle strade di montagna."
    ),
    S("Quando fare un tour dell'India del Nord",
      table(
        ["Periodo", "Pianura", "Zona di Rishikesh"],
        [
          ["Ottobre e novembre", "Giornate calde, sere miti", "Ottima"],
          ["Dicembre e gennaio", "Freddo al mattino, nebbia", "Notti gelide, sole di giorno"],
          ["Febbraio e marzo", "Equilibrio ideale", "Mite, fiume navigabile"],
          ["Aprile – giugno", "Oltre 40 gradi", "Calda ma respirabile"],
          ["Luglio – settembre", "Afa e rovesci", "Frane possibili"],
        ]
      ),
      "Per questo percorso il **mese più affidabile è febbraio**. In gennaio la nebbia può far saltare proprio il volo per Varanasi, il collegamento da cui dipende tutto il resto: se partite allora, mettete la città sul Gange nella prima metà del viaggio.",
      "Temperature, feste del 2027 e consigli per agosto si trovano nella guida su [quando andare in India](" + QUANDO + ")."
    ),
    S("Viaggiare da soli o in piccoli gruppi nel nord",
      h3("Donne che viaggiano sole"),
      "Molte lo fanno e tornano entusiaste, ma le segnalazioni di molestie esistono. Arrivate in ogni città prima del buio, scegliete strutture recensite da altre viaggiatrici e condividete posizione e targa con qualcuno. Il **112** risponde per le emergenze, il **1091** è la linea dedicata alle donne.",
      h3("Coppie"),
      "Prevedete almeno una sosta di tre notti. Varanasi o Rishikesh si prestano meglio di Delhi, perché offrono terrazze sul fiume e nessun bisogno di spostarsi.",
      h3("Amici e famiglie allargate"),
      "Fino a cinque persone basta una Innova Crysta con bagagli contenuti. Dal sesto passeggero conviene un minibus: costi e posti utili sono nella guida ai [viaggi di gruppo in India](" + GRUPPO + ").",
      "Non organizziamo partenze di gruppo tra sconosciuti. Forniamo il mezzo a chi ha già i propri compagni di viaggio."
    ),
    S("Cosa mangiare nella pianura del Gange",
      "La cucina del nord è ricca di burro, panna e pane appena sfornato. Ogni tappa ha il suo piatto simbolo:",
      ol(
        "**Delhi:** pollo al burro e paratha farciti.",
        "**Agra:** bedai croccante con patate, a colazione.",
        "**Khajuraho e Orchha:** piatti semplici di verdure e focacce cotte sulla brace.",
        "**Varanasi:** chaat al pomodoro, lassi nella ciotola di terracotta e, in inverno, la spuma di latte malaiyo.",
        "**Rishikesh:** thali vegetariani e colazioni con frutta e muesli."
      ),
      "Dopo tre giorni di sughi, un **khichdi** di riso e lenticchie rimette tutto in ordine. Ordinate piatti cotti al momento, sbucciate la frutta e bevete solo acqua sigillata o filtrata.",
      "Chi è allergico alla frutta secca faccia attenzione: anacardi e mandorle tritati addensano molte salse, anche quando il menù non lo dice."
    ),
    S("Documenti e preparativi per l'India del Nord",
      ol(
        "**Visto elettronico:** quello da 30 giorni copre tutti gli itinerari di questa pagina. Istruzioni nella guida al [visto per l'India](" + VISTO + ").",
        "**Voli:** andata e ritorno su Delhi, dove iniziano e finiscono i nostri servizi.",
        "**Voli interni:** acquistateli presto e verificate il peso del bagaglio, spesso 15 kg.",
        "**Assicurazione:** controllate il massimale medico; a Varanasi e Khajuraho gli ospedali attrezzati sono pochi.",
        "**Contanti:** prelevate nelle grandi città, prima di Orchha e Khajuraho.",
        "**Copia del programma:** lasciatene una a un familiare e registrate il viaggio su Dove Siamo nel Mondo."
      ),
      "Portate anche un piccolo zaino. A Varanasi le auto non arrivano alla riva: con una borsa per due notti vi muoverete tra i vicoli senza trascinare valigie."
    ),
    S("Prenotare un tour dell'India del Nord con Go India Cab",
      ol(
        "Inviate su [WhatsApp](" + WA + ") date, città, passeggeri e numero di bagagli.",
        "Se siete indecisi tra due percorsi mandateli entrambi: vi diremo quale è troppo pieno.",
        "Riceverete il prezzo in rupie, con l'eventuale rientro a vuoto del veicolo.",
        "La conferma avviene con un anticipo del **15%**.",
        "Nome, numero e targa di chi guiderà arrivano prima del vostro volo."
      ),
      "Lavoriamo da Delhi con berline, monovolume e minibus. Alberghi, treni e aerei restano nelle vostre mani, così sapete sempre quanto costa ogni voce.",
      "Per una panoramica su veicoli, pagamenti e accoglienza all'aeroporto aprite la pagina [viaggio in India con autista](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Quanti giorni servono per visitare l'India del Nord?", "Dieci per Delhi, Agra, Jaipur e Varanasi. Quindici per aggiungere Orchha, Khajuraho e Rishikesh."),
    Q("Quanto costa un tour dell'India del Nord?", "L'auto parte da circa 33 euro al giorno per la berlina. In due, per 15 giorni con hotel di fascia media, stimiamo circa 1.115 euro a persona senza volo internazionale."),
    Q("Quali sono i prezzi 2027 per un tour dell'India del Nord in minibus?", "Il Tempo Traveller da 12 posti costa circa 60 euro al giorno: 541 euro per nove giorni e 722 per dodici, da dividere tra tutti. Pedaggi, parcheggi e tasse sono esclusi."),
    Q("Conviene andare da Delhi a Varanasi in auto?", "No, se lo scopo è solo il trasferimento: sono circa 820 km. Meglio l'aereo o il treno e un'auto locale all'arrivo."),
    Q("Quali città visitare nell'India del Nord?", "Delhi, Agra, Jaipur e Varanasi per il primo viaggio. Orchha, Khajuraho, Rishikesh e Amritsar se avete più tempo."),
    Q("Khajuraho merita la deviazione?", "Sì, per chi ama arte e scultura. Servono una o due notti e un collegamento aereo o ferroviario verso Varanasi."),
    Q("Meglio Varanasi o Rishikesh?", "Varanasi per riti e intensità, Rishikesh per natura, yoga e riposo. In dieci giorni sceglietene una."),
    Q("Si possono unire India del Nord e Rajasthan?", "Sì, con circa tre settimane. In due settimane conviene limitarsi a Jaipur oppure rinunciare al Gange."),
    Q("Qual è il mese migliore per l'India del Nord?", "Febbraio, seguito da novembre e marzo. In gennaio la nebbia ritarda treni e aerei."),
    Q("Il tour è adatto ai bambini?", "Sì, con tre basi al massimo. Delhi, Agra e Rishikesh sono la combinazione più semplice."),
    Q("Come si va da Khajuraho a Varanasi?", "In aereo quando il volo è attivo, altrimenti in treno. In auto sono circa 400 km e una giornata intera."),
    Q("È possibile visitare Haridwar nel 2027?", "Sì, ma dal 14 gennaio al 20 aprile si tiene l'Ardh Kumbh Mela. Nei giorni dei bagni principali le strade vengono chiuse."),
    Q("L'autista resta con noi per tutto il tour?", "Sì, nelle tratte fatte in auto. Dopo un volo interno vi serve un nuovo veicolo nella città di arrivo."),
    Q("Posso partire da Jaipur o da Varanasi?", "Sì, su richiesta. Le nostre auto sono a Delhi, quindi il tragitto per raggiungervi compare nel preventivo."),
    Q("Serve una guida per tutto il viaggio?", "No. È più economico prenderne una locale ad Agra, Khajuraho e Varanasi, dove le spiegazioni fanno la differenza."),
    Q("Kashmir e Ladakh rientrano in questo tour?", "No. Il Ladakh richiede un viaggio estivo separato per via della quota, e per il Kashmir vanno letti gli avvisi della Farnesina."),
  ],
}
