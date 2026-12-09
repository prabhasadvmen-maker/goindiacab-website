import type { InternationalPage } from "@/src/data/internationalPages"
import type { RateLabels } from "./helpers"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"

const FI_RATES: RateLabels = {
  vehicle: "Ajoneuvo",
  seats: "Paikat",
  pkg80: "8 h / 80 km",
  pkg100: "10 h / 100 km",
  extraKm: "Lisäkilometri",
  perKm: "Hinta / km",
  localCaption: "Tuntipaketit Delhissä ja pääkaupunkiseudulla, julkaistut hinnat Intian rupioina. Tietullit, pysäköinti, osavaltioiden tulovero, yölisä ja GST lisätään, ellei tarjouksessa toisin mainita.",
  outCaption: "Kaupungin ulkopuoliset matkat, hinta kilometriltä Intian rupioina. Kuljettajan päiväraha, tietullit, pysäköinti ja osavaltioverot näkyvät tarjouksessa omina riveinään.",
  tempo: "Tempo Traveller (pikkubussi)",
  seatsWord: "paikkaa",
}

export const fiFI: InternationalPage = {
  locale: "fi-FI",
  code: "fi",
  country: "Suomi",
  short: "Suomi",
  flag: "🇫🇮",
  lang: "fi",
  inlineLinks: true,
  related: ["sv-SE", "nb-NO", "da-DK", "de-DE"],
  h1: "Auto kuljettajalla Intiassa matkailijoille Suomesta",
  h1Tagline: "Kultainen kolmio, Taj Mahal ja joogaa Rishikeshissä",
  metaTitle: "Auto kuljettajalla Intiassa – Taj Mahal ja joogamatka Rishikeshiin",
  metaDescription:
    "Matkustatko Suomesta Intiaan? Auto kuljettajalla Delhin lentokentältä Taj Mahalille, Jaipuriin ja joogamatkalle Rishikeshiin. Kiinteä hinta rupioina, sedan alkaen ₹11/km.",
  metaDescriptionShort: "Kultainen kolmio ja joogamatkat omalla kuljettajalla",
  primaryKeyword: "auto kuljettajalla Intiassa",
  secondaryKeywords: ["yksityinen kuljettaja Intia", "joogamatka Rishikesh", "lentokenttäkuljetus Delhi", "Kultainen kolmio Intia"],
  intro:
    "Lennätkö Helsinki-Vantaalta Delhiin? Varaa auto kuljettajalla saapumiseen, Taj Mahalille, kiertomatkalle tai joogaviikolle Rishikeshiin. Hinta sovitaan kirjallisesti ennen matkaa. Katso hinnat yllä olevasta hakukentästä tai [kirjoita meille WhatsAppissa](" + WA + ").",
  ui: {
    hub: "Kansainväliset matkailijat",
    relatedServices: "Liittyvät palvelut",
    moreWays: "Muita tapoja matkustaa",
    searchBook: "Hae ja varaa",
    otherCountries: "Matkustatko toisesta maasta?",
    allCountries: "Kaikki maat",
    faqTitle: "Usein kysyttyä",
  },
  sections: [
    {
      kind: "intro",
      heading: "Pohjois-Intia omaan tahtiin",
      blocks: [
        p("Moni suomalainen matkailija yhdistää Intian-matkallaan kaksi asiaa: klassiset nähtävyydet ja rauhallisemman jakson joogan parissa. Tavallinen reitti alkaa **Kultaisesta kolmiosta** – Delhi, Agra ja **Taj Mahal** sekä Jaipur – ja jatkuu pohjoiseen **Rishikeshiin**, Gangesjoen varrelle, jota pidetään yhtenä joogan tunnetuimmista keskuksista."),
        p("Itse ajaminen ei ole hyvä ajatus. Intiassa on vasemmanpuoleinen liikenne, liikenne on tiheää ja arvaamatonta, ja tiellä on kuorma-autoja, traktoreita, lehmiä ja riksoja. Tavallisin ratkaisu on **auto kuljettajalla**: sinä päätät reitin ja pysähdykset, kuljettaja hoitaa ajamisen, tietullit ja reitinvalinnan."),
        p("**Go India Cab** on delhiläinen taksiyhtiö. Toimitamme auton, kuljettajan ja kirjallisen tarjouksen rupioina. Emme ole matkatoimisto emmekä varaa hotelleja, joogakursseja tai oppaita. Tiimimme puhuu englantia ja hindiä; kuljettajat puhuvat hindiä ja vaihtelevasti englantia, eivät suomea. Käännössovellus puhelimessa on hyödyllinen. Jos haluat kuljettajan, joka puhuu hyvää englantia, mainitse siitä varatessasi."),
      ],
    },
    {
      kind: "why",
      heading: "Mitä saat",
      blocks: [
        ul(
          "**Oma auto** – pysähdyt kuvaamaan, juomaan chai-teetä tai poikkeamaan reitiltä silloin kun haluat.",
          "**Selkeä hinnoittelu** – kilometrit, kuljettajan päiväraha, tietullit ja osavaltioverot erikseen.",
          "**Nouto lentokentältä** lennon seurannalla.",
          "**Sama kuljettaja** koko kiertomatkan ajan.",
          "**Matkatavarat pysyvät autossa**, kun tutustut linnoituksiin ja temppeleihin.",
          "**Tavoitettavissa ympäri vuorokauden** puhelimella ja WhatsAppilla."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Saapuminen Delhiin",
      blocks: [
        p("Lennot Suomesta saapuvat Delhiin, suoraan tai vaihdolla, **Indira Gandhin kansainvälisen lentokentän terminaaliin 3**. Tarkista ajankohtaiset reitit lentoyhtiöiltä. Intia on **talvella 3 tuntia 30 minuuttia** Suomea edellä ja kesällä 2 tuntia 30 minuuttia."),
        ol(
          "Kulje passintarkastuksen läpi e-viisumilla ja nouda matkatavarat.",
          "Yhdistä lentokentän wifiin ja lähetä kuljettajalle viesti WhatsAppissa; numero on vahvistuksessa.",
          "Tapaatte noutoalueella saapuvien matkustajien hallin edessä.",
          "Matka Delhin keskustan hotelleihin kestää liikenteestä riippuen 30–60 minuuttia."
        ),
        p("Jos haluat suoraan Agraan, katso [taksi Delhin lentokentältä Agraan](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "other",
      heading: "Joogaa ja ajurvedaa Rishikeshissä",
      blocks: [
        p("[Rishikesh](/delhi-to-rishikesh-cab) sijaitsee noin 240 km Delhistä pohjoiseen, kohdassa jossa Ganges virtaa vuorilta tasangolle. Ajomatka kestää liikenteestä riippuen kuudesta seitsemään tuntiin. Ashramit ja joogakoulut sijaitsevat Laxman Jhulan, Ram Jhulan ja Tapovanin alueilla."),
        ul(
          "Kurssit ja majoitukset varataan suoraan; me hoidamme kuljetuksen sinne ja takaisin.",
          "Osa alueista on autottomia; kuljettaja jättää sinut lähimmälle pysäköintialueelle, loppumatka kävellään.",
          "Rishikesh ja naapurikaupunki Haridwar ovat pyhiä kaupunkeja: lihan ja alkoholin myynti on rajoitettua.",
          "[Haridwarissa](/delhi-to-haridwar-cab-service) järjestetään joka ilta Ganga Aarti -seremonia Har Ki Pauri -ghatilla.",
          "Kanwar Yatra -pyhiinvaelluksen aikana (yleensä heinäkuussa) Delhi–Haridwar-tie on osittain suljettu."
        ),
        p("Jos olet joogaretriitillä useita viikkoja, sinun ei tarvitse maksaa seisovasta autosta: varaa erikseen meno ja paluu. Vahvistamme paluukyydin muutamaa päivää etukäteen."),
      ],
    },
    {
      kind: "outstation",
      heading: "Kahden viikon reitti: Kultainen kolmio ja Rishikesh",
      blocks: [
        table(
          ["Päivä", "Reitti", "Ajo noin"],
          [
            ["1–2", "Delhi", "kaupungissa"],
            ["3", "Delhi → Agra", "230 km, ~4 h"],
            ["4", "Agra → Fatehpur Sikri → Jaipur", "240 km, ~5–6 h"],
            ["5–6", "Jaipur", "kaupungissa"],
            ["7", "Jaipur → Delhi", "280 km, ~5–6 h"],
            ["8", "Delhi → Rishikesh", "240 km, ~6–7 h"],
            ["9–13", "Rishikesh, jooga ja Haridwar", "lyhyitä ajoja"],
            ["14", "Rishikesh → Delhin lentokenttä", "240 km, ~6–7 h"],
          ],
          "Suuntaa antava; sovitamme reitin hotelleihisi ja tahtiisi."
        ),
        p("Kuljettaja voi olla mukanasi koko matkan, jolloin hänen päivärahansa kattaa ruoan ja majoituksen. Joogajakson aikana voit myös vapauttaa auton ja varata pelkät siirrot. Kerromme tarjouksessa, kumpi vaihtoehto on edullisempi juuri sinun reitillesi."),
        outstationRates(FI_RATES),
      ],
    },
    {
      kind: "city",
      heading: "Tärkeimmät nähtävyydet",
      blocks: [
        h3("Delhi"),
        p("Vanha Delhi, Jama Masjid -moskeija ja Chandni Chowkin basaari, Punainen linnoitus, Humayunin hauta, Qutub Minar ja India Gate. Koko päivän retkelle sopii tuntipaketti; katso [taksi Delhissä](/cab-service-in-delhi)."),
        h3("Agra ja Taj Mahal"),
        p("Noin 230 km Yamuna Expresswaytä pitkin. **Taj Mahal on suljettu perjantaisin.** Ulkomaalaiset maksavat ₹1 100 sekä ₹200 päämausoleumiin. Lue [päiväretkiopas Agraan](/delhi-to-agra-one-day-trip-guide) ja [paras aika vierailla Taj Mahalilla](/best-time-to-visit-taj-mahal-from-delhi)."),
        h3("Jaipur"),
        p("Vaaleanpunainen kaupunki: Amberin linnoitus, Hawa Mahal, kaupunginpalatsi ja Jantar Mantar -observatorio. Katso [Delhi–Jaipur](/delhi-to-jaipur-cab)."),
        h3("Mussoorie"),
        p("Jos kaipaat viileämpää ilmaa joogan jälkeen, vuoristokaupunki [Mussoorie](/delhi-to-mussoorie-cab-service) on noin 2–3 tunnin ajomatkan päässä Rishikeshistä Dehradunin kautta."),
      ],
    },
    {
      kind: "other",
      heading: "Milloin matkustaa",
      blocks: [
        table(
          ["Ajankohta", "Sää Pohjois-Intiassa", "Vinkki"],
          [
            ["Syysloma (lokakuu)", "Lämmin ja aurinkoinen", "Diwali voi täyttää hotellit"],
            ["Marras–joulukuu", "Miellyttävä päivällä, viileä yöllä", "Delhin ilmanlaatu voi olla huono joinakin päivinä"],
            ["Joulu ja tammikuu", "Viileät yöt, aamusumu", "Ota lämmin neule; myöhäisempi lähtö aamulla"],
            ["Hiihtoloma (helmi–maaliskuu)", "Erittäin miellyttävä", "Yksi parhaista ajankohdista; Holi usein maaliskuussa"],
            ["Huhti–kesäkuu", "Erittäin kuuma tasangoilla", "Vuoristokaupungit ovat viileämpiä"],
            ["Heinä–syyskuu", "Monsuuni", "Vuoristoteillä maanvyörymiä"],
          ]
        ),
        p("Rishikeshissä joulu–tammikuun illat ovat kylmiä joen rannalla; monessa ashramissa ei ole lämmitystä. Pakkaa mukaan lämpimiä vaatteita."),
      ],
    },
    {
      kind: "other",
      heading: "Millaiset tiet ovat",
      blocks: [
        p("**Yamuna Expressway** Agraan on leveä ja nopea. **NH-48** kohti Jaipuria on täynnä kuorma-autoja, ja tietöitä on usein. Rishikeshin tie kulkee Meerutin ja Roorkeen kautta. Moottoriteiden ulkopuolella keskinopeus taukoineen on 50–60 km/h."),
        ul(
          "Äänimerkki tarkoittaa ”varo, olen tässä”, ei ärtymystä.",
          "Lehmät, koirat ja vuohet tiellä ovat tavallisia.",
          "Takapenkillä on turvavyöt; käytä niitä moottoritiellä.",
          "Vältämme pitkiä ajoja pimeällä ja suunnittelemme saapumisen päivänvalossa.",
          "Joulu- ja tammikuussa sakea aamusumu voi siirtää lähtöä tunneilla."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Ajoneuvon valinta",
      blocks: [
        ul(
          "**Sedan (Dzire tai Etios):** kaksi matkustajaa ja kaksi isoa matkalaukkua; edullisin.",
          "**Ertiga tai Carens:** enintään 6 henkeä tai 4 paljolla matkatavaralla.",
          "**Innova Crysta:** mukavin pitkillä matkapäivillä; katso [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9–26 paikkaa esimerkiksi joogaryhmille; katso [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Hinnat ja maksaminen",
      blocks: [
        p("Kaikki hinnat ovat **Intian rupioina (₹)**; pankkisi muuntaa ne euroiksi korttimaksun yhteydessä. **Hintaan sisältyy:** auto, polttoaine, kuljettaja ja sovitut kilometrit. **Lisäksi:** kuljettajan päiväraha monipäiväisillä matkoilla, tietullit, pysäköinti, osavaltioiden tulovero, yölisä ja GST, ellei toisin mainita. Esimerkki: [tietullit Delhi–Agra](/delhi-to-agra-toll-charges)."),
        localRates(FI_RATES),
        p("Pieni ennakkomaksu vahvistaa varauksen, ja loppu maksetaan vahvistuksessa sovitulla tavalla. Varaussivulla näkyvät käytettävissä olevat maksutavat. Jos korttisi hylätään, lähetä meille viesti [WhatsAppissa](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Käytännön vinkkejä",
      blocks: [
        ul(
          "**Viisumi:** suomalaiset tarvitsevat viisumin; hae e-viisumia vain viralliselta sivustolta indianvisaonline.gov.in ja tarkista voimassa olevat säännöt.",
          "**Vesi:** juo vain pullotettua tai suodatettua vettä.",
          "**Pukeutuminen:** olkapäät ja polvet peitettyinä temppeleissä; kengät riisutaan sisäänkäynnillä.",
          "**Juomaraha:** vapaaehtoinen; kiertomatkan jälkeen kuljettajalle annetaan usein juomaraha, jos olet tyytyväinen.",
          "**Oppaat:** kuljettaja ei ole opas; valtuutettuja oppaita löytyy nähtävyyksien sisäänkäynneiltä.",
          "**Ostokset:** sinä päätät pysähdyksistä; jos et halua käydä kaupoissa, kerro siitä kuljettajalle."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Ruoka matkalla",
      blocks: [
        p("Pitkillä ajopäivillä pysähdymme dhaboissa, yksinkertaisissa tienvarsiravintoloissa. Kasvisruokaa on kaikkialla, ja Rishikeshissä ruoka on lähes kokonaan kasvisruokaa. Pyydä ”less spicy”, jos et ole tottunut tulisuuteen, ja valitse paikkoja, joissa on paljon asiakkaita ja ruoka on tuoretta."),
      ],
    },
    {
      kind: "other",
      heading: "Näin varaat",
      blocks: [
        ol(
          "Kirjoita noutopaikka, määränpää ja päivämäärä yllä olevaan hakukenttään tai lähetä koko reitti WhatsAppissa.",
          "Valitse ajoneuvo ja tarkista hintaerittely.",
          "Vahvista varaus ennakkomaksulla.",
          "Saat kuljettajan nimen, puhelinnumeron ja rekisterinumeron ennen matkaa."
        ),
        p("Lisätietoa [kansainvälisten matkailijoiden sivulla](/international-cab-service). Katso myös [Ruotsin](/sv-se/private-car-with-driver-delhi-india) ja [Norjan](/nb-no/private-car-with-driver-delhi-india) sivut."),
      ],
    },
    {
      kind: "other",
      heading: "Lasten kanssa Intiassa",
      blocks: [
        p("Moni suomalainen perhe matkustaa syys- tai hiihtolomalla. Suunnittele silloin enintään viidestä kuuteen tuntia ajoa päivässä ja tauko parin tunnin välein. Alle 15-vuotiaat pääsevät Taj Mahaliin ilmaiseksi. Uima-altaallinen hotelli helpottaa pitkiä matkapäiviä, ja Amberin linnoitus sekä Jantar Mantarin jättimäiset aurinkokellot Jaipurissa ovat lapsille usein matkan kohokohtia. Pyydä mietoa ruokaa (”no spicy”) ja juo vain pullovettä, myös hampaita pestessä. Turvaistuimia ei ole vakiona, joten ota mukaan istuinkoroke."),
      ],
    },
    {
      kind: "other",
      heading: "Varanasi matkan jatkoksi",
      blocks: [
        p("Pyhä kaupunki **Varanasi** Gangesin rannalla on noin 820 km Delhistä, joten useimmat lentävät sinne ja käyttävät paikan päällä autoa. Aamunkoitossa tehtävä veneretki ghatien edustalla, illan Ganga Aarti -seremonia Dashashwamedh-ghatilla ja Sarnath, jossa Buddha piti ensimmäisen saarnansa, ovat monelle matkan vaikuttavimpia hetkiä. Katso [taksi Varanasissa](/popular-routes/cab-service-in-varanasi)."),
      ],
    },
    {
      kind: "other",
      heading: "Joogaretriitin kuljetukset käytännössä",
      blocks: [
        ol(
          "Lähetä retriitin osoite ja alkamis- ja päättymispäivä WhatsAppissa.",
          "Saat tarjouksen sekä menomatkasta että paluusta.",
          "Kuljettaja hakee sinut hotellilta tai lentokentältä ja vie lähimmälle pysäköintialueelle.",
          "Vahvistamme paluukyydin muutamaa päivää ennen; jos keskuksessa puhelimet kerätään pois, kirjoita numeromme paperille.",
          "Jos lento lähtee aikaisin aamulla, suunnittelemme paluun niin, että saavut Delhiin päivänvalossa edellisenä päivänä."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Agra muutakin kuin Taj Mahal",
      blocks: [
        p("Moni käy Agrassa vain Taj Mahalissa, mutta kaupungissa kannattaa viettää koko päivä. **Agran linnoitus** punaisesta hiekkakivestä oli Mughal-keisarien asuinpaikka, ja sen marmoripaviljongeista näkyy Taj Mahal joen yli. **Itimad-ud-Daulahin hauta**, jota kutsutaan usein ”pikku-Tajiksi”, on pienempi mutta hienosti koristeltu marmorihauta Yamuna-joen itärannalla. **Mehtab Bagh** -puutarha on Taj Mahalia vastapäätä joen toisella puolella, ja sieltä näkyy auringonlasku ilman tungosta."),
        p("Kun yövyt Agrassa, voit käydä Taj Mahalissa auringonnousun aikaan, jolloin valo on pehmeää ja jonot lyhyitä, ja jatkaa iltapäivällä Fatehpur Sikriin matkalla Jaipuriin. Katso myös [paras aika vierailla Taj Mahalissa](/best-time-to-visit-taj-mahal-from-delhi) ja [Agran päiväretken opas](/delhi-to-agra-one-day-trip-guide)."),
      ],
    },
    {
      kind: "other",
      heading: "Puhelin, netti ja yhteydenpito kuljettajaan",
      blocks: [
        ul(
          "**Netti:** monet ostavat paikallisen SIM-kortin tai eSIM:n; tarkista oman operaattorisi verkkovierailuhinnat ennen lähtöä, sillä Intia ei kuulu EU:n verkkovierailualueeseen.",
          "**WhatsApp** on Intiassa tavallisin viestisovellus; kuljettaja lähettää siinä sijaintinsa ja ilmoittaa saapumisestaan.",
          "**Kääntäjä:** kuljettajan kanssa riittää yleensä yksinkertainen englanti, mutta käännössovellus auttaa hindin kanssa.",
          "**Osoitteet:** lähetä hotellin sijainti karttalinkkinä; pelkkä hotellin nimi voi johtaa väärään paikkaan, jos samannimisiä on useita.",
          "**Aikataulu:** sovi seuraavan päivän lähtöaika illalla ja vahvista se viestillä."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Turvallisuus ja hyvä mieli matkalla",
      blocks: [
        p("Pohjois-Intian matkailureitit ovat vilkkaita ja hyvin tottuneita ulkomaisiin vierailijoihin. Tavallisimmat harmit ovat tungos, hälinä ja tyrkyttävät myyjät nähtävyyksien porteilla. Kieltäydy kohteliaasti mutta päättäväisesti, ja osta pääsyliput vain virallisista lippukassoista tai verkosta. Pidä passi ja arvotavarat hotellin kassakaapissa, ja ota mukaan kopio passista. Jos jokin ei tunnu oikealta, ota yhteyttä tiimiimme WhatsAppissa milloin tahansa vuorokaudesta."),
      ],
    },
    {
      kind: "other",
      heading: "Vrindavan ja Mathura Agran tien varrella",
      blocks: [
        p("Delhin ja Agran puolivälissä, Yamuna Expresswayn läheisyydessä, ovat Krishnan pyhät kaupungit **Mathura** ja **Vrindavan**. Vrindavanin temppeleissä on eloisa tunnelma erityisesti aamuisin ja iltaisin, ja pysähdys lisää matkaan vain muutaman tunnin. Katso [Delhi–Vrindavan](/delhi-to-vrindavan-cab-service) ja [Delhi–Mathura](/delhi-to-mathura-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Juna vai auto?",
      blocks: [
        p("Delhistä pääsee Agraan ja Jaipuriin myös nopeilla junilla, ja moni yhdistää junan ja auton. Auto sopii paremmin, kun matkassa on paljon matkatavaraa, lapsia tai useita pysähdyksiä päivän aikana, tai kun haluat lähteä omaan tahtiisi. Juna on hyvä vaihtoehto yksittäiselle pitkälle välille, ja voimme hakea sinut asemalta. Junaliput ostat itse."),
      ],
    },
    {
      kind: "book",
      heading: "Pyydä tarjous autosta kuljettajalla",
      blocks: [
        p("Kerro meille matkapäivät, matkustajamäärä ja paikat, jotka haluat nähdä. Saat kirjallisen tarjouksen rupioina ja ehdotuksen päiväkohtaisesta reitistä."),
      ],
    },
  ],
  faqs: [
    { question: "Paljonko auto kuljettajalla maksaa Intiassa?", answer: "Kaupungin ulkopuolella: sedan ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km sekä kuljettajan päiväraha, tietullit ja verot. Päivä Delhissä (8 h, 80 km) alkaen ₹2 000 sedanilla." },
    { question: "Kuinka kauan ajo Delhistä Rishikeshiin kestää?", answer: "Noin 240 km, yleensä kuudesta seitsemään tuntiin." },
    { question: "Varaatteko joogakursseja?", answer: "Emme. Hoidamme vain kuljetuksen; kurssit ja majoitukset varataan suoraan." },
    { question: "Puhuuko kuljettaja suomea?", answer: "Ei. Kuljettajat puhuvat hindiä ja vaihtelevasti englantia." },
    { question: "Onko Taj Mahal auki perjantaisin?", answer: "Ei, se on suljettu vierailijoilta perjantaisin." },
    { question: "Voinko maksaa euroina?", answer: "Hinnat ovat rupioina; pankkisi muuntaa ne korttimaksun yhteydessä." },
    { question: "Mikä on aikaero?", answer: "Intia on talvella 3 h 30 min ja kesällä 2 h 30 min Suomea edellä." },
    { question: "Missä kuljettaja yöpyy?", answer: "Päiväraha kattaa hänen ruokansa ja majoituksensa; monissa hotelleissa on kuljettajien huoneita." },
    { question: "Tarvitsenko kansainvälisen ajokortin?", answer: "Et, kuljettaja ajaa. Tarvitset vain passin ja viisumin." },
    { question: "Voiko joogaretriitin ajaksi varata vain siirrot?", answer: "Kyllä. Varaa meno ja paluu erikseen, niin et maksa seisovasta autosta." },
    { question: "Milloin on paras aika matkustaa?", answer: "Lokakuusta maaliskuuhun. Helmi–maaliskuu on erityisen miellyttävä." },
    { question: "Kuinka pitkä matka on Delhistä Jaipuriin?", answer: "Noin 280 km NH-48-tietä pitkin, liikenteestä riippuen viidestä kuuteen tuntia." },
    { question: "Pääsevätkö lapset ilmaiseksi Taj Mahaliin?", answer: "Kyllä, alle 15-vuotiaat pääsevät ilmaiseksi." },
    { question: "Onko autoissa turvaistuimia?", answer: "Ei vakiona. Ota mukaan istuinkoroke ja mainitse siitä varatessasi." },
    { question: "Mitä Agrassa kannattaa nähdä Taj Mahalin lisäksi?", answer: "Agran linnoitus, Itimad-ud-Daulahin hauta ja Mehtab Bagh -puutarha joen toisella puolella." },
    { question: "Toimiiko suomalainen liittymä Intiassa?", answer: "Verkkovierailu on mahdollista, mutta Intia ei kuulu EU-alueeseen; tarkista hinnat operaattoriltasi tai osta paikallinen SIM tai eSIM." },
    { question: "Voiko junan ja auton yhdistää?", answer: "Kyllä. Viemme asemalle ja haemme määränpäässä; junaliput ostat itse." },
  ],
}
