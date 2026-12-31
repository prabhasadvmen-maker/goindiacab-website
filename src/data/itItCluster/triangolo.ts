import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { HUB, Q, S, WA, img, type ItPage } from "./shared"

const VISTO = "/it-it/visto-india"
const GRUPPO = "/it-it/viaggi-di-gruppo-india"
const RAJ = "/it-it/tour-rajasthan-con-autista"

// Fares: 250 km per day at the approved rate per km plus ₹500 driver allowance per day, 1 € = ₹99.75.
// Taj Mahal: tajmahal.gov.in. Jaipur tickets: rates from 1 Jan 2026 as reported by local press.
// Delhi pass: Time Out Delhi, 7 Dec 2026. Keywords: Google Keyword Planner, Italy, December 2026.
export const triangolo: ItPage = {
  slug: "triangolo-d-oro-india",
  navTitle: "Triangolo d'Oro in India",
  navNote: "Itinerari tra Delhi, Agra e Jaipur da 3 a 7 giorni, biglietti del Taj Mahal, distanze e prezzi dell'auto",
  metaTitle: "Triangolo d'Oro India 2027: taxi Delhi, Agra, Jaipur",
  metaDescription: "Triangolo d'Oro in India 2027: itinerario di 5 o 7 giorni tra Delhi, Agra e Jaipur, biglietto del Taj Mahal, veicoli e prezzi del taxi con autista.",
  h1: "Triangolo d'Oro India",
  h1Tagline: "Delhi, Agra e Jaipur in taxi",
  h1Stacked: true,
  primaryKeyword: "triangolo d oro india",
  ctaHeading: "Prenotate l'auto per il Triangolo d'Oro",
  intro: "Il **Triangolo d'Oro in India** è il percorso di circa 750 km che unisce **Delhi, Agra e Jaipur**. In cinque giorni si vedono il **Taj Mahal**, il Forte di Agra, Fatehpur Sikri e i palazzi della città rosa. Con un'auto e un autista privato il giro costa **₹16.250, circa 163 €, per tutta la berlina**.",
  quick: {
    q: "Quanti giorni servono per il Triangolo d'Oro in India?",
    a: "**Cinque giorni** sono la durata giusta: uno a Delhi, due ad Agra e due a Jaipur, spostamenti compresi. In tre giorni si vedono solo i monumenti principali, in sette si aggiungono soste e tempo libero. Il **Taj Mahal è chiuso il venerdì**, quindi controllate il calendario prima di fissare le tappe.",
  },
  hero: img("uae/visitor-reflecting-pool-taj-mahal-agra", "Il Taj Mahal ad Agra, cuore del Triangolo d'Oro", "Viaggiatrice con occhiali da sole accanto alla vasca davanti al Taj Mahal ad Agra"),
  sections: [
    S("Triangolo d'Oro India: mappa, distanze e tempi",
      "Sulla **mappa** le tre città formano un triangolo quasi regolare nel nord del Paese. Delhi è in alto, Agra in basso a destra e Jaipur in basso a sinistra. Da qui viene il nome, che nulla ha a che fare con il Triangolo d'Oro tra Thailandia, Laos e Myanmar.",
      table(
        ["Tratta", "Distanza", "Tempo in auto"],
        [
          ["Aeroporto di Delhi – centro", "15–20 km", "45–75 minuti"],
          ["Delhi – Agra", "230 km", "3 ore e mezza – 4 ore"],
          ["Agra – Fatehpur Sikri", "40 km", "1 ora"],
          ["Agra – Jaipur", "240 km", "5–6 ore con una sosta"],
          ["Jaipur – Delhi", "280 km", "5–6 ore"],
        ],
        "Tempi indicativi, fuori dalle ore di punta."
      ),
      "Il giro si può fare in entrambi i sensi. Di solito consigliamo prima Agra e poi Jaipur, perché così il Taj Mahal arriva quando siete ancora riposati. Se però il giorno previsto ad Agra cade di venerdì, basta invertire l'ordine."
    ),
    S("Triangolo d'Oro India: itinerario di 5 giorni",
      h3("Giorno 1: arrivo a Delhi"),
      "Trasferimento in hotel, doccia e un pomeriggio leggero. La Tomba di Humayun è perfetta per iniziare: giardini, silenzio e nessuna folla da affrontare con il fuso orario addosso.",
      h3("Giorno 2: Vecchia Delhi e strada per Agra"),
      "Al mattino moschea, mercato delle spezie e giro in risciò. Si parte dopo pranzo e si arriva ad Agra verso sera.",
      h3("Giorno 3: Taj Mahal e Forte di Agra"),
      "Sveglia prima dell'alba. Dopo la visita, colazione in hotel, poi il forte e, al tramonto, i giardini di Mehtab Bagh sull'altra riva del fiume.",
      h3("Giorno 4: Fatehpur Sikri e Jaipur"),
      "Sosta nella città fantasma di Akbar e arrivo a Jaipur nel pomeriggio. La sera è libera per un bazar o per una cena in terrazza.",
      h3("Giorno 5: Jaipur e rientro a Delhi"),
      "Forte Amber all'apertura, City Palace, pranzo e partenza. Se avete un volo di notte lasciate Jaipur **al massimo alle 14**: tra strada, traffico e controlli serve un buon margine.",
      "Questo **itinerario del Triangolo d'Oro** prevede una notte a Delhi, due ad Agra e una a Jaipur. Altre idee per la capitale sono nella guida su [cosa vedere a Delhi](/it-it/delhi-cosa-vedere). Chi preferisce i bazar ai monumenti può togliere una notte ad Agra e aggiungerla a Jaipur."
    ),
    S("Tour di 3, 4, 6 o 7 giorni: Delhi, Agra e Jaipur",
      table(
        ["Durata", "Notti", "Cosa si vede", "Per chi"],
        [
          ["3 giorni", "Agra 1, Jaipur 1", "Taj Mahal, Forte Amber, poco di Delhi", "Scalo o viaggio di lavoro"],
          ["4 giorni", "Agra 1, Jaipur 2", "I monumenti principali", "Ponte lungo"],
          ["5 giorni", "Delhi 1, Agra 2, Jaipur 1", "Tutto l'essenziale", "Primo viaggio"],
          ["6 giorni", "Delhi 2, Agra 1, Jaipur 2", "L'essenziale più tempo libero", "Famiglie"],
          ["7 giorni", "Delhi 2, Agra 2, Jaipur 2", "Tutto, con soste lungo la strada", "Chi non ama correre"],
        ]
      ),
      "Per vedere **l'India in una settimana** la versione da sette giorni è la migliore. Avete il tempo di fermarvi al pozzo di Chand Baori, di dormire una mattina e di rimediare a un volo in ritardo.",
      "Il **tour Delhi, Agra e Jaipur** di tre giorni è possibile, ma significa passare in auto quasi metà delle ore di luce. Lo sconsigliamo con bambini piccoli o subito dopo il volo dall'Italia.",
      "Avete più di dieci giorni? Non allungate il triangolo: aggiungete un'altra zona. Le idee migliori sono più avanti in questa pagina."
    ),
    S("Tour Triangolo d'Oro India: prezzi 2027 dell'auto con autista",
      fleetTable("it", [3, 5, 6], "Prezzo per veicolo, con 250 km al giorno e autista. Cambio usato: 1 € = ₹99,75."),
      "Una coppia spende quindi circa **81 € a testa** per cinque giorni di auto. In quattro con la Innova Crysta si scende a 56 €. Il giro completo è di circa 750 km, molto sotto il limite incluso, quindi c'è spazio per tutte le visite in città.",
      "Restano da aggiungere i pedaggi, i parcheggi, le tasse d'ingresso negli Stati e la GST. L'autostrada tra Delhi e Agra è a pagamento: gli importi aggiornati sono nella pagina sui [pedaggi Delhi–Agra](/delhi-to-agra-toll-charges).",
      "Attenzione alle offerte «tutto compreso» a prezzi bassissimi. Spesso il guadagno arriva dalle commissioni dei negozi, e le ore che risparmiate in denaro le passate in un magazzino di tappeti."
    ),
    { photo: img("uae/friends-cycle-rickshaw-old-delhi-street", "In risciò nella Vecchia Delhi", "Quattro amiche sorridenti attorno a un risciò a pedali in una strada affollata di Delhi"), ...S("Cosa vedere a Delhi in un giorno",
      "**Cosa vedere a Delhi** se avete un solo giorno? Dividetelo in due. La mattina dedicatela alla **Vecchia Delhi**, il pomeriggio alla parte sud, più verde e ordinata.",
      ol(
        "**Jama Masjid:** la grande moschea di Shah Jahan. Spalle e gambe coperte, scarpe fuori.",
        "**Chandni Chowk in risciò:** mezz'ora tra vicoli di stoffe e gioielli. Concordate il prezzo prima di salire.",
        "**Khari Baoli:** il mercato delle spezie, dove il peperoncino fa starnutire chiunque.",
        "**Tomba di Humayun:** il mausoleo che ha preparato la strada al Taj Mahal.",
        "**Qutub Minar:** una torre di oltre 70 metri, bellissima con la luce del pomeriggio.",
        "**India Gate:** la sera, quando arrivano le famiglie e i venditori di gelati."
      ),
      "Il **Forte Rosso di Delhi** è chiuso il lunedì, come il Tempio del Loto. In quel giorno sostituitelo con il tempio sikh Bangla Sahib, sempre aperto e con una cucina che offre pasti a tutti.",
      "Una nota utile: secondo Time Out Delhi, fino al 21 marzo 2027 un pass della India Biennale permette di visitare undici monumenti della città, tra cui Forte Rosso, Qutub Minar e Tomba di Humayun, con ₹100 per un giorno o ₹200 per tre."
    ) },
    { photo: img("uae/visitors-humayuns-tomb-delhi", "Alla Tomba di Humayun, Delhi", "Sei viaggiatori accanto alla fontana davanti alla Tomba di Humayun a Delhi"), ...S("Nuova Delhi: cosa vedere con due giorni",
      "Con una giornata in più **Nuova Delhi** cambia faccia. Potete lasciare la fretta e seguire i quartieri, non soltanto i monumenti.",
      "Iniziate dalla **Tomba di Humayun**, quella della foto. Fu costruita nel Cinquecento per il secondo imperatore moghul, e la pianta con giardino diviso in quattro parti tornerà ad Agra in forma ancora più grande. A pochi minuti ci sono i **Lodi Gardens**, dove i cittadini fanno yoga tra le tombe antiche.",
      "Nel pomeriggio provate **Mehrauli**, accanto al Qutub Minar: un parco archeologico quasi vuoto, pozzi a gradini e bar moderni. Chi ama l'arte può scegliere il Museo Nazionale; chi vuole fare acquisti a prezzo fisso, il mercato di Dilli Haat.",
      "Delhi è enorme. Non mettete nello stesso pomeriggio due luoghi ai lati opposti della città, perché un'ora di traffico è normale. L'autista vi suggerisce l'ordine più sensato, voi decidete cosa tenere."
    ) },
    S("Da Delhi ad Agra: auto, treno o autobus",
      table(
        ["Mezzo", "Durata", "Quando conviene"],
        [
          ["Auto con autista", "3 ore e mezza – 4 ore, porta a porta", "Con valigie o se proseguite per Jaipur"],
          ["Treno veloce", "Circa 1 ora e 40 – 2 ore, più i trasferimenti", "Per andare solo ad Agra"],
          ["Autobus", "4–5 ore", "Con un budget molto ridotto"],
        ],
        "La distanza tra Delhi e Agra è di circa 230 km."
      ),
      "Il **treno Delhi–Agra** è rapido e comodo, ma va prenotato con anticipo e lascia fuori Fatehpur Sikri. Inoltre dovete trovare un mezzo in stazione, con i bagagli e i procacciatori intorno.",
      "Per **andare da Delhi ad Agra** in auto si usa la Yamuna Expressway, una strada a pedaggio larga e scorrevole. Ci sono aree di servizio con bagni e ristoranti. In inverno la nebbia può essere fitta: in quei giorni è meglio partire dopo le nove.",
      "Atterrate al mattino e volete andare subito ad Agra? È possibile, senza entrare in città. I dettagli sono nella pagina [aeroporto di Delhi–Agra](/delhi-airport-to-agra-taxi). Se il volo arriva dopo le 20, dormite a Delhi."
    ),
    { photo: img("fr/voyageuse-robe-rouge-taj-mahal", "Un momento di calma davanti al Taj Mahal", "Viaggiatrice con capelli rossi ricci e vestito rosso seduta di spalle davanti al Taj Mahal"), ...S("Dove si trova il Taj Mahal e come visitarlo",
      "Il **Taj Mahal si trova ad Agra**, nello Stato dell'Uttar Pradesh, sulla riva del fiume Yamuna. Da Delhi sono circa 230 km verso sud-est, da Jaipur circa 240 verso est.",
      "La visita dura da due a tre ore. Le auto si fermano a distanza, per proteggere il marmo dallo smog, e l'ultimo tratto si fa a piedi o con una navetta elettrica. L'autista resta al parcheggio con i bagagli.",
      ol(
        "Comprate il biglietto online la sera prima.",
        "Portate il passaporto originale, il telefono e una bottiglietta d'acqua.",
        "Lasciate in auto cibo, sigarette, accendini, treppiedi e zaini grandi.",
        "Preparatevi a due file separate, una per gli uomini e una per le donne.",
        "Per il mausoleo servono copriscarpe, di solito inclusi per gli stranieri."
      ),
      "Un trucco semplice: quasi tutti si fermano subito davanti alla vasca. Camminate invece dritti verso il mausoleo e tenete le foto per dopo. Guadagnate venti minuti di quiete, che ad Agra valgono molto.",
      "**L'interno del Taj Mahal** è piccolo e scuro. Vedrete i cenotafi di Mumtaz Mahal e Shah Jahan dietro una grata di marmo traforato; le tombe vere sono al piano inferiore, non visitabile. Dentro non si fotografa."
    ) },
    S("Taj Mahal: biglietti, prezzo e orari",
      table(
        ["Voce", "Informazione"],
        [
          ["Biglietto per stranieri", "₹1.100, circa 11 €"],
          ["Ingresso al mausoleo", "₹200 in più, circa 2 €"],
          ["Bambini sotto i 15 anni", "Gratis"],
          ["Apertura", "Mezz'ora prima dell'alba"],
          ["Chiusura", "Mezz'ora prima del tramonto"],
          ["Giorno di chiusura", "Venerdì"],
        ],
        "Fonte: sito ufficiale del Taj Mahal. Ricontrollate prezzo e orari prima della visita."
      ),
      "I **biglietti del Taj Mahal** si comprano online o alle casse vicino agli ingressi est e ovest. Usate solo il sito ufficiale: su internet ci sono copie molto simili che aggiungono commissioni. Il nome deve corrispondere a quello del passaporto.",
      "Il biglietto acquistato online evita la fila alla cassa, non quella dei controlli. Il **Taj Mahal all'alba** resta la scelta migliore per il fresco e per la luce. In dicembre e gennaio, però, la foschia può nascondere la cupola fino a metà mattina: in quel periodo il primo pomeriggio è spesso più sicuro.",
      "Intorno alla luna piena sono previste anche visite serali con posti limitati e un biglietto separato. Vanno richieste in anticipo e non sostituiscono la visita di giorno, perché si osserva il monumento da lontano."
    ),
    S("Storia del Taj Mahal in breve",
      "La **storia del Taj Mahal** comincia nel 1631. L'imperatore moghul **Shah Jahan** perse la moglie Mumtaz Mahal durante la nascita del loro quattordicesimo figlio e decise di costruirle una tomba senza eguali.",
      "I lavori del mausoleo durarono più di un decennio, quelli del complesso circa vent'anni. Vi presero parte migliaia di artigiani. Il marmo bianco arrivò dal Rajasthan, mentre le pietre incastonate vennero da molte regioni dell'Asia.",
      "Guardate da vicino i fiori sulle pareti: non sono dipinti. Ogni petalo è una scheggia di pietra dura tagliata e inserita nel marmo. La tecnica ricorda il commesso fiorentino, e gli studiosi discutono da tempo di possibili contatti tra le due tradizioni.",
      "La fine della storia è amara. Shah Jahan fu deposto dal figlio **Aurangzeb** e passò gli ultimi anni nel Forte di Agra, da dove poteva vedere il Taj Mahal. Oggi riposa accanto a Mumtaz, ed è la sua tomba l'unico elemento che rompe la perfetta simmetria dell'edificio."
    ),
    { photo: img("uae/travellers-group-agra-fort-gate", "Davanti all'ingresso del Forte di Agra", "Gruppo di viaggiatrici e un viaggiatore davanti alle mura di arenaria rossa del Forte di Agra"), ...S("Forte di Agra: il Forte Rosso da non saltare",
      "Il **Forte di Agra** è una città dentro le mura, a circa due chilometri e mezzo dal Taj Mahal. Molti lo chiamano anche **Forte Rosso di Agra**, per la pietra arenaria, ma non va confuso con quello di Delhi.",
      "Si entra dalla porta di Amar Singh, alle spalle del gruppo nella foto, e si sale lungo una rampa pensata per rallentare gli elefanti nemici. In alto lo stile cambia: ai cortili rossi di Akbar seguono i padiglioni bianchi di Shah Jahan.",
      ol(
        "**Jahangiri Mahal:** il palazzo più antico, con decorazioni scolpite nella pietra.",
        "**Khas Mahal:** le stanze di marmo affacciate sul fiume.",
        "**Musamman Burj:** la torre ottagonale legata alla prigionia di Shah Jahan.",
        "**Diwan-i-Am:** la sala in cui l'imperatore ascoltava i sudditi."
      ),
      "Prevedete un'ora e mezza e il biglietto per stranieri da **₹650**, circa 7 €. Con aria limpida si vede il Taj Mahal oltre l'ansa del fiume. Se la mattina siete stati lì, la vista dal forte chiude bene il racconto."
    ) },
    S("Cosa vedere ad Agra oltre al Taj Mahal",
      "Tanti viaggiatori arrivano ad **Agra**, vedono il Taj Mahal e ripartono. È un peccato, perché con una giornata intera la città offre molto di più:",
      ol(
        "**Itimad-ud-Daulah:** detto «piccolo Taj», è un mausoleo delicato e poco affollato.",
        "**Mehtab Bagh:** giardini di fronte al retro del Taj Mahal, ideali al tramonto.",
        "**Kinari Bazar:** vicoli stretti con stoffe, spezie e bracciali.",
        "**Sikandra:** la tomba dell'imperatore Akbar, con cervi e antilopi nel parco.",
        "**Petha:** il dolce locale di zucca bianca, da provare in una pasticceria affollata."
      ),
      "Una **giornata tipo**: Taj Mahal all'alba, colazione, forte alle undici, pranzo e riposo, piccolo Taj alle quattro, Mehtab Bagh per finire. In questo ordine si evitano le ore più calde e i pullman.",
      "In città sentirete spesso l'invito a visitare un laboratorio di marmo. Alcuni sono seri, ma non siete obbligati. Ditelo prima all'autista e la questione si chiude lì."
    ),
    { photo: img("fr/selfie-panch-mahal-fatehpur-sikri", "Selfie davanti al Panch Mahal", "Una guida e due giovani viaggiatori fanno un selfie davanti al Panch Mahal di Fatehpur Sikri"), ...S("Fatehpur Sikri: la sosta tra Agra e Jaipur",
      "**Fatehpur Sikri** fu la capitale dell'imperatore Akbar per poco più di dieci anni, nel Cinquecento. Poi la corte se ne andò e la città rimase intatta, con palazzi, cortili e vasche senza più abitanti. Dista circa 40 km da Agra, in direzione di Jaipur.",
      "Le aree sono due. La parte dei palazzi richiede il biglietto, **₹610 per gli stranieri**. Qui si trova il **Panch Mahal**, un padiglione a cinque piani che si restringono verso l'alto. La grande moschea, invece, è un luogo di culto a ingresso libero.",
      "Alla moschea si accede dalla **Buland Darwaza**, una porta monumentale alta oltre cinquanta metri. Nel cortile c'è la tomba bianca di Salim Chishti: i fedeli legano un filo alla grata ed esprimono un desiderio.",
      "Nel parcheggio si avvicinano molte finte guide. Chiedete il tesserino ufficiale, fissate il compenso e non accettate «visite gratuite». Due ore sono sufficienti."
    ) },
    S("Da Agra a Jaipur passando per Chand Baori",
      "La strada **Agra–Jaipur** attraversa campi di senape, piccoli paesi e fornaci di mattoni. Dopo Fatehpur Sikri c'è un'altra sosta che merita: **Chand Baori**, ad Abhaneri.",
      "È uno dei pozzi a gradini più grandi dell'India, con circa **3.500 gradini** disposti in un disegno geometrico che scende per tredici livelli. Fu costruito più di mille anni fa per conservare l'acqua e offrire ombra. Oggi si guarda dall'alto, dietro una ringhiera.",
      "La deviazione aggiunge circa un'ora, visita compresa. Fatehpur Sikri e Chand Baori nello stesso giorno sono fattibili se lasciate Agra **entro le otto**. In caso contrario scegliete: la prima per la storia, il secondo per la fotografia.",
      "Per pranzo chiedete all'autista un ristorante semplice con cucina espressa. Evitate i grandi locali per pullman, dove si paga di più e si mangia peggio."
    ),
    { photo: img("uae/couple-peacock-gate-city-palace-jaipur", "La Porta dei Pavoni nel City Palace di Jaipur", "Un ragazzo con maglietta ocra e una ragazza con vestito blu davanti alla Porta dei Pavoni a Jaipur"), ...S("Jaipur: cosa vedere in due giorni",
      "**Jaipur** è l'ultimo vertice del triangolo e la porta del Rajasthan. Dopo il marmo di Agra colpisce per il colore, i mercati e i palazzi ancora legati alla famiglia reale.",
      h3("Primo giorno"),
      "Cominciate dal **City Palace**. Nel cortile Pritam Niwas ci sono quattro porte dedicate alle stagioni: quella dei pavoni, nella foto, è la più fotografata. Accanto si trova il **Jantar Mantar**, l'osservatorio con la meridiana gigante. Chiudete con una passeggiata nei bazar.",
      h3("Secondo giorno"),
      "Dedicate la mattina al Forte Amber e il pomeriggio a un ritmo più lento: un museo, un laboratorio di stampa su stoffa o la piscina dell'hotel. Al tramonto salite a Nahargarh, da cui si vede tutta la città.",
      "Chi resta una sola notte dovrebbe scegliere Amber e City Palace, lasciando il resto a un altro viaggio. Per i trasferimenti diretti c'è la pagina [Delhi–Jaipur](/delhi-to-jaipur-cab)."
    ) },
    { photo: img("uae/two-visitors-below-amber-fort-jaipur", "Sotto le mura del Forte Amber, Jaipur", "Due viaggiatrici con occhiali da sole davanti alle mura dorate del Forte Amber a Jaipur"), ...S("Forte Amber a Jaipur: come visitarlo bene",
      "Il **Forte Amber** fu la residenza dei sovrani prima della nascita di Jaipur. Da fuori sembra una fortezza severa, dentro è un palazzo raffinato con giardini, sale di specchi e corridoi segreti.",
      "La sala più famosa è lo **Sheesh Mahal**. Migliaia di piccoli specchi coprono pareti e soffitto: con una sola candela, raccontano, sembrava di stare sotto le stelle. Cercate poi il passaggio coperto che portava al vicino forte di Jaigarh.",
      "Andate all'apertura e calcolate due ore e mezza. Il biglietto per stranieri è di **₹1.000** secondo le tariffe 2026 riportate dalla stampa locale. Salite a piedi o in jeep; noi non organizziamo la salita in groppa agli elefanti.",
      "Al ritorno fermatevi cinque minuti davanti al **Jal Mahal**, il palazzo che sembra galleggiare sul lago. Non si visita, ma dalla passeggiata la foto è facile e gratuita."
    ) },
    { photo: img("fr/amies-hawa-mahal-jaipur", "Il Palazzo dei Venti a Jaipur", "Cinque viaggiatrici in fila davanti alla facciata rosa del Palazzo dei Venti a Jaipur"), ...S("Palazzo dei Venti: la facciata più famosa di Jaipur",
      "Il **Palazzo dei Venti**, in hindi **Hawa Mahal**, è più una quinta teatrale che un palazzo. Fu costruito nel 1799 per permettere alle donne della corte di osservare feste e processioni restando nascoste.",
      "L'aria che passa dalle centinaia di finestrelle rinfresca gli ambienti, e da questo effetto nasce il nome. La luce migliore arriva al mattino, tra le sette e le nove. Per una foto dall'alto ci sono diversi caffè sull'altro lato della strada: basta ordinare qualcosa.",
      "L'entrata è sul retro e il biglietto per stranieri costa **₹600**, circa 6 €. Se avete poco tempo potete limitarvi alla facciata, che si vede dalla strada senza pagare.",
      "Attraversate con prudenza. Il traffico non si ferma per i turisti, e il punto panoramico è proprio accanto a un incrocio molto trafficato."
    ) },
    { photo: img("uae/couple-shopping-indian-bazaar", "In un bazar indiano", "Coppia sorridente tra bancarelle rosse di collane, bracciali e specchi in un bazar indiano"), ...S("Shopping nei bazar: cosa comprare e quanto trattare",
      "I **bazar** sono parte del viaggio, anche per chi non compra nulla. Colori, voci e odori raccontano la vita quotidiana meglio di molti musei.",
      ol(
        "**Delhi:** spezie, tè, scialli e artigianato da tutta l'India.",
        "**Agra:** piccoli oggetti in marmo intarsiato e pelletteria.",
        "**Jaipur:** cotoni stampati a mano, gioielli in argento e ceramica blu."
      ),
      "Una regola pratica: chiedete il prezzo, sorridete, offrite circa la metà e fermatevi dove vi sembra giusto. Se il venditore vi richiama mentre andate via, il margine c'era ancora. Per differenze di pochi centesimi, invece, lasciate stare.",
      "Fate attenzione a chi vende **pietre preziose** promettendo un guadagno in Italia, ai tappeti da spedire senza ricevuta e al «cashmere» a prezzo da mercatino. Per gli acquisti importanti chiedete una fattura e pagate con carta."
    ) },
    S("Quando fare il Triangolo d'Oro: mese per mese",
      table(
        ["Periodo", "Temperature a Delhi", "Cosa aspettarsi"],
        [
          ["Ottobre e novembre", "Da 13 a 33 °C", "Tempo stabile, aria di Delhi a volte pessima"],
          ["Dicembre e gennaio", "Da 8 a 23 °C", "Freddo al mattino, nebbia possibile"],
          ["Febbraio e marzo", "Da 11 a 30 °C", "Il periodo che preferiamo"],
          ["Da aprile a giugno", "Da 21 a 40 °C", "Visite solo all'alba e verso sera"],
          ["Da luglio a settembre", "Da 24 a 36 °C", "Umidità, temporali e meno turisti"],
        ],
        "Medie arrotondate delle minime e delle massime."
      ),
      "Il momento migliore va da **metà febbraio a metà marzo**: giornate luminose, poca nebbia e giardini fioriti. Nel 2027 il festival di **Holi** cade il 22 marzo; se vi piace l'idea dei colori, organizzate quel giorno in hotel o con persone fidate, non nelle strade affollate.",
      "Il confronto completo tra i mesi è in [quando andare in India](/it-it/quando-andare-in-india). In novembre l'aria di Delhi può irritare occhi e gola. Chi soffre d'asma dovrebbe ridurre la sosta in città a una notte e passare più tempo tra Agra e Jaipur.",
      "Tra Natale e l'Epifania gli hotel di Jaipur sono pieni e costosi. Se potete viaggiare soltanto in quei giorni, prenotate entro settembre."
    ),
    S("Quanto costa il Triangolo d'Oro per due persone",
      table(
        ["Spesa", "5 giorni, due persone"],
        [
          ["Berlina con autista", "163 €"],
          ["Quattro notti in hotel a 60 €", "240 €"],
          ["Pasti, 18 € a testa al giorno", "180 €"],
          ["Biglietti dei monumenti", "circa 90 €"],
          ["Due guide locali, Agra e Jaipur", "circa 50 €"],
          ["Tuk-tuk, mance e piccole spese", "circa 50 €"],
          ["Totale senza voli", "circa 773 €"],
        ],
        "Stima nostra. Pedaggi, parcheggi, tasse e GST si aggiungono e sono indicati nel preventivo."
      ),
      "Sono circa **387 € a persona**, volo escluso. In tre o quattro la quota dell'auto si riduce, mentre pasti e biglietti restano uguali.",
      "Dove risparmiare senza rovinarsi il viaggio? Sugli hotel di Delhi, che servono quasi solo per dormire. Dove spendere un po' di più? Per la notte di Jaipur, in una vecchia residenza con cortile, e per una buona guida al Taj Mahal."
    ),
    S("Guida locale o visita libera nel Triangolo d'Oro?",
      "L'autista vi accompagna da una città all'altra, ma **non entra nei monumenti** e non sostituisce una guida. Le due figure hanno licenze e mestieri diversi.",
      "Una guida è molto utile al Taj Mahal, a Fatehpur Sikri e ad Amber, dove i dettagli passano inosservati. È meno necessaria al Palazzo dei Venti, nei giardini e nei bazar.",
      ol(
        "Chiedete il tesserino con foto rilasciato dal Ministero del Turismo.",
        "Concordate prezzo, durata e lingua prima di entrare.",
        "Specificate che non volete negozi alla fine del giro.",
        "Per una guida che parla **italiano** muovetevi almeno tre settimane prima."
      ),
      "I nostri autisti parlano hindi e un inglese semplice. Una app di traduzione risolve quasi tutto, e per i problemi più complicati potete scriverci direttamente in italiano: rispondiamo in inglese o con una traduzione."
    ),
    S("Dove dormire a Delhi, Agra e Jaipur",
      h3("Delhi"),
      "**Aerocity** è comoda se arrivate tardi o ripartite presto. Per visitare la città sono migliori Connaught Place e i quartieri del sud. Nella zona di Paharganj scegliete con cura, leggendo recensioni recenti.",
      h3("Agra"),
      "Cercate un hotel vicino alla **porta est** del Taj Mahal, così al mattino bastano pochi minuti. La «vista Taj» può essere un puntino lontano: guardate le foto scattate dagli ospiti.",
      h3("Jaipur"),
      "**Bani Park** e Civil Lines hanno case storiche trasformate in hotel, con giardino e prezzi ragionevoli. Dentro le mura c'è più atmosfera, ma anche più rumore.",
      "Verificate che la struttura abbia un posto auto. Per chi guida la sistemazione è già coperta dall'indennità giornaliera, quindi non dovete prenotare una stanza in più."
    ),
    S("Truffe comuni a Delhi, Agra e Jaipur",
      ol(
        "**«Il vostro hotel è chiuso.»** Telefonate voi alla struttura, con il numero della conferma.",
        "**«Oggi il Taj Mahal non apre.»** È chiuso solo il venerdì, salvo visite di Stato.",
        "**«Ufficio turistico ufficiale.»** Quelli veri non mandano nessuno a cercarvi per strada.",
        "**Tuk-tuk a dieci rupie.** Il giro passa per tre negozi prima della vostra meta.",
        "**Foto con serpenti o scimmie.** Evitatele: gli animali soffrono e il prezzo cambia dopo lo scatto.",
        "**Monete da scambiare.** Chi chiede euro «per collezione» di solito vuole altro."
      ),
      "Nessuno di questi trucchi è pericoloso, ma stancano. Un «no, grazie» detto senza fermarsi è la risposta migliore.",
      "Se un autista vi porta in un negozio che non avete chiesto, rifiutate e avvisateci lo stesso giorno. Per la situazione generale del Paese leggete gli avvisi di [Viaggiare Sicuri](https://www.viaggiaresicuri.it/find-country/country/IND)."
    ),
    { photo: img("my/two-friends-clock-tower-haridwar", "Sera ad Har Ki Pauri, Haridwar", "Due amiche davanti alla torre dell'orologio dorata di Haridwar al tramonto"), ...S("Haridwar e Rishikesh dopo il Triangolo d'Oro",
      "Dopo sultani e maharaja, il Gange mostra un'India diversa. **Haridwar** si trova a circa 220 km a nord di Delhi ed è una delle città più sacre per gli indù. Per arrivarci in auto servono da quattro a cinque ore.",
      "Ogni sera, sul ghat di **Har Ki Pauri**, si celebra l'**aarti**: lampade a olio, canti e piccole barche di fiori affidate alla corrente. Arrivate un'ora prima, custodite bene le scarpe e ignorate chi pretende offerte fisse. Accanto alla torre dell'orologio, quella della foto, è facile darsi appuntamento.",
      "**Rishikesh** è a circa 25 km da Haridwar. È la città dello yoga, dei ponti sospesi e del rafting, con un'aria più fresca e ritmi lenti. Haridwar e Rishikesh sono vegetariane e quasi del tutto senza alcolici.",
      "Aggiungete **due o tre notti** al vostro itinerario, meglio se tra ottobre e aprile. Nel 2027, dal 14 gennaio al 20 aprile, Haridwar ospita l'Ardh Kumbh Mela: nei giorni dei bagni principali le strade vengono chiuse. Tragitto e soste sono descritti nella pagina [Delhi–Rishikesh](/delhi-to-rishikesh-cab)."
    ) },
    { photo: img("uae/visitor-with-decorated-camel-rajasthan", "Un cammello bardato a festa in Rajasthan", "Uomo sorridente con camicia bianca accanto a un cammello con collari colorati e carretti blu"), ...S("Dal Triangolo d'Oro al Rajasthan: Pushkar e oltre",
      "Da Jaipur basta poco per entrare nel Rajasthan più autentico. **Pushkar** è a circa 145 km, tre ore di strada: un lago sacro, templi, colline e carretti trainati dai cammelli, come quello della foto.",
      "Con due giorni in più potete dormire a Pushkar e tornare a Delhi senza fretta. Per il Gange leggete invece [cosa vedere a Varanasi](/it-it/varanasi-cosa-vedere). Con cinque giorni in più raggiungete anche **Jodhpur e Udaipur**; con otto, arrivate fino al deserto di Jaisalmer.",
      "Tappe, chilometri e costi sono nella guida al [tour Rajasthan con autista](" + RAJ + "). Il consiglio è di decidere prima della partenza, perché gli hotel migliori di Udaipur e Jaisalmer si esauriscono in fretta.",
      "Un giro sul carretto a Pushkar dura in genere un'ora. Fissate il prezzo prima e scegliete un animale in buona salute, senza ferite sotto le corde."
    ) },
    S("Triangolo d'Oro in famiglia, in coppia o in gruppo",
      h3("Con bambini"),
      "Un solo monumento al giorno, una piscina e un giro in risciò: funziona quasi sempre. Il racconto dell'imperatore prigioniero rende interessante anche il forte. Portate un rialzo da casa, perché in India i seggiolini sono rari.",
      h3("In coppia"),
      "Fermatevi due notti ad Agra: Taj Mahal all'alba da un lato, tramonto dall'altra riva. A Jaipur prenotate una cena su una terrazza con vista sui forti illuminati.",
      h3("In gruppo"),
      "Da sei persone con valigie in su conviene un minibus. La guida ai [viaggi di gruppo in India](" + GRUPPO + ") mostra il costo a testa e i posti realmente utili per ogni modello.",
      h3("Con persone anziane"),
      "Al Taj Mahal è possibile chiedere una sedia a rotelle all'ingresso. Ad Amber fatevi portare in jeep fino al cortile. Una pausa di due ore dopo pranzo cambia la giornata."
    ),
    S("Cosa mangiare a Delhi, Agra e Jaipur",
      table(
        ["Città", "Da assaggiare", "Piccante"],
        [
          ["Delhi", "Butter chicken, chole bhature, paratha ripieni", "Medio"],
          ["Agra", "Petha, bedai a colazione, kebab moghul", "Medio-alto"],
          ["Jaipur", "Kachori, dal baati churma, lassi nel bicchiere di terracotta", "Alto"],
        ]
      ),
      "Il primo giorno restate sul semplice: riso, lenticchie, pane caldo. Il cibo di strada viene dopo, dove la fila è lunga e tutto si cuoce davanti a voi. Niente insalate crude né ghiaccio nei locali piccoli.",
      "I vegetariani hanno scelta ovunque. Per i **celiaci** è più complicato: riso e lenticchie vanno bene, ma le contaminazioni sono frequenti. Portate un foglio in inglese o in hindi con la spiegazione.",
      "E il caffè? Quello espresso si trova nei locali moderni delle grandi città. Altrove lasciatevi conquistare dal **chai**, bollente, dolce e speziato: costa pochi centesimi e accompagna ogni sosta."
    ),
    S("Documenti, soldi e valigia per il Triangolo d'Oro",
      ol(
        "**Visto:** richiedete l'e-Visa con anticipo. Costi e procedura sono nella guida al [visto per l'India](" + VISTO + ").",
        "**Contanti:** cambiate una piccola somma in aeroporto e prelevate in città. Banconote da ₹100 e ₹200 sono le più utili.",
        "**Telefono:** una eSIM attivata prima di partire evita la ricerca del Wi-Fi all'arrivo.",
        "**Prese:** la tensione è 230 volt; portate un adattatore universale.",
        "**Abbigliamento:** strati leggeri, un foulard e scarpe facili da togliere.",
        "**Farmacia:** crema solare, disinfettante per le mani e i medicinali consigliati dal medico."
      ),
      "Conservate una copia del passaporto e dei biglietti sul telefono e una via e-mail. In auto tenete a portata di mano solo l'essenziale, così a ogni sosta non dovete aprire le valigie."
    ),
    S("Come prenotare il Triangolo d'Oro con autista",
      ol(
        "Scriveteci su [WhatsApp](" + WA + ") date, numero del volo, viaggiatori e valigie.",
        "Controlliamo che la visita al Taj Mahal non cada di venerdì.",
        "Vi inviamo un preventivo scritto in rupie, con chilometri, pedaggi e tasse separati.",
        "Un acconto del **15%** blocca l'auto.",
        "Prima dell'arrivo ricevete nome, telefono e targa dell'autista."
      ),
      "Esempio di messaggio: «Siamo in 2, atterriamo a Delhi il 20 febbraio alle 7, cinque giorni, Agra e Jaipur, due valigie grandi». Con queste informazioni il preventivo è preciso.",
      "**Go India Cab** è una società di taxi di Delhi: fornisce il veicolo e chi lo guida. Hotel, biglietti e guide li scegliete voi. L'accoglienza in aeroporto e le tariffe complete sono nella pagina sul [viaggio in India con autista](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Che cos'è il Triangolo d'Oro in India?", "È il percorso di circa 750 km tra Delhi, Agra e Jaipur, nel nord del Paese. Comprende il Taj Mahal, forti moghul e i palazzi del Rajasthan."),
    Q("Quanti giorni ci vogliono per il Triangolo d'Oro?", "Cinque giorni per un buon ritmo. Tre bastano solo per i monumenti principali, sette permettono anche soste e riposo."),
    Q("Quanto costa il Triangolo d'Oro in minibus nel 2027?", "Cinque giorni con il Tempo Traveller da 12 posti costano 30.000 rupie, circa 301 euro per tutto il gruppo. In dieci sono circa 30 euro a testa, più pedaggi, parcheggi e tasse."),
    Q("Quanto costa il Triangolo d'Oro con autista?", "Per cinque giorni 16.250 rupie con la berlina, circa 163 euro, e 22.500 con la Innova Crysta, circa 226 euro. Pedaggi e tasse sono a parte."),
    Q("Dove si trova il Taj Mahal?", "Ad Agra, nello Stato dell'Uttar Pradesh, a circa 230 km da Delhi."),
    Q("Quanto costa il biglietto del Taj Mahal?", "1.100 rupie per gli stranieri, circa 11 euro, più 200 per entrare nel mausoleo. Sotto i 15 anni è gratis."),
    Q("In quale giorno è chiuso il Taj Mahal?", "Il venerdì, per tutti i turisti. Negli altri giorni apre mezz'ora prima dell'alba."),
    Q("Quanto dista Agra da Delhi?", "Circa 230 km. In auto servono tre ore e mezza o quattro, con una breve pausa."),
    Q("Si può vedere il Taj Mahal in giornata da Delhi?", "Sì, ma la giornata dura 12–14 ore. Con la berlina l'andata e ritorno costa 6.048 rupie, circa 61 euro."),
    Q("È meglio il treno o l'auto per il Triangolo d'Oro?", "Il treno va bene per la sola Agra. Per tutto il percorso l'auto è più comoda e permette di visitare Fatehpur Sikri."),
    Q("Qual è il periodo migliore per il Triangolo d'Oro?", "Da ottobre a marzo. Tra metà febbraio e metà marzo c'è meno nebbia e la temperatura è piacevole."),
    Q("Meglio visitare prima Agra o Jaipur?", "Di solito prima Agra. Se il giorno previsto è un venerdì, conviene invertire il giro."),
    Q("Che cosa si può vedere tra Agra e Jaipur?", "Fatehpur Sikri, a 40 km da Agra, e il pozzo a gradini di Chand Baori, ad Abhaneri."),
    Q("Serve una guida al Taj Mahal?", "Non è obbligatoria, ma aiuta a capire i dettagli. Scegliete una guida con tesserino ufficiale e fissate prima il prezzo."),
    Q("Si può aggiungere Varanasi al Triangolo d'Oro?", "Sì. Il modo più semplice è un volo da Delhi o da Jaipur, con almeno due notti a Varanasi."),
    Q("Il Triangolo d'Oro è adatto ai bambini?", "Sì, con almeno cinque giorni, un monumento al giorno e un hotel con piscina."),
  ],
}
