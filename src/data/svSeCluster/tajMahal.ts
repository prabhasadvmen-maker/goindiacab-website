import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, ul, HUB, WA, img, type SePage } from "./shared"

// Read 31 December 2026 on tajmahal.gov.in: ticketing, visiting hours, night view, do's and don'ts, entry gates.
// Return fares ₹6,048 / ₹7,371 / ₹9,576 and one way ₹4,284 are the published Agra fares. Two days: 540 km x rate (11 / 14 / 16 / 22) + 2 x ₹500.
// Kronor: 1 SEK = ₹8.86. Keywords: Keyword Planner, location Sweden.
export const tajMahal: SePage = {
  slug: "taxi-delhi-till-taj-mahal",
  navTitle: "Taxi Delhi till Taj Mahal",
  navNote: "Dagstur till Agra: pris i kronor, biljetter, öppettider, soluppgång och Agra Fort",
  metaTitle: "Taxi Delhi till Taj Mahal 2027: pris, biljett och dagstur",
  metaDescription: "Taxi Delhi till Taj Mahal i Agra med chaufför: tur och retur från 683 kr. Biljettpris, öppettider, restid, soluppgång, Agra Fort och tips för svenskar.",
  h1: "Taxi Delhi till Taj Mahal",
  h1Tagline: "dagstur till Agra med chaufför",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "taxi delhi till taj mahal",
  ctaHeading: "Boka taxi till Taj Mahal",
  intro: "Taj Mahal ligger inte i Delhi utan i **Agra**, ungefär fyra timmar bort på motorväg. Med en egen **taxi från Delhi till Taj Mahal** åker du från hotellet på morgonen och är tillbaka samma kväll. Du slipper leta efter rätt perrong, och chauffören väntar medan du går runt.",
  heroPoints: [
    "**Pris:** sedan tur och retur samma dag från ₹6 048 (683 kr) för hela bilen",
    "**Restid:** cirka 230 km och fyra timmar åt varje håll",
    "**Biljett:** ₹1 300 (147 kr) med mausoleet, gratis för barn under 15 år",
    "**Stängt:** varje fredag",
    "**Bäst tid på dagen:** vid öppning, eller sen förmiddag när det är vinterdimma",
  ],
  quick: {
    q: "Vad kostar taxi från Delhi till Taj Mahal?",
    a: "Tur och retur samma dag kostar från **₹6 048 (683 kr) med sedan**, **₹7 371 (832 kr) med Ertiga** och **₹9 576 (1 081 kr) med Innova Crysta**. Priset gäller bilen, inte per person. En enkel resa med sedan börjar på **₹4 284 (484 kr)**. Vägtullar, parkering, delstatsskatt och GST tillkommer.",
  },
  hero: img("/tour-photos/taj-mahal-agra-four-friends-on-the-lawn.jpg", 1400, 1050, "Fyra vänner på dagstur i Agra", "En man och tre kvinnor i sommarkläder ler framför gräsmattan med Taj Mahals vita kupol i bakgrunden"),
  sections: [
    S("Taxi Delhi Agra pris 2027",
      table(
        ["Resa", "Sedan, högst 4", "Ertiga, högst 6", "Innova Crysta, högst 6"],
        [
          ["Tur och retur samma dag", "₹6 048 (683 kr)", "₹7 371 (832 kr)", "₹9 576 (1 081 kr)"],
          ["Två dagar med natt i Agra", "₹6 940 (783 kr)", "₹8 560 (966 kr)", "₹9 640 (1 088 kr)"],
          ["Enkel resa till Agra", "från ₹4 284 (484 kr)", "på förfrågan", "på förfrågan"],
        ],
        "Startpriser per bil. Tvådagarspriset är räknat på 540 km. Vägtullar, parkering, delstatsskatt och GST ingår inte."
      ),
      "Lägg märke till skillnaden mellan de två första raderna. Den extra dagen kostar bara runt hundralappen i en sedan, eftersom sträckan nästan är densamma. Det som tillkommer är hotellet i Agra.",
      "Chauffören betalar tullarna elektroniskt på vägen, och de redovisas i din offert. Vill du se dem en och en finns de på sidan om [vägtullar Delhi till Agra](/delhi-to-agra-toll-charges)."
    ),
    S("Prislista för alla bilar: från sedan till minibuss",
      "Ska du [fortsätta till Jaipur](/sv-se/gyllene-triangeln-taxi) eller resa runt i flera dagar räknas [priset per dag](/sv-se/private-car-with-driver-delhi-india) i stället för per tur. Då gäller den här listan:",
      fleetTable("sv", [2, 5], "Priser 2027 per bil. Varje dag räknas som 250 km och innehåller ₹500 till chauffören. 1 krona är cirka ₹8,86. Tullar, parkering, delstatsskatt och GST tillkommer."),
      "Fler rutter och bilmodeller finns på huvudsidan om [taxi i Indien för svenska resenärer](" + HUB + ")."
    ),
    S("Vad kostar en dagstur till Taj Mahal totalt?",
      table(
        ["Sällskap", "Taxi", "Biljetter", "Summa", "Var och en"],
        [
          ["1 person, sedan", "₹6 048", "₹1 900", "₹7 948 (897 kr)", "897 kr"],
          ["2 personer, sedan", "₹6 048", "₹3 800", "₹9 848 (1 112 kr)", "556 kr"],
          ["4 personer, Innova Crysta", "₹9 576", "₹7 600", "₹17 176 (1 939 kr)", "485 kr"],
        ],
        "Biljetterna avser Taj Mahal med mausoleet (₹1 300) och Agra Fort samma dag (₹600). Tullar, skatt, lunch och guide tillkommer."
      ),
      "Reser du ensam märks bilens pris mest. Träffar du andra på hotellet som vill åka samma dag kan ni dela på en cab. Tala bara om hur många ni blir, så att bilen har rätt antal platser."
    ),
    S("Var ligger Taj Mahal i Indien?",
      "**Taj Mahal ligger i staden Agra i delstaten Uttar Pradesh**, på södra stranden av floden Yamuna. Samma flod rinner genom Delhi. På en **karta** hittar du Agra sydost om huvudstaden, norr om Gwalior och nära gränsen till [Rajasthan](/sv-se/rundresa-rajasthan-med-chauffor).",
      table(
        ["Från", "Avstånd till Taj Mahal", "Tid med taxi"],
        [
          ["Noida", "cirka 200 km", "3 till 3½ timme"],
          ["Södra Delhi", "cirka 225 km", "3½ till 4 timmar"],
          ["Connaught Place, New Delhi", "cirka 230 km", "4 timmar"],
          ["Delhi flygplats och Aerocity", "cirka 235 km", "4 till 4½ timme"],
          ["Gurugram", "cirka 240 km", "4 till 4½ timme"],
          ["Jaipur", "cirka 240 km", "4½ till 5 timmar"],
        ]
      ),
      "Det är något längre än mellan Stockholm och Örebro. Största delen av vägen är motorvägen Yamuna Expressway med tre filer i varje riktning. Det är stadstrafiken i början och slutet som avgör hur lång tid det tar."
    ),
    S("Dagstur till Taj Mahal: så ser dagen ut",
      "En vanlig dag för våra gäster, med start innan staden vaknar:",
      table(
        ["Tid", "Vad som händer"],
        [
          ["05.15", "Bilen står vid hotellet. Ta med kudde och frukostpåse"],
          ["07.30", "Kaffe och toalett på en rastplats längs motorvägen"],
          ["09.15", "Parkering i Agra och eldriven buss till porten"],
          ["09.45", "Två timmar på området"],
          ["12.15", "Lunch med luftkonditionering"],
          ["13.30", "Agra Fort"],
          ["15.15", "Itimad-ud-Daulah eller en kopp te"],
          ["16.00", "Avfärd mot Delhi"],
          ["20.30", "Framme vid hotellet"],
        ],
        "Tiderna är ungefärliga och kan ändras under dagen."
      ),
      "Omkring åtta av de femton timmarna tillbringas i bilen. Ladda ner en ljudbok, och sitt gärna på höger sida på morgonen om du inte vill ha solen i ögonen. Det vanligaste misstaget är att klämma in en tredje och fjärde sevärdhet. Två stora och en lång lunch räcker."
    ),
    {
      ...S("Taj Mahal soluppgång: ska man sova i Agra?",
        "Under den första timmen är det svalt och förhållandevis lugnt. Marmorn går från blågrå till rosa och till sist krämvit. För att vara där i tid har du två val.",
        h3("Köra från Delhi på natten"),
        "Taxin startar vid halv tre. Du sparar en hotellnatt men får nästan ingen sömn. Vi avråder från det mellan mitten av december och slutet av januari, då [dimman på motorvägen](/sv-se/indien-vader-basta-tid) kan vara så tät att trafiken kryper fram.",
        h3("Åka dagen innan"),
        "Lämna Delhi efter lunch och kom fram till solnedgången. Se byggnaden från andra sidan floden på kvällen och gå in tidigt nästa morgon. För de flesta är det här den bästa versionen av resan, och bilen kostar knappt mer.",
        "Vilka månader som ger bäst ljus står på sidan om [bästa tiden för Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi)."
      ),
      photo: img("/tour-photos/taj-mahal-agra-reflection-across-the-yamuna.jpg", 1400, 1000, "Taj Mahal speglat i floden Yamuna", "Taj Mahal i kvällsljus med hela byggnaden speglad i den stilla floden Yamuna"),
    },
    S("Taj Mahal öppettider 2027",
      "**Taj Mahal öppnar 30 minuter före soluppgången och stänger 30 minuter före solnedgången.** Klockslagen flyttar sig alltså under året. Så blir det ungefär för fyra månader:",
      table(
        ["Månad", "Solen går upp", "Solen går ner", "Bra tid att komma med taxi"],
        [
          ["Februari", "cirka 07.00", "cirka 18.10", "08.30, när dimman lättat"],
          ["April", "cirka 06.00", "cirka 18.40", "06.00, före hettan"],
          ["Augusti", "cirka 05.50", "cirka 19.00", "Efter en regnskur"],
          ["November", "cirka 06.35", "cirka 17.30", "07.00 eller 15.00"],
        ],
        "Avrundade tider för Agra."
      ),
      "Biljettluckorna öppnar en timme före soluppgången och stänger 45 minuter före solnedgången.",
      "**Är Taj Mahal öppet på fredagar?** Nej. Då är moskén på området reserverad för bön, och vanliga besökare släpps inte in. Agra Fort och de andra monumenten har däremot öppet, till och med för ett något lägre pris. Vid statsbesök kan området stängas några timmar med kort varsel."
    ),
    S("Taj Mahal biljetter: pris och var du köper dem",
      table(
        ["Monument i Agra", "Utländsk besökare", "I kronor"],
        [
          ["Taj Mahal, trädgård och terrass", "₹1 100", "124 kr"],
          ["Tillägg för mausoleet", "₹200", "23 kr"],
          ["Agra Fort", "₹650, eller ₹600 efter Taj Mahal samma dag", "73 kr / 68 kr"],
          ["Fatehpur Sikri", "₹610, eller ₹600 efter Taj Mahal samma dag", "69 kr / 68 kr"],
          ["Itimad-ud-Daulah", "₹310, eller ₹300 efter Taj Mahal samma dag", "35 kr / 34 kr"],
          ["Mehtab Bagh", "₹300", "34 kr"],
          ["Barn under 15 år", "Gratis", "0 kr"],
        ],
        "Från tajmahal.gov.in, läst den 31 december 2026."
      ),
      "Köper du på nätet får utländska besökare **₹50 i rabatt**, enligt den officiella sidan. Den hänvisar till asiagracircle.in och asi.payumoney.com. Alla svenska kort går inte igenom där, så ha rupier med som reserv.",
      "Behöver du tillägget på ₹200? Ja, om du vill gå in under kupolen. Utan det ser du allt utifrån och går i trädgården. Spara biljetten till Taj Mahal, för den ger rabatten på nästa monument.",
      "I priset för utländska gäster ingår en halvliters vattenflaska, skoskydd, en karta och bussen från parkeringen. Har du **OCI-kort** betalar du den indiska avgiften på ₹50 plus tillägget. Visa kortet i luckan."
    ),
    S("Taj Mahal vid fullmåne: kvällsbiljett",
      "Fem kvällar i månaden hålls området öppet i mörkret: på fullmånen, två kvällar före och två efter. Högst 50 personer släpps in åt gången och stannar en halvtimme, mellan klockan 20 och midnatt.",
      "Biljetten kostar ₹750 (85 kr) för utländska vuxna och ₹500 (56 kr) för barn mellan 3 och 15 år. Du ska vara vid Shilpgram nära östra porten en halvtimme före din tid. Mobiler är inte tillåtna på kvällen, men en vanlig stillbildskamera går bra.",
      "Kvällsvisningen ställs in på fredagar och under ramadan, som 2027 infaller från ungefär 8 februari till 9 mars. Den passar bara den som sover i Agra. Betrakta den som ett tillägg, för i månsken syns inga detaljer i marmorn."
    ),
    S("När ska man åka till Taj Mahal? Väder månad för månad",
      table(
        ["Period", "Väder i Agra", "Att tänka på"],
        [
          ["Oktober och november", "Torrt, 20 till 33 grader på dagen", "Klart ljus, men många besökare runt Diwali"],
          ["December och januari", "Svala nätter, 20 grader mitt på dagen", "Dimma på morgonen. Starta cabben senare"],
          ["Februari och mars", "Behagligt, blommor i trädgården", "Vår favorit för svenska familjer"],
          ["April till juni", "Ofta över 40 grader", "Var där vid öppning och åk vidare före elva"],
          ["Juli till september", "Fuktigt med korta skurar", "Få turister och grön trädgård. Ta med regnjacka"],
        ],
        "Ungefärliga temperaturer."
      ),
      "Sportlovet och novemberlovet passar alltså bra. Reser du under jullovet, lägg gärna Agra mitt i resan och inte dagen före hemflyget, så gör en dimmig morgon ingen skada. I stark sommarvärme blir marmorn på terrassen het, och då är de tunna skoskydden till verklig nytta. Resten av landet finns i [väderguiden för Indien](/sv-se/indien-vader-basta-tid)."
    ),
    S("Vilken port ska taxin köra till?",
      "Inga bensin- eller dieselbilar får komma närmare än 500 meter. Avgaserna skadar stenen. Därför stannar taxin vid en av två parkeringar.",
      table(
        ["Port", "Parkering", "Passar"],
        [
          ["Östra porten", "Shilpgram", "Dig som kommer på motorvägen från Delhi. Ofta mindre trängsel"],
          ["Västra porten", "Amrood ka Teela", "Dig som ska vidare till Agra Fort"],
          ["Södra porten", "Ingen", "Bara utgång, du kan inte gå in här"],
        ]
      ),
      "Härifrån tar du den eldrivna bussen eller promenerar i tio minuter. Fotografera skylten på parkeringen och spara chaufförens nummer innan ni skiljs åt. Det finns hundratals vita bilar på platsen.",
      "Utanför möter du försäljare som kan vara envisa. Ett vänligt \"nej tack\" utan att stanna fungerar bäst."
    ),
    S("Packa rätt: det här får du inte ta med in",
      table(
        ["Ta med", "Låt ligga i bilen"],
        [
          ["Pass och biljett", "Mat, godis och tuggummi"],
          ["Mobil på ljudlöst", "Laddare, powerbank och sladdar"],
          ["Liten kamera", "Hörlurar"],
          ["Vattenflaska", "Stativ och drönare"],
          ["Solhatt och solkräm", "Tobak, tändare och fickkniv"],
          ["Liten axelväska", "Ryggsäck och böcker"],
        ],
        "Efter reglerna på monumentets officiella webbplats."
      ),
      "Att laddare och hörlurar är förbjudna överraskar många svenskar. Hittar vakterna något får du gå tillbaka till förvaringen och ställa dig i kön igen. Lås in sakerna i bagageutrymmet i stället.",
      "Någon klädkod finns inte, men det är en gravplats med en moské intill. Täckta axlar och knän är ett enkelt sätt att visa hänsyn. Välj skor som går lätt att få av."
    ),
    S("Vem byggde Taj Mahal, och varför?",
      "**Shah Jahan** lät bygga Taj Mahal som grav åt sin fru **Mumtaz Mahal**. Han var den femte stormogulen, och hon dog 1631 i samband med att deras fjortonde barn föddes. Bygget började omkring 1632 och pågick i ungefär tjugo år. Så många som 20 000 arbetare brukar nämnas.",
      "För att få en känsla för tiden: när de första stenarna lades hade regalskeppet Vasa sjunkit fyra år tidigare, och samma år stupade Gustav II Adolf vid Lützen.",
      "Slutet på historien är mörkare. Shah Jahan avsattes av sin son Aurangzeb och hölls fången i Agra Fort. Därifrån såg han graven på håll i åtta år. När han dog lades han bredvid Mumtaz. Hans sarkofag är det enda som bryter symmetrin i hela byggnaden."
    ),
    S("Taj Mahal fakta: höjd, marmor och ålder",
      table(
        ["Fråga", "Svar"],
        [
          ["Vad är Taj Mahal?", "Ett mausoleum, alltså en gravbyggnad. Inte ett palats eller tempel"],
          ["Hur högt är det?", "Omkring 73 meter, ungefär två tredjedelar av Stadshustornet i Stockholm"],
          ["När byggdes det?", "Från omkring 1632 till 1653"],
          ["Vad är det byggt av?", "Tegel klätt med vit marmor från Makrana i Rajasthan"],
          ["Hur många minareter finns det?", "Fyra. De lutar lätt utåt för att inte falla på graven"],
          ["När blev det världsarv?", "1983, samma år som Agra Fort"],
        ]
      ),
      "Blommorna på väggarna är inte målade. Tunna skivor av halvädelstenar har slipats till och fogats in i marmorn. Lys försiktigt med mobilen på en röd blomma, så ser du hur stenen glöder."
    ),
    S("Är Taj Mahal ett av världens sju underverk?",
      "Ja, på den moderna listan från 2007, som togs fram genom en global omröstning. Där står Taj Mahal tillsammans med Kinesiska muren, Petra i Jordanien, Colosseum i Rom, Kristusstatyn i Rio de Janeiro, Machu Picchu i Peru och Chichén Itzá i Mexiko.",
      "Till **antikens** sju underverk hör det inte. Den listan är över två tusen år gammal, och av den finns bara Cheopspyramiden kvar. Indiens monument kom alltså med långt senare, men är det av de nya sju som är lättast att nå på en dag från en stor flygplats."
    ),
    S("Inne i Taj Mahal: vad får man se?",
      "Genom den höga dörren kommer du till ett åttakantigt rum. I mitten står två minnesstenar bakom en skärm av marmor, så fint genombruten att ljuset silar igenom. Själva gravarna finns i ett enklare rum under golvet och är inte öppna.",
      "Du går ett varv runt skärmen och är ute igen efter några minuter. **Fotografering är förbjuden där inne**, och man talar lågt. Rummet har ett starkt eko, så även viskningar hörs.",
      "Missa inte det lilla museet i trädgårdens västra del. Det är öppet från 10 till 17, kostar inget extra och brukar vara nästan tomt. Där visas ritningar, mynt och målningar från stormogulernas tid."
    ),
    {
      ...S("Agra Fort: röda fortet i Agra",
        "Många åker till Agra för en enda byggnad och blir förvånade över den andra. **Agra Fort** är en befäst stad av röd sandsten med drygt två kilometer mur. Innanför finns gårdar, moskéer och palats i vit marmor.",
        "Räkna med en och en halv timme. Leta upp det åttakantiga tornet där Shah Jahan enligt berättelsen satt fången. Därifrån ser du Taj Mahal i floddiset, precis som han gjorde.",
        "Fortet ligger drygt två kilometer från västra porten. Taxin kör dig hela vägen fram, för här gäller inga avgasregler. Kom efter lunch, när de flesta bussarna har åkt."
      ),
      photo: img("/tour-photos/agra-fort-gate-couple-on-the-ramp.jpg", 1400, 1050, "På rampen till Agra Fort", "Ungt par i ljusa kläder vid en låg mur framför de röda sandstenstornen i Agra Fort"),
    },
    {
      ...S("Fler sevärdheter i Agra",
        h3("Itimad-ud-Daulah"),
        "Kallas ofta lilla Taj. Graven är några år äldre och mycket mindre, men mönstren i stenen är minst lika fina. Här kan du sitta på en bänk i fred.",
        h3("Mehtab Bagh"),
        "En trädgård på andra sidan floden, mitt emot Taj Mahal. Kom en timme före solnedgången. Bilen måste köra runt över bron, så lägg på en halvtimme.",
        h3("Kinari Bazaar"),
        "Trånga gränder med skor, kryddor och petha, en seg sötsak av pumpa. Taxin väntar utanför. Butiker som säljer marmor ger ofta provision till den som tar dit kunder. Vill du inte handla, säg det till chauffören på morgonen."
      ),
      photo: img("/tour-photos/itimad-ud-daulah-agra-guests-on-the-garden-path.jpg", 1400, 933, "Itimad-ud-Daulah, lilla Taj", "Fyra resenärer på en bred stengång framför den lilla marmorgraven Itimad-ud-Daulah med fyra torn"),
    },
    {
      ...S("Fatehpur Sikri med taxi från Agra",
        "Kejsar Akbar byggde en huvudstad här på 1570-talet och övergav den efter bara några år. Kvar står en hel palatsstad utan bilar och butiker. Den ligger ungefär 40 km väster om Agra.",
        "Platsen passar bäst om du ska vidare till Jaipur, för den ligger längs den vägen. Ska du tillbaka till Delhi samma kväll blir det närmare två timmar extra i bilen. Hoppa då över den.",
        "Vid parkeringen kan män påstå att guide är obligatoriskt. Det stämmer inte. Vill du ha en guide, be att få se legitimationen från turistmyndigheten."
      ),
      photo: img("/tour-photos/fatehpur-sikri-panch-mahal-guests-with-driver-guide.jpg", 1400, 1867, "Framför Panch Mahal i Fatehpur Sikri", "En grupp resenärer framför femvåningspaviljongen Panch Mahal av röd sten i Fatehpur Sikri"),
    },
    S("Taxi eller tåg från Delhi till Agra?",
      table(
        ["Färdsätt", "Tid från dörr till dörr", "Fördel", "Nackdel"],
        [
          ["Egen taxi", "cirka 4 timmar", "Egna tider, väskorna i bilen", "Dyrare för den som reser ensam"],
          ["Snabbtåg", "cirka 3½ timme", "Själva tågresan tar knappt två timmar", "Platserna tar slut, lokal bil behövs i Agra"],
          ["Buss", "5 till 7 timmar", "Lägst pris", "Hämtar inte vid hotellet"],
          ["Bussutflykt i grupp", "14 till 17 timmar totalt", "Guide ingår ofta", "Fast schema och butiksstopp"],
        ]
      ),
      "**Tåg i Indien** är en upplevelse och passar bra om du är ensam och har bokat i tid. Tänk på att lägga ihop hela kedjan: bil till stationen, tågbiljett, bil i Agra och bil hem på kvällen. För två eller fler är skillnaden ofta liten.",
      "Det går att kombinera. Ta tåget till Agra och låt oss hämta dig på stationen, eller åk taxi dit och tåg vidare."
    ),
    S("Från Delhi flygplats direkt till Taj Mahal",
      "Landar du tidigt på morgonen kan du åka till Agra utan att först köra in till stan. Från [Terminal 3](/sv-se/taxi-delhi-flygplats) tar det drygt fyra timmar. Det sparar en hotellnatt och trafiken genom centrum.",
      "Det passar dig som sover bra på flyget. Är du orolig för tröttheten bokar du hotell i Agra första natten, vilar på eftermiddagen och går in nästa morgon. Bilarna ser du på [taxi från flygplatsen till Agra](/delhi-airport-to-agra-taxi), och hur hämtningen går till i guiden [taxi från Delhi flygplats](/sv-se/taxi-delhi-flygplats).",
      "Har du bara ett långt byte i Delhi? Då behövs minst tolv timmar mellan flygen, och ett visum som låter dig lämna flygplatsen. Reglerna finns i guiden om [visum till Indien](/sv-se/visum-till-indien)."
    ),
    S("Resa till Taj Mahal med barn",
      "Fyra timmar i bil är långt för små ben. Planera två stopp åt varje håll. Rastplatserna på motorvägen har rena toaletter, pommes frites och skuggiga bord.",
      "Barnvagn är svår att köra på de ojämna stenarna och får inte tas upp på marmorterrassen. En bärsele är bättre för de minsta. Vill barnen ha en uppgift? Låt dem räkna minareterna eller leta efter ekorrarna, som bor i trädgården och är orädda.",
      "Alla under 15 år går in gratis, men ta med passen som bevis på åldern. Egen bilbarnstol behövs, och en Ertiga ger plats för både den och väskorna."
    ),
    {
      ...S("Gruppresa till Taj Mahal med minibuss",
        "Är ni sex eller fler blir en Tempo Traveller både billigare och trevligare än två bilar. Två dagar med tolv platser kostar cirka ₹12 880 (1 454 kr) för 540 km. Delat på tio personer blir det ungefär 145 kronor var, plus tullar och skatter.",
        "En grupp behöver mer tid på varje plats. Räkna med tjugo minuter extra i säkerhetskontrollen, där kvinnor och män står i olika köer. Bestäm en samlingsplats, till exempel vid biljettkontrollen, i stället för att vänta in varandra vid kupolen.",
        "Köp alla biljetter kvällen före och skicka dem till var och en. Storlekar, dagspriser och planering finns i guiden [gruppresa Indien med minibuss](/sv-se/gruppresa-indien-minibuss)."
      ),
      photo: img("/tour-photos/taj-mahal-agra-young-travellers-by-the-pool.jpg", 1024, 682, "En grupp unga resenärer vid Taj Mahal", "Ett tjugotal unga resenärer samlade tätt framför vattenspegeln och Taj Mahal"),
    },
    S("Fler dagar: gyllene triangeln, Ranthambore eller Varanasi",
      "Taj Mahal är ofta första stoppet på en längre resa. Härifrån kan samma taxi fortsätta:",
      ul(
        "**Jaipur, två dagar till:** Agra och Rajasthans huvudstad bildar tillsammans med Delhi [gyllene triangeln](/sv-se/gyllene-triangeln-taxi).",
        "**Ranthambore, tre dagar till:** tigersafari på vägen mot Jaipur. Rutten finns på [gyllene triangeln med Ranthambore](/golden-triangle-with-ranthambore-cab).",
        "**Rishikesh, tre dagar till:** byt marmor mot berg och yoga med [cab till Rishikesh](/sv-se/yogaresa-rishikesh-himalaya).",
        "**Varanasi:** ta tåget från Agra eller åk tillbaka till Delhi och flyg. Med bil är det för långt.",
        "**Udaipur och Jodhpur:** en [rundresa i Rajasthan med chaufför](/sv-se/rundresa-rajasthan-med-chauffor) på ungefär två veckor."
      ),
      "Säg till redan vid bokningen om du tror att du vill åka vidare. Det är billigare att planera en sammanhängande rutt än att boka flera enkla resor."
    ),
    S("Hotell i Agra nära Taj Mahal",
      "Stannar du över natten finns tre områden att välja mellan. Priserna varierar mycket med säsongen, så jämför innan du bokar.",
      table(
        ["Område", "Till Taj Mahal", "Passar"],
        [
          ["Taj Ganj", "5 till 15 minuter till fots", "Enkla pensionat och takkaféer. Bilen kan inte alltid köra ända fram"],
          ["Fatehabad Road", "5 till 10 minuter med bil", "Större hotell med pool, frukost och parkering"],
          ["Agra Cantonment", "15 till 20 minuter med bil", "Lugnare gator nära järnvägsstationen"],
        ]
      ),
      "Lockas du av orden \"Taj view\"? Be hotellet om ett foto från just ditt rum. Ibland menas bara takterrassen. För barnfamiljer brukar Fatehabad Road vara enklast, eftersom cabben kan parkera vid entrén och barnen får bada efter lunchen.",
      "Chaufförens mat och sovplats ingår i dagpriset. Du behöver alltså inte boka ett extra rum."
    ),
    S("Är det säkert att åka taxi till Agra?",
      "Vägen är inhägnad, har mötesfri körbana och kameror som mäter hastigheten. Be ändå chauffören att ta en paus när som helst, och använd bältet även i baksätet. Vi planerar helst så att ni är tillbaka i Delhi före klockan 21.",
      "Reser du ensam? Dela bilens nummer och din position med någon hemma. Byt inte till en annan bil för att någon på gatan säger att din cab är \"trasig\" eller att monumentet är \"stängt i dag\". Ring i stället chauffören eller oss. Båda är kända trick för att få dig till en butik.",
      "Utrikesdepartementets råd för hela landet kan ändras. Läs dem på regeringens webbplats innan du åker, och skriv in de svenska larmnumren tillsammans med Indiens **112** i telefonen."
    ),
    S("Vilken cab passar er till Taj Mahal?",
      ul(
        "**Sedan:** två eller tre vuxna med var sin resväska. Lägst pris och tillräckligt bekväm för en dag.",
        "**Ertiga:** familj med barn. Sista raden är trång för långa personer.",
        "**Innova Crysta:** fyra till fem vuxna. Mjukare gång och mer benutrymme, vilket märks efter åtta timmar.",
        "**Tempo Traveller:** från [nio platser och uppåt](/sv-se/gruppresa-indien-minibuss), med gång i mitten och hög takhöjd."
      ),
      "Alla bilar har luftkonditionering. Är någon i sällskapet över 190 cm lång rekommenderar vi Crysta även för två personer. Skriv också hur många väskor ni har om ni ska vidare direkt till flygplatsen."
    ),
    S("Mat, toaletter och pengar under dagen",
      "Mat är förbjuden på området, så ät innan eller efter. Runt östra porten finns kaféer med takterrass där kupolen syns från bordet. De är dyrare än lunchställen några kvarter bort, men utsikten är svår att klaga på.",
      "Toaletter finns vid parkeringen, vid biljettkontrollen och nära museet. Ha små sedlar och eget papper i fickan. På restauranger brukar kort fungera, medan tehus, rikshor och toalettvakter vill ha kontanter.",
      "En auktoriserad guide är värd pengarna om du gillar historia. Kom överens om pris och tid innan ni går in, och be att få se legitimationen. Fotografer med lapp på bröstet får arbeta där, men fråga vad varje bild kostar."
    ),
    S("Boka taxi från Delhi till Taj Mahal",
      ol(
        "Kontrollera att dagen inte är en fredag.",
        "Skicka datum, hotell och antal personer på [WhatsApp](" + WA + ").",
        "Du får ett skriftligt pris i rupier för rätt bil, med tullar och skatt på egna rader.",
        "Betala 15 % i förskott. Resten betalar du enligt bekräftelsen.",
        "Kvällen före får du chaufförens namn, mobilnummer och bilens nummer.",
        "Köp inträdesbiljetten på nätet och ladda telefonen."
      ),
      "Ändras planen, eller hänger dimman kvar på morgonen? Skriv till oss så flyttar vi starten. Mer om enbart dagsturen finns på vår engelska sida om [Agra tur och retur samma dag](/delhi-to-agra-same-day-return-taxi)."
    ),
  ],
  faqs: [
    Q("Vad kostar taxi Delhi till Agra tur och retur?", "En sedan börjar på 683 kronor, en Ertiga på 832 och en Innova Crysta på 1 081 kronor för hela bilen samma dag. Tullar, parkering och skatter tillkommer."),
    Q("Hur långt är det från Delhi till Taj Mahal?", "Cirka 230 km. Med taxi tar det ungefär fyra timmar på Yamuna Expressway."),
    Q("Kan man besöka Taj Mahal på en dag från Delhi?", "Ja. Starta omkring klockan fem på morgonen, så hinner du även med Agra Fort och är tillbaka på kvällen."),
    Q("Vart ligger Taj Mahal?", "I Agra i delstaten Uttar Pradesh i norra Indien, vid floden Yamuna."),
    Q("Vilken dag är Taj Mahal stängt?", "Varje fredag. Övriga dagar är det öppet från strax före soluppgången till strax före solnedgången."),
    Q("Vad kostar inträdet till Taj Mahal?", "Med svenskt pass betalar du ₹1 100, plus ₹200 om du vill in i mausoleet. Det blir cirka 147 kronor. Köp på nätet ger ₹50 i rabatt."),
    Q("Får barn gå in gratis på Taj Mahal?", "Ja, alla barn under 15 år. Ta med pass för att visa åldern."),
    Q("Hur lång tid behöver man på Taj Mahal?", "Omkring två timmar, inklusive säkerhetskontroll och bussen från parkeringen."),
    Q("Vem byggde Taj Mahal?", "Stormogulen Shah Jahan, till minne av sin fru Mumtaz Mahal som dog 1631."),
    Q("När byggdes Taj Mahal?", "Mellan omkring 1632 och 1653. Det är alltså runt 370 år gammalt."),
    Q("Vad är Taj Mahal byggt av?", "Tegel som är klätt med vit marmor och dekorerat med infällda halvädelstenar."),
    Q("Får man fotografera i Taj Mahal?", "Ja, i trädgården och på terrassen. Inne i mausoleet är det förbjudet. Stativ och drönare får inte tas med."),
    Q("Får jag ta med laddare eller powerbank?", "Nej, elektriska tillbehör och hörlurar stoppas i kontrollen. Lämna dem i bilen."),
    Q("Finns det klädkod på Taj Mahal?", "Ingen officiell, men täckta axlar och knän är respektfullt. Skoskydd ingår i biljetten."),
    Q("Kan man se Taj Mahal på natten?", "Fem kvällar i månaden kring fullmåne, utom fredagar och under ramadan. Biljetten kostar ₹750 för utländska vuxna."),
    Q("Är det bättre med tåg eller taxi till Agra?", "Tåg kan löna sig för den som är ensam. För två eller fler ger taxi egna tider och enklare byten till ungefär samma kostnad."),
    Q("Väntar chauffören medan vi besöker monumenten?", "Ja. Bilen står på parkeringen med era väskor, och ni ringer när ni är klara."),
    Q("När är det minst folk på Taj Mahal?", "Vid öppning på en vardag. Helger, indiska helgdagar och eftermiddagar är mest trånga."),
    Q("Kan dimman förstöra besöket?", "I slutet av december och i januari kan kupolen vara dold till sen förmiddag. Kom efter klockan tio under de veckorna."),
    Q("Går det att fortsätta från Agra till Jaipur?", "Ja, med samma bil. Sträckan är cirka 240 km och tar fyra och en halv till fem timmar, med Fatehpur Sikri på vägen."),
    Q("Ingår guide och biljetter i taxipriset?", "Nej. Du köper biljetterna själv och kan anlita en auktoriserad guide på plats."),
    Q("Kan ni hämta mig på Delhi flygplats och köra till Agra?", "Ja, dygnet runt. Skicka flightnumret, så anpassar vi hämtningen om planet är sent."),
  ],
}
