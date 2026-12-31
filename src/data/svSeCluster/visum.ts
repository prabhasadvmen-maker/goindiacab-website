import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, ul, HUB, WA, img, type SePage } from "./shared"

// Read 31 December 2026: indianvisaonline.gov.in/evisa/tvoa.html and its e-Tourist fee list (Sweden: US$10/25/40/200, 3% card charge, 4% PayPal).
// Embassy of India, Stockholm (indembassysweden.gov.in): working hours, regular visa, visa FAQ, OCI fees. Its older e-visa page still says US$48; the fee list above is newer.
// swedenabroad.se entry rules (updated 28 December 2026): e-Arrival Card, health declaration, UD advice on Jammu & Kashmir and the Pakistan border.
// Kronor: US$1 = ₹92.9, 1 SEK = ₹8.86, so US$1 = about 10.49 kr. Keywords: Keyword Planner, location Sweden.
export const visum: SePage = {
  slug: "visum-till-indien",
  navTitle: "Visum till Indien",
  navNote: "Pris i kronor, e-visum steg för steg, fotokrav, indiska ambassaden i Stockholm och taxi i Delhi",
  metaTitle: "Visum till Indien 2027: e-visum, pris och taxi i Delhi",
  metaDescription: "Visum till Indien för svenskar 2027: vad e-visum kostar i kronor, ansökan online, foto, handläggningstid, indiska ambassaden i Stockholm och taxi i Delhi.",
  h1: "Visum till Indien 2027",
  h1Tagline: "e-visum, pris och taxi i Delhi",
  h1Stacked: true,
  h1Plain: true,
  guide: true,
  primaryKeyword: "visum till indien",
  ctaHeading: "Visumet klart? Boka taxi i Delhi",
  intro: "Behöver du **visum till Indien**? Ja, det gör alla med svenskt pass. De flesta söker e-visum online och slipper besöka ambassaden. Här går vi igenom pris i kronor, ansökan, foto, handläggningstid och vad som händer när du landar och möter din taxi i Delhi.",
  quick: {
    q: "Vad kostar visum till Indien för svenskar?",
    a: "Ett **e-visum för turister kostar 25 USD, cirka 262 kronor, för 30 dagar**. Kommer du i april, maj eller juni är priset 10 USD. Ett år kostar 40 USD och fem år 200 USD. Kortavgiften är 3 %. Ansök på **indianvisaonline.gov.in** senast **fyra dagar före ankomsten**.",
  },
  heroPoints: [
    "**Pris:** 25 USD för 30 dagar (cirka 262 kr), 40 USD för ett år",
    "**Ansökan:** online på indianvisaonline.gov.in, senast fyra dagar före ankomst",
    "**Pass:** giltigt i minst sex månader och med två tomma sidor",
    "**Foto:** kvadratiskt, ljus bakgrund och utan glasögon",
    "**Efter landning:** förbokad taxi från Delhi flygplats, dygnet runt",
  ],
  heroPos: "50% 58%",
  hero: img("/jp/delhi-airport-innova-luggage.webp", 960, 1200, "Resenärer med väskor vid sin taxi", "Fyra resenärer med resväskor gör tummen upp bredvid en vit Toyota Innova med texten Go India Cab under blå himmel"),
  sections: [
    S("Visum Indien pris 2027 i kronor",
      "Avgiften beror på vilket pass du har, inte på var du bor. Så här ser raden för Sverige ut i den indiska statens prislista:",
      table(
        ["Turistvisum", "Avgift", "Med kortavgift 3 %", "Ungefär i kronor"],
        [
          ["30 dagar, ankomst april till juni", "10 USD", "10,30 USD", "108 kr"],
          ["30 dagar, ankomst juli till mars", "25 USD", "25,75 USD", "270 kr"],
          ["1 år", "40 USD", "41,20 USD", "432 kr"],
          ["5 år", "200 USD", "206 USD", "2 160 kr"],
        ],
        "Källa: avgiftslistan på indianvisaonline.gov.in, läst den 31 december 2026. Kronorna är vår uträkning; din bank bestämmer den slutliga kursen."
      ),
      "Betalar du med PayPal är påslaget 4 % i stället för 3 %. Avgiften gäller själva prövningen. Du får därför inte tillbaka pengarna vid avslag eller om resan ställs in.",
      "På ambassadens webbplats finns fortfarande en äldre sida som nämner 48 USD. Vi har använt den centrala prislistan, där 25 USD anges. Beloppet som visas i ansökan när du ska betala är alltid det som gäller."
    ),
    S("Behöver man visum till Indien med svenskt pass?",
      "**Ja.** Det finns ingen visumfri period för svenska medborgare, inte ens för ett par dagar. Den som reser in utan giltigt visum riskerar böter eller fängelse enligt svenska ambassaden i New Delhi. Flygbolaget kontrollerar normalt visumet redan vid incheckningen.",
      h3("Undantag och specialfall"),
      ul(
        "**Transit:** stannar du i den internationella transithallen, till exempel på väg till Nepal, behövs inget visum enligt Indiens ambassad. Ska du [byta till inrikesterminalen](/sv-se/taxi-delhi-flygplats) eller sova på hotell krävs visum.",
        "**OCI-kort:** personer med indiskt ursprung och giltigt OCI-kort reser in utan visum.",
        "**Dubbelt medborgarskap:** sök med det pass du reser på och visa samma pass hela vägen.",
        "**Bor i Sverige med annat pass:** medborgarskapet avgör både avgift och regler, inte uppehållstillståndet."
      ),
      "Provisoriskt pass är ett osäkert kort. Fråga Indiens ambassad innan du söker, så att du inte betalar för en ansökan som inte kan användas."
    ),
    S("Taxi i Delhi 2027: priser när visumet är klart",
      "**Vi är ett taxibolag, inte en visumbyrå.** Go India Cab kör resenärer från Delhi i norra Indien. Vi fyller inte i ansökningar, men får frågor om visum varje vecka. Därför finns den här sidan. Det vi kan hjälpa dig med är resan efter passkontrollen:",
      fleetTable("sv", [3, 7], "Priser 2027 per bil för resor utanför Delhi, med 250 km per dag och chaufförens dagpenning på ₹500. 1 krona är cirka ₹8,86. Vägtullar, parkering, delstatsskatt och GST tillkommer."),
      "Du kan be om pris på en cab redan innan visumet är beviljat. Berätta att du väntar på besked och skicka ankomsttiden när den är säker. Alla rutter och bilar finns på sidan om [taxi i Indien med privat chaufför](" + HUB + ")."
    ),
    S("Turistvisum Indien: 30 dagar, 1 år eller 5 år?",
      table(
        ["Typ", "Börjar gälla", "Inresor", "Passar"],
        [
          ["30 dagar", "Första dagen du reser in", "Flera", "En semester på två till fyra veckor"],
          ["1 år", "Dagen visumet beviljas", "Flera", "Två resor samma år"],
          ["5 år", "Dagen visumet beviljas", "Flera", "Den som åker ofta"],
        ]
      ),
      "För en vanlig rundresa räcker 30 dagar gott. Skillnaden upp till ett helt år är bara 15 USD större delen av året, så ettårsvisumet är prisvärt om du är osäker på datumen. Med ett- och femårsvisum får du vara i Indien högst **180 dagar per kalenderår**.",
      "Tänk efter innan du betalar för fem år. Ett svenskt pass för vuxna gäller också i högst fem år, så passet går nästan alltid ut före visumet. Då måste du ha med både det gamla och det nya passet, eller använda webbplatsens tjänst för att flytta godkännandet till det nya. Dessutom kostar fem ettårsvisum lika mycket som ett femårsvisum.",
      "Inget av de tre går att förlänga eller göra om till en annan sorts visum på plats."
    ),
    S("Ansöka om visum till Indien online: steg för steg",
      "Räkna med en kvart om allt ligger framme, och en timme om bilden först ska beskäras.",
      ol(
        "Gå till **indianvisaonline.gov.in/evisa** och välj ny ansökan om e-visum.",
        "Ange svenskt medborgarskap, flygplatsen där du landar och beräknad ankomstdag.",
        "Anteckna det tillfälliga ansökningsnumret. Med det kan du spara och fortsätta senare.",
        "Fyll i namn, födelsedatum och passnummer exakt som i passet.",
        "Svara på frågorna om föräldrar, yrke, tidigare resor och kontaktpersoner.",
        "Ladda upp foto och passidan.",
        "Läs igenom allt en gång till. Efter betalning går uppgifterna inte att rätta i formuläret.",
        "Betala med kort eller PayPal.",
        "Vänta på mejlet och kontrollera statusen på samma webbplats. Res först när det står **GRANTED**.",
        "Skriv ut godkännandet, som kallas ETA, och lägg det i passet."
      ),
      "Har pengarna dragits utan att sidan visar betalningen? Vänta två timmar och använd knappen Verify Payment. Betala inte en gång till direkt."
    ),
    S("Frågor i visumansökan som svenskar fastnar på",
      "Formuläret är på engelska och frågar om sådant som sällan efterfrågas i Sverige. Här är raderna som brukar ta tid:",
      table(
        ["Fråga i formuläret", "Så kan du svara"],
        [
          ["Surname / Given name", "Efternamn och alla förnamn som i passet, även mellannamn"],
          ["Citizenship / National ID No.", "Ditt personnummer"],
          ["Place of issue", "Den myndighet eller ort som står i passet"],
          ["Visible identification marks", "Ett ärr eller födelsemärke, annars \"none\""],
          ["Religion", "Välj i listan; det finns ett alternativ för övriga"],
          ["Places to be visited", "De viktigaste orterna, till exempel Delhi, Agra och Jaipur"],
          ["Reference in India", "Hotellet där du sover första natten"],
          ["Reference in Sweden", "En släkting eller vän som stannar hemma"],
        ]
      ),
      "**Å, ä och ö** kan ställa till det. Tar formuläret inte emot bokstaven skriver du som i de två maskinläsbara raderna längst ner på passidan. Där blir å till AA, ä till AE och ö till OE. Åsa Björk blir alltså AASA BJOERK.",
      "Städerna du skriver är en plan och inget löfte. Du får ändra rutten med chauffören senare, så länge du inte åker in i områden som kräver särskilt tillstånd."
    ),
    S("Visum Indien foto: storlek och krav på bilden",
      "En suddig bild är en vanlig orsak till att ansökan drar ut på tiden. Gör filerna klara innan du börjar.",
      table(
        ["Fil", "Format", "Storlek", "Krav"],
        [
          ["Foto på dig", "JPEG", "10 KB till 1 MB", "Kvadratiskt, vit eller ljus bakgrund, ingen ram"],
          ["Passidan med bild", "PDF", "10 KB till 300 KB", "Hela sidan synlig och all text läsbar"],
          ["Extra intyg", "PDF", "10 KB till 300 KB", "På engelska, bara om det efterfrågas"],
        ],
        "Kraven kommer från instruktionerna på den officiella webbplatsen."
      ),
      "Titta rakt in i kameran med öppna ögon. **Ta av glasögonen.** Hela huvudet ska synas, från håret till hakan, utan skuggor i ansiktet eller på väggen.",
      "Svenska passbilder tas ofta direkt hos polisen, så många har ingen egen fil. Låt någon fotografera dig mot en vit vägg i dagsljus och beskär bilden till lika höjd och bredd. Mobilen sparar ibland i HEIC. Då behöver du göra om filen till JPEG först."
    ),
    S("Krav för visum till Indien: checklista",
      ol(
        "Pass som är giltigt i minst sex månader när du ansöker.",
        "Minst två tomma sidor i passet för stämplarna.",
        "Biljett hem eller vidare till ett annat land.",
        "Tillräckligt med pengar för vistelsen. Ett kontoutdrag kan vara bra att ha.",
        "Digitalt foto och inskannad passida.",
        "Adress och telefonnummer till första hotellet.",
        "Ett kort som fungerar för köp utomlands och på nätet."
      ),
      "Att hälsa på vänner och släkt räknas som turism. Det gör också en [kort yogakurs](/sv-se/yogaresa-rishikesh-himalaya) eller matlagningskurs, men då ska du ladda upp ett brev från skolan. Obetalt volontärarbete får vara i högst en månad och kräver brev från organisationen.",
      "Nationellt id-kort räcker inte, trots att det fungerar i stora delar av Europa."
    ),
    S("Visum Indien handläggningstid: hur lång tid tar det?",
      "För **e-visum** lovar den indiska sidan inget exakt antal dagar. Många får besked inom några dygn. Gränsen är att ansökan och betalning ska vara klara **minst fyra dagar före ankomst**. För **vanligt visum** uppger ambassaden i Stockholm fem till sex arbetsdagar för svenskt pass, men 30 till 45 dagar om ärendet måste skickas vidare.",
      table(
        ["Tid före resan", "Gör det här"],
        [
          ["3 månader", "Kontrollera passet. Boka tid hos polisen om det behöver förnyas"],
          ["6 till 8 veckor", "Kontakta en vaccinationsmottagning"],
          ["2 till 3 veckor", "Skicka in ansökan om e-visum"],
          ["1 vecka", "Kontrollera att visumet är beviljat och boka taxi"],
          ["3 dygn", "Fyll i e-Arrival Card"],
          ["Dagen före", "Skicka flightnummer och hotelladress till oss"],
        ]
      ),
      "Hur tidigt kan man söka? Ambassadens sida om e-visum anger ett fönster på 30 dagar för turister. Formuläret visar vilka ankomstdagar som går att välja. Går det inte att välja ditt datum är det för tidigt; prova igen några dagar senare."
    ),
    S("Visum Indien status: så följer du ansökan",
      "På startsidan för e-visum finns länken **Check your Visa Status**. Skriv in ansökningsnumret och passnumret, så ser du var ärendet befinner sig. Titta där även om du inte har fått något mejl, eftersom beskedet kan fastna i skräpposten.",
      "Står det GRANTED laddar du ner godkännandet och jämför namn, passnummer och födelsedatum med passet. Visas i stället att betalningen saknas går du till Verify Payment. Spara en skärmbild och en utskrift. Mobilens batteri tar gärna slut just när du står i kön till passkontrollen."
    ),
    S("Snabbt visum till Indien: finns expressvisum?",
      "**Nej, indiska staten säljer inget expressvisum.** Det står uttryckligen på den officiella sidan. Företag som tar extra betalt för \"express\" eller \"akut\" kan hjälpa till med formuläret, men de har ingen egen kö.",
      "Har du minst fyra dagar på dig ansöker du direkt och dubbelkollar fotot, eftersom en ny uppladdning kostar tid. Är det kortare än så får du ringa ambassaden och förklara läget. Vid dödsfall i familjen kan de berätta vad som är möjligt.",
      "Åk inte till Arlanda utan beviljat visum i hopp om att det löser sig. Behöver du flytta resan säger du till oss, så ändrar vi dagen för taxin."
    ),
    S("Indiska ambassaden i Stockholm: när behövs den?",
      "De flesta turister behöver aldrig kontakta **Indiens ambassad**. Den blir viktig om e-visum inte passar din resa eller om du behöver hjälp med OCI-kort och indiskt pass.",
      table(
        ["Indiens ambassad", "Uppgifter"],
        [
          ["Adress", "Kornhamnstorg 4, 111 27 Stockholm"],
          ["Öppet", "Måndag till fredag 09.00 till 17.30"],
          ["Inlämning", "10.00 till 11.00, bara med bokad tid"],
          ["Hämtning", "15.00 till 16.00, bara med bokad tid"],
          ["Telefon om visum", "08-684 321 00, vardagar 12.00 till 13.00"],
          ["Webbplats", "indembassysweden.gov.in"],
        ],
        "Från ambassadens sida om öppettider, läst den 31 december 2026. Kontrollera helgdagar och tider innan du åker dit."
      ),
      h3("Så söker du vanligt visum"),
      "Fyll i ansökan på indianvisaonline.gov.in, skriv ut den och skriv under på båda sidorna. Lägg till pass, två foton på 50 x 50 mm och kvitto på avgiften. Ambassaden tar betalt via bankgiro, inte kontanter. Enligt deras frågesida kan handlingarna skickas med post, och tidsbokning för visum är i första hand till för diplomat- och tjänstepass. Fråga därför vad som gäller innan du reser till Stockholm.",
      h3("Indiska konsulatet i Göteborg"),
      "Många söker efter ett indiskt konsulat i Göteborg eller Malmö. Utgå från att visumfrågor sköts av ambassaden i Stockholm. För dig som bor långt därifrån är e-visum därför det enklaste valet."
    ),
    S("Vem kan inte använda e-visum till Indien?",
      "Då är det vanligt visum via ambassaden som gäller:",
      ul(
        "Du har pakistanskt pass eller pakistanskt ursprung.",
        "Du reser med diplomatpass, tjänstepass, främlingspass eller resedokument.",
        "Du ska arbeta mot betalning i Indien, rapportera som journalist eller stanna längre än e-visumet tillåter.",
        "Du är inskriven i en förälders pass och saknar eget."
      ),
      "Svara ärligt på frågan om ursprung. En utelämnad uppgift som upptäcks vid passkontrollen är mycket värre än några veckors extra väntan."
    ),
    S("Affärsvisum, studentvisum och arbetsvisum till Indien",
      "Välj visum efter resans huvudsyfte. Ett turistvisum duger inte för möten med kunder.",
      table(
        ["Visum", "Används för", "Extra papper"],
        [
          ["e-Business", "Möten, mässor, inköp", "Visitkort, gärna även en inbjudan"],
          ["e-Student", "Studier vid ett erkänt lärosäte", "Antagningsbesked och bevis på försörjning"],
          ["e-Medical", "Planerad vård", "Brev från sjukhuset med datum"],
          ["e-Medical Attendant", "Högst två personer som följer med patienten", "Egen passida"],
          ["Arbetsvisum", "Anställning i Indien", "Söks som vanligt visum, inte som e-visum"],
        ],
        "Avgifterna för andra typer än turistvisum finns i en separat lista på den officiella webbplatsen."
      ),
      "e-Business gäller i ett år, och ett enskilt besök får vara högst 180 dagar. Vi kör affärsresenärer till kontor i Gurugram och Noida. Bilen väntar under mötet, och du slipper leta efter en ny cab efteråt."
    ),
    {
      ...S("Visum till Indien för barn och familjer",
        "Varje barn behöver eget pass och eget visum, även den som är nyfödd. Avgiften är densamma som för vuxna. Svenska barnpass gäller i högst tre år för de yngsta, så kontrollera sista dagen redan när ni letar flyg.",
        "Fotoreglerna gäller även bebisar. Lägg barnet på ett vitt lakan, fotografera uppifrån och se till att ingen hand, napp eller leksak syns. En förälder kan skriva under pappersansökan för ett barn som inte kan göra det själv.",
        "Reser barnet med bara en vuxen, eller har ni olika efternamn? Ta med ett personbevis på engelska och ett undertecknat medgivande från den andra vårdnadshavaren. Det är sällan Indien som frågar, men flygbolag eller gränspoliser på vägen kan göra det.",
        "För taxin räknar ni både personer och väskor. Två vuxna, två barn och fyra väskor får plats i en Ertiga eller Innova Crysta. Ta med bilbarnstol, för den ingår inte."
      ),
      photo: img("/fr/voyageurs-guirlandes-valises-inde.webp", 1400, 1000, "Familj med blomsterkransar efter landning", "Man och tre kvinnor med orange blomsterkransar och röda resväskor utanför en flygplats i Indien"),
    },
    {
      ...S("Gruppresa till Indien: visum för hela gruppen",
        "Det finns inget gemensamt e-visum för en förening, yogagrupp eller skolklass. Var och en söker själv. Utse därför en person som håller en lista med passets sista dag, ansökningsnummer och status.",
        "Sätt gärna en egen gräns på tre veckor före avresan. I en [grupp på femton personer](/sv-se/gruppresa-indien-minibuss) är det nästan alltid någon som upptäcker att passet går ut för tidigt eller att bilden måste göras om.",
        "När alla är godkända skickar ni antalet resenärer och väskor till oss. En [minibuss med chaufför för gruppresor](/sv-se/gruppresa-indien-minibuss) har 9 till 26 platser och möter hela gruppen vid flygplatsen. Kostnaden per person ser ni på [sidan om taxi och minibuss i Indien](" + HUB + ")."
      ),
      photo: img("/fr/voyageurs-porte-de-l-inde-delhi.webp", 1200, 900, "En liten grupp vid India Gate, Delhi", "Sju resenärer står på rad framför stenbågen India Gate i Delhi"),
    },
    S("OCI-kort i Sverige för dig med indiska rötter",
      "**OCI-kort** är till för utländska medborgare med indiskt ursprung och i vissa fall deras make eller maka. Med kortet behövs inget visum. För familjer som åker varje år kan det löna sig.",
      "Enligt ambassaden i Stockholm kostar en ny registrering **2 873 kronor**, och handläggningen tar normalt sex till åtta veckor. Uppdatering efter byte av pass kostar 290 kronor. Ansökan börjar på ociservices.gov.in och kompletteras med papper till ambassaden.",
      "Jämför: för samma pengar får du ungefär sex ettårsvisum. Kortet är alltså främst värdefullt för den som reser ofta eller vill stanna länge.",
      "Har du blivit svensk medborgare får du inte längre resa på ditt gamla indiska pass. Fråga ambassaden hur du lämnar in det. Även den som har OCI-kort ska fylla i e-Arrival Card före resan."
    ),
    S("Visum vid ankomst i Indien: går det?",
      "**Nej, svenskar kan inte få visum vid ankomst.** Indiens ambassad i Stockholm är tydlig: visumet ska vara klart före flyget. Namnet \"visa on arrival\" lever kvar på nätet eftersom e-visumet hette något liknande de första åren.",
      "Skillnaden är viktig. Med e-visum får du godkännandet hemma, och stämpeln sätts i passet när du landar. Det fungerar på de stora internationella flygplatserna, däribland Delhi, Mumbai, Goa, Kochi, Jaipur, Varanasi och Amritsar.",
      "Kommer du landvägen, till exempel från Nepal, bör du fråga den indiska supporten först. Alla gränsstationer tar inte emot e-visum."
    ),
    S("Inreseregler Indien: e-Arrival Card och hälsodeklaration",
      "Visumet är inte det enda formuläret. **e-Arrival Card** ersätter det gamla ankomstkortet på papper. Det är gratis och fylls i på nätet inom 72 timmar före ankomst. Utan det kan du bli försenad eller nekas inresa.",
      "Ha passnummer, flightnummer och hotelladress till hands. Ber sidan om betalning är du på fel webbplats. Vår [guide till e-Arrival Card](/blog/india-e-arrival-card) visar varje steg.",
      "I slutet av december 2026 skrev svenska ambassaden i New Delhi också att Indien har infört hälsokontroller på grund av ebola, med en **hälsodeklaration** som ska fyllas i. Sådana regler kan ändras snabbt. Läs därför ambassadens sida om inresebestämmelser några dagar före avresan.",
      "Kommer du från ett land med gula febern, eller har du nyligen varit i ett, ska du kunna visa vaccinationsintyg."
    ),
    S("UD:s råd om Indien och områden som kräver tillstånd",
      "Ett beviljat visum betyder inte att hela landet är öppet eller tryggt. När vi läste **UD:s reseinformation om Indien** i december 2026 avrådde UD från alla resor till Jammu och Kashmir och till området inom tio kilometer från gränsen mot Pakistan. Kontrollera alltid den aktuella texten, för den påverkar ofta reseförsäkringen.",
      "Vissa gränsnära områden kräver dessutom särskilt tillstånd, bland annat delar av Sikkim och Arunachal Pradesh. Den som vill besöka en tibetansk bosättning, till exempel nära Dharamshala, ska också ha tillstånd. Fråga hotellet eller ambassaden i god tid.",
      "Anmäl dig på Svensklistan och ladda ner appen UD Resklar. Då kan UD nå dig om något händer. De vanliga rutterna med taxi från Delhi, som [Agra](/sv-se/taxi-delhi-till-taj-mahal), Jaipur, Udaipur och Rishikesh, ligger långt från gränsen."
    ),
    S("Falska visumsidor: så känner du igen dem",
      "Söker du på visum till Indien kan annonser ligga överst. De ser ofta myndighetslika ut men drivs av privata företag.",
      ul(
        "Den officiella adressen slutar på **.gov.in**. Allt som slutar på .com, .org eller .se är någon annan.",
        "30 dagar ska kosta 10 eller 25 USD plus kortavgift. Ser du 900 kronor betalar du mest för en mellanhand.",
        "Ingen indisk myndighet vill ha Swish, presentkort eller banköverföring för ett e-visum.",
        "Skicka aldrig passbilden till en okänd person på WhatsApp eller Facebook."
      ),
      "Har du redan betalat till fel sida? Kontakta banken och be att få köpet spärrat eller reklamerat. Kontrollera sedan på den riktiga webbplatsen om det finns en ansökan i ditt namn."
    ),
    S("Avslag eller fel i visumet: vad gör du nu?",
      h3("Fel namn eller passnummer"),
      "Upptäcker du ett fel efter betalningen hör du av dig till den indiska supporten så snart du kan. Numret är +91 11 24300666 och e-posten indian-evisa@gov.in. Gå inte ombord med fel passnummer i godkännandet.",
      h3("Ansökan fick avslag"),
      "Det kommer sällan en förklaring. Gå igenom fotot, syftet med resan och svaren om tidigare besök. Fråga gärna ambassaden innan du betalar för en ny ansökan.",
      h3("Du har fått nytt pass"),
      "Du kan resa in med det nya passet om du också har med det gamla som visumet utfärdades på.",
      h3("Fel fil uppladdad"),
      "Om bilden inte duger ska du normalt få mejl inom 24 timmar. Titta i skräpposten och använd länken Reupload Data."
    ),
    {
      ...S("Landa i Delhi med e-visum: från passkontroll till taxi",
        ol(
          "Följ skyltarna mot e-Visa eller utländska pass.",
          "Visa pass, utskriven ETA och e-Arrival Card.",
          "Lämna fingeravtryck och titta in i kameran.",
          "Läs stämpeln innan du går. Datumet ska stämma.",
          "Hämta väskorna och gå genom tullen.",
          "Skriv till oss på [WhatsApp](" + WA + ") att du är ute."
        ),
        "Kön kan ta tjugo minuter eller en dryg timme. Chauffören vet när planet har landat, så du behöver inte stressa. Jämför bilens nummer med meddelandet innan du stiger in, och följ inte med någon som ropar efter kunder. Priser och mötesplats finns i guiden [taxi från Delhi flygplats](/sv-se/taxi-delhi-flygplats).",
        "Landar du tidigt på morgonen är hotellrummet sällan klart. Då kan du åka direkt till Taj Mahal med [taxi från Delhi flygplats till Agra](/delhi-airport-to-agra-taxi) eller mot Rajasthan med [taxi från flygplatsen till Jaipur](/delhi-airport-to-jaipur-taxi)."
      ),
      photo: img("/fr/voyageurs-chauffeur-innova-crysta-inde.webp", 1340, 1340, "Resenärer med chaufför och Innova Crysta", "Kvinna i randig klänning och man i randig tröja på var sin sida om en vitklädd chaufför framför en vit Toyota Innova Crysta"),
    },
    {
      ...S("Resa till Indien på 30 dagars visum: fem rutter med taxi",
        "En månad räcker till mer än de flesta hinner. Priserna gäller hela bilen, en sedan för två personer med väskor:",
        ul(
          "**1 dag:** Delhi till Agra och tillbaka, från ₹6 048 (683 kr). Se [taxi från Delhi till Taj Mahal](/sv-se/taxi-delhi-till-taj-mahal).",
          "**3 dagar:** Haridwar och Rishikesh vid Ganges, cirka ₹9 750 (1 100 kr). Vägen, ashramen och kurserna beskrivs i [yogaresa till Rishikesh med taxi](/sv-se/yogaresa-rishikesh-himalaya).",
          "**5 dagar:** Delhi, Agra och Jaipur, cirka ₹16 250 (1 834 kr). Läs om [gyllene triangeln med taxi](/sv-se/gyllene-triangeln-taxi).",
          "**7 dagar:** Shimla och Manali i bergen, cirka ₹22 750 (2 568 kr).",
          "**14 dagar:** Agra, Jaipur, Jodhpur och Udaipur, cirka ₹45 500 (5 135 kr). Läs om [rundresa i Rajasthan med taxi](/sv-se/rundresa-rajasthan-med-chauffor)."
        ),
        "Ska du välja det billiga visumet i april till juni? Bara om du är på väg till bergen. I Delhi och Agra är det då ofta över 40 grader. Skillnaden på 15 USD är liten jämfört med flyget, så låt vädret bestämma. För slätten är oktober till mars bäst, och resten står i guiden om [när man ska åka till Indien](/sv-se/indien-vader-basta-tid)."
      ),
      photo: img("/fr/voyageuse-robe-rouge-taj-mahal.webp", 1400, 933, "Utsikt mot Taj Mahal i Agra", "Kvinna i röd klänning sitter på en bänk med ryggen mot kameran och ser ut över trädgården framför Taj Mahal"),
    },
    S("Vaccination, malaria och försäkring inför Indien",
      "Inget vaccin kontrolleras för visumet när du flyger direkt från Sverige via Europa eller Gulfen. Vad kroppen behöver är en annan fråga. Boka tid på en vaccinationsmottagning i god tid och berätta vilka delstater du ska till och hur länge. Fråga även om **malaria**, eftersom risken skiljer sig mellan områden och årstider.",
      "Svenska ambassaden nämner också rabies och myggburna sjukdomar. Klappa inte gatuhundar, och sök vård direkt om du blir biten.",
      "Köp försäkringen samma dag som flygbiljetten, så att den även gäller vid avbokning. Kontrollera om hemförsäkringens reseskydd räcker för hela resan."
    ),
    S("Stanna för länge eller tappa passet i Indien",
      "Räkna dagarna i kalendern. Den som stannar längre än visumet tillåter kan få betala böter, missa flyget och få svårt att få nästa visum. Blir du sjuk nära slutdatumet kontaktar du den indiska utlänningsmyndigheten FRRO medan visumet fortfarande gäller.",
      "Är passet borta gör du en polisanmälan och kontaktar **Sveriges ambassad i New Delhi**, som kan hjälpa till med provisoriskt pass. Du behöver också ett utresetillstånd från FRRO. Ha kopior av pass och visum i mejlen, så går allt fortare. Säg till chauffören, så kör vi till polisen och ambassaden."
    ),
  ],
  faqs: [
    Q("Behöver svenskar visum till Indien?", "Ja, alla svenska medborgare behöver visum, även för korta besök. De flesta turister söker e-visum på indianvisaonline.gov.in."),
    Q("Vad kostar visum till Indien?", "Turistvisum för 30 dagar kostar 25 USD, cirka 262 kronor, och 10 USD vid ankomst i april till juni. Ett år kostar 40 USD och fem år 200 USD. Kortavgift på 3 % tillkommer."),
    Q("Hur lång tid tar det att få visum till Indien?", "Ofta några dygn för e-visum, men det finns ingen garanti. Sök två till tre veckor före resan. Vanligt visum tar enligt ambassaden fem till sex arbetsdagar."),
    Q("Var ansöker man om visum till Indien?", "Online på indianvisaonline.gov.in. Det är den enda officiella webbplatsen för e-visum."),
    Q("Hur sent kan jag söka e-visum?", "Ansökan och betalning ska vara klara senast fyra dagar före ankomsten."),
    Q("Finns det expressvisum till Indien?", "Nej. Indiska staten har ingen snabbkö för e-visum och tar ingen avgift för det."),
    Q("Kan man få visum på flygplatsen i Delhi?", "Nej, inte med svenskt pass. Visumet måste vara beviljat innan du flyger."),
    Q("Hur länge måste passet vara giltigt?", "Minst sex månader när du söker, med två tomma sidor för stämplar."),
    Q("Hur ska fotot till visumet se ut?", "Kvadratiskt JPEG på 10 KB till 1 MB med ljus bakgrund. Hela ansiktet ska synas, utan glasögon och utan skuggor."),
    Q("Hur skriver jag å, ä och ö i ansökan?", "Skriv som i passets maskinläsbara rader om formuläret inte tar emot bokstaven: å blir AA, ä blir AE och ö blir OE."),
    Q("Vad ska jag skriva under National ID No.?", "Svenskar kan ange sitt personnummer."),
    Q("Var ligger indiska ambassaden i Stockholm?", "På Kornhamnstorg 4 i Gamla stan. Besök kräver bokad tid. Telefon 08-684 321 00."),
    Q("Finns det ett indiskt konsulat i Göteborg som ger visum?", "Utgå från ambassaden i Stockholm för visumfrågor. Med e-visum behöver du inte besöka någon av dem."),
    Q("Gäller 30 dagar från ansökan eller från ankomst?", "Från den dag du först reser in i Indien. Visum för ett eller fem år räknas från den dag de beviljas."),
    Q("Kan jag förlänga mitt e-visum?", "Nej. Välj ett år från början om du är osäker på hur länge du stannar."),
    Q("Behöver barn eget visum?", "Ja, varje barn behöver eget pass, eget foto och egen ansökan."),
    Q("Behöver jag visum om jag bara byter flyg i Delhi?", "Inte om du stannar i den internationella transithallen. Byter du till inrikesflyg eller lämnar flygplatsen behövs visum."),
    Q("Är e-Arrival Card samma sak som visum?", "Nej. Det är ett kostnadsfritt ankomstformulär som fylls i inom 72 timmar före ankomst. Du behöver båda."),
    Q("Får jag pengarna tillbaka vid avslag?", "Nej, avgiften återbetalas inte vid avslag eller om du ställer in resan."),
    Q("Kan Go India Cab söka visum åt mig?", "Nej. Vi är ett taxibolag och hjälper med hämtning på flygplatsen, bil och chaufför."),
    Q("Kan jag boka taxi i Delhi innan visumet är klart?", "Ja, du kan få ett skriftligt pris direkt. Bekräfta med 15 % i förskott när visumet är beviljat."),
    Q("Vad kostar taxi per dag i Indien efter ankomsten?", "En sedan med chaufför kostar ₹3 250, cirka 367 kronor, per dag med upp till 250 km utanför Delhi. Tullar, parkering och skatt tillkommer."),
  ],
}
