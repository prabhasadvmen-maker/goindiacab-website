import type { InternationalPage } from "@/src/data/internationalPages"
import type { RateLabels } from "./helpers"
import { fleetTable } from "./fleet"
import { p, h3, ul, ol, table, localRates, WA } from "./helpers"

// Checked 31 December 2026. Keyword data: Keyword Planner, location Sweden. Exchange rate: 1 SEK = ₹8.86 (30 December 2026), same as "sv" in ./fleet.
// Trip fares: km x published rate (min. 250 km a day) + ₹500 driver allowance a day.
const SV_RATES: RateLabels = {
  vehicle: "Bil",
  seats: "Platser",
  pkg80: "8 tim / 80 km",
  pkg100: "10 tim / 100 km",
  extraKm: "Extra km",
  perKm: "Pris per km",
  localCaption: "Timpris för taxi inom Delhi med omnejd, per bil. Vägtullar, parkering, delstatsskatt, nattillägg och GST tillkommer om offerten inte säger något annat.",
  outCaption: "",
  tempo: "Tempo Traveller",
  seatsWord: "platser",
}

export const svSE: InternationalPage = {
  locale: "sv-SE",
  code: "se",
  country: "Sverige",
  short: "Sverige",
  flag: "🇸🇪",
  lang: "sv",
  inlineLinks: true,
  related: ["nb-NO", "da-DK", "fi-FI", "de-DE"],
  h1: "Taxi i Indien med privat chaufför",
  h1Tagline: "för resenärer från Sverige",
  h1Stacked: true,
  metaTitle: "Taxi i Indien 2027: rundresa med chaufför från Delhi",
  metaDescription:
    "Taxi i Indien med privat chaufför: hämtning på Delhi flygplats, Taj Mahal, Jaipur och Rajasthan. Priser 2027 i kronor, visum, väder och tips för svenskar.",
  metaDescriptionShort: "Taxi med chaufför från Delhi, priser i kronor och reseråd för svenskar",
  primaryKeyword: "taxi i Indien",
  secondaryKeywords: [
    "taxi Indien", "rundresa Indien", "resa till Indien", "Indien resa", "taxi Delhi", "Delhi flygplats", "gyllene triangeln Indien", "Taj Mahal resa",
    "visum till Indien", "Indien väder", "vaccination Indien", "gruppresa Indien", "yogaresa Indien", "norra Indien",
  ],
  intro:
    "Planerar du en resa till Indien från Stockholm, Göteborg eller Malmö? Boka **taxi med privat chaufför** för flygplatsen, en dag vid Taj Mahal eller hela rundresan. Du får priset skriftligt innan du reser. Sök ovan eller [skicka din resplan på WhatsApp](" + WA + ").",
  ui: {
    hub: "Internationella resenärer",
    relatedServices: "Relaterade tjänster",
    moreWays: "Fler sätt att resa",
    searchBook: "Sök och boka taxi",
    otherCountries: "Reser du från ett annat land?",
    allCountries: "Alla länder",
    faqTitle: "Vanliga frågor om taxi i Indien",
  },
  sections: [
    {
      kind: "intro",
      heading: "Taxi i Indien för svenska resenärer",
      blocks: [
        p("**Go India Cab är ett taxibolag i Delhi som kör resenärer i norra Indien.** Du hyr en bil där chauffören ingår. Den kan hämta dig [på flygplatsen](/sv-se/taxi-delhi-flygplats), köra dig mellan museerna i Delhi under en dag eller följa med på en [rundresa i två veckor](/sv-se/rundresa-rajasthan-med-chauffor). Bilen delas aldrig med främmande passagerare."),
        p("Du väljer städer, hotell och tempo. Chauffören sköter trafiken, parkeringen och betalstationerna. Vill ni stanna för en kopp te, en utsikt eller en toalettpaus räcker det att säga till."),
        p("Vi säljer inte flygbiljetter, hotellrum eller guidade paketresor. Vår del av resan är cab, chaufför och en tydlig offert. Kontoret svarar på engelska och hindi. Chaufförerna talar hindi och i regel enkel engelska, men ingen av dem talar svenska."),
      ],
    },
    {
      kind: "other",
      heading: "Pris för taxi i Indien 2027 i kronor",
      blocks: [
        p("Här är hela prislistan för resor utanför Delhi. En dag på vägen räknas som minst 250 km. I dagspriset ingår också ₹500 till chaufförens mat och övernattning."),
        fleetTable("sv", [7, 14], "Priser 2027 per bil, inte per person. 1 krona är ungefär ₹8,86 (30 december 2026). Vägtullar, parkering, delstatsskatt och GST tillkommer."),
        p("Dela priset på antalet resenärer innan du väljer. Två personer i en sedan betalar ungefär 185 kronor var per dag. Fyra vänner i en Innova Crysta hamnar runt 127 kronor var. Tio personer i en [minibuss med tolv platser](/sv-se/gruppresa-indien-minibuss) betalar omkring 68 kronor var."),
        p("Beloppen i kronor är till för att jämföra och ändras med växelkursen. Priset i rupier i din skriftliga offert är det som gäller."),
      ],
    },
    {
      kind: "other",
      heading: "Vad ingår i taxipriset?",
      blocks: [
        table(
          ["Kostnad", "Ingår?", "Bra att veta"],
          [
            ["Bil, bränsle och chaufför", "Ja", "För avtalade dagar och kilometer"],
            ["Chaufförens mat och sovplats", "Ja, ₹500 per dag", "Du bokar inget extra rum"],
            ["Vägtullar", "Nej", "Betalas efter vägen ni kör"],
            ["Parkering", "Nej", "Små summor vid sevärdheter och hotell"],
            ["Delstatsskatt", "Nej", "Tas ut när taxin kör in i en ny delstat"],
            ["GST", "Nej", "Indisk moms, visas på egen rad"],
            ["Inträden och guide", "Nej", "Köps av dig på plats eller på nätet"],
          ],
          "Jämför alltid samma rader när du tar in pris från flera bolag."
        ),
        p("Ett lågt kilometerpris säger inte så mycket om tullar och chaufförens dagpenning saknas. Be därför om hela summan med varje post utskriven. Hur tullarna ser ut på en vanlig sträcka visar vår sida om [vägtullar mellan Delhi och Agra](/delhi-to-agra-toll-charges)."),
      ],
    },
    {
      kind: "why",
      heading: "Så skiljer sig taxi i Indien från taxi i Sverige",
      blocks: [
        p("Hemma tar man en taxi för en kort resa och tittar på taxametern. I Indien hyr många en cab för hela dagar. Då är det antalet kilometer och dagar som styr priset, inte minuterna i en bilkö."),
        ul(
          "**Priset bestäms före resan.** Du får det skriftligt och behöver inte pruta vid trottoaren.",
          "**Chauffören väntar.** Medan ni går runt i ett palats står bilen parkerad med väskorna i.",
          "**Samma person kör.** På en rundresa har ni i normalfallet en och samma chaufför hela vägen.",
          "**Gul skylt betyder yrkestrafik.** Registreringsskylten på en vanlig indisk taxi är gul med svart text.",
          "**Vänstertrafik.** Bilarna är högerstyrda, så passageraren fram sitter till vänster."
        ),
        p("Kan man köra själv? Det finns hyrbilar i de stora städerna, men vi avråder nybörjare. Tung trafik, tutande lastbilar, kor på vägbanan och oklara filer gör körningen tröttande. Våra bilar hyrs bara ut med chaufför."),
      ],
    },
    {
      kind: "airport",
      heading: "Flyg till Delhi och taxi från Delhi flygplats",
      blocks: [
        p("**Flyg från Stockholm till Delhi går normalt med ett byte.** När vi kontrollerade i december 2026 fanns inget direktflyg på sträckan. Vanliga bytesplatser är Frankfurt, Zürich, Helsingfors, Istanbul och städerna vid Persiska viken. Från Göteborg gäller samma sak, och för den som bor i Skåne ligger Kastrup närmast. Tidtabeller ändras, så kontrollera alltid hos flygbolaget."),
        p("Många plan landar sent på kvällen eller tidigt på morgonen. Då är det skönt att en förbokad taxi redan väntar. Skicka flightnumret, så kan vi följa ankomsten och flytta hämtningen om planet är försenat."),
        ol(
          "Fyll i det kostnadsfria e-Arrival Card på nätet inom tre dygn före ankomst. Så gör du: [guide till e-Arrival Card](/blog/india-e-arrival-card).",
          "Gå genom passkontrollen med pass och utskrivet visumbesked.",
          "Hämta väskorna och ta ut lite kontanter till första dagen.",
          "Skriv till oss på WhatsApp. Du får chaufförens namn, telefonnummer och bilens nummer.",
          "Jämför registreringsskylten med meddelandet innan du sätter dig."
        ),
        p("Till centrala Delhi tar det ofta 30 till 60 minuter. Alla priser och körtider har vi samlat i guiden [taxi från Delhi flygplats](/sv-se/taxi-delhi-flygplats). Du kan också hoppa över storstaden och åka direkt till [Agra från flygplatsen](/delhi-airport-to-agra-taxi) eller till [Jaipur från flygplatsen](/delhi-airport-to-jaipur-taxi). Efter ett nattflyg rekommenderar vi ändå en natt i Delhi först."),
      ],
    },
    {
      kind: "other",
      heading: "Tidsskillnad mellan Sverige och Indien",
      blocks: [
        p("**Indien ligger 4 timmar och 30 minuter före Sverige på vintern och 3 timmar och 30 minuter före på sommaren.** Indien ställer aldrig om klockan. Svensk sommartid börjar den 28 mars 2027 och slutar den 31 oktober 2027."),
        table(
          ["Klockan i Sverige", "Indien på vintern", "Indien på sommaren"],
          [
            ["08.00", "12.30", "11.30"],
            ["12.00", "16.30", "15.30"],
            ["18.00", "22.30", "21.30"],
            ["22.00", "02.30 nästa dag", "01.30 nästa dag"],
          ]
        ),
        p("Tänk på datumet när du bokar. Ett plan som lyfter från Arlanda på fredag eftermiddag kan landa i Delhi på lördag morgon. Ge oss alltid **ankomstdagen i Indien**. Taxibokningen är öppen dygnet runt, så du kan skriva efter jobbet hemma även om det är natt i Delhi."),
      ],
    },
    {
      kind: "other",
      heading: "Visum till Indien för svenska medborgare",
      blocks: [
        p("**Ja, du behöver visum till Indien med svenskt pass.** De flesta turister söker e-visum på nätet. Passet ska vara giltigt i minst sex månader. Ett svenskt nationellt id-kort räcker inte."),
        table(
          ["e-visum för turister", "Officiell avgift"],
          [
            ["30 dagar, ankomst april till juni", "10 USD"],
            ["30 dagar, ankomst juli till mars", "25 USD"],
            ["1 år", "40 USD"],
            ["5 år", "200 USD"],
          ],
          "Avgifter för Sverige enligt listan på indianvisaonline.gov.in, december 2026. Bankens kortavgift tillkommer. Beloppet i ansökan är det som gäller."
        ),
        p("Skicka ansökan **senast fyra dagar före ankomst**, men helst ett par veckor innan. Använd bara **indianvisaonline.gov.in**. Flera privata webbplatser liknar den officiella men lägger på egna avgifter. Fotokrav, handläggningstid och ansökan steg för steg finns i vår guide till [visum till Indien](/sv-se/visum-till-indien)."),
        p("Vi söker inte visum åt resenärer. Behöver du visa hur du ska resa kan vi skicka en skriftlig bekräftelse på din taxibokning med datum och rutt."),
      ],
    },
    {
      kind: "outstation",
      heading: "Taxi från Delhi till Taj Mahal i Agra",
      blocks: [
        p("Agra ligger ungefär 230 km från Delhi. På motorvägen Yamuna Expressway tar resan cirka fyra timmar åt varje håll. Med sedan börjar priset på **₹4 284 (484 kr) för enkel resa** och **₹6 048 (683 kr) för tur och retur samma dag**."),
        table(
          ["Tid", "Dagstur till Taj Mahal"],
          [
            ["05.30", "Taxin hämtar vid hotellet i Delhi"],
            ["09.30", "Framme i Agra, besök i Taj Mahal"],
            ["12.30", "Lunch"],
            ["14.00", "Agra Fort, den röda fästningen"],
            ["16.00", "Hemresa mot Delhi"],
            ["20.30", "Åter vid hotellet"],
          ],
          "Ungefärliga tider. Vinterdimma och köer kan göra dagen längre."
        ),
        p("En dag räcker för de två största sevärdheterna. Vill du se Taj Mahal vid soluppgången är det bättre att sova i Agra. Då hinner du dessutom över till trädgården Mehtab Bagh på andra sidan floden före solnedgången. Priser för alla bilar, portar och tidsplan finns i guiden [taxi Delhi till Taj Mahal](/sv-se/taxi-delhi-till-taj-mahal)."),
      ],
    },
    {
      kind: "other",
      heading: "Taj Mahal biljett och öppettider",
      blocks: [
        p("**En biljett för utländska besökare kostar ₹1 100, ungefär 124 kronor.** Vill du gå in i själva mausoleet betalar du ₹200 till. Barn under 15 år går in gratis. Köp helst biljetten på nätet, så slipper du en av köerna."),
        p("**Taj Mahal är stängt på fredagar.** Kontrollera veckodagen innan du bokar [taxi till Taj Mahal](/sv-se/taxi-delhi-till-taj-mahal). Övriga dagar öppnar området omkring en halvtimme före soluppgången och stänger omkring en halvtimme före solnedgången."),
        p("Bilar får inte köra ända fram. Chauffören stannar vid parkeringen, och sista biten går du eller åker elfordon. Ta med pass, mobil och en liten väska. Mat, tobak och stativ stoppas i kontrollen. Mer om ljus och årstider finns i [bästa tiden att besöka Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Gyllene triangeln i Indien med taxi",
      blocks: [
        p("**Gyllene triangeln** är rundan Delhi, Agra och Jaipur. Den är ungefär 720 km lång och passar bra som första resa i Indien. Fem dagar ger lagom tempo."),
        table(
          ["Dag", "Sträcka", "Det här hinner ni"],
          [
            ["1", "Delhi", "Humayuns grav, India Gate, Qutub Minar"],
            ["2", "Delhi till Agra", "Agra Fort, kvällsljus över floden"],
            ["3", "Agra till Jaipur", "Taj Mahal tidigt, Fatehpur Sikri på vägen"],
            ["4", "Jaipur", "Amber Fort, City Palace, basaren"],
            ["5", "Jaipur till Delhi", "Hawa Mahal på morgonen, sedan hemväg"],
          ],
          "Fem dagar kostar cirka ₹16 250 (1 834 kr) med sedan eller ₹22 500 (2 540 kr) med Innova Crysta, upp till 1 250 km."
        ),
        p("Har ni sju dagar kan ni lägga till Ranthambore och leta efter tiger. Se rutten [gyllene triangeln med Ranthambore](/golden-triangle-with-ranthambore-cab) eller börja med översikten [gyllene triangeln med taxi: dag för dag](/sv-se/gyllene-triangeln-taxi)."),
      ],
    },
    {
      kind: "other",
      heading: "Jaipur: den rosa staden med bil och chaufför",
      blocks: [
        p("Jaipur ligger omkring 270 km från Delhi, fem till sex timmar med cab. En dagstur går att göra, men då blir halva dagen bilresa. **Stanna hellre en natt.** Två dagar tur och retur med sedan kostar ungefär ₹6 940 (783 kr), räknat på 540 km."),
        p("Börja med Amber Fort när porten öppnar, innan värmen och bussarna kommer. Fortsätt till stadspalatset och solurens park Jantar Mantar, som ligger intill varandra. Hawa Mahal fotograferas bäst från gatan på förmiddagen, när solen lyser på fasaden."),
        p("I Jaipur vill många sälja smycken och tyger. Säg till chauffören om ni inte vill stanna vid butiker, så blir det så. Fler detaljer om vägen finns på sidan [taxi från Delhi till Jaipur](/delhi-to-jaipur-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "Rundresa i Rajasthan med chaufför: två veckor",
      blocks: [
        p("Rajasthan passar bra för en **rundresa i Indien** med bil. Mellan städerna är det oftast tre till sex timmar, och nästan varje stopp har en borg eller ett palats."),
        table(
          ["Dagar", "Rutt med taxi", "Därför stannar ni"],
          [
            ["1 och 2", "Delhi", "Vila och stadstur"],
            ["3", "Delhi till Agra", "Taj Mahal"],
            ["4 till 6", "Agra till Jaipur", "Amber Fort, marknader, hantverk"],
            ["7", "Jaipur till Pushkar", "Helig sjö och små gränder"],
            ["8 och 9", "Pushkar till Jodhpur", "Mehrangarh och de blå husen"],
            ["10 till 12", "Jodhpur till Udaipur", "Templet i Ranakpur, sjöar och palats"],
            ["13 och 14", "Udaipur till Delhi", "Två dagar på väg, eller flyg"],
          ],
          "Fjorton dagar kostar cirka ₹45 500 (5 135 kr) med sedan eller ₹63 000 (7 111 kr) med Innova Crysta, upp till 3 500 km."
        ),
        p("Tänker ni flyga hem från Udaipur måste bilen ändå köras tillbaka till Delhi. Vi visar den kostnaden i offerten, så att ni kan jämföra. **Jaisalmer** och öknen kräver minst tre dagar till, eftersom staden ligger långt i väster. Rutter för 7, 10 och 14 dagar finns i guiden [rundresa i Rajasthan med taxi](/sv-se/rundresa-rajasthan-med-chauffor)."),
        p("Läs om vägarna var för sig: [Delhi till Pushkar](/delhi-to-pushkar-cab-service), [Delhi till Jodhpur](/delhi-to-jodhpur-cab-service) och [Delhi till Udaipur](/delhi-to-udaipur-cab-service)."),
      ],
    },
    {
      kind: "city",
      heading: "Taxi i Delhi per timme",
      blocks: [
        p("För en dag i staden bokar du **taxi i Delhi** per timme. Chauffören släpper av er vid entrén, parkerar och kommer tillbaka när ni ringer."),
        localRates(SV_RATES),
        p("Åtta timmar med sedan motsvarar cirka 226 kronor och tio timmar cirka 271 kronor. Välj tio timmar om ni bor långt från centrum eller vill äta middag ute innan ni åker till hotellet. Fler paket finns på sidan om [cab i Delhi](/cab-service-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Delhi sevärdheter: vad hinner man på en dag?",
      blocks: [
        p("Börja vid Humayuns grav, där trädgården är lugn på morgonen. Åk vidare till India Gate och gå en stund i Lodhi Garden. Efter lunch passar Lotustemplet eller Qutub Minar, ett torn i sten som är drygt 70 meter högt."),
        p("Spara Gamla Delhi till en egen förmiddag. Gränderna runt Chandni Chowk är för trånga för bilar. Taxin väntar utanför, och ni tar en cykelriksha genom kryddmarknaden och fram till moskén Jama Masjid. Kom överens om rikshans pris innan ni kliver upp."),
        p("Tre saker att planera för: Röda fortet är stängt på måndagar, liksom Lotustemplet. I Akshardham måste mobil och kamera lämnas in. Vid bönetid släpps besökare inte in i Jama Masjid."),
      ],
    },
    {
      kind: "other",
      heading: "Yogaresa till Rishikesh och Himalaya",
      blocks: [
        p("**Rishikesh** är målet för många som söker en yogaresa i Indien. Staden ligger vid Ganges, omkring 240 km från Delhi, och resan tar fem till sex timmar med taxi. Tre dagar med sedan kostar cirka ₹9 750 (1 100 kr). Kurser och boende bokar du direkt hos skolan. Se priser, ashram och färdig rutt i guiden [cab till Rishikesh från Delhi](/sv-se/yogaresa-rishikesh-himalaya)."),
        p("Stanna gärna i Haridwar på vägen, där hundratals små lampor sätts ut på floden varje kväll. I Rishikesh serveras nästan bara vegetarisk mat, och alkohol säljs inte i staden."),
        p("Vill du se höga berg fortsätter vägen norrut. **Shimla och Manali** behöver en vecka: sju dagar kostar cirka ₹22 750 (2 568 kr) med sedan eller ₹31 500 (3 555 kr) med Innova Crysta. **Dharamshala**, där Dalai lama bor, ligger omkring 480 km från Delhi. Räkna med fyra eller fem dagar. För den som ska vandra i Himalaya kör vi till startorten och hämtar på avtalad dag."),
        p("Jämför bergsvägarna: [Delhi till Rishikesh](/delhi-to-rishikesh-cab), [Delhi till Shimla](/delhi-to-shimla-cab), [Delhi till Manali](/delhi-to-manali-cab) och [Delhi till Dharamshala](/delhi-to-dharamshala-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Varanasi och Ganges: flyg dit, taxi på plats",
      blocks: [
        p("**Varanasi** ligger omkring 820 km från Delhi. Med bil blir det en mycket lång dag eller två dagar. De flesta flyger därför från Delhi och bokar en [taxi i Varanasi](/popular-routes/cab-service-in-varanasi) för flygplatsen och utflykterna."),
        p("Två nätter räcker för en båttur i gryningen, kvällsceremonin vid floden och en halvdag i Sarnath, där Buddha enligt traditionen höll sin första predikan. Bilar kommer inte ända ner till trapporna vid Ganges. Packa lätt, för sista biten till hotellet går ofta till fots."),
        p("Vid floden pågår kremeringar öppet. Stå på avstånd och låt kameran vara nere."),
      ],
    },
    {
      kind: "other",
      heading: "Amritsar och Golden Temple",
      blocks: [
        p("**Golden Temple** i Amritsar är sikhernas heligaste plats. Templet är öppet dygnet runt, inträdet är gratis och i det stora köket får alla en måltid. Täck håret, ta av skorna och tvätta fötterna vid ingången."),
        p("Från Delhi är det ungefär 450 km, sju till åtta timmar med cab. Åk upp en dag, stanna två nätter och kör hem den fjärde. UD avråder från resor inom tio kilometer från gränsen mot Pakistan, så hoppa över gränsceremonin i Attari och läs UD:s aktuella råd före resan. Aktuella priser finns på [taxi från Delhi till Amritsar](/delhi-to-amritsar-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Safari i Indien: Ranthambore eller Jim Corbett",
      blocks: [
        p("Två nationalparker går att nå med taxi från Delhi. **Ranthambore** i Rajasthan ligger mellan Agra och Jaipur och är lätt att lägga in i [gyllene triangeln](/sv-se/gyllene-triangeln-taxi). **Jim Corbett** ligger vid foten av Himalaya, omkring 250 km från Delhi, och har mer skog och fågelliv."),
        p("Safarin körs i parkens egna jeepar, inte i vår bil. Platserna är begränsade, så boka den i god tid och ta med passet du bokade med. Ingen kan lova att du får se en tiger. Två eller tre turer ger bättre chans än en enda."),
        p("Kärnområdet i Ranthambore brukar vara stängt under monsunen, juli till september. Väg och restid till den andra parken finns på [Delhi till Jim Corbett](/delhi-to-jim-corbett-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Rundresa Indien: 7, 10 eller 14 dagar?",
      blocks: [
        table(
          ["Tid", "Förslag på rutt", "Passar"],
          [
            ["7 dagar", "Delhi, Agra, Ranthambore, Jaipur", "Första resan, sportlov"],
            ["10 dagar", "Delhi, Agra, Jaipur, Jodhpur, Udaipur, flyg åter", "Den som gillar borgar och sjöar"],
            ["10 dagar", "Delhi, Agra, Haridwar, Rishikesh", "[Yoga och lugnare dagar](/sv-se/yogaresa-rishikesh-himalaya)"],
            ["14 dagar", "Delhi, Agra, Rajasthan runt", "Par och vänner som vill se mycket"],
            ["14 dagar", "Delhi, Amritsar, Dharamshala, Shimla", "Berg och svalare luft"],
          ]
        ),
        p("Välj en region och håll dig till den. **Norra Indien** räcker gott för två veckor. Kerala och Goa ligger mer än 1 800 km söderut och är en egen resa med inrikesflyg."),
        p("Ett bra mått är högst fyra till fem timmar i bilen en vanlig dag och en helt ledig dag var tredje eller fjärde dag. Byt hellre hotell färre gånger. Då hinner ni sitta ner på ett kafé, inte bara bocka av en lista."),
      ],
    },
    {
      kind: "other",
      heading: "Gruppresa till Indien med egen minibuss",
      blocks: [
        p("En vanlig **gruppresa till Indien** har reseledare, fasta tider och ett sällskap du inte känner. Med en egen minibuss väljer ni själva vilka som åker med och var ni stannar. Det passar vänner, föreningar, yogagrupper, arbetskamrater och pensionärer som vill ta det lugnt."),
        table(
          ["Antal med väskor", "Minibuss", "Pris per dag", "Per person"],
          [
            ["6", "Tempo Traveller, 9 platser", "₹5 500 (621 kr)", "cirka 103 kr"],
            ["10", "Tempo Traveller, 12 platser", "₹6 000 (677 kr)", "cirka 68 kr"],
            ["14", "Tempo Traveller, 16 platser", "₹6 750 (762 kr)", "cirka 54 kr"],
            ["18", "Tempo Traveller, 20 platser", "₹7 500 (847 kr)", "cirka 47 kr"],
            ["24", "Tempo Traveller, 26 platser", "₹8 500 (959 kr)", "cirka 40 kr"],
          ],
          "250 km och chaufförens dagpenning ingår. Tullar, parkering, delstatsskatt och GST tillkommer."
        ),
        p("Vi står för minibuss och chaufför. Hotell, måltider och guide ordnar ni själva eller genom en researrangör. Fyll inte varje stol om alla har stora resväskor. Åtta personer sitter betydligt bättre i en buss med tolv platser."),
        p("Utse en person som pratar med chauffören. Bestäm nästa dags starttid vid middagen, och räkna in extra tid för fotostopp. För äldre resenärer är två kortare besök om dagen bättre än fyra. Rutter, tidsplan och kostnad per person står i guiden [gruppresa Indien med minibuss](/sv-se/gruppresa-indien-minibuss). Fler bilder finns på [Tempo Traveller i Delhi](/tempo-traveller-on-rent-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Vilken taxi ska du boka?",
      blocks: [
        ul(
          "**Sedan (Dzire eller Etios):** två vuxna med var sin resväska. Lägst pris på långa sträckor.",
          "**Ertiga eller Carens:** tre eller fyra personer. Sista raden fälls när väskorna behöver plats.",
          "**Innova Crysta:** fyra eller fem personer, långa resenärer och bergsvägar.",
          "**Tempo Traveller:** från sex personer när alla vill åka tillsammans."
        ),
        p("Alla bilar har luftkonditionering. Är någon i sällskapet över 1,90 rekommenderar vi Crysta även för två personer, eftersom baksätet i en sedan är ganska trångt. Har någon svårt med höga insteg ska ni nämna det, så föreslår vi en lägre bil."),
      ],
    },
    {
      kind: "other",
      heading: "Taxi, tåg eller inrikesflyg i Indien?",
      blocks: [
        table(
          ["Färdsätt", "Bäst för", "Nackdel"],
          [
            ["Privat taxi", "Sträckor upp till sex timmar, familjer, mycket bagage", "Långsamt på mycket långa resor"],
            ["Tåg", "En lång direkt resa, till exempel över natten", "Populära avgångar säljer slut"],
            ["Inrikesflyg", "Varanasi, Goa, Kerala, hemresa från Udaipur", "Väntetid och viktgräns för väskor"],
            ["Autoriksha", "Korta turer i staden", "Öppen, bullrig och utan plats för väskor"],
          ]
        ),
        p("Det går bra att blanda. Många tar taxi för Delhi, Agra och Rajasthan och flyger sista sträckan. Skicka tågets eller flygets nummer, så möter bilen er där. Räkna med hela vägen från dörr till dörr när ni jämför: två tågbiljetter och fyra lokala bilar kan kosta nästan lika mycket som en egen cab."),
      ],
    },
    {
      kind: "other",
      heading: "Indien väder: när ska man åka?",
      blocks: [
        p("**Bästa tiden för en taxiresa i norra Indien är oktober till mars.** Då är det torrt, och dagarna är behagliga för den som är van vid svenskt klimat. Siffror för varje månad och förslag på rutter finns i guiden [taxi från Delhi och Indien väder](/sv-se/indien-vader-basta-tid)."),
        table(
          ["Månad", "Väder i Delhi", "Passar för", "Tänk på"],
          [
            ["Januari", "Cirka 7 till 20 °C", "Rajasthan och stadsbesök", "Dimma på morgonen, kalla rum"],
            ["Februari och mars", "Milt, sedan varmt", "Nästan allt", "Fler gäster runt Holi"],
            ["April till juni", "Ofta över 40 °C", "Shimla och Manali", "Stark hetta på slätten"],
            ["Juli till september", "Hett, fuktigt och regn", "Grönt Rajasthan", "Jordskred i bergen"],
            ["Oktober och november", "Varmt och torrt", "Gyllene triangeln", "Dålig luft i Delhi, trafik vid Diwali"],
            ["December", "Cirka 8 till 23 °C", "Borgar och marknader", "Dimma och högre hotellpriser"],
          ]
        ),
        h3("Resa till Indien på sportlovet, påsken eller höstlovet 2027"),
        p("**Sportlovet** i februari och början av mars ligger mitt i den bästa perioden. **Holi** firas den 22 mars 2027, sex dagar före påskdagen. **Diwali** infaller den 29 oktober 2027, precis före höstlovet i vecka 44. Boka taxi och rum tidigt till de dagarna."),
        p("Om du reser vid jul bör du lägga bilresorna mitt på dagen. Dimman är tätast tidigt på morgonen, och chauffören kan behöva vänta tills sikten är bra."),
      ],
    },
    {
      kind: "other",
      heading: "Vad kostar en resa till Indien från Sverige?",
      blocks: [
        p("Flyget blir ofta den största posten. Väl på plats är Indien billigt jämfört med Sverige, och egen bil med chaufför kostar mindre än många tror. Så här blir taxidelen för två personer i en sedan:"),
        table(
          ["Resa", "Taxi för två", "Per person"],
          [
            ["Två dagar i Delhi och en dag i Agra", "₹10 048 (1 134 kr)", "cirka 567 kr"],
            ["Gyllene triangeln, 5 dagar", "₹16 250 (1 834 kr)", "cirka 917 kr"],
            ["Agra och Rajasthan, 14 dagar", "₹45 500 (5 135 kr)", "cirka 2 568 kr"],
          ],
          "Tullar, parkering, delstatsskatt och GST tillkommer. Flyg, hotell, mat och biljetter ingår inte."
        ),
        p("Lägg till [visum](/sv-se/visum-till-indien), vaccinationer, försäkring, inträden och dricks. Utländska besökare betalar mer än indier vid stora monument, så skriv upp vilka ni verkligen vill se."),
      ],
    },
    {
      kind: "other",
      heading: "Valuta i Indien: kontanter, kort och Swish",
      blocks: [
        p("**Valutan heter rupie och skrivs ₹ eller INR.** Swish fungerar inte i Indien. Den mobilbetalning du ser överallt, UPI, är i första hand gjord för indiska bankkonton."),
        ul(
          "Ta ut rupier i en bankomat på flygplatsen eller i en bank i stan.",
          "Be om små sedlar. En tebod kan sällan växla ₹500.",
          "Kort går bra på de flesta hotell och större restauranger.",
          "Säg till banken att du ska resa, och ha gärna två olika kort.",
          "Välj betalning i rupier om terminalen frågar. Då räknar din egen bank om beloppet."
        ),
        p("Taxin betalas i rupier. En förskottsbetalning på 15 % bekräftar bokningen, och resten betalas så som det står i bekräftelsen."),
      ],
    },
    {
      kind: "other",
      heading: "Vaccination till Indien och hälsa på resan",
      blocks: [
        p("Kontakta en vaccinationsmottagning i god tid, gärna **sex till åtta veckor före avresan**. De ser vilka vaccin du redan har och vad som behövs för just din rutt. Vi är ett taxibolag och ger inga medicinska råd."),
        ul(
          "Drick vatten ur förseglad flaska, även när du borstar tänderna.",
          "Ät mat som lagas medan du väntar och serveras het.",
          "Avstå från is, sallad och skuren frukt de första dagarna.",
          "Ta med handsprit, vätskeersättning och dina egna mediciner i originalförpackning.",
          "Säg till chauffören direkt om du mår dåligt. Det går alltid att stanna."
        ),
        p("Kontrollera att reseförsäkringen täcker sjukvård och hemtransport. Hemförsäkringens reseskydd gäller ofta bara ett visst antal dagar."),
      ],
    },
    {
      kind: "other",
      heading: "Indien säkerhet: råd för kvinnor och ensamresenärer",
      blocks: [
        p("Läs först UD:s aktuella reseinformation för Indien, eftersom läget kan ändras. I december 2026 avrådde UD från resor till Jammu och Kashmir och till området närmast gränsen mot Pakistan. De vanliga turiststäderna tar emot mängder av besökare varje dag, men försiktighet lönar sig."),
        ul(
          "Boka taxin i förväg i stället för att följa med någon som ropar utanför terminalen.",
          "Skicka bilens nummer och din position till någon hemma.",
          "Planera så att du kommer fram före mörkret.",
          "Lita inte på den som säger att ditt hotell har brunnit eller att monumentet är stängt. Ring och fråga själv.",
          "Nödnumret är **112**, precis som i Sverige."
        ),
        p("Reser du ensam som kvinna är en egen bil med samma chaufför enklare än ständiga byten. Sitt i baksätet, klä dig så att axlar och knän är täckta och säg ifrån kort och tydligt om något känns fel. Vårt kontor går att nå dygnet runt under resan."),
      ],
    },
    {
      kind: "other",
      heading: "Indien med barn: taxi för familjer",
      blocks: [
        p("Med egen bil bestämmer barnens humör när det är dags för paus. Håll körningen under fyra timmar om dagen, och välj hotell med pool eller trädgård varannan natt."),
        p("**Bilbarnstol ingår inte i indiska taxibilar.** Ta med en egen lätt stol eller bälteskudde, och berätta det när du bokar, så att vi väljer en bil med plats. Packa också våtservetter, solhatt, kräm och några bekanta snacks från Sverige."),
        p("Elefanter och färger lockar barn, men långa museibesök gör det sällan. En drakaffär i Jaipur, en båttur i Udaipur eller frukost på ett tak säger ofta mer än ännu ett palats."),
      ],
    },
    {
      kind: "other",
      heading: "Packlista till Indien för en bilresa",
      blocks: [
        ul(
          "Pass, utskrivet visum och kopior av båda",
          "Tunn dunjacka eller fleece för [december till februari](/sv-se/indien-vader-basta-tid), även i Rajasthan",
          "Sjal som täcker axlar och huvud i tempel och moskéer",
          "Skor som är lätta att ta av och ett par extra strumpor",
          "Reseadapter: svenska kontakter passar i en del uttag men inte i alla",
          "Powerbank och laddsladd till bilen",
          "Myggmedel, solskydd och öronproppar"
        ),
        p("Välj mjuka väskor framför stora hårda. Två sådana får plats i en sedan utan problem, medan tre stora resväskor kräver en Ertiga."),
      ],
    },
    {
      kind: "other",
      heading: "Mat på vägen: där taxin stannar",
      blocks: [
        p("Längs vägarna finns **dhabas**, enkla restauranger med snabb service. Beställ dal, ris och nybakat bröd, så får du ett mål mat för en liten summa. De större ställena vid motorvägen har rena toaletter, kaffe och engelsk meny."),
        p("Säg \"less spicy\" om du vill ha mildare mat. Det kan ändå bli starkt, så beställ yoghurt till. Vegetarianer har det lätt i Indien, och på många skyltar står det \"pure veg\", vilket betyder att köket varken har kött eller fisk. Allergier skrivs bäst på en lapp på engelska och hindi. Vi hjälper gärna till med texten."),
        p("Du behöver inte bjuda chauffören på mat. Dagpenningen täcker måltiderna, och på många vägkrogar äter chaufförerna för sig."),
      ],
    },
    {
      kind: "other",
      heading: "Resa med chaufför: vanor och dricks",
      blocks: [
        ul(
          "**Bestäm tiden kvällen före.** Då är bilen tvättad och tankad på morgonen.",
          "**Starta tidigt.** Den som lämnar Delhi före klockan sju slipper mycket kö.",
          "**Undvik landsväg på natten.** Obelysta traktorer och djur syns sent.",
          "**Chauffören är inte guide.** Anlita en auktoriserad guide vid monumentet.",
          "**Dricks är frivilligt.** Många ger en samlad summa sista dagen om de är nöjda.",
          "**Använd bältet.** Be om en annan bil om bältet i baksätet inte går att spänna."
        ),
        p("Räkna med 50 till 60 km i timmen på vanliga vägar, pauser inräknade. Kartappen visar ofta kortare tid än det tar i verkligheten, särskilt i bergen. Är du osäker på en etapp kan du fråga oss innan du bokar hotell."),
      ],
    },
    {
      kind: "other",
      heading: "Boka taxi i Indien från Sverige",
      blocks: [
        ol(
          "Skicka datum, antal personer, väskor och ungefärlig rutt på [WhatsApp](" + WA + "), eller använd sökrutan för en enkel resa.",
          "Vi svarar med ett skriftligt pris i rupier för en bil som passar.",
          "Gå igenom kilometer, dagpenning, tullar och skatt.",
          "Betala 15 % i förskott för att bekräfta.",
          "Före hämtningen får du chaufförens namn, telefonnummer och bilens nummer."
        ),
        p("Skriv gärna på enkel engelska. Ändras flyget eller rutten hör du av dig så tidigt du kan, så räknar vi om priset. Reser du med vänner från grannländerna kan de läsa samma information på [norska](/nb-no/private-car-with-driver-delhi-india), [danska](/da-dk/private-car-with-driver-delhi-india) eller [finska](/fi-fi/private-car-with-driver-delhi-india). Alla länder finns på sidan [internationella resenärer](/international-cab-service)."),
      ],
    },
    {
      kind: "book",
      heading: "Få pris på taxi med chaufför i Indien",
      blocks: [
        p("Berätta när ni landar, hur många ni är och vilka platser ni vill se. Ni får ett förslag på bil, en plan dag för dag och ett skriftligt pris i rupier."),
      ],
    },
  ],
  faqs: [
    { question: "Vad kostar taxi i Indien per dag?", answer: "En sedan med chaufför kostar ₹3 250, cirka 367 kronor, per dag för upp till 250 km utanför Delhi. En Ertiga kostar ₹4 000 (451 kr) och en Innova Crysta ₹4 500 (508 kr). Tullar, parkering och skatt tillkommer." },
    { question: "Vad kostar taxi från Delhi till Agra?", answer: "Med sedan från ₹4 284 (484 kr) för enkel resa och ₹6 048 (683 kr) för tur och retur samma dag." },
    { question: "Hur lång tid tar resan från Delhi till Taj Mahal?", answer: "Ungefär fyra timmar för 230 km på Yamuna Expressway. Åk före klockan sex för att undvika Delhis morgontrafik." },
    { question: "Kan jag förboka taxi från Delhi flygplats?", answer: "Ja. Skicka flightnummer och ankomstdag på WhatsApp. Före hämtningen får du chaufförens namn och bilens nummer." },
    { question: "Finns det direktflyg från Stockholm till Delhi?", answer: "Nej, inte när vi kontrollerade i december 2026. De flesta resor har ett byte. Kontrollera aktuell tidtabell hos flygbolagen." },
    { question: "Behöver svenskar visum till Indien?", answer: "Ja. Turister söker oftast e-visum på indianvisaonline.gov.in, senast fyra dagar före ankomst. Läs mer i guiden till visum till Indien." },
    { question: "Vad kostar visum till Indien för svenskar?", answer: "Enligt den officiella listan 25 USD för 30 dagar under större delen av året och 10 USD vid ankomst i april, maj eller juni. Ett år kostar 40 USD. Kortavgift tillkommer." },
    { question: "Hur stor är tidsskillnaden mellan Sverige och Indien?", answer: "Fyra och en halv timme på vintern och tre och en halv på sommaren. Indien ligger alltid före." },
    { question: "När är det bäst att åka till Indien?", answer: "Oktober till mars passar bäst i norra Indien. Februari, mars, oktober och november ger behagliga dagar med liten risk för dimma." },
    { question: "Talar chauffören engelska eller svenska?", answer: "De flesta talar enkel engelska om tider, platser och stopp. Ingen talar svenska. Kontoret hjälper till på engelska per telefon och WhatsApp." },
    { question: "Kan man hyra bil och köra själv i Indien?", answer: "Det går i några städer, men vi avråder den som inte är van vid trafiken. Vi hyr bara ut bil med chaufför." },
    { question: "Var sover chauffören under en rundresa?", answer: "Det ordnar chauffören själv. Dagpenningen på ₹500 täcker mat och sovplats, så du betalar inget extra rum." },
    { question: "Hur många dagar behövs för gyllene triangeln?", answer: "Fem dagar är lagom för Delhi, Agra och Jaipur. Fyra går om ni startar tidigt, och sju räcker även till Ranthambore." },
    { question: "Räcker två veckor för en rundresa i Indien?", answer: "Ja, för en region. Delhi, Agra och Rajasthan fyller två veckor. Kerala eller Goa blir bättre som en egen resa." },
    { question: "Är Taj Mahal öppet på fredagar?", answer: "Nej, Taj Mahal är stängt för besökare varje fredag." },
    { question: "Vad kostar biljetten till Taj Mahal?", answer: "₹1 100 för utländska besökare och ₹200 till för mausoleet. Barn under 15 år går in gratis." },
    { question: "Finns bilbarnstol i taxin?", answer: "Nej. Ta med en egen stol eller bälteskudde och berätta det när du bokar." },
    { question: "Kan vi hyra minibuss med chaufför för en grupp?", answer: "Ja. Tempo Traveller finns med 9 till 26 platser och kostar från ₹5 500 (621 kr) till ₹8 500 (959 kr) per dag med 250 km och dagpenning." },
    { question: "Säljer ni färdiga gruppresor till Indien?", answer: "Nej. Vi hyr ut minibuss med chaufför. Hotell, måltider och guide bokar ni själva eller genom en researrangör." },
    { question: "Är det säkert för en kvinna att åka taxi ensam i Indien?", answer: "Boka i förväg, kontrollera bilens nummer, dela din position och kom fram före mörkret. Läs även UD:s aktuella råd. Vårt kontor svarar dygnet runt." },
    { question: "Kan jag betala taxin i svenska kronor?", answer: "Nej, priset anges och betalas i rupier. Betalar du med svenskt kort räknar banken om beloppet samma dag. Swish fungerar inte." },
    { question: "Hur mycket betalar jag i förskott?", answer: "15 % bekräftar bokningen. Resten betalas så som det står i din bekräftelse." },
  ],
}
