import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ol, table, localRates, outstationRates, WA } from "./helpers"
import { IT_RATES, IT_UI } from "./it-rates"

// Checked December 2026: e-Tourist Visa fee for Italy (indianvisaonline.gov.in fee list), Taj Mahal tickets (tajmahal.gov.in),
// embassy contacts (ambnewdelhi.esteri.it, viaggiaresicuri.it). €1 = ₹99.75. Fares: published rate x 250 km a day + ₹500 driver allowance a day.
// Holi 2027: sources differ, 22 or 23 March. Keywords: Google Keyword Planner, Italy, 30 December 2026.
export const itIT: InternationalPage = {
  locale: "it-IT",
  code: "it",
  country: "Italia",
  short: "Italia",
  flag: "🇮🇹",
  lang: "it",
  inlineLinks: true,
  related: ["it-CH", "es-ES", "fr-FR", "de-DE"],
  h1: "Viaggio in India",
  h1Tagline: "Taxi e minibus con autista",
  h1Stacked: true,
  metaTitle: "Viaggio in India 2027: taxi, auto e minibus con autista",
  metaDescription: "Viaggio in India 2027 con autista da Delhi: taxi privato per coppie, auto per famiglie e minibus da 9 a 26 posti. Prezzi in euro, itinerari e visto.",
  metaDescriptionShort: "Minibus e auto con autista per gruppi, famiglie e coppie",
  primaryKeyword: "viaggi di gruppo India",
  secondaryKeywords: ["viaggio in India", "viaggi organizzati India", "tour India del Nord", "tour Rajasthan", "Triangolo d'Oro India", "visto India", "minibus con autista India", "auto con autista India"],
  intro:
    "State pensando a un **viaggio in India** con gli amici, la famiglia, la parrocchia o il gruppo di yoga? Voi portate il gruppo, noi mettiamo **minibus o auto con autista**. Qui sotto trovate prezzi in euro, itinerari, visto e periodi migliori. Avete già le date? [Scriveteci su WhatsApp](" + WA + ").",
  ui: IT_UI,
  sections: [
    {
      kind: "intro",
      heading: "Quanto costa un viaggio di gruppo in India nel 2027?",
      blocks: [
        p("**In breve:** un minibus da 12 posti con autista costa circa **₹60.000 per dieci giorni, cioè 602 €**. Diviso per dieci persone fa **60 € a testa**. Il conto comprende 250 km al giorno, carburante e indennità dell'autista. Pedaggi, parcheggi, tasse degli Stati e GST sono a parte."),
        table(
          ["Veicolo per 10 giorni", "Prezzo totale", "Persone consigliate", "A testa"],
          [
            ["Berlina", "₹32.500 (326 €)", "2–3", "da 109 €"],
            ["Innova Crysta", "₹45.000 (451 €)", "4–5", "da 90 €"],
            ["Tempo Traveller 9 posti", "₹55.000 (551 €)", "7", "79 €"],
            ["Tempo Traveller 12 posti", "₹60.000 (602 €)", "10", "60 €"],
            ["Tempo Traveller 16 posti", "₹67.500 (677 €)", "14", "48 €"],
            ["Tempo Traveller 20 posti", "₹75.000 (752 €)", "18", "42 €"],
            ["Tempo Traveller 26 posti", "₹85.000 (852 €)", "24", "36 €"],
          ],
          "Prezzo del solo veicolo con autista, minimo 250 km al giorno. Cambio del 29 dicembre 2026: 1 € = ₹99,75. Oltre la media dei 250 km si pagano i chilometri reali."
        ),
        p("Avrete notato che consigliamo sempre qualche posto vuoto. Serve alle valigie: un minibus pieno di persone non ha più spazio per i bagagli di due settimane."),
        p("**Go India Cab** è una compagnia di taxi di Delhi. Forniamo veicolo, autista e preventivo scritto. Voli, hotel, guide e assicurazione restano una vostra scelta, oppure della vostra agenzia."),
      ],
    },
    {
      kind: "why",
      heading: "Viaggi organizzati in India o gruppo privato?",
      blocks: [
        p("Chi cerca **viaggi organizzati in India** trova soprattutto partenze a date fisse con un **tour operator**. Un **viaggio organizzato** è una formula comoda, e i **viaggi di gruppo organizzati** piacciono a chi non vuole pensare a nulla. Non è però l'unica: se il gruppo esiste già, potete costruirvi il percorso da soli e affidare a noi soltanto la strada. È un **viaggio in India fai da te**, ma senza volante."),
        table(
          ["", "Partenza di gruppo con agenzia", "Il vostro gruppo con autista"],
          [
            ["Compagni di viaggio", "Persone nuove", "Solo chi invitate voi"],
            ["Date", "Fissate in catalogo", "Le decidete voi"],
            ["Accompagnatore", "Spesso presente", "Uno di voi, oppure una guida locale"],
            ["Hotel e pasti", "In genere inclusi", "Scelti da voi"],
            ["Cambi di programma", "Difficili", "Possibili, con conferma del prezzo"],
            ["Adatto a", "Chi parte solo o vuole tutto pronto", "Amici, famiglie, associazioni"],
          ],
          "Confronto generale: le condizioni cambiano da operatore a operatore."
        ),
        p("La risposta onesta? Se partite da soli e volete conoscere gente, un'agenzia italiana con **viaggi di gruppo con accompagnatore** è la strada giusta. Noi non formiamo [gruppi](/it-it/viaggi-di-gruppo-india) e non abbiniamo viaggiatori. Se invece siete già in quattro, in otto o in venti, un veicolo privato vi restituisce tempo, e di solito anche soldi."),
        p("Un appunto per chi coordina: raccogliere quote e vendere un pacchetto ad altri può avere regole precise in Italia. Se il vostro caso va oltre la semplice divisione delle spese tra amici, chiedete a un'agenzia autorizzata. Può occuparsi lei del pacchetto e usare i nostri mezzi per i trasferimenti."),
      ],
    },
    {
      kind: "other",
      heading: "Un viaggio per ogni tipo di gruppo",
      blocks: [
        h3("Gruppi di amici e viaggi per giovani"),
        p("Un **viaggio con amici** riesce quando nessuno passa le giornate a cercare taxi. Con un minibus partite insieme, vi fermate per un chai quando serve e la musica la scegliete voi. Per i **viaggi di gruppo giovani** con budget stretto, il 16 posti è quasi sempre il punto di equilibrio."),
        h3("Viaggi di gruppo over 50 e over 60"),
        p("Tappe corte, partenze dopo colazione, hotel con ascensore e un pomeriggio libero ogni tre giorni. Segnalateci chi fatica con i gradini: il Tempo Traveller ha un ingresso alto, e l'autista può mettere uno sgabello se lo chiedete prima. Chi ha problemi di schiena sta meglio nelle file davanti."),
        h3("Viaggi per single e gruppi di sole donne"),
        p("Molti **viaggi di gruppo per single** nascono online e poi continuano fra amici. Quando il gruppo è fatto, noi pensiamo al trasporto. Ai **viaggi di gruppo per donne** suggeriamo di arrivare in hotel prima del buio e di tenere lo stesso autista fino alla fine: diventa un volto familiare e un aiuto concreto."),
        h3("Viaggi parrocchiali e pellegrinaggi organizzati"),
        p("Nel nord si raggiungono in pullman o minibus [Varanasi](/it-it/varanasi-cosa-vedere), Sarnath, Rishikesh e Amritsar, con il Tempio d'Oro dei sikh. I grandi luoghi cristiani, come la tomba di Madre Teresa a Calcutta o le chiese di Goa, sono lontani da Delhi e richiedono un volo interno. Per i **pellegrinaggi di gruppo** conviene lasciare spazio alla messa e al silenzio, non solo alle visite."),
        h3("Viaggi yoga, spirituali e fotografici"),
        p("Per un **ritiro yoga** la meta naturale è Rishikesh. I **viaggi spirituali** uniscono spesso il Gange ai luoghi del Buddha. I fotografi, invece, hanno un'esigenza semplice: fermarsi all'improvviso. Con un mezzo privato si può, purché ci sia un posto sicuro dove accostare."),
        h3("Viaggi avventura di gruppo"),
        p("Trekking, rafting e strade di montagna attirano chi sceglie i **viaggi avventura**. Da Delhi si raggiungono Rishikesh e le valli dell'Himachal. In quota servono mezzi più corti: due Innova si muovono meglio di un minibus lungo. Per il Ladakh, invece, si vola a Leh e si usa un veicolo del posto."),
        h3("Viaggi incentive, scuole e associazioni"),
        p("Per **viaggi incentive** e trasferte di lavoro prepariamo un preventivo con i mezzi divisi per giornata. Le scuole ci chiedono spesso due veicoli piccoli al posto di uno grande: arrivano più vicino agli ingressi e fanno meno coda."),
      ],
    },
    {
      kind: "other",
      heading: "Noleggio minibus con autista: quale scegliere",
      blocks: [
        p("Chi in Italia cerca il **noleggio di un pulmino con autista**, un **pulmino 9 posti con autista**, un **minivan con autista** o un **pullman con autista** in India trova nomi diversi. Il **minibus in India** più usato dai gruppi si chiama **Tempo Traveller**: è un minibus alto, con aria condizionata, sedili singoli e corridoio centrale. Esiste da 9 a 26 posti. Oltre, si passa all'autobus."),
        ol(
          "**Da 2 a 3 persone:** berlina, tipo Dzire o Etios.",
          "**Da 4 a 5 persone:** Innova Crysta, comoda anche dopo sei ore di strada. Dettagli sulla [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Da 6 a 7 persone:** Tempo Traveller da 9, oppure due auto se volete dividervi.",
          "**Da 8 a 14 persone:** Tempo Traveller da 12 o 16, il più richiesto per i tour.",
          "**Da 15 a 24 persone:** Tempo Traveller da 20 o 26.",
          "**Oltre 25 persone:** [noleggio pullman con autista](/bus-rental-in-delhi), cioè un autobus intero, con preventivo su misura."
        ),
        p("Prima di confermare, contate le valigie grandi e non le persone. Poi chiedete le foto del mezzo e l'anno del modello: è una domanda normale e nessuno si offende. Altre informazioni nella pagina sul [noleggio Tempo Traveller a Delhi](/tempo-traveller-on-rent-in-delhi), in inglese."),
        outstationRates(IT_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Come organizzare il gruppo senza litigare",
      blocks: [
        p("Dopo tanti gruppi accompagnati, abbiamo capito che i problemi raramente nascono dalla strada. Nascono dal bagno, dal conto del ristorante e dall'orario della sveglia. Queste regole funzionano:"),
        ol(
          "**Un solo capogruppo** parla con l'autista. Dieci persone che danno indicazioni diverse fanno perdere un'ora.",
          "**Una cassa comune** in rupie copre parcheggi, acqua, mance e pedaggi pagati sul posto.",
          "**Orario scritto la sera prima** nella chat del gruppo, con dieci minuti di margine.",
          "**Posti a rotazione** ogni giorno, così nessuno resta sempre in fondo.",
          "**Una sosta ogni due ore.** L'autista conosce i ristoranti con i servizi puliti.",
          "**Una mezza giornata libera** ogni tre o quattro giorni.",
          "**Copia dei passaporti** sul telefono di due persone diverse."
        ),
        p("Decidete anche che cosa succede se qualcuno si ammala o rinuncia. Il prezzo del mezzo non cambia con il numero di passeggeri, quindi è meglio stabilire prima come dividere la quota."),
      ],
    },
    {
      kind: "other",
      heading: "Itinerario India del Nord: 8, 12 o 15 giorni",
      blocks: [
        p("Qual è il miglior **itinerario in India** per un primo **tour di gruppo**? Dipende dalle ferie. Ecco tre percorsi collaudati, con la quota del solo minibus."),
        table(
          ["Durata", "Percorso", "Minibus 12 posti", "A testa in 10"],
          [
            ["8 giorni", "Delhi, Agra, Ranthambore, Jaipur, Delhi", "₹48.000 (481 €)", "48 €"],
            ["12 giorni", "Delhi, Agra, Jaipur, Pushkar, Jodhpur, Udaipur, Delhi", "₹72.000 (722 €)", "72 €"],
            ["15 giorni", "Come sopra, più Bikaner e Jaisalmer", "₹90.000 (902 €)", "90 €"],
          ],
          "Minimo di 250 km al giorno e indennità dell'autista inclusi. Pedaggi, parcheggi, tasse e GST a parte."
        ),
        p("Un **tour dell'India** troppo pieno stanca più di uno lungo. Come regola, non superate le sei ore di strada al giorno e non cambiate hotel per più di due notti di fila. Se un'agenzia vi propone **tour organizzati** con dieci città in dieci giorni, contate le ore passate sul sedile."),
      ],
    },
    {
      kind: "outstation",
      heading: "Tour del Rajasthan in 10 giorni con partenza da Delhi",
      blocks: [
        p("Questo **tour del Rajasthan di 10 giorni** entra nelle ferie di quasi tutti. Finisce a Jodhpur, da dove si torna a Delhi con un volo interno, evitando una lunga giornata su strada."),
        table(
          ["Giorno", "Programma", "Strada"],
          [
            ["1", "Arrivo a Delhi, riposo e cena", "In città"],
            ["2", "Vecchia Delhi e tomba di Humayun", "In città"],
            ["3", "Delhi – Agra, tramonto sullo Yamuna", "230 km, 4 h"],
            ["4", "Taj Mahal all'alba, Fatehpur Sikri, Jaipur", "240 km, 5–6 h"],
            ["5", "Jaipur: Forte Amber e bazar", "In città"],
            ["6", "Jaipur – Pushkar", "145 km, 3 h"],
            ["7", "Pushkar – Udaipur", "280 km, 5–6 h"],
            ["8", "Udaipur: City Palace e lago Pichola", "In città"],
            ["9", "Udaipur – Ranakpur – Jodhpur", "250 km, 6 h"],
            ["10", "Forte Mehrangarh e volo per Delhi", "In città"],
          ],
          "Distanze e tempi indicativi. Il rientro del veicolo a Delhi, circa 600 km, rientra nel minimo di 2.500 km dei dieci giorni."
        ),
        p("Con **15 giorni** aggiungete Jaisalmer e il deserto del Thar, oppure volate a Varanasi per tre notti. Con **8 giorni** togliete Udaipur e chiudete l'anello a Jaipur. Se il quarto giorno cade di venerdì, invertite le tappe: il Taj Mahal è chiuso."),
        p("Itinerari di 7, 10 e 15 giorni con i prezzi sono nella guida al [tour Rajasthan con autista](/it-it/tour-rajasthan-con-autista). Volete un solo tratto? Vedi [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Udaipur](/delhi-to-udaipur-cab-service), [Delhi–Jodhpur](/delhi-to-jodhpur-cab-service) e [Delhi–Jaisalmer](/delhi-to-jaisalmer-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Rajasthan: cosa vedere città per città",
      blocks: [
        p("**Jaipur** è rosa solo di nome: il colore vero è terracotta, e al tramonto diventa quasi arancione. Vedete il **Forte Amber** appena apre, poi l'**Hawa Mahal** dalla terrazza del caffè di fronte, che offre la visuale migliore."),
        p("**Jodhpur** si capisce dall'alto. Dalle mura di Mehrangarh la città vecchia sembra una manciata di cubi azzurri. Scendete a piedi: i vicoli profumano di cumino e i minibus, lì, non passano."),
        p("**Udaipur** è la pausa romantica: laghi, palazzi chiari e cene sui tetti. A metà strada verso Jodhpur c'è **Ranakpur**, un tempio giainista con oltre mille colonne di marmo."),
        p("**Jaisalmer** è una fortezza color sabbia ancora abitata, porta d'ingresso al deserto. **Pushkar**, attorno al suo lago sacro, chiede passo lento, spalle coperte e niente alcolici. Per un gruppo conviene parcheggiare fuori dal centro ed entrare a piedi: vale per quasi tutte le città storiche."),
      ],
    },
    {
      kind: "other",
      heading: "Triangolo d'Oro India: Delhi, Agra e Jaipur in 5 giorni",
      blocks: [
        p("Il **Triangolo d'Oro** è il primo assaggio dell'**India del Nord**: circa 750 km fra tre città, un ritmo adatto anche a chi non ama i lunghi trasferimenti."),
        ol(
          "**Primo giorno:** Delhi antica e moderna.",
          "**Secondo giorno:** strada per Agra e visita del Forte Rosso.",
          "**Terzo giorno:** alba al Taj Mahal, Fatehpur Sikri, arrivo a Jaipur.",
          "**Quarto giorno:** Forte Amber, City Palace e acquisti.",
          "**Quinto giorno:** rientro a Delhi, 280 km, e volo notturno."
        ),
        p("Per dieci persone in un minibus da 12, cinque giorni costano circa ₹30.000: **30 € a testa**, extra esclusi. Il programma dettagliato è nella pagina [Triangolo d'Oro in 5 giorni](/it-it/triangolo-d-oro-india). Chi vuole respirare può scegliere la versione da [6 giorni](/golden-triangle-6-days)."),
      ],
    },
    {
      kind: "city",
      heading: "Taj Mahal: dove si trova, biglietti e orari",
      blocks: [
        p("Il **Taj Mahal si trova ad Agra**, nello Stato dell'Uttar Pradesh, a circa 230 km da Delhi. Il **biglietto** per gli stranieri costa **₹1.100, circa 11 €**; per entrare nel mausoleo si aggiungono ₹200. Sotto i 15 anni l'ingresso è gratuito. È aperto da poco prima dell'alba a poco prima del tramonto e resta **chiuso il venerdì**. Fonte ufficiale: [tajmahal.gov.in](https://www.tajmahal.gov.in/ticketing.aspx)."),
        p("Per i gruppi il consiglio è uno: comprate i biglietti online il giorno prima, con i dati di ogni passaporto pronti in un file. In cassa, con venti persone, si perde l'alba."),
        ol(
          "Gli autobus e i minibus si fermano al parcheggio esterno; l'ultimo tratto si fa a piedi o con le navette elettriche.",
          "Borse grandi, cibo, treppiedi e droni non entrano.",
          "Datevi un punto d'incontro fuori dal cancello: dentro il gruppo si disperde sempre.",
          "Non fotografate all'interno della camera sepolcrale."
        ),
        p("Altri biglietti ad **Agra**: Forte Rosso ₹650, Itimad-ud-Daulah ₹310, Fatehpur Sikri ₹610. Se avete un giorno solo, leggete la [guida ad Agra in giornata](/delhi-to-agra-one-day-trip-guide). Il viaggio andata e ritorno da Delhi in berlina costa ₹6.048, circa 61 €, più pedaggi."),
      ],
    },
    {
      kind: "other",
      heading: "Delhi: cosa vedere con un gruppo",
      blocks: [
        p("**Nuova Delhi** è fatta di viali e giardini, la città vecchia di fili elettrici, spezie e campanelli. Visitarle entrambe in un giorno si può, con un ordine preciso."),
        ol(
          "**Mattina presto:** Jama Masjid e giro in risciò a Chandni Chowk, prima che i vicoli si riempiano.",
          "**Tarda mattinata:** Forte Rosso, chiuso il lunedì.",
          "**Pranzo:** thali vegetariano, uguale per tutti e senza discussioni sul menù.",
          "**Pomeriggio:** tomba di Humayun e India Gate.",
          "**Sera:** Gurudwara Bangla Sahib, il tempio sikh dove i volontari servono pasti gratuiti a chiunque entri."
        ),
        p("Nella città vecchia il minibus resta fuori: l'autista vi lascia a un punto concordato e vi riprende lì. Con un secondo giorno aggiungete il Qutub Minar e il Tempio del Loto, anch'esso chiuso il lunedì."),
      ],
    },
    {
      kind: "airport",
      heading: "Aeroporto di Delhi: arrivo in gruppo dall'Italia",
      blocks: [
        p("Per i **voli Roma–Delhi** e **Milano–Delhi** trovate soluzioni con uno scalo e, secondo la [stagione](/it-it/quando-andare-in-india), anche collegamenti diretti: controllate sul sito della compagnia. All'**aeroporto di Delhi** i voli internazionali usano il Terminal 3. Un autista vi aspetta e segue l'orario reale del volo."),
        ol(
          "Aspettatevi tutti dopo il controllo passaporti, non prima.",
          "Contate le valigie al nastro, poi uscite insieme.",
          "Il capogruppo scrive all'autista; il numero è nella conferma.",
          "Controllate la targa prima di caricare i bagagli.",
          "Prevedete 30–60 minuti fino agli hotel del centro."
        ),
        p("Se arrivate con voli diversi, valutate due trasferimenti: tenere fermo un minibus per cinque ore costa più di un'auto in più. Ignorate chi vi dice che l'hotel è chiuso o che la strada è bloccata. È il trucco più vecchio di Delhi."),
      ],
    },
    {
      kind: "other",
      heading: "Tariffe a ore per Delhi e dintorni",
      blocks: [
        p("Per visite in città o cene di gruppo conviene il pacchetto a ore. Il più usato è quello da **8 ore e 80 km**: ₹2.000 in berlina, circa 20 €."),
        localRates(IT_RATES),
        p("Per cambiare **rupie ed euro** a mente, dividete per cento: ₹5.000 sono circa 50 €. Altre tariffe urbane nella pagina [taxi a Delhi](/cab-service-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Visto India per italiani: costo e domanda online",
      blocks: [
        p("Sì, agli italiani serve il **visto per l'India**. Per turismo basta l'**e-Visa**, che si chiede online e arriva via email. Se cercate un'**ETA per l'India**, sappiate che per gli italiani il documento da avere è proprio il visto elettronico."),
        table(
          ["Visto turistico elettronico", "Tassa ufficiale", "Consigliato per"],
          [
            ["30 giorni, arrivo aprile–giugno", "10 US$", "Viaggi di primavera"],
            ["30 giorni, arrivo luglio–marzo", "25 US$", "Quasi tutti i gruppi"],
            ["1 anno", "40 US$", "Chi torna entro l'anno"],
            ["5 anni", "200 US$", "Chi viaggia spesso"],
          ],
          "Listino di indianvisaonline.gov.in, consultato il 29 dicembre 2026. La banca aggiunge una commissione."
        ),
        ol(
          "Usate soltanto il [sito ufficiale](https://indianvisaonline.gov.in/evisa/): molti portali simili fanno pagare di più.",
          "Servono passaporto valido almeno sei mesi, due pagine libere, foto quadrata e scansione leggibile.",
          "Riportate tutti i nomi scritti sul passaporto, compreso il secondo.",
          "Il visto da 30 giorni si chiede da 120 a 4 giorni prima dell'arrivo.",
          "Nelle 72 ore prima del volo compilate la **e-Arrival Card**, gratuita. Ecco la [guida passo per passo](/blog/india-e-arrival-card), in inglese."
        ),
        p("In gruppo, ogni persona ha la propria domanda, bambini compresi. Date una scadenza comune, per esempio tre settimane prima, e fate controllare i dati a un secondo paio d'occhi. Se il programma comprende il **Nepal**, rientrate in India in aereo: per l'e-Visa la Farnesina indica solo gli ingressi via aerea. Tutti i passaggi, la foto e le domande difficili del modulo sono nella guida al [visto India per italiani](/it-it/visto-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Quando andare in India: il periodo migliore",
      blocks: [
        p("Il **periodo migliore per andare in India** del Nord va da **ottobre a marzo**. Ma le ferie italiane non sempre collaborano, perciò ecco che cosa aspettarsi."),
        table(
          ["Periodo", "Clima", "Il nostro parere"],
          [
            ["Ottobre–novembre", "Asciutto, giornate calde", "Ottimo; Diwali è il 29 ottobre 2027"],
            ["Natale e Capodanno", "Sole di giorno, freddo la sera, nebbia possibile", "Bello, ma prenotate con mesi di anticipo"],
            ["Febbraio–marzo", "Mite e luminoso", "Il momento più equilibrato"],
            ["Pasqua, 28 marzo 2027", "Caldo in arrivo", "Ideale nel 2027, perché coincide con Holi"],
            ["Aprile–giugno", "Oltre 40 °C in pianura", "Meglio la montagna"],
            ["Agosto", "Monsone, caldo umido", "Possibile, con tappe più corte"],
          ],
          "Indicazioni generali: controllate le previsioni nella settimana prima della partenza."
        ),
        p("**India ad agosto**, dunque? Sì, se il gruppo è elastico. Piove a scrosci, la campagna è verdissima e le code si accorciano. Evitate le strade dell'Himalaya, dove le frane sono frequenti, e tenete un giorno di riserva."),
      ],
    },
    {
      kind: "other",
      heading: "Holi 2027: il festival dei colori in India",
      blocks: [
        p("**Holi 2027** cade il **22 marzo** secondo il calendario indù di Delhi; alcune liste di festività indicano il 23. Siamo comunque nella Settimana Santa, un'occasione rara per vivere il **festival dei colori in India** con pochi giorni di ferie."),
        p("I festeggiamenti più intensi sono a **Mathura** e **Vrindavan**, a 160–180 km da Delhi, e cominciano diversi giorni prima. Per i gruppi con bambini o persone anziane preferiamo le feste negli hotel di Jaipur o Udaipur: stessa allegria, meno spintoni."),
        ol(
          "Vestiti vecchi, occhiali e olio sulla pelle prima di uscire.",
          "Telefono in una busta impermeabile.",
          "Restate in coppie e fissate un punto di ritrovo.",
          "Le donne evitino la folla più fitta, anche in gruppo.",
          "Coprite i sedili: chiedete all'autista un telo, oppure portate asciugamani scuri."
        ),
        p("Il mezzo va prenotato presto, perché in quei giorni i minibus finiscono. Vedi anche i percorsi per [Vrindavan](/delhi-to-vrindavan-cab-service) e [Mathura](/delhi-to-mathura-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Varanasi e Rishikesh: il Gange in due volti",
      blocks: [
        p("**Varanasi**, l'antica **Benares**, dista circa 820 km da Delhi: andateci in aereo e usate un mezzo locale. Prima dell'alba prendete una barca lungo i ghat; la sera assistete al rito del fuoco. Davanti alle cremazioni, mettete via il telefono. A dieci chilometri c'è **Sarnath**, dove il Buddha tenne il primo discorso. Informazioni sul [taxi a Varanasi](/popular-routes/cab-service-in-varanasi)."),
        p("**Rishikesh** è più vicina, 240 km e circa sei ore. Il fiume qui è verde e veloce, l'aria sa di pino e le giornate cominciano con lo yoga. Molti gruppi uniscono due notti in un ashram a una mattina di rafting. Scegliete la scuola con calma, chiedendo programma, livello e regole di cancellazione. Il tragitto è descritto nella pagina [Delhi–Rishikesh](/delhi-to-rishikesh-cab)."),
        p("Verso nord-ovest c'è infine **Amritsar**, con il Tempio d'Oro. Sono circa 450 km da Delhi: una giornata piena di strada, oppure un treno al mattino. Vedi [Delhi–Amritsar](/delhi-to-amritsar-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Quanto costa un viaggio in India di 10 giorni a persona",
      blocks: [
        table(
          ["Voce, gruppo di 10 in camera doppia", "Stima a persona"],
          [
            ["Minibus 12 posti con autista", "60 €"],
            ["Pedaggi, parcheggi e tasse, in quota", "15–25 €"],
            ["Nove notti in hotel di fascia media", "200–260 €"],
            ["Pasti e acqua", "120–150 €"],
            ["Ingressi ai monumenti", "50–65 €"],
            ["Volo interno Jodhpur–Delhi", "50–90 €"],
            ["Mance e piccole spese", "40 €"],
            ["Totale senza volo dall'Italia, visto e assicurazione", "535–690 €"],
          ],
          "A parte il veicolo, sono nostre stime e non un'offerta. Capodanno e Holi costano di più."
        ),
        p("Per abbassare la quota agite sugli hotel e sulla stagione, non sull'autista. Un prezzo al chilometro troppo basso, di solito, ricompare più tardi sotto forma di extra. Chiedete sempre **un preventivo con ogni voce separata**."),
      ],
    },
    {
      kind: "other",
      heading: "In coppia, in famiglia o in viaggio di nozze",
      blocks: [
        p("Non siete un gruppo? L'**auto con autista in India** resta la soluzione più semplice anche in due. Una berlina costa circa **₹3.250 al giorno, 33 €**, con 250 km compresi. L'Innova Crysta, a circa 45 €, offre più spazio e sospensioni migliori."),
        p("Per la **luna di miele** funziona bene la coppia Taj Mahal e Udaipur, con due notti in ogni tappa. Le **famiglie** apprezzano la possibilità di fermarsi: i seggiolini però non sono comuni, quindi portate un rialzo e avvisateci prima."),
        p("**Noleggiare un'auto in India** e guidare da soli è sconsigliabile. Si tiene la sinistra, i sorpassi seguono una logica tutta loro e di notte circolano animali e mezzi senza luci. Un **autista privato** costa poco in più e vi fa godere il paesaggio."),
      ],
    },
    {
      kind: "other",
      heading: "Consigli pratici: cibo, soldi, prese e internet",
      blocks: [
        ol(
          "**Cibo:** scegliete piatti cotti al momento e acqua sigillata. Niente ghiaccio né insalata. Dite \"less spicy\" se il piccante vi spaventa.",
          "**Moneta indiana:** è la rupia. Prelevate all'arrivo e, allo sportello, rifiutate l'addebito in euro.",
          "**Fuso orario:** l'India è avanti di 4 ore e 30 minuti in inverno e di 3 ore e 30 con l'ora legale. Se in Italia è mezzogiorno, in inverno a Delhi sono le 16:30.",
          "**Prese:** tipi C, D e M a 230 V. Le spine italiane a tre poli non entrano; portate un adattatore e una ciabatta per il gruppo.",
          "**eSIM per l'India:** attivatela prima di partire. Basta che due o tre persone abbiano dati.",
          "**Mance:** facoltative. Per un minibus molti gruppi lasciano ₹500–800 al giorno in totale all'autista.",
          "**Acquisti:** se non volete soste nei negozi, ditelo il primo giorno. Nessun problema."
        ),
        p("Per i **vaccini** parlate con il medico o con l'ambulatorio di medicina dei viaggi della vostra ASL, almeno sei settimane prima. In un gruppo le esigenze cambiano: età, gravidanza e malattie croniche contano più della destinazione."),
      ],
    },
    {
      kind: "other",
      heading: "L'India è pericolosa? Sicurezza e numeri utili",
      blocks: [
        p("Per la maggior parte dei viaggiatori i guai sono piccoli: un mal di pancia, un prezzo gonfiato, un ritardo. Il traffico è il rischio più serio, e per questo evitiamo i lunghi trasferimenti notturni. Se fate un **viaggio in India da sole**, scegliete hotel con recensioni recenti, condividete la posizione e tenete lo stesso autista per tutto il percorso."),
        table(
          ["A chi rivolgersi", "Contatto"],
          [
            ["Emergenze in India", "112"],
            ["Ambasciata d'Italia", "50-E Chandragupta Marg, Chanakyapuri, New Delhi"],
            ["Telefono dell'Ambasciata", "+91 11 2611 4355"],
          ],
          "Recapiti pubblicati da ambnewdelhi.esteri.it. Verificateli prima di partire."
        ),
        p("Leggete gli avvisi aggiornati su [viaggiaresicuri.it](https://www.viaggiaresicuri.it/) e registrate il gruppo prima della partenza. Una buona assicurazione medica, con rimpatrio incluso, non è un lusso."),
      ],
    },
    {
      kind: "other",
      heading: "Come prenotare il minibus o l'auto",
      blocks: [
        ol(
          "Mandate su [WhatsApp](" + WA + ") date, numero di persone, valigie grandi e città. Per una singola tratta basta il modulo in alto.",
          "Vi consigliamo il veicolo e inviamo il preventivo in rupie, voce per voce.",
          "Correggiamo il percorso finché convince tutti.",
          "Confermate con un acconto del 15%; il saldo segue quanto scritto nella conferma.",
          "Prima dell'arrivo ricevete nome, telefono dell'autista e targa."
        ),
        p("Un messaggio efficace è breve: \"Siamo in 12, dieci valigie grandi, Delhi–Agra–Jaipur–Udaipur, dal 18 al 28 ottobre\". Il nostro ufficio lavora in inglese e hindi: frasi corte aiutano la traduzione. Anche l'autista di norma non parla italiano; per spiegazioni nella vostra lingua serve una guida locale, da prenotare a parte."),
        p("Partite da un altro Paese? Vedi la [pagina per i viaggiatori internazionali](/international-cab-service) o quella per il [Ticino](/it-ch/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Chiedete il prezzo per il vostro gruppo",
      blocks: [
        p("Quanti siete, quando partite, dove volete andare: con queste tre risposte prepariamo un percorso e un prezzo scritto, senza impegno."),
      ],
    },
  ],
  faqs: [
    { question: "Quanto costa un minibus con autista in India?", answer: "Un Tempo Traveller da 12 posti costa circa ₹6.000 al giorno, 60 €, con 250 km e indennità dell'autista. Pedaggi, parcheggi e tasse sono a parte." },
    { question: "Organizzate viaggi di gruppo in India con partenze fisse?", answer: "No. Forniamo minibus e auto con autista a gruppi già formati, nelle date che scegliete voi." },
    { question: "Avete viaggi per gruppi di 20 o più persone?", answer: "Sì. Fino a 24 persone consigliamo il Tempo Traveller da 26 posti. Oltre, un autobus con autista oppure due minibus." },
    { question: "Posso unirmi a un gruppo se viaggio da solo?", answer: "Con noi no. Per i viaggi di gruppo per single rivolgetevi a un'agenzia italiana con partenze programmate." },
    { question: "Quante persone servono per un tour privato?", answer: "Ne bastano due. Da sette persone in su il minibus diventa di solito più conveniente di due auto." },
    { question: "Qual è il minibus giusto per 10 persone?", answer: "Il Tempo Traveller da 12 posti, che lascia due sedili per le valigie. Con molti bagagli grandi, meglio il 16 posti." },
    { question: "C'è un accompagnatore o una guida italiana?", answer: "Non è inclusa. Il gruppo può prenotare a parte una guida locale che parla italiano, città per città." },
    { question: "Quanto costa un viaggio in India di 10 giorni?", answer: "In un gruppo di dieci, stimiamo 535–690 € a persona con minibus, hotel medi, pasti e ingressi, senza volo dall'Italia, visto e assicurazione." },
    { question: "Quanti giorni servono per un tour del Rajasthan?", answer: "Dieci giorni per Jaipur, Pushkar, Udaipur e Jodhpur con Agra. Quindici se volete anche Jaisalmer o Varanasi." },
    { question: "Gli italiani hanno bisogno del visto per l'India?", answer: "Sì. L'e-Visa turistico di 30 giorni costa 10 US$ da aprile a giugno e 25 US$ negli altri mesi, più la commissione bancaria." },
    { question: "Quando andare in India?", answer: "Da ottobre a marzo per il Nord. Ad agosto si può viaggiare, ma con pioggia, umidità e tappe più brevi." },
    { question: "Quando si festeggia Holi nel 2027?", answer: "Il 22 marzo secondo il calendario indù di Delhi; alcune liste riportano il 23. È la settimana prima di Pasqua." },
    { question: "Dove si trova il Taj Mahal e quanto costa il biglietto?", answer: "Ad Agra, a circa 230 km da Delhi. Costa ₹1.100, circa 11 €, più ₹200 per il mausoleo. Il venerdì è chiuso." },
    { question: "Che ore sono in India rispetto all'Italia?", answer: "Sono 4 ore e 30 minuti in più in inverno e 3 ore e 30 in più con l'ora legale." },
    { question: "L'autista dorme in hotel con noi?", answer: "No, si organizza da solo. L'indennità di ₹500 al giorno copre vitto e alloggio." },
    { question: "Possiamo cambiare itinerario durante il viaggio?", answer: "Sì, se la strada e gli orari lo permettono. Vi confermiamo prima l'eventuale differenza di prezzo." },
    { question: "Fornite mezzi per parrocchie, scuole e aziende?", answer: "Sì, da una singola auto a più minibus insieme. Indicate numero di persone, programma ed esigenze particolari." },
  ],
}
