import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"
import { FR_RATES, FR_UI } from "./fr-rates"

export const frBE: InternationalPage = {
  locale: "fr-BE",
  code: "be",
  country: "Belgique",
  short: "Belgique",
  flag: "🇧🇪",
  lang: "fr",
  inlineLinks: true,
  related: ["nl-BE", "fr-FR", "nl-NL", "de-DE"],
  h1: "Voiture avec chauffeur en Inde pour les familles et voyageurs belges",
  h1Tagline: "Le Triangle d'or pendant les congés scolaires",
  metaTitle: "Voiture avec chauffeur en Inde pour Belges – Triangle d'or en famille",
  metaDescription:
    "Voyageurs belges : voiture avec chauffeur au départ de Delhi pour le Taj Mahal, Jaipur et Rishikesh, idéal en famille pendant les congés. Prix en roupies, berline dès ₹11/km.",
  metaDescriptionShort: "Triangle d'or en famille avec chauffeur pour les voyageurs belges",
  primaryKeyword: "voiture avec chauffeur Inde",
  secondaryKeywords: ["Inde en famille", "Triangle d'or Inde", "transfert aéroport Delhi", "chauffeur privé Inde"],
  intro:
    "Vous partez de Bruxelles pour Delhi pendant les congés de Toussaint, de Noël, de détente ou de printemps ? Réservez une voiture avec chauffeur pour un circuit en famille, au prix convenu par écrit avant le départ. Tarifs ci-dessus ou [sur WhatsApp](" + WA + ").",
  ui: FR_UI,
  sections: [
    {
      kind: "intro",
      heading: "Un premier voyage en Inde, en famille",
      blocks: [
        p("Beaucoup de voyageurs belges découvrent l'Inde pendant une ou deux semaines de congés scolaires. Le calendrier tombe bien : les congés d'automne, de fin d'année et de détente correspondent à la saison la plus agréable en Inde du Nord. L'itinéraire classique pour une première fois est le **Triangle d'or** : Delhi, Agra et le Taj Mahal, puis Jaipur, éventuellement prolongé par **Rishikesh** ou **Udaipur**."),
        p("Avec des enfants, une voiture avec chauffeur change tout : on part quand tout le monde est prêt, on s'arrête quand quelqu'un a faim ou besoin d'une pause, et les bagages restent dans le coffre. **Go India Cab** est une compagnie de taxis basée à Delhi : nous fournissons le véhicule, le chauffeur et un devis écrit en roupies. Nous ne réservons ni hôtels ni excursions. Notre équipe parle anglais et hindi ; les chauffeurs parlent hindi et un anglais variable."),
      ],
    },
    {
      kind: "why",
      heading: "Pourquoi les familles choisissent un chauffeur",
      blocks: [
        ul(
          "**Un véhicule pour toute la famille**, avec la place pour poussette et valises.",
          "**Pauses à la demande** : toilettes, collation, photo.",
          "**Prix connu à l'avance**, kilomètres, péages et taxes détaillés.",
          "**Accueil à l'aéroport** même pour un vol de nuit.",
          "**Le même chauffeur** pendant tout le séjour : les enfants s'habituent vite.",
          "**Assistance 24 h/24** par téléphone et WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arrivée à Delhi",
      blocks: [
        p("Les vols depuis Bruxelles arrivent avec une escale, souvent dans le Golfe ou en Europe, au **Terminal 3 de l'aéroport Indira Gandhi**. L'Inde a **4 h 30 d'avance sur la Belgique en hiver** et 3 h 30 en été. Avec des enfants, prévoyez une première journée calme à Delhi avant toute longue route."),
        p("Indiquez votre numéro de vol, le nombre d'adultes, d'enfants et de bagages. Le chauffeur suit le vol et vous attend dans la zone de prise en charge devant le hall des arrivées."),
      ],
    },
    {
      kind: "outstation",
      heading: "Le Triangle d'or en 8 jours, rythme famille",
      blocks: [
        ol(
          "Jour 1 – Arrivée à Delhi, repos.",
          "Jour 2 – Delhi en douceur : Porte de l'Inde, tombeau d'Humayun, jardins Lodhi.",
          "Jour 3 – Route vers Agra (environ 4 h), Fort d'Agra l'après-midi.",
          "Jour 4 – Taj Mahal au lever du soleil, après-midi à la piscine de l'hôtel.",
          "Jour 5 – Fatehpur Sikri et route vers Jaipur.",
          "Jour 6 – Jaipur : Fort d'Amber, Hawa Mahal, bazars.",
          "Jour 7 – Jaipur, matinée libre puis retour vers Delhi.",
          "Jour 8 – Vol retour."
        ),
        table(
          ["Trajet", "Distance env.", "Durée"],
          [
            ["Delhi → Agra", "230 km", "3,5–4,5 h"],
            ["Agra → Jaipur par Fatehpur Sikri", "240 km", "5–6 h"],
            ["Jaipur → Delhi", "280 km", "5–6 h"],
          ],
          "Indicatif ; des pauses supplémentaires avec des enfants sont normales."
        ),
        p("Avec des enfants, nous conseillons de ne pas dépasser cinq ou six heures de route par jour. Le chauffeur s'arrête toutes les deux heures environ sur les longs trajets."),
        outstationRates(FR_RATES),
      ],
    },
    {
      kind: "city",
      heading: "Ce que les enfants retiennent",
      blocks: [
        h3("Le Taj Mahal"),
        p("**Fermé le vendredi.** Les enfants de moins de 15 ans entrent gratuitement ; les adultes étrangers paient ₹1 100, plus ₹200 pour le mausolée principal. Arriver à l'ouverture évite la chaleur et la foule. Voir le [guide de la journée à Agra](/delhi-to-agra-one-day-trip-guide)."),
        h3("Les forts de Jaipur"),
        p("Le Fort d'Amber se visite à pied par des rampes ; des jeeps montent aussi jusqu'au fort. Le Jantar Mantar, observatoire astronomique géant, plaît beaucoup aux enfants. Voir [Delhi–Jaipur](/delhi-to-jaipur-cab)."),
        h3("Delhi"),
        p("Le temple Akshardham et son spectacle du soir, la Porte de l'Inde, les jardins Lodhi pour courir un peu. Voir [taxi à Delhi](/cab-service-in-delhi)."),
        h3("Rishikesh"),
        p("Pour prolonger : ponts suspendus au-dessus du Gange, cérémonie du soir à Haridwar ; voir [Delhi–Rishikesh](/delhi-to-rishikesh-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "Santé et confort des enfants",
      blocks: [
        ul(
          "**Sièges enfants :** non fournis dans les taxis indiens ; apportez un rehausseur et signalez-le à la réservation.",
          "**Eau :** uniquement en bouteille ou filtrée, aussi pour se brosser les dents.",
          "**Nourriture :** demandez « no spicy » ; riz, pain naan, dal et fruits épluchés sont de bonnes options.",
          "**Soleil et chaleur :** chapeau et crème solaire même en hiver à midi.",
          "**Pharmacie :** emportez sels de réhydratation et médicaments habituels.",
          "**Mal des transports :** asseyez l'enfant à l'avant ou près d'une fenêtre et prévoyez des pauses."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Quand partir pendant les congés belges",
      blocks: [
        table(
          ["Congés", "Climat en Inde du Nord", "Conseil"],
          [
            ["Automne (fin octobre–novembre)", "Doux et ensoleillé", "Excellente période ; attention à Diwali (hôtels complets)"],
            ["Fin d'année (fin décembre–début janvier)", "Frais, brouillard le matin, nuits à 5–8 °C", "Prévoir des pulls ; partir un peu plus tard le matin"],
            ["Détente (février–mars)", "Agréable", "Très bonne période ; Holi peut tomber pendant le séjour"],
            ["Printemps (avril–mai)", "Très chaud sur les plaines", "Privilégier la montagne"],
            ["Été (juillet–août)", "Mousson", "Moins conseillé pour un premier voyage"],
          ]
        ),
      ],
    },
    {
      kind: "other",
      heading: "Choisir son véhicule",
      blocks: [
        ul(
          "**Berline :** deux adultes et un enfant avec deux valises.",
          "**Ertiga ou Carens :** famille de quatre à six avec bagages ; le choix le plus courant.",
          "**Innova Crysta :** plus d'espace et de confort pour les longues étapes ; voir [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller :** plusieurs familles ensemble ; voir [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Tarifs et paiement",
      blocks: [
        p("Prix en **roupies indiennes** ; votre banque convertit en euros. **Inclus :** véhicule, carburant, chauffeur, kilomètres prévus. **En sus :** indemnité du chauffeur, péages, stationnement, taxes des États, supplément de nuit et GST, sauf mention contraire. Pour une journée à Delhi :"),
        localRates(FR_RATES),
        p("Un petit acompte confirme la réservation ; le solde se règle comme indiqué dans la confirmation. La page de réservation affiche les moyens de paiement disponibles ; en cas de carte refusée, contactez-nous sur [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Informations pratiques",
      blocks: [
        ul(
          "**Visa :** les Belges ont besoin d'un visa, aussi pour les enfants ; e-Visa uniquement via indianvisaonline.gov.in.",
          "**Route de nuit :** évitée autant que possible ; arrivée à l'hôtel de jour.",
          "**Pourboire :** facultatif ; courant en fin de séjour si vous êtes satisfaits.",
          "**Tenue :** épaules et genoux couverts dans les lieux de culte."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Réserver",
      blocks: [
        ol(
          "Indiquez départ, destination et date ci-dessus, ou envoyez le programme sur WhatsApp.",
          "Choisissez le véhicule selon le nombre d'enfants et de valises.",
          "Confirmez avec l'acompte.",
          "Recevez les coordonnées du chauffeur avant le départ."
        ),
        p("Plus d'informations sur la [page des voyageurs internationaux](/international-cab-service). En néerlandais : [page pour la Flandre](/nl-be/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Une journée type avec des enfants",
      blocks: [
        ol(
          "Petit-déjeuner à l'hôtel, départ vers 8 h pour éviter la chaleur et les foules.",
          "Visite principale le matin (fort, palais ou Taj Mahal), avec un guide agréé si vous le souhaitez.",
          "Déjeuner simple dans un restaurant propre que le chauffeur connaît, ou à l'hôtel.",
          "Route de deux à trois heures en début d'après-midi, pendant que les petits dorment.",
          "Piscine ou repos à l'hôtel en fin de journée.",
          "Dîner tôt et coucher : la journée suivante commence de bonne heure."
        ),
        p("Ce rythme évite les longues journées de voiture et laisse de la place aux imprévus. Avec des adolescents, on peut ajouter une activité le soir, comme le spectacle son et lumière au Fort Rouge ou à Akshardham."),
      ],
    },
    {
      kind: "other",
      heading: "Prolonger vers le Rajasthan ou la montagne",
      blocks: [
        p("Si vous avez deux semaines de congés, deux options plaisent aux familles. Vers l'ouest, **Udaipur** et ses lacs offrent un rythme plus calme après le Triangle d'or ; le plus simple est de prendre un vol intérieur entre Jaipur et Udaipur ou de prévoir deux jours de route. Vers le nord, **Rishikesh** et **Mussoorie** apportent fraîcheur et espaces verts ; voir [Delhi–Mussoorie](/delhi-to-mussoorie-cab-service)."),
        p("En montagne, les routes sont sinueuses : prévoyez de quoi lutter contre le mal des transports et faites des pauses fréquentes."),
      ],
    },
    {
      kind: "other",
      heading: "Plusieurs familles ensemble",
      blocks: [
        p("Pour deux ou trois familles qui voyagent ensemble, un [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) de 12 ou 16 places permet de rester réunis, avec un seul chauffeur et un seul devis. Le prix au kilomètre se partage entre les familles, ce qui rend souvent ce choix plus économique que deux voitures séparées."),
      ],
    },
    {
      kind: "other",
      heading: "La route en Inde avec des enfants",
      blocks: [
        p("L'**autoroute Yamuna** vers Agra est large et rapide, avec des aires de repos. La route Agra–Jaipur traverse davantage de villages. Le klaxon est utilisé en permanence pour signaler sa présence ; les enfants s'y habituent vite. Vaches, chiens et chèvres sur la route font souvent partie des souvenirs préférés des plus jeunes. Les ceintures arrière sont présentes dans nos véhicules : attachez les enfants."),
      ],
    },
    {
      kind: "book",
      heading: "Préparez votre voyage en famille",
      blocks: [
        p("Envoyez-nous vos dates de congés, l'âge des enfants et les lieux qui vous tentent. Nous répondons avec un devis écrit et un rythme adapté à la famille."),
      ],
    },
  ],
  faqs: [
    { question: "Les sièges enfants sont-ils fournis ?", answer: "Non, ils ne sont pas standard dans les taxis indiens. Apportez un rehausseur et signalez-le à la réservation." },
    { question: "Les enfants paient-ils l'entrée du Taj Mahal ?", answer: "Les enfants de moins de 15 ans entrent gratuitement." },
    { question: "Quel véhicule pour une famille de cinq ?", answer: "Une Ertiga ou une Innova Crysta, selon la quantité de bagages." },
    { question: "Combien de route par jour avec des enfants ?", answer: "Nous conseillons cinq à six heures maximum, avec des pauses toutes les deux heures." },
    { question: "Combien coûte le circuit ?", answer: "Il est calculé au kilomètre : berline ₹11, Ertiga ₹14, Innova Crysta ₹16, plus indemnité du chauffeur, péages et taxes." },
    { question: "Le Taj Mahal est-il ouvert le vendredi ?", answer: "Non, il est fermé le vendredi." },
    { question: "Quel est le décalage horaire ?", answer: "L'Inde a 4 h 30 d'avance sur la Belgique en hiver et 3 h 30 en été." },
    { question: "Les congés de Noël sont-ils une bonne période ?", answer: "Oui, mais il fait frais le matin et le brouillard peut retarder les départs. Prévoyez des vêtements chauds." },
    { question: "Puis-je payer en euros ?", answer: "Les prix sont en roupies ; votre banque convertit." },
    { question: "Peut-on voyager à plusieurs familles ensemble ?", answer: "Oui, avec un Tempo Traveller de 12 ou 16 places ou plusieurs voitures ; le prix au kilomètre se partage." },
    { question: "Les enfants supportent-ils bien la route ?", answer: "Avec cinq à six heures maximum par jour et des pauses régulières, la plupart des enfants voyagent bien." },
    { question: "Peut-on prolonger vers Udaipur ?", answer: "Oui, en avion depuis Jaipur ou en deux jours de route ; le devis indique clairement le retour du véhicule." },
    { question: "Le Triangle d'or est-il faisable en une semaine ?", answer: "Oui, en huit jours avec un rythme adapté aux enfants, comme l'itinéraire proposé sur cette page." },
  ],
}
