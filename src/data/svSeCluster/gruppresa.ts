import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, ul, HUB, WA, img, type SePage } from "./shared"

// Day rates: 250 km x published rate + ₹500. City packages, Urbania and coach prices are the published ones used on enIeCluster/groupTour.ts. 1 SEK = ₹8.86.
// Resegaranti: kammarkollegiet.se, questions and answers for travel operators (page dated 23 September 2026), read 31 December 2026.
// Keywords: Keyword Planner, location Sweden. gruppresor, hyra minibuss, hyra buss 1k to 10k; gruppresa, seniorresor, resegaranti, hyra buss med chaufför 100 to 1k.
export const gruppresa: SePage = {
  slug: "gruppresa-indien-minibuss",
  navTitle: "Gruppresa Indien med minibuss",
  navNote: "Minibuss med chaufför för 6 till 26 personer: pris per dag, storlekar, rutter och planering",
  metaTitle: "Gruppresa Indien 2027: minibuss med chaufför från Delhi",
  metaDescription: "Gruppresor till Indien med egen minibuss: hyr med chaufför i Delhi, 9 till 26 platser från 621 kr per dag. Priser, rutter och tips för svenska grupper.",
  h1: "Gruppresa Indien med minibuss",
  h1Tagline: "taxi med chaufför för grupper",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "gruppresa indien",
  ctaHeading: "Få pris på minibuss till er grupp",
  intro: "Ni är redan ett gäng och behöver bara ett sätt att ta er runt. Då är en egen **minibuss med chaufför** ofta enklare än att köpa platser på färdiga **gruppresor till Indien**. Go India Cab hämtar er i Delhi och kör den rutt ni själva har valt, med 9 till 26 säten.",
  heroPoints: [
    "**Pris:** från ₹5 500 (621 kr) per dag för hela bussen, med 250 km",
    "**Storlek:** 9, 12, 16, 20 eller 26 platser, alltid med chaufför",
    "**Per person:** omkring 635 kr för tio dagar när ni är tolv",
    "**Rutter:** gyllene triangeln, Rajasthan, Rishikesh och Amritsar",
    "**Förskott:** 15 %, resten enligt bekräftelsen",
  ],
  quick: {
    q: "Vad kostar det att hyra minibuss med chaufför i Indien?",
    a: "För turer utanför Delhi kostar en minibuss med 9 platser **₹5 500 (621 kr) per dag**, med 12 platser **₹6 000 (677 kr)**, med 16 platser **₹6 750 (762 kr)** och med 26 platser **₹8 500 (959 kr)**. Chaufförens dagpenning och 250 km per dag ingår. Vägtullar, parkering, delstatsskatt och GST tillkommer.",
  },
  hero: img("/guest-photos/tour-group-with-garlands-beside-white-van.jpg", 1400, 1050, "Åtta gäster och deras minibuss", "Åtta resenärer med orange blomsterkransar runt halsen uppställda framför en lång vit minibuss"),
  sections: [
    S("Hyra minibuss i Indien: pris 2027",
      fleetTable("sv", [7, 10], "Hela fordonet med chaufför. Varje dag räknas som 250 km plus ₹500 till chauffören. 1 krona är cirka ₹8,86. Tullar, parkering, delstatsskatt och GST tillkommer."),
      "Kilometerna läggs ihop för hela resan. Kör ni 350 km en dag och står stilla nästa, jämnar det ut sig. Först när totalen passeras betalar ni för extra kilometer, till exempel ₹22 (2,50 kr) styck i en minibuss med tolv platser.",
      "I Indien heter fordonet **Tempo Traveller**. Det är ordet som står på offerten och på hotellets parkeringslapp. Tänk på en hög skåpbuss med gång i mitten, egna säten och luftkonditionering."
    ),
    {
      ...S("Minibuss för 9, 12, 16 eller 20 personer: vilken storlek?",
        "En minibuss för 12 personer har tolv stolar, men det betyder inte att tolv svenskar med varsin stor resväska får det bekvämt. Bagageutrymmet är litet. Räkna så här i stället:",
        table(
          ["Ni är", "Välj", "Därför"],
          [
            ["6 till 7", "[9 platser](/9-seater-tempo-traveller-in-delhi)", "Väskorna får stå på de lediga stolarna"],
            ["8 till 10", "[12 platser](/12-seater-tempo-traveller-in-delhi)", "Vanligast för vänner och släkt"],
            ["11 till 14", "[16 platser](/16-seater-tempo-traveller-in-delhi)", "Alla ser guiden och hör varandra"],
            ["15 till 18", "[20 platser](/20-seater-tempo-traveller-in-delhi)", "Passar föreningar och körer"],
            ["19 till 24", "[26 platser](/26-seater-tempo-traveller-in-delhi)", "Störst innan det blir en riktig buss"],
          ],
          "Inredning och bagageutrymme skiljer sig mellan bussarna. Vi bekräftar båda innan ni betalar."
        ),
        "Tveka inte om ni hamnar mitt emellan. Från tolv till sexton platser är skillnaden bara 85 kronor per dag för hela sällskapet.",
        "Mjuka väskor går lättare att stuva än hårda skal. Be alla hålla sig till ett kolli på högst 70 cm och en liten ryggsäck."
      ),
      photo: img("/guest-photos/group-van-interior-tan-pushback-seats.jpg", 1200, 1600, "Så kan det se ut inuti", "Konjaksfärgade fåtöljer med bälten och mugghållare på båda sidor om gången i en minibuss"),
    },
    S("Gruppresor till Indien: färdigt paket eller egen minibuss?",
      "Den som söker efter **gruppresor** möter mest paket med fasta avgångar. De har klara fördelar, och för en del är de rätt val. Så här skiljer sig sätten åt:",
      table(
        ["", "Paketresa i grupp", "Egen minibuss"],
        [
          ["Resesällskap", "Okända medresenärer", "Bara de ni bjuder in"],
          ["Avresa", "Datum i katalogen", "Vilken dag som helst"],
          ["Svensk reseledare", "Ofta med", "Nej, en av er håller i trådarna"],
          ["Hotell och mat", "Bokat åt er", "Ni bokar själva"],
          ["Ändra under resan", "Sällan möjligt", "Prata med chauffören"],
          ["Arbete före resan", "Litet", "Några kvällar för den som planerar"],
        ]
      ),
      "Vill ni ha **gruppresor med svensk reseledare** ska ni vända er till en svensk researrangör. Vi hyr ut bilar, cabs och minibussar med chaufför. Flyg, hotell och måltider säljer vi inte, och det säger vi hellre nu än efter bokningen."
    ),
    S("Minibuss eller flera taxibilar?",
      table(
        ["Antal personer", "En minibuss per dag", "Innova Crysta per dag", "Ni sparar"],
        [
          ["10", "12 platser: 677 kr", "2 bilar: 1 016 kr", "339 kr"],
          ["14", "16 platser: 762 kr", "3 bilar: 1 524 kr", "762 kr"],
          ["18", "20 platser: 847 kr", "4 bilar: 2 032 kr", "1 185 kr"],
        ],
        "Dagpris med 250 km per fordon, före tullar och skatter."
      ),
      "Utöver pengarna slipper ni vänta på bilen som körde fel. Alla får samma information, och skämten når ända till sista raden.",
      "Välj ändå flera cabs om halva gänget vill sova länge medan resten jagar soluppgångar. Detsamma gäller smala bergsvägar, där en mindre bil tar sig fram snabbare. En kombination går bra: minibussen för de flesta och en [taxi med chaufför](" + HUB + ") för mormor och morfar."
    ),
    S("Hyra buss med chaufför i Delhi för en dag",
      "Behöver ni bara fordonet i huvudstaden finns ett stadspaket på **8 timmar och 80 km**.",
      table(
        ["Platser", "Tempo Traveller", "Force Urbania"],
        [
          ["12", "₹5 500 (621 kr)", "₹6 500 (734 kr)"],
          ["16", "₹6 000 (677 kr)", "₹7 200 (813 kr)"],
          ["20", "₹7 800 (880 kr)", "₹8 500 (959 kr)"],
        ],
        "Startpriser inom Delhi. Parkering, nattillägg och GST tillkommer."
      ),
      "Tre sevärdheter är lagom för en grupp. Börja vid Humayuns grav när den öppnar, ät lunch i Khan Market och åk sedan förbi India Gate till Qutub Minar. Undvik att korsa staden mellan 17 och 20.",
      "Gamla Delhi klarar ingen minibuss. Där kliver ni av i utkanten och delar upp er på cykelrikshor. Kom överens om en bestämd port som mötesplats, för mobilnätet är segt i trängseln."
    ),
    S("Force Urbania eller Tempo Traveller?",
      "**Force Urbania** är en nyare modell från samma tillverkare. Den har större rutor, tystare kupé och en karossform som liknar europeiska minibussar. En **Tempo Traveller** är enklare, billigare och finns i fler storlekar.",
      ul(
        "**Upp till fem dagar på motorväg:** Tempo Traveller räcker utmärkt.",
        "**Tio dagar eller mer:** Urbania är värd ett högre pris om ryggen bråkar.",
        "**Högsäsong:** det finns färre Urbania, så fråga tre till fyra månader i förväg.",
        "**Lyxvariant:** orden Maharaja och 1x1 betyder färre och bredare fåtöljer i samma kaross."
      ),
      "Priset för Urbania på längre turer beror på datum och rutt, därför får ni det i en egen offert. Be alltid om bilder på just den buss som ska köra er."
    ),
    S("Hyra buss för 30 till 50 personer",
      "Med fler än 26 deltagare behövs en större buss. Riktpriset är **₹8 000 till ₹10 000 (903 till 1 129 kr) per dag** för 27 till 35 platser och **₹11 000 till ₹13 000 (1 242 till 1 467 kr)** för 40 till 50 platser. Exakt pris beror på säsong och sträcka.",
      "Fördelen är ett ordentligt lastutrymme under golvet. Nackdelen är att bussen inte kommer in i gamla stadskärnor och tar längre tid på sig på landsvägen. För 30 personer kan två minibussar vara smidigare: en för morgonpigga och en för dem som vill ha en kopp kaffe till.",
      "Mer om större fordon står på sidan [hyra buss i Delhi](/bus-rental-in-delhi)."
    ),
    {
      ...S("Vilka åker på gruppresa till Indien?",
        h3("Vänner och släkt"),
        "Femtioårsfirandet, kusinträffen eller gamla kursare. Här fungerar åtta till tolv personer bäst, för då får alla plats runt samma bord.",
        h3("Föreningsresor"),
        "Hembygdsföreningen, fotoklubben eller kören. En **föreningsresa** vinner på ett tema. Körer kan sjunga i en kyrka i Delhi, och fotografer vill ha tid i gryningen snarare än fler städer.",
        h3("Företag och konferens"),
        "En **konferensresa** på fyra till sex dagar hinner med Delhi, Agra och ett möte på hotellet. Be om faktura med företagets namn redan vid bokningen.",
        h3("Studieresor"),
        "En **studieresa** kan handla om textil, vatten, [yoga](/sv-se/yogaresa-rishikesh-himalaya) eller arkitektur. Boka besök hos skolor och verkstäder i god tid, och kom ihåg att lunchtrafiken gör halvtimmen till en timme."
      ),
      photo: img("/guest-photos/india-gate-delhi-tour-group.jpg", 1200, 900, "Sju resenärer vid India Gate", "Sju medelålders resenärer på rad på paradgatan framför triumfbågen India Gate i New Delhi"),
    },
    S("Gyllene triangeln med grupp: 6 dagar",
      "Den vanligaste första rutten för en grupp. Tre städer, bra vägar och ingen körning över sex timmar.",
      table(
        ["Dag", "Sträcka", "Tillsammans"],
        [
          ["1", "Flygplatsen till hotellet", "Vila och en gemensam middag"],
          ["2", "Inom Delhi", "Monument på förmiddagen, basar på cykelrikshor"],
          ["3", "Delhi till Agra, 230 km", "Agra Fort och utsikt över floden"],
          ["4", "Agra till Jaipur, 240 km", "Taj Mahal tidigt, Fatehpur Sikri på vägen"],
          ["5", "Inom Jaipur", "Amberfortet och en kurs i tygtryck"],
          ["6", "Jaipur till Delhi, 280 km", "Avskedslunch och kvällsflyg"],
        ]
      ),
      "Sex dagar i en minibuss med 16 platser kostar ₹40 500 (4 571 kr). Är ni fjorton blir det **cirka 327 kronor var**, före tullar och skatter. Andra varianter av rundan finns på [gyllene triangeln med taxi](/sv-se/gyllene-triangeln-taxi)."
    ),
    {
      ...S("Rundresa i norra Indien: 10 dagar för grupp",
        table(
          ["Tema", "Övernattningar", "Längsta dagen"],
          [
            ["Tigrar och fort", "Delhi, Agra, Ranthambore, Jaipur", "cirka 6 timmar"],
            ["Yoga och tempel", "Delhi, Rishikesh, Amritsar", "8 till 9 timmar"],
            ["Sjöar och palats", "Delhi, Jaipur, Udaipur, Jodhpur", "cirka 7 timmar"],
          ],
          "Alla tre börjar i Delhi. Sjöar och palats avslutas gärna med inrikesflyg från Jodhpur."
        ),
        "Tio dagar med tolv personer i en buss för sexton kostar ₹67 500 (7 619 kr), alltså **omkring 635 kronor per person**. Då ingår 2 500 km.",
        "Lägg in två nätter på minst tre av platserna. En grupp behöver en timme bara för att checka ut, lasta och räkna in alla. Byter ni hotell varje dag försvinner hela förmiddagarna.",
        "Vill ni se tigrar? I nationalparken Ranthambore byter ni till parkens öppna jeepar eller canter-lastbilar. Biljetterna är personliga och säljs slut tidigt, så samla in passuppgifterna i förväg. Rutten står på [gyllene triangeln med Ranthambore](/golden-triangle-with-ranthambore-cab), och tempelturen på [gyllene triangeln med Amritsar](/golden-triangle-with-amritsar-cab)."
      ),
      photo: img("/guest-photos/amber-fort-jaipur-ganesh-pol-group.jpg", 960, 1280, "Stor grupp i Amberfortet", "En stor resegrupp samlad framför den rikt målade porten Ganesh Pol i Amberfortet vid Jaipur"),
    },
    S("Dagstur till Taj Mahal med minibuss",
      "Har ni bara en dag över räcker det till [Agra och tillbaka](/sv-se/taxi-delhi-till-taj-mahal). Runt 470 km i en buss med 16 platser kostar cirka ₹12 250 (1 383 kr). Fjorton personer betalar alltså under hundralappen var, plus tullar, skatt och inträde.",
      ol(
        "Köp allas biljetter på nätet dagen före och skicka dem i gruppchatten.",
        "Be alla tömma fickorna på laddare och tändare innan ni lämnar bussen.",
        "Ta gruppbilden direkt, sedan går var och en i sin egen takt.",
        "Samlas vid den stora röda porten, inte på parkeringen."
      ),
      "Öppettider, portar och regler för väskor har vi samlat i guiden [taxi Delhi till Taj Mahal](/sv-se/taxi-delhi-till-taj-mahal). Fordonen ser ni på [minibuss från Delhi till Agra](/delhi-to-agra-tempo-traveller)."
    ),
    {
      ...S("Rajasthan med minibuss: gamla städer och trånga gränder",
        "Fort och ökenstäder ligger glest, och landsvägarna är oftast raka och fina. Problemet börjar vid stadsmuren. I [Jodhpur, Udaipur och Jaisalmer](/sv-se/rundresa-rajasthan-med-chauffor) är gränderna byggda för kameler och inte för nio meter plåt.",
        "Fråga därför hotellet: **hur nära kan en minibuss stanna?** Är svaret mer än 200 meter ska ni be dem ordna bärare eller en liten bil till väskorna. Skriv antalet kollin i mejlet.",
        "Vid Amberfortet parkerar bussen nere i byn. Därifrån går ni upp på en kvart eller åker jeep. Vi rekommenderar inte elefantridning.",
        "Räkna med minst elva dagar för Jaipur, Jodhpur och Udaipur tillsammans med Delhi. Jaisalmer kräver tre dagar till. Dagsetapper och bästa tid står i guiden [rundresa i Rajasthan](/sv-se/rundresa-rajasthan-med-chauffor)."
      ),
      photo: img("/guest-photos/fatehpur-sikri-buland-darwaza-tour-group.jpg", 768, 1024, "En lagom stor grupp på väg mot Jaipur", "Tio resenärer på rad under det höga röda valvet Buland Darwaza i Fatehpur Sikri"),
    },
    {
      ...S("Varanasi och södra Indien: flyg en del av vägen",
        "Till Varanasi är det över 800 km från Delhi. En minibuss klarar det, men gruppen blir trött. Ta nattåget eller en flygning på en och en halv timme och låt en lokal buss möta er. Kvällsturen på Ganges ryms i en enda träbåt.",
        "Kerala och Goa i **södra Indien** ligger ännu längre bort. Där bör ni hyra fordon på plats. Vår bas är Delhi och norra Indien, och vi vill inte sälja en körning som vi själva skulle ha avrått en vän från.",
        "Har ni sexton dagar går det att förena: tio i norr med samma minibuss, en flygning och fem på stranden."
      ),
      photo: img("/guest-photos/varanasi-ganga-boat-ride-group-of-travellers.jpg", 1600, 1068, "Hela gruppen i en båt, Varanasi", "Ett tjugotal unga resenärer tätt tillsammans i en träbåt på Ganges med Varanasis trappor bakom"),
    },
    S("Yogaresa till Indien med egen grupp",
      "Många yogalärare tar med sina elever till **Rishikesh**, där Ganges lämnar bergen. Från Delhi är det ungefär 240 km, och resan tar fem till sex timmar. Områden, regler och kurser står i guiden om [yogaresa i Rishikesh](/sv-se/yogaresa-rishikesh-himalaya). En minibuss har plats för mattor, block och bolster som annars kostar extra på flyget.",
      "Kom överens med ashramet om ankomsttid, matregler och hur sent porten är öppen. På orten går ni till fots, så bussen behövs mest på resdagarna och för utflykter. Säg till om ni vill att den åker hem och hämtar er senare, så räknar vi på båda alternativen.",
      "Kött och alkohol säljs inte i Rishikesh. Vill gruppen avsluta med Taj Mahal går det att lägga till två dagar på vägen tillbaka. En färdig rutt finns på [gyllene triangeln med Rishikesh](/golden-triangle-with-rishikesh-cab)."
    ),
    S("Seniorresor till Indien i lugn takt",
      "**Gruppresor för seniorer** fungerar fint i Indien om dagarna inte blir för långa. Nyfikenheten brukar det inte vara fel på, bara det finns tid att sitta ner ibland.",
      table(
        ["Bra att bestämma", "Rekommendation"],
        [
          ["Körtid", "Högst fyra timmar per dag"],
          ["Sevärdheter", "En stor på förmiddagen, en liten efter vilan"],
          ["Bussens trappsteg", "Första steget är högt. Beställ en fotpall"],
          ["Hotell", "Hiss eller rum på bottenvåningen"],
          ["Toalett", "Stopp varannan timme"],
          ["Mediciner", "I handbagaget, med recept på engelska"],
        ]
      ),
      "En hopfälld rullstol får plats om vi vet det i förväg. Fordon med ramp är däremot ovanliga i Indien. Räkna inte med en sådan förrän ni har fått ett skriftligt ja.",
      "Trottoarerna är ojämna och trapporna saknar ofta räcke. Vandringsstavar är till god hjälp vid forten."
    ),
    S("Kvinnoresor och singelresor i egen grupp",
      "**Resor för kvinnor** i ett litet sällskap är populära, och en egen buss gör dem tryggare. Ni kliver på vid hotellets dörr, har samma chaufför varje dag och behöver aldrig vinka in en okänd bil sent på kvällen.",
      "Boka boenden med bemannad reception dygnet runt, kom fram före mörkret och låt någon hemma följa er på kartan. Vill ni ha en kvinnlig guide går det att ordna i Delhi, Agra och Jaipur om ni frågar i tid. Kvinnliga chaufförer för större fordon är ännu sällsynta, så det kan vi inte lova.",
      "Söker du **singelresor** och har ingen att åka med? Då behöver du veta att vi inte parar ihop främlingar eller säljer enstaka säten. Fråga i vandringsklubben, på yogan eller i kvällskursen. Redan sex personer delar en buss för drygt hundra kronor om dagen. Annars är en vanlig sedan ett bra val för den som reser ensam."
    ),
    S("Skolresa och ungdomsgrupp till Indien",
      "En skolresa börjar med föräldrarnas frågor. De som rör transporten kan ni ta med oss:",
      ul(
        "**Bälten:** skriv i beställningen att varje plats ska ha ett fungerande bälte. I äldre bussar saknas det ibland.",
        "**Mörker:** planera så att ni är framme före solnedgången.",
        "**Vuxna:** en ledare längst fram och en längst bak.",
        "**Kontakt:** två lärare får chaufförens och kontorets nummer.",
        "**Sjukdom:** en extra cab till sjukhus eller hotell kan ordnas, säg till i förväg om ni vill ha den i beredskap."
      ),
      "Skolans egna regler för ledartäthet och försäkring går alltid först. Meddela elevernas åldrar, så lägger vi pauserna tätare för yngre grupper."
    ),
    S("Vad kostar en gruppresa till Indien per person?",
      "Räkneexempel för tio dagar när tolv personer delar en buss med 16 platser:",
      table(
        ["Post", "Kronor per person"],
        [
          ["Minibuss och chaufför", "635"],
          ["Tullar, delstatsskatt, parkering", "110 till 150"],
          ["Nio nätter i delat dubbelrum", "2 500 till 3 900"],
          ["Inträden", "900 till 1 200"],
          ["Mat och dryck", "1 250 till 1 800"],
          ["Lokala guider", "170 till 280"],
          ["Dricks", "170 till 220"],
          ["**Summa på plats**", "**5 735 till 8 185**"],
        ],
        "Bara första raden är vårt pris. Övriga är uppskattningar för planering. Flyg, visum, vaccin och försäkring tillkommer."
      ),
      "Fordonet är alltså bland de mindre utgifterna. Den som snålar in på storleken sparar några tior och får knän mot stolsryggen i tio dagar.",
      "Enkelrum är det som oftast spräcker budgeten. Fråga tidigt vilka som kan tänka sig att dela. Lägg också in avgiften för [e-visum till Indien](/sv-se/visum-till-indien), som var och en betalar själv."
    ),
    S("Hotell för grupper: det här ska du fråga",
      "Att boka tio rum är något annat än att boka ett. Mejla hotellet direkt och be om svar på fem punkter:",
      ul(
        "Kan alla rum ligga på samma våning eller i samma flygel?",
        "Finns det plats för en minibuss på gården över natten?",
        "När öppnar frukosten, och kan ni få matlåda vid tidig start?",
        "Hur många gratis avbokningar ingår, och till vilket datum?",
        "Är skatten inräknad? Den läggs ofta på först vid betalningen."
      ),
      "Mindre familjehotell med 12 till 20 rum är ofta trevligast, för då har ni nästan hela huset. I Delhi är läget viktigast. Bor ni i [Aerocity](/sv-se/taxi-delhi-flygplats) är ni nära flyget, medan södra Delhi ger kortare väg till motorvägen mot Agra.",
      "Chaufförens boende behöver ni inte tänka på. Dagpenningen på ₹500 är redan med i priset."
    ),
    S("Resegaranti: vad gäller när du ordnar en gruppresa?",
      "Ordnar du en resa åt vänner och alla betalar sina egna biljetter är det sällan några bekymmer. Men säljer du flyg, hotell eller utflykter tillsammans kan det räknas som en **paketresa**, och då gäller särskilda regler.",
      table(
        ["Fråga", "Vad Kammarkollegiet skriver"],
        [
          ["Vad är en paketresa?", "Minst två olika resetjänster ihop, till exempel transport och inkvartering"],
          ["Finns det undantag?", "Ja, bland annat för tillfälliga resor utan vinstsyfte för en avgränsad grupp"],
          ["Kan föreningen avgöra det själv?", "Nej, verksamheten ska anmälas så att myndigheten kan bedöma saken"],
          ["Gäller det utländska arrangörer?", "Ja, om de riktar erbjudanden om paketresor till svenska resenärer"],
        ],
        "Sammanfattat från Kammarkollegiets frågor och svar, läst den 31 december 2026."
      ),
      "Tar du emot pengar från medlemmarna, ring **Kammarkollegiet** innan du skickar ut inbjudan. Det vi hyr ut är enbart transport med chaufför. Köper ni även hotell och flyg separat, kontrollera vad er reseförsäkring och ert betalkort täcker om något går i stöpet."
    ),
    S("Planera gruppresan steg för steg",
      table(
        ["Tid kvar", "Att göra"],
        [
          ["10 till 12 månader", "Fråga vilka som är säkra. En handpenning säger mer än ett ja"],
          ["8 månader", "Bestäm datum och be flygbolagen om gruppris"],
          ["6 månader", "Boka hotell och reservera minibussen"],
          ["3 månader", "Vaccinationer och försäkring"],
          ["5 veckor", "Alla söker visum och skickar en kopia till ledaren"],
          ["2 veckor", "Namnlista, flygnummer och hotelladresser till oss"],
          ["Dagen före", "Chaufförens namn och bussens nummer i gruppchatten"],
        ]
      ),
      "Det är nästan alltid visumet som strular. Ett stavfel i ett enda pass kan hålla kvar en person på Arlanda. Låt två personer granska varje ansökan, och följ vår genomgång av [visum till Indien](/sv-se/visum-till-indien).",
      "Dela också upp ansvaret. En sköter kassan, en hotellen och en pratar med chauffören. Då orkar alla vara på semester."
    ),
    {
      ...S("En dag på vägen: fika, toalett och platser",
        "Efter ungefär två timmar behöver alla sträcka på benen. Chauffören känner till rastställen med rena toaletter, där ni får te, färskt bröd och linsgryta. Beställ för hela bordet på en gång. Det går fortare än fjorton enskilda notor.",
        "Byt platser varje morgon, till exempel en rad framåt. Sista bänken gungar mest och passar den som somnar överallt. Den åksjuke sitter fram, med blicken på vägen.",
        "Handla vatten på dunk och fyll på egna flaskor. En låda med nötter, kex och blöta servetter mellan framstolarna räddar humöret när trafiken står still. Allergiker bör ha ett kort på hindi som visar vad de inte tål."
      ),
      photo: img("/guest-photos/family-group-with-force-urbania-at-highway-dhaba.jpg", 1400, 946, "Paus vid ett vägkök", "Åtta personer i olika åldrar framför en vit Force Urbania på parkeringen vid en vägrestaurang"),
    },
    S("Middag för tolv: så beställer ni mat i grupp",
      "Indisk mat är gjord för att delas. Ta fyra eller fem rätter på fyra personer, ställ dem i mitten och komplettera med ris och bröd. Be om mild styrka från början. Det är lättare att lägga till chili än att ta bort den.",
      "Ring restaurangen på eftermiddagen om ni är fler än åtta. Fråga om serviceavgift läggs på notan, så att ni inte betalar dricks två gånger. En gemensam matkassa som fylls på var tredje dag sparar mycket räknande.",
      "Vegetarianer och veganer har det lätt här. Glutenfritt går också bra, eftersom många grytor reds med linser, men förklara det tydligt i köket. Drick bara vatten från förseglad flaska eller filter."
    ),
    S("Skräddarsydd resa till Indien: vad kan ändras på vägen?",
      "Med eget fordon är nästan allt möjligt att flytta, bara chauffören får veta det i tid. Ett extra stopp vid en marknad kostar ingenting. En omväg på fem mil räknas mot era kilometer. En hel extra dag kostar ett dagpris, om bussen är ledig.",
      "Svårare är att byta delstat mitt i resan, för då behövs ett nytt tillstånd. Nämn därför alla platser som ni kanske vill se, även de osäkra. Då finns de med i underlaget från start.",
      "Tycker någon att det blir för mycket kultur? Låt den personen ta en lokal taxi till en pool eller ett kafé och möt upp till middagen."
    ),
    S("Chauffören: arbetstid, språk och dricks",
      "Den som kör er minibuss har körkort för yrkestrafik och kan vägarna i norra Indien. Engelskan räcker för tider, stopp och praktiska frågor. Chauffören är inte guide, och inne på monumenten får bara auktoriserade guider visa runt grupper.",
      "Planera för åtta till tio timmar från första start till sista stopp. Vill ni se en soluppgång bör kvällen innan vara fri. En utvilad förare är er bästa försäkring.",
      "Dricks är frivillig. Samla i ett kuvert och lämna det sista dagen. Omkring ₹500 till ₹1 000 (56 till 113 kr) per dag från hela gruppen är vanligt när man är nöjd."
    ),
    S("Bästa tiden för gruppresor till Indien 2027",
      table(
        ["Resetid", "Väder i norr", "För grupper"],
        [
          ["Sportlovet, februari och mars", "20 till 30 grader", "Mycket bra. Holi firas 22 mars"],
          ["Påsk och april", "30 till 40 grader", "Tidiga morgnar, pool på eftermiddagen"],
          ["Sommarlovet", "Hett, sedan regn", "Välj bergen eller vänta"],
          ["Oktober och höstlovet", "25 till 33 grader", "Populärast. Diwali infaller 29 oktober"],
          ["Jullovet", "Milda dagar, kalla nätter", "Dimma kan försena starten"],
        ],
        "Högtidernas datum följer månen och kan justeras."
      ),
      "Runt Diwali vill halva Indien resa samtidigt. Hotellen höjer priserna, och minibussarna tar slut först av alla fordon. Åk gärna två veckor senare, då är vädret ännu bättre. Jämför månaderna i guiden om [cab i Indien och bästa tiden att åka](/sv-se/indien-vader-basta-tid)."
    ),
    {
      ...S("Ankomst till Delhi: hela gruppen från flyget till bussen",
        "Bestäm en samlingspunkt innanför tullen. Räkna in alla där, inte utanför, för det är svårt att komma in i terminalen igen. I ankomsthallen väntar någon med gruppens namn på en skylt.",
        "Kommer ni med olika flyg? Är det mindre än en och en halv timme emellan väntar bussen. Skiljer det mer är det bättre att skicka en taxi till de första och låta minibussen ta resten.",
        "Åk till hotellet och ta det lugnt första dagen. Långkörning efter en flygnatt är ingen bra start, varken för er eller för stämningen. Körtider till olika stadsdelar finns i guiden om [taxi från Delhi flygplats](/sv-se/taxi-delhi-flygplats)."
      ),
      photo: img("/guest-photos/delhi-airport-garland-welcome-tempo-traveller.jpg", 960, 1280, "Välkomstkransar efter landningen", "En grupp nyanlända resenärer med blomsterkransar och handväskor på en parkering om natten i Delhi"),
    },
    S("Checklista innan du hyr minibuss i Indien",
      ol(
        "Be om nytagna foton av bussen, både utifrån och inifrån.",
        "Fråga efter årsmodell och hur många bälten som fungerar.",
        "Kontrollera att luften når alla rader.",
        "Se till att tillstånd för varje delstat på rutten ingår i offerten.",
        "Läs hur många kilometer som är inräknade.",
        "Be om en lista på allt som tillkommer.",
        "Fråga hur snabbt en ersättningsbuss kan komma.",
        "Läs avbokningsreglerna. I en grupp hoppar alltid någon av."
      ),
      "Jämför aldrig två priser förrän båda har svarat på samma frågor. Delstatsskatten för en minibuss är betydligt högre än för en personbil, och den saknas gärna i det lägsta budet."
    ),
    S("Boka minibuss till er gruppresa",
      "Skriv till oss på [WhatsApp](" + WA + ") och berätta fyra saker: hur många ni är, hur många stora väskor ni har, vilka datum som gäller och vilka platser ni vill se. Ordningen behöver inte vara klar.",
      "Vi föreslår rätt storlek, kollar körtiderna och skickar ett pris i rupier. Med 15 % i förskott är bussen er. Ändras antalet innan avresan byter vi storlek om det finns lediga fordon.",
      "Är ni färre än sex räcker en vanlig cab. Då hittar ni bilar och dagspriser under [taxi i Indien med chaufför](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Vad kostar en minibuss för 9 personer i Indien?", "₹5 500 per dag, cirka 621 kronor, med chaufför och 250 km. Med stora väskor passar den bäst för sex till sju personer."),
    Q("Vad kostar minibuss för 16 personer?", "₹6 750 per dag, ungefär 762 kronor. För tio dagar blir det 7 619 kronor för hela bussen, före tullar och skatter."),
    Q("Kan vi hyra minibuss utan chaufför?", "Nej, alla våra fordon har chaufför. Vi avråder också besökare från att köra själva i indisk trafik."),
    Q("Vad är en Tempo Traveller?", "Det indiska namnet på en hög minibuss med 9 till 26 platser, gång i mitten och luftkonditionering."),
    Q("Säljer ni gruppresor med flyg och hotell?", "Nej, bara fordon med chaufför. Hotell och flyg bokar ni själva eller via en resebyrå."),
    Q("Finns det svensk reseledare?", "Inte hos oss. Kontakta en svensk researrangör om ni vill ha det. Chauffören talar enkel engelska."),
    Q("Hur många personer är lagom för en gruppresa?", "Åtta till fjorton. Då räcker en minibuss, ett restaurangbord och en guide."),
    Q("Kan en ensam resenär köpa en plats i en grupp?", "Nej, vi hyr ut hela fordonet och sätter inte ihop grupper. För en eller två personer föreslår vi en sedan."),
    Q("Får allas väskor plats i minibussen?", "Ja, om ni lämnar två till fem stolar tomma. Taklast kan ordnas på vissa bussar, med överdrag mot damm."),
    Q("Finns det säkerhetsbälten på alla platser?", "I de flesta nyare bussar, men inte i alla äldre. Skriv kravet i beställningen så bekräftar vi det."),
    Q("Har minibussen toalett?", "Nej. Vi stannar ungefär varannan timme vid rastställen med toaletter."),
    Q("Finns det laddning och musik ombord?", "Ofta finns det uttag och högtalare, men det varierar. Ta med egen powerbank och fråga om det är viktigt för er."),
    Q("Kan minibussen köra till Himalaya?", "Till Rishikesh går det bra. På smala vägar högre upp behövs ibland mindre fordon, så skicka rutten först."),
    Q("Hur lång tid tar gyllene triangeln för en grupp?", "Fem dagar är minimum, sex är bekvämt. Rundan är 720 till 750 km, plus körning inne i städerna."),
    Q("När ska vi boka minibussen?", "Tre till fyra månader före för resor mellan oktober och mars. Övriga månader räcker oftast några veckor."),
    Q("Hur mycket betalar vi i förskott?", "15 % av priset. När resten ska betalas står i bekräftelsen."),
    Q("Behöver en förening resegaranti?", "Tillfälliga resor utan vinstsyfte för en avgränsad grupp kan vara undantagna, men föreningen ska anmäla sig till Kammarkollegiet som avgör."),
    Q("Kan vi få faktura till företaget?", "Ja. Skicka företagets namn och adress när ni bokar."),
    Q("Vad händer om bussen går sönder?", "Vi ordnar reparation eller ett ersättningsfordon. Hur lång tid det tar beror på var ni är."),
    Q("Är en minibuss säker för barn?", "Ja, med fungerande bälte och egen bilbarnstol för de små. Ange åldrarna, så att stolen kan placeras rätt."),
    Q("Kan gruppen dela på sig en dag?", "Ja. Beställ en extra cab för den dagen, eller låt halva gruppen ta en lokal taxi från hotellet."),
    Q("Kan vi starta i en annan stad än Delhi?", "Ja, men bussen kommer oftast från Delhi och framkörningen räknas in i priset. Därför är start i huvudstaden billigast."),
  ],
}
