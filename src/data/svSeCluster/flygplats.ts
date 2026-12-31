import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, ul, HUB, WA, img, type SePage } from "./shared"

// One-way fares and the 8 h / 80 km Delhi packages are the published ones also used on enIeCluster/airport.ts. City transfers are quoted per address (no public price). 1 SEK = ₹8.86.
// Terminal facts (free shuttle at pillar 10 every 20 minutes, tunnel to T2 at pillar 18, Wi-Fi with mobile number, metro about 20 minutes, arrivals on the lower level): newdelhiairport.in, read 31 December 2026.
// Metro fare and hours: travel guides, not the operator. No nonstop Stockholm to Delhi: airindia.com, read 31 December 2026. RECHECK.
// Customs (₹25,000 goods, ₹25,000 rupees, USD 5,000 cash): press reports on Baggage Rules 2026.
// Keywords: Keyword Planner, location Sweden. air india 1k to 10k; delhi airport, indira gandhi airport, tidsskillnad indien, klockan i indien, indien tid, indien valuta, flyg indien, delhi väder, e arrival card india 100 to 1k; delhi flygplats, flygplats delhi, delhi airport taxi, prepaid taxi delhi, delhi airport metro, delhi airport hotel, esim indien 10 to 100.
export const flygplats: SePage = {
  slug: "taxi-delhi-flygplats",
  navTitle: "Taxi från Delhi flygplats",
  navNote: "Hämtning vid Terminal 3, priser, körtider till hotellen, metro, flygtid och tidsskillnad",
  metaTitle: "Taxi från Delhi flygplats 2027: Terminal 3 och priser",
  metaDescription: "Boka taxi från Delhi flygplats 2027: hämtning vid Terminal 3, pris i kronor, körtid till hotellet, flygtid från Stockholm, tidsskillnad och metro.",
  h1: "Taxi från Delhi flygplats",
  h1Tagline: "hämtning vid Terminal 3",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "taxi delhi flygplats",
  ctaHeading: "Skicka flightnumret, så ordnar vi taxin",
  intro: "Klockan är tre på natten, telefonen saknar nät och utanför dörrarna ropar trettio personer. Så möter många svenskar **Delhi flygplats**. Med en förbokad **taxi** blir det i stället en kort promenad till en bil där någon redan kan ditt namn. Här får du priser, körtider och allt annat som är bra att veta före landning.",
  heroPoints: [
    "**Hämtning:** dygnet runt vid Terminal 3, även T1 och T2",
    "**Heldag i Delhi:** sedan från ₹2 000 (226 kr)",
    "**Till Agra:** enkel resa från ₹4 284 (484 kr)",
    "**Till centrum:** cirka 17 km, 35 till 70 minuter",
    "**Före landning:** förarens namn, telefon och bilnummer",
  ],
  quick: {
    q: "Hur bokar jag taxi från Delhi flygplats?",
    a: "Skicka **flightnummer, ankomstdatum, hotellets adress, antal personer och antal väskor** på WhatsApp. Du får ett skriftligt pris och betalar **15 % i förskott**. Innan du landar kommer förarens namn och bilens nummer. En transfer inom Delhi prissätts efter adress, medan en enkel resa till Agra med sedan börjar på **₹4 284 (484 kr)**.",
  },
  hero: img("/guest-photos/go-india-cab-guests-with-backpacks-and-suitcases.jpg", 960, 960, "Två gäster vid taxin med bagaget", "Kvinna och man med ryggsäckar och resväskor håller i en skylt från Go India Cab framför en vit bil i ett parkeringshus"),
  heroPos: "50% 0%",
  sections: [
    S("Delhi airport taxi: priser 2027",
      "Vad en **Delhi airport taxi** kostar beror på vart du ska. Inom storstadsområdet räknar vi på exakt adress, eftersom ett hotell i Aerocity ligger runt hörnet medan Noida kan ta över en timme. För längre körningar finns fasta utgångspriser:",
      table(
        ["Från flygplatsen till", "Sträcka", "Sedan, enkel resa", "I kronor"],
        [
          ["Chandigarh", "250 km", "från ₹3 000", "från 339 kr"],
          ["Jaipur", "280 km", "₹3 500 till ₹5 000", "395 till 564 kr"],
          ["Agra", "230 km", "från ₹4 284", "från 484 kr"],
          ["Rishikesh", "240 km", "₹5 000 till ₹6 500", "564 till 734 kr"],
          ["Amritsar", "454 km", "₹8 896", "1 004 kr"],
        ],
        "Kronbeloppen bygger på kursen ₹8,86 per krona. Motorvägsavgifter, flygplatsens parkering, delstatsskatt och GST räknas separat."
      ),
      "Summan avser bilen och inte antalet passagerare. Åker ni tre till Jaipur för ₹4 000 blir det alltså ungefär 150 kronor var. Be oss skriva ut parkeringen på en egen rad i offerten, så slipper du diskutera småpengar mitt i natten."
    ),
    {
      ...S("Terminal 3 Delhi: vägen från planet till taxin",
        "Alla utrikesflyg använder **Terminal 3** på **Indira Gandhi International Airport**. Ankomsterna ligger på det nedre planet. I den här ordningen händer allt:",
        ol(
          "En lång korridor, delvis med rullband. Gå på toaletten här, för längre fram blir det kö.",
          "Passkontrollen. Håll fram pass, [visum](/sv-se/visum-till-indien) och bekräftelsen på ditt inresekort.",
          "Bagagebanden. Leta efter numret på flighten som landade i Delhi, inte den från Arlanda.",
          "Tullen. Har du inget att deklarera går du rakt igenom den gröna gången.",
          "Ankomsthallen med växlingskontor, bankomater och simkort.",
          "Utgången. Skriv nu till oss, så kör bilen fram."
        ),
        "Bagagevagnar finns vid banden, och bärare går att beställa. Har du inte sökt visum än börjar du med guiden till [visum till Indien](/sv-se/visum-till-indien)."
      ),
      photo: img("/guest-photos/delhi-airport-welcome-guest-with-flowers-and-sign.jpg", 960, 1280, "Välkommen vid utrikes ankomst", "Resenär med grå resväskor och namnskylt bredvid en värd med blombukett utanför utrikes ankomst på flygplatsen i Delhi"),
    },
    S("Hur lång tid tar det från landning till taxi?",
      "Räkna med **en till en och en halv timme**. En lugn eftermiddag kan du vara ute på fyrtio minuter. Landar flera jumbojetar samtidigt, vilket är vanligt efter midnatt, kan det dra ut på två timmar.",
      "Tre saker stjäl tid: ett inresekort som inte är ifyllt, en svart väska som liknar alla andra och den som försvinner in i taxfreebutiken. Fyll i kortet hemma, knyt ett rött band om handtaget och handla på hemvägen i stället.",
      "Vi utgår från faktisk landningstid och inte från tidtabellen. Kommer planet tidigare eller senare flyttas hämtningen."
    ),
    S("Flyg till Delhi från Stockholm, Göteborg och Köpenhamn",
      "Den som söker **flyg till Delhi** från Sverige hittar resor med ett byte. **Direktflyg Stockholm Delhi** med **Air India** fanns tidigare, men när vi kontrollerade i december 2026 visade bolaget inga raka avgångar från Arlanda.",
      table(
        ["Du bor i", "Vanlig start", "Tänk på"],
        [
          ["Stockholm och Mälardalen", "Arlanda", "Störst urval av byten i Europa och vid Gulfen"],
          ["Göteborg och Västkusten", "Landvetter", "Jämför med tåg till Köpenhamn"],
          ["Skåne och Blekinge", "Kastrup", "Fler långlinjer och ofta kortare total restid"],
          ["Norrland", "Inrikes till Arlanda", "Boka allt på samma biljett"],
        ]
      ),
      "Det sista rådet gäller alla. På en genomgående biljett ansvarar flygbolaget om första planet är sent. Med två lösa biljetter står du själv för kostnaden. **Billiga flyg till Indien** brukar dyka upp i maj, augusti och september, när det är varmt eller regnigt i norr."
    ),
    S("Flygtid till Indien: hur lång tid tar resan?",
      "**Hur lång tid tar det att flyga till Indien?** Från Stockholm till Delhi är det runt 5 600 kilometer fågelvägen. Själva **flygtiden** i luften blir ofta 9 till 11 timmar när rutten går via en annan stad. Med väntan på bytesflygplatsen landar hela resan vanligen på 12 till 20 timmar.",
      ul(
        "**Byte under 90 minuter:** billigt i tid, men väskan hinner inte alltid med.",
        "**Byte 2 till 4 timmar:** tryggast. Du hinner äta och sträcka på benen.",
        "**Byte över 8 timmar:** välj det bara om biljetten är mycket billigare."
      ),
      "Kommer du fram men inte väskan? Gå till flygbolagets disk innan du lämnar bagagehallen och be om ett ärendenummer. Uppge hotellets adress för leverans, och meddela oss att det dröjer en halvtimme extra."
    ),
    S("Tidsskillnad Indien: vad är klockan när du landar?",
      "**Tidsskillnaden mellan Sverige och Indien** är 4 timmar och 30 minuter under svensk vintertid och 3 timmar och 30 minuter under sommartid. Indien ligger före och ställer aldrig om klockan. Under 2027 gäller svensk sommartid från 28 mars till 31 oktober.",
      table(
        ["Avresa från Sverige", "Hela resan", "Klockan i Indien vid landning"],
        [
          ["Fredag 07.00 i januari", "13 timmar", "Lördag 00.30"],
          ["Fredag 17.00 i januari", "15 timmar", "Lördag 12.30"],
          ["Måndag 10.00 i juli", "14 timmar", "Tisdag 03.30"],
          ["Måndag 18.00 i juli", "16 timmar", "Tisdag 13.30"],
        ],
        "Räkneexempel, inte verkliga avgångar."
      ),
      "Datumet är den vanligaste felkällan i våra bokningar. Den som lyfter på fredagen landar nästan alltid på lördagen. Skicka en skärmbild av biljetten, där står ankomsten redan i **indisk tid**. Då behöver ingen räkna."
    ),
    {
      ...S("Landa på natten: är Delhi säkert?",
        "Många undrar **om Delhi är säkert** nattetid. Inne i terminalen är det ljust, bevakat och fullt av folk hela dygnet. Den svaga punkten är trottoaren utanför, där trötta turister försöker hitta skjuts. Har du en bokad cab hoppar du över den delen.",
        "Natten har till och med en fördel. En färd som tar sjuttio minuter i rusningen går på halva tiden när gatorna är tomma. Meddela hotellet att du kommer sent, och ge oss numret till receptionen om porten skulle vara låst.",
        h3("Reser du ensam som kvinna"),
        "Sätt dig i baksätet, dela din position med någon hemma och skicka en bild på registreringsskylten. Vill du att kontoret hör av sig tills du är framme säger du bara till."
      ),
      photo: img("/guest-photos/airport-night-pickup-toyota-guests-with-garlands.jpg", 1135, 1070, "Hämtning efter mörkrets inbrott", "Två män med orange blomsterkransar och en förare i vit skjorta vid en vit Toyota under flygplatsens tak på natten"),
    },
    S("Så hittar du rätt förare utanför flygplatsen",
      ol(
        "Slå på telefonen redan i ankomsthallen och koppla upp dig.",
        "Öppna meddelandet med förarens namn och ring eller skriv.",
        "Gå ut och ställ dig vid en numrerad pelare. Säg numret i telefonen.",
        "Berätta vad du har på dig: gul jacka syns bättre än en beskrivning av väskan.",
        "Kontrollera att skylten på bilen är den du har fått.",
        "Lasta, sätt på bältet och meddela familjen hemma."
      ),
      "Vill du bli mött med namnskylt skriver du det i bokningen. Hittar ni inte varandra på tio minuter ringer du kontoret, som är bemannat dygnet runt. Byt aldrig bil för att en främling påstår att han har skickats i stället."
    ),
    S("Taxibluffar på Delhi flygplats och hur du undviker dem",
      "Polisen i Delhi grep 540 olagliga försäljare på flygplatsen under 2024, enligt tidningen The Tribune. De flesta resenärer råkar aldrig ut för något, men trixen är så lika varandra att du kan lära dig dem utantill.",
      table(
        ["Det de säger", "Vad det betyder", "Ditt svar"],
        [
          ["Ditt hotell har stängt", "Han får provision på ett annat", "Ring hotellet själv"],
          ["Vägen är avspärrad i kväll", "Du ska till en resebyrå", "Nej tack, och gå vidare"],
          ["Din chaufför har åkt hem", "Han vill ta över kunden", "Ring numret i bokningen"],
          ["Betala extra, annars ingen bil", "Priset var aldrig bestämt", "Visa den skriftliga offerten"],
        ]
      ),
      "Ett vänligt men kort nej räcker. Du behöver inte förklara, be om ursäkt eller stanna. Lämna aldrig ifrån dig bagaget till någon som du inte har bett om hjälp."
    ),
    S("Prepaid taxi, app-taxi, metro eller förbokad cab?",
      table(
        ["Sätt", "Bra när", "Mindre bra när"],
        [
          ["Förbokad cab", "Du landar sent, har barn eller tungt bagage", "Du vill bestämma allt på plats"],
          ["Prepaid taxi", "Kort resa till en tydlig adress", "Ni är fler än tre med stora väskor"],
          ["App-taxi", "Mobilen har nät och kortet fungerar", "Du precis har klivit av och saknar data"],
          ["Tunnelbana", "Dagtid med handbagage", "Hotellet ligger långt från stationen"],
          ["Buss", "Budgeten styr allt", "Du är ny i staden"],
        ]
      ),
      "**Prepaid taxi i Delhi** betyder att du betalar i en lucka och får en lapp. Ge lappen till föraren först när du är framme, för det är den som ger honom betalt. Enligt flygplatsen finns taxi, app-taxi och hyrbilar vid alla tre terminalerna dygnet runt.",
      "Skillnaden mot att boka före avresan är främst två saker: du vet priset hemifrån, och bilen är vald efter hur mycket ni har med er."
    ),
    S("Delhi airport metro: tunnelbana till centrum",
      "**Delhi airport metro** heter Airport Express och är den orange linjen i **Delhis tunnelbana**. Den går från Terminal 3 till New Delhi Station på cirka 20 minuter. Reseguider anger en biljett på 50 till 80 rupier, alltså under en tia, och trafik från ungefär 5 på morgonen till 23.",
      "Tåget är rent, svalt och snabbt. Problemet är sista biten. Vid New Delhi Station är det trångt, brant och fullt av folk som vill hjälpa till mot betalning. De flesta behöver ändå en taxi därifrån.",
      "Vår tumregel: ta metron om du landar mellan 8 och 18, har en liten väska och bor nära en station. I alla andra fall är bil enklare. Spara tunnelbanan till dag två, då är den ett utmärkt sätt att nå Old Delhi."
    ),
    S("Från Delhi flygplats till hotellet: avstånd och körtid",
      table(
        ["Område", "Avstånd från T3", "Nattetid", "I rusning"],
        [
          ["Aerocity", "5 km", "10 min", "20 min"],
          ["Vasant Kunj och Hauz Khas", "10 till 14 km", "25 min", "50 min"],
          ["Connaught Place", "17 km", "35 min", "70 min"],
          ["Paharganj och Karol Bagh", "17 km", "35 min", "75 min"],
          ["Gurugram", "15 till 20 km", "30 min", "60 min"],
          ["Gamla Delhi", "22 km", "45 min", "90 min"],
          ["Noida", "30 km", "50 min", "90 min"],
        ],
        "Ungefärliga värden. Dimma, monsunregn och högtider kan förlänga tiden."
      ),
      "Värst är trafiken mellan 8.30 och 11 och mellan 17 och 21. Landar du mitt i kvällsrusningen är ett hotell nära flygplatsen ofta skönare än ett billigare i centrum."
    ),
    S("Delhi airport hotel: var ska du sova första natten?",
      "**Hotell vid Delhi flygplats** samlas i **Aerocity**, ett nybyggt kvarter med restauranger, bankomater och egen metrostation. Det kostar mer än i stan men passar vid nattlandning, tidigt morgonflyg eller start mot [Agra i gryningen](/sv-se/taxi-delhi-till-taj-mahal).",
      h3("Tre andra lägen för hotell i Delhi"),
      ul(
        "**Södra Delhi:** parker, kaféer och lugna gator. Vår favorit för den som stannar två nätter.",
        "**Connaught Place:** mitt i staden, bra för sevärdheter och shopping.",
        "**Karol Bagh:** lägre priser och livlig gata utanför. Be om rum åt gården."
      ),
      "Fråga alltid när rummet är klart. Incheckning klockan 14 är vanligt, och den som landar klockan 4 får antingen betala natten före eller vänta i lobbyn. Boka gärna ett **hotell i New Delhi** där bilen kan köra ända fram till dörren. I gamla stan får du annars dra väskan sista biten."
    ),
    S("Prislista: behåll taxin under resan",
      "Rätt många bokar först bara hämtningen och ringer sedan om resten. Vet du redan nu att det blir Agra eller [Rajasthan](/sv-se/rundresa-rajasthan-med-chauffor) är det smidigare att låta samma förare följa med från första stunden.",
      fleetTable("sv", [3, 5], "Dagpriser 2027 för hela fordonet med förare och 250 km per dygn. Avgifter på vägen, parkering och skatter läggs till. Kurs ₹8,86 per krona."),
      "Hur en sådan resa går till, från offert till sista dagen, beskriver vi på sidan [taxi i Indien med privat chaufför](" + HUB + ")."
    ),
    S("Tidig landning: en halvdag i Delhi med bagaget i bilen",
      "Rummet är klart klockan 14 men du står på gatan klockan 7. Ett dagspaket på **8 timmar och 80 km** löser det. Väskorna ligger inlåsta medan du ser dig om.",
      table(
        ["Bil", "8 timmar, 80 km", "I kronor"],
        [
          ["Sedan", "₹2 000", "226 kr"],
          ["Ertiga", "₹2 500", "282 kr"],
          ["Innova Crysta", "₹3 500", "395 kr"],
        ],
        "Inom Delhi. Parkering, eventuellt nattillägg och GST tillkommer."
      ),
      ol(
        "**7.30:** frukost med stark te och nybakade parathas i södra Delhi.",
        "**9.00:** Lodi Gardens, där joggare springer förbi 500 år gamla gravar.",
        "**10.30:** Humayuns gravkomplex, som visade vägen för Taj Mahal.",
        "**12.00:** förbi India Gate och regeringskvarteren, utan att kliva ur.",
        "**13.00:** lunch, incheckning och tupplur."
      ),
      "Mer än så orkar kroppen sällan efter en flygnatt. Fler förslag står på sidan [taxi i Delhi](/cab-service-in-delhi)."
    ),
    S("Från Delhi flygplats till Agra och Taj Mahal",
      "**Delhi airport to Agra** är en av de mest sökta sträckorna, och det är lätt att förstå. Vägen går runt storstaden och ut på en modern motorväg. Räkna med drygt fyra timmar inklusive en fikapaus.",
      ul(
        "**Du landar före 5:** åk direkt, sov några timmar i Agra och se monumentet i eftermiddagsljus.",
        "**Du landar mitt på dagen:** kom fram till middagen och gå in vid soluppgången.",
        "**Du landar efter 19:** sov i Aerocity och starta klockan 6."
      ),
      "Undvik fredagar, för då är Taj Mahal stängt. Allt om biljetter och portar finns i guiden [taxi Delhi till Taj Mahal](/sv-se/taxi-delhi-till-taj-mahal), och bilarna för just den här körningen på [taxi från flygplatsen till Agra](/delhi-airport-to-agra-taxi)."
    ),
    S("Från flygplatsen till Jaipur och Rajasthan",
      "Flygplatsen ligger på rätt sida av staden för den som ska till **Jaipur**. Du slipper centrum helt och är ute på landsvägen efter en halvtimme. Hela körningen tar fem till sex timmar med lunch.",
      "Landar du på förmiddagen hinner du fram före solnedgången. Landar du på kvällen väntar du till nästa morgon, eftersom tunga lastbilar dominerar vägen nattetid. Läs om [taxi från flygplatsen till Jaipur](/delhi-airport-to-jaipur-taxi).",
      "Med fem dagar kan du fortsätta till Agra och tillbaka, alltså [gyllene triangeln med taxi](/sv-se/gyllene-triangeln-taxi). Med tio dagar eller mer öppnar sig öknen och sjöarna. Då är vår guide till en [rundresa i Rajasthan](/sv-se/rundresa-rajasthan-med-chauffor) nästa steg."
    ),
    S("Från flygplatsen till Rishikesh, Amritsar och Chandigarh",
      table(
        ["Mål", "Körtid", "Bästa landningstid", "Sidan med mer"],
        [
          ["Rishikesh", "5 till 6 timmar", "Före 11", "[Taxi till Rishikesh och yogaskolorna](/sv-se/yogaresa-rishikesh-himalaya)"],
          ["Chandigarh", "5 timmar", "Före 14", "[Delhi till Chandigarh](/delhi-to-chandigarh-cab)"],
          ["Shimla", "8 till 9 timmar", "Sov först en natt", "[Delhi till Shimla](/delhi-to-shimla-cab)"],
          ["Amritsar", "8 timmar", "Före 8, annars dagen efter", "Fråga oss"],
        ],
        "Tiderna gäller normal trafik och ett stopp."
      ),
      "Ska du till ett [yogacenter med fast startdag](/sv-se/yogaresa-rishikesh-himalaya)? Kom till Indien dagen innan. En försenad väska eller ett missat byte ska inte kosta dig första lektionen. Mot bergen kör vi helst i dagsljus, för serpentinvägarna kräver pigga förare."
    ),
    {
      ...S("Vilken taxi rymmer era väskor?",
        "Räkna först kollin, sedan människor. Fyra vuxna får plats i en sedan, men inte tillsammans med fyra stora resväskor.",
        table(
          ["Sällskap", "Stora väskor", "Lagom bil"],
          [
            ["1 till 2", "2", "Sedan"],
            ["2 till 3", "3 till 4", "Ertiga"],
            ["4 till 5", "4 till 5", "Innova Crysta"],
            ["6 till 10", "8 till 10", "Minibuss med 12 platser"],
            ["11 till 20", "Fler än 10", "Minibuss med 16 till 26 platser"],
          ]
        ),
        "Skidfodral, barnvagn, golfbag eller hopfällbar rullstol? Skriv måtten i meddelandet. Det är tråkigt att upptäcka på parkeringen att luckan inte går att stänga. Är ni en förening eller stor släkt hjälper sidan om [gruppresa med minibuss](/sv-se/gruppresa-indien-minibuss) er vidare."
      ),
      photo: img("/guest-photos/delhi-airport-innova-guests.jpg", 960, 1200, "Fyra vuxna, fyra väskor och en stor bil", "Fyra glada resenärer med höga resväskor framför en vit bil med öppen himmel bakom sig"),
    },
    {
      ...S("Hämtning på flygplatsen med barn eller äldre",
        "Efter en natt på flyg är femtio meter långt för en tvååring. Bär mellanmål i handbagaget, för kön vid passen saknar både stolar och kiosk. Bilbarnstolar är ovanliga i Indien, så ta med en egen bältesstol och säg till att den ska monteras.",
        "Mor- och farföräldrar kan beställa rullstolshjälp hos flygbolaget. Gör det senast två dygn före avgång. Personalen följer då med genom kontrollerna och ända ut till bilen, och ofta går det fortare för hela familjen.",
        "Berätta för oss vem som behöver sitta fram eller kliva in lågt. En Innova Crysta har högre insteg än en vanlig personbil, och det märks för onda knän."
      ),
      photo: img("/guest-photos/nri-family-welcome-delhi-t3.jpg", 1000, 1333, "Familj strax efter landningen", "Fyra familjemedlemmar med orange blomsterkransar, blombukett och svarta resväskor under en skylt för T3"),
    },
    S("Byta terminal i Delhi: T1, T2 och T3",
      "Ska du vidare med inrikesflyg till Varanasi, Goa eller Kerala? Kontrollera terminalen på biljetten, för avståndet kan vara flera kilometer.",
      table(
        ["Från Terminal 3 till", "Gratis buss", "Annat sätt"],
        [
          ["Terminal 2", "Vid pelare 10, var tjugonde minut", "Gångtunnel vid pelare 18"],
          ["Terminal 1", "Vid pelare 10, var tjugonde minut", "Taxi från ankomstsidan"],
        ],
        "Enligt flygplatsens webbplats i december 2026. Visa boardingkortet i kiosken för att få busskupong."
      ),
      "Lämna **minst fyra timmar** mellan ett utrikesflyg och ett inrikesflyg på separata biljetter. Du ska genom passkontrollen, hämta bagaget, byta hus och checka in på nytt. Under högsäsong är fem timmar klokare."
    ),
    S("Mellanlandning i Delhi: hinner du se staden?",
      "Har du en lång **mellanlandning i Delhi** kan taxin bli din guide på fyra hjul. Du måste ha ett giltigt visum för att lämna terminalen, även för några timmar.",
      table(
        ["Tid mellan flygen", "Realistiskt"],
        [
          ["Under 7 timmar", "Stanna på flygplatsen"],
          ["7 till 9 timmar", "Måltid och promenad i Aerocity"],
          ["9 till 12 timmar", "Qutub Minar och en park i södra Delhi"],
          ["Över 14 timmar", "Heldag i staden eller, med god marginal, Agra"],
        ],
        "Räknat från landning till nästa avgång, med tre timmars incheckning inräknad."
      ),
      "Säg till vilken tid du måste vara tillbaka, så planerar vi baklänges från den. Trafiken på eftermiddagen är den stora risken, inte avstånden."
    ),
    S("E-Arrival Card India: fyll i före flyget",
      "Flygplatsen uppmanar utländska resenärer att lämna sina uppgifter digitalt i förväg och skriver att papperskorten snart försvinner. **E-Arrival Card India** är gratis och görs på den indiska statens webbplats eller i appen Su-Swagatam.",
      "Ha passnummer, flightnummer och adressen till första hotellet framför dig. Det tar några minuter. Spara bekräftelsen som bild i telefonen, för wifi i passkön är inget att lita på. En genomgång med bilder finns i vår artikel om [e-Arrival Card](/blog/india-e-arrival-card).",
      "Betala aldrig någon för den här blanketten. Sidor som tar en avgift är mellanhänder."
    ),
    S("Indiens valuta: rupier, bankomat och växling på flygplatsen",
      "**Indiens valuta** heter rupie och förkortas INR. Tusen **indiska rupier** motsvarar ungefär 113 kronor. Svenska kronor är svåra att växla, så ta med ett bankkort eller några eurosedlar.",
      ul(
        "**Bankomat:** oftast bäst kurs. Säg nej när skärmen erbjuder omräkning till kronor.",
        "**Växlingskontor:** bekvämt men dyrare. Växla bara det du behöver första dagen.",
        "**Småsedlar:** be om tior, femtior och hundralappar. Ingen kan ge tillbaka på 500."
      ),
      "Enligt de tullregler som pressen rapporterade i februari 2026 får du ta med högst 25 000 rupier i kontanter in i landet. Har du utländska sedlar värda mer än 5 000 dollar ska de deklareras. För första dygnet räcker det gott med 3 000 rupier, eftersom resten av taxin kan betalas enligt din bokningsbekräftelse."
    ),
    S("Wifi, eSIM och simkort på Delhi flygplats",
      "Terminal 3 har gratis wifi, men inloggningen kräver ett mobilnummer. Koden kommer som sms, och det strular ibland med svenska abonnemang. Förlita dig därför inte på det för att nå din förare.",
      "Enklast är ett **eSIM för Indien** som du köper och installerar hemma. Det kopplar upp sig när du slår av flygplansläget. Ett fysiskt **simkort** säljs i ankomsthallen mot pass och visum, men aktiveringen kan dröja några timmar.",
      "Oavsett lösning: spara förarens nummer, hotellets namn och en karta offline innan du lyfter. En skärmbild fungerar även när allt annat strejkar. WhatsApp är det sätt som nästan alla i Indien använder, så ha det klart på telefonen."
    ),
    S("Delhi väder och luftkvalitet när du landar",
      table(
        ["Månad", "När du kliver ut", "Kan påverka flyg och väg"],
        [
          ["Januari", "Kyligt, ofta under 10 grader på natten", "Tät dimma på morgonen"],
          ["Mars", "Behagligt", "Sällan problem"],
          ["Maj och juni", "Över 30 grader även sent på kvällen", "Dammstormar"],
          ["Juli till september", "Fuktigt och varmt", "Skyfall och vatten på gatorna"],
          ["November", "Milt men disigt", "Dålig luft, ibland dålig sikt"],
        ],
        "Typiskt väder. Titta på prognosen några dagar före avresan."
      ),
      "**Delhis luftkvalitet** är sämst från slutet av oktober till januari. Har du astma tar du med medicin i handbagaget och en tät mask. Be om stängda fönster och återcirkulerad luft i bilen. Planerar du att åka vidare mot Himalaya eller öknen samma dag är luften bättre redan efter någon timme. Hela årets siffror finns i guiden om [väder i Indien](/sv-se/indien-vader-basta-tid)."
    ),
    S("Om flyget är försenat eller inställt",
      "Vi följer flightnumret, så en försening på någon timme behöver du inte ens rapportera. Missar du däremot anslutningen får du nytt nummer och ny tid. Då måste du skriva till oss, annars bevakar vi fel plan.",
      ul(
        "**Ny flight samma dag:** skicka numret, vi flyttar hämtningen.",
        "**Nytt datum:** vi ser över hela planen, även hotell och vidare körning.",
        "**Inställt flyg:** meddela oss så snart du vet. Vad som gäller för förskottet står i din bekräftelse."
      ),
      "Dimmorna i december och januari orsakar flest ändringar, särskilt för plan som ska landa mellan 2 och 9 på morgonen. Lägg inte en dyr aktivitet på ankomstdagen under den perioden."
    ),
    S("Taxi till Delhi flygplats: när ska du lämna hotellet?",
      "På hemvägen är det du som måste passa tiden. Var på plats tre timmar före ett utrikesflyg. I Indien kontrollerar vakter pass och biljett redan vid terminalens dörr, så ha båda i handen.",
      table(
        ["Hotell i", "Flyg kl. 02.00", "Flyg kl. 10.00", "Flyg kl. 20.00"],
        [
          ["Aerocity", "22.30", "6.30", "16.30"],
          ["Södra Delhi", "21.45", "6.00", "15.45"],
          ["Connaught Place", "21.30", "5.45", "15.30"],
          ["Agra", "16.00", "0.30, sov hellre i Delhi", "10.30"],
        ],
        "Förslag på avfärd med marginal för köer."
      ),
      "Kommer du direkt från [Agra eller Jaipur](/sv-se/gyllene-triangeln-taxi) på hemresedagen bör du välja ett kvällsflyg. En punktering eller en festprocession kan kosta en timme, och det ska rymmas i planen."
    ),
    S("Flygplatser nära Delhi: Noida, Jaipur och Amritsar",
      "**Indira Gandhi Airport** har koden **DEL** och är den flygplats som nästan alla svenskar använder. Men det finns alternativ i norra Indien:",
      ul(
        "**Noida (Jewar):** den nya flygplatsen söder om staden. Utrikestrafiken väntas växa under 2027, så läs noga vilken flygplats som står på biljetten.",
        "**Jaipur:** bra slutpunkt efter en rundresa, ofta med byte vid Gulfen.",
        "**Amritsar:** praktisk för den som ska till Punjab.",
        "**Chandigarh:** för bergen, men mest inrikesflyg. Där finns [taxi från Chandigarh flygplats](/chandigarh-airport-taxi-service)."
      ),
      "Du kan alltså landa i en stad och flyga hem från en annan. Det spar en lång återresa, och bilen kan lämna dig vid valfri terminal."
    ),
    S("De första kronorna: vad kostar ankomstdagen?",
      table(
        ["Post", "Ungefär i rupier", "I kronor"],
        [
          ["Sedan i 8 timmar", "₹2 000", "226 kr"],
          ["Lunch för två på enkel restaurang", "₹800", "90 kr"],
          ["Vatten, te och frukt", "₹200", "23 kr"],
          ["eSIM eller simkort", "₹500", "56 kr"],
          ["Dricks till bärare och förare", "₹400", "45 kr"],
        ],
        "Egen uppskattning utom bilpriset. Hotell, parkering och inträden ingår inte."
      ),
      "Tillsammans blir det omkring 440 kronor för två personer. Dricks är frivilligt. Hundra rupier till en bärare och några hundra till föraren efter en hel dag uppskattas, men ingen ska kräva det av dig."
    ),
    S("Boka taxi från Delhi flygplats",
      "Kopiera listan, fyll i och skicka den på [WhatsApp](" + WA + "). Skriv gärna på engelska.",
      ul(
        "Flightnummer på sista flyget och datum i Indien",
        "Hotellets namn och telefonnummer",
        "Antal vuxna, barn och stora väskor",
        "Namn som ska stå på skylten",
        "Resmål efter Delhi, om du redan vet. Idéer och dagspriser finns under [bil med chaufför i Indien](" + HUB + ")"
      ),
      "Du får pris och biltyp i samma tråd. När förskottet är betalt är bilen din, och uppgifterna om föraren kommer före ankomst. Därefter återstår bara att packa."
    ),
  ],
  faqs: [
    Q("Vad kostar en taxi från Delhi flygplats till centrum?", "Det beror på adressen, biltypen och tiden på dygnet. Skicka hotellets namn, så får du ett fast skriftligt pris."),
    Q("Vilken terminal landar man på från Sverige?", "Terminal 3. Alla utrikesflyg till Indira Gandhi International Airport går dit."),
    Q("Finns det taxi på flygplatsen mitt i natten?", "Ja, dygnet runt. Med förbokning vet du dessutom vem som hämtar dig och vad det kostar."),
    Q("Hur långt är det från flygplatsen till New Delhi?", "Ungefär 17 km till Connaught Place. Det tar 35 minuter nattetid och upp till 70 minuter i rusningen."),
    Q("Finns det direktflyg från Stockholm till Delhi?", "Nej, inte när vi kontrollerade i december 2026. Air India och andra bolag säljer resor med byte."),
    Q("Hur många timmar före ligger Indien?", "Fyra och en halv timme under svensk vintertid, tre och en halv under sommartid."),
    Q("Väntar föraren om jag fastnar i passkön?", "Ja. Vi utgår från landningstiden och räknar med kontroll och bagage. Skriv när du har fått väskorna."),
    Q("Kan jag få en namnskylt?", "Ja, skriv vilket namn som ska stå där när du bokar."),
    Q("Är prepaid taxi säkert?", "Det är ett vettigt val för korta resor. Behåll kvittot tills du är framme."),
    Q("Går det att ta tunnelbana till hotellet?", "Till New Delhi Station tar det cirka 20 minuter. Därifrån behöver de flesta en taxi sista biten."),
    Q("Vad heter flygplatsen i Delhi?", "Indira Gandhi International Airport, förkortat IGI eller DEL."),
    Q("Kan jag åka direkt till Agra efter landning?", "Ja, det tar drygt fyra timmar. Landar du sent på kvällen är det bättre att sova först."),
    Q("Hur mycket kontanter behöver jag vid ankomst?", "Runt 3 000 rupier räcker för mat, vatten och dricks första dygnet."),
    Q("Kan man växla svenska kronor på flygplatsen?", "Räkna inte med det. Ta ut rupier i en bankomat eller växla euro."),
    Q("Har Delhi flygplats gratis wifi?", "Ja i Terminal 3, men du behöver ett mobilnummer som tar emot sms."),
    Q("Hur många ryms i en flygplatstaxi?", "Två till tre med bagage i en sedan, fyra till fem i Innova Crysta och fler i minibuss."),
    Q("Finns barnstol i bilen?", "Räkna inte med det. Ta med en egen och säg till vid bokningen."),
    Q("Kan ni hämta på Terminal 1 eller 2?", "Ja, även vid inrikesflyg. Uppge terminalen som står på biljetten."),
    Q("Vad händer om mitt flyg är sent?", "Hämtningen flyttas efter ny landningstid. Byter du flight måste du skicka det nya numret."),
    Q("När ska jag åka till flygplatsen på hemresan?", "Var där tre timmar före avgång. Från centrala Delhi lägger du till en och en halv timme för trafiken."),
    Q("Kan samma förare köra oss hela semestern?", "Ofta ja, om du bokar hela rutten samtidigt. Då betalar du dagpris."),
    Q("Hur tidigt ska jag boka?", "En vecka räcker normalt. Till jul, nyår och Diwali är tre till fyra veckor säkrare."),
  ],
}
