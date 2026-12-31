import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { HUB, Q, S, WA, img, type ItPage } from "./shared"

const VISTO = "/it-it/visto-india"
const RAJ = "/it-it/tour-rajasthan-con-autista"
const TRI = "/it-it/triangolo-d-oro-india"
const NORD = "/it-it/tour-india-del-nord"
const VAR = "/it-it/varanasi-cosa-vedere"

// Climate: rounded Delhi averages and normal monsoon dates, India Meteorological Department (same figures as our French and German season guides).
// Festivals 2027 as in those guides. Keywords: Google Keyword Planner, Italy, December 2026.
export const quando: ItPage = {
  slug: "quando-andare-in-india",
  navTitle: "Quando andare in India",
  navNote: "Periodo migliore, clima mese per mese, monsoni e feste del 2027",
  metaTitle: "Quando andare in India nel 2027: clima, mesi, prezzi taxi",
  metaDescription: "Quando andare in India nel 2027? Per il nord da ottobre a marzo. Clima mese per mese, monsoni, date di Holi e Diwali 2027 e prezzi del taxi con autista.",
  h1: "Quando andare in India",
  h1Tagline: "Clima 2027 e tariffe taxi",
  h1Stacked: true,
  primaryKeyword: "quando andare in india",
  ctaHeading: "Avete già le date? Parliamo del percorso",
  intro: "**Quando andare in India?** Per Delhi, Agra, Rajasthan e Varanasi il **periodo migliore va da ottobre a marzo**, con febbraio e novembre in testa. Da aprile a giugno il caldo supera spesso i 40 gradi, mentre i **monsoni** bagnano il nord da fine giugno a fine settembre. In montagna e al sud il calendario cambia.",
  quick: {
    q: "Qual è il periodo migliore per andare in India?",
    a: "**Da ottobre a marzo** per il nord del Paese. **Febbraio** unisce giornate miti, cielo pulito e poca nebbia. Per il Kerala e Goa scegliete da dicembre a marzo, per il Ladakh da giugno a settembre. Evitate **maggio e inizio giugno** nelle pianure, quando Delhi arriva in media a 40 gradi.",
  },
  hero: img("fr/voyageurs-arches-fort-amber", "Febbraio e marzo: il momento giusto per i forti di Jaipur", "Cinque viaggiatori con abiti leggeri sotto un padiglione di marmo ad archi nel Forte Amber"),
  sections: [
    S("Clima in India mese per mese: temperature a Delhi",
      table(
        ["Mese", "Massima media", "Minima media", "Giudizio per il nord"],
        [
          ["Gennaio", "20 °C", "8 °C", "Fresco, nebbia al mattino"],
          ["Febbraio", "24 °C", "11 °C", "Eccellente"],
          ["Marzo", "30 °C", "16 °C", "Molto buono"],
          ["Aprile", "37 °C", "21 °C", "Caldo"],
          ["Maggio", "40 °C", "26 °C", "Sconsigliato in pianura"],
          ["Giugno", "39 °C", "28 °C", "Sconsigliato in pianura"],
          ["Luglio", "36 °C", "28 °C", "Monsone, afa"],
          ["Agosto", "34 °C", "27 °C", "Monsone, natura verde"],
          ["Settembre", "34 °C", "25 °C", "Piogge in calo"],
          ["Ottobre", "33 °C", "20 °C", "Buono, meglio a fine mese"],
          ["Novembre", "28 °C", "13 °C", "Eccellente, aria inquinata a Delhi"],
          ["Dicembre", "23 °C", "8 °C", "Buono, notti fredde"],
        ],
        "Medie arrotondate per Delhi. I singoli giorni possono allontanarsi di parecchi gradi."
      ),
      "Il **clima in India** segue tre stagioni e non quattro: una fresca e asciutta, una torrida, una piovosa. Per chi arriva dall'Italia la sorpresa più grande è la prima. Molti immaginano caldo tutto l'anno e a gennaio si ritrovano a cercare un maglione al mercato.",
      "Le medie nascondono gli estremi. A maggio si registrano giornate oltre i 44 gradi; a gennaio, all'alba, si può scendere sotto i 4. Il **meteo** della settimana prima della partenza conta quindi più di qualsiasi tabella."
    ),
    S("Periodo migliore per andare in India regione per regione",
      table(
        ["Zona", "Mesi consigliati", "Mesi difficili"],
        [
          ["Delhi, Agra e Jaipur", "Ottobre – marzo", "Maggio e giugno"],
          ["Jodhpur, Udaipur e Jaisalmer", "Novembre – febbraio", "Aprile – giugno"],
          ["Varanasi e Khajuraho", "Ottobre – marzo", "Maggio – agosto"],
          ["Haridwar e Rishikesh", "Ottobre, novembre, febbraio – aprile", "Luglio e agosto"],
          ["Shimla e Manali", "Marzo – giugno; inverno per la neve", "Luglio e agosto"],
          ["Goa e Kerala", "Dicembre – marzo", "Giugno e luglio"],
          ["Ladakh", "Giugno – settembre", "Inverno, strade chiuse"],
        ]
      ),
      "L'India misura più di 3.000 km da nord a sud. È come chiedere quando visitare l'Europa: la risposta dipende da dove volete andare. In luglio le pianure sono appiccicose, eppure il Ladakh, dietro l'Himalaya, è asciutto e luminoso.",
      "Go India Cab lavora da Delhi e copre il nord. Le indicazioni su Kerala, Goa e Ladakh servono solo per confrontare: in quelle regioni non mettiamo auto."
    ),
    S("Quando andare in India del nord: la nostra finestra preferita",
      "Se potete scegliere liberamente, puntate sulle settimane **dal 10 febbraio al 20 marzo**. La nebbia invernale si è ritirata, i giardini moghul sono in fiore e a mezzogiorno si sta bene in camicia.",
      "La seconda finestra va **dal 25 ottobre al 30 novembre**. L'aria è asciutta, le campagne sono ancora verdi e la luce del tardo pomeriggio è calda. Il prezzo da pagare è lo smog della capitale e la folla di Diwali.",
      ol(
        "**Vi piace camminare:** febbraio.",
        "**Cercate feste e luci:** fine ottobre.",
        "**Volete il deserto:** dicembre o gennaio, con una giacca pesante.",
        "**Preferite pochi turisti:** settembre oppure inizio marzo.",
        "**Avete solo agosto:** laghi del Rajasthan e tappe brevi."
      ),
      "Con le date in mano potete scegliere la strada. La guida al [tour dell'India del Nord](" + NORD + ") propone percorsi da 10 a 15 giorni."
    ),
    { photo: img("fr/voyageuses-chameaux-rajasthan", "Tra i cammelli del Rajasthan in stagione secca", "Due viaggiatrici sorridenti davanti a un gruppo di cammelli in una piana sabbiosa"), ...S("India a ottobre e novembre: dopo le piogge",
      "L'**India a ottobre** esce dal monsone con i campi pieni e le strade che si asciugano. La prima metà del mese è ancora calda; dalla seconda le serate diventano gradevoli e si può cenare all'aperto.",
      "L'**India a novembre** è probabilmente ciò che avete in mente quando immaginate questo viaggio: cielo terso in Rajasthan, mattine fresche, luce dorata sui forti. È anche il mese in cui i pastori portano i cammelli alla grande fiera di Pushkar.",
      "Il punto debole è la qualità dell'aria. Tra fine ottobre e dicembre, a Delhi, l'inquinamento peggiora per il traffico, i fuochi d'artificio e la combustione delle stoppie nei campi. Chi ha problemi respiratori dovrebbe dormire in città una notte soltanto e portare mascherine FFP2.",
      "Prenotate alberghi e auto due o tre mesi prima. Le famiglie indiane viaggiano nello stesso periodo e occupano le camere più belle."
    ) },
    S("India a dicembre e gennaio: sole, freddo e nebbia",
      "Di giorno, in Rajasthan, si pranza al sole. Dopo il tramonto servono giacca imbottita, calze pesanti e un berretto, soprattutto se dormite in un campo tendato. Nelle camere il riscaldamento centrale è raro: chiedete una stufetta e una coperta in più.",
      "La vera incognita dell'**India a gennaio** è la nebbia. Dalla fine di dicembre può coprire Delhi, Agra e Varanasi fino a metà mattina, con treni in forte ritardo e voli riprogrammati.",
      ol(
        "Non prendete un volo interno lo stesso giorno del rientro in Italia.",
        "Fate partire l'auto dopo le nove quando la visibilità è scarsa.",
        "Visitate i monumenti di Agra verso mezzogiorno, non all'alba.",
        "Tenete una giornata di riserva alla fine del viaggio."
      ),
      "Dopo l'Epifania i prezzi scendono e i siti si svuotano. Se le ferie lo permettono, partire intorno al **10 gennaio** è molto più conveniente che a fine dicembre."
    ),
    { photo: img("fr/couple-diner-restaurant-hotel-inde", "Una cena di festa in hotel", "Una donna e un uomo sorridenti a tavola in un ristorante con un piccolo dolce decorato"), ...S("India a Natale e Capodanno: vale la pena?",
      "Passare il **Natale in India** significa sole, poche decorazioni e nessun pranzo infinito con i parenti. Il 25 dicembre è festivo, ma musei e negozi restano in buona parte aperti. Nelle chiese di Delhi, e soprattutto a Goa, la messa è molto partecipata.",
      "Il **Capodanno in India** si festeggia negli hotel e nei ristoranti. A Udaipur, Jaipur e Jodhpur molte strutture richiedono una cena di gala obbligatoria il 31 dicembre, a volte più cara della camera. Fatevi confermare per iscritto se è inclusa.",
      "È la settimana più affollata dell'anno, perché anche gli indiani sono in vacanza. Per vivere bene il **viaggio in India a Natale** servono tre accortezze: alberghi fissati entro settembre, ingressi ai monumenti alla prima ora utile e non più di tre città in otto giorni.",
      "Un'idea poco battuta? Trascorrere il 31 sera in una piccola città come Bundi o Orchha, con un fuoco acceso nel cortile e nessun conto alla rovescia."
    ) },
    { photo: img("fr/voyageurs-fete-holi-inde", "Holi, la festa dei colori in India", "Un uomo e una donna coperti di polvere colorata con palloncini rosso e giallo durante la festa di Holi"), ...S("India a febbraio e marzo: Holi, la festa dei colori",
      "L'**India a febbraio** mette d'accordo quasi tutti. Le giornate si allungano, gli uccelli migratori sono ancora negli stagni e nelle strade di campagna fiorisce la senape. A **marzo** la temperatura sale, ma fino al 20 circa le visite restano piacevoli.",
      "Il momento più atteso è l'**Holi festival**, la **festa dei colori**, che nel **2027 cade il 22 marzo**. La sera prima si accendono i falò. Al mattino la gente si lancia polveri rosa, gialle e verdi, poi nel primo pomeriggio tutto finisce e la città si lava.",
      ol(
        "Mettete vestiti che potete buttare.",
        "Proteggete capelli e pelle con olio di cocco e gli occhi con occhiali economici.",
        "Tenete il telefono in una busta impermeabile.",
        "Scegliete il cortile di un hotel o una casa di amici, non la folla di strada.",
        "Le donne evitino di girare sole quella mattina: sono segnalati contatti indesiderati."
      ),
      "Non prevediamo trasferimenti la mattina di Holi. I negozi sono chiusi e un'auto pulita diventerebbe rosa in dieci minuti."
    ) },
    S("India ad aprile, maggio e giugno: come affrontare il caldo",
      "Visitare un forte alle due del pomeriggio con 43 gradi non è un'avventura, è un errore. La pietra scotta e la concentrazione svanisce. Se soffrite il caldo, scartate le pianure in **maggio e giugno**.",
      "Eppure c'è chi parte apposta. Le tariffe degli hotel scendono, i monumenti sono semivuoti e nel parco di Ranthambore le tigri si avvicinano alle pozze d'acqua. Anche l'e-Visa turistico da 30 giorni costa meno per chi entra tra aprile e giugno.",
      h3("Una giornata che funziona"),
      "Sveglia alle cinque e mezza, visita alle sei, colazione alle nove. Poi auto climatizzata o piscina fino alle cinque del pomeriggio, e una passeggiata serale nei bazar.",
      h3("Una via di fuga"),
      "Dopo due giorni tra Agra e Jaipur salite di quota. **Shimla** e **Manali** sono nella stagione migliore, con boschi di cedri e notti fresche. La strada per la prima è descritta in [Delhi–Shimla](/delhi-to-shimla-cab), in inglese.",
      "L'**India ad aprile** è un compromesso accettabile nei primi dieci giorni. Le vacanze di Pasqua possono quindi funzionare, a patto di limitarsi a due o tre città."
    ),
    S("Monsoni in India: quando arrivano e quanto piove",
      "I **monsoni in India** toccano il Kerala intorno al **1° giugno**, risalgono il Paese e raggiungono Delhi verso il **27 giugno** in un anno normale. Si ritirano dal nord a fine settembre. Un anticipo o un ritardo di due settimane non è raro.",
      table(
        ["Zona", "Stagione delle piogge", "Cosa comporta"],
        [
          ["Kerala, Goa, Mumbai", "Giugno – settembre", "Piogge forti, mare pericoloso"],
          ["Delhi e Agra", "Fine giugno – fine settembre", "Rovesci intensi, allagamenti di qualche ora"],
          ["Rajasthan", "Luglio – metà settembre", "Precipitazioni ridotte, colline verdi"],
          ["Varanasi", "Fine giugno – fine settembre", "Fiume alto, barche talvolta ferme"],
          ["Uttarakhand e Himachal", "Luglio – metà settembre", "Frane e strade interrotte"],
        ],
        "Date medie, variabili di anno in anno."
      ),
      "La **stagione delle piogge** non significa acqua dalla mattina alla sera. Di solito il cielo si fa nero, piove con violenza per un'ora e poi torna il sole. A pesare davvero è l'umidità: i vestiti non si asciugano e si suda da fermi.",
      "Il consiglio pratico è lasciare ogni settimana un giorno senza programmi. Se tutto fila liscio lo usate per riposare, altrimenti serve a recuperare una strada chiusa."
    ),
    { photo: img("uae/couple-taj-mahal-agra-flower-garden", "Il Taj Mahal sotto un cielo coperto", "Un ragazzo e una ragazza mano nella mano davanti ai fiori e al Taj Mahal sotto un cielo grigio"), ...S("India ad agosto: sì o no?",
      "L'**India ad agosto** è la domanda di chi ha le ferie obbligate. La risposta è sì, scegliendo bene. Il nord-ovest riceve meno acqua del resto del Paese e il cielo coperto rende le visite meno faticose che a giugno.",
      ol(
        "**Funziona:** Udaipur, con i laghi pieni e le colline color smeraldo.",
        "**Funziona:** Agra e Jaipur, con meno file e camere a prezzi più bassi.",
        "**Funziona, ma è un altro viaggio:** il Ladakh in aereo, con due giorni di acclimatamento.",
        "**Non funziona:** le strade di montagna di Uttarakhand e Himachal.",
        "**Non funziona:** la vita da spiaggia a Goa e in Kerala."
      ),
      "Un **viaggio in India ad agosto** di due settimane dovrebbe avere al massimo cinque tappe. Portate sandali che si asciugano in fretta, un repellente efficace e un ombrello, più pratico della mantella quando fa caldo.",
      "Intorno al **15 agosto**, festa dell'Indipendenza, i controlli a Delhi sono severi e il Forte Rosso resta chiuso per alcuni giorni. L'itinerario breve del [Triangolo d'Oro](" + TRI + ") si adatta bene a questo mese."
    ) },
    S("India a luglio e settembre: le mezze stagioni del monsone",
      "**Luglio** è più complicato di agosto. Le piogge sono appena arrivate, il terreno è duro e l'acqua ristagna, mentre la temperatura resta alta. Se è l'unica possibilità, concentratevi su due città con hotel comodi e dedicate il resto al riposo.",
      "**Settembre** è sottovalutato. Dalla metà del mese i temporali si diradano, il paesaggio è al massimo del verde e gli alberghi non hanno ancora alzato i prezzi. Fa ancora caldo, ma le mattine sono limpide e ideali per fotografare.",
      "In entrambi i mesi verificate le condizioni delle strade prima di dormire fuori dai centri principali. Il nostro ufficio può dirvi il giorno prima se una tratta è rallentata, e modificare l'ordine delle tappe quando serve."
    ),
    { photo: img("fr/voyageurs-turbans-guirlandes-rajasthan", "Turbanti e ghirlande di benvenuto", "Sette viaggiatori con turbanti rosa e gialli, diversi con ghirlande di fiori arancioni"), ...S("Diwali 2027 e le altre feste indiane",
      "**Diwali**, la **festa delle luci in India**, nel **2027 è il 29 ottobre**. Le case vengono pulite e dipinte, sulle soglie si accendono file di lumini e le pasticcerie lavorano giorno e notte. Per i commercianti segna l'inizio di un nuovo anno contabile.",
      "Per un visitatore è un'occasione magnifica e un piccolo rompicapo. La sera della festa molti ristoranti chiudono presto e gli autisti desiderano stare in famiglia. Fissate quindi l'hotel per due notti nello stesso posto e rimandate gli spostamenti.",
      "Le **feste indiane** seguono in gran parte il calendario lunare, perciò si muovono ogni anno. Alcune sono intime, altre bloccano intere città. Diteci se volete viverle o evitarle: cambiando due tappe spesso si ottiene l'uno o l'altro.",
      "Agli ospiti capita di ricevere una ghirlanda di tageti o un turbante, come nella foto. Accettateli con un sorriso: è un gesto di benvenuto, non un souvenir da pagare."
    ) },
    S("Calendario 2027: festività ed eventi da conoscere",
      table(
        ["Data", "Evento", "Effetto sul viaggio"],
        [
          ["14 gennaio – 20 aprile", "Ardh Kumbh Mela, Haridwar", "Milioni di pellegrini, strade chiuse nei giorni principali"],
          ["26 gennaio", "Festa della Repubblica", "Parata e centro di Delhi bloccato"],
          ["22 marzo", "Holi", "Nessuno spostamento al mattino"],
          ["15 agosto", "Festa dell'Indipendenza", "Controlli e chiusure a Delhi"],
          ["9 ottobre", "Dussehra", "Cortei e falò la sera"],
          ["29 ottobre", "Diwali", "Treni e hotel al completo"],
          ["Metà novembre", "Fiera di Pushkar e Dev Deepawali", "Camere rare a Pushkar e Varanasi"],
        ],
        "Le ricorrenze lunari possono slittare di un giorno. Confrontate le date ufficiali prima di acquistare i voli."
      ),
      "Annotate anche le chiusure settimanali: il Taj Mahal il venerdì, Forte Rosso, Tempio del Loto e Akshardham il lunedì. Spostare il volo di ventiquattr'ore, a volte, salva l'intero programma.",
      "Se il vostro percorso tocca Haridwar o Rishikesh nei primi mesi del 2027, chiedeteci la situazione prima di confermare. Nei giorni dei bagni rituali la zona è quasi irraggiungibile in auto."
    ),
    S("Clima in Rajasthan, sul Gange e in montagna",
      h3("Deserto e città del Rajasthan"),
      "L'aria secca amplifica l'escursione termica. Il **clima del Rajasthan** in dicembre regala 24 gradi a pranzo e meno di 10 di notte. A maggio, Bikaner e Jaisalmer sono tra i posti più roventi del Paese.",
      h3("Pianura del Gange"),
      "Agra, Khajuraho e Varanasi sono più umide. In inverno il sole può sparire per giorni interi dietro una coltre lattiginosa; subito dopo le piogge, invece, i colori sono i più intensi dell'anno.",
      h3("Ai piedi dell'Himalaya"),
      "Rishikesh ha notti fredde da novembre a febbraio e una primavera perfetta. Shimla e Manali vedono la neve tra dicembre e febbraio: bella da guardare, meno da guidare.",
      "Un giro che attraversa tutte e tre le fasce richiede una valigia a cipolla. Le distanze e i forti sono raccontati nella guida al [tour Rajasthan con autista](" + RAJ + ")."
    ),
    { photo: img("uae/friends-rafting-himalayan-river-india", "Rafting su un fiume ai piedi dell'Himalaya", "Tre donne e un uomo con casco e giubbotto di salvataggio su un gommone in un fiume di montagna"), ...S("Quando andare in base a ciò che volete fare",
      ol(
        "**Rafting a Rishikesh:** da fine settembre a giugno; durante il monsone le discese sono sospese.",
        "**Safari a Ranthambore:** da ottobre a giugno, con avvistamenti più facili in aprile e maggio.",
        "**Uccelli migratori a Bharatpur:** da novembre a febbraio.",
        "**Neve a Manali:** da fine dicembre a febbraio.",
        "**Yoga in un ashram:** febbraio e marzo, prenotando con anticipo.",
        "**Fotografia:** ottobre per i colori, gennaio per le atmosfere nella nebbia."
      ),
      "Costruite il viaggio attorno a una sola esperienza irrinunciabile e adattate il resto. Voler combinare neve, deserto e spiaggia nello stesso mese porta soltanto a molte ore in aeroporto.",
      "Per le attività in acqua controllate che la polizza italiana copra gli sport fluviali. Affidatevi a operatori autorizzati, con caschi e giubbotti in buono stato."
    ) },
    S("Con bambini, in coppia o con i genitori: i mesi più adatti",
      table(
        ["Chi viaggia", "Mesi migliori", "Motivo"],
        [
          ["Famiglie con bimbi piccoli", "Novembre e febbraio", "Né afa né gelo mattutino"],
          ["Ragazzi", "Da ottobre a marzo", "Feste, cammelli e attività all'aperto"],
          ["Coppie", "Novembre e febbraio", "Serate in terrazza e luce morbida"],
          ["Persone anziane", "Febbraio e inizio marzo", "Passeggiate senza nebbia né sbalzi"],
          ["Appassionati di fotografia", "Ottobre e marzo", "Aria più trasparente"],
        ]
      ),
      "Con i più piccoli contano la regolarità e il riposo. Meglio due basi con giardino che sei camere diverse. Con genitori in là con gli anni chiedete stanze al piano terra e una Innova Crysta, su cui si sale senza piegarsi.",
      "Gli studenti e gli insegnanti legati al calendario scolastico hanno tre possibilità realistiche: Natale, Pasqua e agosto. La migliore delle tre, per rapporto tra clima e prezzi, è spesso la settimana di Pasqua se cade entro i primi di aprile."
    ),
    S("Come vestirsi in India e cosa mettere in valigia",
      table(
        ["Stagione", "Da portare"],
        [
          ["Ottobre – novembre", "Cotone, una felpa, crema solare, mascherine"],
          ["Dicembre – gennaio", "Piumino leggero, berretto, pigiama caldo"],
          ["Febbraio – marzo", "Strati sottili, un cambio vecchio per Holi"],
          ["Aprile – giugno", "Lino chiaro, cappello, sali reidratanti"],
          ["Luglio – settembre", "Sandali, ombrello, sacche impermeabili, repellente"],
        ]
      ),
      "**Come vestirsi in India** non è solo una questione di gradi. Spalle e ginocchia coperte aprono le porte di templi e moschee e attirano meno sguardi. Uno scialle grande risolve quasi ogni situazione, dall'aria condizionata troppo forte alla visita imprevista di un santuario.",
      "Preferite borse morbide ai trolley rigidi: nel bagagliaio si incastrano meglio. E lasciate spazio libero, perché i tessuti stampati a mano pesano poco e finiscono sempre nella valigia del ritorno."
    ),
    S("Prezzi in India: alta e bassa stagione",
      table(
        ["Voce", "Alta stagione", "Bassa stagione"],
        [
          ["Quando", "Ottobre – marzo, picco a fine dicembre", "Aprile – settembre"],
          ["Hotel storici", "Prezzi pieni, spesso esauriti", "Sconti frequenti"],
          ["Voli dall'Italia", "Più cari a Natale e in agosto", "Più convenienti in maggio e settembre"],
          ["Auto con autista", "₹3.250 al giorno, circa 33 €", "Stessa tariffa"],
        ],
        "Auto: berlina con 250 km al giorno e autista. Pedaggi, parcheggi, tasse e GST a parte."
      ),
      "Le nostre tariffe chilometriche pubblicate restano uguali durante l'anno. A cambiare è la disponibilità: Innova Crysta e minibus finiscono per primi tra novembre e gennaio.",
      "Il risparmio più intelligente è spostare la partenza di pochi giorni. Volare l'8 gennaio e non il 27 dicembre può ridurre insieme biglietto aereo e pernottamenti, senza rinunciare a nulla."
    ),
    S("Auto con autista in India: listino prezzi 2027",
      "Voli e alberghi oscillano con le stagioni, l'**auto con autista in India** no. Potete quindi fissare questa voce del bilancio prima ancora di scegliere il mese. Le due durate in tabella sono quelle che gli italiani ci chiedono più spesso.",
      fleetTable("it", [10, 14], "Prezzo del veicolo completo in ogni mese dell'anno: 250 km al giorno, carburante e autista. Restano fuori pedaggi, soste, tasse statali e GST."),
      "Dieci giorni si adattano al Rajasthan classico, quattordici lasciano spazio anche al deserto o al Gange. D'estate conviene un modello più grande di quello strettamente necessario: con il caldo, avere aria e spazio cambia l'umore del [gruppo](/it-it/viaggi-di-gruppo-india).",
      "Per partenze vicine a **Holi (22 marzo 2027)** o **Diwali (29 ottobre 2027)** chiedete la disponibilità con largo anticipo. I minibus grandi sono pochi e vengono prenotati anche dalle famiglie indiane."
    ),
    S("Kerala e Goa: quando andare nel sud dell'India",
      "Chi cerca il mare deve ribaltare il calendario. **In Kerala** si va da dicembre a marzo, quando i canali sono tranquilli e l'umidità è sopportabile. Giugno e luglio sono i mesi delle piogge più abbondanti, scelti soprattutto da chi segue cure ayurvediche al chiuso.",
      "**A Goa** la stagione balneare va da novembre a marzo. Durante il monsone molti stabilimenti smontano tutto e il bagno è vietato o rischioso per le correnti.",
      "Unire nord e sud è possibile con almeno sedici giorni e un volo interno. L'ordine consigliato è prima il Rajasthan e poi la spiaggia: dopo tante visite, la sabbia si apprezza di più. Noi vi accompagniamo per la parte settentrionale, fino all'aeroporto di Delhi o di Jaipur."
    ),
    S("Zanzare, vaccini e salute secondo la stagione",
      "Le **zanzare** aumentano durante e dopo le piogge, tra luglio e novembre. Possono trasmettere dengue e malaria: maniche lunghe la sera, repellente e camere con zanzariere o aria condizionata sono la difesa di base.",
      "In inverno il problema principale sono raffreddori e bronchiti, aggravati dallo smog. In primavera e in estate la disidratazione arriva senza preavviso, quindi bevete prima di avere sete e usate i sali.",
      ol(
        "Prenotate una visita alla medicina dei viaggi della ASL sei o otto settimane prima.",
        "Chiedete se servono vaccinazioni o profilassi per la vostra stagione e la vostra tappa.",
        "Portate i farmaci abituali con la ricetta.",
        "Verificate che l'assicurazione copra ricovero e rimpatrio."
      ),
      "Queste righe non sostituiscono il parere di un medico. Per gli avvisi aggiornati sul Paese consultate [Viaggiare Sicuri](https://www.viaggiaresicuri.it/find-country/country/IND)."
    ),
    S("Dieci giorni a febbraio: un esempio concreto",
      ol(
        "**Giorno 1:** atterraggio a Delhi e passeggiata nei Lodi Gardens.",
        "**Giorno 2:** quartieri antichi al mattino, museo nel pomeriggio.",
        "**Giorno 3:** strada verso Agra e tramonto sul fiume Yamuna.",
        "**Giorno 4:** Taj Mahal con la prima luce, notte a Jaipur.",
        "**Giorno 5:** forti e laboratori di stampa su stoffa.",
        "**Giorno 6:** volo da Jaipur verso Varanasi, con uno scalo se non c'è il diretto.",
        "**Giorni 7 e 8:** il Gange, i vicoli e Sarnath.",
        "**Giorno 9:** rientro a Delhi e ultimi acquisti.",
        "**Giorno 10:** volo per l'Italia."
      ),
      "Lo stesso programma a maggio chiederebbe due giorni in più e metà delle visite. A gennaio andrebbe rovesciato, lasciando Varanasi all'inizio per non rischiare un volo cancellato a ridosso della partenza.",
      "I ghat, le cerimonie e gli orari sono nella guida su [cosa vedere a Varanasi](" + VAR + ")."
    ),
    S("Quanti giorni stare in India in ogni stagione",
      table(
        ["Stagione", "Durata minima sensata", "Ritmo"],
        [
          ["Fresca, ottobre – marzo", "8 giorni", "Una città ogni due notti"],
          ["Calda, aprile – giugno", "10 giorni", "Pomeriggi liberi, massimo tre basi"],
          ["Piovosa, luglio – settembre", "12 giorni", "Un giorno di margine a settimana"],
        ]
      ),
      "La stagione decide anche la durata. Con il fresco si visita dalla mattina alla sera; con il caldo le ore utili sono quattro o cinque, quindi per vedere le stesse cose serve più tempo. Calcolatelo prima di comprare un biglietto aereo per soli sette giorni a maggio.",
      "Contano pure le ore di luce. A dicembre il sole tramonta verso le cinque e mezza, a giugno dopo le sette. In inverno conviene iniziare presto e cenare presto, in estate spezzare la giornata in due.",
      "Se avete poco tempo in un mese difficile, accorciate la lista delle città e non le notti. Tre luoghi vissuti bene battono sempre sette visti dal finestrino."
    ),
    S("India a marzo o a novembre: quale scegliere?",
      "Sono i due mesi tra cui esitano quasi tutti. **Novembre** offre aria fresca, campagne verdi e feste, ma anche tariffe piene e smog nella capitale. **Marzo** ha giornate più lunghe, giardini fioriti e Holi, con un caldo che cresce ogni settimana.",
      ol(
        "**Deserto e Rajasthan occidentale:** meglio novembre.",
        "**Agra e Varanasi:** meglio la prima metà di marzo.",
        "**Rishikesh e colline:** meglio marzo.",
        "**Bambini o problemi di asma:** meglio marzo.",
        "**Bazar illuminati e dolci tipici:** meglio inizio novembre, subito dopo Diwali."
      ),
      "Per un primo viaggio senza vincoli noi sceglieremmo la fine di febbraio, che unisce i vantaggi di entrambi. Se invece tornate in India per la seconda volta, novembre in Rajasthan è difficile da battere."
    ),
    S("Quando prenotare voli, hotel, visto e auto",
      table(
        ["Quanto prima", "Cosa fare"],
        [
          ["6 mesi", "Scegliere zona e stagione, controllare la scadenza dei passaporti"],
          ["4–5 mesi", "Acquistare i voli per Natale, Pasqua o Diwali"],
          ["3 mesi", "Bloccare gli alberghi storici"],
          ["6–8 settimane", "Visita medica e assicurazione"],
          ["1–2 mesi", "Richiedere l'e-Visa e riservare l'auto"],
          ["72 ore", "Compilare i moduli di arrivo online"],
        ]
      ),
      "Per l'e-Visa l'arrivo deve cadere entro 120 giorni dalla domanda, che va inviata almeno quattro giorni prima. Tariffe stagionali e procedura sono spiegate nella guida al [visto per l'India](" + VISTO + ").",
      "Partite all'ultimo momento? Da aprile a settembre si trova quasi sempre una soluzione in pochi giorni. Tra novembre e febbraio conviene avere un secondo hotel in lista."
    ),
    S("Come organizziamo il viaggio in base alla stagione",
      "Siamo una società di taxi con sede a Delhi e adattiamo gli orari al periodo. In gennaio si parte più tardi per la nebbia, in maggio alle cinque e mezza, durante il monsone controlliamo la strada il giorno precedente.",
      ol(
        "Scriveteci su [WhatsApp](" + WA + ") mese, durata e città che vi interessano.",
        "Vi diciamo con franchezza se una tappa ha senso in quella stagione.",
        "Ricevete un prezzo scritto con chilometri e autista.",
        "Versate il **15%** per fermare il veicolo."
      ),
      "Se le date sono flessibili, indicatene due. Il confronto non costa nulla e spesso fa cambiare idea. Veicoli, tariffe e accoglienza in aeroporto sono nella pagina del [viaggio in India con autista](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Quando andare in India per la prima volta?", "In febbraio o in novembre. Il clima è mite, le strade del nord sono asciutte e si visitano i monumenti anche a metà giornata."),
    Q("Qual è il mese più caldo in India?", "Maggio. A Delhi la massima media è di circa 40 gradi e alcune giornate superano i 44."),
    Q("Quanto costa un'auto con autista in India nel 2027?", "Da 3.250 rupie al giorno per la berlina, circa 33 euro, a 8.500 per il minibus da 26 posti, circa 85 euro. Il prezzo è per veicolo e non cambia con il mese."),
    Q("Quando ci sono i monsoni in India?", "Da inizio giugno nel sud e da fine giugno a fine settembre a Delhi e nel nord, con variazioni di una o due settimane."),
    Q("Si può andare in India ad agosto?", "Sì, scegliendo Rajasthan, Agra e poche tappe. Evitate le strade di montagna e le spiagge."),
    Q("Fa freddo in India a dicembre?", "Di notte sì: a Delhi la minima media è di 8 gradi. Di giorno si arriva a circa 23."),
    Q("Quando si festeggia Holi nel 2027?", "Il 22 marzo 2027. I falò si accendono la sera precedente."),
    Q("Quando è Diwali nel 2027?", "Il 29 ottobre 2027. Prenotate hotel e trasporti con due o tre mesi di anticipo."),
    Q("Qual è il periodo migliore per il Taj Mahal?", "Da febbraio a metà marzo e a fine ottobre. Tra fine dicembre e gennaio la nebbia può nasconderlo fino a metà mattina."),
    Q("Quando conviene andare in India per spendere meno?", "Tra aprile e settembre, esclusa la settimana di Ferragosto per i voli. In inverno i prezzi calano dopo il 6 gennaio."),
    Q("In quali mesi Delhi è più inquinata?", "Tra fine ottobre e gennaio. Chi soffre d'asma dovrebbe limitare la sosta e portare mascherine FFP2."),
    Q("Quando andare in Kerala?", "Da dicembre a marzo. Giugno e luglio sono molto piovosi."),
    Q("Piove tutto il giorno durante il monsone?", "Di solito no. Sono frequenti rovesci forti di un'ora o due, seguiti da schiarite e molta umidità."),
    Q("Quando andare a Varanasi?", "Da ottobre a marzo. Tra luglio e settembre il Gange è alto e le barche possono essere sospese."),
    Q("Le strade sono sicure durante le piogge?", "In pianura di solito sì, con qualche rallentamento. In montagna il rischio di frane è concreto e conviene rimandare."),
    Q("Quanto prima bisogna prenotare un'auto con autista?", "Un mese basta quasi sempre. Per Natale, Diwali e la fiera di Pushkar calcolatene due o tre."),
  ],
}
