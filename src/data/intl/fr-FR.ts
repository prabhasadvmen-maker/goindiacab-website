import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"
import { FR_RATES, FR_UI } from "./fr-rates"

export const frFR: InternationalPage = {
  locale: "fr-FR",
  code: "fr",
  country: "France",
  short: "France",
  flag: "🇫🇷",
  lang: "fr",
  inlineLinks: true,
  related: ["fr-BE", "fr-CH", "it-IT", "es-ES"],
  h1: "Voiture avec chauffeur",
  h1Tagline: "en Inde, depuis Delhi",
  h1Stacked: true,
  metaTitle: "Voiture avec chauffeur en Inde – Circuit Rajasthan au départ de Delhi",
  metaDescription:
    "Voyagez en Inde avec votre propre voiture et chauffeur : accueil à l'aéroport de Delhi, Taj Mahal, circuit au Rajasthan, Rishikesh. Prix fixes en roupies, berline dès ₹11/km.",
  metaDescriptionShort: "Circuit sur mesure au Rajasthan et en Inde du Nord avec chauffeur",
  primaryKeyword: "voiture avec chauffeur Inde",
  secondaryKeywords: ["chauffeur privé Inde", "circuit Rajasthan avec chauffeur", "transfert aéroport Delhi", "Delhi Agra en voiture"],
  intro:
    "Vous partez de Paris, Lyon ou Nice pour Delhi ? Réservez une voiture avec chauffeur pour l'arrivée, le Taj Mahal ou votre circuit au Rajasthan, avec un prix fixé par écrit avant le départ. Tarifs dans le moteur ci-dessus ou [par WhatsApp](" + WA + ").",
  ui: FR_UI,
  sections: [
    {
      kind: "intro",
      heading: "L'Inde du Nord à votre rythme",
      blocks: [
        p("Les voyageurs français aiment construire leur propre circuit : les palais et forteresses du **Rajasthan**, le **Taj Mahal**, la ville sainte de **Varanasi** au bord du Gange, et souvent quelques jours de yoga à **Rishikesh**. Pour choisir vos dates, commencez par [quand partir en Inde](/fr-fr/quand-partir-en-inde). Louer une voiture et conduire soi-même n'est pas une bonne idée : on roule à gauche, la circulation est dense et imprévisible, et l'on partage la route avec camions, tracteurs, vaches et rickshaws."),
        p("La solution la plus répandue est la **voiture avec chauffeur**. Vous choisissez l'itinéraire et les arrêts ; le chauffeur s'occupe de la route, des péages et de l'orientation. **Go India Cab** est une compagnie de taxis basée à Delhi. Nous fournissons le véhicule, le chauffeur et un devis écrit en roupies. Nous ne sommes pas une agence de voyages et ne réservons ni hôtels ni visites guidées."),
        p("Notre équipe parle anglais et hindi ; les chauffeurs parlent hindi et un anglais plus ou moins courant, rarement le français. Une application de traduction sur le téléphone est très utile."),
      ],
    },
    {
      kind: "why",
      heading: "Ce qui est inclus",
      blocks: [
        ul(
          "**Un véhicule rien que pour vous** – arrêts photo, thé chai ou détour quand vous voulez.",
          "**Devis détaillé** – kilomètres, indemnité du chauffeur, péages, stationnement et taxes des États sur des lignes séparées.",
          "**Accueil à l'aéroport** avec suivi du vol.",
          "**Le même chauffeur** pendant tout le circuit.",
          "**Bagages en sécurité** dans la voiture pendant les visites.",
          "**Assistance 24 h/24** par téléphone et WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Arrivée à Delhi",
      blocks: [
        p("Les vols depuis la France, directs ou avec escale dans le Golfe, arrivent au **Terminal 3 de l'aéroport international Indira Gandhi**. Beaucoup atterrissent la nuit ou tôt le matin. Indiquez-nous votre numéro de vol, le nombre de voyageurs et de bagages."),
        ol(
          "Passez l'immigration avec votre e-Visa (imprimé ou sur le téléphone) et récupérez vos bagages.",
          "Connectez-vous au Wi-Fi de l'aéroport et écrivez au chauffeur sur WhatsApp ; son numéro figure dans la confirmation.",
          "Retrouvez-le dans la zone de prise en charge devant le hall des arrivées.",
          "Comptez 30 à 60 minutes jusqu'aux hôtels du centre de Delhi."
        ),
        p("L'Inde a **4 h 30 d'avance sur la France en hiver** et 3 h 30 en été. Pour rejoindre Agra directement, voir [taxi de l'aéroport de Delhi à Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Circuit Rajasthan et Triangle d'or en 14 jours",
      blocks: [
        table(
          ["Jours", "Étape", "Route env."],
          [
            ["1–2", "Delhi", "en ville"],
            ["3", "Delhi → Agra", "230 km, ~4 h"],
            ["4", "Agra → Fatehpur Sikri → Jaipur", "240 km, ~5–6 h"],
            ["5–6", "Jaipur", "en ville"],
            ["7", "Jaipur → Pushkar", "145 km, ~3 h"],
            ["8–9", "Pushkar → Jodhpur", "190 km, ~4 h"],
            ["10–11", "Jodhpur → Jaisalmer", "~285 km, ~5–6 h"],
            ["12–13", "Jaisalmer → Jodhpur → Udaipur", "deux jours de route"],
            ["14", "Udaipur → vol pour Delhi", "—"],
          ],
          "Indicatif ; nous adaptons l'ordre à vos hôtels et à votre rythme."
        ),
        p("Le chauffeur vous accompagne tout au long du circuit. Son **indemnité journalière** couvre ses repas et son hébergement : vous n'avez rien à réserver pour lui, la plupart des hôtels du Rajasthan disposant de chambres pour chauffeurs. Si le circuit se termine à Udaipur, le retour du véhicule à Delhi est indiqué clairement dans le devis."),
        p("Pour des programmes de 7, 10 et 15 jours, avec le prix de chaque véhicule, lisez notre guide du [circuit au Rajasthan avec chauffeur](/fr-fr/circuit-rajasthan-avec-chauffeur). Vous avez moins d'une semaine ? Le [Triangle d'or en Inde](/fr-fr/triangle-d-or-inde) relie Delhi, Agra et Jaipur en trois à six jours."),
        p("Étapes détaillées : [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Jodhpur](/delhi-to-jodhpur-cab-service), [Delhi–Jaisalmer](/delhi-to-jaisalmer-cab-service), [Delhi–Udaipur](/delhi-to-udaipur-cab-service), [Delhi–Pushkar](/delhi-to-pushkar-cab-service)."),
        outstationRates(FR_RATES),
      ],
    },
    {
      kind: "city",
      heading: "Les incontournables",
      blocks: [
        h3("Delhi"),
        p("Le Vieux Delhi avec la Jama Masjid et Chandni Chowk, le Fort Rouge, le tombeau d'Humayun, le Qutub Minar et la Porte de l'Inde. Voir [taxi à Delhi](/cab-service-in-delhi)."),
        h3("Agra et le Taj Mahal"),
        p("Environ 230 km par l'autoroute Yamuna. **Le Taj Mahal est fermé le vendredi.** Les étrangers paient ₹1 100, plus ₹200 pour entrer dans le mausolée principal. Programme dans le [guide de l'excursion d'une journée à Agra](/delhi-to-agra-one-day-trip-guide), ou avec Jaipur dans notre page [Delhi, Agra et Jaipur](/fr-fr/triangle-d-or-inde)."),
        h3("Varanasi"),
        p("Environ 820 km de Delhi : la plupart des voyageurs prennent l'avion puis une voiture sur place pour les ghats et Sarnath. Voir [taxi à Varanasi](/popular-routes/cab-service-in-varanasi)."),
        h3("Rishikesh et Haridwar"),
        p("Yoga, ashrams et cérémonie du Ganga Aarti, à environ 240 km au nord ; voir [Delhi–Rishikesh](/delhi-to-rishikesh-cab)."),
        h3("Vrindavan et Mathura"),
        p("Les temples de Krishna, à 160–180 km de Delhi, faciles à combiner avec Agra ; voir [Delhi–Vrindavan](/delhi-to-vrindavan-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "La route en Inde : à quoi s'attendre",
      blocks: [
        p("L'**autoroute Yamuna** vers Agra est large et rapide. La **NH-48** vers Jaipur est chargée de camions et souvent en travaux. Au Rajasthan, les routes secondaires sont plus étroites et traversent des villages. Hors autoroute, comptez une moyenne de 50 à 60 km/h, pauses comprises."),
        p("Le plus lent est souvent d'entrer et de sortir des grandes villes : quitter Delhi avant 7 h fait gagner une heure. Nous évitons autant que possible la route de nuit (camions, éclairage faible, brouillard en décembre et janvier) et planifions les étapes pour arriver à l'hôtel de jour."),
      ],
    },
    {
      kind: "other",
      heading: "Saisons et fêtes",
      blocks: [
        ul(
          "**Octobre–mars :** meilleure période pour les plaines et le Rajasthan ; décembre et janvier frais, brouillard le matin, nuits à 5–8 °C.",
          "**Avril–juin :** très chaud, souvent plus de 40 °C ; partez plutôt en montagne.",
          "**Juillet–septembre :** mousson, paysages verts, risques de glissements de terrain en montagne.",
          "**Diwali (octobre ou novembre) :** villes illuminées, hôtels complets.",
          "**Foire de Pushkar (généralement novembre) :** très photogénique, à réserver tôt.",
          "**Holi (février ou mars) :** fête des couleurs ; portez des vêtements sans valeur."
        ),
        p("Températures mois par mois, dates des fêtes 2027 et budget pour deux ou trois semaines : voir [climat, mousson et prix d'un voyage en Inde](/fr-fr/quand-partir-en-inde)."),
      ],
    },
    {
      kind: "other",
      heading: "Choisir son véhicule",
      blocks: [
        ul(
          "**Berline (Dzire ou Etios) :** deux voyageurs avec deux grandes valises ; la plus économique.",
          "**Ertiga ou Carens :** jusqu'à 6 personnes, ou 4 avec beaucoup de bagages.",
          "**Innova Crysta :** la plus confortable pour les longues étapes ; voir [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller :** 9 à 26 places pour les groupes ; voir [location de Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("Les sièges enfants ne sont pas fournis dans les taxis indiens ; apportez un rehausseur si besoin et signalez-le à la réservation."),
      ],
    },
    {
      kind: "other",
      heading: "Tarifs et paiement",
      blocks: [
        p("Tous les prix sont en **roupies indiennes (₹)** ; votre banque convertit en euros lors d'un paiement par carte. **Inclus :** véhicule, carburant, chauffeur et kilomètres prévus. **En sus :** indemnité du chauffeur sur plusieurs jours, péages, stationnement, taxes d'entrée des États, supplément de nuit et GST, sauf mention contraire. Exemple de péages : [péages Delhi–Agra](/delhi-to-agra-toll-charges)."),
        localRates(FR_RATES),
        p("Un petit acompte confirme la réservation ; le solde se règle comme indiqué dans la confirmation. La page de réservation affiche les moyens de paiement disponibles ; si votre carte est refusée, écrivez-nous sur [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Conseils pratiques",
      blocks: [
        ul(
          "**Visa :** les Français ont besoin d'un visa ; demandez l'e-Visa uniquement sur le portail officiel indianvisaonline.gov.in et vérifiez les règles en vigueur.",
          "**Pourboire :** non obligatoire ; à la fin d'un circuit, beaucoup de voyageurs laissent un pourboire au chauffeur s'ils sont satisfaits.",
          "**Eau :** uniquement en bouteille ou filtrée.",
          "**Tenue :** épaules et genoux couverts dans les temples, mosquées et gurdwaras ; on se déchausse à l'entrée.",
          "**Guides :** le chauffeur n'est pas guide ; des guides agréés sont disponibles à l'entrée des monuments.",
          "**Espèces :** prévoyez des roupies pour les petits achats."
        ),
        p("Prix officiels, documents, délais, e-Arrival Card et déclaration de santé sont expliqués dans notre guide du [visa Inde pour les Français](/fr-fr/visa-inde-pour-francais)."),
      ],
    },
    {
      kind: "other",
      heading: "Comment réserver",
      blocks: [
        ol(
          "Indiquez le lieu de prise en charge, la destination et la date dans le moteur ci-dessus, ou envoyez tout le circuit sur WhatsApp.",
          "Choisissez le véhicule et vérifiez le détail du prix.",
          "Confirmez avec l'acompte.",
          "Recevez le nom, le téléphone du chauffeur et l'immatriculation avant le départ."
        ),
        p("Plus d'informations sur la [page des voyageurs internationaux](/international-cab-service). Voir aussi les pages [Belgique](/fr-be/private-car-with-driver-delhi-india) et [Suisse romande](/fr-ch/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Varanasi et Rishikesh : prolonger le circuit",
      blocks: [
        p("Beaucoup de voyageurs français terminent leur circuit par une étape plus spirituelle. Pour **Varanasi**, le plus simple est de prendre un vol intérieur depuis Delhi, Jaipur ou Udaipur selon les liaisons du moment, puis une voiture sur place pour les ghats, la promenade en barque à l'aube et Sarnath. Pour **Rishikesh**, à environ 240 km de Delhi, la voiture reste la meilleure option : comptez six à sept heures de route, avec un arrêt possible à [Haridwar](/delhi-to-haridwar-cab-service) pour la cérémonie du soir."),
        p("Les cours de yoga et les ashrams se réservent directement ; nous nous occupons uniquement du trajet. Dans ces villes saintes, la viande et l'alcool sont limités. L'itinéraire complet de Delhi à Varanasi, avec Agra et Khajuraho, se trouve dans notre [circuit en Inde du Nord](/fr-fr/circuit-inde-du-nord)."),
      ],
    },
    {
      kind: "other",
      heading: "Combiner voiture et train",
      blocks: [
        p("Certains préfèrent un trajet en train pour l'expérience : un train rapide entre Delhi et Agra, ou un train de nuit vers Varanasi. Nous vous déposons à la gare et vous attendons à l'arrivée, ou le chauffeur part en avance avec les bagages. Les billets de train se réservent par les canaux officiels des chemins de fer indiens."),
      ],
    },
    {
      kind: "book",
      heading: "Demandez votre voiture avec chauffeur",
      blocks: [
        p("Envoyez-nous vos dates et les lieux que vous souhaitez voir. Nous répondons avec un devis écrit en roupies et une proposition d'itinéraire jour par jour, modifiable à volonté."),
      ],
    },
  ],
  faqs: [
    { question: "Combien coûte une voiture avec chauffeur en Inde ?", answer: "Hors ville : berline ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, plus indemnité du chauffeur, péages et taxes en sus. Une journée à Delhi (8 h, 80 km) à partir de ₹2 000 en berline." },
    { question: "Où dort le chauffeur pendant le circuit ?", answer: "Son indemnité journalière couvre repas et hébergement ; beaucoup d'hôtels ont des chambres pour chauffeurs." },
    { question: "Le chauffeur parle-t-il français ?", answer: "Rarement. Les chauffeurs parlent hindi et un anglais plus ou moins courant ; notre équipe travaille en anglais et en hindi." },
    { question: "Le Taj Mahal est-il ouvert le vendredi ?", answer: "Non, il est fermé aux visiteurs le vendredi." },
    { question: "Puis-je payer en euros ?", answer: "Les prix sont en roupies ; votre banque convertit lors d'un paiement par carte." },
    { question: "Puis-je terminer le circuit à Udaipur ?", answer: "Oui. Le retour du véhicule à Delhi figure clairement dans le devis." },
    { question: "Quel est le décalage horaire avec la France ?", answer: "L'Inde a 4 h 30 d'avance en hiver et 3 h 30 en été." },
    { question: "Faut-il un permis international ?", answer: "Non, c'est le chauffeur qui conduit. Il vous faut seulement passeport et visa." },
    { question: "Quelle est la meilleure saison pour le Rajasthan ?", answer: "D'octobre à mars." },
    { question: "Peut-on aller à Varanasi en voiture ?", answer: "C'est possible en deux jours (environ 820 km), mais la plupart des voyageurs prennent un vol intérieur puis une voiture sur place." },
    { question: "Le chauffeur nous emmène-t-il dans des boutiques ?", answer: "Seulement si vous le demandez. Vous décidez des arrêts ; dites-lui simplement si vous ne souhaitez pas faire de shopping." },
    { question: "Combien de temps faut-il pour le Triangle d'or ?", answer: "Cinq à sept jours suffisent pour Delhi, Agra et Jaipur. Comptez deux semaines pour ajouter Jodhpur, Jaisalmer et Udaipur." },
    { question: "Peut-on avoir des sièges enfants ?", answer: "Ils ne sont pas fournis dans les taxis indiens. Apportez un rehausseur et signalez-le à la réservation." },
  ],
}
