import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"
import { FR_RATES, FR_UI } from "./fr-rates"

export const frMC: InternationalPage = {
  locale: "fr-MC",
  code: "mc",
  country: "Monaco",
  short: "Monaco",
  flag: "🇲🇨",
  lang: "fr",
  ui: FR_UI,
  inlineLinks: true,
  related: ["fr-FR", "fr-CH", "it-IT", "de-LI", "en-LU"],
  h1: "Des palais du Rajasthan à votre rythme",
  h1Tagline: "le chauffeur privé des voyageurs de Monaco en Inde",
  metaTitle: "Chauffeur privé en Inde depuis Monaco | Tarifs 2027",
  metaDescription:
    "Voyage en Inde depuis Monaco avec voiture et chauffeur privé : accueil à Delhi, Triangle d'or, Rajasthan et Himalaya. Tarifs au km publiés en roupies.",
  metaDescriptionShort: "Chauffeur privé en Inde pour les résidents de Monaco",
  primaryKeyword: "chauffeur privé Inde depuis Monaco",
  secondaryKeywords: ["voiture avec chauffeur Inde", "circuit privé Rajasthan", "transfert aéroport Delhi", "Triangle d'or avec chauffeur", "voyage Inde sur mesure Monaco"],
  intro:
    "Vous partez de la Principauté pour l'Inde ? Un chauffeur vous attend à Delhi et reste avec vous d'une ville à l'autre. Comparez les prix dans la recherche ci-dessus ou [écrivez-nous sur WhatsApp](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "Pourquoi les voyageurs de Monaco préfèrent une voiture avec chauffeur",
      blocks: [
        p("En Principauté, tout est à quelques minutes. En Inde, les distances se comptent en heures et la route a ses propres usages : klaxons, charrettes, motos chargées, animaux et camions se partagent la chaussée. Louer une voiture sans chauffeur n'est pas une bonne idée pour un visiteur. Avec un **chauffeur privé en Inde**, vous regardez le paysage pendant qu'un professionnel s'occupe du reste."),
        p("Le voyageur venu de Monaco cherche souvent trois choses : de la discrétion, du temps et une organisation lisible. Il ne veut pas suivre un autocar ni négocier à chaque coin de rue. **Go India Cab** est une société de taxis de Delhi : nous fournissons le véhicule et le conducteur, vous décidez des étapes, et le prix est écrit avant le départ."),
        p("Nous ne sommes pas une agence de palaces ni un service de protection rapprochée. Nous faisons du transport routier, avec des berlines, des monospaces et des minibus. Vous réservez vos hôtels et vos billets comme vous l'entendez, ou avec votre conseiller de voyage habituel."),
      ],
    },
    {
      kind: "why",
      heading: "Six engagements avant votre départ",
      blocks: [
        ul(
          "**Un véhicule réservé à vous seuls** : aucun passager inconnu à bord.",
          "**Un devis détaillé** : kilomètres, chauffeur, péages, parkings et taxes séparés.",
          "**Un accueil à l'arrivée** : le numéro de vol nous permet de suivre l'horaire.",
          "**Des arrêts libres** : photo, thé ou détour, sans programme imposé.",
          "**Pas d'obligation d'achat** : vous pouvez refuser toute boutique.",
          "**Une assistance joignable** : téléphone et WhatsApp pendant tout le séjour."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "De Monaco à Delhi : arriver sans stress",
      blocks: [
        p("La plupart des voyageurs rejoignent d'abord l'aéroport de **Nice Côte d'Azur**, puis Delhi avec au moins une correspondance, souvent dans le Golfe ou dans un grand aéroport européen. Vérifiez les horaires au moment de réserver, car les liaisons changent selon la saison."),
        p("L'arrivée se fait à l'**aéroport Indira Gandhi**, généralement au terminal 3, fréquemment en pleine nuit. Communiquez-nous votre vol : le chauffeur surveille l'heure d'atterrissage. Après l'immigration et les bagages, un message suffit pour le retrouver au point de prise en charge des arrivées."),
        p("Le **décalage horaire** est de 4 h 30 en hiver et de 3 h 30 en été. La première journée gagne à rester légère : un hôtel calme, une promenade, un dîner tôt."),
        h3("Formalités à vérifier"),
        p("Les règles d'entrée dépendent de la nationalité inscrite sur votre passeport, et non de votre résidence à Monaco. Consultez le portail officiel du visa électronique indien et les conseils aux voyageurs avant d'acheter des billets non remboursables. Méfiez-vous des sites qui imitent le portail officiel."),
      ],
    },
    {
      kind: "city",
      heading: "Delhi, Agra, Jaipur : le trio essentiel",
      blocks: [
        h3("Delhi en deux visages"),
        p("Le matin appartient à la vieille ville : la grande mosquée Jama Masjid, les ruelles de Chandni Chowk, le Fort Rouge. L'après-midi se prête à la ville dessinée à l'époque britannique, à la tombe de Humayun et au Qutub Minar. Un forfait à l'heure garde la voiture à disposition toute la journée ; voyez notre [service de taxi à Delhi](/cab-service-in-delhi)."),
        h3("Agra et le Taj Mahal"),
        p("Agra se trouve à environ 230 km de Delhi par l'autoroute Yamuna, soit près de quatre heures de route. Le Taj Mahal est fermé le vendredi. L'ouverture au lever du jour offre la lumière la plus douce et moins de monde. Une nuit sur place évite de courir."),
        h3("Jaipur, la ville rose"),
        p("À quelque 240 km d'Agra, avec un arrêt possible à la cité abandonnée de Fatehpur Sikri, Jaipur mérite deux nuits : le fort d'Amber, le City Palace, l'observatoire Jantar Mantar et la façade du Hawa Mahal. Les amateurs de pierres et de bijoux prendront le temps de comparer et demanderont toujours une facture."),
      ],
    },
    {
      kind: "outstation",
      heading: "Un itinéraire de douze jours dans le Rajasthan des palais",
      blocks: [
        table(
          ["Jours", "Parcours", "Conduite indicative"],
          [
            ["1–2", "Arrivée à Delhi, repos et visites", "En ville"],
            ["3", "Delhi → Agra", "230 km, environ 4 h"],
            ["4", "Agra → Fatehpur Sikri → Jaipur", "240 km, 5 à 6 h"],
            ["5", "Jaipur", "En ville"],
            ["6–7", "Jaipur → Jodhpur", "environ 340 km, 6 h"],
            ["8", "Jodhpur → Ranakpur → Udaipur", "environ 250 km, 6 h avec la visite"],
            ["9–11", "Udaipur, lacs et palais", "En ville"],
            ["12", "Vol Udaipur → Delhi", "Transfert à l'aéroport"],
          ],
          "Distances approximatives, ajustées selon vos hôtels et votre rythme."
        ),
        p("[Jodhpur](/delhi-to-jodhpur-cab-service) offre la silhouette massive du fort de Mehrangarh au-dessus des maisons bleues. [Udaipur](/delhi-to-udaipur-cab-service) se découvre au bord de ses lacs. Si vous terminez là-bas, le retour à vide du véhicule vers Delhi figure clairement au devis."),
      ],
    },
    {
      kind: "other",
      heading: "Des montagnes à la place du désert",
      blocks: [
        p("En avril, mai ou juin, les plaines deviennent très chaudes. La route mène alors vers l'Himalaya. [Shimla](/delhi-to-shimla-cab), ancienne capitale d'été, garde ses allées piétonnes et ses villas de style britannique. [Manali](/delhi-to-manali-cab) ouvre sur les hautes vallées, au prix d'une longue journée de virages."),
        p("[Dharamshala](/delhi-to-dharamshala-cab-service) et McLeod Ganj attirent ceux qu'intéresse la culture tibétaine. Plus près de Delhi, [Rishikesh](/delhi-to-rishikesh-cab) propose yoga, promenades au bord du Gange et cérémonie du soir. En montagne, comptez des moyennes modestes et évitez de rouler la nuit."),
      ],
    },
    {
      kind: "other",
      heading: "Choisir le véhicule",
      blocks: [
        h3("Berline"),
        p("Pour un couple avec deux valises et des trajets modérés. C'est le choix le plus sobre."),
        h3("Ertiga"),
        p("Un peu plus de hauteur et de coffre, pour trois ou quatre personnes."),
        h3("Innova Crysta"),
        p("Le véhicule que nous conseillons pour le Rajasthan : sièges confortables, bonne suspension, place pour les bagages. Voyez le [taxi Innova Crysta vers Agra](/delhi-to-agra-innova-crysta-taxi)."),
        h3("Tempo Traveller"),
        p("Pour un groupe d'amis ou une famille élargie, par exemple lors d'un mariage ; voyez la [location de minibus](/tempo-traveller-on-rent-in-delhi)."),
        p("Il s'agit de véhicules indiens de catégorie courante, propres et climatisés, et non de grandes limousines européennes. Si une marque précise vous importe, dites-le avant de réserver : nous répondrons franchement sur ce que nous pouvons fournir."),
      ],
    },
    {
      kind: "other",
      heading: "Tarifs à l'heure à Delhi",
      blocks: [
        p("Les prix sont en roupies indiennes. Votre banque convertit en euros lors du paiement par carte."),
        localRates(FR_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Tarifs au kilomètre hors de la ville",
      blocks: [
        outstationRates(FR_RATES),
        p("Sur les longs trajets, un kilométrage minimum par jour s'applique souvent, et le retour du véhicule compte lorsqu'il revient à vide. Demandez que ces deux points apparaissent noir sur blanc. Un acompte de 15 % confirme la réservation."),
      ],
    },
    {
      kind: "other",
      heading: "Quelle saison choisir",
      blocks: [
        ul(
          "**Octobre à mars :** la période la plus agréable pour Delhi, Agra et le Rajasthan.",
          "**Décembre et janvier :** brouillard possible le matin dans les plaines, nuits fraîches dans le désert.",
          "**Avril à juin :** forte chaleur ; préférez les montagnes.",
          "**Juillet à septembre :** mousson, campagne verdoyante, risques de glissements en altitude."
        ),
        p("Les grandes fêtes comme Diwali ou Holi sont spectaculaires mais remplissent les hôtels. La foire de Pushkar, en général en novembre, demande une réservation très en avance."),
      ],
    },
    {
      kind: "other",
      heading: "Discrétion, bagages et sécurité",
      blocks: [
        p("Gardez passeports, bijoux et appareils avec vous plutôt que dans le coffre. Montres et pièces de valeur gagnent à rester à Monaco. Le chauffeur attend près des monuments, mais un véhicule n'est pas un coffre-fort."),
        p("Si vous souhaitez que votre itinéraire reste confidentiel, limitez les destinataires du devis et dites-le-nous. Indiquez une seule personne de contact pour les changements."),
        p("La ceinture de sécurité se porte à toutes les places. Si l'allure vous semble trop vive, demandez simplement au conducteur de ralentir, ou appelez notre équipe."),
      ],
    },
    {
      kind: "other",
      heading: "Bien s'entendre avec son chauffeur",
      blocks: [
        p("La plupart de nos conducteurs parlent un anglais pratique, rarement le français. Des phrases courtes et une adresse écrite évitent les malentendus. Si un guide francophone vous est nécessaire, réservez-le séparément auprès d'un guide agréé."),
        p("Le pourboire n'est pas obligatoire ; il récompense un service apprécié, à la fin du voyage. L'hébergement et les repas du chauffeur sont couverts par l'indemnité quotidienne indiquée au devis."),
      ],
    },
    {
      kind: "other",
      heading: "Voyage d'affaires et événements",
      blocks: [
        p("Pour des rendez-vous à Delhi, Gurugram ou Noida, réservez la voiture à la journée et prévoyez de larges marges : les embouteillages du matin et du soir sont sérieux. Envoyez les adresses complètes la veille, avec le nom de chaque contact."),
        p("Pour un mariage au Rajasthan, donnez-nous les horaires de vol des invités. Nous répartissons les transferts entre berlines et minibus, avec une feuille de route simple et un seul interlocuteur."),
      ],
    },
    {
      kind: "other",
      heading: "Préparer sa santé et sa valise",
      blocks: [
        p("Consultez un médecin avant le départ pour les vaccins et les précautions alimentaires. Buvez de l'eau en bouteille capsulée. Emportez vos médicaments dans le bagage cabine, avec l'ordonnance."),
        p("Choisissez des vêtements légers qui couvrent les épaules et les genoux pour les lieux de culte, des chaussures faciles à retirer et un pull pour les matins d'hiver. Des bagages souples se rangent mieux qu'une grande malle rigide."),
      ],
    },
    {
      kind: "other",
      heading: "Une semaine seulement : la formule courte",
      blocks: [
        p("Beaucoup de résidents de la Principauté ne disposent que d'une semaine, entre deux engagements. Mieux vaut alors renoncer à une ville que passer chaque jour sur la route. Une formule équilibrée : arrivée et repos à Delhi, deux journées pour la capitale, départ vers Agra avec nuit sur place, visite du Taj Mahal au lever du jour, puis route vers Jaipur et deux nuits dans la ville rose. Le septième jour, un vol ou la voiture vous ramène à Delhi pour le départ."),
        p("La route de Jaipur à Delhi fait environ 280 km et demande cinq à six heures. Si votre vol international part le soir, quittez Jaipur tôt le matin et gardez une marge. Pour un départ à l'aube, dormez la veille près de l'aéroport."),
      ],
    },
    {
      kind: "other",
      heading: "Trois semaines : aller plus loin",
      blocks: [
        p("Avec davantage de temps, le voyage change de nature. Après le Rajasthan, un vol mène à **Varanasi**, au bord du Gange, puis à Khajuraho ou à Bodh-Gaya pour ceux que passionnent l'art et la spiritualité. Une voiture locale prend le relais à chaque arrivée ; voyez notre [service à Varanasi](/popular-routes/cab-service-in-varanasi)."),
        p("Autre possibilité : le nord-ouest, avec le Temple d'Or d'[Amritsar](/delhi-to-amritsar-cab-service), puis les contreforts himalayens. Les amoureux de nature ajoutent un parc comme Ranthambore ou [Jim Corbett](/delhi-to-jim-corbett-cab-service), où les safaris se réservent à part et où l'observation d'un tigre n'est jamais garantie."),
      ],
    },
    {
      kind: "other",
      heading: "Photographie, art et artisanat",
      blocks: [
        p("Le Rajasthan est un atelier à ciel ouvert : miniatures à Udaipur, textiles imprimés à Jaipur, cuirs à Jodhpur, marqueterie de marbre à Agra. Dites à votre chauffeur ce qui vous intéresse, mais précisez aussi que vous choisirez librement vos adresses. Pour une pièce importante, demandez une facture, la composition exacte et les conditions d'expédition ; certaines antiquités ne peuvent pas quitter l'Inde."),
        p("Pour les photographes, prévoir des départs matinaux fait toute la différence. Demandez l'autorisation avant de photographier une personne et respectez les interdictions dans les temples et près des installations sensibles. Les drones sont réglementés : ne les emportez pas sans avoir vérifié les règles en vigueur."),
      ],
    },
    {
      kind: "other",
      heading: "Payer et se connecter sur place",
      blocks: [
        p("Les cartes sont acceptées dans les hôtels et de nombreux commerces, mais les petites dépenses se règlent en roupies ou par paiement mobile local, peu accessible aux visiteurs. Retirez des espèces dans un distributeur d'aéroport ou de banque et conservez de petites coupures pour les vestiaires à chaussures, les porteurs et les pourboires."),
        p("Une carte SIM touristique ou une eSIM simplifie la communication avec le chauffeur. Vérifiez avant de partir ce que facture votre opérateur en itinérance hors d'Europe, car les tarifs peuvent être élevés. Enregistrez notre numéro et celui du conducteur dès la prise en charge."),
      ],
    },
    {
      kind: "other",
      heading: "Si quelque chose ne va pas",
      blocks: [
        p("Un vol retardé, une fatigue, une route fermée : un voyage se réajuste. Appelez-nous plutôt que de laisser un malaise s'installer pendant plusieurs jours. Toute modification qui change le prix doit être confirmée par écrit avant d'être exécutée."),
        p("Si le véhicule ne correspond pas à la réservation ou si la conduite vous inquiète, signalez-le immédiatement, avec la date et le lieu. Nous préférons corriger pendant le séjour qu'entendre un reproche au retour."),
      ],
    },
    {
      kind: "other",
      heading: "Cinq étapes pour réserver",
      blocks: [
        ol(
          "Envoyez vos dates, vos villes et le nombre de voyageurs.",
          "Indiquez les vols et les hôtels déjà réservés.",
          "Choisissez le véhicule avec notre équipe.",
          "Lisez le devis et les conditions d'annulation.",
          "Versez l'acompte et recevez les coordonnées du chauffeur."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Une journée type sur la route",
      blocks: [
        p("Le petit-déjeuner se prend à l'hôtel, les bagages sont chargés vers huit heures, et la voiture quitte la ville avant les bouchons. En milieu de matinée, une halte permet de se dégourdir les jambes autour d'un thé au lait épicé. Le déjeuner se fait dans un restaurant de bord de route avec des sanitaires corrects, puis l'arrivée intervient en début d'après-midi."),
        p("Il reste alors du temps pour une seule visite, choisie sans hâte, et pour un dîner tranquille. La veille au soir, fixez avec votre conducteur l'heure de départ. Si vous souhaitez dormir plus longtemps, dites-le : le programme vous appartient, à condition de respecter les horaires des monuments et la tombée du jour."),
      ],
    },
    {
      kind: "other",
      heading: "Fatehpur Sikri, Ranakpur et les haltes qui comptent",
      blocks: [
        p("Entre Agra et Jaipur, **Fatehpur Sikri** fut une capitale moghole abandonnée ; ses cours de grès rouge se visitent en une heure ou deux, de préférence avec un guide officiel. Sur la route d'Udaipur, le temple jaïn de **Ranakpur** étonne par ses centaines de piliers sculptés, tous différents. Les horaires d'accès des visiteurs sont limités : vérifiez-les avant de partir."),
        p("Les puits à degrés, ou baoli, constituent une autre belle découverte du Rajasthan. Signalez votre intérêt à l'avance, car certains détours ajoutent une heure au trajet et doivent entrer dans le calcul du kilométrage."),
      ],
    },
    {
      kind: "other",
      heading: "Voyager à deux, en famille ou entre amis",
      blocks: [
        p("Un couple apprécie le calme d'une berline ou l'espace d'une Innova pour poser ses affaires. Une famille gagne à prévoir une pause toutes les deux à trois heures, de quoi grignoter et un jeu pour les plus jeunes. Les sièges enfant ne font pas partie de l'équipement habituel des taxis indiens : apportez un rehausseur si nécessaire et annoncez-le."),
        p("Entre amis, un minibus évite de se répartir sur deux voitures et simplifie les rendez-vous. Désignez une personne qui parle au chauffeur et à notre équipe : les consignes contradictoires sont la première source de malentendus. Convenez aussi, avant le départ, de la façon de partager la facture."),
      ],
    },
    {
      kind: "other",
      heading: "Voyageurs âgés et mobilité réduite",
      blocks: [
        p("Les monuments indiens comportent souvent des marches, des pavés irréguliers et de longues distances à pied depuis le parking. Demandez à l'entrée s'il existe des fauteuils roulants ou des véhicules électriques. L'Innova est haute : un marchepied ou une main secourable peut être utile."),
        p("Choisissez des hôtels avec ascenseur, limitez les étapes à cinq heures et réservez les visites pour les heures fraîches. En cas de problème cardiaque ou respiratoire, l'avis du médecin précède tout projet de séjour en altitude."),
      ],
    },
    {
      kind: "other",
      heading: "Gastronomie : goûter sans risquer",
      blocks: [
        p("La cuisine du Nord offre des pains cuits au four tandoor, des lentilles mijotées, des fromages frais en sauce et des douceurs au lait. Au Rajasthan, goûtez le plateau végétarien appelé thali. Demandez peu de piment les premiers jours."),
        p("Préférez les établissements fréquentés, les plats servis brûlants et les fruits que vous pelez vous-même. Évitez les glaçons d'origine inconnue. Votre chauffeur connaît souvent de bonnes adresses, mais vous restez libre de choisir une table d'hôtel."),
      ],
    },
    {
      kind: "other",
      heading: "Avant de partir : la liste à cocher",
      blocks: [
        ul("Passeport valide et autorisation d'entrée en Inde.", "Assurance couvrant les soins et le rapatriement.", "Numéros de vol communiqués à notre équipe.", "Copies des documents séparées des originaux.", "Médicaments en bagage cabine.", "Contact du chauffeur transmis à un proche."),
        p("Gardez le devis écrit sur votre téléphone et en version imprimée. Au moment de la prise en charge, comparez la plaque du véhicule avec les informations reçues. En cas de doute, appelez-nous avant de monter à bord."),
      ],
    },
    {
      kind: "other",
      heading: "Revenir une seconde fois",
      blocks: [
        p("Beaucoup de visiteurs découvrent le Triangle d'or puis rêvent d'autre chose. Lors d'un second séjour, on peut consacrer une semaine au Shekhawati et à ses demeures peintes, à Bikaner et Jaisalmer aux portes du désert, ou aux collines de l'Uttarakhand avec leurs lacs et leurs forêts."),
        p("Ces régions se prêtent à un rythme lent. Les étapes sont plus longues et les hôtels moins nombreux, ce qui demande de réserver tôt. Envoyez-nous les lieux déjà visités : nous proposerons un tracé qui ne repasse pas par les mêmes routes."),
      ],
    },
    {
      kind: "other",
      heading: "Après le voyage",
      blocks: [
        p("Le dernier jour, comparez avec le devis les kilomètres, les péages et les parkings, réglez le solde de la manière convenue et demandez un reçu. Vérifiez la banquette et le coffre avant que la voiture reparte."),
        p("Un retour d'expérience, même bref, nous aide à améliorer le service. Dites-nous ce qui a plu et ce qui a gêné, avec la date concernée."),
      ],
    },
    {
      kind: "other",
      heading: "Visas, papiers et imprévus administratifs",
      blocks: [
        p("Conservez une version imprimée de votre autorisation d'entrée et de votre billet retour : les agents peuvent les demander. Les hôtels indiens enregistrent le passeport de chaque étranger à l'arrivée, ce qui prend quelques minutes et n'a rien d'inhabituel."),
        p("En cas de perte d'un passeport, contactez sans attendre la représentation compétente pour votre nationalité et faites une déclaration à la police locale. Votre chauffeur peut vous conduire aux deux endroits."),
      ],
    },
    {
      kind: "book",
      heading: "Préparez votre voyage depuis Monaco",
      blocks: [p("Envoyez-nous vos dates : vous recevrez un devis écrit, en roupies, avec le détail de chaque poste.")],
    },
  ],
  faqs: [
    { question: "Peut-on voyager sans programme fixe ?", answer: "Oui, mais indiquez au moins les grandes étapes pour obtenir un devis fiable et garder des hôtels disponibles." },
    { question: "Peut-on réserver un chauffeur en Inde depuis Monaco ?", answer: "Oui. La demande se fait par le formulaire, WhatsApp ou téléphone, et le devis est envoyé par écrit avant tout paiement." },
    { question: "Combien coûte une voiture avec chauffeur en Inde ?", answer: "Hors de la ville, à partir de 11 roupies par kilomètre en berline et 16 roupies en Innova Crysta, plus chauffeur, péages et taxes." },
    { question: "Le chauffeur parle-t-il français ?", answer: "En général non. Il communique en anglais pratique ; un guide francophone se réserve séparément." },
    { question: "Quel véhicule pour deux personnes ?", answer: "Une berline suffit avec deux valises. L'Innova Crysta apporte davantage de confort sur les longues étapes." },
    { question: "Combien de jours pour le Rajasthan ?", answer: "Dix à douze jours permettent de voir Jaipur, Jodhpur et Udaipur sans précipitation." },
    { question: "L'accueil à l'aéroport de Delhi est-il possible la nuit ?", answer: "Oui, à toute heure, à condition de transmettre le numéro de vol à la réservation." },
    { question: "Faut-il un visa pour l'Inde ?", answer: "Les conditions dépendent de votre nationalité. Vérifiez sur le portail officiel du gouvernement indien." },
    { question: "Peut-on modifier l'itinéraire en route ?", answer: "Oui, les petits détours se règlent sur place ; les changements importants sont chiffrés et confirmés par écrit." },
    { question: "Quelle est la meilleure saison ?", answer: "D'octobre à mars pour les plaines et le Rajasthan, avril à juin pour les montagnes." },
  ],
}
