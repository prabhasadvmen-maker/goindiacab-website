import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { HUB, Q, S, WA, img, type ItPage } from "./shared"

const PORTAL = "https://indianvisaonline.gov.in/evisa/"
const VS = "https://www.viaggiaresicuri.it/find-country/country/IND"

export const visto: ItPage = {
  slug: "visto-india",
  guide: true,
  navTitle: "Visto per l'India",
  navNote: "Costo, e-Visa online, documenti, foto, tempi ed e-Arrival Card",
  metaTitle: "Visto India 2027 per italiani: costo, e-Visa e taxi Delhi",
  metaDescription: "Visto India 2027: l'e-Visa di 30 giorni costa 10 o 25 dollari. Sito ufficiale, documenti, foto, tempi, e-Arrival Card e prezzi del taxi con autista.",
  h1: "Visto India per italiani",
  h1Tagline: "Costo 2027 e taxi a Delhi",
  h1Stacked: true,
  primaryKeyword: "visto India",
  ctaHeading: "Avete il visto? Prenotate l'auto con autista",
  intro: "Gli italiani hanno bisogno del **visto per l'India** anche per una breve vacanza. Il visto turistico elettronico, chiamato **e-Visa**, si richiede online: quello di 30 giorni costa 10 o 25 dollari, a seconda del mese di arrivo. Questa guida spiega quali documenti servono, come compilare la domanda e quanto tempo prima inviarla.",
  quick: {
    q: "Quanto costa il visto per l'India e dove si chiede?",
    a: "Gli italiani chiedono l'**e-Visa India** su **indianvisaonline.gov.in**, almeno 4 giorni prima dell'arrivo. Il visto turistico da 30 giorni costa **10 US$ da aprile a giugno** e **25 US$ da luglio a marzo**. Quello da un anno costa **40 US$**, quello da cinque anni **200 US$**. Si aggiunge il 3% di spese bancarie.",
  },
  hero: img("fr/voyageuses-arrivee-aeroport-delhi", "Arrivo all'aeroporto di Delhi", "Quattro viaggiatrici straniere sorridenti con valigie e cartello GoIndiaCab all'uscita dell'aeroporto di Delhi"),
  sections: [
    S("Visto per l'India: cosa serve agli italiani",
      table(
        ["Domanda", "Risposta per chi ha il passaporto italiano"],
        [
          ["Serve il visto per l'India?", "Sì, anche per pochi giorni"],
          ["Si può fare all'arrivo?", "No, non per gli italiani"],
          ["Qual è il più usato?", "e-Visa turistico da 30 giorni"],
          ["Quanto costa?", "10, 25, 40 o 200 US$, più il 3%"],
          ["Quando si chiede?", "Da 120 a 4 giorni prima dell'arrivo"],
          ["Basta la carta d'identità?", "No, serve il passaporto"],
          ["Altri moduli?", "e-Arrival Card e autodichiarazione Air Suvidha"],
        ],
        "Fonti: portale del governo indiano e Viaggiare Sicuri, consultati il 30 dicembre 2026."
      ),
      "Le regole possono cambiare in pochi giorni. Prima di pagare aprite il [portale ufficiale indiano](" + PORTAL + "). Prima di partire rileggete la [scheda India di Viaggiare Sicuri](" + VS + "), il sito della Farnesina. Se trovate una differenza con la nostra guida, valgono quei due siti."
    ),
    S("Quanto costa il visto per l'India?",
      table(
        ["Visto turistico", "Tassa ufficiale", "Con il 3% di spese", "Circa in euro"],
        [
          ["30 giorni, arrivo da aprile a giugno", "10 US$", "10,30 US$", "10 €"],
          ["30 giorni, arrivo da luglio a marzo", "25 US$", "25,75 US$", "24 €"],
          ["1 anno", "40 US$", "41,20 US$", "38 €"],
          ["5 anni", "200 US$", "206 US$", "190 €"],
        ],
        "Riga «Italy» del listino ufficiale per Paese. Il cambio in euro è indicativo: decide la vostra banca."
      ),
      "La tassa si paga per ogni persona, neonati compresi. Una coppia che parte ad agosto spende 51,50 dollari. La stessa coppia, a maggio, ne spende 20,60.",
      "La tassa copre l'esame della domanda. Per questo **non viene rimborsata**, né in caso di rifiuto né se annullate il viaggio.",
      "Avete letto 80 dollari per il visto da cinque anni? È una cifra ancora presente su molti siti. Nel listino che abbiamo aperto, per l'Italia sono **200 dollari**. Per chi va in India una volta sola la formula più cara non ha senso."
    ),
    S("Qual è il sito ufficiale del visto per l'India?",
      "Il **sito ufficiale** per richiedere il visto è uno solo: **indianvisaonline.gov.in**. La parte che conta è la fine dell'indirizzo, **.gov.in**, riservata al governo indiano.",
      "Nei risultati di ricerca compaiono molti portali privati con bandiere, stemmi e la parola «ufficiale». Alcuni offrono davvero un servizio di assistenza, ma lo fanno pagare più del visto. Altri raccolgono soltanto dati.",
      ol(
        "Scrivete l'indirizzo a mano, senza cliccare sul primo annuncio.",
        "Leggete il nome del sito fino alla prima barra: deve finire con **.gov.in**.",
        "Confrontate il prezzo con la tabella qui sopra.",
        "Diffidate delle tariffe «urgenti»: il governo indiano non prevede supplementi per fare prima.",
        "Non pagate la e-Arrival Card: è gratuita."
      ),
      "Un'agenzia di fiducia può essere utile se non leggete l'inglese o se la vostra situazione è complicata. L'importante è sapere quanto è la tassa e quanto è il loro compenso."
    ),
    S("Visto turistico per l'India: 30 giorni, 1 anno o 5 anni?",
      table(
        ["Durata", "Da quando si conta", "Per chi va bene"],
        [
          ["30 giorni", "Dal primo arrivo in India", "Un tour di una, due o tre settimane"],
          ["1 anno", "Dal giorno del rilascio", "Due viaggi o più di un mese"],
          ["5 anni", "Dal giorno del rilascio", "Chi torna spesso da amici o parenti"],
        ],
        "Tutti e tre permettono ingressi multipli. Con i visti da 1 e 5 anni si possono passare in India al massimo 180 giorni per anno solare."
      ),
      "La data di inizio è importante. Il visto di 30 giorni decorre dal primo ingresso in India. Quello di un anno decorre dal rilascio, quindi anche dalle settimane che trascorrete ancora in Italia.",
      "Per un viaggio di due settimane è sufficiente il visto di 30 giorni. Se invece il ritorno è previsto dopo 28 o 29 giorni, conviene il visto di un anno: costa 15 dollari in più, ma un volo cancellato o una malattia non vi faranno superare la scadenza.",
      "L'e-Visa **non si può prolungare né convertire** in un altro visto quando siete già in India."
    ),
    S("Come richiedere il visto per l'India online",
      ol(
        "Aprite il portale ufficiale e scegliete **Apply here for e-visa**.",
        "Inserite nazionalità, tipo di passaporto, aeroporto di arrivo, data di nascita, email e data prevista.",
        "Selezionate **e-Tourist Visa** e la durata.",
        "Annotate subito il numero provvisorio della domanda: serve per riprenderla se la connessione cade.",
        "Copiate i dati del passaporto, lettera per lettera.",
        "Compilate le pagine su famiglia, lavoro, viaggi precedenti e contatti.",
        "Caricate la foto quadrata e la pagina del passaporto in PDF.",
        "Rileggete tutto con il passaporto aperto davanti.",
        "Pagate e salvate la ricevuta.",
        "Aspettate l'email con l'**ETA**, l'autorizzazione elettronica, e controllate sul portale che lo stato sia «Granted»."
      ),
      "Se foto, passaporto e dati del viaggio sono già pronti, calcolate circa 30–40 minuti per ogni domanda.",
      "Stampate l'autorizzazione e tenetela nel bagaglio a mano. Una copia sul telefono è comoda, ma dopo un volo notturno la batteria può essere scarica proprio davanti allo sportello."
    ),
    S("Come compilare il modulo del visto per l'India",
      table(
        ["Domanda in inglese", "Cosa scrivere"],
        [
          ["Surname / Given name", "Cognome, poi tutti i nomi del passaporto"],
          ["Have you ever changed your name?", "Sì solo se avete davvero cambiato nome o cognome"],
          ["Citizenship / National ID No.", "Numero della carta d'identità, oppure «NA»"],
          ["Visible identification marks", "Un neo o una cicatrice, altrimenti «none»"],
          ["Religion", "La vostra risposta, oppure «others»"],
          ["Nationality by birth or naturalization", "«By birth» se siete italiani dalla nascita"],
          ["Reference name in India", "Nome, indirizzo e telefono del primo hotel"],
          ["Reference name in Italy", "Un familiare o un amico che non viaggia con voi"],
          ["Countries visited in last 10 years", "Elenco semplice, con i nomi in inglese"],
        ],
        "Le parole esatte possono variare leggermente da una versione del modulo all'altra."
      ),
      "Il **modulo per il visto** è in inglese e va compilato in inglese. Gli accenti e gli apostrofi creano spesso errori. Per cognomi come D'Angelo o Nicolò guardate le due righe in basso della pagina del passaporto: lì il nome è già scritto senza segni speciali.",
      "In Italia molte persone hanno un secondo nome che non usano mai. Se compare sul passaporto, deve comparire anche nella domanda. Il codice fiscale, invece, non è un documento d'identità e non va inserito.",
      "Le date seguono l'ordine giorno, mese, anno, come da noi. Controllate comunque ogni menu, perché un clic sbagliato sul mese passa facilmente inosservato."
    ),
    S("Documenti necessari per il visto per l'India",
      "Prima di iniziare la domanda online, preparate questi **documenti**:",
      ol(
        "Passaporto con almeno due pagine bianche.",
        "Foto recente in formato digitale quadrato.",
        "Scansione PDF della pagina con i vostri dati.",
        "Data e aeroporto di arrivo.",
        "Nome, indirizzo e telefono del primo hotel.",
        "Un contatto in Italia.",
        "Nome e luogo di nascita dei genitori.",
        "Paesi visitati negli ultimi dieci anni.",
        "Carta di pagamento abilitata agli acquisti in valuta estera.",
        "Un indirizzo email che leggete davvero."
      ),
      "Viaggiare Sicuri ricorda che all'arrivo si deve poter mostrare anche un **biglietto di ritorno** e avere denaro sufficiente per il soggiorno. Non sempre lo chiedono. Tenete comunque la prenotazione a portata di mano.",
      "La patente internazionale non serve per il visto. Riguarda solo chi vuole guidare, e con un autista il problema non esiste."
    ),
    S("Foto per il visto per l'India: formato e requisiti",
      table(
        ["File", "Requisito ufficiale"],
        [
          ["Foto", "JPEG, da 10 KB a 1 MB"],
          ["Proporzioni", "Quadrata: altezza uguale alla larghezza"],
          ["Viso", "Frontale, occhi aperti, senza occhiali"],
          ["Sfondo", "Bianco o chiaro, senza ombre e senza cornice"],
          ["Passaporto", "PDF, da 10 a 300 KB, pagina dei dati completa"],
        ],
        "La classica fototessera italiana è rettangolare: va ritagliata in un quadrato, mai allargata."
      ),
      "Una foto non conforme può bloccare la domanda. Mettetevi davanti a un muro bianco vicino alla finestra e fatevi fotografare da un'altra persona. Un selfie deforma il viso e lascia ombre.",
      "Per il passaporto usate uno scanner, anche quello della biblioteca o della cartoleria. La plastica riflette il flash e copre un numero o una lettera. Se il PDF supera i 300 KB, riducete la risoluzione, ma controllate che le due righe in basso restino leggibili.",
      "Quando un file non va bene, può arrivare un'email che chiede di caricarlo di nuovo. Guardate anche nella posta indesiderata."
    ),
    S("Passaporto per l'India: quanto deve essere valido?",
      "Il **passaporto per l'India** deve avere almeno **sei mesi di validità** dal giorno in cui presentate la domanda di e-Visa, e **due pagine bianche**. Per i figli minorenni il portale indiano parla di sei mesi dalla data di arrivo.",
      "Il nostro consiglio è più prudente: calcolate sei mesi dopo il giorno del ritorno. Così evitate discussioni al banco del check-in, dove la compagnia applica le proprie verifiche.",
      "Il passaporto scade presto? Rinnovatelo prima di chiedere il visto. In alcune questure l'appuntamento arriva dopo diverse settimane, soprattutto in primavera. Il visto riporta il numero del documento: se cambiate passaporto dopo l'approvazione, leggete sul portale la procedura per trasferire l'autorizzazione e portate con voi anche quello vecchio.",
      "Con un documento rovinato, scollato o bagnato non rischiate. Una pagina dei dati poco leggibile può fermarvi già a Fiumicino o a Malpensa."
    ),
    S("Quanto tempo ci vuole per il visto per l'India?",
      table(
        ["Prima della partenza", "Cosa fare"],
        [
          ["3–4 mesi", "Controllare la scadenza di tutti i passaporti"],
          ["6–8 settimane", "Parlare con il medico o con la ASL"],
          ["3–4 settimane", "Inviare la domanda di e-Visa"],
          ["10 giorni", "Verificare lo stato e stampare l'ETA"],
          ["72 ore", "Compilare e-Arrival Card e Air Suvidha"],
          ["Il giorno del volo", "Passaporto, ETA stampata, indirizzo dell'hotel"],
        ]
      ),
      "Il portale accetta la domanda **da 120 a 4 giorni prima** della data di arrivo. Anche il pagamento deve risultare almeno quattro giorni prima, altrimenti la domanda non viene esaminata.",
      "Il visto arriva spesso in pochi giorni, ma i tempi non sono garantiti. Con tre settimane di margine avete il tempo di correggere una foto o un dato sbagliato. Per il visto annuale non anticipate troppo, perché il conteggio comincia dal rilascio.",
      "Se avete comprato il volo con molti mesi di anticipo, segnate sul calendario il giorno in cui potrete inviare la domanda."
    ),
    S("Come pagare il visto per l'India",
      "Il pagamento chiude la procedura. Oltre alla tassa, il portale applica il **3% di spese bancarie**. La vostra banca può aggiungere una piccola commissione per il cambio dal dollaro.",
      ol(
        "Controllate che la carta sia abilitata ai pagamenti online fuori dall'Europa.",
        "Tenete vicino il telefono per la conferma nell'app della banca.",
        "Non aggiornate la pagina mentre il pagamento è in corso.",
        "Se compare un errore, guardate i movimenti prima di riprovare.",
        "Usate **Verify Payment** sul portale per capire se la somma è arrivata.",
        "Provate con una seconda carta, anche di un familiare."
      ),
      "Se una carta prepagata viene rifiutata, provate con una carta di credito o di debito abilitata ai pagamenti esteri. Conservate la ricevuta con il numero della domanda in PDF, perché serve per ogni richiesta di assistenza.",
      "In famiglia conviene pagare **una domanda alla volta**. Se una si blocca, le altre vanno avanti."
    ),
    S("Ambasciata dell'India a Roma e consolato a Milano",
      "Per l'e-Visa **non dovete andare** all'**ambasciata dell'India a Roma** né al **consolato indiano a Milano**. Tutto avviene online, e nessuno ritira il vostro passaporto.",
      "I due uffici contano quando vi serve un **visto ordinario**, quello applicato sul passaporto. Succede, per esempio, se:",
      ol(
        "Volete entrare in India via terra.",
        "Siete giornalisti, anche se partite per una vacanza.",
        "Avete un passaporto diplomatico o di servizio.",
        "Andate a lavorare per un'azienda indiana.",
        "Voi, un genitore o un nonno avete origini pakistane."
      ),
      "Prima di prendere un treno per Roma o Milano controllate sul sito dell'ufficio quale sede segue la vostra regione, gli orari e come si prenota. Le regole per lo sportello cambiano più spesso di quelle online. Per un visto ordinario partite con almeno due mesi di anticipo."
    ),
    S("VFS India: serve per il visto turistico?",
      "Molti italiani cercano **VFS India** perché hanno usato questi centri per altri Paesi. VFS Global è una società privata che raccoglie pratiche per conto dei governi. Per l'**e-Visa turistico** non passate da lì: la domanda si fa e si paga soltanto sul portale indiano.",
      "Se invece vi serve un visto ordinario, chiedete all'ambasciata o al consolato competente dove consegnare i documenti e quanto costa il servizio. Seguite il collegamento pubblicato sul loro sito, non un annuncio.",
      "Una regola utile: se un sito vi propone un appuntamento per «ritirare» il visto elettronico, qualcosa non torna. L'e-Visa arriva per email e il timbro viene messo all'aeroporto in India."
    ),
    S("e-Arrival Card per l'India: come compilarla",
      "La **e-Arrival Card India** ha sostituito il modulo di carta che si compilava in aereo. È obbligatoria per gli stranieri e si presenta all'ufficio immigrazione.",
      ol(
        "Si compila online nelle **72 ore** prima dell'arrivo.",
        "È **gratuita**.",
        "Chiede passaporto, volo, indirizzo in India e motivo del viaggio.",
        "Ogni viaggiatore deve avere la propria.",
        "**Non sostituisce il visto**: servono tutti e due."
      ),
      "Fatela la sera prima, con calma, e salvate la conferma accanto all'ETA. La nostra [guida alla e-Arrival Card](/blog/india-e-arrival-card), in inglese, mostra i campi uno per uno.",
      "Il numero del volo da inserire è quello con cui atterrate in India. Se fate scalo a Doha, Dubai o Istanbul, è il secondo volo, non quello partito dall'Italia."
    ),
    S("Air Suvidha: il modulo sanitario per l'India",
      "**Air Suvidha** è il modulo sanitario online che la Farnesina segnala come obbligatorio per tutti i viaggiatori in ingresso in India. È legato ai controlli per l'epidemia di **Ebola** in Congo e Uganda.",
      "Si compila su **airsuvidha.civilaviation.gov.in** nei giorni immediatamente prima dell'arrivo. All'aeroporto possono misurarvi la temperatura. Se avete sintomi, sono possibili altri controlli o un periodo di isolamento.",
      "Contate quindi tre passaggi separati: **visto, e-Arrival Card e Air Suvidha**. Chi ne completa uno solo pensa di avere finito e lo scopre al check-in.",
      "Questa misura dipende dalla situazione sanitaria e può sparire o cambiare. Verificatela la settimana della partenza sulla scheda della Farnesina."
    ),
    S("ETA India ed e-Visa: qual è la differenza?",
      "L'**ETA** è l'autorizzazione che ricevete dopo avere richiesto l'**e-Visa**. Il visto ordinario, invece, si ottiene tramite l'ambasciata o il consolato.",
      h3("ETA India"),
      "È l'**autorizzazione elettronica** che ricevete per email. Per gli italiani non è un permesso alternativo e più economico: è il risultato della domanda di e-Visa.",
      h3("e-Visa India"),
      "È il visto chiesto online. Con l'ETA in mano arrivate in aeroporto, dove il funzionario registra impronte e foto e mette il timbro.",
      h3("Visto ordinario"),
      "È quello rilasciato dagli uffici diplomatici indiani e applicato sul passaporto prima della partenza.",
      "Il **visto all'arrivo**, senza domanda online, esiste solo per poche nazionalità e l'Italia non è tra queste. Senza ETA la compagnia aerea non vi fa salire."
    ),
    { photo: img("fr/couple-hall-arrivees-delhi", "Nella sala arrivi di Delhi", "Coppia di viaggiatori con un mazzo di fiori rossi nella sala arrivi internazionali di Delhi, accolta da due uomini"), ...S("Arrivo a Delhi con l'e-Visa: controlli in aeroporto",
      "Scesi dall'aereo seguite i cartelli **Immigration** e cercate la fila per gli e-Visa. Tenete in mano passaporto, ETA stampata, conferma della e-Arrival Card e indirizzo dell'hotel.",
      "Il funzionario fa qualche domanda semplice: dove dormite, quanto restate, è la prima volta in India? Poi registra i dati biometrici e timbra il passaporto. **Leggete subito la data sul timbro**: è quella che conta per la durata del soggiorno.",
      "Dall'atterraggio all'uscita calcolate tra 45 e 90 minuti, di più quando arrivano insieme molti voli intercontinentali.",
      "Nella sala arrivi non seguite chi vi avvicina dicendo che l'hotel è pieno o che la città è bloccata. La Farnesina descrive proprio questa truffa: i turisti vengono portati in finti uffici informazioni e pagano viaggi molto cari. Chiamate voi l'hotel e verificate.",
      "Se avete prenotato con noi, confrontate nome dell'autista, telefono e targa con il messaggio ricevuto. Come funziona l'accoglienza è spiegato nella pagina [viaggio in India con autista](" + HUB + ")."
    ) },
    { photo: img("uae/parents-and-children-taj-mahal-agra", "Famiglia davanti al Taj Mahal", "Genitori stranieri con un ragazzo e una bambina davanti al Taj Mahal ad Agra"), ...S("Visto per l'India per bambini e minori",
      "Ogni figlio ha bisogno del **proprio passaporto e del proprio visto**, anche se ha pochi mesi. La tassa è uguale a quella degli adulti e serve una domanda separata.",
      "Per la foto di un neonato stendete un lenzuolo bianco sul letto e fotografate dall'alto. Nell'immagine non devono comparire mani o ciuccio, e il bambino deve avere gli occhi aperti.",
      "La Polizia di Stato ricorda che un italiano **sotto i 14 anni** può andare all'estero con un genitore o con chi ne fa le veci. Se parte con i nonni, con gli zii o con un gruppo, serve la **dichiarazione di accompagnamento** firmata da chi ha la responsabilità genitoriale.",
      "Se sul passaporto del bambino non compaiono i nomi dei genitori, portate un documento che dimostri il rapporto, per esempio un estratto di nascita. Il cognome diverso tra madre e figlio, normale in Italia, può far nascere una domanda allo sportello.",
      "Con i bambini scegliete giornate in auto brevi. [Delhi](/it-it/delhi-cosa-vedere), Agra e Jaipur hanno distanze gestibili e hotel con piscina a ogni tappa."
    ) },
    { photo: img("jp/group-india-gate", "Un gruppo all'India Gate di Delhi", "Sette viaggiatori stranieri in piedi davanti all'India Gate di Nuova Delhi"), ...S("Visto per l'India per chi viaggia in gruppo",
      "Per l'e-Visa **ogni partecipante presenta la propria domanda**, anche quando il gruppo viaggia con lo stesso volo e lo stesso programma. Per evitare ritardi, conviene organizzarsi così:",
      ol(
        "Scegliete un referente che controlli le scadenze di tutti.",
        "Date a tutti lo stesso indirizzo del primo hotel e lo stesso aeroporto di arrivo.",
        "Fissate una data comune, tre settimane prima del volo.",
        "Fate controllare ogni domanda a un'altra persona prima del pagamento.",
        "Chiedete a tutti il PDF dell'ETA e salvatelo in una cartella protetta.",
        "Ripetete il giro per la e-Arrival Card tre giorni prima."
      ),
      "Non inviate le foto dei passaporti nella chat del gruppo: contengono dati personali che è meglio proteggere.",
      "Quando i visti sono approvati, mandateci numero di persone, bagagli e orario del volo. Per nove o più viaggiatori usiamo un minibus con autista: itinerari e costi a persona sono nella guida ai [viaggi di gruppo in India](/it-it/viaggi-di-gruppo-india)."
    ) },
    S("Visto per l'India per affari, studio, cure o lavoro",
      table(
        ["Motivo del viaggio", "Visto da valutare"],
        [
          ["Vacanza, visita ad amici o parenti", "e-Tourist"],
          ["Corso breve di yoga, cucina o danza", "e-Tourist, se non rilascia un diploma"],
          ["Riunioni, fiere, acquisto di merci", "e-Business"],
          ["Cure in ospedale", "e-Medical; per chi accompagna, e-Medical Attendant"],
          ["Università o corso lungo", "e-Student"],
          ["Assunzione in un'azienda indiana", "Visto di lavoro ordinario"],
          ["Reportage o riprese", "Visto specifico, da chiedere all'ambasciata"],
        ],
        "Indicazioni generali: la categoria finale dipende dal vostro caso. Ogni visto ha una tassa diversa da quella turistica."
      ),
      "Il motivo dichiarato deve essere quello vero. Con il **visto per affari** potete incontrare un fornitore, non essere assunti da lui. Con il visto turistico potete seguire una settimana di yoga a Rishikesh, non insegnarlo a pagamento.",
      "Per il volontariato breve il portale parla di un massimo di un mese, senza compenso, e chiede una lettera dell'organizzazione. Parrocchie e associazioni dovrebbero prepararla prima di cominciare le domande.",
      "Lavorate a distanza e volete portare il computer in vacanza? Il portale non ha una categoria dedicata. Scrivete all'ambasciata e conservate la risposta."
    ),
    { photo: img("uae/visitors-humayuns-tomb-delhi", "Una sosta alla Tomba di Humayun", "Sei visitatori stranieri davanti alla Tomba di Humayun a Delhi in una giornata di sole"), ...S("Visto di transito per l'India: quando serve?",
      "Il **visto di transito per l'India** è necessario se uscite dall'area internazionale, ritirate i bagagli, cambiate compagnia con un nuovo check-in o dormite in città. Lo indica chiaramente la Farnesina.",
      "Per i voli verso il **Nepal** la stessa scheda considera il visto necessario. Per chi prosegue verso **Bhutan, Maldive o Sri Lanka** lo consiglia comunque: se la coincidenza salta, senza visto non si può lasciare l'aeroporto.",
      "Esiste un e-Visa di transito, ma chi vuole vedere Delhi durante lo scalo può valutare anche il turistico da 30 giorni, che costa poco e lascia più libertà.",
      "Se il viaggio comprende India e Nepal, ricordate che Viaggiare Sicuri ammette il rientro con e-Visa **solo in aereo**. Il portale indiano elenca invece anche porti e alcuni valichi terrestri. Finché le due fonti non coincidono, chi vuole attraversare il confine su strada dovrebbe chiedere conferma scritta all'ambasciata.",
      "Con dieci ore tra due voli e il visto in regola, un giro in auto è possibile: Tomba di Humayun, India Gate, pranzo e ritorno in aeroporto quattro ore prima della partenza. La berlina per 8 ore e 80 km costa ₹2.000, circa 20 €."
    ) },
    S("Vaccini per l'India: quali sono consigliati?",
      "**Nessun vaccino è obbligatorio** per chi arriva direttamente dall'Italia, e il modulo del visto non chiede certificati. La **febbre gialla** riguarda chi proviene da Paesi a rischio in Africa, America Latina o Papua Nuova Guinea: in quel caso il certificato è obbligatorio dai nove mesi di età.",
      "La Farnesina consiglia di rivolgersi alla **ASL** prima del viaggio. Con il parere del medico, di solito si valutano:",
      ol(
        "Difterite, tetano e polio, compresi i richiami.",
        "Epatite A ed epatite B.",
        "Tifo.",
        "Meningite ed encefalite giapponese, soprattutto per soggiorni lunghi in campagna nella [stagione](/it-it/quando-andare-in-india) calda.",
        "La profilassi contro la malaria, secondo zona e mese."
      ),
      "Prenotate la visita sei o otto settimane prima, perché alcuni vaccini richiedono più dosi. Portate un repellente contro le zanzare e bevete solo acqua in bottiglia sigillata.",
      "A dicembre 2026 la scheda segnala un focolaio di virus **Nipah** nello Stato del Telangana, lontano da Delhi, Agra e Jaipur. Controllate gli aggiornamenti. Questa pagina non sostituisce il parere di un medico."
    ),
    { photo: img("jp/guests-suitcases-goindiacab", "Valigie pronte per la partenza", "Due viaggiatori con le valigie e un cartello GoIndiaCab accanto a un'auto bianca nel parcheggio"), ...S("Viaggiare Sicuri: cosa non portare in India",
      "Alcuni oggetti comuni in Italia sono vietati o limitati in India. La scheda **Viaggiare Sicuri** della Farnesina segnala questi:",
      ol(
        "**Sigarette elettroniche:** sono vietate. Si rischiano una multa e, secondo la Farnesina, perfino il carcere.",
        "**Telefoni satellitari e dispositivi GPS satellitari:** possono essere sequestrati e portare all'arresto.",
        "**Droni:** non si importano e non si usano senza autorizzazione.",
        "**Contanti:** oltre l'equivalente di 5.000 dollari vanno dichiarati alla dogana.",
        "**Cani e gatti:** non entrano con chi ha un visto turistico.",
        "**Oggetti antichi:** quelli con più di 100 anni non possono uscire dall'India."
      ),
      "Gli escursionisti lasciano spesso nello zaino un localizzatore satellitare usato sulle Dolomiti. Toglietelo prima di partire. Il GPS del normale telefono, invece, non è il bersaglio di questa regola.",
      "Portate i medicinali nella confezione originale, con la ricetta e in quantità ragionevole. Prima di partire registrate il viaggio su **Dove siamo nel mondo**, il servizio gratuito della Farnesina, e fate un'assicurazione che comprenda il rimpatrio sanitario."
    ) },
    S("Visto per l'India urgente o rifiutato: cosa fare",
      h3("Lo stato è fermo"),
      "Prima controllate il pagamento, poi l'email e la posta indesiderata. Se mancano pochi giorni, scrivete all'assistenza indicata sul portale con il numero della domanda.",
      h3("Avete bisogno del visto con urgenza"),
      "Non c'è una corsia veloce a pagamento sul sito del governo. Se siete già sotto i quattro giorni, la domanda online per quella data non è possibile. Chiedete alla compagnia quanto costa spostare il volo e telefonate all'ambasciata o al consolato solo per una vera emergenza.",
      h3("Il visto è stato rifiutato"),
      "La tassa non torna indietro. Cercate la causa: foto, dati diversi dal passaporto, risposte incomplete, un vecchio problema di soggiorno. Potete inviare una nuova domanda corretta o chiedere un visto ordinario.",
      h3("Il visto scade mentre siete in India"),
      "Non presentatevi in aeroporto sperando che nessuno lo noti. Serve un **Exit Permit** dell'ufficio stranieri, il FRRO. Viaggiare Sicuri avverte che superare la scadenza può portare al blocco della partenza e al divieto di tornare."
    ),
    S("Visto per l'India: 10 errori da evitare",
      ol(
        "Pagare 80 o 100 euro su un sito privato credendolo ufficiale.",
        "Dimenticare il secondo nome scritto sul passaporto.",
        "Confondere la lettera O con il numero 0.",
        "Indicare come arrivo il giorno della partenza, quando il volo atterra dopo mezzanotte.",
        "Usare la foto rettangolare della carta d'identità.",
        "Scegliere «business» per una semplice vacanza.",
        "Prendere 30 giorni di visto per 31 giorni di viaggio.",
        "Chiedere il visto annuale con quattro mesi di anticipo.",
        "Pensare che l'ETA renda inutile la e-Arrival Card.",
        "Partire con un passaporto nuovo e un visto legato a quello vecchio."
      ),
      "Attenzione all'errore numero 4. Molti voli dall'Italia decollano la sera e arrivano a Delhi il mattino seguente: la data giusta è quella dell'**atterraggio**.",
      "Un errore scoperto prima del pagamento si corregge in un minuto. Dopo, spesso bisogna ricominciare e pagare di nuovo."
    ),
    { photo: img("jp/night-arrival-garlands", "Arrivo in India di notte", "Quattro viaggiatori con ghirlande di fiori arancioni in un parcheggio illuminato di notte"), ...S("Fuso orario, cambio euro-rupia e SIM in India",
      "Prima di partire conviene sapere che ore sono in India, quanto vale la rupia e come avere internet all'arrivo.",
      h3("Che ore sono in India?"),
      "L'India è avanti di **4 ore e 30 minuti** quando in Italia c'è l'ora solare e di **3 ore e 30** con l'ora legale. A gennaio, quando a Roma sono le 20:00, a Delhi sono le 00:30 del giorno dopo.",
      h3("Quanto vale un euro in rupie?"),
      "Per i nostri conti usiamo circa **₹100 per 1 euro**. La rupia non si compra comodamente in Italia: cambiate 30–50 euro all'arrivo e il resto in città, oppure prelevate a uno sportello bancario.",
      h3("SIM ed eSIM"),
      "La **eSIM** si compra prima di partire e funziona appena atterrati. Una SIM locale costa poco, ma richiede passaporto, foto e un po' di attesa.",
      "Molti voli arrivano di notte. In quel caso prenotate l'auto prima e tenete libera la mattina dopo. Le ghirlande della foto sono un'accoglienza tradizionale: non fanno parte del servizio normale, ma potete chiederle per una sorpresa."
    ) },
    { photo: img("uae/travellers-group-boat-ride-river-ghats", "In barca sul Gange a Varanasi", "Gruppo numeroso di giovani viaggiatori su una barca davanti ai ghat di Varanasi"), ...S("Cosa vedere in India con il visto di 30 giorni",
      "Con il visto di 30 giorni potete visitare con calma una o più regioni. Ecco quattro itinerari con partenza da Delhi:",
      ol(
        "**2–3 giorni:** Delhi e Taj Mahal. L'andata e ritorno in giornata per Agra in berlina costa ₹6.048, circa 61 €. Il Taj Mahal è chiuso il venerdì.",
        "**5–6 giorni:** il [Triangolo d'Oro](/it-it/triangolo-d-oro-india), con Delhi, Agra e Jaipur.",
        "**10–14 giorni:** il [Rajasthan](/it-it/tour-rajasthan-con-autista), con Jaipur, Pushkar, Jodhpur, Jaisalmer e Udaipur.",
        "**12–15 giorni:** l'[India del Nord](/it-it/tour-india-del-nord) fino a [Varanasi](/it-it/varanasi-cosa-vedere), con l'alba in barca sul Gange."
      ),
      "Per i viaggi di più giorni, la berlina con autista costa ₹11 al chilometro con un minimo di 250 km al giorno, più ₹500 al giorno per l'autista: in pratica da ₹3.250, circa 33 € per l'auto intera. Pedaggi e parcheggi si contano a parte e li scriviamo nel preventivo.",
      "Lasciate un giorno libero prima della scadenza del visto. A gennaio la nebbia ferma treni e voli, e un ritardo sul calendario può diventare un problema alla frontiera. Le tappe, i mesi migliori e i prezzi sono nella guida al [viaggio in India in gruppo o in famiglia](" + HUB + ")."
    ) },
    S("Noleggio auto con autista in India: prezzi 2027",
      "Ottenuto il visto, resta da decidere come muoversi. Il **noleggio di un'auto con autista in India** evita la patente internazionale e la guida a sinistra. Di seguito trovate tutti i veicoli, con il conto già fatto per un soggiorno breve e per uno lungo.",
      fleetTable("it", [3, 12], "Costo dell'auto intera al cambio di ₹99,75 per euro, con 250 km giornalieri e autista. Non comprende pedaggi, parcheggi, tasse statali e GST."),
      "Tre giorni coprono Delhi e il Taj Mahal, dodici un vero itinerario nel nord. Chi viaggia con bambini piccoli di solito preferisce la Ertiga, che ha spazio per il passeggino oltre alle valigie.",
      "Potete bloccare il veicolo anche prima dell'approvazione dell'ETA. Al momento della richiesta ci bastano date, numero di persone e volo di arrivo."
    ),
    S("Documenti per andare in India: lista finale",
      ol(
        "Passaporto nel bagaglio a mano.",
        "ETA stampata, una copia per persona.",
        "Conferma della e-Arrival Card.",
        "Conferma di Air Suvidha.",
        "Biglietto di ritorno.",
        "Indirizzo e telefono del primo hotel.",
        "Polizza di assicurazione con il numero di emergenza.",
        "Copia dei documenti, separata dagli originali.",
        "Contatti dell'**Ambasciata d'Italia a Nuova Delhi**.",
        "Nome, telefono e targa dell'autista."
      ),
      "In India il numero unico per le emergenze è il **112**. Se perdete il passaporto fate denuncia alla polizia e contattate l'ambasciata o il consolato italiano più vicino.",
      "GoIndiaCab è una società di taxi di Delhi: **non rilasciamo visti** e non chiediamo i vostri dati per farlo. Ci occupiamo della strada. Scriveteci su [WhatsApp](" + WA + ") con volo, date e numero di persone e riceverete un preventivo scritto."
    ),
  ],
  faqs: [
    Q("Per andare in India serve il visto?", "Sì. Tutti gli italiani hanno bisogno del visto, anche per un soggiorno breve. Per turismo si può chiedere l'e-Visa online."),
    Q("Quanto costa il visto turistico per l'India?", "Il visto da 30 giorni costa 10 dollari per arrivi da aprile a giugno e 25 dollari da luglio a marzo. Un anno costa 40 dollari, cinque anni 200 dollari, più il 3% di spese bancarie."),
    Q("Quanto costa noleggiare un'auto con autista in India nel 2027?", "La berlina costa 3.250 rupie al giorno, circa 33 euro, e la Innova Crysta 4.500, circa 45 euro. Sono inclusi autista, carburante e 250 km; gli extra stradali no."),
    Q("Qual è il sito ufficiale per il visto indiano?", "È indianvisaonline.gov.in. Gli indirizzi del governo indiano finiscono con .gov.in."),
    Q("Quanto tempo ci vuole per ottenere il visto per l'India?", "Spesso bastano pochi giorni, ma non c'è una garanzia. La domanda va inviata almeno quattro giorni prima dell'arrivo; noi consigliamo tre settimane."),
    Q("Con quanto anticipo si può chiedere l'e-Visa per l'India?", "Il portale accetta domande fino a 120 giorni prima della data di arrivo prevista."),
    Q("Quanto dura il visto turistico per l'India?", "Dipende dalla formula: 30 giorni dal primo arrivo, oppure un anno o cinque anni dal rilascio. Non si può prolungare."),
    Q("Si può fare il visto per l'India in aeroporto?", "No. Gli italiani non possono ottenere il visto all'arrivo e devono avere l'autorizzazione prima dell'imbarco."),
    Q("Quanto deve essere valido il passaporto per l'India?", "Almeno sei mesi dalla data della domanda, con due pagine bianche. Per prudenza calcolate sei mesi dopo il ritorno."),
    Q("Per l'India basta la carta d'identità?", "No. Serve il passaporto, sia per il visto sia per il viaggio."),
    Q("La e-Arrival Card sostituisce il visto?", "No. È una carta di arrivo gratuita, da compilare nelle 72 ore prima dell'arrivo. Il visto resta necessario."),
    Q("I bambini pagano il visto per l'India?", "Sì. Ogni minore ha bisogno di passaporto, domanda e visto propri, con la stessa tassa degli adulti."),
    Q("Serve il visto per uno scalo a Delhi?", "Serve se uscite dall'area internazionale, ritirate i bagagli o rifate il check-in. Per i voli verso il Nepal la Farnesina lo considera necessario."),
    Q("Posso entrare in India dal Nepal con l'e-Visa?", "Viaggiare Sicuri indica che con l'e-Visa si entra solo in aereo, mentre il portale indiano elenca anche alcuni valichi. Chiedete conferma all'ambasciata prima di scegliere la strada."),
    Q("Che differenza c'è tra ETA ed e-Visa?", "L'ETA è l'autorizzazione che arriva per email dopo la domanda di e-Visa. In aeroporto viene trasformata nel timbro sul passaporto."),
    Q("GoIndiaCab può farmi il visto?", "No. Siamo una società di auto con autista a Delhi. Il visto si chiede sul portale del governo indiano; noi organizziamo i trasferimenti e il tour."),
  ],
}
