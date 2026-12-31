import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { HUB, Q, S, WA, img, type ItPage } from "./shared"

const VISTO = "/it-it/visto-india"
const GRUPPO = "/it-it/viaggi-di-gruppo-india"

// Fares: 250 km per day at the approved rate per km plus ₹500 driver allowance per day, 1 € = ₹99.75.
// Jaipur tickets: rates from 1 Jan 2026 as reported by local press. Keywords: Google Keyword Planner, Italy, December 2026.
export const rajasthan: ItPage = {
  slug: "tour-rajasthan-con-autista",
  navTitle: "Tour Rajasthan con autista",
  navNote: "Itinerari di 7, 10 e 15 giorni, prezzi dell'auto e cosa vedere città per città",
  metaTitle: "Tour Rajasthan 2027 in taxi con autista: rotta e prezzi",
  metaDescription: "Tour Rajasthan 2027 in taxi da Delhi: itinerari di 7, 10 e 15 giorni tra Jaipur, Jodhpur, Udaipur e Jaisalmer, elenco veicoli e prezzi da 33 € al giorno.",
  h1: "Tour Rajasthan",
  h1Tagline: "Taxi e autista personale",
  h1Stacked: true,
  primaryKeyword: "tour rajasthan con autista",
  ctaHeading: "Chiedete il prezzo del vostro tour del Rajasthan",
  intro: "Un **tour del Rajasthan con autista** parte da Delhi e collega **Jaipur, Pushkar, Jodhpur, Udaipur e Jaisalmer** con un'auto privata. La berlina costa circa **33 € al giorno per tutta l'auto**, con 250 km e autista compresi. Servono dieci giorni per le città principali e quindici se volete arrivare fino al deserto del Thar.",
  quick: {
    q: "Quanto costa un tour del Rajasthan con autista?",
    a: "Per **10 giorni** la berlina costa **₹32.500, circa 326 €**, e la Innova Crysta **₹45.000, circa 451 €**. Per **15 giorni** si spendono 489 € o 677 €. Il prezzo vale per l'intero veicolo e comprende 250 km al giorno, carburante e indennità dell'autista. Pedaggi, parcheggi, tasse degli Stati e GST si aggiungono nel preventivo.",
  },
  hero: img("uae/travellers-amber-fort-maota-lake-jaipur", "Il Forte Amber a Jaipur, in Rajasthan", "Due viaggiatrici sorridenti davanti al lago Maota e al Forte Amber a Jaipur"),
  sections: [
    S("Rajasthan, India: dove si trova e mappa del tour",
      "Il **Rajasthan** si trova nel nord-ovest dell'India, tra [Delhi](/it-it/delhi-cosa-vedere) e il confine con il Pakistan. È lo Stato più esteso del Paese, poco più grande dell'Italia. Questo spiega perché le distanze contano più dei chilometri scritti sulla **mappa**.",
      table(
        ["Tratta", "Distanza", "Tempo in auto"],
        [
          ["Delhi – Jaipur", "280 km", "5–6 ore"],
          ["Jaipur – Pushkar", "145 km", "3 ore"],
          ["Pushkar – Jodhpur", "190 km", "4 ore"],
          ["Jodhpur – Jaisalmer", "285 km", "5–6 ore"],
          ["Jodhpur – Udaipur, via Ranakpur", "250 km", "6 ore"],
          ["Udaipur – Jaipur", "395 km", "7 ore"],
          ["Jaipur – Agra", "240 km", "5–6 ore"],
        ],
        "Valori indicativi con brevi soste. Il traffico in uscita da Delhi può aggiungere un'ora."
      ),
      "Per leggere la mappa immaginate un anello. A est ci sono Jaipur e Pushkar, al centro Jodhpur, a sud Udaipur e a ovest Jaisalmer. Un buon itinerario segue il cerchio senza tornare sulla stessa strada."
    ),
    S("Tour Rajasthan: prezzi 2027 per 7, 10 e 15 giorni",
      fleetTable("it", [7, 10, 15], "Prezzo per veicolo: 250 km al giorno più ₹500 al giorno per l'autista. Cambio usato: 1 € = ₹99,75."),
      "In due, con la berlina, un **tour di 10 giorni** costa quindi circa 163 € a testa per tutti gli spostamenti. In quattro, con la Innova Crysta, la quota scende a 113 €.",
      "Nel prezzo non trovate hotel, pasti, biglietti, pedaggi, parcheggi, tassa d'ingresso in Rajasthan e GST. Chiedete che ogni voce compaia nel preventivo. Quando un'offerta è molto più bassa delle altre, di solito il chilometraggio incluso è insufficiente.",
      "I chilometri si contano sul totale. L'anello di 15 giorni misura circa 2.200 km tra una città e l'altra, contro i 3.750 compresi: resta molto margine per deviazioni e giri urbani."
    ),
    S("Tour Rajasthan 10 giorni: itinerario da Delhi",
      table(
        ["Giorno", "Tappa", "Strada"],
        [
          ["1", "Arrivo a Delhi e riposo", "In città"],
          ["2", "Delhi – Jaipur", "280 km, 5–6 ore"],
          ["3", "Jaipur: Forte Amber, City Palace, Hawa Mahal", "In città"],
          ["4", "Jaipur – Pushkar, tramonto sul lago", "145 km, 3 ore"],
          ["5", "Pushkar – Jodhpur", "190 km, 4 ore"],
          ["6", "Jodhpur: Mehrangarh e quartieri blu", "In città"],
          ["7", "Jodhpur – Ranakpur – Udaipur", "250 km, 6 ore"],
          ["8", "Udaipur: City Palace e lago Pichola", "In città"],
          ["9", "Udaipur – Jaipur", "395 km, 7 ore"],
          ["10", "Jaipur – Delhi e volo notturno", "280 km, 5–6 ore"],
        ],
        "Totale su strada: circa 1.540 km, sotto i 2.500 km inclusi in dieci giorni."
      ),
      "Questo **itinerario del Rajasthan in 10 giorni** tocca quattro città molto diverse e concede due notti a Jodhpur e due a Udaipur. L'unica giornata pesante è la nona.",
      "Volete evitarla? Prendete un **volo Udaipur–Delhi** al mattino e usate il decimo giorno per il Taj Mahal con un'altra auto. In questo caso il rientro a vuoto del veicolo compare nel preventivo. Confrontate il costo totale, non solo quello del biglietto aereo."
    ),
    S("Tour Rajasthan 15 giorni con Jaisalmer e Agra",
      table(
        ["Giorno", "Tappa", "Strada"],
        [
          ["1", "Delhi", "In città"],
          ["2", "Delhi – Mandawa", "240 km, 6 ore"],
          ["3", "Mandawa – Bikaner", "190 km, 4 ore"],
          ["4", "Bikaner – Jaisalmer", "330 km, 6 ore"],
          ["5", "Jaisalmer: forte, haveli e dune", "In zona"],
          ["6", "Jaisalmer – Jodhpur", "285 km, 5–6 ore"],
          ["7", "Jodhpur", "In città"],
          ["8", "Ranakpur e arrivo a Udaipur", "250 km, 6 ore"],
          ["9–10", "Udaipur", "In città"],
          ["11", "Udaipur – Pushkar", "280 km, 5–6 ore"],
          ["12", "Pushkar – Jaipur", "145 km, 3 ore"],
          ["13", "Jaipur", "In città"],
          ["14", "Jaipur – Fatehpur Sikri – Agra", "240 km, 5–6 ore"],
          ["15", "Taj Mahal all'alba e rientro a Delhi", "230 km, 4 ore"],
        ],
        "Se il giorno 15 è un venerdì spostate la partenza: il Taj Mahal è chiuso."
      ),
      "Il **tour del Rajasthan di 15 giorni** è il più completo. Comincia dalle case dipinte di Mandawa, attraversa il deserto e rientra passando da Agra. Prenotate un volo per l'Italia nella tarda serata del quindicesimo giorno, oppure dormite un'ultima notte vicino all'aeroporto.",
      "Le tappe 2, 4 e 8 sono le più lunghe. Partite intorno alle otto, così arrivate con la luce e potete fare due passi prima di cena."
    ),
    S("Tour Rajasthan 7 giorni: Jaipur, Pushkar e Jodhpur",
      "In **7 giorni** conviene scegliere una sola parte del Rajasthan. La combinazione più equilibrata unisce la città rosa, il lago sacro e la città blu:",
      ol(
        "**Giorno 1:** arrivo a Delhi e notte vicino all'aeroporto.",
        "**Giorno 2:** strada per Jaipur e passeggiata serale nei bazar.",
        "**Giorno 3:** Forte Amber al mattino, City Palace nel pomeriggio.",
        "**Giorno 4:** trasferimento a Pushkar.",
        "**Giorno 5:** Jodhpur, con cena su una terrazza.",
        "**Giorno 6:** Mehrangarh, mercato della Torre dell'Orologio e volo serale per Delhi.",
        "**Giorno 7:** rientro in Italia."
      ),
      "Udaipur e Jaisalmer restano fuori, ed è una scelta giusta. Aggiungerle significherebbe passare quasi tutte le giornate in auto.",
      "Se è il vostro primo viaggio in India e volete soprattutto vedere il Taj Mahal, guardate anche il [Triangolo d'Oro in 5 giorni](/it-it/triangolo-d-oro-india): Delhi, Agra e Jaipur in un percorso più breve."
    ),
    S("Cosa vedere in Rajasthan: città e luoghi principali",
      table(
        ["Luogo", "Famoso per", "Notti consigliate"],
        [
          ["Jaipur", "Città rosa, Forte Amber, Palazzo dei Venti", "2"],
          ["Jodhpur", "Città blu e fortezza Mehrangarh", "2"],
          ["Udaipur", "Laghi, palazzi e tramonti", "2–3"],
          ["Jaisalmer", "Città dorata e deserto del Thar", "2"],
          ["Pushkar", "Lago sacro e fiera dei cammelli", "1"],
          ["Bikaner", "Forte Junagarh e Tempio dei Topi", "1"],
          ["Mandawa", "Haveli dipinte dello Shekhawati", "1"],
          ["Ranthambore", "Safari alla ricerca della tigre", "2"],
        ]
      ),
      "Se vi chiedete **cosa vedere in Rajasthan** la prima volta, partite da Jaipur, Jodhpur e Udaipur. Aggiungete Jaisalmer solo con almeno dodici giorni, Ranthambore se amate la natura e Mandawa se vi piacciono arte e fotografia.",
      "Le città sembrano simili sulle guide, perché tutte hanno un forte e un palazzo. Dal vivo cambiano colore, ritmo e perfino cucina. Il segreto è alternare: un giorno di monumenti, un mattino di mercato, un pomeriggio senza programma."
    ),
    { photo: img("uae/couple-peacock-gate-city-palace-jaipur", "La Porta dei Pavoni al City Palace di Jaipur", "Coppia di viaggiatori davanti alla Porta dei Pavoni decorata nel City Palace di Jaipur"), ...S("Jaipur: cosa vedere nella città rosa dell'India",
      "**Jaipur** è la capitale del Rajasthan e fu fondata nel 1727 con strade larghe e ad angolo retto. Il soprannome di **città rosa** viene dal colore dato agli edifici del centro nell'Ottocento.",
      ol(
        "**City Palace:** cortili, abiti dei maharaja e la Porta dei Pavoni della foto.",
        "**Jantar Mantar:** un osservatorio astronomico con strumenti di pietra grandi come case.",
        "**Johari Bazar:** gioielli, tessuti e dolci, meglio dopo le cinque del pomeriggio.",
        "**Albert Hall:** il museo, bello anche illuminato di sera.",
        "**Nahargarh:** il forte sulla collina, per guardare la città al tramonto."
      ),
      "Due notti bastano per una visita tranquilla. L'auto è comoda per i forti fuori città, mentre nel centro si va a piedi o in tuk-tuk. Concordate con l'autista un punto facile da ritrovare, come una delle grandi porte.",
      "Volete soltanto il trasferimento? I dettagli sono nella pagina [Delhi–Jaipur](/delhi-to-jaipur-cab)."
    ) },
    { photo: img("uae/tour-group-hawa-mahal-jaipur", "Davanti all'Hawa Mahal, il Palazzo dei Venti", "Gruppo di viaggiatrici e viaggiatori davanti alla facciata rosa dell'Hawa Mahal a Jaipur"), ...S("Forte Amber e Hawa Mahal: visita a Jaipur",
      "Il **Forte Amber** è la visita più importante di Jaipur. Si trova a circa undici chilometri dal centro e apre al mattino presto. Nella prima ora trovate meno pullman e una luce morbida sulle mura.",
      "Per salire potete camminare una ventina di minuti o prendere una jeep. Sconsigliamo gli **elefanti**: la salita con i turisti è faticosa per gli animali e le associazioni che li difendono la criticano da anni.",
      "L'**Hawa Mahal**, il **Palazzo dei Venti**, ha 953 piccole finestre da cui le donne di corte guardavano la strada senza essere viste. La facciata è rivolta a est, quindi si fotografa bene al mattino. Dall'interno si capisce il trucco: dietro cinque piani di decorazioni c'è pochissimo spazio.",
      "Secondo la stampa locale, dal 1° gennaio 2026 gli stranieri pagano **₹1.000 per Amber**, circa 10 €, e **₹600 per l'Hawa Mahal**, circa 6 €. Controllate il prezzo alla biglietteria, perché può essere aggiornato."
    ) },
    { photo: img("uae/couple-blue-painted-house-rajasthan", "Una casa dipinta di blu in Rajasthan", "Un ragazzo e una ragazza sui gradini di una casa dipinta di blu in Rajasthan"), ...S("Jodhpur: cosa vedere nella città blu dell'India",
      "**Jodhpur** è la **città blu dell'India**. Il colore si concentra nella parte vecchia, sotto la fortezza, soprattutto nel quartiere di Brahmpuri e verso Navchokiya. Le case moderne attorno, invece, sono di ogni tinta.",
      "Il **forte Mehrangarh** domina tutto da una roccia alta più di cento metri. All'interno ci sono sale con specchi, culle, palanchini e una delle raccolte meglio presentate del Rajasthan. Calcolate tre ore. Chi ha difficoltà con la salita può chiedere dell'ascensore alla biglietteria.",
      ol(
        "Entrate nel forte all'apertura.",
        "Scendete a piedi verso il quartiere blu, con scarpe comode.",
        "Fermatevi al **Toorji ka Jhalra**, un pozzo a gradini restaurato.",
        "Provate un lassi allo zafferano vicino alla Torre dell'Orologio.",
        "Guardate il forte illuminato da una terrazza, dopo cena."
      ),
      "Le case blu sono abitate. Prima di fotografare una porta aperta, salutate e chiedete. Per la strada da Delhi vedete la pagina [Delhi–Jodhpur](/delhi-to-jodhpur-cab-service)."
    ) },
    { photo: img("uae/visitor-palace-courtyard-rajasthan", "Nel cortile di un palazzo del Rajasthan", "Viaggiatrice con turbante colorato nel cortile di un palazzo giallo con archi e balconi"), ...S("Udaipur: cosa vedere tra laghi e palazzi",
      "**Udaipur** è la città dei laghi e la tappa più rilassante del tour. Tutto ruota attorno al **lago Pichola**, con il City Palace su una riva e le case bianche sull'altra.",
      "Visitate il **City Palace** al mattino e tenete la barca per la fine del pomeriggio. L'ultima partenza prima del tramonto è la più bella e anche la più richiesta: chiedete l'orario alla biglietteria appena arrivate.",
      "Per una vista ampia salite al **Monsoon Palace**, su una collina a ovest. Nel centro cercate il tempio Jagdish, le botteghe di miniature e il ghat Gangaur, dove la sera si suona spesso musica tradizionale.",
      "Le strade vicino al lago sono strette. Se il vostro hotel si trova lì, l'autista vi lascia nel punto più vicino e l'ultimo pezzo si fa in tuk-tuk. Scrivetelo alla struttura il giorno prima, così qualcuno vi aiuta con le valigie. Distanze e soste sono nella pagina [Delhi–Udaipur](/delhi-to-udaipur-cab-service)."
    ) },
    { photo: img("uae/friends-rooftop-cafe-old-city-rajasthan", "Una terrazza tra case di arenaria dorata", "Un uomo e una donna su una terrazza con cuscini gialli tra case di arenaria dorata in Rajasthan"), ...S("Jaisalmer: cosa vedere nella città dorata",
      "**Jaisalmer** è chiamata città dorata per la pietra gialla con cui è costruita. Il suo forte ha una caratteristica rara: dentro le mura vivono ancora migliaia di persone, con scuole, botteghe e templi.",
      "Da non perdere sono i **templi giainisti** del forte, scolpiti con grande finezza, e le **haveli** dei mercanti. La più famosa è Patwon ki Haveli, un gruppo di cinque case con balconi che sembrano ricamati. Al mattino presto il lago Gadisar è silenzioso e pieno di uccelli.",
      "Dove dormire? È meglio scegliere un hotel **sotto le mura**. L'acqua usata dagli alberghi interni ha indebolito le fondamenta, e dal basso il forte illuminato si vede tutto.",
      "Una sola notte non basta. Arrivate dopo sei ore di strada, e il giorno seguente ne avrete altrettante. Con due notti riuscite a visitare la città e a vedere il deserto con calma. Per il collegamento diretto c'è la pagina [Delhi–Jaisalmer](/delhi-to-jaisalmer-cab-service)."
    ) },
    S("Deserto del Thar: dune, campi tendati e cammelli",
      "Il **deserto del Thar** comincia alle porte di Jaisalmer. Non aspettatevi solo sabbia: gran parte del paesaggio è fatta di arbusti, piccoli villaggi e pale eoliche. Le dune più note, quelle di **Sam**, sono a circa 40 km dalla città.",
      ol(
        "**Sam:** dune alte, molti campi tendati, musica e gente fino a tardi.",
        "**Khuri:** più lontana dai grandi gruppi, con un'atmosfera più semplice.",
        "**Solo tramonto:** andata e ritorno in serata, dormendo in città."
      ),
      "Prima di prenotare un campo chiedete quattro cose: bagno privato, riscaldamento o coperte, orario della musica e distanza reale dalle dune. Le foto pubblicitarie spesso mostrano la sabbia, ma non le trenta tende accanto.",
      "Il **giro in cammello** dura di solito meno di un'ora. Guardate se gli animali sono in buone condizioni e rinunciate se vedete ferite o carichi eccessivi. In alternativa si può camminare.",
      "Il confine con il Pakistan non è lontano. Restate nelle aree turistiche e consultate la [scheda di Viaggiare Sicuri](https://www.viaggiaresicuri.it/find-country/country/IND) prima di partire. Per alcune zone a ovest di Jaisalmer serve un permesso."
    ),
    { photo: img("uae/visitor-with-decorated-camel-rajasthan", "Un cammello decorato in Rajasthan", "Viaggiatore sorridente accanto a un cammello con decorazioni colorate e un carro blu in Rajasthan"), ...S("Pushkar, India: lago sacro e fiera dei cammelli",
      "**Pushkar** è una piccola città attorno a un lago sacro agli indù. Ospita uno dei pochi templi dedicati a Brahma e ha 52 ghat, cioè scalinate che scendono fino all'acqua. Vicino al lago si cammina scalzi e non si fotografano i pellegrini durante il bagno.",
      "È una città **vegetariana e senza alcolici**. Dopo i clacson di Jaipur, molti viaggiatori la trovano riposante. All'alba o al tramonto salite al tempio di Savitri, a piedi o in funivia.",
      "La **fiera dei cammelli** si tiene in autunno e termina con la luna piena del mese di Kartik. Nel 2027 cade intorno alla metà di novembre: verificate le date ufficiali prima di comprare i voli. Per vedere gli animali arrivate nei primi giorni; negli ultimi prevale il pellegrinaggio.",
      "Durante la fiera gli hotel costano molto di più. Una soluzione pratica è dormire ad **Ajmer**, a circa 15 km. Se qualcuno sul lago vi offre un fiore per una preghiera, potete dire no con gentilezza: spesso dopo arriva la richiesta di una donazione elevata."
    ) },
    S("Bikaner e il Tempio dei Topi in India",
      "Il **Tempio dei Topi** si trova a Deshnok, circa 30 km a sud di **Bikaner**. Si chiama Karni Mata ed è dedicato a una donna venerata come santa. Migliaia di ratti vivono liberi nel tempio, perché i fedeli li considerano parte della sua famiglia.",
      "Si entra senza scarpe, quindi portate un paio di calzini da buttare. Gli animali sono abituati alle persone e di solito le ignorano. Vedere un ratto bianco, dicono i fedeli, porta fortuna. Chi ha una vera fobia può aspettare in auto senza alcun imbarazzo.",
      "A Bikaner visitate il **forte Junagarh**. A differenza degli altri è costruito in pianura, e le sue sale dipinte d'oro sono tra le più ricche del Rajasthan. In città assaggiate il bhujia, uno snack croccante e speziato venduto in tutta l'India.",
      "Bikaner si inserisce bene tra Mandawa e Jaisalmer. Una notte è sufficiente."
    ),
    { photo: img("uae/family-with-doormen-heritage-gate-rajasthan", "All'ingresso di un hotel storico", "Tre viaggiatori tra due portieri in abito bianco e turbante rosso davanti a un grande portone in legno"), ...S("Mandawa e le haveli dipinte dello Shekhawati",
      "**Mandawa** è la base più comoda per scoprire lo **Shekhawati**, una regione di piccole città tra Delhi e Bikaner. Tra Settecento e Novecento i mercanti locali fecero decorare le loro **haveli**, le grandi case di famiglia, con affreschi su ogni parete.",
      "Accanto alle divinità compaiono treni, automobili, biciclette e signore europee con l'ombrellino. Spesso i pittori non avevano mai visto questi oggetti e li disegnavano ascoltando i racconti di altri.",
      "Alcune haveli sono state restaurate, altre cadono a pezzi. Una guida del posto conosce i custodi e sa quali porte si aprono. Bastano due ore a piedi nel tardo pomeriggio.",
      "Diversi edifici storici del Rajasthan sono diventati **hotel**. Le camere non sono mai uguali: guardate le foto della stanza precisa, chiedete dell'acqua calda in inverno e, se avete il sonno leggero, evitate quelle sul cortile dove si cena."
    ) },
    S("Ranakpur, Chittorgarh e Bundi: le tappe a sud",
      h3("Ranakpur"),
      "Il tempio giainista di **Ranakpur** è la sosta più bella tra Jodhpur e Udaipur. Ha più di mille colonne di marmo, tutte scolpite in modo diverso. I turisti entrano in genere da mezzogiorno. Coprite spalle e gambe e lasciate in auto cinture e borse di pelle.",
      h3("Kumbhalgarh"),
      "La fortezza ha una cinta di mura lunga circa 36 km. Dalla strada di Ranakpur serve una deviazione, da programmare prima di partire: aggiunge almeno tre ore alla giornata.",
      h3("Chittorgarh"),
      "**Chittorgarh** è uno dei forti più grandi dell'India, a circa 115 km da Udaipur. È legato a storie di assedi e di regine. L'interno è vasto e si visita in auto, scendendo ai monumenti principali.",
      h3("Bundi"),
      "**Bundi** è ideale per chi cerca un Rajasthan meno turistico: un palazzo con pitture verdi e azzurre, pozzi a gradini e un centro raccolto. Una notte qui divide in due la lunga strada da Udaipur a Jaipur."
    ),
    S("Ranthambore: safari e tigri durante il tour",
      "Il **parco di Ranthambore** è il luogo del Rajasthan in cui avete più possibilità di vedere una tigre. Nessuno può garantirla. Vedrete quasi certamente cervi, coccodrilli, scimmie e molti uccelli, con le rovine di un forte sullo sfondo.",
      ol(
        "Prevedete due notti e almeno due uscite, mattina e pomeriggio.",
        "Prenotate i permessi con largo anticipo e portate lo stesso passaporto indicato nella domanda.",
        "Scegliete una jeep da sei posti se volete più tranquillità rispetto al camion scoperto.",
        "D'inverno vestitevi a strati: all'alba, in jeep, fa molto freddo.",
        "Evitate profumi e colori accesi, e parlate a bassa voce."
      ),
      "Le zone principali chiudono di norma da luglio a settembre. Ranthambore si trova tra Jaipur e Agra, a tre o quattro ore dalla prima. Si aggiunge quindi facilmente alla fine del tour, prima del Taj Mahal.",
      "La vostra auto resta all'hotel durante il safari: nel parco entrano soltanto i mezzi autorizzati."
    ),
    S("Quando andare in Rajasthan: clima mese per mese",
      table(
        ["Periodo", "Clima in Rajasthan", "Consiglio"],
        [
          ["Ottobre", "Caldo di giorno, sere piacevoli", "Buono, con meno folla all'inizio del mese"],
          ["Novembre", "Asciutto e mite", "Il mese migliore; fiera di Pushkar"],
          ["Dicembre e gennaio", "Sole di giorno, freddo la notte", "Portate una giacca vera"],
          ["Febbraio", "Temperature equilibrate", "Ottimo per camminare"],
          ["Marzo", "Caldo in aumento", "Bello fino a metà mese; Holi il 22 marzo 2027"],
          ["Aprile, maggio e giugno", "Spesso oltre 40 gradi", "Da evitare, se possibile"],
          ["Luglio, agosto e settembre", "Umido, con piogge irregolari", "Possibile, con giornate brevi"],
        ],
        "Indicazioni generali. Controllate le previsioni nella settimana della partenza."
      ),
      "**Quando andare in Rajasthan**, dunque? Da ottobre a marzo, con novembre e febbraio in testa. Sono i mesi in cui si visitano i forti anche nel primo pomeriggio.",
      "Per le altre regioni consultate [quando andare in India](/it-it/quando-andare-in-india). Diwali cade il 29 ottobre 2027. Le città sono illuminate e l'atmosfera è speciale, ma negozi e uffici possono chiudere e gli hotel si riempiono. Prenotate con tre o quattro mesi di anticipo."
    ),
    S("Rajasthan ad agosto e a dicembre: cosa cambia",
      h3("Rajasthan ad agosto"),
      "Il **Rajasthan ad agosto** riceve meno pioggia di molte altre regioni indiane, soprattutto a ovest. Udaipur ha i laghi pieni e colline verdi. Il lato difficile è l'umidità, che rende faticose le ore centrali.",
      "Visitate dalle sette alle undici, riposate in un hotel con piscina e uscite di nuovo dopo le cinque. Lasciate un giorno libero, perché un temporale può allagare una strada. Molti campi nel deserto sono chiusi: verificate prima.",
      h3("Rajasthan a dicembre"),
      "Il **Rajasthan a dicembre** offre cielo limpido e giornate intorno ai venti gradi, ma di notte la temperatura scende parecchio, specialmente nel deserto. Molte camere storiche non hanno riscaldamento.",
      "Tra Natale e Capodanno alcuni hotel impongono una cena di gala a pagamento. Chiedete se è obbligatoria prima di confermare. La nebbia, più comune a Delhi e Agra, può rallentare il primo e l'ultimo giorno."
    ),
    { photo: img("de/rajasthan-rundreise-innova-crysta-fahrer-gaeste", "Due viaggiatori con il loro autista", "Una donna, un autista in divisa bianca e un uomo davanti a una Innova Crysta bianca"), ...S("Autista privato in India: cosa fa durante il tour",
      "Un **autista privato in India** guida, fa rifornimento, paga pedaggi e parcheggi secondo gli accordi e conosce le strade. Resta con voi per tutto il tour, quindi dopo due giorni sa già a che ora amate partire.",
      "Ci sono però compiti che non gli spettano:",
      ol(
        "Non accompagna le visite dentro forti e palazzi.",
        "Non prenota hotel, ristoranti o safari al posto vostro.",
        "Non guida tutta la notte per recuperare un ritardo.",
        "Non parla italiano: usa hindi e un inglese semplice."
      ),
      "Per spiegazioni storiche prendete una **guida locale** a Jaipur, Jodhpur e Udaipur. Quelle che parlano italiano vanno cercate in anticipo e pagate a parte.",
      "Vitto e alloggio dell'autista rientrano nell'indennità di ₹500 al giorno. La mancia non è obbligatoria: chi è soddisfatto la consegna di persona l'ultimo giorno. Se una velocità vi mette a disagio, basta dire **«slowly, please»**."
    ) },
    S("Quale auto scegliere per un tour del Rajasthan",
      table(
        ["Viaggiatori", "Auto", "Bagagli"],
        [
          ["2", "Berlina", "Due valigie grandi e zaini"],
          ["3", "Ertiga", "Tre valigie medie"],
          ["4", "Innova Crysta", "Quattro valigie medie"],
          ["5", "Innova Crysta", "Solo con borse morbide"],
          ["6–10", "Tempo Traveller 9 o 12 posti", "Una valigia a testa"],
          ["Più di 10", "Tempo Traveller 16–26 posti", "Da valutare insieme"],
        ],
        "Indicazione prudente: misurate le valigie prima di scegliere."
      ),
      "Per le lunghe tappe del Rajasthan la **Innova Crysta** è la più comoda, grazie ai sedili ampi e alle sospensioni. In coppia la berlina va benissimo e costa meno.",
      "Siete in tanti? La nostra guida ai [viaggi di gruppo in India](" + GRUPPO + ") confronta i costi a persona da 4 a 24 partecipanti. Misure e interni dei minibus sono nella pagina sul [Tempo Traveller a Delhi](/tempo-traveller-on-rent-in-delhi), in inglese."
    ),
    S("Strade e sicurezza durante un tour del Rajasthan",
      "Le strade principali del Rajasthan sono in gran parte buone, ma non hanno il ritmo di un'autostrada italiana. Mucche, dossi, trattori e sorpassi inattesi abbassano la media a **50–60 km all'ora**.",
      ol(
        "Viaggiate di giorno e arrivate prima del buio.",
        "Allacciate la cintura anche sul sedile posteriore.",
        "Fermatevi ogni due ore circa.",
        "Tenete acqua, un maglione e fazzoletti a portata di mano.",
        "Salvate il **112**, il numero indiano per le emergenze."
      ),
      "La Farnesina consiglia di evitare i viaggi notturni in auto fuori città. Siamo d'accordo: un'ora guadagnata non vale il rischio.",
      "**Una donna che viaggia sola** trova nell'autista fisso un vantaggio concreto, perché non deve cercare un mezzo ogni sera. Condividete comunque la posizione con una persona di fiducia e scegliete hotel con recensioni recenti. Qualunque sia il gruppo, verificate targa e nome dell'autista prima di salire il primo giorno."
    ),
    S("Tour Rajasthan e Taj Mahal: come aggiungere Agra",
      "Aggiungere **Agra e il Taj Mahal** a un tour del Rajasthan richiede una notte in più. La posizione migliore è tra Jaipur e Delhi, all'inizio o alla fine del viaggio.",
      "Lungo la strada da Jaipur ci sono due soste interessanti: il pozzo a gradini di **Chand Baori**, ad Abhaneri, e **Fatehpur Sikri**, la capitale abbandonata dei Moghul. Vederle tutte e due è possibile solo partendo presto.",
      "Il biglietto del Taj Mahal per gli stranieri costa ₹1.100, circa 11 €, più ₹200 per entrare nel mausoleo. Ricordate la chiusura del **venerdì**. Chi arriva di giovedì pomeriggio dovrebbe visitarlo subito, non il giorno dopo.",
      "Consiglio di ritmo: se potete, tenete Agra per ultima. Dopo due settimane di forti in pietra gialla e rossa, il marmo bianco fa ancora più effetto."
    ),
    S("Cosa mangiare in Rajasthan",
      "La cucina del Rajasthan nasce in una terra con poca acqua: molti legumi, farina, latte e spezie. I piatti da provare sono:",
      ol(
        "**Dal baati churma:** lenticchie, palline di pane cotte alla brace e un dolce di grano sbriciolato.",
        "**Gatte ki sabzi:** gnocchi di farina di ceci in salsa di yogurt.",
        "**Ker sangri:** bacche e baccelli del deserto, dal gusto deciso.",
        "**Laal maas:** carne in salsa di peperoncino rosso, davvero piccante.",
        "**Ghevar:** un dolce a nido d'ape, tipico delle feste."
      ),
      "Chiedete «less spicy» quando ordinate. Nei primi giorni preferite cibi caldi e cotti al momento, acqua sigillata e niente ghiaccio lungo la strada.",
      "L'autista conosce i ristoranti con bagni decenti, ma la scelta è vostra. Se un posto non vi convince, chiedete di proseguire: ce n'è quasi sempre un altro poco più avanti."
    ),
    { photo: img("uae/visitor-with-local-women-colourful-scarves", "Un incontro tra tessuti colorati", "Viaggiatrice con uno scialle bordeaux tra due donne indiane con veli giallo e rosa"), ...S("Shopping in Rajasthan: tessuti, gioielli e artigianato",
      "In Rajasthan ogni città ha una specialità, e comprare nel posto giusto conviene:",
      ol(
        "**Jaipur:** stoffe stampate a mano, pietre e ceramica blu.",
        "**Jodhpur:** spezie, tessuti e mobili antichi o presunti tali.",
        "**Udaipur:** miniature e quaderni in carta artigianale.",
        "**Jaisalmer:** coperte ricamate e oggetti in pelle.",
        "**Pushkar:** argento semplice e abiti leggeri."
      ),
      "Nei bazar si tratta, con il sorriso. Confrontate tre negozi prima di comprare e diffidate di chi vi propone pietre «da rivendere in Italia» con grande guadagno: è una truffa conosciuta.",
      "Se non volete soste nei negozi, ditelo all'autista la prima mattina. Se invece cercate un laboratorio preciso, mandateci il nome e lo inseriamo nella tappa.",
      "Prima di fotografare una persona chiedete sempre il permesso. Un gesto e un sorriso sono sufficienti, e spesso la foto diventa una conversazione."
    ) },
    S("Tour Rajasthan fai da te, con agenzia o con autista?",
      table(
        ["Formula", "Punti a favore", "Da sapere"],
        [
          ["Fai da te in treno e bus", "Spesa minima", "Orari, bagagli e biglietti da gestire"],
          ["Auto con autista e hotel scelti da voi", "Libertà e costo trasparente", "Qualche sera di preparazione"],
          ["Tour operator italiano", "Tutto organizzato, assistenza in italiano", "Prezzo più alto e programma meno flessibile"],
          ["Auto a noleggio senza autista", "Nessuno", "Traffico difficile: sconsigliata"],
        ]
      ),
      "Go India Cab copre la seconda riga. Siamo una **società di taxi di Delhi**: mettiamo auto, autista e preventivo scritto. Non vendiamo pacchetti con hotel e voli.",
      "Se desiderate un accompagnatore italiano dal primo all'ultimo giorno, un tour operator è più adatto. Se invece vi piace scegliere le camere e decidere quando fermarvi, l'auto con autista costa meno e lascia più spazio.",
      "Le due formule si possono unire. Per esempio, treno fino a Jaipur e auto per il resto del percorso: indicateci da dove comincia la strada."
    ),
    S("Rajasthan con bambini, in coppia o con genitori anziani",
      h3("Con i bambini"),
      "Tappe di quattro ore al massimo, piscina ogni due giorni e un solo forte al giorno. I seggiolini non sono comuni in India: portate un rialzo da casa e avvisateci.",
      h3("In coppia"),
      "Per un viaggio di nozze funzionano bene Jaipur, Udaipur e una notte nel deserto. Comunicate all'hotel l'occasione: a volte preparano una piccola sorpresa.",
      h3("Con genitori anziani"),
      "Chiedete camere al piano terra. I palazzi antichi hanno scale ripide e raramente un ascensore. Mettete una giornata leggera dopo ogni lungo trasferimento.",
      "In tutti e tre i casi vale la stessa regola: meno città e più notti. Nessuno torna in Italia rimpiangendo di avere corso poco."
    ),
    S("Viaggio in Rajasthan: visto, salute e valigia",
      ol(
        "**Visto:** è obbligatorio. L'e-Visa da 30 giorni basta per tutti gli itinerari di questa pagina; la domanda è spiegata nella guida al [visto per l'India](" + VISTO + ").",
        "**Salute:** parlate con la ASL sei o otto settimane prima.",
        "**Assicurazione:** controllate spese mediche e rimpatrio.",
        "**Vestiti:** cotone, maniche lunghe, un foulard e una giacca calda da novembre a febbraio.",
        "**Scarpe:** facili da togliere, perché nei templi si entra scalzi.",
        "**Contanti:** banconote piccole per ingressi, mance e tuk-tuk.",
        "**Da lasciare a casa:** sigarette elettroniche, droni e telefoni satellitari."
      ),
      "Vicino a Jaisalmer la rete può essere debole. Scaricate le mappe e salvate gli indirizzi degli hotel prima di partire da Bikaner o Jodhpur."
    ),
    S("Come prenotare un tour del Rajasthan con autista",
      ol(
        "Mandate un messaggio su [WhatsApp](" + WA + ") con date, persone, valigie e città.",
        "Se avete già gli hotel, aggiungete l'elenco: controlliamo che l'ordine delle tappe abbia senso.",
        "Ricevete il preventivo in rupie con chilometri, autista, pedaggi e tasse separati.",
        "Confermate con il **15% di acconto**.",
        "Prima dell'arrivo vi comunichiamo autista, telefono e targa."
      ),
      "Esempio: «Siamo in 4, dal 5 al 19 novembre, Delhi, Mandawa, Jaisalmer, Jodhpur, Udaipur, Jaipur e Agra, quattro valigie medie». Bastano queste righe per ricevere un prezzo.",
      "Tutte le tariffe al chilometro e l'accoglienza in aeroporto sono nella pagina principale: [viaggio in India con autista](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Quanti giorni servono per un tour del Rajasthan?", "Dieci giorni per Jaipur, Pushkar, Jodhpur e Udaipur. Quindici se volete aggiungere Mandawa, Bikaner, Jaisalmer e Agra."),
    Q("Quanto costa un autista privato in Rajasthan?", "Con la berlina circa 3.250 rupie al giorno, 33 euro, con 250 km e indennità dell'autista. La Innova Crysta costa circa 45 euro al giorno."),
    Q("Quale veicolo scegliere per un tour del Rajasthan nel 2027?", "In due basta la berlina. In quattro o cinque è più comoda la Innova Crysta, perché le tappe nel deserto sono lunghe. Da sei persone in su conviene il Tempo Traveller."),
    Q("Qual è il periodo migliore per il Rajasthan?", "Da ottobre a marzo. Novembre e febbraio offrono le temperature più piacevoli."),
    Q("Cosa vedere in Rajasthan in 7 giorni?", "Jaipur, Pushkar e Jodhpur, con rientro in volo a Delhi. Udaipur e Jaisalmer richiedono più tempo."),
    Q("Qual è la città blu del Rajasthan?", "È Jodhpur. Le case blu si trovano soprattutto nella parte vecchia, sotto il forte Mehrangarh."),
    Q("Qual è la città rosa dell'India?", "È Jaipur, la capitale del Rajasthan. Il centro storico è dipinto in una tonalità tra rosa e terracotta."),
    Q("Vale la pena andare fino a Jaisalmer?", "Sì, se avete almeno dodici giorni. In un viaggio più breve si passa troppo tempo in auto."),
    Q("Dove si trova il Tempio dei Topi?", "A Deshnok, circa 30 km da Bikaner. Il nome del tempio è Karni Mata e si entra senza scarpe."),
    Q("Si può visitare il Rajasthan ad agosto?", "Sì, con visite al mattino presto e tappe brevi. Piove meno che in altre zone dell'India, ma l'umidità è alta."),
    Q("L'autista parla italiano?", "Di norma no. Parla hindi e un inglese semplice. Una guida in italiano si può prenotare a parte nelle città principali."),
    Q("Dove dorme l'autista durante il tour?", "Provvede da solo. L'indennità di 500 rupie al giorno, già compresa nei prezzi di questa pagina, copre pasti e alloggio."),
    Q("Il tour del Rajasthan può finire a Udaipur o Jodhpur?", "Sì. Potete rientrare a Delhi in aereo; il ritorno a vuoto dell'auto viene indicato nel preventivo."),
    Q("Pedaggi e tasse sono inclusi nel prezzo?", "Non nei prezzi di questa pagina. Il preventivo riporta pedaggi, parcheggi, tasse e GST in righe separate."),
    Q("Si può aggiungere il Taj Mahal al tour?", "Sì, con una notte ad Agra tra Jaipur e Delhi. Il Taj Mahal è chiuso il venerdì."),
    Q("Il Rajasthan è sicuro per chi viaggia?", "Le tappe classiche sono molto frequentate. Evitate le zone di confine e gli spostamenti notturni, e leggete gli avvisi di Viaggiare Sicuri prima di partire."),
  ],
}
