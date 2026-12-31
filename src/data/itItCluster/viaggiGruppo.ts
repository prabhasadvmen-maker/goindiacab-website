import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { HUB, Q, S, WA, img, type ItPage } from "./shared"

const VISTO = "/it-it/visto-india"

export const gruppo: ItPage = {
  slug: "viaggi-di-gruppo-india",
  navTitle: "Viaggi di gruppo in India",
  navNote: "Itinerari, costi a persona, periodo migliore e minibus con autista",
  metaTitle: "Viaggi di gruppo India 2027: minibus, taxi e prezzi",
  metaDescription: "Viaggi di gruppo in India 2027 con minibus, taxi e autista: listino dei veicoli da 9 a 26 posti, tour di India del Nord e Rajasthan, costi a persona.",
  h1: "Viaggi di gruppo in India",
  h1Tagline: "Noleggio minibus e taxi",
  h1Stacked: true,
  primaryKeyword: "viaggi di gruppo India",
  ctaHeading: "Chiedete un preventivo per il vostro gruppo",
  intro: "I nostri **viaggi di gruppo in India** partono da Delhi e toccano il **Triangolo d'Oro**, il **Rajasthan** o l'**India del Nord** fino a Varanasi. Con un minibus privato e autista, dieci persone spendono circa **6 € a testa al giorno** per il trasporto. Qui trovate tre tour di 7, 12 e 15 giorni, i costi a persona e il periodo migliore per partire.",
  quick: {
    q: "Quanto costa un viaggio di gruppo in India?",
    a: "Per un gruppo di dieci persone stimiamo **337–415 € a testa per 7 giorni**, **575–712 € per 12 giorni** e **718–893 € per 15 giorni**. La stima comprende minibus con autista, hotel di fascia media, pasti e ingressi. Sono esclusi il volo dall'Italia, il visto, l'assicurazione e gli eventuali voli interni.",
  },
  hero: img("uae/large-tour-group-taj-mahal-agra", "Un gruppo di viaggiatori al Taj Mahal", "Gruppo numeroso di viaggiatori stranieri in posa davanti al Taj Mahal ad Agra"),
  sections: [
    S("Come funziona un viaggio di gruppo in India?",
      "Un viaggio di gruppo in India si può organizzare in due modi: iscrivendosi a una partenza programmata da un'agenzia, oppure partendo con persone che si conoscono già e un mezzo privato. **Go India Cab segue il secondo caso**: siamo una società di Delhi e forniamo minibus o auto con autista.",
      table(
        ["Cosa serve al gruppo", "Chi se ne occupa"],
        [
          ["Minibus o auto, autista e carburante", "Go India Cab"],
          ["Trasferimenti da e per l'aeroporto", "Go India Cab, se richiesti"],
          ["Itinerario", "Lo decidete voi; noi controlliamo tempi e distanze"],
          ["Volo dall'Italia, visto e assicurazione", "Ogni partecipante o la vostra agenzia"],
          ["Hotel e pasti", "Il gruppo o la vostra agenzia"],
          ["Guida che parla italiano", "Guida locale autorizzata, da prenotare a parte"],
        ]
      ),
      "Non vendiamo posti singoli e non uniamo viaggiatori che non si conoscono. Chi parte da solo e cerca compagni di viaggio dovrebbe rivolgersi a un tour operator con partenze programmate. Se invece il gruppo c'è già, resta da scegliere il percorso, e le prossime sezioni servono a questo."
    ),
    S("Minibus in India con autista: prezzi per gruppi",
      table(
        ["Persone nel gruppo", "Veicolo consigliato", "A testa, 7 giorni", "A testa, 14 giorni"],
        [
          ["4", "Innova Crysta", "79 €", "158 €"],
          ["7", "Tempo Traveller 9 posti", "55 €", "110 €"],
          ["10", "Tempo Traveller 12 posti", "42 €", "84 €"],
          ["14", "Tempo Traveller 16 posti", "34 €", "68 €"],
          ["18", "Tempo Traveller 20 posti", "29 €", "58 €"],
          ["24", "Tempo Traveller 26 posti", "25 €", "50 €"],
        ],
        "Quota del solo trasporto: 250 km al giorno, carburante e ₹500 al giorno per l'autista. Cambio usato: 1 € = ₹99,75. Pedaggi, parcheggi, tasse degli Stati e GST si aggiungono nel preventivo."
      ),
      "Il prezzo si calcola per veicolo, non per passeggero. Se una persona rinuncia, il totale resta uguale e la quota degli altri aumenta. Con dieci partecipanti la differenza è piccola; con quattro si sente molto di più.",
      "I chilometri si sommano su tutto il viaggio. Un giorno fermo a Jaipur compensa quindi una tappa lunga. Se alla fine superate la media di 250 km al giorno, pagate i chilometri in più alla stessa tariffa indicata nel preventivo.",
      "Tutte le tariffe al chilometro, dalla berlina al minibus da 26 posti, sono nella pagina principale sul [viaggio in India con autista](" + HUB + ")."
    ),
    S("Noleggio minibus India: listino prezzi 2027",
      "La tabella precedente mostra la quota di ciascuno; questa mostra il totale da versare. Serve a chi tiene la cassa comune e deve confrontare il **noleggio di un minibus in India** con due o tre auto separate.",
      fleetTable("it", [7, 12], "Importi per il mezzo intero, autista, gasolio e 250 km al giorno inclusi. A parte: pedaggi, parcheggi, tasse d'ingresso negli Stati, GST."),
      "Un esempio: per dodici giorni, tre Ertiga costano più di un minibus da 12 posti e pagano tre volte i pedaggi. Le auto separate convengono solo se una parte del gruppo vuole seguire un programma diverso.",
      "Il numero di posti indicato è quello dei sedili. Nella seconda colonna trovate invece quante persone viaggiano bene con le valigie, ed è a quella che vi consigliamo di guardare."
    ),
    S("Quanto costa un viaggio in India in gruppo?",
      table(
        ["Spesa a persona, gruppo di 10", "7 giorni", "12 giorni", "15 giorni"],
        [
          ["Minibus 12 posti con autista", "42 €", "72 €", "90 €"],
          ["Pedaggi, parcheggi e tasse", "10–18 €", "18–30 €", "23–38 €"],
          ["Hotel di fascia media, in doppia", "135–175 €", "245–320 €", "310–405 €"],
          ["Pasti e acqua", "85–105 €", "145–180 €", "180–225 €"],
          ["Ingressi ai monumenti", "35–45 €", "50–65 €", "60–80 €"],
          ["Mance e piccole spese", "30 €", "45 €", "55 €"],
          ["Totale stimato", "337–415 €", "575–712 €", "718–893 €"],
        ],
        "Il minibus segue le nostre tariffe. Le altre voci sono stime, non un'offerta. Esclusi volo dall'Italia, voli interni, visto, assicurazione e guida."
      ),
      "La voce più pesante non è il trasporto, ma l'**hotel**. Scegliere una struttura semplice e pulita invece di un palazzo storico può dimezzare la spesa. Molti gruppi trovano un buon equilibrio con una sola notte speciale, per esempio in una dimora del Rajasthan.",
      "Il periodo cambia tutto. Tra Natale e Capodanno, e nei giorni di Holi, gli hotel aumentano i prezzi e spesso chiedono un numero minimo di notti. La stessa vacanza a novembre o a fine febbraio costa meno.",
      "Aggiungete infine il **visto**: 10 o 25 dollari per la formula da 30 giorni, secondo il mese. Ogni partecipante presenta la propria domanda, come spiega la guida al [visto per l'India](" + VISTO + ")."
    ),
    S("Viaggi organizzati in India o viaggio di gruppo privato?",
      "I **viaggi organizzati in India** sono la scelta giusta se volete trovare tutto pronto. Il viaggio privato conviene quando il gruppo ha già date, amicizie e gusti in comune. Per decidere bastano cinque domande:",
      ol(
        "**Conoscete già almeno tre o quattro partecipanti?** Se la risposta è no, cercate una partenza programmata.",
        "**Qualcuno ha tempo per prenotare gli hotel?** Se nessuno vuole farlo, affidate questa parte a un'agenzia.",
        "**Vi serve un accompagnatore italiano per tutto il viaggio?** Lo offre il tour operator, non la società di trasporto.",
        "**Le vostre date sono fisse?** Con un mezzo privato partite quando volete, anche di mercoledì.",
        "**Volete cambiare programma lungo la strada?** Con un gruppo privato è più semplice."
      ),
      "Esiste anche una terza via. L'agenzia prepara voli, hotel e assicurazione, mentre il gruppo viaggia da solo con il nostro minibus. In questo caso chiedete che il preventivo del trasporto sia separato, così sapete quanto pesa ogni voce.",
      "Quando confrontate due offerte, guardate le stesse cose: numero di notti, categoria degli hotel, pasti inclusi, ingressi, voli interni e posti realmente occupati sul mezzo. Un prezzo più basso spesso significa soltanto che manca qualcosa."
    ),
    S("Tour del Triangolo d'Oro in India di 7 giorni",
      table(
        ["Giorno", "Programma", "Strada"],
        [
          ["1", "Arrivo a Delhi, trasferimento e cena", "In città"],
          ["2", "Delhi: Jama Masjid, tomba di Humayun, India Gate", "In città"],
          ["3", "Partenza per Agra, Forte Rosso nel pomeriggio", "230 km, 4 ore"],
          ["4", "Taj Mahal all'alba, poi Fatehpur Sikri e Jaipur", "240 km, 5–6 ore"],
          ["5", "Jaipur: Forte Amber, Hawa Mahal e bazar", "In città"],
          ["6", "City Palace e rientro a Delhi", "280 km, 5–6 ore"],
          ["7", "Ultimi acquisti e volo per l'Italia", "Aeroporto"],
        ],
        "Tempi indicativi, soste escluse. Il Taj Mahal è chiuso il venerdì: controllate su quale giorno cade la quarta tappa."
      ),
      "Questo è l'itinerario più adatto a un **primo viaggio di gruppo**. Copre il Triangolo d'Oro, ha una sola partenza all'alba e lascia due notti a Delhi, due a Jaipur e una ad Agra. L'ultima notte dipende dall'orario del volo.",
      "Con dieci partecipanti il minibus costa in tutto ₹42.000, circa 421 €. Chi ha solo cinque giorni può vedere il programma più breve del [Triangolo d'Oro](/it-it/triangolo-d-oro-india).",
      "Avete un giorno in più? Non aggiungete una quarta città. Usatelo per dormire una notte in più a Jaipur, dove quasi tutti vorrebbero restare."
    ),
    { photo: img("uae/travellers-group-agra-fort-gate", "Il gruppo davanti al Forte di Agra", "Gruppo di giovani viaggiatori davanti alla porta in arenaria rossa del Forte di Agra"), ...S("Tour di Agra in gruppo: Taj Mahal e Forte Rosso",
      "Per visitare **Agra in gruppo** servono almeno un pomeriggio e una mattina. Il Forte Rosso sta bene nel pomeriggio, quando le mura prendono colore. Il Taj Mahal va lasciato all'alba, con meno persone e meno caldo.",
      "I prezzi per gli stranieri sono ₹1.100 per il Taj Mahal, più ₹200 per il mausoleo, ₹650 per il Forte e ₹610 per Fatehpur Sikri. In totale sono ₹2.560 a persona, circa 26 €. Non aspettatevi uno sconto per comitive: il biglietto è individuale.",
      ol(
        "Raccogliete nomi e numeri di passaporto in un unico elenco.",
        "Comprate i biglietti online prima di arrivare.",
        "Dividete il gruppo in due file ai controlli, donne e uomini.",
        "Lasciate in minibus zaini grandi, cibo e treppiedi.",
        "Fissate un orario di uscita e un luogo preciso, visibile da lontano."
      ),
      "La foto di gruppo si fa meglio appena entrati, prima che ognuno segua la propria strada. Venti minuti dopo sarà impossibile ritrovarsi tutti davanti alla stessa fontana."
    ) },
    S("Tour dell'India del Nord di 12 giorni con Varanasi",
      table(
        ["Giorno", "Programma", "Strada"],
        [
          ["1", "Arrivo a Delhi e riposo", "In città"],
          ["2", "Delhi vecchia e nuova", "In città"],
          ["3", "Trasferimento ad Agra", "230 km, 4 ore"],
          ["4", "Taj Mahal, Forte e laboratori di marmo", "In città"],
          ["5", "Gwalior e arrivo a Orchha", "250 km, 6 ore"],
          ["6", "Palazzi di Orchha, poi Khajuraho", "175 km, 4 ore"],
          ["7", "Templi di Khajuraho", "In città"],
          ["8", "Viaggio verso Prayagraj", "290 km, 6–7 ore"],
          ["9", "Confluenza dei fiumi, arrivo a Varanasi, rito serale", "125 km, 3 ore"],
          ["10", "Alba in barca e visita di Sarnath", "In città"],
          ["11", "Volo interno Varanasi–Delhi", "Aeroporto"],
          ["12", "Partenza per l'Italia", "Aeroporto"],
        ],
        "Distanze e durate indicative. Il volo interno si compra a parte. Il ritorno a vuoto del minibus verso Delhi viene chiarito nel preventivo."
      ),
      "Un **tour dell'India del Nord** con [Varanasi](/it-it/varanasi-cosa-vedere) piace a chi cerca architettura, spiritualità e villaggi. Orchha è la sorpresa del percorso: palazzi silenziosi, un fiume e pochissimi pullman. Khajuraho conserva templi scolpiti di circa mille anni fa.",
      "È un itinerario più impegnativo del precedente. Il giorno 8 è lungo e alcune strade sono lente. Se nel gruppo ci sono persone che soffrono l'auto, potete volare direttamente da Delhi a Varanasi e rinunciare a Khajuraho.",
      "Con quindici giorni aggiungete due notti a Jaipur prima di Agra e una giornata senza programma a Varanasi. Altri percorsi sono nella guida al [tour dell'India del Nord](/it-it/tour-india-del-nord)."
    ),
    { photo: img("jp/guests-turbans-rajasthan", "Accoglienza con turbanti in Rajasthan", "Sette viaggiatori con turbanti rosa e gialli e ghirlande di fiori in un hotel del Rajasthan"), ...S("Tour del Rajasthan di 15 giorni in gruppo",
      "Il **tour del Rajasthan** in gruppo richiede circa quindici giorni, se volete arrivare fino al deserto. L'ordine più comodo è questo:",
      ol(
        "**Giorni 1–2:** Delhi, poi Mandawa e le sue case dipinte.",
        "**Giorno 3:** Bikaner e il forte di Junagarh.",
        "**Giorni 4–5:** Jaisalmer, con il tramonto sulle dune di Sam.",
        "**Giorni 6–7:** Jodhpur, la città blu, e il forte Mehrangarh.",
        "**Giorni 8–9:** Ranakpur e Udaipur, con un giro in barca sul lago.",
        "**Giorno 10:** Pushkar e il suo lago sacro.",
        "**Giorni 11–12:** Jaipur.",
        "**Giorni 13–14:** Fatehpur Sikri, Agra e ritorno a Delhi.",
        "**Giorno 15:** volo per l'Italia."
      ),
      "Le tappe verso Bikaner e Jaisalmer superano spesso le cinque ore. Per questo in Rajasthan conviene un veicolo con qualche posto libero: chi vuole dormire si allunga, e gli zaini non finiscono tra i piedi.",
      "Nelle città vecchie di Jaisalmer, Jodhpur e Udaipur i minibus si fermano fuori dalle mura. Prima di prenotare l'hotel chiedete quanto si cammina con le valigie e se c'è un servizio di risciò per i bagagli.",
      "Prezzi dell'auto, distanze e cosa vedere in ogni città sono nella guida al [tour Rajasthan con autista](/it-it/tour-rajasthan-con-autista). I turbanti e le ghirlande della foto fanno parte dell'accoglienza di alcuni hotel. Se vi interessa, chiedetelo alla struttura al momento della prenotazione."
    ) },
    { photo: img("uae/travellers-cycle-rickshaws-ride-india", "Giro in risciò con il gruppo", "Sei viaggiatori stranieri seduti in tre risciò a pedali, uno accanto all'altro"), ...S("Cosa vedere in India in gruppo: Delhi",
      "Per **visitare Delhi in gruppo** servono due mezze giornate, una per la città vecchia e una per quella nuova. Unirle senza pause stanca più di un'intera tappa in minibus.",
      "Nella città vecchia il mezzo migliore è il **risciò a pedali**, due persone per veicolo. In dieci occupate cinque risciò. Concordate prima il prezzo totale, la durata e il punto di arrivo, poi chiedete ai conducenti di restare vicini. L'autista del minibus vi aspetta fuori dai vicoli.",
      "Nella parte nuova si gira bene con il minibus: Tomba di Humayun, India Gate, Qutub Minar e Tempio del Loto. Quest'ultimo è chiuso il lunedì, come il Forte Rosso.",
      "Per pranzo scegliete un ristorante con una sala ampia e avvisate il giorno prima. In quindici persone, un menù fisso vegetariano arriva in venti minuti; quindici ordini diversi possono richiedere più di un'ora.",
      "Per i giri in città noleggiamo anche mezzi a ore. La formula da **8 ore e 80 km** è la più semplice da dividere tra i partecipanti."
    ) },
    { photo: img("uae/student-group-namaste-taj-mahal-agra", "Un gruppo di giovani al Taj Mahal", "Gruppo di giovani viaggiatori con le mani giunte nel saluto namaste davanti al Taj Mahal"), ...S("Viaggi di gruppo in India per giovani e amici",
      "Nei **viaggi di gruppo per giovani** contano due cose: spendere poco e avere tempo libero. Un minibus da 16 posti con quattordici persone costa circa 5 € a testa al giorno, meno di molti spostamenti separati in taxi.",
      "Gli ostelli di Delhi, Jaipur, Pushkar, Jodhpur e Rishikesh hanno camerate e cucine comuni. Controllate però che accettino gruppi numerosi: alcune strutture limitano le prenotazioni oltre sei o otto persone.",
      ol(
        "Tenete una sera libera su tre, senza programma.",
        "Verificate l'età minima per gli alcolici: cambia da Stato a Stato, e a Delhi non è la stessa del Rajasthan.",
        "Non viaggiate di notte per risparmiare un hotel: la strada è più rischiosa e il giorno dopo nessuno ha energie.",
        "Decidete prima chi paga se qualcuno danneggia una stanza o il veicolo."
      ),
      "Per un viaggio dopo la maturità, tra luglio e agosto, ricordate che nel Nord è la stagione delle piogge. Scegliete tappe brevi e pacchetti di hotel modificabili. I minorenni che partono senza genitori hanno bisogno di documenti specifici."
    ) },
    { photo: img("my/tour-group-great-gate-taj-mahal-agra", "Un gruppo alla grande porta del Taj Mahal", "Gruppo di viaggiatori adulti e anziani davanti alla grande porta in arenaria del Taj Mahal"), ...S("Viaggi di gruppo in India over 50 e over 60",
      "I **viaggi di gruppo over 60** in India riescono bene con un ritmo tranquillo: al massimo quattro o cinque ore di strada, due notti nella stessa città e una pausa vera dopo pranzo.",
      "Prima di scegliere le visite, pensate alle scale. Il Forte Amber e Mehrangarh hanno salite lunghe; il Taj Mahal è quasi tutto in piano, ma la distanza dal parcheggio si sente. In diversi monumenti si trovano sedie a rotelle o veicoli elettrici: informatevi prima, perché la disponibilità non è garantita.",
      ol(
        "Chiedete camere al piano terra o vicino all'ascensore.",
        "Portate i farmaci nel bagaglio a mano, con le ricette e i nomi dei principi attivi.",
        "Scegliete il minibus con meno passeggeri del massimo.",
        "Prevedete una sosta in bagno ogni due ore circa.",
        "Fate avere all'autista un gradino per salire, se serve."
      ),
      "Il periodo più comodo va da metà ottobre a metà dicembre e poi da febbraio a metà marzo. A gennaio il sole è piacevole, ma la nebbia del mattino può ritardare partenze e voli. Chi ha problemi cardiaci o respiratori dovrebbe parlare con il medico anche dell'aria di Delhi in inverno."
    ) },
    { photo: img("de/reisegruppe-buland-darwaza-fatehpur-sikri", "Una sosta a Fatehpur Sikri", "Viaggiatrici sorridenti con una guida sui gradini della porta Buland Darwaza a Fatehpur Sikri"), ...S("Viaggi di gruppo in India per donne e per single",
      "Un **viaggio di gruppo per donne** in India è una buona soluzione per chi non vuole partire da sola. Un veicolo privato evita trattative in strada, attese al buio e cambi continui di conducente.",
      "Alcune abitudini rendono tutto più semplice: arrivare in hotel prima di cena, condividere la posizione con una persona a casa, coprire spalle e ginocchia nei luoghi religiosi e non dividere il gruppo di sera. Se preferite una guida donna, chiedetela con anticipo, perché nelle città più piccole sono poche.",
      "I **viaggi di gruppo per single** seguono un'altra logica. Chi non conosce nessuno ha bisogno di un'organizzazione che formi il gruppo e assegni le camere. Se invece vi siete già trovati, online o con gli amici, possiamo occuparci del trasporto.",
      "Parlate subito delle camere. La doppia costa meno, ma non tutti vogliono dividerla con uno sconosciuto. Il supplemento per la singola è una delle spese che sorprendono di più: scrivetelo nel conto fin dall'inizio."
    ) },
    { photo: img("uae/visitors-gurudwara-community-kitchen", "Nella cucina di un tempio sikh", "Due visitatori con il capo coperto nella cucina comunitaria di un gurdwara, accanto ai volontari"), ...S("Viaggi spirituali e pellegrinaggi in India",
      "Per un **pellegrinaggio di gruppo in India** la zona del Nord offre luoghi di molte fedi a distanza ragionevole. Un percorso di otto o nove giorni può unire:",
      ol(
        "**Delhi:** il gurdwara Bangla Sahib, dove i volontari cucinano per chiunque entri.",
        "**Rishikesh e Haridwar:** il Gange, gli ashram e il rito della sera.",
        "**Amritsar:** il Tempio d'Oro, illuminato fino a tarda notte.",
        "**Varanasi e Sarnath:** i ghat e il luogo del primo insegnamento del Buddha, da raggiungere in volo."
      ),
      "Nei templi si entra scalzi. Nei gurdwara uomini e donne coprono il capo, e all'ingresso si trovano quasi sempre dei fazzoletti. Portate calzini di ricambio: il marmo scotta a mezzogiorno e d'inverno è gelido.",
      "Per i gruppi parrocchiali Delhi ha la cattedrale del Sacro Cuore, vicino a Connaught Place. Scrivete alla parrocchia per orari e lingua della messa, soprattutto in una festa importante.",
      "Se il gruppo vuole praticare **yoga o meditazione**, chiedete alla scuola quante persone accetta, chi insegna e quali regole valgono per silenzio, pasti e orari. Un ashram non è un hotel, e chi si aspetta un centro benessere può restare deluso."
    ) },
    { photo: img("uae/friends-rafting-himalayan-river-india", "Rafting con gli amici sul fiume", "Quattro amici con giubbotti di salvataggio su un gommone in un fiume himalayano"), ...S("Viaggi avventura di gruppo: Rishikesh e Himalaya",
      "Per un **viaggio avventura in India** la meta più facile da Delhi è Rishikesh: circa 240 km, rafting sul Gange, camminate e una giornata di yoga per recuperare. Bastano tre o quattro giorni.",
      "Le discese in gommone si fermano di norma durante il [monsone](/it-it/quando-andare-in-india), da luglio a settembre, quando il fiume è troppo alto. Scegliete un operatore autorizzato, controllate casco e giubbotto e verificate che la vostra assicurazione copra gli sport d'acqua.",
      "Con sette o otto giorni potete salire verso **Shimla e Manali**. Le strade di montagna sono strette e piene di curve: per dieci persone, due Innova sono più pratiche di un minibus. In inverno la neve può chiudere i passi, in estate le frane rallentano il traffico.",
      "Per il **Ladakh** serve un discorso a parte. Si atterra a Leh, a circa 3.500 metri, e si resta fermi almeno due giorni per abituarsi alla quota. Non inseritelo in fondo a un tour già pieno."
    ) },
    { photo: img("guest-photos/amber-fort-jaipur-steps-group.jpg", "Un grande gruppo al Forte Amber", "Comitiva numerosa seduta sulla scalinata del Forte Amber a Jaipur"), ...S("Viaggi in India per grandi gruppi da 20 a 50 persone",
      "Oltre le venti persone il problema non è trovare un mezzo, ma muoversi tutti insieme. Fino a 24 partecipanti basta un **minibus da 26 posti**. Sopra questo numero potete scegliere tra un [autobus con autista](/bus-rental-in-delhi) e due minibus.",
      "**Due minibus** sono spesso più comodi di un autobus. Entrano meglio nelle strade vicine agli hotel, permettono due ritmi diversi e, se uno ha un guasto, l'altro può aiutare. L'autobus, invece, conviene sulle autostrade e quando il gruppo vuole restare unito.",
      ol(
        "Dividete la comitiva in squadre di otto o dieci, ognuna con un responsabile.",
        "Numerate le valigie e contatele a ogni partenza.",
        "Prenotate almeno due guide: una sola voce non arriva a quaranta persone.",
        "Anticipate la colazione di mezz'ora, perché il buffet diventa una fila.",
        "Scegliete hotel che possano ospitarvi tutti nello stesso edificio."
      ),
      "Per associazioni, scuole e aziende possiamo preparare un preventivo con i mezzi giorno per giorno. Se un gruppo parte da Roma e l'altro da Milano, indicate entrambi i voli."
    ) },
    S("Quando andare in India in gruppo: il periodo migliore",
      table(
        ["Mese", "Clima nel Nord", "Per un gruppo"],
        [
          ["Ottobre", "Caldo di giorno, piogge finite", "Ottimo; prenotate prima di Diwali, il 29 ottobre 2027"],
          ["Novembre", "Mite e asciutto", "Uno dei mesi più equilibrati"],
          ["Dicembre", "Fresco, nebbia possibile", "Prezzi alti durante le feste"],
          ["Gennaio", "Freddo al mattino", "Lasciate margine per i ritardi"],
          ["Febbraio", "Sole e aria leggera", "Molto adatto agli over 60"],
          ["Marzo", "Sempre più caldo", "Holi il 22 marzo 2027: hotel richiesti"],
          ["Aprile–giugno", "Molto caldo, anche oltre 40 gradi", "Meglio la montagna"],
          ["Luglio–settembre", "Monsone", "Tappe corte e un giorno di riserva"],
        ],
        "Valori generali per Delhi, Agra e Rajasthan. Le condizioni cambiano ogni anno."
      ),
      "Il **periodo migliore per un viaggio di gruppo in India** è novembre oppure la seconda metà di febbraio. Le temperature sono piacevoli e gli hotel hanno più camere rispetto alle feste.",
      "Molti italiani possono partire soltanto ad **agosto**. Si può fare, ma scegliete meno città, hotel con spazi comuni al coperto e visite al mattino. La pioggia arriva spesso a rovesci, non per l'intera giornata."
    ),
    S("Come organizzare un viaggio di gruppo in India",
      table(
        ["Quando", "Cosa deve fare il gruppo"],
        [
          ["6–8 mesi prima", "Scegliere periodo, durata e spesa massima"],
          ["5 mesi prima", "Confermare i partecipanti con una caparra"],
          ["4 mesi prima", "Comprare i voli e definire l'itinerario"],
          ["3 mesi prima", "Prenotare hotel e minibus"],
          ["2 mesi prima", "Parlare con il medico di vaccini e farmaci"],
          ["1 mese prima", "Chiedere il visto, una domanda a persona"],
          ["1 settimana prima", "Inviare all'autista voli, telefoni e hotel"],
          ["72 ore prima", "Compilare e-Arrival Card e modulo Air Suvidha"],
        ],
        "Per Natale, Capodanno e Holi anticipate hotel e minibus di almeno due mesi."
      ),
      "Il momento più delicato è il secondo. Finché nessuno versa una caparra, il numero dei partecipanti cambia ogni settimana, e con lui il veicolo e la quota. Stabilite una data dopo la quale chi rinuncia paga la propria parte del trasporto.",
      "Scegliete due persone con compiti distinti: una segue le prenotazioni, l'altra i soldi. Un foglio condiviso con nome, passaporto, allergie, camera e contatto di emergenza evita decine di messaggi. Limitate l'accesso, perché contiene dati personali.",
      "Se incassate denaro per rivendere un pacchetto a persone esterne, le regole italiane sono diverse da quelle di una gita tra amici. In questo caso fatevi seguire da un'agenzia autorizzata."
    ),
    S("Quale minibus scegliere per un gruppo in India?",
      "Il veicolo più usato dai gruppi si chiama **Tempo Traveller**: è un minibus con aria condizionata, sedili singoli e altezza interna sufficiente per spostarsi con facilità. Per scegliere la misura giusta contate prima le valigie, poi le persone.",
      ol(
        "**Una valigia media a testa:** lasciate liberi due sedili.",
        "**Una valigia grande a testa:** passate alla misura superiore.",
        "**Attrezzatura fotografica, yoga o trekking:** chiedete se è possibile usare il portapacchi, con un telo.",
        "**Tappe oltre le cinque ore:** preferite sedili reclinabili e verificate le prese per caricare i telefoni.",
        "**Montagna:** meglio due auto grandi."
      ),
      "Prima di versare l'acconto domandate foto recenti del mezzo, anno del modello e numero di sedili. Dotazioni come microfono, frigorifero o Wi-Fi non sono uguali su tutti i veicoli: fatele scrivere nella conferma.",
      "Le misure e gli interni sono descritti nella pagina sul [noleggio di Tempo Traveller a Delhi](/tempo-traveller-on-rent-in-delhi), in inglese. Per dieci persone guardate il [modello da 12 posti](/12-seater-tempo-traveller-in-delhi)."
    ),
    S("Come spostarsi in India: minibus, treno o aereo",
      table(
        ["Mezzo", "Quando conviene", "Limite per un gruppo"],
        [
          ["Minibus con autista", "Tappe fino a 300 km, soste e bagagli", "Lento sulle distanze molto lunghe"],
          ["Treno veloce", "Delhi–Agra in circa due ore", "Posti vicini difficili; servono taxi all'arrivo"],
          ["Volo interno", "Oltre 500 km, per esempio Varanasi", "Limiti di peso per le valigie"],
          ["Treno notturno", "Chi ama l'avventura", "Cuccette separate e poco riposo"],
        ]
      ),
      "La combinazione più pratica è semplice: **minibus per il Rajasthan e il Triangolo d'Oro, aereo per Varanasi**. In questo modo non passate due giornate intere sull'autostrada.",
      "Per il treno i posti si prenotano con anticipo e i nomi devono corrispondere ai documenti. Con dodici valigie salire in una stazione affollata richiede attenzione. Se volete provare l'esperienza, scegliete una tratta breve e lasciate i bagagli sul minibus, che vi raggiunge."
    ),
    S("Tour in India con guida in italiano",
      "L'**autista non è una guida**. Conosce strade, parcheggi e luoghi di sosta, ma non entra nei monumenti per spiegarli e di norma parla hindi e un inglese semplice.",
      "Le **guide che parlano italiano** si trovano soprattutto a Delhi, Agra, Jaipur e Varanasi. Non sono molte e tra ottobre e marzo si esauriscono presto. Prenotatele per singola città, almeno due mesi prima, e chiedete il tesserino ufficiale del Ministero del Turismo.",
      "Un **accompagnatore italiano** per tutto il viaggio è un'altra figura: tiene insieme il gruppo, risolve i problemi e parla con hotel e fornitori. Potete averlo tramite un'agenzia. Molti gruppi di amici, però, si affidano al partecipante che parla meglio inglese e prendono una guida solo nelle visite principali.",
      "Dite chiaramente alla guida quanto tempo volete dedicare ai negozi. Una visita a una fabbrica di tappeti può essere interessante; tre nello stesso pomeriggio sono troppe."
    ),
    S("Viaggio in India in gruppo: hotel e pasti",
      h3("Come dividere le camere"),
      "Contate quante doppie, matrimoniali e singole servono e inviate a ogni hotel lo stesso elenco. In India «double» indica spesso un letto grande, mentre per due letti separati si chiede una **twin room**. Con le amicizie più recenti questa parola evita imbarazzi.",
      h3("Dove dormire"),
      "Cercate un parcheggio accessibile al minibus e una sala per la colazione abbastanza grande. Un hotel splendido in fondo a un vicolo può voler dire dieci minuti a piedi con i trolley.",
      h3("Cosa mangiare"),
      "Vegetariani e intolleranti al lattosio trovano scelta quasi ovunque, ma spiegate bene le allergie. Per i **celiaci** ci sono riso e lenticchie, però la contaminazione in cucina è possibile: portate un cartellino in inglese e in hindi e qualche scorta.",
      h3("Come pagare il conto"),
      "Chiedete un conto unico e usate la cassa comune. Dividere venti piatti per venti persone, in rupie, trasforma il pranzo in un esame di matematica."
    ),
    S("Assicurazione e sicurezza per i viaggi di gruppo in India",
      "Ogni partecipante dovrebbe avere un'**assicurazione medica** con rimpatrio sanitario. La Farnesina la consiglia espressamente. Verificate che copra malattie già presenti, sport e annullamento, perché la polizza più economica spesso li esclude.",
      ol(
        "Registrate il viaggio su **Dove siamo nel mondo**.",
        "Salvate il **112**, numero unico indiano per le emergenze.",
        "Date a due persone la copia delle polizze.",
        "Evitate i lunghi trasferimenti notturni su strada.",
        "Bevete acqua da bottiglie sigillate e scegliete cibi ben cotti.",
        "Stabilite chi resta con una persona malata e chi prosegue."
      ),
      "Prima della partenza leggete la scheda India di [Viaggiare Sicuri](https://www.viaggiaresicuri.it/find-country/country/IND). Alcune zone di confine sono sconsigliate, mentre Delhi, Agra e Jaipur restano le tappe classiche. La situazione può cambiare, quindi ricontrollate nell'ultima settimana.",
      "Se qualcuno non sta bene lungo la strada, avvisate subito l'autista. Può cercare una farmacia o accompagnarvi all'ospedale più vicino, ma non può dare consigli medici."
    ),
    S("Viaggio di gruppo in India: 8 errori da evitare",
      ol(
        "Prenotare un minibus con tanti posti quante sono le persone.",
        "Cambiare hotel ogni notte per vedere una città in più.",
        "Mettere il Taj Mahal di venerdì.",
        "Lasciare che ognuno scelga il proprio volo senza confrontare gli orari di arrivo.",
        "Decidere le quote soltanto alla fine del viaggio.",
        "Partire con un solo telefono collegato a internet.",
        "Confrontare preventivi con chilometri e pedaggi diversi.",
        "Dimenticare che ogni persona deve avere visto ed e-Arrival Card."
      ),
      "Il primo errore è anche il più scomodo da correggere. Quando le valigie non entrano, a Delhi bisogna aggiungere un'auto all'ultimo momento, con una spesa che nessuno aveva previsto.",
      "Il quarto si risolve con una regola: chi atterra entro due ore dagli altri aspetta in aeroporto, chi arriva più tardi prende un trasferimento separato."
    ),
    S("Noleggio minibus con autista in India: come prenotare",
      ol(
        "Scriveteci su [WhatsApp](" + WA + ") date, numero di partecipanti, valigie e città.",
        "Riceverete il veicolo consigliato e un preventivo in rupie con le voci separate.",
        "Controllate insieme chilometri inclusi, pedaggi, tasse e punto di partenza.",
        "Confermate con il **15% di acconto**.",
        "Prima dell'arrivo vi mandiamo nome e telefono dell'autista e targa del mezzo."
      ),
      "Ecco un messaggio già pronto: «Siamo in 14, dal 6 al 17 novembre, Delhi–Agra–Orchha–Khajuraho–Varanasi, 14 valigie medie, tre persone over 70». Con questi dati possiamo rispondere senza molte altre domande.",
      "Rispondiamo in inglese e in hindi; un messaggio breve in italiano si traduce facilmente. Se non avete ancora il numero esatto dei partecipanti, chiedete due prezzi, per esempio per 10 e per 14 persone. Potrete decidere con i conti davanti."
    ),
  ],
  faqs: [
    Q("Quanto costa un viaggio di gruppo in India di 12 giorni?", "In un gruppo di dieci stimiamo 575–712 euro a persona con minibus, hotel medi, pasti e ingressi. Volo dall'Italia, volo interno, visto e assicurazione sono esclusi."),
    Q("Quante persone servono per organizzare un viaggio di gruppo in India?", "Non c'è un minimo. Da quattro persone si viaggia bene in Innova Crysta; da sei o sette conviene di solito un minibus."),
    Q("Quanto costa noleggiare un minibus in India nel 2027?", "Da circa 55 euro al giorno per 9 posti a circa 85 euro per 26 posti, con autista, carburante e 250 km. Pedaggi, parcheggi e tasse si aggiungono."),
    Q("Posso partecipare da solo a un vostro viaggio di gruppo?", "No. Lavoriamo con gruppi già formati. Chi parte da solo può cercare un tour operator italiano con partenze programmate."),
    Q("Qual è il periodo migliore per un viaggio di gruppo in India?", "Novembre e la seconda metà di febbraio sono i periodi più equilibrati per Delhi, Agra e Rajasthan."),
    Q("Quanti giorni servono per un tour dell'India del Nord?", "Sette giorni bastano per Delhi, Agra e Jaipur. Per aggiungere Khajuraho e Varanasi ne servono almeno dodici."),
    Q("Quanto dura un tour del Rajasthan in gruppo?", "Circa quindici giorni se volete arrivare a Jaisalmer. In dieci giorni si visitano Jaipur, Pushkar, Udaipur e Jodhpur."),
    Q("Il prezzo del minibus è a persona o per tutto il gruppo?", "È per il veicolo intero. Dividete il totale per il numero dei partecipanti."),
    Q("Quale minibus serve per 15 persone?", "Un Tempo Traveller da 20 posti lascia spazio alle valigie. Il 16 posti va bene solo con bagagli leggeri."),
    Q("L'autista resta con il gruppo per tutto il viaggio?", "Di norma sì. L'indennità di 500 rupie al giorno è già compresa nelle quote del trasporto di questa pagina."),
    Q("È possibile avere una guida che parla italiano?", "Sì, nelle città principali, su prenotazione e con pagamento a parte. Tra ottobre e marzo conviene cercarla almeno due mesi prima."),
    Q("Gli over 60 possono fare un viaggio di gruppo in India?", "Sì, con tappe brevi, due notti per città e hotel con ascensore. È utile parlare prima con il proprio medico."),
    Q("Ad agosto si può fare un viaggio di gruppo in India?", "Sì, ma è la stagione del monsone. Scegliete poche città, evitate le strade dell'Himalaya e tenete un giorno di riserva."),
    Q("Serve un visto di gruppo per l'India?", "Per l'e-Visa ogni partecipante presenta la propria domanda online, anche se tutti viaggiano sullo stesso volo."),
    Q("Quanto acconto serve per prenotare il minibus?", "Chiediamo il 15% per confermare. Il saldo segue le condizioni scritte nella conferma."),
    Q("Organizzate anche voli e hotel?", "No. Forniamo il trasporto con autista. Voli, hotel e assicurazione restano a cura del gruppo o di un'agenzia."),
  ],
}
