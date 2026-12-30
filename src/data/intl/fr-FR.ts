import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ol, table, localRates, outstationRates, WA } from "./helpers"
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
  metaTitle: "Voiture avec chauffeur en Inde : prix et circuits",
  metaDescription:
    "Voiture avec chauffeur en Inde : Rajasthan, Taj Mahal et Inde du Nord au départ de Delhi. Berline dès ₹11/km, prix en euros, circuits, visa et saison.",
  metaDescriptionShort: "Circuit sur mesure au Rajasthan et en Inde du Nord avec chauffeur",
  primaryKeyword: "voiture avec chauffeur Inde",
  secondaryKeywords: ["chauffeur privé Inde", "circuit Rajasthan avec chauffeur", "transfert aéroport Delhi", "Delhi Agra en voiture"],
  intro:
    "Une **voiture avec chauffeur en Inde** coûte à partir de **₹11 par kilomètre**, et vous n'avez jamais à prendre le volant. Réservez-la pour l'arrivée, le Taj Mahal ou votre circuit au Rajasthan, avec un prix fixé par écrit avant le départ. Tarifs dans le moteur ci-dessus ou [par WhatsApp](" + WA + ").",
  ui: FR_UI,
  sections: [
    {
      kind: "intro",
      heading: "Voyage en Inde sur mesure : l'Inde du Nord à votre rythme",
      blocks: [
        p("Les voyageurs français aiment construire leur propre circuit : les palais et forteresses du **Rajasthan**, le **Taj Mahal**, la ville sainte de **Varanasi** au bord du Gange, et souvent quelques jours de yoga à **Rishikesh**. Pour choisir vos dates, commencez par [quand partir en Inde](/fr-fr/quand-partir-en-inde). Louer une voiture et conduire soi-même n'est pas une bonne idée : on roule à gauche, la circulation est dense et imprévisible, et l'on partage la route avec camions, tracteurs, vaches et rickshaws."),
        p("La solution la plus répandue est la **voiture avec chauffeur**. Vous choisissez l'itinéraire et les arrêts ; le chauffeur s'occupe de la route, des péages et de l'orientation. **Go India Cab** est une compagnie de taxis basée à Delhi. Nous fournissons le véhicule, le chauffeur et un devis écrit en roupies. Nous ne sommes pas une agence de voyages et ne réservons ni hôtels ni visites guidées."),
        p("Notre équipe parle anglais et hindi ; les chauffeurs parlent hindi et un anglais plus ou moins courant, rarement le français. Une application de traduction sur le téléphone est très utile."),
      ],
    },
    {
      kind: "why",
      heading: "Voiture avec chauffeur : ce qui est inclus",
      blocks: [
        ol(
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
      heading: "Aéroport de Delhi : accueil et transfert",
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
      kind: "other",
      heading: "Prix d'une voiture avec chauffeur en Inde",
      blocks: [
        p("Le **prix d'une voiture avec chauffeur en Inde** est d'environ **₹3 250 par jour en berline, soit 33 €**. Ce montant couvre 250 km à ₹11, le carburant et l'indemnité du chauffeur, ₹500 par jour. Les péages, le stationnement, les taxes des États et la GST figurent à part."),
        table(["Véhicule","Voyageurs","Par jour","7 jours","15 jours"], [["Berline","1 à 3","₹3 250 (33 €)","₹22 750 (228 €)","₹48 750 (489 €)"],["Ertiga","3 à 5","₹4 000 (40 €)","₹28 000 (281 €)","₹60 000 (602 €)"],["Innova Crysta","4 à 6","₹4 500 (45 €)","₹31 500 (316 €)","₹67 500 (677 €)"],["Tempo Traveller, 12 places","7 à 11","₹6 000 (60 €)","₹42 000 (421 €)","₹90 000 (902 €)"]], "Prix par véhicule, avec un minimum de 250 km par jour. Conversion à environ ₹99,75 pour 1 € ; le taux change chaque jour."),
        p("Le tarif s'entend **par voiture**. À quatre dans une Innova Crysta, quinze jours de route représentent environ 169 € par personne. C'est souvent moins que le vol intérieur et les taxis que l'on prendrait à la place."),
      ],
    },
    {
      kind: "other",
      heading: "Chauffeur privé, train ou agence : que choisir en Inde ?",
      blocks: [
        p("Il n'y a pas de réponse unique. Tout dépend du nombre de personnes et du goût pour l'organisation."),
        table(["Solution","Points forts","Limites"], [["Chauffeur privé","Porte à porte, arrêts libres, bagages dans le coffre","Cher pour une personne seule"],["Train","Rapide entre grandes villes, belle expérience","Billets à prendre tôt, taxis à chaque gare"],["Circuit d'agence","Hôtels, guide francophone et repas réunis","Programme fixe, prix par personne"],["Location sans chauffeur","Liberté en théorie","Conduite à gauche, trafic très dense"]], "Comparaison pour un voyage touristique dans le Nord."),
        p("Beaucoup de voyageurs mélangent les formules : une voiture pour le Rajasthan, un train pour le plaisir, un vol pour Varanasi. Un **chauffeur privé en Inde** est surtout utile là où les sites sont éloignés les uns des autres."),
      ],
    },
    {
      kind: "other",
      heading: "Circuit en Inde : 10 jours, 15 jours ou 3 semaines ?",
      blocks: [
        p("Pour un **circuit en Inde de 15 jours**, choisissez une seule région. Pour trois semaines, deux régions sont possibles."),
        table(["Durée","Itinéraire conseillé","Idéal pour"], [["5 à 6 jours","Delhi, Agra, Jaipur","Un premier contact"],["10 jours","Triangle d'or, Jodhpur et Udaipur","Palais et vieilles villes"],["15 jours","Rajasthan complet avec Jaisalmer","Désert et longues routes"],["15 jours","Agra, Khajuraho, Varanasi et Rishikesh","Temples et Gange"],["3 semaines","Rajasthan puis Varanasi en avion","Prendre son temps"]], "Jours pleins sur place, sans les vols depuis la France."),
        p("Un **circuit au Rajasthan de 10 jours** laisse de côté Jaisalmer, trop éloignée. Vouloir tout voir coûte des heures de route et peu de souvenirs. Le détail jour par jour se trouve dans nos guides du [Rajasthan avec chauffeur](/fr-fr/circuit-rajasthan-avec-chauffeur) et du [circuit en Inde du Nord](/fr-fr/circuit-inde-du-nord)."),
      ],
    },
    {
      kind: "other",
      heading: "Triangle d'or en Inde : cinq jours, trois villes",
      blocks: [
        p("Le **Triangle d'or en Inde** relie Delhi, Agra et Jaipur. C'est la meilleure introduction au pays, car les étapes restent raisonnables."),
        ol("**Jour 1, Delhi :** tombeau d'Humayun, Porte de l'Inde et premier dîner.", "**Jour 2, Delhi puis Agra :** la vieille ville le matin, la route l'après-midi.", "**Jour 3, Agra puis Jaipur :** Taj Mahal au lever du soleil, arrêt à Fatehpur Sikri.", "**Jour 4, Jaipur :** fort d'Amber à l'ouverture, City Palace et Hawa Mahal.", "**Jour 5, retour à Delhi :** environ 280 km, avec un vol en soirée."),
        p("Évitez de placer le troisième jour un **vendredi**, jour de fermeture du Taj Mahal. En berline, comptez ₹16 250 pour cinq jours, soit 163 €, avant péages et taxes."),
      ],
    },
    {
      kind: "other",
      heading: "Taj Mahal : prix du billet et excursion depuis Delhi",
      blocks: [
        p("Le **prix du Taj Mahal** pour un visiteur français est de ₹1 100, plus ₹200 pour entrer dans le mausolée. Cela fait environ 13 €. Gardez votre passeport avec vous et achetez le billet sur le site officiel des monuments."),
        p("Si votre temps est compté, l'aller-retour depuis Delhi dans la journée coûte **₹5 311 en berline**, péages non compris. Il faut près de quatre heures de route dans chaque sens. Partez tôt : la lumière est plus douce, la file est plus courte et vous rentrez avant la nuit."),
      ],
    },
    {
      kind: "other",
      heading: "Voyage organisé en Inde : groupe, petit groupe ou privé ?",
      blocks: [
        p("Un **voyage organisé en Inde** rassure pour un premier départ. Avant de signer, regardez surtout le nombre d'heures passées dans le car et le temps prévu devant chaque monument."),
        ol("**Voyage en groupe :** un accompagnateur, des dates fixes et des rencontres.", "**Petit groupe :** plus souple, mais le programme reste commun.", "**Voyage privé :** votre famille ou vos amis seulement, avec vos horaires.", "**Association ou comité :** un Tempo Traveller de 12 à 26 places selon le nombre de personnes.", "**Voyageur seul :** le groupe revient en général moins cher qu'une voiture privée."),
        p("Nous n'organisons pas de départs groupés et ne fournissons pas d'accompagnateur francophone. Notre métier est la route : un véhicule, un chauffeur et un prix écrit pour votre groupe déjà constitué."),
      ],
    },
    {
      kind: "other",
      heading: "Visa Inde pour les Français : prix et e-Arrival Card",
      blocks: [
        p("Un **visa pour l'Inde** est obligatoire. Pour des vacances, l'**e-Visa** se demande en ligne, sans passer par un consulat."),
        table(["Visa touristique","Tarif officiel","Pour quel voyage ?"], [["30 jours, arrivée de juillet à mars","25 $ US","Un circuit de deux ou trois semaines"],["30 jours, arrivée d'avril à juin","10 $ US","Un séjour en montagne"],["1 an","40 $ US","Deux voyages, ou plus de marge"],["5 ans","200 $ US","Des visites régulières"]], "Liste publiée sur indianvisaonline.gov.in, vérifiée le 29 décembre 2026. Des frais de paiement s'ajoutent."),
        p("Déposez la demande deux à trois semaines avant le vol. Peu avant le départ, remplissez aussi l'**e-Arrival Card**, qui est gratuite. Les étapes et les erreurs fréquentes sont expliquées dans notre guide du [visa Inde pour Français](/fr-fr/visa-inde-pour-francais)."),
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
      heading: "Que voir en Inde du Nord : les incontournables",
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
      heading: "Voyage au Rajasthan : quelles villes choisir ?",
      blocks: [
        p("Un **voyage au Rajasthan** réussi tient au choix des étapes plutôt qu'à leur nombre."),
        ol("**Jaipur :** le fort d'Amber, les palais roses et les ateliers d'impression au bloc.", "**Pushkar :** un lac sacré, des terrasses et une vraie pause entre deux trajets.", "**Jodhpur :** les maisons bleues au pied de la forteresse de Mehrangarh.", "**Jaisalmer :** le grès doré et les dunes, à réserver aux séjours de deux semaines.", "**Udaipur :** les lacs et les palais, une belle ville pour finir.", "**Ranakpur :** un temple jaïn en marbre, sur la route entre Jodhpur et Udaipur."),
        p("Passez au moins deux nuits dans une ville sur deux. Vous défaites la valise, vous revoyez une place à une autre heure, et le voyage cesse d'être une suite de départs."),
      ],
    },
    {
      kind: "other",
      heading: "Hôtels et repas pendant un circuit en Inde",
      blocks: [
        p("Choisissez des hôtels accessibles en voiture ou proches d'un parking. Dans les vieilles villes, une haveli peut se trouver au bout d'une ruelle ; un rickshaw prend alors le relais avec les bagages. Regardez les avis récents, en particulier sur le bruit et l'eau chaude."),
        p("Pour les repas, préférez un plat préparé devant vous dans une adresse bien remplie. Demandez « less spicy » si vous n'aimez pas le piment. À Rishikesh et à Pushkar, beaucoup de restaurants ne servent ni viande ni alcool."),
        p("Dans la voiture, gardez de l'eau, des fruits à éplucher et des sachets de réhydratation. Sur une longue étape, ces petites réserves évitent bien des arrêts pressés."),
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
      heading: "Quand partir en Inde : météo, mousson et fêtes",
      blocks: [
        ol(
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
      heading: "Quelle voiture avec chauffeur choisir ?",
      blocks: [
        ol(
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
      heading: "Chauffeur privé à Delhi : tarifs et paiement",
      blocks: [
        p("Tous les prix sont en **roupies indiennes (₹)** ; votre banque convertit en euros lors d'un paiement par carte. **Inclus :** véhicule, carburant, chauffeur et kilomètres prévus. **En sus :** indemnité du chauffeur sur plusieurs jours, péages, stationnement, taxes d'entrée des États, supplément de nuit et GST, sauf mention contraire. Exemple de péages : [péages Delhi–Agra](/delhi-to-agra-toll-charges)."),
        localRates(FR_RATES),
        p("Un petit acompte confirme la réservation ; le solde se règle comme indiqué dans la confirmation. La page de réservation affiche les moyens de paiement disponibles ; si votre carte est refusée, écrivez-nous sur [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Voyage en Inde : conseils pratiques",
      blocks: [
        ol(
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
      heading: "Réserver une voiture avec chauffeur en 4 étapes",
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
      heading: "Combiner voiture avec chauffeur et train",
      blocks: [
        p("Certains préfèrent un trajet en train pour l'expérience : un train rapide entre Delhi et Agra, ou un train de nuit vers Varanasi. Nous vous déposons à la gare et vous attendons à l'arrivée, ou le chauffeur part en avance avec les bagages. Les billets de train se réservent par les canaux officiels des chemins de fer indiens."),
      ],
    },
    {
      kind: "other",
      heading: "Une journée type avec votre chauffeur",
      blocks: [
        p("Voyager avec un chauffeur est plus simple qu'on ne l'imagine. Voici comment se passe une journée ordinaire."),
        ol("**La veille,** vous fixez l'heure du départ ensemble.", "**Le matin,** il charge les valises pendant que vous réglez l'hôtel.", "**Sur la route,** une pause toutes les deux heures environ : un thé, des toilettes, une photo.", "**À midi,** vous choisissez le restaurant. Le chauffeur mange de son côté, à ses frais.", "**Sur place,** il vous dépose près de l'entrée et attend au parking. Un message suffit pour qu'il revienne.", "**Le soir,** vous parlez du lendemain, puis il termine sa journée."),
        p("Dans les vieilles villes, certaines ruelles sont interdites aux voitures. Vous finissez à pied ou en rickshaw. Si la conduite vous semble trop rapide, dites-le tout de suite, calmement : il ralentira."),
      ],
    },
    {
      kind: "other",
      heading: "Voyager en Inde en sécurité : les bons réflexes",
      blocks: [
        p("Des milliers de visiteurs parcourent chaque jour le Nord du pays. Avant de réserver, lisez la fiche Inde de **France Diplomatie**, car certaines zones, comme le Cachemire et la frontière avec le Pakistan, demandent une attention particulière."),
        ol("Comparez la plaque de la voiture avec celle de votre confirmation.", "Envoyez votre itinéraire à un proche resté en France.", "Séparez vos cartes bancaires et gardez une copie du passeport.", "Roulez de jour sur les longues étapes.", "Méfiez-vous de celui qui annonce qu'un hôtel ou un monument est fermé.", "Buvez de l'eau en bouteille scellée."),
        p("Une femme qui voyage seule a tout intérêt à réserver l'accueil à l'aéroport et les premières nuits. Le numéro d'urgence indien est le **112**."),
      ],
    },
    {
      kind: "other",
      heading: "Budget d'un voyage en Inde de 15 jours à deux",
      blocks: [
        p("Combien coûte un **voyage en Inde** une fois sur place ? Cet exemple est une estimation. Seul le prix de la voiture vient de notre grille."),
        table(["Poste","Pour deux personnes","Remarque"], [["Berline avec chauffeur, 15 jours","489 €","Péages, parkings et taxes en plus"],["14 nuits à 60 €","840 €","Chambre double confortable"],["Repas, 18 € par personne et par jour","540 €","Restaurants simples à moyens"],["Entrées des monuments","170 €","Selon vos choix"],["Rickshaws, eau et pourboires","130 €","Selon votre satisfaction"],["**Total sans vols ni visa**","**2 169 €**","environ 1 085 € par personne"]], "Hôtels, repas et petites dépenses : valeurs indicatives pour préparer le voyage."),
        p("Autour de Noël, ce sont surtout les hôtels qui augmentent. Février et début novembre offrent souvent un meilleur équilibre entre prix, lumière et température. Pour un budget de trois semaines, voyez notre page [quand partir en Inde](/fr-fr/quand-partir-en-inde)."),
      ],
    },
    {
      kind: "other",
      heading: "Voyage en Inde en famille ou entre amis",
      blocks: [
        p("Avec des enfants, divisez les distances par deux. Cinq heures de voiture dans une journée suffisent largement, et un hôtel avec piscine fait oublier la chaleur. Gardez des biscuits, des lingettes et une petite trousse de médicaments à portée de main."),
        p("Entre amis, décidez avant le départ qui parle au chauffeur. Une seule personne donne l'heure et le programme, sinon il reçoit quatre consignes différentes. Pour six adultes avec de grandes valises, l'Innova Crysta devient étroite : prenez plutôt un minibus."),
        p("Avec des parents âgés, demandez une chambre au rez-de-chaussée ou un ascenseur, et visitez les forts dès l'ouverture. À Agra comme à Jaipur, les escaliers et les pavés fatiguent plus que la route."),
      ],
    },
    {
      kind: "other",
      heading: "Liste à vérifier avant le départ pour Delhi",
      blocks: [
        p("Une semaine avant le vol, cochez ces points :"),
        ol("Passeport valable au moins six mois, avec des pages libres.", "E-Visa imprimé et enregistré sur le téléphone.", "E-Arrival Card remplie dès que le formulaire est ouvert pour votre date.", "Assurance voyage avec rapatriement, numéro noté sur papier.", "Vaccins et traitements vus avec un médecin.", "Adresses des hôtels envoyées au chauffeur.", "Application de traduction et cartes hors ligne installées.", "Une veste chaude en décembre et en janvier, car les matins sont froids à Delhi."),
        p("Dernière chose : transmettez-nous votre numéro de vol. En cas de retard, le chauffeur suit la nouvelle heure d'arrivée."),
      ],
    },
    {
      kind: "book",
      heading: "Demandez votre voiture avec chauffeur en Inde",
      blocks: [
        p("Envoyez-nous vos dates et les lieux que vous souhaitez voir. Nous répondons avec un devis écrit en roupies et une proposition d'itinéraire jour par jour, modifiable à volonté."),
      ],
    },
  ],
  faqs: [
    { question: "Quel est le prix d'un chauffeur privé en Inde par jour ?", answer: "Environ ₹3 250, soit 33 €, pour une berline avec 250 km et l'indemnité du chauffeur. Péages, parkings et taxes s'ajoutent." },
    { question: "Proposez-vous un voyage organisé en groupe ?", answer: "Non. Nous fournissons le véhicule et le chauffeur. Un groupe déjà formé peut réserver un Tempo Traveller de 9 à 26 places." },
    { question: "Faut-il un visa pour l'Inde quand on est français ?", answer: "Oui. L'e-Visa touristique de 30 jours coûte 25 $ US de juillet à mars et 10 $ US d'avril à juin, plus des frais de paiement." },
    { question: "Quelle durée prévoir pour un premier voyage en Inde ?", answer: "Dix à quinze jours sont confortables. Cinq ou six jours suffisent pour Delhi, Agra et Jaipur." },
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
