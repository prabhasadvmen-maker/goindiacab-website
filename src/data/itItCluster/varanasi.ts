import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { HUB, Q, S, WA, img, type ItPage } from "./shared"

const VISTO = "/it-it/visto-india"
const QUANDO = "/it-it/quando-andare-in-india"
const NORD = "/it-it/tour-india-del-nord"
const DELHI = "/it-it/delhi-cosa-vedere"

// Distances and seasons as on our other North India guides. Prices: approved rates, 1 € = ₹99.75.
// Keywords: Google Keyword Planner, Italy, December 2026.
export const varanasi: ItPage = {
  slug: "varanasi-cosa-vedere",
  navTitle: "Varanasi cosa vedere",
  navNote: "Ghat, Ganga Aarti, alba sul Gange, cremazioni, Sarnath e dove dormire",
  metaTitle: "Varanasi cosa vedere nel 2027: Gange, Sarnath e taxi",
  metaDescription: "Varanasi, India: cosa vedere nel 2027 in 2 o 3 giorni a Benares. Ghat sul Gange, Ganga Aarti, alba in barca, Sarnath, come arrivare e prezzi del taxi.",
  h1: "Varanasi cosa vedere 2027",
  h1Tagline: "Gange e Sarnath in taxi",
  h1Stacked: true,
  primaryKeyword: "varanasi cosa vedere",
  ctaHeading: "Organizzate gli spostamenti per Varanasi",
  intro: "**Cosa vedere a Varanasi?** I **ghat sul Gange** all'alba, la cerimonia serale della **Ganga Aarti**, i vicoli della città vecchia, il tempio **Kashi Vishwanath** e **Sarnath**, dove il Buddha tenne il primo insegnamento. Varanasi, chiamata anche **Benares**, si trova in India, nell'Uttar Pradesh, a circa 820 km da Delhi. Servono **due notti**, meglio tre.",
  quick: {
    q: "Quanti giorni servono a Varanasi?",
    a: "**Due notti** bastano per un'alba in barca, una cerimonia serale e una passeggiata nella città vecchia. Con **tre notti** aggiungete Sarnath e una giornata senza orari. Da Delhi conviene l'**aereo**, circa un'ora e mezza, oppure il treno. Il periodo migliore è **da ottobre a marzo**; tra luglio e settembre il fiume è alto e le barche possono essere ferme.",
  },
  hero: img("uae/travellers-group-boat-ride-river-ghats", "In barca sul Gange a Varanasi", "Un gruppo di giovani viaggiatori su una grande barca, con i ghat e le case di Varanasi sullo sfondo"),
  sections: [
    S("Varanasi, India: dove si trova e perché è sacra",
      "**Varanasi** è una città dell'Uttar Pradesh, nel nord dell'**India**, costruita sulla riva occidentale del **fiume Gange**. Conta oltre un milione di abitanti ed è fra i centri abitati senza interruzione più antichi del mondo.",
      "Ha tre nomi. **Varanasi** è quello ufficiale e deriva dai corsi d'acqua Varuna e Assi, che la delimitano. **Benares** è la forma usata durante il periodo britannico, ancora comune in Italia. **Kashi**, «la luminosa», è il nome che troverete nei testi religiosi e sulle labbra dei pellegrini.",
      "Per gli indù la città appartiene a Shiva. Chi muore qui e viene cremato accanto al fiume, secondo la tradizione, si libera dal ciclo delle rinascite. Questo spiega la presenza costante della morte nella vita quotidiana, senza veli e senza tristezza ostentata.",
      "Per un viaggiatore italiano l'impatto può essere forte. Non è una meta da spuntare in fretta: dà il meglio a chi rallenta, osserva e fa poche domande ma buone."
    ),
    S("Cosa vedere a Varanasi: luoghi principali e tempi",
      table(
        ["Luogo", "Cosa aspettarsi", "Quando"],
        [
          ["Ghat centrali", "Preghiere, bagni rituali, vita di fiume", "All'alba"],
          ["Dashashwamedh Ghat", "Cerimonia della Ganga Aarti", "Dopo il tramonto"],
          ["Assi Ghat", "Rito del mattino e yoga", "Prima dell'alba"],
          ["Manikarnika Ghat", "Cremazioni, da osservare a distanza", "Con una guida"],
          ["Kashi Vishwanath", "Il tempio di Shiva più importante", "Mattina presto"],
          ["Città vecchia", "Vicoli, botteghe, piccoli santuari", "Fine mattina"],
          ["Banaras Hindu University", "Campus, tempio e museo Bharat Kala Bhavan", "Pomeriggio"],
          ["Forte di Ramnagar", "Residenza dei maharaja oltre il fiume", "Mezza giornata"],
          ["Sarnath", "Stupa e museo buddhista", "Mezza giornata"],
        ]
      ),
      "La lista non è lunga, eppure nessuno riesce a completarla. La colpa è della città stessa: un corteo, un tè, una partita di cricket sui gradini, e l'ora successiva è già andata.",
      "Il segreto è fissare due soli appuntamenti al giorno, uno con la luce del mattino e uno con quella delle lampade. Tutto ciò che capita in mezzo è il vero viaggio."
    ),
    S("Itinerario di 2 giorni a Varanasi ora per ora",
      table(
        ["Quando", "Primo giorno", "Secondo giorno"],
        [
          ["5:00", "Arrivo in hotel o riposo", "Rito del mattino ad Assi Ghat"],
          ["5:45", "Riposo", "Barca verso nord"],
          ["8:00", "Riposo", "Colazione in terrazza"],
          ["10:00", "Trasferimento e pranzo", "Vicoli e tempio con una guida"],
          ["15:00", "Passeggiata sui ghat del sud", "Sarnath in auto"],
          ["18:00", "Ganga Aarti dalla riva", "Aarti dalla barca o cena lenta"],
        ],
        "Gli orari del sole cambiano: in dicembre l'alba arriva verso le 6:40, in giugno intorno alle 5:10."
      ),
      "Se atterrate di mattina tutto entra comodamente. Con un arrivo serale, invece, aggiungete una notte: perdere la prima cerimonia e affrontare subito la sveglia notturna è il modo sicuro per non godersi nulla.",
      "Un terzo giorno permette di visitare Ramnagar, un laboratorio di tessitura o semplicemente di sedersi su un gradino con un libro."
    ),
    { photo: img("guest-photos/varanasi-ghats-boats-on-the-ganges.jpg", "I ghat di Varanasi con la luce dorata", "Barche e palazzi antichi lungo i ghat di Varanasi sotto un cielo dorato"), ...S("Ghat di Varanasi: quali vedere lungo il Gange",
      "I **ghat di Varanasi** sono le gradinate che scendono nel fiume. Sono più di ottanta e si susseguono per circa sei chilometri. Ognuno ha una storia, un mecenate e spesso una funzione precisa.",
      ol(
        "**Assi Ghat:** il più a sud, frequentato da studenti e viaggiatori, ideale come punto di partenza.",
        "**Tulsi Ghat:** legato al poeta che riscrisse il Ramayana in lingua popolare.",
        "**Kedar Ghat:** riconoscibile dalle strisce bianche e rosse, amato dai pellegrini del sud.",
        "**Dashashwamedh Ghat:** il cuore della scena, sempre animato.",
        "**Scindia Ghat:** con un tempio inclinato, scivolato in parte nell'acqua.",
        "**Panchganga Ghat:** alto e silenzioso, sotto una moschea del Seicento."
      ),
      "Nella stagione secca si può **camminare da Assi fino a Dashashwamedh** in circa quaranta minuti, quasi sempre lungo la riva. Portate scarpe con una buona suola: i gradini sono irregolari e a volte bagnati.",
      "Durante il monsone il livello sale di parecchi metri e molti ghat scompaiono sott'acqua. In quel periodo si passa dai vicoli alle spalle."
    ) },
    { photo: img("tour-photos/varanasi-ghats-at-sunset-from-the-ganga.jpg", "Le rive del Gange nella luce arancione", "Barche ferme e templi lungo il Gange a Varanasi con il cielo arancione"), ...S("Alba sul Gange: il giro in barca",
      "La **barca all'alba** è il motivo per cui quasi tutti arrivano fin qui. Il sole sorge dalla riva opposta, disabitata, e illumina di fronte i palazzi. In pochi minuti il grigio diventa rosa e poi oro.",
      ol(
        "Trovate il barcaiolo la sera precedente e scrivete su un foglio prezzo, durata e percorso.",
        "Partite trenta minuti prima che spunti il sole.",
        "Chiedete una **barca a remi**: è lenta e non copre le voci con il motore.",
        "Pretendete i giubbotti di salvataggio, anche se vi dicono che non servono.",
        "Da Assi a Manikarnika e ritorno calcolate un'ora e mezza."
      ),
      "Il costo dipende da stagione, dimensioni della barca e abilità nel trattare. Informatevi in hotel sulla cifra corrente, così non partite da un numero inventato.",
      "Tra dicembre e gennaio può esserci così tanta nebbia da non vedere la prua. In tal caso rimandate al giorno dopo oppure passeggiate sui gradini: l'atmosfera ovattata ha un fascino diverso."
    ) },
    { photo: img("guest-photos/varanasi-ganga-aarti-priests-with-brass-lamps.jpg", "La Ganga Aarti a Varanasi", "Sacerdoti sollevano grandi lampade di ottone accese davanti alla folla durante la Ganga Aarti"), ...S("Ganga Aarti: la cerimonia di Varanasi al tramonto",
      "La **Ganga Aarti** è la **cerimonia di Varanasi** più conosciuta. Ogni sera un gruppo di sacerdoti in abiti di seta offre al fiume incenso, conchiglie suonate come trombe e pesanti lampade di ottone a più piani. Dura circa quarantacinque minuti.",
      "Si svolge al **Dashashwamedh Ghat**, poco dopo il tramonto: tra le sei e le sei e mezza in inverno, intorno alle sette in estate. Chiedete conferma dell'orario in hotel, perché cambia con le settimane.",
      h3("Dalla riva"),
      "Arrivate almeno un'ora prima e sedetevi sui gradini. Sentite il calore del fuoco e le voci, ma siete stretti tra migliaia di persone.",
      h3("Dalla barca"),
      "La vista abbraccia tutta la scena e c'è meno calca. Le barche si affiancano una all'altra, quindi alzarsi prima della fine non è possibile.",
      "Assistere è **gratuito**. Chi chiede denaro per una sedia «riservata» spesso affitta soltanto un pezzo di balcone privato. Al termine la folla defluisce tutta insieme: aspettate un quarto d'ora con un chai prima di muovervi."
    ) },
    S("Cremazioni a Varanasi: cosa sapere e come comportarsi",
      "Le **cremazioni a Varanasi** avvengono all'aperto, giorno e notte, in due luoghi: **Manikarnika Ghat**, il principale, e il più piccolo **Harishchandra Ghat**. I corpi, avvolti in teli colorati, vengono portati a spalla nei vicoli, immersi un istante nel fiume e deposti su cataste di legna.",
      "È un funerale, non un'attrazione. Le famiglie accettano la presenza silenziosa degli estranei, purché ricordino dove si trovano.",
      ol(
        "**Nessuna foto e nessun video**, neppure dalla barca o con lo zoom.",
        "Restate in disparte, a voce bassa e con abiti sobri.",
        "Non seguite chi vi invita su una terrazza «per vedere meglio».",
        "Rifiutate le richieste di denaro per la legna: è una truffa molto diffusa.",
        "Allontanatevi se qualcuno mostra disagio."
      ),
      "Alcune persone, come i bambini piccoli e gli asceti, tradizionalmente non vengono cremate. Una guida preparata vi spiega queste usanze con rispetto e senza sensazionalismi.",
      "Se l'idea vi turba, evitate semplicemente quei due punti. Chiedete al barcaiolo di tornare indietro prima: nessuno si offende."
    ),
    S("Bagno nel Gange: si può fare?",
      "Per milioni di persone il **bagno nel Gange** è un gesto di purificazione atteso per tutta la vita. Vederle entrare in acqua all'alba, con le mani colme rivolte al sole, è una delle immagini più intense del viaggio.",
      "Per un turista, però, la risposta è **no**. A Varanasi il fiume riceve scarichi urbani e presenta una carica batterica molto superiore ai limiti per la balneazione. Il rischio va dalle infezioni della pelle a disturbi intestinali seri, soprattutto con piccole ferite.",
      "Se desiderate partecipare, bagnate appena le dita oppure affidate alla corrente un lumino con petali di fiori. Preferite quelli in foglia, che si sciolgono, a quelli di plastica o alluminio.",
      "Chi sogna un contatto più diretto può raggiungere **Rishikesh**, dove il fiume scende dalle montagne ed è molto più pulito. Anche lì, tuttavia, la corrente è forte e si resta vicino alla riva."
    ),
    S("Kashi Vishwanath e i templi di Varanasi",
      "Il **Kashi Vishwanath** è dedicato a Shiva e attira pellegrini da tutto il Paese. La guglia rivestita d'oro si intravede tra i tetti. Dal 2021 un ampio corridoio monumentale lo collega direttamente al fiume, dove prima c'era un groviglio di case.",
      "I controlli sono rigidi. **Telefoni, borse, penne e cinture** si lasciano negli armadietti dei negozi vicini, quindi portate solo passaporto, copia del visto e qualche banconota. L'accesso degli stranieri è di norma consentito con documento, ma le regole per la parte più interna possono variare: domandate sul posto.",
      h3("Altri templi da conoscere"),
      ol(
        "**Sankat Mochan:** dedicato a Hanuman, vivace il martedì e il sabato. Attenzione alle scimmie.",
        "**Durga Mandir:** rosso acceso, con una vasca quadrata.",
        "**Nuovo Vishwanath:** nel campus universitario, aperto a tutti e poco affollato.",
        "**Bharat Mata:** al posto della divinità c'è una grande mappa dell'India in marmo."
      ),
      "Tra il tempio principale e il Gange si trova la moschea di Gyanvapi, sorvegliata dalla polizia. È un luogo delicato: evitate foto, discussioni politiche e soste prolungate."
    ),
    { photo: img("jp/traveller-sadhus-namaste", "Un saluto tra i sadhu", "Viaggiatrice con maglietta bianca a mani giunte accanto a tre sadhu con turbanti e collane"), ...S("Sadhu di Varanasi: chi sono e come avvicinarli",
      "I **sadhu** sono uomini, e più raramente donne, che hanno rinunciato a famiglia, lavoro e proprietà per dedicarsi alla ricerca spirituale. Molti vestono di arancione, altri si coprono di cenere. In **India** se ne contano centinaia di migliaia.",
      "Non tutti quelli che incontrerete sui gradini conducono davvero questa vita. Alcuni si truccano per le fotografie e chiedono un compenso. Non c'è nulla di male, basta saperlo e concordare prima una piccola cifra.",
      "Per riconoscere un incontro sincero guardate che cosa succede dopo il saluto. Chi è interessato a parlare vi chiederà da dove venite; chi vuole soltanto un'offerta mostrerà la ciotola.",
      "Un **namaste** a mani giunte è il gesto giusto. Non toccate piedi, collane o oggetti rituali, e non accettate bevande o sostanze da fumare."
    ) },
    S("Città vecchia: vicoli, botteghe e vita quotidiana",
      "Alle spalle del fiume si apre un labirinto chiamato **galis**. Alcuni passaggi sono così stretti che una mucca basta a fermare il traffico, fatto di motorini, pellegrini e portatori. Le mappe sul telefono si confondono; voi scendete verso il basso e prima o poi ritrovate il Gange.",
      "Cercate **Vishwanath Gali** per bracciali e oggetti rituali, **Thatheri Bazar** per l'ottone e **Kachori Gali** per una colazione a base di pane fritto e patate. Tra una bottega e l'altra spuntano altari grandi come un armadio, sempre con un fiore fresco.",
      "Una passeggiata di due ore con qualcuno del quartiere cambia tutto. Vi mostrerà cortili che da soli non notereste e vi risparmierà metà delle insistenze.",
      "Attenti a dove mettete i piedi e tenete sempre la sinistra quando arriva una moto. Le infradito, qui, sono una pessima idea."
    ),
    { photo: img("uae/travellers-looking-up-carved-stone-temple", "Visitatori davanti a pietre scolpite", "Visitatrici con la mano sulla fronte guardano in alto accanto a un tempio di pietra scolpita"), ...S("Da Varanasi a Khajuraho: un'idea per proseguire",
      "Chi ama l'arte può unire il Gange ai templi di **Khajuraho**, a circa 400 km. In poche ore si passa da una religiosità urbana e rumorosa a un parco verde pieno di sculture medievali.",
      "Il collegamento migliore è il volo, attivo soprattutto in inverno, oppure il treno. In auto serve un'intera giornata e lungo la strada non ci sono soste memorabili.",
      "L'ordine più logico è arrivare a Khajuraho su strada da Agra e lasciare Varanasi per ultima. Chiudere il viaggio qui ha senso: dopo questa città qualunque altra sembra un po' silenziosa.",
      "Il programma completo, con giorni e prezzi, è nella guida al [tour dell'India del Nord](" + NORD + ")."
    ) },
    S("Sarnath: cosa vedere dove insegnò il Buddha",
      "**Sarnath** si trova a una decina di chilometri a nord. Qui, dopo l'illuminazione, il **Buddha** avrebbe parlato per la prima volta ai suoi cinque compagni. È una delle quattro mete principali del pellegrinaggio buddhista.",
      ol(
        "**Dhamek Stupa:** una massiccia torre cilindrica alta oltre quaranta metri, decorata con motivi geometrici.",
        "**Area archeologica:** resti di monasteri e la base della colonna di Ashoka.",
        "**Museo:** conserva il capitello con i leoni, emblema della Repubblica indiana.",
        "**Mulagandha Kuti Vihar:** tempio del Novecento con affreschi di un artista giapponese.",
        "**Templi nazionali:** costruiti da Thailandia, Tibet, Giappone e altri Paesi."
      ),
      "Il contrasto con Varanasi è totale: prati, uccelli, monaci che camminano piano. Andateci nel pomeriggio del secondo giorno, quando avrete bisogno di silenzio.",
      "Il museo osserva un giorno di chiusura settimanale, di solito il **venerdì**. Controllatelo prima di partire. In auto o in tuk-tuk si arriva in trenta o quaranta minuti."
    ),
    S("Da Delhi a Varanasi: aereo, treno o auto",
      table(
        ["Mezzo", "Durata indicativa", "Consigliato a"],
        [
          ["Aereo", "1 ora e mezza, più i tempi aeroportuali", "Chi ha meno di 12 giorni"],
          ["Treno Vande Bharat", "Circa 8 ore, di giorno", "Chi soffre l'aereo o ama i finestrini"],
          ["Treno notturno", "Da 9 a 13 ore", "Chi vuole risparmiare una notte in hotel"],
          ["Auto", "Due giorni con soste", "Chi si ferma ad Agra e Lucknow"],
        ],
        "Distanza stradale: circa 820 km. Orari e frequenze vanno verificati alla prenotazione."
      ),
      "Per andare **da Delhi a Varanasi** la maggioranza sceglie il volo. L'aeroporto si trova a circa 25 km dalla città e il trasferimento verso i ghat può richiedere un'ora o più, per il traffico.",
      "Il **treno Delhi–Varanasi** va prenotato in anticipo, specialmente in classe AC. Di notte chiudete la valigia con un cavo e tenete i documenti sotto il cuscino.",
      "La strada ha senso solo se diventa parte del viaggio, per esempio con Agra, Lucknow e Ayodhya lungo il percorso. Tappe e informazioni sul veicolo sono nella pagina [Delhi–Varanasi in auto](/delhi-to-varanasi-cab-service), in inglese."
    ),
    S("Come muoversi a Varanasi: auto, tuk-tuk e piedi",
      "Nella parte antica **le auto non entrano**. Il mezzo si ferma al limite della zona pedonale, e da lì si prosegue a piedi per cinque, dieci o quindici minuti. Gli hotel sul fiume mandano spesso un ragazzo ad aiutare con i bagagli: chiedetelo al momento della prenotazione.",
      ol(
        "**A piedi:** per i ghat e la città vecchia.",
        "**Tuk-tuk elettrico:** per Assi, l'università e i mercati.",
        "**Barca:** per passare da un ghat all'altro nelle ore calde.",
        "**Auto con autista:** per aeroporto, Sarnath e Ramnagar."
      ),
      "Un veicolo per l'intera giornata serve solo se visitate più luoghi fuori dal centro. Per un singolo spostamento basta una corsa. Le possibilità sul posto sono descritte nella pagina [taxi a Varanasi](/popular-routes/cab-service-in-varanasi), in inglese.",
      "Portate uno zaino con il necessario per due notti e lasciate la valigia grande al deposito dell'hotel di Delhi. È il consiglio per cui ci ringraziano più spesso."
    ),
    S("Dove dormire a Varanasi: sui ghat o in centro",
      table(
        ["Zona", "Pregi", "Difetti"],
        [
          ["Ghat centrali", "Vista e atmosfera uniche", "Scale, rumore, accesso solo a piedi"],
          ["Assi Ghat", "Caffè, calma relativa, auto più vicine", "Lontano dal rito serale"],
          ["Cantonment", "Hotel moderni con ascensore", "Nessuna vista, serve un mezzo"],
          ["Vicino alla stazione", "Pratico per un treno all'alba", "Poco interessante"],
        ]
      ),
      "**Dove dormire a Varanasi** è una decisione che cambia l'esperienza. Se state bene sulle gambe scegliete una camera sul fiume, almeno per una notte: aprire la finestra e trovare il Gange compensa qualunque scomodità.",
      "Per genitori anziani o per chi ha problemi di mobilità Assi è il compromesso migliore. Domandate quanti gradini ci sono dall'ultimo punto raggiungibile in auto; una risposta vaga di solito significa «molti».",
      "In occasione di **Dev Deepawali**, a metà novembre, i ghat si riempiono di lumini e le stanze si prenotano con mesi di anticipo."
    ),
    S("Quanto costa visitare Varanasi: esempio per due",
      table(
        ["Spesa", "Tre notti, due persone"],
        [
          ["Volo da Delhi, andata e ritorno", "circa 200 €"],
          ["Camera doppia di fascia media", "circa 165 €"],
          ["Pasti", "circa 90 €"],
          ["Barche, guida e ingressi", "circa 50 €"],
          ["Trasferimenti e Sarnath", "circa 40 €"],
          ["Totale", "circa 545 €"],
        ],
        "Stima nostra a dicembre 2026. I voli variano molto con data e anticipo."
      ),
      "La voce più pesante è l'aereo. Usando il treno in una delle due direzioni il totale scende parecchio e si vede la campagna dell'Uttar Pradesh scorrere dal finestrino.",
      "Su cosa non conviene risparmiare? Su una guida per mezza giornata e su una camera pulita con vista. Sono le due spese di cui si parla ancora dopo anni, mentre pochi ricordano di aver pagato meno il tuk-tuk."
    ),
    S("Tour Varanasi con autista da Delhi: prezzi 2027",
      "Se Varanasi fa parte di un giro via terra, il conto si fa sulle giornate complessive. Un **tour a Varanasi da Delhi** con sosta ad Agra richiede almeno sei giorni; con otto potete aggiungere Khajuraho.",
      fleetTable("it", [6, 8], "Tariffa per tutto il veicolo, partenza e rientro a Delhi, minimo 250 km al giorno. Pedaggi, parcheggi, tasse degli Stati e GST si sommano al totale."),
      "Le distanze verso est sono lunghe: se superate la media giornaliera, i chilometri in più si pagano alla tariffa della terza colonna. Chiedeteci il calcolo sulla vostra strada precisa prima di decidere tra auto e volo.",
      "Lungo il fiume, comunque, nessun mezzo arriva. Tenete i bagagli in macchina o in hotel e scendete ai ghat con uno zaino leggero."
    ),
    S("Forte di Ramnagar e università: la Varanasi meno turistica",
      "Sulla sponda opposta, a sud, sorge il **forte di Ramnagar**, residenza settecentesca dei maharaja di Benares. Il museo è impolverato e un po' disordinato, con carrozze, armi e un orologio astronomico: proprio per questo ha carattere. In autunno il quartiere ospita la **Ramlila**, una rappresentazione del Ramayana che dura circa un mese.",
      "La **Banaras Hindu University** è un'altra sorpresa. Il campus, fondato nel 1916, è una città alberata con viali larghi e poco traffico. Il museo **Bharat Kala Bhavan** raccoglie miniature, sculture e tessuti di alto livello, quasi sempre senza coda.",
      "Le due visite si combinano in mezza giornata con un'auto o un tuk-tuk. Sono indicate per il terzo giorno, quando i ghat vi sembrano ormai familiari e avete voglia di vedere come vivono gli studenti, i professori e le famiglie che con i pellegrini hanno poco a che fare.",
      "Varanasi è anche una capitale della **musica classica**: qui è nato Ravi Shankar e qui visse il maestro Bismillah Khan. Chiedete in hotel dei concerti serali nelle piccole scuole, spesso a offerta libera."
    ),
    S("Seta di Varanasi: come comprare un sari autentico",
      "I tessuti di **Benares** sono celebri in tutta l'India, soprattutto i broccati di seta con fili dorati indossati nelle grandi occasioni. Un pezzo lavorato a mano richiede da due settimane a diversi mesi.",
      "I telai si trovano in quartieri come Madanpura e Alaipura. Vederne uno in funzione è affascinante, ma attenzione alle «scuole di tessitura» suggerite per strada: finiscono quasi sempre in un negozio dove la provvigione è già nel prezzo.",
      ol(
        "Chiedete se il tessuto è **pura seta** o misto e fatelo scrivere sulla fattura.",
        "Cercate il marchio **Silk Mark** e, per i lavori manuali, l'etichetta Handloom.",
        "Guardate il rovescio: i fili irregolari indicano un telaio a mano.",
        "Confrontate due o tre negozi prima di decidere."
      ),
      "Una sciarpa è un ottimo acquisto anche con un budget ridotto. Altri ricordi leggeri sono i giocattoli di legno laccato e le perline di vetro, entrambi prodotti in città."
    ),
    S("Cosa mangiare a Varanasi",
      "La cucina è in gran parte vegetariana e si mangia bene per strada, scegliendo i banchi dove c'è la fila. I sapori da cercare sono:",
      ol(
        "**Kachori sabzi:** la colazione salata dei residenti.",
        "**Tamatar chaat:** pomodori speziati e croccanti, una specialità locale.",
        "**Lassi:** denso, servito in una ciotola di terracotta e spesso coperto di frutta.",
        "**Malaiyo:** una nuvola di latte allo zafferano, disponibile solo nei mesi freddi.",
        "**Banarasi paan:** foglia di betel ripiena, da masticare dopo cena. Chiedetela senza tabacco."
      ),
      "Alcuni locali propongono il «bhang lassi», preparato con cannabis. Non è una bibita innocua: gli effetti sono imprevedibili e chi viaggia rischia di sentirsi male o di trovarsi nei guai. Rifiutate anche se vi dicono che è leggero.",
      "Vicino ai templi non si servono alcolici. Per una birra bisogna andare negli hotel di Cantonment."
    ),
    S("Truffe e sicurezza a Varanasi",
      "La città è intensa più che pericolosa. Ciò che stanca è la pressione continua di chi offre barche, massaggi, seta e benedizioni. I raggiri ricorrenti sono pochi e facili da prevenire:",
      ol(
        "**Finto volontario dell'ospizio:** chiede un'offerta per la legna. Andate oltre.",
        "**Barcaiolo che cambia prezzo a metà fiume:** mostrate l'accordo scritto e pagate alla fine.",
        "**Massaggio che comincia da una stretta di mano:** ritirate la mano con un sorriso.",
        "**Guida improvvisata:** vi accompagna «gratis» fino alla bottega del cugino.",
        "**Hotel dal nome quasi uguale:** fatevi mandare la posizione dalla struttura vera."
      ),
      "Dopo le dieci di sera i vicoli si svuotano. Rientrate prima o fatevi accompagnare. Cani e scimmie vanno lasciati tranquilli: in caso di morso lavate subito con acqua e sapone e raggiungete un ospedale nello stesso giorno.",
      "Controllate gli avvisi su [Viaggiare Sicuri](https://www.viaggiaresicuri.it/find-country/country/IND) e scegliete una polizza che copra il trasferimento sanitario verso Delhi."
    ),
    S("Quando andare a Varanasi",
      table(
        ["Periodo", "Fiume e clima", "Valutazione"],
        [
          ["Ottobre – novembre", "Acqua in calo, cielo limpido", "Ottimo; grandi feste"],
          ["Dicembre – gennaio", "Freddo e nebbia al mattino", "Suggestivo, voli a rischio"],
          ["Febbraio – marzo", "Mite, barche sempre attive", "Il più consigliato"],
          ["Aprile – giugno", "Oltre 40 gradi", "Solo all'alba e dopo il tramonto"],
          ["Luglio – settembre", "Piena e umidità", "Molti ghat sommersi"],
        ]
      ),
      "**Varanasi quando andare** si riassume in una frase: febbraio per la comodità, novembre per le feste. La piena monsonica ha un fascino quasi apocalittico, ma toglie proprio la passeggiata lungo la riva.",
      "Durante **Maha Shivaratri**, tra febbraio e marzo, centinaia di migliaia di devoti raggiungono la città. Chi vuole tranquillità eviti quei giorni. Per il quadro generale leggete [quando andare in India](" + QUANDO + ")."
    ),
    S("Varanasi con bambini, da soli o con genitori anziani",
      h3("Con i bambini"),
      "Sotto i dieci anni può essere faticosa: folla, odori, immagini difficili da spiegare. Se decidete di andarci, puntate su barca, aquiloni e Sarnath, evitate i due ghat funebri e fermatevi non più di due notti.",
      h3("Da soli"),
      "È uno dei posti in cui è più facile fare conoscenza, soprattutto nei caffè di Assi. Le viaggiatrici troveranno utile uno scialle grande e un hotel con reception attiva di notte.",
      h3("Con genitori anziani"),
      "Scegliete Cantonment o Assi, prenotate una barca con sedili e assistete al rito dall'acqua, dove non si sta in piedi. La salita dai ghat alla strada può contare più di cinquanta scalini.",
      "In tutti i casi lasciate una mezza giornata vuota. Molti hanno bisogno di tempo per dare un ordine a ciò che hanno visto."
    ),
    S("Prima di partire per Varanasi: consigli pratici",
      ol(
        "**Visto:** quello elettronico vale anche atterrando all'aeroporto di Varanasi con un volo internazionale, se compreso nell'elenco degli scali. Dettagli nella guida al [visto per l'India](" + VISTO + ").",
        "**Abiti:** maniche lunghe, pantaloni comodi, foulard. Niente pantaloncini nei templi.",
        "**Scarpe:** chiuse, con suola antiscivolo.",
        "**Medicine:** fermenti, sali e disinfettante.",
        "**Torcia:** nei vicoli la corrente può mancare.",
        "**Contanti:** barche e bancarelle non accettano carte straniere."
      ),
      "Dormite almeno una notte nella capitale prima di arrivare qui. Affrontare questa città con il fuso ancora sballato è troppo. Per riempire quel giorno trovate idee in [cosa vedere a Delhi](" + DELHI + ")."
    ),
    S("Come organizzare Varanasi con Go India Cab",
      "Siamo una società di taxi di Delhi. Possiamo accompagnarvi all'aeroporto o in stazione, oppure costruire il percorso su strada attraverso Agra e Lucknow, con il rientro del veicolo già calcolato.",
      ol(
        "Raccontateci su [WhatsApp](" + WA + ") quando arrivate in India e quante notti avete.",
        "Vi suggeriamo se conviene volo, treno o strada, anche quando la risposta non ci porta lavoro.",
        "Vi mandiamo il costo della parte in auto, voce per voce.",
        "Per confermare basta un anticipo del **15%**."
      ),
      "Barche, guide e alloggi si pagano direttamente a chi li fornisce. Le tariffe giornaliere, da **₹3.250 con la berlina** (circa 33 €), e l'accoglienza agli arrivi sono nella pagina [viaggio in India con autista](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Cosa vedere a Varanasi in un giorno?", "Barca all'alba, passeggiata nei vicoli, pausa nelle ore calde e Ganga Aarti la sera. Sarnath richiede mezza giornata in più."),
    Q("Varanasi e Benares sono la stessa città?", "Sì. Varanasi è il nome ufficiale, Benares quello storico usato anche in italiano. I pellegrini la chiamano Kashi."),
    Q("Quanto costa un tour a Varanasi con autista da Delhi nel 2027?", "Sei giorni partono da 19.500 rupie con la berlina, circa 195 euro per l'auto intera, con 1.500 km inclusi. I chilometri oltre la media e gli extra stradali sono a parte."),
    Q("Dove si trova Varanasi?", "Nel nord dell'India, nello Stato dell'Uttar Pradesh, sulla riva del Gange. Dista circa 820 km da Delhi."),
    Q("A che ora inizia la Ganga Aarti?", "Poco dopo il tramonto: tra le 18 e le 18:30 in inverno, verso le 19 in estate. Arrivate un'ora prima e verificate l'orario in hotel."),
    Q("Si paga per vedere la Ganga Aarti?", "No, dai gradini è gratuita. Si pagano solo la barca o i posti su terrazze private."),
    Q("Si possono fotografare le cremazioni a Varanasi?", "No. È vietato e offensivo, anche dalla barca. Riponete telefono e fotocamera prima di avvicinarvi."),
    Q("Si può fare il bagno nel Gange a Varanasi?", "È sconsigliato, perché l'acqua è molto inquinata. Meglio limitarsi a osservare o a offrire un lumino."),
    Q("Quanti ghat ci sono a Varanasi?", "Più di ottanta, lungo circa sei chilometri. I più noti sono Assi, Dashashwamedh e Manikarnika."),
    Q("Come si arriva da Delhi a Varanasi?", "In aereo in circa un'ora e mezza, in treno in otto ore o più, in auto in due giorni con soste."),
    Q("Quanto dista Sarnath da Varanasi?", "Circa 10 km. In auto o in tuk-tuk servono da trenta a quaranta minuti."),
    Q("Varanasi è pericolosa?", "In genere no, ma l'insistenza dei venditori è forte. Evitate i vicoli isolati a tarda sera e concordate ogni prezzo in anticipo."),
    Q("Qual è il mese migliore per Varanasi?", "Febbraio, con clima mite e barche attive. Novembre è ricco di feste, ma gli alberghi costano di più."),
    Q("Dove conviene dormire a Varanasi?", "Sui ghat per l'atmosfera, ad Assi per un equilibrio tra comodità e fascino, a Cantonment per hotel moderni."),
    Q("Come vestirsi a Varanasi?", "Con abiti che coprono spalle e ginocchia, scarpe chiuse e uno scialle per i templi."),
    Q("Vale la pena andare a Varanasi?", "Sì, se accettate rumore e contrasti. Chi cerca relax preferirà Rishikesh, più verde e tranquilla."),
  ],
}
