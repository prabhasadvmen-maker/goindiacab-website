import type { InternationalPage } from "@/src/data/internationalPages"
import { fleetTable } from "./fleet"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"
import { FR_RATES, FR_UI } from "./fr-rates"

export const frCH: InternationalPage = {
  locale: "fr-CH",
  code: "ch-fr",
  country: "Suisse romande",
  short: "Suisse",
  flag: "🇨🇭",
  lang: "fr",
  inlineLinks: true,
  related: ["de-CH", "it-CH", "fr-FR", "fr-BE"],
  h1: "Chauffeur privé en Inde",
  h1Tagline: "Taxi de Delhi à Dharamsala",
  h1Stacked: true,
  metaTitle: "Taxi avec chauffeur en Inde 2027 : Delhi et Dharamsala",
  metaDescription: "Taxi avec chauffeur en Inde 2027 pour la Suisse romande : de Delhi à Dharamsala, Rishikesh et Agra. Liste des véhicules, prix par jour en francs.",
  metaDescriptionShort: "Dharamsala, Rishikesh et déplacements professionnels avec chauffeur",
  primaryKeyword: "voiture avec chauffeur Inde",
  secondaryKeywords: ["Delhi Dharamsala en voiture", "retraite yoga Rishikesh", "transfert aéroport Delhi", "chauffeur Delhi"],
  intro:
    "Vous partez de Genève pour Delhi, pour une retraite, une mission ou des vacances ? Réservez une voiture avec chauffeur vers Dharamsala, Rishikesh ou le Taj Mahal, au prix fixé par écrit. Tarifs ci-dessus ou [par WhatsApp](" + WA + ").",
  ui: FR_UI,
  sections: [
    {
      kind: "intro",
      heading: "De la Suisse romande à l'Inde du Nord",
      blocks: [
        p("La Suisse accueille l'une des plus anciennes communautés tibétaines d'Europe, et beaucoup de Romands connaissent le bouddhisme tibétain, la méditation ou le yoga avant même leur premier voyage en Inde. Il n'est donc pas surprenant que deux destinations reviennent souvent dans leurs projets : **McLeod Ganj**, au-dessus de Dharamsala, siège de l'administration tibétaine en exil, et **Rishikesh**, au bord du Gange. Genève, ville d'organisations internationales, envoie aussi de nombreux professionnels en mission à Delhi."),
        p("Ces trajets demandent de longues heures de route, souvent en montagne. Une **voiture avec chauffeur** réservée à l'avance est la façon la plus sereine de les faire. **Go India Cab** est une compagnie de taxis basée à Delhi : véhicule, chauffeur et devis écrit en roupies. Nous ne réservons ni monastères, ni retraites, ni hôtels. Notre équipe parle anglais et hindi ; les chauffeurs parlent hindi et un anglais variable."),
      ],
    },
    {
      kind: "other",
      heading: "Taxi avec chauffeur en Inde : tarifs 2027 en francs",
      blocks: [
        p("**Go India Cab est une compagnie de taxis de Delhi.** Le même chauffeur peut vous conduire de l'aéroport à Dharamsala, puis à Rishikesh, sans changer de voiture."),
        fleetTable("fr", [7, 12], "Tarifs 2027 par véhicule : 250 km par jour et ₹500 pour le chauffeur compris. Change indicatif : 1 CHF = ₹108. Péages, parking, taxes et GST en plus."),
        p("À deux dans une berline, comptez environ 15 francs par personne et par jour, hors péages et taxes. Pour la montagne, l'Innova Crysta reste notre premier choix."),
      ],
    },
    {
      kind: "why",
      heading: "Nos engagements",
      blocks: [
        ul(
          "**Véhicule privé** pour vous seul ou votre groupe.",
          "**Devis écrit** : kilomètres, indemnité du chauffeur, péages, taxes des États.",
          "**Chauffeurs habitués aux routes de montagne** vers l'Himachal et l'Uttarakhand.",
          "**Accueil à l'aéroport** avec suivi du vol.",
          "**Attente incluse** dans les forfaits à l'heure pour vos rendez-vous.",
          "**Assistance 24 h/24** par téléphone et WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arrivée à Delhi",
      blocks: [
        p("Les vols depuis Genève arrivent avec escale au **Terminal 3 de l'aéroport Indira Gandhi**. L'Inde a **4 h 30 d'avance sur la Suisse en hiver** et 3 h 30 en été. Après un vol de nuit, nous conseillons une nuit à Delhi avant de partir vers les montagnes."),
        p("Pour une première nuit pratique, les hôtels d'Aerocity sont à 10–15 minutes du terminal ; le départ vers Dharamsala ou Rishikesh peut se faire tôt le lendemain."),
      ],
    },
    {
      kind: "other",
      heading: "McLeod Ganj et Dharamsala",
      blocks: [
        p("[McLeod Ganj](/delhi-to-mcleodganj-cab) se trouve à environ 480 km de Delhi, soit 10 à 12 heures de route par Chandigarh ou par Pathankot, avec une dernière partie en montagne. Beaucoup de voyageurs s'arrêtent une nuit en chemin, par exemple à Chandigarh. Voir aussi [Delhi–Dharamsala](/delhi-to-dharamshala-cab-service)."),
        ul(
          "**Tsuglagkhang**, le temple principal, et le musée du Tibet.",
          "**Bhagsu** et sa cascade, **Dharamkot** pour les cours de méditation et de yoga.",
          "**Triund**, randonnée à la journée avec vue sur la chaîne du Dhauladhar.",
          "**Norbulingka**, institut de préservation de l'art tibétain, près de Dharamsala."
        ),
        p("Les enseignements publics, quand ils ont lieu, attirent beaucoup de monde : réservez hébergement et transport longtemps à l'avance. Pendant la mousson (juillet–septembre), la route peut être coupée par des glissements de terrain ; gardez des jours de marge."),
      ],
    },
    {
      kind: "other",
      heading: "Rishikesh : yoga et ayurveda",
      blocks: [
        p("[Rishikesh](/delhi-to-rishikesh-cab) est à environ 240 km de Delhi, 6 à 7 heures de route par Meerut et Roorkee. Les ashrams et écoles se trouvent autour de Laxman Jhula, Ram Jhula et Tapovan ; certaines zones sont piétonnes et la voiture s'arrête au parking le plus proche. [Haridwar](/delhi-to-haridwar-cab-service), 25 km avant, accueille chaque soir la cérémonie du Ganga Aarti."),
        p("Les villes saintes de Rishikesh et Haridwar limitent viande et alcool. Pendant la Kanwar Yatra (généralement en juillet), la route Delhi–Haridwar est en partie fermée ; évitez ces dates si possible."),
      ],
    },
    {
      kind: "outstation",
      heading: "Distances et tarifs",
      blocks: [
        table(
          ["Depuis Delhi", "Distance env.", "Durée"],
          [
            ["Rishikesh", "240 km", "6–7 h"],
            ["Agra", "230 km", "3,5–4,5 h"],
            ["Chandigarh", "250 km", "4–5 h"],
            ["McLeod Ganj", "480 km", "10–12 h"],
            ["Shimla", "350 km", "7–9 h"],
          ],
          "Indicatif ; la montagne ralentit fortement la moyenne."
        ),
        p("Pour les routes de montagne, nous recommandons l'**Innova Crysta**, plus stable et confortable qu'une berline dans les virages ; voir [Innova Crysta](/delhi-to-agra-innova-crysta-taxi)."),
        outstationRates(FR_RATES),
      ],
    },
    {
      kind: "corporate",
      heading: "Missions professionnelles à Delhi",
      blocks: [
        p("Les ministères, ambassades et bureaux d'organisations se concentrent dans le centre de Delhi (Chanakyapuri, Lodhi Road, Connaught Place), tandis que beaucoup d'entreprises sont à Gurgaon ou Noida. Avec un **forfait à l'heure**, le chauffeur attend entre les rendez-vous. Voir [taxi à Gurgaon](/taxi-service-in-gurgaon)."),
        localRates(FR_RATES),
        p("Si vous avez besoin d'une facture pour votre employeur, indiquez les coordonnées lors de la réservation ; nous vous dirons quel document nous pouvons fournir."),
      ],
    },
    {
      kind: "city",
      heading: "Si vous avez un jour de plus",
      blocks: [
        h3("Le Taj Mahal"),
        p("Environ 230 km de Delhi. **Fermé le vendredi.** Entrée ₹1 100 pour les étrangers, plus ₹200 pour le mausolée. Aller-retour possible dans la journée ; voir [Agra aller-retour le même jour](/delhi-to-agra-same-day-return-taxi)."),
        h3("Delhi"),
        p("Le tombeau d'Humayun, les jardins Lodhi, le Qutub Minar et le Vieux Delhi ; voir [taxi à Delhi](/cab-service-in-delhi)."),
        h3("Jaipur"),
        p("Environ 280 km ; voir [Delhi–Jaipur](/delhi-to-jaipur-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "Tarifs et paiement",
      blocks: [
        p("Prix en **roupies indiennes** ; votre banque convertit en francs suisses. **Inclus :** véhicule, carburant, chauffeur, kilomètres prévus. **En sus :** indemnité du chauffeur, péages, stationnement, taxes d'entrée des États (Himachal Pradesh et Uttarakhand ont les leurs), supplément de nuit et GST, sauf mention contraire."),
        p("Pour bloquer la date, versez un acompte modeste ; le reste est payé selon les modalités de votre confirmation. Les moyens de paiement acceptés apparaissent sur la page de réservation. Carte suisse refusée ? Contactez notre équipe par [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Conseils pratiques",
      blocks: [
        ul(
          "**Visa :** les Suisses ont besoin d'un visa ; e-Visa uniquement via indianvisaonline.gov.in. Prix et étapes : [visa Inde pour les Suisses](/fr-ch/visa-inde-suisse).",
          "**Altitude :** McLeod Ganj est vers 1 800–2 000 m ; montez progressivement si vous continuez plus haut.",
          "**Mal des transports :** routes très sinueuses ; prévoyez des comprimés et demandez des pauses.",
          "**Saisons :** plaines d'octobre à mars ; montagne de mars à juin et de septembre à novembre.",
          "**Assurance :** vérifiez la couverture pour la randonnée en altitude.",
          "**Pourboire :** facultatif ; courant à la fin d'un long trajet."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Réserver",
      blocks: [
        ol(
          "Saisissez départ, destination et date ci-dessus, ou envoyez votre programme sur WhatsApp.",
          "Choisissez le véhicule et vérifiez le devis.",
          "Confirmez avec l'acompte.",
          "Recevez les coordonnées du chauffeur avant le départ."
        ),
        p("Plus d'informations sur la [page des voyageurs internationaux](/international-cab-service) ; en allemand, voir la [page Suisse](/de-ch/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Une retraite de méditation : organiser le transport",
      blocks: [
        p("Beaucoup de voyageurs romands partent pour une retraite de dix jours ou plus, à McLeod Ganj, à Rishikesh ou ailleurs. Le transport se fait alors en deux temps : l'aller depuis Delhi, puis le retour à une date fixe. Réservez les deux trajets dès le départ, avec l'adresse exacte du centre ; nous confirmons le retour quelques jours avant."),
        ul(
          "Certains centres demandent de rendre son téléphone : notez le numéro de notre équipe sur papier.",
          "Les centres situés en hauteur ne sont pas toujours accessibles en voiture ; le chauffeur vous dépose au plus près.",
          "Si votre retraite se termine tôt le matin, nous planifions le trajet pour arriver à Delhi de jour.",
          "Si vous prenez l'avion depuis Kangra (Gaggal) ou Dehradun, un simple transfert vers l'aéroport suffit."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Itinéraire de 12 jours : Delhi, Dharamsala et Rishikesh",
      blocks: [
        ol(
          "Jour 1 – Arrivée à Delhi.",
          "Jour 2 – Delhi → Chandigarh, visite de la ville de Le Corbusier.",
          "Jour 3 – Chandigarh → McLeod Ganj.",
          "Jours 4–6 – McLeod Ganj : temples, Norbulingka, randonnée vers Triund.",
          "Jour 7 – McLeod Ganj → Chandigarh.",
          "Jour 8 – Chandigarh → Rishikesh.",
          "Jours 9–10 – Rishikesh et Haridwar.",
          "Jour 11 – Rishikesh → Delhi.",
          "Jour 12 – Départ."
        ),
        p("Le chauffeur peut rester avec vous tout le séjour ou vous déposer puis revenir vous chercher. Comparez les deux options dans le devis : pour un séjour long sur place, deux transferts séparés coûtent souvent moins cher."),
      ],
    },
    {
      kind: "other",
      heading: "Chandigarh pour les amateurs d'architecture",
      blocks: [
        p("À mi-chemin vers la montagne, [Chandigarh](/delhi-to-chandigarh-cab) a été conçue par Le Corbusier, architecte né à La Chaux-de-Fonds. Le Complexe du Capitole est inscrit au patrimoine mondial de l'UNESCO avec d'autres œuvres de l'architecte. Le Rock Garden de Nek Chand, fait de matériaux recyclés, plaît aussi beaucoup. Une nuit sur place coupe agréablement la route vers Dharamsala ou Shimla."),
      ],
    },
    {
      kind: "other",
      heading: "La route vers la montagne",
      blocks: [
        p("Jusqu'à Chandigarh, la **NH-44** est une large route à quatre voies, chargée mais rapide. Ensuite, la route vers Dharamsala devient sinueuse ; bus et camions arrivent en sens inverse dans les virages, et les conducteurs klaxonnent pour s'annoncer. Comptez 25 à 35 km/h de moyenne en montagne. Nous évitons la route de nuit et ajustons le programme si la pluie provoque des glissements de terrain."),
      ],
    },
    {
      kind: "book",
      heading: "Demandez votre devis",
      blocks: [
        p("Indiquez-nous vos dates, votre destination et le nombre de voyageurs. Nous répondons avec un devis écrit en roupies et un plan de route réaliste."),
      ],
    },
  ],
  faqs: [
    { question: "Combien de temps de Delhi à McLeod Ganj ?", answer: "Environ 480 km, 10 à 12 heures. Beaucoup s'arrêtent une nuit à Chandigarh." },
    { question: "Quelle voiture pour la montagne ?", answer: "L'Innova Crysta, plus stable et confortable sur les routes sinueuses." },
    { question: "Organisez-vous des retraites ou des enseignements ?", answer: "Non. Nous assurons uniquement le transport ; réservez retraites et hébergements directement." },
    { question: "Le chauffeur attend-il pendant mes rendez-vous ?", answer: "Oui, avec un forfait de 8 h/80 km ou 10 h/100 km." },
    { question: "Combien coûte une voiture avec chauffeur ?", answer: "Berline ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km hors ville ; une journée à Delhi dès ₹2 000." },
    { question: "La route est-elle ouverte pendant la mousson ?", answer: "Généralement, mais des glissements de terrain peuvent la couper ; prévoyez des jours de marge de juillet à septembre." },
    { question: "Quel est le décalage horaire ?", answer: "L'Inde a 4 h 30 d'avance sur la Suisse en hiver et 3 h 30 en été." },
    { question: "Le Taj Mahal est-il ouvert le vendredi ?", answer: "Non, il est fermé le vendredi." },
    { question: "Puis-je payer en francs suisses ?", answer: "Les prix sont en roupies ; votre banque convertit." },
    { question: "Peut-on visiter Chandigarh en chemin ?", answer: "Oui, la ville de Le Corbusier est sur la route de Dharamsala et Shimla ; une nuit sur place coupe agréablement le trajet." },
    { question: "Pouvez-vous me reprendre à la fin d'une retraite ?", answer: "Oui. Réservez l'aller et le retour dès le départ ; nous confirmons le retour quelques jours avant." },
    { question: "Où dort le chauffeur pendant le séjour ?", answer: "Son indemnité journalière couvre repas et hébergement ; vous n'avez rien à réserver pour lui." },
    { question: "Peut-on voler depuis Dharamsala ?", answer: "Oui, l'aéroport de Kangra (Gaggal) est proche ; nous assurons le transfert vers l'aéroport." },
    { question: "La Kanwar Yatra bloque-t-elle la route de Rishikesh ?", answer: "Pendant cette période (généralement en juillet), la route Delhi–Haridwar est en partie fermée ; évitez ces dates si possible." },
    { question: "Peut-on voir Shimla au cours du même voyage ?", answer: "Oui, Shimla est à environ 350 km de Delhi et peut se combiner avec Chandigarh avant ou après Dharamsala." },
  ],
}
