import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, ul, HUB, WA, img, type SePage } from "./shared"

// Day rates: 250 km x published rate + ₹500 (3,250 / 4,000 / 4,500). 1 SEK = ₹8.86.
// Mehrangarh and Udaipur City Palace fees differ between travel sites (no official list found 31 December 2026), so ranges are given. Festival dates 2027 for Jaisalmer and Pushkar: travel sites, RECHECK.
// UD advice on the Pakistan border: see visum.ts.
// Keywords: Keyword Planner, location Sweden. jodhpur, jaipur, maharadja 1k to 10k; rajasthan, udaipur, jaisalmer, pushkar, thar desert, kamelridning, marigold hotel 100 to 1k.
export const rajasthan: SePage = {
  slug: "rundresa-rajasthan-med-chauffor",
  navTitle: "Rundresa Rajasthan med chaufför",
  navNote: "Jaipur, Jodhpur, Udaipur och Jaisalmer på 7, 10 eller 14 dagar: pris, karta och öken",
  metaTitle: "Rajasthan rundresa 2027: taxi med chaufför från Delhi",
  metaDescription: "Rundresa i Rajasthan med taxi och chaufför: Jaipur, Jodhpur, Udaipur och Jaisalmer på 7, 10 eller 14 dagar. Pris 2027 från 367 kr per dag, karta och tips.",
  h1: "Rundresa i Rajasthan med taxi",
  h1Tagline: "egen chaufför från Delhi",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "rundresa rajasthan",
  ctaHeading: "Få pris på din Rajasthanresa",
  intro: "Ökenfort, blå gränder och palats som speglar sig i sjöar. **Rajasthan** är det Indien som många svenskar har sett på bild långt innan de reser. Städerna ligger utspridda, och därför är en **taxi med egen chaufför** det enklaste sättet att binda ihop dem till en rundresa.",
  heroPoints: [
    "**Pris:** sedan med chaufför ₹3 250 (367 kr) per dag",
    "**Två veckor:** från ₹45 500 (5 135 kr) för hela bilen",
    "**Bäst längd:** 10 till 14 dagar, minst 7",
    "**Bästa tid:** oktober till mitten av mars",
    "**Start:** hotell eller flygplats i Delhi, även slut i Udaipur",
  ],
  quick: {
    q: "Vad kostar en rundresa i Rajasthan med chaufför?",
    a: "Tio dagar kostar cirka **₹32 500 (3 668 kr) med sedan**, **₹40 000 (4 515 kr) med Ertiga** och **₹45 000 (5 079 kr) med Innova Crysta**. Priset gäller hela bilen och rymmer 2 500 km samt chaufförens mat och boende. Hotell, inträden, vägtullar, parkering, delstatsskatt och GST betalas utöver det.",
  },
  hero: img("/de/rajasthan-rundreise-innova-crysta-fahrer-gaeste.webp", 1340, 1340, "Två gäster med sin chaufför och Innova Crysta", "Kvinna i randig klänning, chaufför i vit skjorta och man i randig tröja framför en vit Toyota Innova Crysta"),
  heroPos: "50% 15%",
  sections: [
    S("Rajasthan rundresa: pris för 7, 10, 14 och 17 dagar",
      table(
        ["Bil", "7 dagar", "10 dagar", "14 dagar", "17 dagar"],
        [
          ["Sedan", "₹22 750 (2 568 kr)", "₹32 500 (3 668 kr)", "₹45 500 (5 135 kr)", "₹55 250 (6 236 kr)"],
          ["Ertiga", "₹28 000 (3 160 kr)", "₹40 000 (4 515 kr)", "₹56 000 (6 321 kr)", "₹68 000 (7 675 kr)"],
          ["Innova Crysta", "₹31 500 (3 555 kr)", "₹45 000 (5 079 kr)", "₹63 000 (7 111 kr)", "₹76 500 (8 634 kr)"],
        ],
        "Startpriser för hela bilen med i snitt 25 mil per dag. Tullar, parkering, delstatsskatt och GST är inte med."
      ),
      "Ett par i en sedan betalar alltså **omkring 184 kronor var om dagen** för all transport. Det är mindre än en taxiresa tvärs över Stockholm.",
      "Vilodagar straffar sig inte. Kilometerna räknas över hela turen, så en lat dag i Udaipur ger utrymme för en lång etapp i öknen."
    ),
    S("Prislista: alla bilar med chaufför",
      fleetTable("sv", [10, 14], "Priser 2027 för hela fordonet. 1 krona är ungefär ₹8,86. Tullar, parkering, delstatsskatt och GST läggs till enligt offerten."),
      "Till Rajasthan rekommenderar vi gärna en storlek större än du först tänkt. Du sitter i bilen fyra till fem timmar många dagar. Bagaget växer dessutom på vägen, för här säljs mattor, lampor och tyger i varje stad."
    ),
    S("Rajasthan karta: var ligger städerna?",
      "**Rajasthan** ligger i nordvästra **Indien** och är landets största delstat. Ytan motsvarar ungefär tre fjärdedelar av Sverige. Bergskedjan Aravalli delar den på snedden: grönt och sjöar i öster, **öken** i väster.",
      table(
        ["Etapp", "Avstånd", "Tid med pauser"],
        [
          ["Delhi till Jaipur", "270 till 280 km", "5 till 6 timmar"],
          ["Delhi till Mandawa", "250 km", "5 till 6 timmar"],
          ["Mandawa till Bikaner", "190 km", "4 timmar"],
          ["Bikaner till Jaisalmer", "330 km", "6 timmar"],
          ["Jaisalmer till Jodhpur", "285 km", "5 timmar"],
          ["Jaipur till Jodhpur", "340 km", "6 till 7 timmar"],
          ["Jodhpur till Udaipur via Ranakpur", "270 km", "6 till 7 timmar"],
          ["Udaipur till Pushkar", "280 km", "5 timmar"],
          ["Pushkar till Jaipur", "145 km", "3 timmar"],
        ],
        "Avrundat, med plats för te, kor och traktorer."
      ),
      "Tumregeln när du ritar din egen rutt: aldrig två dagar över fem timmar efter varandra."
    ),
    S("Rajasthan på 7 dagar: Jaipur, Jodhpur och Udaipur",
      table(
        ["Dag", "Program", "Natt"],
        [
          ["1", "Taxi från Delhi, kvällspromenad i basaren", "Jaipur"],
          ["2", "Amberfortet och gamla stan", "Jaipur"],
          ["3", "Lång etapp västerut, middag på ett tak", "Jodhpur"],
          ["4", "Mehrangarh och de blå kvarteren", "Jodhpur"],
          ["5", "Marmortemplet i Ranakpur på vägen", "Udaipur"],
          ["6", "Palatset och båttur på sjön", "Udaipur"],
          ["7", "Flyg till Delhi", "Hemresa"],
        ]
      ),
      "En vecka räcker till tre städer. Låt bli att trycka in Jaisalmer, för då blir det nästan 600 km extra och en semester på motorväg.",
      "Avslutar du i Udaipur åker bilen hem utan dig, och den vägen ingår i vår offert. För två personer är flyget ändå klokt. Du slipper en och en halv dag på vägen."
    ),
    S("Rundresa i Rajasthan på 10 dagar: vår favorit",
      table(
        ["Dag", "Från och till", "Höjdpunkt"],
        [
          ["1", "Delhi till Mandawa", "Målade köpmanshus"],
          ["2", "Mandawa till Jaipur", "Kväll på Nahargarh"],
          ["3", "Jaipur", "Fort, soluret, tygtryck"],
          ["4", "Jaipur till Pushkar", "Solnedgång vid sjön"],
          ["5", "Pushkar till Jodhpur", "Kryddmarknaden"],
          ["6", "Jodhpur", "Mehrangarh i morgonljus"],
          ["7", "Jodhpur till Udaipur", "Ranakpur"],
          ["8", "Udaipur", "Ingenting planerat"],
          ["9", "Udaipur till Ajmer", "Ruinfortet Chittorgarh"],
          ["10", "Ajmer till Delhi", "Flyg på natten"],
        ]
      ),
      "Turen börjar i en småstad, så att du får vänja dig innan storstäderna kommer. Den varvar korta och långa dagar och har en helt fri dag vid vattnet. Vill du se **Taj Mahal** också lägger du till två dagar och åker hem [via Agra](/sv-se/taxi-delhi-till-taj-mahal)."
    ),
    S("Rajasthan på 2 veckor: hela rundan med öknen",
      ol(
        "**Dag 1 och 2:** Mandawa och vidare till Bikaner.",
        "**Dag 3 till 5:** Jaisalmer, varav en natt i ökenläger.",
        "**Dag 6 och 7:** Jodhpur.",
        "**Dag 8 till 10:** Udaipur, med en utflykt till Kumbhalgarh.",
        "**Dag 11:** Pushkar.",
        "**Dag 12 och 13:** Jaipur.",
        "**Dag 14:** åter i Delhi."
      ),
      "Slingan är omkring 2 000 km. I priset för fjorton dagar ryms 3 500, så det finns gott om marginal för en by, en krukmakare eller en sjö med tranor.",
      "Har du sjutton dagar? Börja med Agra och ta Ranthambore före Jaipur. Den kortare versionen med bara tre städer beskrivs i guiden om [gyllene triangeln med taxi](/sv-se/gyllene-triangeln-taxi)."
    ),
    {
      ...S("Mandawa och Shekhawati: haveli med målade väggar",
        "Trakten **Shekhawati** kallas ibland världens största konstgalleri utomhus. Här byggde köpmän sina hus på 1700- och 1800-talen, när karavanerna gick mellan hamnarna och Delhi. En **haveli** är ett sådant hus med en eller flera innergårdar. Väggarna täcks av gudar, elefanter, tåg och de första bilarna.",
        "Pengarna och ägarna flyttade till Kolkata och Mumbai. Kvar blev vaktmästare som låser upp mot en slant. Gå runt i **Mandawa** vid femtiden, när ljuset är mjukt, och sov i en haveli som har blivit hotell. Dörrarna är låga, så långa svenskar bör akta pannan.",
        "Orten passar också som första stopp efter flyget, eftersom den är lugn och ligger 250 km från Delhi. Bilar och upplägg finns på [rutten med Mandawa](/golden-triangle-with-mandawa-cab)."
      ),
      photo: img("/tour-photos/mandawa-haveli-courtyard-with-marigold-decor.jpg", 480, 640, "Innergård i en haveli", "Innergård i en målad haveli i Mandawa med ringblommor, ljus och trästolar"),
    },
    S("Bikaner: Junagarhfortet och råttemplet",
      "**Bikaner** hoppas ofta över, vilket är synd. Fortet Junagarh ligger på plan mark i stället för på en klippa, och rummen är bland de rikast dekorerade i hela delstaten. Ett av dem har moln och regn målade i taket, för prinsar som sällan såg riktigt regn.",
      "Tre mil söderut ligger **Karni Mata Temple** i Deshnoke, känt som **råttemplet**. Tusentals råttor springer fritt och får mjölk av pilgrimerna. Man går in utan skor, så ta med gamla strumpor. Det är en helig plats och inte en attraktion. Vill du inte gå in är det helt i sin ordning, och chauffören har sett den minen förut.",
      "Staden har också ett forskningscentrum för kameler, där unga djur kommer hem från betet sent på eftermiddagen. Lokala körningar hittar du på [taxi i Bikaner](/cab-service-in-bikaner)."
    ),
    {
      ...S("Jaisalmer: den gyllene staden och fortet",
        "Efter timmar av torra buskar dyker ett sandslott upp vid horisonten. **Jaisalmer Fort** började byggas 1156 av gul sandsten, och än i dag bor det familjer innanför murarna. När solen går ner färgas hela kullen som honung. Därför kallas **Jaisalmer** för **den gyllene staden**.",
        "Bilar stannar vid porten. En autoriksha tar dig och väskorna upp genom fyra smala valv. Fundera på att bo **utanför** murarna. Avloppsvattnet från hotellen skadar grunden, och från ett tak i staden ser du dessutom själva fortet.",
        "Gå till jaintemplen på förmiddagen, köpmanshuset Patwon ki Haveli efter lunch och sjön Gadisar när det svalnar. Bilar och hämtning på plats finns på [taxi i Jaisalmer](/cab-service-in-jaisalmer)."
      ),
      photo: img("/tour-photos/jaisalmer-golden-city-rooftops-at-dusk.jpg", 1109, 739, "Jaisalmer i skymningen", "Utsikt över Jaisalmers låga hus i gul sandsten när lamporna tänds i skymningen"),
    },
    {
      ...S("Tharöknen: kamelsafari och natt i ökenläger",
        "**Tharöknen**, på engelska Thar Desert, är ingen oändlig sandlåda. Det mesta är torr hed med törnbuskar, getter och byar av lera. Höga dyner finns på några få platser. Sam, fyra mil från Jaisalmer, är mest känd och mest högljudd. Khuri är lugnare.",
        h3("Kamelridning"),
        "En timmes **kamelridning** vid solnedgången räcker för de flesta ryggar. Titta på djuret först: klara ögon, inga sår under sadeln och en lugn förare. Känns något fel går du upp på dynen till fots i stället.",
        h3("Lägret"),
        "Fråga om det spelas hög musik, om middagen ingår och hur långt det är till nästa läger. I december och januari kan natten bli fem grader, så ta med mössa och underställ.",
        "Se upp med utflykter längre västerut, till exempel mot Tanot. De går åt gränsen till, och **UD avrådde i december 2026 från resor inom tio kilometer från gränsen mot Pakistan**. Läs det aktuella rådet före avresan."
      ),
      photo: img("/tour-photos/pushkar-decorated-camel-and-guest.jpg", 1100, 800, "En gäst och en utsmyckad kamel", "Man i vit skjorta och solglasögon håller tyglarna till en kamel med blått täcke och färgglada tofsar"),
    },
    {
      ...S("Jodhpur: den blå staden och Mehrangarhfortet",
        "**Jodhpur** är för många resans starkaste minne. **Mehrangarh** började byggas 1459 och ser ut att växa rakt upp ur berget. Muren är på sina ställen över 30 meter hög. Museet innanför är välskött, med bärstolar, vapen och ett rum där taket är täckt av speglar.",
        "Från kanonerna på muren ser du varför Jodhpur kallas **den blå staden**. Hundratals hus nedanför är kalkade i blått. En förklaring är att färgen visade var prästfamiljer bodde, en annan att den håller insekter borta. Säkert vet ingen. Gå i kvarteret Navchokiya före klockan nio, då är det tyst och skuggigt.",
        "Vid klocktornet säljs kryddor och tjock lassi med saffran. Trappbrunnen Toorji ligger ett par minuter därifrån. Ge fortet tre timmar och staden en eftermiddag. Hämtning och stadsturer finns på [taxi i Jodhpur](/cab-service-in-jodhpur)."
      ),
      photo: img("/tour-photos/jodhpur-mehrangarh-and-umaid-bhawan-at-dusk.jpg", 1161, 775, "Fortet ovanför Jodhpur", "Det väldiga fortet Mehrangarh på sin klippa i kvällsljus med upplysta byggnader av vit marmor nedanför"),
    },
    S("Jodhpur till Udaipur: Ranakpur och Kumbhalgarh",
      "Det här är delstatens vackraste bilväg. Öknen tar slut, vägen slingrar upp i gröna berg och apor sitter på vägräcket.",
      "Halvvägs ligger **Ranakpur**, ett jaintempel i vit marmor från 1400-talet. Det har 1 444 pelare, och det sägs att inga två är lika. Besökare som inte är jainer släpps vanligen in från ungefär klockan tolv till fem. Lämna därför Jodhpur halv nio och inte i gryningen. Täck armar och ben, och lägg läderbältet i bilen.",
      "**Kumbhalgarh** är en omväg som kräver tidigare start eller en egen dag. Fortet ligger på över tusen meters höjd, och muren runt det är omkring 36 km lång. Du kan gå på krönet en bra bit utan att möta någon."
    ),
    {
      ...S("Udaipur: Lake Pichola, City Palace och Lake Palace",
        "I **Udaipur** vill de flesta stanna en natt till. Vita palats ligger runt **Lake Pichola**, och mitt i sjön flyter **Lake Palace**, som i dag är ett lyxhotell. Filmvänner känner igen det från Bondfilmen Octopussy.",
        ul(
          "**Förmiddag:** City Palace när det öppnar, sedan gränderna runt Jagdishtemplet.",
          "**Lunchtid:** en kurs i miniatyrmålning eller en tupplur.",
          "**Eftermiddag:** båttur på sjön eller Monsunpalatset på sin kulle.",
          "**Kväll:** folkdans på innergården i Bagore ki Haveli."
        ),
        "Gränderna i gamla stan är för smala för våra bilar. Chauffören stannar vid närmaste parkering, och hotellet skickar någon som bär. Se [taxi i Udaipur](/cab-service-in-udaipur) för lokala turer."
      ),
      photo: img("/tour-photos/udaipur-lakeside-palace-pool-and-domes.jpg", 1100, 800, "Palatshotell vid vattnet i Udaipur", "Lång blå pool, gula kupoler och rosa blommor med en sjö och berg i bakgrunden i Udaipur"),
    },
    S("Marigold Hotel finns på riktigt, utanför Udaipur",
      "Har du sett filmen om de brittiska pensionärerna på **Marigold Hotel**? Huset heter egentligen Ravla Khempur och är en gammal hövdingagård på landet, ungefär en timme från Udaipur. Gatuscenerna spelades till stor del in i Jaipur.",
      "Stället tar emot gäster, men kontrollera i förväg om det är öppet och vad besöket kostar. Säg till när du bokar bilen, så lägger vi in byn på vägen till eller från Udaipur.",
      "Vänta dig ett stillsamt hus med hästar, och inte en filmkuliss. Det brukar passa dem som redan har fått nog av stora palats."
    ),
    S("Pushkar: helig sjö och kamelmarknad 2027",
      "**Pushkar** är en vit småstad kring en sjö med 52 badtrappor och ett av få tempel till guden Brahma. Centrum är vegetariskt och alkoholfritt. Efter Jaipurs tutande är tystnaden en gåva.",
      "Ta av skorna en bit från vattnet och fotografera inte badande. Någon kan sticka en blomma i din hand och sedan begära en stor gåva för en välsignelse. Håll händerna stängda och säg vänligt nej.",
      table(
        ["Högtid i Rajasthan", "Ungefärligt datum 2027", "Bra att veta"],
        [
          ["Ökenfestivalen i Jaisalmer", "18 till 20 februari", "Musik, kamelpolo och fulla hotell"],
          ["Holi", "22 mars", "Ingen körning på förmiddagen"],
          ["Diwali", "29 oktober", "Ljus i varje fönster, tät trafik dagarna innan"],
          ["Pushkar Camel Fair", "6 till 14 november", "Djuren först, pilgrimerna sist"],
        ],
        "Datum från resesajter. Delstatens turistbyrå bekräftar programmet senare."
      ),
      "Till **kamelmarknaden** ska du komma de första tre dagarna. Då är handlarna där med sina djur. Rummen kostar flera gånger mer än vanligt, så boka ett halvår före eller sov i Ajmer. Mer finns på [taxi i Pushkar](/cab-service-in-pushkar)."
    ),
    {
      ...S("Ranthambore: tigersafari under rundresan",
        "Vill du se **tigrar i Indien** ligger **Ranthambore** bra till mellan [Jaipur och Agra](/sv-se/gyllene-triangeln-taxi). Parken har sjöar, ruiner och en stam som är van vid bilar. Safari körs tidigt på morgonen och på eftermiddagen i jeep med sex platser eller i en större öppen lastbil. Jeepen är tystare och tar slut först.",
        "Chansen är störst från mars till maj, när vattenhålen krymper och djuren måste fram och dricka. Lova inte barnen något. Krokodiler, hjortar och kungsfiskare får ni nästan säkert.",
        "Boka så fort datumen är klara, och ha passnumren redo. Vår taxi står kvar vid hotellet under turen. Praktiska detaljer finns på [taxi i Ranthambore](/cab-service-in-ranthambore)."
      ),
      photo: img("/tour-photos/bengal-tiger-walking-on-rocky-ground.jpg", 1400, 788, "Bengalisk tiger", "En bengalisk tiger går över stenig mark med gult gräs i bakgrunden"),
    },
    S("Maharadja, palats och fort: vilka ska du välja?",
      "En **maharadja** var en furste, och före självständigheten 1947 fanns det ett tjugotal furstestater bara i det här området. Därav alla **palats i Indien** som i dag är museer och hotell. Efter en vecka flyter de ihop. Välj efter tycke:",
      table(
        ["Du gillar", "Åk till"],
        [
          ["Mäktiga murar och ett bra museum", "Mehrangarh, Jodhpur"],
          ["Speglar och trädgårdar", "Amber, Jaipur"],
          ["Ett fort där folk bor", "Jaisalmer"],
          ["Ruiner och sägner", "Chittorgarh"],
          ["Vandra på en mur", "Kumbhalgarh"],
          ["Målade rum utan trängsel", "Junagarh, Bikaner"],
        ]
      ),
      "Tre fort räcker för de flesta. Vill du sova furstligt en natt är Udaipur eller trakten av Jodhpur bra ställen. I mindre orter kostar ett **palatshotell** ofta som ett vanligt affärshotell hemma."
    ),
    S("Inträden i Rajasthan 2027: fort och museer",
      table(
        ["Plats", "Utländsk vuxen", "I kronor"],
        [
          ["Amberfortet, Jaipur", "₹1 000", "113 kr"],
          ["Mehrangarh, Jodhpur", "₹600 till ₹800", "68 till 90 kr"],
          ["City Palace, Udaipur", "₹300 till ₹700", "34 till 79 kr"],
          ["Statligt tiodagarspass", "₹5 500", "621 kr"],
        ],
        "Uppgifter från press och resesajter. För Mehrangarh och Udaipur går de isär, så kontrollera vid kassan."
      ),
      "Mehrangarh och palatset i Udaipur drivs av privata stiftelser. Statliga passet gäller därför inte där, och för de flesta rundresor lönar det sig inte.",
      "Räkna med ungefär 500 till 900 kronor per person i inträden under tio dagar, utan safari."
    ),
    S("Hyra bil med chaufför eller köra själv i Indien?",
      "Att **hyra bil med chaufför** kostar i Indien ungefär som bara hyrbilen kostar i Sverige. Så här står sig sätten mot varandra i Rajasthan:",
      table(
        ["Sätt", "Plus", "Minus"],
        [
          ["Taxi med chaufför", "Stopp var du vill, väskorna i bilen", "Några långa dagar"],
          ["Hyrbil utan förare", "Helt egna tider", "Djur på vägen, mörka lastbilar, stress"],
          ["Tåg", "Billigt och socialt", "Udda tider, ingen bana genom bergen"],
          ["Flyg", "Snabbt från Udaipur och Jodhpur", "Du missar allt emellan"],
          ["Gruppbuss", "Allt är ordnat", "Fast schema och stora hotell"],
        ]
      ),
      "En **roadtrip i Indien** med chaufför ger friheten utan nackdelarna. Du kan titta ut genom fönstret, ta en öl till lunchen och somna efteråt."
    ),
    S("Din privata chaufför: vad kan du förvänta dig?",
      "På två veckor blir **chauffören** viktigare än bilmodellen. Det här hör till arbetet, och det här gör det inte:",
      table(
        ["Ja", "Nej"],
        [
          ["Kör, parkerar och lastar", "Guidar inne på forten"],
          ["Hittar apotek, bankomat och rena toaletter", "Lånar ut pengar eller betalar dina biljetter"],
          ["Talar vardagsengelska", "Talar svenska"],
          ["Väntar medan du går runt", "Är i tjänst dygnet runt"],
        ]
      ),
      "Berätta första dagen hur du vill ha det: många stopp eller få, musik eller tystnad, sval kupé eller öppet fönster. De flesta chaufförer är för artiga för att fråga.",
      "Skaver något, ring vårt kontor samma dag. Det är lättare att rätta till på dag två än i ett mejl efter hemkomsten. Dricks är frivillig, och ett par hundra rupier om dagen är vanligt efter en bra tur."
    ),
    S("Rajasthan väder: bästa tiden för rundresan",
      table(
        ["Tid", "Dag och natt", "Vårt omdöme"],
        [
          ["Oktober", "35 och 20 grader", "Bra, men varmt i öknen"],
          ["November", "29 och 13 grader", "Årets skönaste veckor"],
          ["December och januari", "22 och 7 grader", "Sol på dagen, kalla tält"],
          ["Februari", "26 och 11 grader", "Utmärkt och lugnare än november"],
          ["Mars", "32 och 17 grader", "Fint till omkring den 20"],
          ["April till juni", "38 till 45 grader", "Bara för tigerfantaster"],
          ["Juli till september", "33 och 25 grader", "Regnskurar och fulla sjöar i Udaipur"],
        ],
        "Typiska värden. I väster är dagarna hetare och nätterna kallare."
      ),
      "Reser du till **Indien i december** eller **januari** får du blå himmel när det är som mörkast hemma. Dimman är främst ett problem runt Delhi, så lägg första och sista etappen mitt på dagen. Åker du till **Indien i oktober** är det klokt att börja i Udaipur och spara öknen till sist. Om du också funderar på bergen, Goa eller Kerala jämför vi dem i guiden om [vädret i Indien månad för månad](/sv-se/indien-vader-basta-tid)."
    ),
    S("Vad kostar två veckor i Rajasthan för ett par?",
      table(
        ["Utgift", "För två", "Var och en"],
        [
          ["Sedan med chaufför, 14 dagar", "5 135 kr", "2 568 kr"],
          ["Tullar, delstatsskatt, parkering", "700 till 1 000 kr", "350 till 500 kr"],
          ["13 nätter på trevliga hotell", "7 000 till 13 000 kr", "3 500 till 6 500 kr"],
          ["Mat och dryck", "2 800 till 4 500 kr", "1 400 till 2 250 kr"],
          ["Inträden och guider", "1 800 till 2 800 kr", "900 till 1 400 kr"],
          ["Ökenläger och båttur", "1 000 till 2 200 kr", "500 till 1 100 kr"],
          ["**Allt på plats**", "**18 435 till 28 635 kr**", "**9 218 till 14 318 kr**"],
        ],
        "Bilen är vårt pris, allt annat är uppskattat. Flyg, visum, vaccin, försäkring och dricks är inte med."
      ),
      "Störst skillnad gör hotellen. Unna dig ett palats två nätter och bo enkelt på vägen, så håller både minnet och kassan. Glöm inte [visumavgiften](/sv-se/visum-till-indien) när ni räknar per person."
    ),
    S("Mat i Rajasthan: vad ska du beställa?",
      "Köket är format av vattenbrist. Därför används mjölk, ghee, linser och torkade bönor där andra tar grönsaker.",
      ul(
        "**Gatte ki sabzi:** mjuka dumplings av kikärtsmjöl i yoghurtsås.",
        "**Ker sangri:** bär och bönor från öknen, syrligt och salt.",
        "**Pyaz kachori:** friterat bröd med lök, bäst till frukost i Jodhpur.",
        "**Mirchi vada:** fylld grön chili i smet. Varning utfärdad.",
        "**Ghevar:** en rund kaka som ser ut som en bikupa."
      ),
      "Be om en **thali** när du inte kan bestämma dig. Då får du många små skålar på ett fat, och ofta fylls de på tills du lägger handen över tallriken. Chauffören vet vilka vägkök som är välskötta. Välj det som är fullt med folk."
    ),
    {
      ...S("Byar, hantverk och möten längs vägen",
        "Det som gäster skriver om efteråt är sällan det största fortet. Det är tekoppen hos en krukmakare eller kvinnorna som ville byta en sjal mot ett skratt. Med egen cab kan du stanna där det händer.",
        "Söder om Jodhpur bor **bishnoi**, ett folk som i över femhundra år har skyddat träd och antiloper. Boka en kväll på ett litet familjehotell där i stället för en snabb jeeptur.",
        "Fråga alltid innan du fotograferar, och ge inte pengar eller godis till barn. Vill du hjälpa till köper du något av den som har gjort det. Mattor från Salawas och blocktryck från Bagru är bra exempel."
      ),
      photo: img("/tour-photos/rajasthan-temple-doorway-guest-with-local-women.jpg", 1266, 844, "Ett möte i Rajasthan", "Leende resenär i röd sari mellan två kvinnor med gula och rosa slöjor vid en dörr"),
    },
    S("Rajasthan med barn",
      "Forten är som jättelika klätterställningar, men räckena är låga. Håll små barn i handen uppe på murarna. En bra familjerutt är Jaipur, Pushkar och Udaipur på nio dagar, för då är ingen etapp längre än fem timmar.",
      "Lägg in pool varannan dag och låt barnen välja en aktivitet per stad: marionetter i Udaipur, lerkrukor i en by eller kamel i Pushkar. Åksjuka kan komma på kurvorna vid Ranakpur, så sitt fram och ta med påsar.",
      "En Ertiga räcker för två vuxna och två barn. Med tonåringar eller farmor i sällskapet är Crysta skönare. Är ni ett större släktgäng jämför ni med [minibuss för gruppresa](/sv-se/gruppresa-indien-minibuss)."
    ),
    S("Bröllopsresa och lyxresa i Rajasthan",
      "För ett nygift par är få platser vackrare än Udaipur vid skymningen. En **lyxresa till Indien** behöver inte vara dyr hela vägen. Välj ut två nätter i ett palats, en middag vid sjön och ett litet tält med eget badrum i öknen.",
      "Åk Crysta för utrymmets skull, och be om rena vattenflaskor och en filt i bilen. Berätta om det är en särskild dag, så kan chauffören välja rätt tid för solnedgången.",
      "Tåglyx finns också. **Palace on Wheels** är ett känt hotelltåg genom Rajasthan. Det är bekvämt, men tiden på varje ort är kort och priset ett helt annat."
    ),
    S("Säkerhet och hälsa på vägen",
      ul(
        "Res mellan städerna i dagsljus. Djur och olysta vagnar syns dåligt på kvällen.",
        "Drick mer än du tror, även i november. Luften är torr.",
        "Ha solhatt, vätskeersättning och handsprit framme i bilen.",
        "Håll undan från herrelösa hundar och apor. Blir du biten ska du söka vård samma dag.",
        "Avböj ädelstenar som ska \"levereras\" till Sverige. Det är alltid en bluff.",
        "Spara chaufförens nummer, hotellets nummer och 112."
      ),
      "Prata med en vaccinationsmottagning sex till åtta veckor före avresan. Visumfrågorna har vi samlat i guiden om [visum till Indien](/sv-se/visum-till-indien)."
    ),
    S("Kombinera Rajasthan med Taj Mahal, Varanasi eller stranden",
      table(
        ["Du vill också se", "Extra dagar", "Så här"],
        [
          ["Taj Mahal", "2", "Åk hem från Jaipur via Agra"],
          ["Varanasi", "3", "Flyg från Udaipur eller Delhi"],
          ["[Rishikesh och Himalaya](/sv-se/yogaresa-rishikesh-himalaya)", "3", "Bil från Delhi efter rundresan"],
          ["Goa", "4 till 5", "Flyg efter sista dagen"],
        ]
      ),
      "Agra är det självklara tillägget. Hur biljetter, portar och öppettider fungerar läser du i guiden [taxi Delhi till Taj Mahal](/sv-se/taxi-delhi-till-taj-mahal).",
      "Alla våra övriga rutter i norr ligger under [taxi i Indien med privat chaufför](" + HUB + ")."
    ),
    S("Boka taxi med chaufför för Rajasthan",
      ol(
        "Välj antal dagar och de städer du absolut inte vill missa.",
        "Skicka dem med datum och antal personer på [WhatsApp](" + WA + ").",
        "Vi ritar en rutt med körtid för varje dag och föreslår var du sover. Andra rutter i landet finns under [taxi i Indien från Delhi](" + HUB + ").",
        "Du får priset i rupier, med allt som tillkommer uppräknat.",
        "Betala 15 % så reserverar vi bilen.",
        "Boka hotellen när rutten är spikad, inte tvärtom."
      ),
      "För november, jul och kamelmarknaden bör bilen bokas tre till fyra månader i förväg. Annars räcker oftast en månad. Vill du bli hämtad direkt vid landning läser du om [taxi från Delhi flygplats](/sv-se/taxi-delhi-flygplats)."
    ),
  ],
  faqs: [
    Q("Hur många dagar behöver man i Rajasthan?", "Tio dagar är lagom för Jaipur, Pushkar, Jodhpur och Udaipur. Vill du ha med Jaisalmer och öknen behövs två veckor."),
    Q("Vad kostar bil med chaufför per dag i Rajasthan?", "Från 367 kronor för en sedan, 451 för en Ertiga och 508 för en Innova Crysta. Varje dag rymmer 250 km."),
    Q("Vilken stad är vackrast i Rajasthan?", "Udaipur för sjöarna, Jodhpur för fortet och Jaisalmer för ljuset. Har du bara tid för två väljer du Jodhpur och Udaipur."),
    Q("Vilken stad kallas den blå staden?", "Jodhpur. Husen nedanför fortet Mehrangarh är målade i blått."),
    Q("Vilken stad är den gyllene staden?", "Jaisalmer, efter den gula sandstenen."),
    Q("Ligger Jaipur i Rajasthan?", "Ja, Jaipur är delstatens huvudstad och brukar vara första stoppet från Delhi."),
    Q("Hur långt är det från Delhi till Udaipur?", "Omkring 660 km. Dela upp det på två dagar eller ta flyget ena vägen."),
    Q("Hur långt är det mellan Jaipur och Jodhpur?", "Cirka 340 km, sex till sju timmar. Med en natt i Pushkar blir det två korta dagar."),
    Q("Kan resan börja i Delhi och sluta i Udaipur?", "Ja. Bilens tomma väg tillbaka räknas in i offerten."),
    Q("Är Jaisalmer värt den långa vägen?", "Ja, om du har minst tolv dagar. På kortare tid blir det för mycket bilåkning."),
    Q("Är kamelridning bra för djuren?", "Det beror på ägaren. Välj korta turer, titta efter sår och hoppa över om djuret verkar stressat."),
    Q("Vad är en haveli?", "Ett traditionellt köpmanshus med innergård. Många är i dag hotell."),
    Q("Vad är råttemplet?", "Karni Mata i Deshnoke nära Bikaner. Råttorna hålls heliga och matas av besökarna."),
    Q("När är kamelmarknaden i Pushkar 2027?", "Enligt resesajter ungefär 6 till 14 november. Kontrollera programmet hos delstatens turistbyrå."),
    Q("Är Rajasthan säkert?", "Turiststäderna är vana vid besökare. Håll dig borta från gränsen mot Pakistan och följ UD:s aktuella råd."),
    Q("Kan man resa i Rajasthan på sommaren?", "Det går, men i maj och juni är det ofta över 40 grader. Från juli svalkar regnet, och Udaipur är som grönast."),
    Q("Får vi plats med stora väskor?", "Två stora väskor går i en sedan. Med fyra stora väskor behöver ni en Crysta."),
    Q("Var sover chauffören?", "Hotellen har ofta särskilda rum, annars ordnar chauffören det själv. Kostnaden ingår i dagpriset."),
    Q("Kan vi ändra planen på vägen?", "Ja. Vill ni stanna en natt till meddelar ni oss, och extra dagar kostar enligt listan om bilen är ledig."),
    Q("Finns det vegetarisk mat överallt?", "Ja, Rajasthan är en av de mest vegetariska delstaterna. Veganer ber om mat utan ghee och yoghurt."),
    Q("Behöver vi kontanter?", "Ja, för små butiker, te, dricks och kameler. Bankomater finns i alla städer på rutten."),
    Q("Ordnar ni hotell och safari?", "Nej, vi hyr ut bil med chaufför. Vi berättar gärna vilka områden som är lättast att nå, men du bokar själv."),
  ],
}
