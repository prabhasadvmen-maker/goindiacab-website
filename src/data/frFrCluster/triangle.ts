import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { S, Q, HUB, WA, L, img, type FrPage } from "./shared"

// Fares: approved rates per km, 250 km per day plus ₹500 driver allowance; about ₹100 per euro (ECB rate of 30 Nov 2026: 100.56).
// Taj Mahal: tajmahal.gov.in. Jaipur tickets: Pinkcity Post, valid from 1 Jan 2026. Delhi pass: Time Out Delhi, 7 Dec 2026.
export const triangle: FrPage = {
  slug: "triangle-d-or-inde",
  navTitle: "Triangle d'or : Delhi, Agra, Jaipur",
  navNote: "Programme de 3 à 6 jours, billets du Taj Mahal, trajets et prix de la voiture",
  metaTitle: "Triangle d'or Inde : Delhi, Agra, Jaipur en 3 à 6 jours",
  metaDescription:
    "Triangle d'or en Inde avec chauffeur : Delhi, Taj Mahal, Jaipur. Programme de 3 à 6 jours, billets, trajet Delhi–Agra et prix dès ₹9 750 la voiture.",
  h1: "Triangle d'or en Inde",
  h1Tagline: "Delhi, Agra et Jaipur",
  h1Stacked: true,
  primaryKeyword: "triangle d'or inde",
  ctaHeading: "Réservez votre voiture pour le Triangle d'or",
  intro:
    "Trois villes, trois visages de l'Inde et des routes faciles entre elles : le **Triangle d'or** est le premier voyage idéal. **Delhi** pour le choc des époques, **Agra** pour le **Taj Mahal**, **Jaipur** pour les palais roses. Voici un programme qui tient compte des horaires, des jours de fermeture et de la fatigue du vol.",
  quick: {
    q: "Combien de jours et quel budget pour le Triangle d'or ?",
    a: "**Cinq jours** sont la bonne durée, trois jours le minimum. La voiture avec chauffeur coûte **₹16 250 en berline** pour cinq jours (environ 163 €) ou **₹22 500 en Innova Crysta** (225 €), avec 250 km par jour. Le billet du Taj Mahal vaut **₹1 100, plus ₹200 pour le mausolée**. Il est **fermé le vendredi**.",
  },
  hero: img("couple-jardins-taj-mahal-agra", "Dans les jardins du Taj Mahal, Agra", "Un homme en tee-shirt rose et une femme en robe à motifs bleus sourient dans les jardins du Taj Mahal"),
  sections: [
    S("Le Triangle d'or en chiffres",
      table(
        ["Trajet", "Distance", "Durée en voiture"],
        [
          ["Aéroport de Delhi – centre", "15–20 km", "45–75 min"],
          ["Delhi – Agra", "230 km", "3 h 30 à 4 h"],
          ["Agra – Fatehpur Sikri", "40 km", "1 h"],
          ["Agra – Jaipur", "240 km", "4 h 30 à 5 h"],
          ["Jaipur – Delhi", "280 km", "5 h"],
        ],
        "Valeurs approximatives, hors heures de pointe."
      ),
      "Le nom vient de la forme que dessinent les trois villes sur la carte. La boucle complète fait à peu près 750 km. Avec 250 km par jour inclus, même la version de trois jours reste dans le forfait.",
      "On peut la parcourir dans les deux sens. Nous préférons Delhi, Agra, Jaipur, puis Delhi : le Taj Mahal arrive tôt dans le voyage, et la dernière étape vers l'aéroport passe par une bonne route."
    ),
    S("Triangle d'or en 5 jours : le programme que nous conseillons",
      h3("Jour 1 : Delhi en douceur"),
      "Arrivée, hôtel, douche. L'après-midi, le tombeau d'Humayun et les jardins de Lodi. Pas de vieille ville le premier jour, elle demande de l'énergie.",
      h3("Jour 2 : Delhi, puis Agra"),
      "Cyclo-pousse et marché aux épices le matin. Départ vers 13 h, arrivée à Agra en fin d'après-midi. Dîner et nuit courte.",
      h3("Jour 3 : Taj Mahal et fort d'Agra"),
      "Devant la porte avant l'ouverture. Retour à l'hôtel pour le petit déjeuner, puis le fort et, le soir, la vue depuis les jardins de Mehtab Bagh.",
      h3("Jour 4 : Fatehpur Sikri et Jaipur"),
      "La cité abandonnée de l'empereur Akbar le matin, la route ensuite. Soirée au bazar ou au bord de la piscine.",
      h3("Jour 5 : Jaipur et retour"),
      "Fort d'Amber à l'ouverture, City Palace, déjeuner. Départ vers 15 h pour Delhi, arrivée vers 20 h ou 21 h. Pour un vol de nuit, partez plus tôt : une marge de quatre heures avant le décollage est raisonnable."
    ),
    S("3, 4 ou 6 jours : adapter le circuit",
      table(
        ["Durée", "Nuits", "Ce que vous voyez", "Ce que vous laissez"],
        [
          ["3 jours", "Agra 1, Jaipur 1", "Taj Mahal, Amber, un aperçu de Delhi", "Fatehpur Sikri, les pauses"],
          ["4 jours", "Agra 1, Jaipur 2", "Les principaux monuments", "Une vraie journée à Delhi"],
          ["5 jours", "Delhi 1, Agra 2, Jaipur 1", "Tout l'essentiel", "Peu de chose"],
          ["6 jours", "Delhi 2, Agra 1, Jaipur 2", "L'essentiel et du temps libre", "Rien"],
        ]
      ),
      "Trois jours conviennent à une escale ou à un voyage d'affaires prolongé. C'est intense, avec 750 km en trois jours. Avec des enfants, ne descendez pas sous cinq jours.",
      "Vous avez dix jours ou plus ? N'étirez pas le triangle. Ajoutez une région : [le Rajasthan jusqu'à Udaipur](" + L.raj + ") ou [Varanasi et Rishikesh](" + L.nord + ")."
    ),
    S("Prix de la voiture avec chauffeur",
      table(
        ["Véhicule", "3 jours", "4 jours", "5 jours", "6 jours"],
        [
          ["Berline", "₹9 750 (98 €)", "₹13 000 (130 €)", "₹16 250 (163 €)", "₹19 500 (195 €)"],
          ["Ertiga", "₹12 000 (120 €)", "₹16 000 (160 €)", "₹20 000 (200 €)", "₹24 000 (240 €)"],
          ["Innova Crysta", "₹13 500 (135 €)", "₹18 000 (180 €)", "₹22 500 (225 €)", "₹27 000 (270 €)"],
          ["Tempo Traveller 12 places", "₹18 000 (180 €)", "₹24 000 (240 €)", "₹30 000 (300 €)", "₹36 000 (360 €)"],
        ],
        "Par véhicule, 250 km par jour et indemnité du chauffeur inclus. Conversion à environ ₹100 pour 1 €."
      ),
      "Péages, stationnement, taxes d'État et GST viennent en plus. L'autoroute entre Delhi et Agra est payante ; les montants figurent sur notre page [péages Delhi–Agra](/delhi-to-agra-toll-charges).",
      "Pour deux personnes, la berline de cinq jours revient à environ **81 € chacune**. À cinq, prenez l'Innova Crysta : 45 € par personne, et tout le monde a de la place pour les jambes."
    ),
    { photo: img("amies-cyclo-pousse-vieux-delhi", "Autour d'un cyclo-pousse à Delhi", "Quatre jeunes voyageuses rient autour du guidon d'un cyclo-pousse dans une rue animée"), ...S("Que faire à Delhi en 2 jours ?",
      "Delhi réunit une vieille ville moghole et une capitale dessinée par les Britanniques. Ne mélangez pas les deux dans la même demi-journée, car les distances et le trafic vous rattrapent.",
      "**Matin dans l'ancienne ville :** la mosquée Jama Masjid, puis un **cyclo-pousse** dans Chandni Chowk. Fixez le prix avant de monter. Au marché de Khari Baoli, l'odeur du piment fait éternuer tout le monde, c'est normal.",
      "**Après-midi dans le Sud :** le tombeau d'Humayun, le Qutub Minar et un café à Mehrauli. En fin de journée, la Porte de l'Inde est illuminée et les familles mangent des glaces sur la pelouse.",
      "Le Fort Rouge et le temple du Lotus sont **fermés le lundi**. Si votre journée à Delhi tombe un lundi, choisissez le tombeau d'Humayun, le Qutub Minar et le gurdwara Bangla Sahib.",
      "Jusqu'au **21 mars 2027**, onze monuments de Delhi, dont le Fort Rouge, le Qutub Minar et le tombeau d'Humayun, se visitent avec un **pass de l'India Biennale** : ₹100 pour un jour, ₹200 pour trois jours, selon Time Out Delhi. Le Taj Mahal n'est pas concerné."
    ) },
    { photo: img("voyageuse-robe-rouge-taj-mahal", "Un moment de calme face au Taj Mahal", "Une femme aux cheveux roux bouclés en robe rouge, assise de dos sur un banc devant le Taj Mahal"), ...S("Taj Mahal : comment réussir votre visite",
      "Aucune photo ne prépare vraiment à la première vue, sous l'arche de la porte principale. L'empereur **Shah Jahan** fit construire ce mausolée au 17e siècle pour son épouse Mumtaz Mahal. Le marbre change de couleur avec la lumière : gris-bleu à l'aube, crème à 9 h, presque doré le soir.",
      "Venez pour l'**ouverture, au lever du soleil**. Il fait frais, et les groupes arrivent plus tard. En décembre et janvier, le brouillard peut cacher le dôme jusqu'à 10 h ; dans ce cas, l'après-midi est un meilleur pari.",
      "Le contrôle à l'entrée est strict. Pas de nourriture, de cigarettes, de trépied ni de grand sac. Une petite bouteille d'eau, un téléphone et vos papiers suffisent. Hommes et femmes passent par des files séparées.",
      "Les voitures s'arrêtent à distance pour protéger la pierre de la pollution. Vous terminez à pied ou en navette électrique. Votre chauffeur vous attend au parking avec les valises.",
      "Comptez deux à trois heures. Après la photo classique, marchez vers les côtés : la mosquée en grès rouge et la terrasse sur le fleuve sont bien plus calmes."
    ) },
    S("Billets du Taj Mahal et des autres monuments",
      table(
        ["Monument", "Prix pour un visiteur étranger", "Fermeture"],
        [
          ["Taj Mahal", "₹1 100 (11 €)", "Vendredi"],
          ["Mausolée du Taj Mahal", "₹200 en plus (2 €)", "Vendredi"],
          ["Fort d'Amber, Jaipur", "₹1 000 (10 €)", "Ouvert tous les jours"],
          ["Hawa Mahal, Jantar Mantar, Nahargarh", "₹600 chacun (6 €)", "Ouvert en général tous les jours"],
          ["Monuments de Delhi avec le pass", "₹100 ou ₹200", "Fort Rouge fermé le lundi"],
        ],
        "Taj Mahal : site officiel. Jaipur : tarifs annoncés pour 2026 par la presse locale. À vérifier avant la visite."
      ),
      "Les enfants de **moins de 15 ans** entrent gratuitement au Taj Mahal. Achetez votre billet en ligne la veille sur le site officiel de l'Archaeological Survey of India, avec le nom exact du passeport. Vous évitez la file des guichets, pas celle de la sécurité.",
      "Prévoyez au total entre 35 € et 45 € par adulte pour les monuments d'un circuit de cinq jours, selon vos choix. C'est notre estimation, sans guide."
    ),
    { photo: img("couple-rampe-fort-agra", "Sur la rampe du fort d'Agra", "Un couple en vêtements clairs appuyé au parapet de la rampe, devant les murailles de grès rouge du fort"), ...S("Fort d'Agra et petit Taj : le reste de la ville",
      "Beaucoup de visiteurs quittent Agra dès 10 h du matin. Ils manquent le **fort d'Agra**, une ville impériale derrière des murailles rouges. Shah Jahan y passa ses dernières années, prisonnier de son propre fils, avec une fenêtre ouverte sur le Taj Mahal.",
      "La visite dure une heure et demie. Montez la grande rampe, traversez les cours et cherchez les pavillons de marbre au bord du rempart. Par temps clair, la vue est superbe.",
      "Sur l'autre rive, **Itimad-ud-Daulah** est surnommé le petit Taj. Ses murs sont incrustés de vases, de cyprès et de fleurs en pierre fine. On y est souvent presque seul.",
      "En fin de journée, les jardins de **Mehtab Bagh** montrent l'arrière du Taj Mahal, de l'autre côté du fleuve. C'est la photo la plus tranquille d'Agra.",
      "Goûtez le **petha**, une confiserie de courge blanche, et refusez la visite « gratuite » d'une usine de marbre si elle ne vous intéresse pas. Un simple « non merci » suffit."
    ) },
    { photo: img("selfie-panch-mahal-fatehpur-sikri", "Selfie à Fatehpur Sikri", "Un guide et deux jeunes voyageurs prennent un selfie devant le pavillon à cinq étages du Panch Mahal"), ...S("Fatehpur Sikri : une capitale abandonnée",
      "Entre Agra et Jaipur, une ville entière en grès rouge attend au sommet d'une crête. L'empereur **Akbar** en fit sa capitale au 16e siècle. Elle fut quittée après quelques années seulement, sans doute à cause du manque d'eau et de nouvelles guerres.",
      "Commencez par les palais. Le **Panch Mahal**, un pavillon à cinq étages de plus en plus petits, laissait passer le vent pour les dames de la cour. La salle au pilier central est un chef-d'œuvre.",
      "Rejoignez ensuite la grande mosquée par la **Buland Darwaza**, une porte de plus de cinquante mètres. À l'intérieur, le tombeau blanc du saint Salim Chishti est entouré de fils noués par les visiteurs.",
      "De nombreux faux guides abordent les touristes au parking. Demandez la carte officielle et fixez le prix. Deux heures suffisent, avec une bonne paire de sandales : la pierre est brûlante dès le mois d'avril.",
      "Cet arrêt ajoute peu de kilomètres. C'est l'un des vrais avantages de la voiture sur le train."
    ) },
    { photo: img("voyageuses-fort-amber-jaipur", "Devant le fort d'Amber, Jaipur", "Deux voyageuses souriantes avec des lunettes de soleil, les murailles dorées du fort d'Amber derrière elles"), ...S("Jaipur : forts, palais et bazars",
      "**Jaipur, en Inde**, est la porte du Rajasthan. La vieille ville fut repeinte en rose pour la visite d'un prince britannique en 1876, et la couleur est restée.",
      "Arrivez au **fort d'Amber** avant 9 h. La cour des miroirs, les passages secrets et la vue sur le lac Maota demandent deux heures. Nous vous conseillons la marche ou la jeep plutôt que l'éléphant.",
      "Au retour, arrêtez-vous devant le **Jal Mahal**, le palais posé sur l'eau. En ville, le City Palace abrite encore la famille royale dans une aile privée. Le Jantar Mantar, à côté, mesure l'heure avec une horloge solaire géante.",
      "Le soir, montez à **Nahargarh**. La ville s'allume, les cerfs-volants redescendent et un thé coûte presque rien. Redescendez avec votre voiture, car la route est sinueuse et sombre.",
      "Un trajet seul sans le reste du triangle ? Voir [Delhi–Jaipur en voiture](/delhi-to-jaipur-cab)."
    ) },
    { photo: img("amies-hawa-mahal-jaipur", "Devant le Hawa Mahal, Jaipur", "Cinq voyageuses alignées devant la façade rose aux nombreuses fenêtres du Hawa Mahal"), ...S("Le Hawa Mahal et les achats dans la ville rose",
      "Le **Hawa Mahal** est une façade plus qu'un palais. Derrière ses 953 petites fenêtres, les femmes de la cour regardaient la rue sans être vues. La lumière est la plus belle entre 7 h et 9 h. Le café sur le toit d'en face donne un bon angle, à condition de commander quelque chose.",
      "Pour les achats, chaque bazar a son métier : **Johari Bazar** pour les bijoux, **Bapu Bazar** pour les tissus et les sandales, Tripolia pour les bracelets en laque.",
      "Trois règles évitent les regrets. Ne payez pas une pierre « garantie » sans certificat. Comparez au moins trois boutiques. Et ne faites jamais envoyer un achat cher par la poste sans reçu détaillé.",
      "Les cotons imprimés au bloc sont légers, authentiques et faciles à ranger. C'est le souvenir que l'on utilise encore dix ans plus tard."
    ) },
    S("De l'aéroport de Delhi à Agra sans passer par la ville",
      "Votre avion atterrit à l'**aéroport de New Delhi** le matin et vous voulez voir le Taj Mahal au plus vite ? C'est possible. Depuis le **Terminal 3**, Agra est à environ quatre heures. Vous évitez une nuit d'hôtel et les embouteillages du centre.",
      ol(
        "Donnez-nous le numéro de vol et le terminal.",
        "Passez l'immigration, prenez vos bagages et écrivez au chauffeur sur le Wi-Fi.",
        "Faites une première pause après une heure et demie de route.",
        "Arrivez à l'hôtel vers midi, dormez une heure, visitez le fort l'après-midi.",
        "Gardez le Taj Mahal pour le lendemain à l'aube."
      ),
      "Si vous atterrissez **après 20 h**, dormez à Delhi. Une route de nuit après neuf heures d'avion n'est une bonne idée pour personne. Le transfert est décrit sur la page [aéroport de Delhi–Agra](/delhi-airport-to-agra-taxi)."
    ),
    S("Trajet Delhi–Agra : voiture, train ou excursion d'une journée",
      table(
        ["Option", "Durée", "Pour qui ?"],
        [
          ["Voiture privée", "3 h 30 à 4 h, porte à porte", "Bagages, familles, suite vers Jaipur"],
          ["Train rapide", "Environ 1 h 40 à 2 h, sans les transferts", "Voyageurs légers qui réservent tôt"],
          ["Bus", "4 à 5 h", "Petit budget"],
          ["Aller-retour le même jour en voiture", "12 à 14 h au total", "Voyageurs pressés"],
        ]
      ),
      "Une excursion d'une journée depuis Delhi coûte **₹5 311 en berline**, environ 53 €, et ₹8 385 en Innova Crysta. Le départ se fait vers 3 h du matin pour voir le lever du soleil. C'est long, mais faisable si votre temps est compté.",
      "Le train est une bonne solution pour Agra seule. Dès que vous ajoutez Fatehpur Sikri et Jaipur, la voiture redevient plus simple. Notre page [Delhi–Agra en une journée](/delhi-to-agra-one-day-trip-guide) donne le déroulement heure par heure."
    ),
    S("Une journée à Agra, heure par heure",
      table(
        ["Heure", "Programme"],
        [
          ["5 h 30", "Thé à l'hôtel, puis navette vers la porte est"],
          ["Lever du soleil", "Entrée au Taj Mahal, d'abord la terrasse, ensuite les jardins"],
          ["9 h", "Petit déjeuner et douche à l'hôtel"],
          ["11 h", "Fort d'Agra, à l'ombre des galeries"],
          ["13 h", "Déjeuner, puis une vraie sieste"],
          ["16 h", "Itimad-ud-Daulah, le petit Taj"],
          ["17 h 30", "Mehtab Bagh, le Taj Mahal vu de l'autre rive"],
          ["19 h 30", "Dîner près de l'hôtel"],
        ],
        "En hiver, décalez la première visite selon le brouillard."
      ),
      "Pourquoi commencer par la terrasse ? Parce que tout le monde s'arrête d'abord devant le bassin. En marchant tout droit vers le mausolée, vous gagnez vingt minutes de calme. Les photos du bassin se font très bien au retour.",
      "Ce programme demande **deux nuits à Agra** ou un départ tardif vers Jaipur. Si vous n'avez qu'une nuit, supprimez le petit Taj et gardez le fort. Un déjeuner trop long est la raison la plus fréquente d'une arrivée de nuit à Jaipur."
    ),
    S("Moghols et Rajputs : l'histoire en trois minutes",
      "Le Triangle d'or raconte la rencontre de deux mondes. Au 16e siècle, les **Moghols**, venus d'Asie centrale, prennent Delhi et Agra. Ils aiment les jardins divisés en quatre, l'eau, le marbre et la poésie persane. Dans le désert voisin, les **Rajputs** sont des clans guerriers hindous, fiers de leurs forteresses.",
      "Au lieu de se combattre sans fin, l'empereur Akbar et les princes d'Amber choisissent l'alliance. Une princesse rajpute épouse l'empereur, et des généraux de Jaipur commandent son armée. Voilà pourquoi vous verrez des arches mogholes à Amber et des balcons rajputs à Fatehpur Sikri.",
      "Son petit-fils **Shah Jahan** bâtit le Taj Mahal, puis le Fort Rouge à Delhi. Son arrière-petit-fils Aurangzeb l'enferme au fort d'Agra. Un siècle plus tard, l'empire s'effrite, les Britanniques arrivent, et Jaipur se couvre de rose pour accueillir un prince.",
      "Avec ces quatre noms en tête, les visites deviennent une seule histoire, et non une liste de vieux murs. Racontez-la aux enfants dans la voiture : le trajet passe plus vite."
    ),
    S("Que manger à Delhi, à Agra et à Jaipur ?",
      table(
        ["Ville", "À goûter", "Force du piment"],
        [
          ["Delhi", "Butter chicken, chole bhature, parathas farcis", "Moyenne"],
          ["Agra", "Petha, bedai au petit déjeuner, kebabs moghols", "Moyenne à forte"],
          ["Jaipur", "Dal baati churma, kachori, lassi en gobelet de terre", "Forte"],
        ]
      ),
      "Le premier jour, restez simple : riz, lentilles, pain chaud, yaourt. Votre estomac a déjà le décalage horaire à digérer. Les plats de rue viennent plus tard, là où la file est longue et l'huile toujours en mouvement.",
      "Sur la route, demandez à votre chauffeur un restaurant propre avec des toilettes correctes. Ceux de l'autoroute sont pratiques ; les **dhabas** des petites routes sont meilleurs. Évitez les salades et les glaçons, et choisissez un thé bouillant plutôt qu'un jus déjà pressé.",
      "Les végétariens sont au paradis. Pour une allergie, écrivez le nom de l'aliment en anglais sur un papier, car une explication orale se perd vite dans une cuisine bruyante."
    ),
    S("Exemple de budget : cinq jours pour deux",
      table(
        ["Dépense", "Pour deux personnes"],
        [
          ["Berline avec chauffeur, 5 jours", "163 €"],
          ["Quatre nuits d'hôtel à 60 €", "240 €"],
          ["Repas, 18 € par personne et par jour", "180 €"],
          ["Monuments", "80 €"],
          ["Un guide à Agra et un à Jaipur", "50 €"],
          ["Petits trajets et pourboires", "50 €"],
          ["**Total sans les vols**", "**763 €**"],
        ],
        "Notre estimation. Péages, stationnement et taxes s'ajoutent et figurent dans le devis."
      ),
      "Cela fait environ **380 € par personne** pour cinq jours. Le vol depuis la France reste donc la plus grosse dépense. En ajoutant quelques jours, vous répartissez son prix sur un voyage plus long.",
      "Pour réduire la note, voyagez à trois ou quatre et dormez dans des maisons d'hôtes. Pour vous faire plaisir, gardez une seule belle nuit, à Jaipur, dans un ancien palais."
    ),
    S("Guide, audioguide ou visite libre ?",
      "Un bon guide transforme le Taj Mahal et Fatehpur Sikri. Il montre les fleurs incrustées qui brillent sous une lampe, l'écriture qui grandit avec la hauteur et la porte par laquelle passait la reine. Au Hawa Mahal ou dans les jardins de Lodi, vous vous débrouillerez très bien seuls.",
      ol(
        "Demandez la **carte officielle** avec photo.",
        "Fixez le prix, la durée et la langue avant l'entrée.",
        "Précisez : aucune boutique après la visite.",
        "Pour un guide **francophone**, réservez deux à trois semaines à l'avance."
      ),
      "Votre chauffeur n'entre pas dans les monuments et ne remplace pas un guide. Il connaît en revanche les bons parkings, les heures creuses et l'endroit où vous retrouver après la visite. Convenez toujours d'un point précis et prenez-le en photo.",
      "Les photographes installés devant le bassin proposent des tirages. Si cela vous amuse, comptez les photos ensemble avant de payer."
    ),
    S("Où dormir dans chaque ville ?",
      ol(
        "**Delhi :** Aerocity pour une arrivée tardive, Connaught Place ou le sud de la ville pour visiter. France Diplomatie conseille d'éviter les petits hôtels de Paharganj.",
        "**Agra :** à moins de deux kilomètres de la porte est du Taj Mahal, pour dormir une demi-heure de plus.",
        "**Jaipur :** une haveli familiale à Bani Park ou un hôtel plus moderne près de la gare."
      ),
      "Une « vue sur le Taj Mahal » peut signifier un petit point blanc derrière un château d'eau. Regardez les photos des clients avant de payer un supplément.",
      "Choisissez un hôtel avec une place pour la voiture. Le chauffeur dort ailleurs, à ses frais couverts par l'indemnité, et revient à l'heure convenue."
    ),
    S("Quand faire le Triangle d'or ?",
      table(
        ["Mois", "Température à Delhi", "Conseil"],
        [
          ["Novembre", "13 à 28 °C", "Agréable, air parfois mauvais"],
          ["Décembre–janvier", "8 à 23 °C", "Brouillard le matin, prévoyez une veste"],
          ["Février–mars", "11 à 30 °C", "Notre période préférée"],
          ["Avril–juin", "21 à 40 °C", "Visites à l'aube, sieste à midi"],
          ["Juillet–août", "27 à 36 °C", "Averses, très humide"],
          ["Septembre–octobre", "20 à 34 °C", "La pluie s'éloigne, la nature est verte"],
        ],
        "Moyennes des minimales et maximales, arrondies."
      ),
      "Les vacances de Noël sont la période la plus chère à Jaipur. En juillet et août, les prix baissent et le Taj Mahal, juste après une averse, a souvent un ciel superbe. Pour comparer toute l'année, lisez [quand partir en Inde](" + L.quand + ")."
    ),
    S("Triangle d'or en famille ou en couple",
      h3("Avec des enfants"),
      "Un monument par jour, une piscine et un cyclo-pousse : voilà la recette. Racontez l'histoire du prisonnier et de sa fenêtre avant d'entrer au fort d'Agra. Apportez un rehausseur ou un siège auto : les taxis indiens n'en fournissent pas.",
      h3("À deux"),
      "Prenez deux nuits à Agra. Voyez le Taj Mahal à l'aube, puis de l'autre rive au coucher du soleil. À Jaipur, réservez une table sur une terrasse et laissez une matinée sans réveil.",
      h3("Entre amis"),
      "À six avec des valises, une Innova Crysta est trop juste. Demandez un Tempo Traveller ou deux berlines. Notre [comparatif des minibus](/tempo-traveller-on-rent-in-delhi) aide à choisir."
    ),
    S("Les pièges classiques, et comment les éviter",
      ol(
        "**« Votre hôtel a brûlé. »** Appelez l'hôtel vous-même.",
        "**« Le Taj Mahal est fermé aujourd'hui. »** Il ne ferme que le vendredi, sauf événement officiel.",
        "**« Bureau officiel du tourisme. »** Les vrais n'ont pas de rabatteurs dans la rue.",
        "**Pierres à revendre en France.** Une arnaque ancienne qui fonctionne encore.",
        "**Rickshaw à 10 roupies.** Le trajet passe par trois magasins.",
        "**Photo avec un singe ou un serpent.** Refusez, pour l'animal et pour vous."
      ),
      "Ces histoires sont agaçantes, rarement dangereuses. Avec un chauffeur qui connaît l'adresse et un programme écrit, vous en rencontrerez beaucoup moins.",
      "Nos chauffeurs n'ont pas à vous conduire dans des boutiques. Si cela arrive sans votre accord, écrivez-nous le jour même."
    ),
    S("Le train du soir, l'avion du retour : bien finir le circuit",
      "La plupart des vols vers Paris partent tard dans la nuit ou tôt le matin. Organisez le dernier jour en remontant le temps : décollage, moins quatre heures à l'aéroport, moins cinq heures de route depuis Jaipur, moins une heure de marge.",
      "Pour un vol à 1 h du matin, il faut donc quitter Jaipur vers 15 h. Pour un vol à 9 h, dormez près de l'aéroport. Nous préférons vous proposer une nuit à Aerocity plutôt qu'un départ à minuit.",
      "Vous pouvez aussi finir le voyage à Jaipur et prendre un vol intérieur. Le retour de la voiture vers Delhi apparaît alors dans le prix."
    ),
    S("Avant de partir : les papiers et la valise",
      ol(
        "Un **e-Visa** de 30 jours, à demander au moins quatre jours avant. Toutes les étapes sont dans [visa Inde pour les Français](" + L.visa + ").",
        "L'e-Arrival Card et la déclaration de santé, dans les 72 heures avant l'arrivée.",
        "Des chaussures faciles à enlever et des chaussettes pour les temples.",
        "Un foulard, de la crème solaire et une petite lampe.",
        "Des espèces en billets de ₹100 et ₹200.",
        "Une copie des billets sur le téléphone."
      ),
      "Laissez la cigarette électronique et le drone en France. Les deux sont confisqués, et l'amende peut être lourde."
    ),
    S("Comment réserver votre Triangle d'or",
      "Envoyez vos dates, votre numéro de vol et le nombre de voyageurs sur [WhatsApp](" + WA + "). Nous vérifions d'abord que le jour du Taj Mahal n'est pas un vendredi, puis nous vous envoyons un devis écrit.",
      "Un **acompte de 15 %** réserve la voiture. Vous recevez ensuite le nom du chauffeur, son numéro et la plaque. L'accueil à l'aéroport et les moyens de paiement sont expliqués sur la page [voiture avec chauffeur en Inde](" + HUB + ").",
      "Go India Cab fournit la voiture et le chauffeur. Les hôtels, les billets et les guides restent votre choix, sans commission cachée de notre part."
    ),
  ],
  faqs: [
    Q("Quel est le prix du billet du Taj Mahal ?", "Pour un visiteur étranger : ₹1 100, plus ₹200 pour le mausolée principal. Le monument est fermé le vendredi."),
    Q("Qu'est-ce que le Triangle d'or en Inde ?", "Une boucle d'environ 750 km entre Delhi, Agra et Jaipur, avec le Taj Mahal et les palais du Rajasthan."),
    Q("Combien de jours faut-il ?", "Cinq jours pour un bon rythme. Trois jours suffisent pour l'essentiel, six pour ajouter du temps libre."),
    Q("Quel est le prix du Triangle d'or avec chauffeur ?", "Pour cinq jours : ₹16 250 en berline, soit environ 163 €, et ₹22 500 en Innova Crysta. Péages et taxes en plus."),
    Q("Combien coûte l'entrée du Taj Mahal ?", "₹1 100 pour un visiteur étranger, plus ₹200 pour entrer dans le mausolée. Gratuit avant 15 ans."),
    Q("Quel jour le Taj Mahal est-il fermé ?", "Le vendredi, toute la journée pour les touristes."),
    Q("Combien de temps dure le trajet Delhi–Agra ?", "Environ 3 h 30 à 4 h en voiture par l'autoroute, avec une pause."),
    Q("Peut-on voir le Taj Mahal en un jour depuis Delhi ?", "Oui. Comptez 12 à 14 heures au total et ₹5 311 en berline."),
    Q("Peut-on partir directement de l'aéroport de Delhi ?", "Oui, si vous atterrissez le matin ou en début d'après-midi. Après 20 h, dormez à Delhi."),
    Q("Vaut-il mieux Agra ou Jaipur en premier ?", "Agra en premier convient à la plupart des voyages. Si le jour prévu est un vendredi, inversez."),
    Q("Faut-il un guide à Agra ?", "Pas obligatoire, mais utile au Taj Mahal et à Fatehpur Sikri. Demandez une carte officielle."),
    Q("Que faire à Delhi un lundi ?", "Tombeau d'Humayun, Qutub Minar et Bangla Sahib. Le Fort Rouge et le temple du Lotus sont fermés."),
    Q("Le circuit est-il possible en été ?", "Oui, avec des visites tôt le matin, beaucoup d'eau et une piscine l'après-midi."),
    Q("Peut-on ajouter Ranthambore ?", "Oui, entre Agra et Jaipur. Ajoutez deux nuits pour un ou deux safaris."),
    Q("Quelle voiture pour deux adultes et deux enfants ?", "Une Ertiga convient. Prenez une Innova Crysta avec quatre grandes valises."),
    Q("Les repas du chauffeur sont-ils à notre charge ?", "Non. Son indemnité de ₹500 par jour couvre les repas et la nuit."),
    Q("Peut-on payer en euros ?", "Le prix est fixé en roupies. Nous vous indiquons les moyens de paiement possibles avec le devis."),
  ],
}
