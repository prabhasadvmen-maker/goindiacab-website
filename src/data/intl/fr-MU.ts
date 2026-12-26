import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"
import { FR_RATES, FR_UI } from "./fr-rates"
import { quickAnswers, moreSections, moreFaqs } from "./fr-MU-more"

export const frMU: InternationalPage = {
  locale: "fr-MU",
  code: "mu",
  country: "Maurice",
  short: "Maurice",
  flag: "🇲🇺",
  lang: "fr",
  inlineLinks: true,
  related: ["en-FJ", "en-MV", "en-ZA", "fr-FR"],
  h1: "Voiture avec chauffeur en Inde pour Mauriciens",
  h1Tagline: "",
  metaTitle: "Voiture avec chauffeur en Inde – ₹11/km | Maurice",
  metaDescription:
    "Mauriciens en Inde : voiture avec chauffeur depuis Delhi pour Varanasi, Ayodhya, Haridwar, vos rendez-vous à l'hôpital ou le Taj Mahal. Prix fixes en roupies, assistance 24 h/24.",
  metaDescriptionShort: "Pèlerinages, racines et soins à Delhi pour les voyageurs mauriciens",
  primaryKeyword: "voiture avec chauffeur Inde",
  secondaryKeywords: ["pèlerinage Varanasi", "transfert aéroport Delhi", "voyage médical Delhi", "Delhi Haridwar en voiture"],
  intro:
    "Vous venez de Port-Louis ou de Curepipe pour un pèlerinage, une visite familiale ou des soins à Delhi ? Réservez une voiture avec chauffeur au prix convenu par écrit avant le départ. Tarifs ci-dessus ou [sur WhatsApp](" + WA + ").",
  ui: FR_UI,
  sections: [
    quickAnswers,
    {
      kind: "intro",
      heading: "L'Inde, une destination familière pour beaucoup de Mauriciens",
      blocks: [
        p("Une grande partie de la population mauricienne descend des travailleurs engagés arrivés d'Inde au XIXe siècle, beaucoup venus des régions de l'actuel **Bihar** et de l'est de l'**Uttar Pradesh**, d'où l'importance du bhojpuri à Maurice. Les liens restent forts : pèlerinages au bord du **Gange**, mariages, visites à la famille, études, et de plus en plus de séjours pour **soins médicaux** dans les grands hôpitaux de Delhi."),
        p("Pour beaucoup de familles, le pèlerinage au Gange fait écho au **Grand Bassin (Ganga Talao)** et aux célébrations de Maha Shivaratri à Maurice. Voir Haridwar ou Varanasi est un moment fort, souvent partagé avec des parents âgés."),
        p("**Go India Cab** est une compagnie de taxis basée à Delhi. Nous fournissons véhicule, chauffeur et devis écrit en roupies. Nous n'organisons ni soins, ni hôtels, ni recherches généalogiques. Notre équipe parle anglais et hindi, et nos chauffeurs parlent hindi, que beaucoup de Mauriciens bhojpuriphones comprennent assez bien."),
      ],
    },
    {
      kind: "why",
      heading: "Pourquoi une voiture avec chauffeur",
      blocks: [
        ul(
          "**Toute la famille dans un seul véhicule**, avec les aînés et les bagages.",
          "**Arrêts aux temples et pauses** quand vous le souhaitez.",
          "**Prix connu à l'avance** : kilomètres, indemnité du chauffeur, péages et taxes séparés.",
          "**Attente à l'hôpital** incluse dans les forfaits à l'heure.",
          "**Chauffeurs hindiphones** pour demander son chemin.",
          "**Assistance 24 h/24** par téléphone et WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arrivée à Delhi",
      blocks: [
        p("Les vols depuis Maurice arrivent, directs ou avec escale, au **Terminal 3 de l'aéroport Indira Gandhi**. L'Inde a **1 h 30 d'avance sur Maurice**. Indiquez le numéro de vol, le nombre de voyageurs et de bagages ; si un patient voyage, précisez-le pour que le chauffeur attende au plus près de la sortie."),
        p("Pour aller directement à l'hôpital ou à l'hôtel, comptez 30 à 60 minutes vers le sud de Delhi et Gurgaon, selon la circulation."),
      ],
    },
    {
      kind: "other",
      heading: "Pèlerinages au bord du Gange",
      blocks: [
        table(
          ["Depuis Delhi", "Distance env.", "Conseil"],
          [
            ["[Haridwar](/delhi-to-haridwar-cab-service)", "220 km", "Aller-retour sur deux jours ; Ganga Aarti au coucher du soleil"],
            ["[Rishikesh](/delhi-to-rishikesh-cab)", "240 km", "À combiner avec Haridwar"],
            ["[Vrindavan et Mathura](/delhi-to-vrindavan-cab-service)", "160–180 km", "Journée ; temples de Krishna"],
            ["[Ayodhya](/delhi-to-ayodhya-cab-service)", "690 km", "Nuit à Lucknow en chemin"],
            ["[Varanasi](/delhi-to-varanasi-cab-service)", "820 km", "Avion conseillé, ou deux jours de route"],
          ],
          "Distances indicatives."
        ),
        p("À **Varanasi**, de nombreuses familles accomplissent des rites pour leurs ancêtres sur les ghats ; organisez le prêtre à l'avance par un temple ou un contact de confiance. Pour Varanasi et Sarnath, voir [taxi à Varanasi](/popular-routes/cab-service-in-varanasi). À **Haridwar**, la voiture s'arrête au parking autorisé le plus proche de Har Ki Pauri, puis on termine à pied."),
        p("Beaucoup de familles ramènent de l'eau du Gange ; prévoyez des récipients bien fermés et la place dans le coffre."),
      ],
    },
    {
      kind: "other",
      heading: "Sur les traces des ancêtres au Bihar et en Uttar Pradesh",
      blocks: [
        p("Si votre famille conserve un nom de village ou de district, souvent dans les registres d'immigration de l'Aapravasi Ghat, il est possible de s'y rendre. Le Bihar est loin de Delhi (Patna est à plus de 1 000 km) : la plupart des voyageurs prennent l'avion pour Patna ou Varanasi, puis une voiture locale. Pour l'est de l'Uttar Pradesh, Varanasi est une bonne base."),
        ul(
          "Rassemblez toutes les orthographes du nom du village : elles ont souvent changé.",
          "Notez le district et, si possible, le poste de police (thana) d'origine.",
          "Prévoyez des jours souples ; trouver le bon village peut prendre du temps.",
          "Pour la recherche en archives, faites appel à un spécialiste ; nous assurons le transport."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Séjours médicaux à Delhi",
      blocks: [
        p("Les grands hôpitaux privés sont répartis entre le sud de Delhi, Saket, Okhla, Gurgaon et Noida. Pour les jours de consultation et d'examens, le **forfait à l'heure** est le plus simple : la voiture attend entre l'hôpital, la pharmacie et l'hôtel."),
        localRates(FR_RATES),
        ul(
          "Indiquez si le patient utilise un fauteuil roulant : une Ertiga ou une Innova est plus pratique.",
          "Le même chauffeur peut être demandé plusieurs jours de suite.",
          "Le stationnement à l'hôpital est facturé au coût réel.",
          "Nous ne fournissons pas d'ambulance ; pour un transfert sur brancard ou avec oxygène, passez par l'hôpital."
        ),
        p("Pour les hôpitaux de Gurgaon, voir [taxi à Gurgaon](/taxi-service-in-gurgaon)."),
      ],
    },
    {
      kind: "city",
      heading: "Visites à ne pas manquer",
      blocks: [
        h3("Agra et le Taj Mahal"),
        p("Environ 230 km de Delhi. **Fermé le vendredi.** Entrée ₹1 100 pour les étrangers, plus ₹200 pour le mausolée. Voir le [guide de la journée à Agra](/delhi-to-agra-one-day-trip-guide)."),
        h3("Delhi"),
        p("Le temple Akshardham, le temple Birla (Laxminarayan), la Porte de l'Inde, Qutub Minar et les marchés de Chandni Chowk et Karol Bagh. Voir [taxi à Delhi](/cab-service-in-delhi)."),
        h3("Jaipur"),
        p("Environ 280 km : forts et bazars ; voir [Delhi–Jaipur](/delhi-to-jaipur-cab)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Tarifs hors de la ville",
      blocks: [
        outstationRates(FR_RATES),
        p("**Inclus :** véhicule, carburant, chauffeur, kilomètres prévus. **En sus :** indemnité du chauffeur sur plusieurs jours, péages, stationnement, taxes d'entrée des États, supplément de nuit et GST, sauf mention contraire. Exemple : [péages Delhi–Agra](/delhi-to-agra-toll-charges)."),
      ],
    },
    {
      kind: "other",
      heading: "Voyager avec des aînés",
      blocks: [
        ul(
          "Choisissez un véhicule plus haut (Ertiga, Innova Crysta), plus facile d'accès qu'une berline.",
          "Limitez la route à 6–7 heures par jour, avec une pause toutes les deux à trois heures.",
          "Gardez médicaments et eau dans un petit sac à bord.",
          "Les ghats comportent beaucoup de marches : prévoyez des visites courtes.",
          "Le chauffeur aide pour les bagages mais n'est pas un accompagnateur médical."
        ),
        p("Pour les grands groupes familiaux, un [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) permet de voyager tous ensemble."),
      ],
    },
    {
      kind: "other",
      heading: "Paiement et conseils",
      blocks: [
        p("Les prix sont en **roupies indiennes** ; votre banque convertit en roupies mauriciennes. Un petit acompte confirme la réservation ; le solde se règle comme indiqué dans la confirmation. La page de réservation affiche les moyens de paiement disponibles ; si votre carte est refusée, écrivez-nous sur [WhatsApp](" + WA + ")."),
        ul(
          "**Visa :** vérifiez les règles en vigueur pour votre passeport sur indianvisaonline.gov.in.",
          "**Climat :** l'hiver du nord de l'Inde est froid pour les Mauriciens (nuits à 5–8 °C en décembre–janvier) ; prévoyez des lainages.",
          "**Brouillard :** fréquent le matin en décembre et janvier, il retarde routes et vols.",
          "**Pollution :** en novembre et décembre, l'air de Delhi peut être mauvais ; les patients demanderont conseil à leur médecin."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Réserver",
      blocks: [
        ol(
          "Indiquez départ, destination et date ci-dessus, ou envoyez le programme sur WhatsApp.",
          "Choisissez le véhicule.",
          "Confirmez avec l'acompte.",
          "Recevez les coordonnées du chauffeur avant le voyage."
        ),
        p("Plus d'informations sur la [page des voyageurs internationaux](/international-cab-service). Les familles indo-fidjiennes ont aussi leur [page Fidji](/en-fj/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Fêtes et périodes de pèlerinage",
      blocks: [
        p("Les grandes fêtes hindoues attirent des foules immenses dans les villes saintes. Elles suivent le calendrier lunaire et changent de date chaque année : vérifiez avant de réserver."),
        ul(
          "**Maha Shivaratri (février ou mars) :** grande affluence aux temples de Shiva, notamment à Varanasi ; c'est aussi la période du pèlerinage au Grand Bassin à Maurice.",
          "**Kanwar Yatra (généralement juillet) :** des millions de pèlerins rapportent l'eau du Gange depuis Haridwar ; la route Delhi–Haridwar est en partie fermée.",
          "**Kumbh et Magh Mela à Prayagraj :** accès automobile très limité près des zones de bain.",
          "**Diwali (octobre ou novembre) et Dev Deepawali à Varanasi :** magnifiques, mais hôtels et bateaux sont réservés longtemps à l'avance.",
          "**Chhath Puja (octobre ou novembre) :** très suivie au Bihar et dans l'est de l'Uttar Pradesh, un moment fort pour les familles d'origine bhojpurie."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Itinéraire de 9 jours : Delhi, Haridwar et Varanasi",
      blocks: [
        ol(
          "Jour 1 – Arrivée à Delhi, repos.",
          "Jour 2 – Delhi : Akshardham, temple Birla, Porte de l'Inde.",
          "Jour 3 – Delhi → Haridwar, Ganga Aarti à Har Ki Pauri.",
          "Jour 4 – Rishikesh, puis retour vers Delhi.",
          "Jour 5 – Excursion à Agra (Taj Mahal fermé le vendredi).",
          "Jour 6 – Vol Delhi → Varanasi, ghats le soir.",
          "Jour 7 – Barque à l'aube, rites pour les ancêtres, Sarnath.",
          "Jour 8 – Varanasi, ou journée vers un district d'origine.",
          "Jour 9 – Vol de retour via Delhi."
        ),
        p("À Varanasi, nous organisons une voiture locale ; le devis distingue clairement la partie Delhi et la partie Varanasi."),
      ],
    },
    ...moreSections,
    {
      kind: "book",
      heading: "Organisez votre voyage",
      blocks: [
        p("Dites-nous vos dates, les lieux de pèlerinage ou l'hôpital, et le nombre de voyageurs. Nous répondons avec un devis écrit en roupies."),
      ],
    },
  ],
  faqs: [
    ...moreFaqs,
    { question: "Quelle est la distance entre Delhi et Haridwar ?", answer: "Environ 220 km, soit 5 à 6 heures de route." },
    { question: "Faut-il aller à Varanasi en voiture ?", answer: "C'est possible en deux jours (environ 820 km), mais la plupart des familles prennent l'avion puis une voiture sur place." },
    { question: "La voiture attend-elle à l'hôpital ?", answer: "Oui, avec un forfait de 8 h/80 km ou 10 h/100 km. Le stationnement est facturé au coût réel." },
    { question: "Fournissez-vous une ambulance ?", answer: "Non, seulement des voitures avec chauffeur. Pour un transfert médicalisé, passez par l'hôpital." },
    { question: "Les chauffeurs parlent-ils hindi ?", answer: "Oui. Notre équipe de réservation parle aussi anglais." },
    { question: "Quel est le décalage horaire avec Maurice ?", answer: "L'Inde a 1 h 30 d'avance sur Maurice." },
    { question: "Combien coûte une voiture avec chauffeur ?", answer: "Hors ville : berline ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km ; journée à Delhi dès ₹2 000." },
    { question: "Le Taj Mahal est-il ouvert le vendredi ?", answer: "Non, il est fermé le vendredi." },
    { question: "Pouvez-vous nous aider à retrouver notre village d'origine ?", answer: "Nous fournissons le transport et un chauffeur hindiphone ; la recherche en archives est à organiser séparément." },
    { question: "Peut-on rapporter de l'eau du Gange ?", answer: "Oui, beaucoup de familles le font. Prévoyez des récipients bien fermés et vérifiez les règles de votre compagnie aérienne pour les liquides." },
    { question: "Quand a lieu la Kanwar Yatra ?", answer: "Généralement en juillet. La route Delhi–Haridwar est alors en partie fermée ; évitez ces dates si possible." },
    { question: "Pouvez-vous organiser une voiture à Varanasi ?", answer: "Oui, une voiture locale peut être prévue à Varanasi ; le devis distingue la partie Delhi et la partie Varanasi." },
    { question: "Peut-on demander le même chauffeur pour plusieurs jours de soins ?", answer: "Oui, indiquez-le à la réservation ; nous faisons le nécessaire pour garder le même chauffeur." },
    { question: "Fait-il froid à Delhi en hiver ?", answer: "Oui, en décembre et janvier les nuits descendent vers 5–8 °C. Prévoyez des lainages." },
    { question: "Quelle est la meilleure saison pour un pèlerinage ?", answer: "D'octobre à mars, le climat est le plus agréable sur les plaines. Évitez si possible les grosses fêtes si vous voyagez avec des aînés." },
  ],
}
