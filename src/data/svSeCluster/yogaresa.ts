import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, ul, HUB, WA, img, type SePage } from "./shared"

// Route fares: published fare table on /delhi-to-rishikesh-cab (hatchback left out). Day price = 250 km x published rate + ₹500. 1 SEK = ₹8.86.
// Checked 31 December 2026: Delhi–Dehradun expressway open since April 2026, Haridwar spur on trial since 25 December and only partly open (Garhwal Post). Ram Jhula closed since July 2026, no reopening date.
// Lakshman Jhula closed, Bajrang Setu and Janki Setu in use (rishikesh.info, November 2026). Ardh Kumbh 14 January to 20 April 2027. Daytime temperatures: weather-and-climate.com.
// Yoga festival 9–15 March 2027 is listed by several guides; its own events page did not show it when read. Retreat prices: bookretreats.com listings, December 2026.
// Keywords: Keyword Planner, location Sweden, December 2026. rishikesh 100 to 1k; yogaresa indien, yoga indien, rishikesh ashram, yoga courses in rishikesh, 7 days yoga retreat, 200 hour yoga teacher training, rishikesh rafting price, trekking in rishikesh, ayurveda kur kerala 10 to 100.
export const yogaresa: SePage = {
  slug: "yogaresa-rishikesh-himalaya",
  navTitle: "Cab till Rishikesh och yogaresa",
  navNote: "Taxi från Delhi till Rishikesh: pris, ashram, kurser och turer i Himalaya",
  metaTitle: "Cab till Rishikesh från Delhi: yogaresa med taxi",
  metaDescription: "Cab från Delhi till Rishikesh från ₹5 000 (564 kr) med sedan. Taxi med chaufför för yogaresa, ashram, Haridwar och Himalaya. Se priser för alla bilar.",
  h1: "Cab till Rishikesh från Delhi",
  h1Tagline: "yogaresa och Himalaya med taxi",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "rishikesh",
  ctaHeading: "Få pris på din cab till Rishikesh",
  intro: "Vi kör dig med **cab från Delhi till Rishikesh**, från flygplatsen eller hotellet och hela vägen till ditt ashram, din yogaskola eller ditt hotell vid Ganges. Välj enkel resa om du ska stanna länge, eller behåll **taxi och chaufför** i flera dagar om yogaresan också ska gå till Haridwar och upp i Himalaya. En sedan kostar från ₹5 000 (564 kr) för hela bilen.",
  heroPoints: [
    "**Enkel resa:** sedan ₹5 000 till ₹6 500 (564 till 734 kr)",
    "**Bil och chaufför per dag:** från ₹3 250 (367 kr), 250 km ingår",
    "**Avstånd:** omkring 240 km, räkna med 4 till 6 timmar",
    "**Plats för yogamattor:** sedan, Ertiga, Innova Crysta eller minibuss",
    "**Lämning:** så nära ditt ashram som bilar får köra",
  ],
  quick: {
    q: "Vad kostar en cab från Delhi till Rishikesh?",
    a: "En **cab från Delhi till Rishikesh kostar ₹5 000 till ₹6 500 (564 till 734 kr)** enkel resa med sedan, ₹7 000 till ₹9 500 (790 till 1 072 kr) med Ertiga och ₹9 000 till ₹12 500 (1 016 till 1 411 kr) med Innova Crysta. Priset gäller hela bilen. Sträckan är omkring **240 km och tar 4 till 6 timmar**. Tullar, parkering, delstatsskatt och GST tillkommer om de inte står som inräknade i offerten.",
  },
  hero: img("/tour-photos/laxman-jhula-rishikesh-bridge-over-the-ganga.jpg", 1250, 834, "Rishikesh vid Ganges, med den gamla hängbron Lakshman Jhula", "Vy över Rishikesh med röd hängbro över den gröna floden Ganges och skogklädda berg bakom"),
  sections: [
    S("Delhi till Rishikesh taxi: pris för varje bil",
      "Det här är våra publicerade prisintervall. Var i Delhi du hämtas, datumet och hur länge bilen väntar avgör var i intervallet du hamnar.",
      table(
        ["Bil", "Enkel resa", "Tur och retur"],
        [
          ["Sedan, 2 till 3 personer", "₹5 000 till ₹6 500 (564 till 734 kr)", "₹9 000 till ₹11 500 (1 016 till 1 298 kr)"],
          ["Ertiga, 3 till 4 personer", "₹7 000 till ₹9 500 (790 till 1 072 kr)", "₹12 000 till ₹16 000 (1 354 till 1 806 kr)"],
          ["Innova Crysta, 4 till 5 personer", "₹9 000 till ₹12 500 (1 016 till 1 411 kr)", "₹17 000 till ₹22 000 (1 919 till 2 483 kr)"],
          ["Tempo Traveller, grupp", "₹15 000 till ₹25 000 (1 693 till 2 822 kr)", "₹28 000 till ₹45 000 (3 160 till 5 079 kr)"],
        ],
        "Pris för hela fordonet. Tullar, parkering, delstatsskatt och GST tillkommer när offerten inte säger annat."
      ),
      "Du får summan skriftligt innan du bestämmer dig. Jämför gärna med andra, men fråga alltid samma sak: ingår tullarna, och lämnar ni ända fram till boendet?"
    ),
    {
      ...S("Enkel resa eller behålla bilen? Räkna så här",
        "Svaret beror på hur mycket du ska röra dig.",
        table(
          ["Din plan", "Boka", "Ungefärligt pris med sedan"],
          [
            ["En vecka på samma ashram", "Två enkla resor", "₹10 000 till ₹13 000 (1 129 till 1 467 kr)"],
            ["3 dagar i Rishikesh och Haridwar", "Bil per dag", "₹9 750 (1 100 kr)"],
            ["6 dagar med Rishikesh och bergen", "Bil per dag", "₹19 500 (2 201 kr)"],
            ["En månads utbildning", "Två enkla resor", "₹10 000 till ₹13 000 (1 129 till 1 467 kr)"],
          ]
        ),
        "Tumregeln är enkel. Står bilen still mer än två dagar är det billigare att låta den åka hem. Vi skickar en ny chaufför när kursen är slut, till den adress och tid du anger."
      ),
      photo: img("/guest-photos/guests-with-driver-in-white-uniform-innova-crysta.jpg", 1200, 1500, "Gäster med sin chaufför framför en Innova Crysta", "Kvinna i färgglad klänning, chaufför i vit uniform och man i randig tröja framför en vit Toyota Innova Crysta"),
    },
    S("Dagspris för taxi i Uttarakhand, alla bilstorlekar",
      "Vill du [ha bilen med dig hela tiden](/sv-se/private-car-with-driver-delhi-india) gäller dagspriset. I det ingår 250 km, bränsle, chaufför och ₹500 till chaufförens mat och sovplats.",
      fleetTable("sv", [3, 6], "Pris per fordon 2027, omräknat med ₹8,86 per krona. Tullar, parkering, delstatsskatt och GST tillkommer."),
      "Kilometrarna räknas ihop. Kör ni 240 km första dagen och bara 40 km dagen därpå har ni gott om marginal till en längre bergstur på den tredje."
    ),
    S("Vägen från Delhi till Rishikesh: motorväg, restid och pauser",
      "Sedan april 2026 finns motorvägen mellan **Delhi och Dehradun**, och den har kortat resan mot bergen. En ny gren mot Haridwar började provköras den 25 december 2026, men hela sträckan var då inte öppen. Vilken väg som är snabbast skiftar därför under våren 2027, och chauffören väljer på morgonen.",
      table(
        ["Från", "Avstånd", "Räkna med"],
        [
          ["Centrala Delhi", "240 km", "4 till 6 timmar"],
          ["Delhi flygplats", "260 till 270 km", "5 till 6,5 timmar"],
          ["Haridwar", "25 km", "45 till 60 minuter"],
          ["Dehraduns flygplats", "20 km", "35 till 45 minuter"],
          ["Agra", "drygt 400 km", "8 till 9 timmar"],
        ],
        "Med paus. Helger och högtider tar längre tid."
      ),
      "Åk helst på en vardag. På fredagar lämnar halva Delhi staden åt samma håll, och på söndagskvällen kommer alla tillbaka. Efter ungefär halva vägen stannar vi vid ett ställe med rena toaletter och färskt te."
    ),
    S("Rakt från planet till yogamattan: hämtning på Delhi flygplats",
      "Landar du på morgonen går det bra att fortsätta direkt. Du är framme på eftermiddagen, medan det är ljust och receptionen är bemannad.",
      "Landar du efter midnatt föreslår vi några timmars sömn nära flygplatsen. Många ashram låser porten på kvällen, och ingen svarar när du ringer klockan fyra. Klockan sju hämtar vi dig utvilad.",
      ul(
        "Skicka flightnumret, så följer vi den verkliga landningstiden.",
        "Skicka också boendets telefonnummer. Chauffören ringer när ni närmar er.",
        "Har skolan egen hämtning från Dehradun? Jämför priset innan du säger ja."
      ),
      "Mötesplats och priser i själva Delhi står på sidan om [taxi från Delhi flygplats](/sv-se/taxi-delhi-flygplats)."
    ),
    S("Cab, tåg, buss eller flyg till Rishikesh?",
      table(
        ["Färdsätt", "Tid", "Passar", "Tänk på"],
        [
          ["Cab med chaufför", "4 till 6 timmar", "Två eller fler, mycket väskor", "Dörr till dörr, egna pauser"],
          ["Tåg till Haridwar", "Drygt 3 till 4,5 timmar", "Ensam med ryggsäck", "Taxi sista 25 km"],
          ["Flyg till Dehradun", "1 timme i luften", "Den som byter plan i Delhi", "Väntan och ny taxi"],
          ["Buss", "5,5 till 7 timmar", "Lägsta priset", "Kan stanna flera kilometer utanför stan"],
        ]
      ),
      "Reser du ensam och lätt är tåget ett bra val, det säger vi gärna. Vi kan då möta dig i Haridwar. För två personer med resväskor och mattor jämnar priset ut sig, och du slipper bära."
    ),
    S("Cab från Rishikesh till Delhi: hemresan utan stress",
      "Hemvägen är den del som oftast går fel, eftersom flyget till Europa inte väntar. Räkna baklänges så här:",
      table(
        ["Flyget går", "Lämna Rishikesh", "Kommentar"],
        [
          ["Efter midnatt", "Klockan 13", "Tid för middag nära flygplatsen"],
          ["Tidigt på morgonen", "Dagen innan", "Sov i Delhi"],
          ["Mitt på dagen", "Dagen innan", "Gäller särskilt december och januari, när dimman ligger"],
          ["På kvällen", "Klockan 8", "Lunch på vägen"],
        ],
        "Lägg till två timmar under Kumbh, på söndagar och vid storhelger."
      ),
      "Bilen kommer till samma plats där du blev avsläppt. Meddela oss kvällen före om skolan har flyttat dig till ett annat hus, vilket händer oftare än man tror. Vill du sova en sista natt i Delhi kör vi till hotellet och nästa dag [till terminalen](/sv-se/taxi-delhi-flygplats)."
    ),
    S("Sedan, Ertiga, Crysta eller minibuss till yogaresan?",
      "Till Rishikesh är vägen bra nog för alla bilar. Det är väskorna och nästa etapp som avgör.",
      ul(
        "**Sedan:** två personer med varsin väska och ryggsäck. Mattorna får plats på hatthyllan eller i framsätet.",
        "**Ertiga:** familjen eller tre vänner. Med alla säten uppfällda är bagageutrymmet litet, så räkna inte med sex vuxna och sex väskor.",
        "**Innova Crysta:** bäst om resan fortsätter upp mot Chopta, Auli eller Badrinath. Den är högre, tyngre och lugnare i kurvor.",
        "**Tempo Traveller:** [från sex personer och uppåt](/sv-se/gruppresa-indien-minibuss). Där kan man stå upp i mittgången och sträcka på ryggen."
      ),
      "Alla har luftkonditionering. Skriv önskad modell i förfrågan, så står den i bekräftelsen. Behöver du bilbarnstol eller extra benutrymme efter en operation ska det också stå där, inte sägas till chauffören samma morgon."
    ),
    S("Taxi till Rishikesh från Agra, Jaipur eller Amritsar",
      "Alla kommer inte från Delhi. Yogan passar fint som avslutning på en [rundresa i Rajasthan](/sv-se/rundresa-rajasthan-med-chauffor), när huvudet är fullt av fort och marknader.",
      table(
        ["Du är i", "Ungefärlig körtid", "Så delar vi upp den"],
        [
          ["Agra", "8 till 9 timmar", "En dag med tidig start, eller natt i Delhi"],
          ["Jaipur", "9 till 10 timmar", "Helst med övernattning i Delhi"],
          ["Amritsar", "8 till 9 timmar", "En hel dag, med lunch i Ambala"],
          ["Shimla", "7 till 8 timmar", "En dag på bergsvägar, bara i dagsljus"],
        ],
        "Uppskattningar med pauser."
      ),
      "Har du redan bil och chaufför från en rundtur i [gyllene triangeln](/sv-se/gyllene-triangeln-taxi) fortsätter samma bil norrut till samma dagspris. Du behöver alltså inte boka en ny cab eller packa om."
    ),
    S("Hur nära ashramet kommer taxin?",
      "Närmare än du tror, men sällan ända fram. **Rishikesh** ligger på båda sidor om floden, och på östra stranden är gränderna smala.",
      table(
        ["Område", "Stämning", "Så kommer du fram"],
        [
          ["Tapovan", "Yogaskolor, kaféer, yngre publik", "Bil till de flesta gator"],
          ["Lakshman Jhula", "Butiker och utsikt över floden", "Bil till parkeringen, sedan gå"],
          ["Swarg Ashram", "Lugnt, stora ashram, inga bilar i gränderna", "Gå eller ta bärhjälp sista biten"],
          ["Muni Ki Reti", "Ashram nära vägen", "Bil till porten på många ställen"],
          ["Norr om stan, längs floden", "Resorter och tystnad", "Bil hela vägen"],
        ]
      ),
      "**Broarna just nu:** den gamla Lakshman Jhula är stängd för gott. Bredvid finns nya **Bajrang Setu**. **Ram Jhula** har varit avstängd för reparation sedan juli 2026, och inget datum för öppning var klart vid årsskiftet. Använd **Janki Setu** eller Bajrang Setu, och fråga ditt boende från vilken sida det är enklast att komma."
    ),
    {
      ...S("Rishikesh: staden dit yogaresan går",
        "**Rishikesh** ligger i delstaten Uttarakhand, där Ganges lämnar bergen och möter slätten. Staden kallas ofta yogans huvudstad. Vattnet är grönt och kallt, apor sitter på broräckena och tempelklockor hörs före soluppgången.",
        "Beatles kom hit 1968 för att meditera, och sedan dess har staden dragit till sig folk från hela världen. Här bor pilgrimer, yogalärare, forsrännare och helt vanliga familjer på samma kilometer flodstrand.",
        "Kött och alkohol säljs inte i de heliga delarna av staden. Det gör Rishikesh till en av Indiens lugnaste orter på kvällen, och en trygg plats att börja på för den som reser ensam."
      ),
      photo: img("/uae/travellers-we-love-rishikesh-wall.webp", 1040, 694, "Väggmålningen We love Rishikesh", "Två kvinnor i solhattar står på varsin sida om en väggmålning med fjärilsvingar och texten We love Rishikesh"),
    },
    S("Yogaresa till Indien: vilken sorts yoga letar du efter?",
      "En **yogaresa till Indien** kan vara tre timmar eller tre månader. Kurs och boende bokar du direkt hos skolan. Vår del är resan dit, men här är en snabb översikt som gör valet lättare.",
      table(
        ["Form", "Längd", "Passar"],
        [
          ["Öppen klass", "60 till 90 minuter", "Dig som är på rundresa"],
          ["Kort retreat", "3 till 7 dagar", "Vila med fast schema"],
          ["Ashram", "Några dagar till veckor", "Tystnad, enkelhet, meditation"],
          ["Kurs i en stil", "1 till 2 veckor", "Dig som redan övar hemma"],
          ["Lärarutbildning", "3 till 4 veckor", "Van utövare med ork"],
        ]
      ),
      "Lugna **hatha** och stela knän går ihop. **Ashtanga** är hårt och börjar tidigt. **Kundalini** innehåller mycket andning och sång. Skriver skolan bara vackra ord men inget schema, be om ett innan du betalar."
    ),
    S("Yoga retreat i Rishikesh: priser vi har sett",
      "På de stora bokningssajterna kostade en **retreat på 7 till 8 dagar** ungefär 600 till 650 dollar i december 2026, med mat och rum. En kortare vistelse på fyra dagar fanns för runt 250 dollar. Enkla ashram ligger lägre, och resorter med pool betydligt högre.",
      "Fem frågor som skiljer en bra retreat från en dyr:",
      ol(
        "Hur många är vi i gruppen?",
        "Vem undervisar, och är det samma person hela veckan?",
        "Vad händer med pengarna om jag blir sjuk?",
        "Finns värme på rummet i januari och kyla i maj?",
        "Går det att ta en provklass före betalning?"
      ),
      "Betala aldrig hela beloppet till ett privat konto för en plats du inte har sett. En liten deposition är normalt."
    ),
    S("Ashram i Rishikesh: regler, dagsschema och bokning",
      "Ett **ashram** är inget hotell. Du blir gäst i ett andligt hem och följer dess rytm. Så kan en dag se ut:",
      table(
        ["Tid", "Vad som händer"],
        [
          ["5.00", "Väckning, te och meditation"],
          ["6.30", "Yoga och andningsövningar"],
          ["8.30", "Frukost, ofta i tystnad"],
          ["10.00", "Föreläsning eller hjälp i köket"],
          ["16.00", "Andra yogapasset"],
          ["18.00", "Ljusceremoni vid floden"],
          ["21.30", "Porten låses"],
        ],
        "Exempel. Varje ashram har egna tider."
      ),
      "De kända platserna, som Sivananda Ashram, Parmarth Niketan och Yoga Niketan, vill ha förfrågan i god tid. Täck axlar och knän, stäng av mobilen i salen och räkna med hård madrass. Rökning, alkohol, kött och ägg är förbjudet."
    ),
    S("Yogalärarutbildning på 200 timmar: cab, visum och vardag",
      "En **yogalärarutbildning i Indien** tar oftast 24 till 28 dagar. På bokningssajterna såg vi priser runt 1 100 dollar med delat rum. Dagarna går från gryning till kväll, sex dagar i veckan.",
      ul(
        "Kontrollera att skolan verkligen är registrerad hos Yoga Alliance om du vill undervisa i Sverige med det intyget. Sök själv i registret.",
        "Fråga skolan skriftligt vilket visum som gäller för kursens längd, och be om ett brev till ansökan.",
        "Kom två dagar före start. Kroppen behöver vänja sig vid tid, mat och värme.",
        "Boka hemresan med marginal. Provet ligger ofta sista dagen."
      ),
      "Korta yogaprogram räknas till turistvisumet, men långa utbildningar kan kräva något annat. Börja i vår guide till [visum till Indien](/sv-se/visum-till-indien) och få sedan svaret bekräftat av ambassaden."
    ),
    {
      ...S("Med cab till Haridwar på vägen",
        "**Haridwar** ligger 25 km före Rishikesh och är den naturliga pausen. Här kliver pilgrimer ner i Ganges för att skölja bort det gamla, och på kvällen fylls trapporna vid **Har Ki Pauri** av tusentals människor.",
        "Vill du se ljusceremonin där bör ni lämna Delhi senast vid tio. Då hinner ni parkera, äta och hitta en plats en timme före solnedgången. Chauffören stannar vid bilen med väskorna, och ni kommer fram till Rishikesh vid niotiden på kvällen.",
        "Se upp med män som vill hålla en kort välsignelse och sedan begär en stor summa. Säg nej i förväg eller bestäm beloppet först. Den som vill ge något lägger det i templets bössa."
      ),
      photo: img("/tour-photos/har-ki-pauri-haridwar-clock-tower-by-day.jpg", 1400, 1000, "Har Ki Pauri i Haridwar en stor baddag", "Stora folkmassor på trapporna längs Ganges i Haridwar med klocktornet och en bro under blå himmel"),
    },
    S("Ardh Kumbh 2027: så påverkas taxiresan",
      "Från den **14 januari till den 20 april 2027** hålls den stora badfesten **Ardh Kumbh Mela** i Haridwar. Miljontals besökare väntas, och på de största dagarna leds trafiken om eller stoppas.",
      ul(
        "**Undvik att resa runt:** 14 januari, 6 och 8 mars samt 14 april. Fler stora dagar kan tillkomma.",
        "**Vanliga dagar:** räkna med en till två extra timmar.",
        "**Vill du uppleva festen:** boka rum långt före och räkna med att gå flera kilometer.",
        "**Vill du slippa den:** kom i november, eller efter den 20 april."
      ),
      "Även på sommaren finns en trång period. Under **Kanwar Yatra**, omkring två veckor i juli, går hundratusentals pilgrimer längs vägen. Då kör vi andra vägar eller råder dig att byta datum. Fråga oss om läget veckan innan du ska resa."
    ),
    {
      ...S("Kvällen vid floden: aarti med lampor och sång",
        "När solen går ner hålls **Ganga aarti**. Präster svänger tunga lampor med eld, folk sjunger och små bladskålar med ljus får flyta iväg på vattnet. Det kostar ingenting att vara med.",
        "Parmarth Niketan på östra stranden är vackrast och mest välordnat. **Triveni Ghat** inne i staden är större och mer folkligt. Kom fyrtio minuter innan, ta av skorna och sitt ner. Fotografera gärna, men inte med blixt mot prästerna.",
        "Bor du på andra sidan floden: ta med ficklampa för promenaden hem, eller be chauffören möta dig vid parkeringen."
      ),
      photo: img("/tour-photos/evening-aarti-fire-lamps-at-the-river-rishikesh.jpg", 719, 479, "Aarti vid Ganges i skymningen", "Män i ljusa kläder svänger eldlampor vid flodstranden i skymningen medan lågorna speglas i vattnet"),
    },
    S("Beatles ashram: biljett och öppettider",
      "**Beatles ashram** heter egentligen Chaurasi Kutia och ligger i utkanten av djungeln, söder om Swarg Ashram. Här skrev gruppen en stor del av The White Album. Husen stod länge tomma, och i dag är väggarna fulla av målningar.",
      table(
        ["Fråga", "Svar"],
        [
          ["Entré för utländska besökare", "₹1 200 (135 kr)"],
          ["Öppet", "Oftast 10 till 16, något längre på sommaren"],
          ["Tid på plats", "1,5 till 2 timmar"],
          ["Taxi", "Till parkeringen, sedan 15 till 20 minuters promenad"],
        ],
        "Uppgifter från reseguider 2026. Skogsmyndigheten kan ändra dem."
      ),
      "Området hör till ett tigerreservat. Du lär inte möta någon tiger, men aporna är snabba. Ha inget ätbart i handen."
    ),
    {
      ...S("Rafting i Rishikesh: pris, säsong och åldersgräns",
        "Forsränning är stadens andra stora nöje. Säsongen går från slutet av september till juni. Under [regnperioden](/sv-se/indien-vader-basta-tid) är den stängd, eftersom floden blir för stark.",
        ul(
          "**Pris:** omkring ₹1 000 (113 kr) per person för 16 km från Shivpuri.",
          "**Nybörjare:** välj den kortare turen från Brahmpuri.",
          "**Ålder:** gränsen är oftast 14 år, men 18 på vissa sträckor.",
          "**Säkerhet:** hjälm, väst och utbildad guide ska ingå. Prova västen själv."
        ),
        "Chauffören kör dig till starten och väntar med torra kläder där turen slutar. Rafta aldrig direkt efter en lång natt på flyget, och hoppa över det om du har hjärtproblem eller är gravid."
      ),
      photo: img("/tour-photos/white-water-rafting-guests-on-the-ganga-rishikesh.jpg", 960, 640, "Forsränning på Ganges", "Fyra leende personer med röda flytvästar i en gummibåt på den gröna floden, med hjälmarna bredvid sig"),
    },
    S("Halvdagsturer med taxi från Rishikesh",
      "En ledig dag mitt i kursen gör gott. De här turerna passar mellan två yogapass:",
      table(
        ["Mål", "Från Rishikesh", "Därför"],
        [
          ["Kunjapuri", "25 km, 1 timme", "Soluppgång över snötopparna"],
          ["Vashishta Gufa", "25 km, 45 minuter", "Grotta för tyst meditation vid floden"],
          ["Neer Garh", "Några kilometer, kort vandring", "Vattenfall med bassänger"],
          ["Devprayag", "70 km, 2 till 2,5 timmar", "Två floder i olika färg blir Ganges"],
          ["Mussoorie och Landour", "75 km, 2,5 till 3 timmar", "Bergsluft, granskog och kaffe"],
        ]
      ),
      "Till Kunjapuri startar bilen klockan 4.30. Ta med en jacka även i april. Kommer molnen är det inget att göra åt, så lägg turen tidigt i veckan och ha en morgon i reserv."
    ),
    {
      ...S("Upp i Himalaya med chaufför: tre rutter från Rishikesh",
        "För många är **Himalaya** själva skälet till resan. Från Rishikesh går vägen rakt in i bergen.",
        h3("Chopta och Tungnath, 3 till 4 dagar"),
        "Grässlätter, rhododendron i april och en vandring på 3,5 km till ett av världens högst belägna Shivatempel. Vägen tar sex till sju timmar.",
        h3("Badrinath eller Kedarnath, 5 till 7 dagar"),
        "Stora pilgrimsmål som är öppna från omkring maj till början av november. Registrering krävs. Läs om [cab till Badrinath](/delhi-to-badrinath-taxi) och [cab till Kedarnath](/delhi-to-kedarnath-taxi).",
        h3("Auli, 4 till 5 dagar"),
        "Snö i januari och februari och utsikt mot Nanda Devi, Indiens näst högsta berg. Vägen tar nio till tio timmar, så sov en natt på halva vägen.",
        "I bergen kör vi bara i dagsljus. En Innova Crysta är bekvämast, och tio dagar kostar ₹45 000 (5 079 kr)."
      ),
      photo: img("/guest-photos/friends-with-snack-basket-innova-crysta-hill-trip.jpg", 1400, 1050, "Resa i bergen med Innova Crysta", "Vänner i vinterkläder runt en vit Toyota Innova Crysta framför ett hus med träd bakom"),
    },
    S("Vandra i Himalaya: vi kör till startpunkten",
      "Ska du **vandra i Himalaya** med guide behöver du någon som lämnar vid stigen och hämtar på andra sidan. Det gör vi. Själva vandringen bokar du hos en registrerad arrangör.",
      ul(
        "**Lätt:** Tungnath från Chopta, en dag, bäst i april, maj och oktober.",
        "**Medel:** Valley of Flowers, blommor i juli och augusti men också regn.",
        "**Snö:** Kedarkantha, december till mars, fyra till fem dagar."
      ),
      "Tre saker som svenskar ofta missar. Din reseförsäkring täcker kanske inte höga höjder eller räddning med helikopter, så ring bolaget. Gå upp långsamt, eftersom huvudvärk och illamående över 2 500 meter är en varning. Och lämna **satellittelefonen** hemma, även små nödsändare. De är förbjudna i Indien utan tillstånd, och turister har gripits på flygplatser."
    ),
    S("Ayurveda i Rishikesh eller ayurvedakur i Kerala?",
      "I Rishikesh går det fint att lägga till **ayurveda**: oljemassage, matråd och samtal med läkare mellan yogapassen. En riktig **ayurvedakur** på två till tre veckor hör däremot mest hemma i **Kerala**, där klinikerna är fler och traditionen starkare.",
      "Vill du göra båda? Börja med en vecka yoga i norr. Taxin tar dig tillbaka till Delhi, och därifrån flyger du drygt tre timmar till Kochi.",
      "Välj en klinik med utbildad läkare, inte bara ett spa. Ta inte hem pulver och tabletter utan innehållsförteckning. Prover i flera länder har visat bly och andra tungmetaller i sådana preparat. Tar du medicin hemifrån, fråga din egen läkare innan du börjar en kur."
    ),
    S("När på året ska cabben gå till Rishikesh?",
      table(
        ["Månad", "Dagstemperatur", "Yoga och väg"],
        [
          ["Januari", "19°", "Kalla morgnar, dimma på slätten"],
          ["Februari", "22°", "Klart och skönt, Kumbh i Haridwar 2027"],
          ["Mars", "27°", "Högsäsong och yogafestival"],
          ["April", "35°", "Varmt, bra för bergen"],
          ["Maj och juni", "35 till 36°", "Hett mitt på dagen, många indiska familjer"],
          ["Juli och augusti", "31 till 33°", "Kraftigt regn, risk för jordskred högre upp"],
          ["September", "31°", "Regnet avtar"],
          ["Oktober", "28°", "Bästa månaden för yoga och utsikt"],
          ["November", "25°", "Nästan inget regn, lugnt"],
          ["December", "21°", "Sol på dagen, element på natten"],
        ],
        "Genomsnittlig högsta temperatur, avrundad."
      ),
      "Den internationella **yogafestivalen** på Parmarth Niketan anges till 9 till 15 mars 2027. Kontrollera datumen hos arrangören innan du köper flyg, eftersom de infaller mitt under Kumbh. Månaderna i resten av landet finns på sidan om [taxi efter väder i Indien](/sv-se/indien-vader-basta-tid)."
    ),
    {
      ...S("Färdig plan: 8 dagar yoga, Haridwar och berg med cab",
        table(
          ["Dag", "Bilen", "Du"],
          [
            ["1", "Delhi till Rishikesh", "Inkvartering, aarti vid floden"],
            ["2", "Vilar", "Provklass, promenad i Tapovan"],
            ["3", "Kort tur", "Yoga och Beatles ashram"],
            ["4", "Kunjapuri före gryningen", "Soluppgång, massage"],
            ["5", "Till Chopta", "Skog och stjärnhimmel"],
            ["6", "Vid Chopta", "Vandring till Tungnath"],
            ["7", "Till Haridwar", "Kvällsceremoni vid Har Ki Pauri"],
            ["8", "Till Delhi", "Flyg hem på natten"],
          ]
        ),
        "Åtta dagar kostar ₹26 000 (2 935 kr) med sedan, ₹32 000 (3 612 kr) med Ertiga och ₹36 000 (4 063 kr) med Innova Crysta. Från december till mars kan det ligga snö i Chopta, och då byter vi bergen mot Mussoorie.",
        "Vill du hellre se Taj Mahal på slutet? Byt ut dag 5 till 7 mot Agra. Priser och tider finns i [taxi från Delhi till Taj Mahal](/sv-se/taxi-delhi-till-taj-mahal)."
      ),
      photo: img("/guest-photos/haridwar-ghantaghar-clock-tower-evening-visitors.jpg", 899, 599, "Kväll vid klocktornet i Haridwar", "Två unga kvinnor framför det gyllene klocktornet i Haridwar i skymningen med folk och tempel bakom"),
    },
    S("Yogalärare med egen grupp: minibuss i stället för taxi",
      "Tar du med elever från studion hemma åker ni bäst tillsammans. En minibuss med 12 platser rymmer åtta till tio personer med väskor och kostar ₹6 000 (677 kr) per dag. På åtta dagar blir det ₹48 000 (5 418 kr), alltså 542 till 677 kronor per person.",
      "Skicka gruppens storlek, skolans adress och hur många mattor ni har. Mattor tar mer plats än man tror. Fler storlekar, sittplatser och frågor om resegaranti står i [gruppresa med minibuss](/sv-se/gruppresa-indien-minibuss)."
    ),
    S("Ensam kvinna på yogaresa: så gör vi hämtningen trygg",
      "Många av dem vi kör till Rishikesh reser ensamma. Det här får du innan bilen kommer:",
      ul(
        "Chaufförens namn, telefonnummer och bilens registreringsnummer.",
        "Vårt nummer på WhatsApp, så att du kan nå någon annan än chauffören.",
        "Möjlighet att dela din position med någon hemma. Vi har inget emot det.",
        "Dagskörning om du vill, så att du är framme före mörkret."
      ),
      "På plats gäller vanligt förnuft. Välj boende med bra omdömen från andra kvinnor, gå inte till floden ensam på natten och bada bara vid trapporna, för strömmen är stark. Känns en lärare närgången, lämna salen. Du behöver inte förklara varför."
    ),
    S("Packa för bil, ashram och berg",
      ul(
        "Lång, löst sittande bomull till yogan. Tajta byxor går bra i Tapovan men inte i alla ashram.",
        "En stor sjal. Den blir filt i bilen, huvudduk i templet och kudde i salen.",
        "Sandaler som är lätta att ta av tjugo gånger om dagen.",
        "Flaska med filter, så slipper du köpa plast.",
        "Ficklampa och öronproppar. Templen vaknar före dig.",
        "Fleece från november till mars, och alltid till bergen."
      ),
      "Egen matta? Ta en tunn resematta om du är van vid den. Annars lånar du på skolan eller köper en för några hundra rupier. Åksjuk i kurvor? Säg till, så får du sitta fram, och ät lätt innan bergen börjar."
    ),
    S("Reservera cab till Rishikesh: det här behöver vi veta",
      "Skriv på svenska eller engelska på [WhatsApp](" + WA + ") och ta med:",
      ol(
        "Datum och ungefärlig tid.",
        "Hämtning: flightnummer, hotell eller station.",
        "Namn och telefon till ashramet, skolan eller hotellet.",
        "Antal personer, väskor och mattor.",
        "Enkel resa, tur och retur eller bil under hela vistelsen."
      ),
      "Du får ett skriftligt pris och bokar med 15 % i förskott. I mars, oktober och runt de stora baddagarna är det klokt att vara ute en månad före. Andra tider räcker oftast en vecka. Så här arbetar vi i övrigt: [privat bil med chaufför i Indien](" + HUB + "). Vill du läsa om sträckan på engelska finns [Delhi till Rishikesh](/delhi-to-rishikesh-cab)."
    ),
  ],
  faqs: [
    Q("Hur långt är det mellan Delhi och Rishikesh?", "Omkring 240 km från centrala Delhi. Med cab tar det 4 till 6 timmar beroende på trafik och vilken väg som är öppen."),
    Q("Vad kostar taxi från Delhi flygplats till Rishikesh?", "Med sedan ₹5 000 till ₹6 500 (564 till 734 kr) för hela bilen. Tullar, parkering, skatt och eventuellt nattillägg kan tillkomma."),
    Q("Kan man åka till Rishikesh över dagen?", "Det går, men blir nästan 500 km i bil. Stanna minst två nätter så hinner du med yoga, floden och Beatles ashram."),
    Q("Var ligger Rishikesh?", "I delstaten Uttarakhand i norra Indien, vid foten av Himalaya, 25 km från Haridwar."),
    Q("Vad är Rishikesh känt för?", "Yoga, ashram, kvällsceremonin vid Ganges, forsränning och Beatles besök 1968."),
    Q("Passar en yogaresa till Indien för nybörjare?", "Ja. Välj hatha eller en öppen klass och börja med ett pass om dagen."),
    Q("Ordnar ni yogakursen också?", "Nej, vi kör bilen. Kurs och boende bokar du direkt hos skolan eller ashramet."),
    Q("Vilken månad är bäst för yoga i Rishikesh?", "Oktober och november. Februari och mars är också fina, men 2027 är det trångt på grund av Kumbh i Haridwar."),
    Q("Behöver jag visum för en yogakurs i Indien?", "Ja. En kort kurs går normalt på turistvisum med brev från skolan. Fråga ambassaden om kursen är lång."),
    Q("Är Lakshman Jhula öppen?", "Nej, den gamla bron är stängd. Bajrang Setu bredvid används i stället. Ram Jhula var avstängd för reparation vid årsskiftet."),
    Q("Får man dricka alkohol i Rishikesh?", "Inte i de heliga delarna av staden, där varken alkohol eller kött säljs."),
    Q("Kan chauffören vänta medan jag går kurs?", "Ja, till vanligt dagspris från ₹3 250 (367 kr). Är du borta mer än två dagar är två enkla resor billigare."),
    Q("När är det rafting i Rishikesh?", "Från slutet av september till juni. Under regnperioden är floden stängd för forsränning."),
    Q("Ser man Himalaya från Rishikesh?", "Du ser gröna förberg. Snötopparna syns från Kunjapuri en klar morgon, en timme bort med taxi."),
    Q("Går det att kombinera Rishikesh och Taj Mahal?", "Ja. Lägg två dagar på Agra efter yogan. Bilresan från Rishikesh tar 8 till 9 timmar."),
    Q("Är det säkert att resa ensam till Rishikesh?", "Staden är lugn och van vid ensamresenärer. Kom fram i dagsljus, bo centralt och följ UD:s råd."),
    Q("Finns det bankomater i Rishikesh?", "Ja, i Tapovan och centrum. Ta ut kontanter före bergen, där automater ofta är tomma."),
    Q("Hur bokar jag cab till Rishikesh?", "Skicka datum, flightnummer och boendets adress på WhatsApp. Du får skriftligt pris och betalar 15 % för att boka."),
  ],
}
