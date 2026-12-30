import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { FR_HUB as HUB, Q, S, WA, img, type ChPage } from "./shared"

// Prices: rate card, 1 CHF = ₹108 (December 2026). Climate: India Meteorological Department normals. Keywords: Google Keyword Planner, Switzerland, December 2026.
export const nordCh: ChPage = {
  slug: "circuit-inde-du-nord-depuis-la-suisse",
  navTitle: "Circuit Inde du Nord",
  navNote: "Itinéraires de 6 jours à 3 semaines : Delhi, Agra, Jaipur, Khajuraho et Varanasi, prix en francs",
  metaTitle: "Circuit Inde du Nord 2027 en taxi : itinéraire et prix CHF",
  metaDescription: "Circuit Inde du Nord 2027 depuis la Suisse : Delhi, Agra, Jaipur, Khajuraho et Varanasi. Itinéraires, liste des taxis avec chauffeur et prix en francs.",
  h1: "Circuit Inde du Nord 2027",
  h1Tagline: "Taxi avec chauffeur",
  h1Stacked: true,
  primaryKeyword: "circuit inde du nord",
  ctaHeading: "Demandez votre circuit en Inde du Nord avec chauffeur",
  intro: "Un **circuit en Inde du Nord** commence presque toujours par **Delhi, Agra et Jaipur**, trois villes que l'on relie en six jours. Avec une voiture privée et son chauffeur, le trajet coûte environ **181 francs pour tout le véhicule**. Dix jours permettent d'ajouter Varanasi, deux semaines Khajuraho et Orchha. Voici des itinéraires testés sur la carte, avec les kilomètres et les prix en francs.",
  quick: {
    q: "Combien de jours faut-il pour un circuit en Inde du Nord ?",
    a: "Pour Delhi, Agra et Jaipur, prévoyez **six jours**. Il en faut **dix** avec Varanasi, **douze à quatorze jours** avec Orchha et Khajuraho, et **trois semaines** si vous ajoutez les contreforts de l'Himalaya. Une berline avec chauffeur coûte environ **30 francs par jour** pour 250 kilomètres.",
  },
  hero: img("uae/travellers-group-agra-fort-gate", "Devant le Fort Rouge d'Agra", "Groupe de voyageurs étrangers devant la porte monumentale en grès rouge du fort d'Agra"),
  sections: [
    S("Itinéraire Inde du Nord : 6 jours, 10 jours ou 3 semaines",
      table(
        ["Durée", "Étapes", "Route", "Pour qui"],
        [
          ["6 jours", "Delhi, Agra, Jaipur", "750 km", "Une semaine de vacances scolaires"],
          ["10 jours", "Les mêmes, puis Varanasi en avion", "750 km et 2 vols", "Un premier voyage complet"],
          ["13 jours", "Jaipur, Agra, Orchha, Khajuraho, Varanasi", "1’350 km et 1 vol", "Amateurs d'art et de temples"],
          ["21 jours", "La boucle précédente et l'Himalaya", "2’500 km et 1 vol", "Voyageurs qui aiment la lenteur"],
        ],
        "Distances arrondies, sans les déplacements en ville."
      ),
      "Le mot **circuit** fait penser à un car et à un drapeau levé. Ici, il s'agit du contraire : une voiture, votre famille ou vos amis, et un programme que vous modifiez en route.",
      "Un conseil avant de choisir : comptez les nuits, pas les villes. Un itinéraire équilibré ne change d'hôtel que tous les deux jours en moyenne. Si le vôtre fait mieux, vous avez gagné du sommeil."
    ),
    S("Circuit Delhi, Agra, Jaipur : programme de 6 jours",
      table(
        ["Jour", "Étape", "Route"],
        [
          ["1", "Atterrissage à Delhi, nuit près de l'aéroport", "15 min"],
          ["2", "Départ pour Jaipur, promenade au crépuscule", "5 h"],
          ["3", "Fort d'Amber, City Palace, bazars", "En ville"],
          ["4", "Puits à degrés d'Abhaneri, Fatehpur Sikri, Agra", "5 h"],
          ["5", "Taj Mahal à l'aube, retour à Delhi l'après-midi", "4 h"],
          ["6", "Delhi : Humayun, Lodi, vieille ville, vol de nuit", "En ville"],
        ]
      ),
      "Remarquez l'ordre : nous proposons Jaipur d'abord. Vous commencez par la couleur, vous passez par la cité abandonnée de Fatehpur Sikri, et le mausolée arrive quand l'œil est prêt.",
      "À **Abhaneri**, le puits de Chand Baori descend sur treize niveaux avec 3’500 marches en triangle. Peu de voyageurs s'y arrêtent alors qu'il se trouve presque sur la route.",
      "Le Taj Mahal est fermé le **vendredi**. Si votre cinquième jour tombe mal, inversez la boucle ; le nombre de kilomètres ne change pas."
    ),
    S("Prix d'un voyage en Inde : budget 2027 en francs",
      table(
        ["Dépense pour deux, 6 jours", "Montant indicatif"],
        [
          ["Berline et chauffeur", "181 CHF"],
          ["Péages, parkings et taxes", "environ 70 CHF"],
          ["Cinq nuits à 75 francs la chambre", "375 CHF"],
          ["Repas", "150 CHF"],
          ["Entrées des monuments", "110 CHF"],
          ["Guides locaux, pourboires", "90 CHF"],
          ["Total pour deux, sans vol ni visa", "environ 976 CHF"],
        ],
        "La première ligne suit notre barème. Les autres sont des estimations pour des hôtels de catégorie moyenne."
      ),
      "Cela donne un peu moins de 500 francs par personne. Le vol depuis la Suisse pèse souvent plus lourd que tout le séjour. Surveillez-le dès que les vacances scolaires sont publiées.",
      "Pour réduire la note, voyagez à quatre dans un Ertiga : il coûte 37 francs par jour, donc à peine plus qu'une berline. Pour la gonfler, une seule nuit dans un palais de Jaipur suffit."
    ),
    S("Location de voiture avec chauffeur en Inde : tarifs 2027",
      fleetTable("fr", [6, 10], "250 kilomètres par jour, carburant et forfait du chauffeur compris. Péages, parkings, taxes d'État et GST en sus."),
      "Le prix concerne la **voiture entière**. À trois dans une berline, chacun paie dix francs par jour, moins qu'un aller simple Lausanne–Genève en train au plein tarif.",
      "Le chauffeur se charge de son logement et de ses repas grâce au forfait journalier. Vous n'avez ni caution à bloquer, ni essence à payer, ni constat à remplir.",
      "Nous demandons un acompte de 15 %. Le solde suit l'échéancier écrit dans le devis."
    ),
    { photo: img("fr/amies-cyclo-pousse-vieux-delhi", "En cyclo-pousse dans le vieux Delhi", "Amies étrangères dans un cyclo-pousse au milieu d'une rue animée du vieux Delhi"), ...S("Que faire à Delhi : vieille ville, jardins et musées",
      "**Delhi** se présente mal. On la traverse fatigué, dans les klaxons, et l'on veut fuir. Donnez-lui pourtant une vraie journée.",
      "Commencez dans les jardins, avec le **tombeau de Humayun**, puis marchez jusqu'à Sunder Nursery, un parc restauré où les Delhiites pique-niquent le dimanche. Après cette respiration, la vieille ville devient supportable, puis franchement drôle.",
      ol(
        "**Khari Baoli :** le marché aux épices. L'air pique, tout le monde éternue.",
        "**Jama Masjid :** la grande mosquée. Couvrez bras et jambes, évitez les heures de prière.",
        "**Paranthe Wali Gali :** une ruelle consacrée aux galettes farcies.",
        "**Agrasen ki Baoli :** un puits à degrés caché entre des immeubles de bureaux.",
        "**National Crafts Museum :** des artisans au travail et une cour paisible."
      ),
      "Vérifiez les jours de fermeture : le lundi pour le Fort Rouge, Akshardham et le temple du Lotus."
    ) },
    { photo: img("fr/couple-jardins-taj-mahal-agra", "Dans les jardins du Taj Mahal", "Couple de voyageurs dans les jardins fleuris du Taj Mahal à Agra"), ...S("Visiter le Taj Mahal : billets, horaires et lumière",
      "Pour **visiter le Taj Mahal**, un étranger paie ₹1’100, puis ₹200 pour entrer dans la salle des cénotaphes. Cela représente environ 12 francs. Les moins de 15 ans ne paient pas.",
      "Les portes s'ouvrent une demi-heure avant le lever du soleil. À cette heure, le marbre est gris-bleu, puis rose, puis blanc en moins de quarante minutes. Les groupes arrivent vers neuf heures.",
      ol(
        "Achetez les billets en ligne la veille.",
        "Choisissez la porte Est, souvent plus fluide, et demandez au chauffeur d'attendre au parking correspondant.",
        "Laissez au véhicule trépied, nourriture, briquet et gros sac.",
        "Observez de près les fleurs en pierres dures : certaines corolles comptent plusieurs dizaines de morceaux.",
        "Terminez par le musée ou par le côté mosquée, à l'ombre."
      ),
      "Une brume persistante masque parfois tout en décembre et en janvier. Une nuit sur place vous offre une deuxième chance que l'excursion d'un jour ne donne pas."
    ) },
    { photo: img("fr/selfie-panch-mahal-fatehpur-sikri", "Pause à Fatehpur Sikri", "Voyageurs prenant un selfie devant le Panch Mahal à Fatehpur Sikri"), ...S("Agra Inde : que voir en dehors du Taj Mahal",
      "**Agra** mérite mieux que sa réputation de ville de passage. Le **Fort Rouge**, à deux kilomètres du mausolée, abrita les empereurs moghols et leurs intrigues. L'entrée coûte ₹650 aux visiteurs étrangers.",
      "De l'autre côté de la Yamuna se trouve **Itimad-ud-Daulah**, un tombeau plus petit et plus ancien que le Taj. Il ressemble à un coffret en ivoire, et l'on y est souvent seul.",
      "À quarante kilomètres, **Fatehpur Sikri** fut capitale durant une quinzaine d'années avant d'être délaissée. Les palais de grès sont restés presque intacts, comme si la cour était partie la semaine dernière. Des guides improvisés vous aborderont au parking ; prenez-en un avec une carte officielle ou aucun.",
      "Côté table, ne partez pas sans un cornet de **petha**, ces cubes translucides de courge confite. Côté achats, réfléchissez deux fois avant de signer pour un plateau en marbre à expédier."
    ) },
    { photo: img("fr/voyageuses-fort-amber-jaipur", "Au fort d'Amber", "Voyageuses étrangères devant les remparts du fort d'Amber à Jaipur"), ...S("Jaipur que voir : fort d'Amber, City Palace et bazars",
      "**Jaipur** reçut sa couleur rose en 1876, pour la visite d'un prince britannique. La règle est restée : dans la vieille ville, les façades gardent cette teinte.",
      "Montez au **fort d'Amber** dès l'ouverture. La salle des miroirs, Sheesh Mahal, scintille encore sous une simple flamme. Nous conseillons la montée à pied ou en jeep plutôt qu'à dos d'éléphant, par égard pour les animaux.",
      "En redescendant, arrêtez-vous à **Panna Meena ka Kund**, un bassin à escaliers géométriques, puis devant le Jal Mahal posé sur son lac. L'après-midi, le **City Palace** et l'observatoire Jantar Mantar se visitent ensemble, à pied.",
      "Pour les tissus, cherchez les ateliers d'impression à la planche de Bagru ou de Sanganer. Vous verrez sécher des dizaines de mètres de coton au soleil. Pour les pierres précieuses, gardez votre portefeuille fermé, sauf si vous êtes du métier."
    ) },
    S("Voyage Inde 10 jours : ajouter Varanasi en avion",
      "Avec dix jours, la bonne idée consiste à finir au bord du Gange. Après la boucle de Delhi, Jaipur et Agra, prenez l'avion plutôt que la route :",
      ol(
        "Jours 1 à 6 : l'itinéraire de base, avec une nuit à Delhi à la fin.",
        "Jour 7 : vol du matin pour Varanasi, environ une heure et demie.",
        "Jour 8 : barque à l'aube, ruelles, cérémonie du soir.",
        "Jour 9 : Sarnath, puis vol vers Delhi.",
        "Jour 10 : dernière matinée et départ."
      ),
      "La route directe d'Agra à Varanasi dépasse 600 kilomètres. Elle se fait en une longue journée, sans grand intérêt en chemin. L'avion coûte souvent moins qu'une nuit d'hôtel supplémentaire.",
      "Pour l'arrivée et les visites sur place, réservez une voiture locale. Les tarifs figurent sur notre page en anglais consacrée aux [taxis à Varanasi](/popular-routes/cab-service-in-varanasi)."
    ),
    { photo: img("fr/groupe-barque-gange-varanasi", "Sur le Gange à Varanasi", "Groupe de voyageurs dans une barque sur le Gange devant les ghats de Varanasi"), ...S("Varanasi Inde : lever du soleil sur le Gange",
      "Aucune ville ne divise autant. À **Varanasi**, que les anciens guides appellent Bénarès, la vie entière se déroule au bord du fleuve : on se lave, on prie, on joue au cricket, on dit adieu aux morts.",
      "Réservez une barque à rames pour l'aube. Depuis l'eau, les quatre-vingts ghats défilent lentement et la foule se fait silhouette. Vers sept heures, buvez un thé dans un gobelet de terre cuite, que l'on jette après usage.",
      "Près des bûchers de Manikarnika, rangez l'appareil photo et passez sans vous attarder. Des hommes demandent parfois de l'argent pour le bois de crémation ; ils ne représentent aucune œuvre.",
      "Les voitures n'entrent pas dans la vieille ville. Prenez un petit sac pour la nuit, portez de bonnes sandales et demandez à l'hôtel d'envoyer quelqu'un vous chercher. Seul, on tourne en rond, ce qui a aussi son charme."
    ) },
    { photo: img("fr/visiteurs-temples-khajuraho", "Temples sculptés de Khajuraho", "Visiteurs levant les yeux vers les sculptures d'un temple en pierre à Khajuraho"), ...S("Khajuraho et Orchha : 13 jours par la route",
      "Pour les amoureux de pierre sculptée, la plus belle variante quitte Agra vers le sud. Elle traverse le Madhya Pradesh, où le tourisme se fait discret.",
      ol(
        "**Gwalior**, 120 kilomètres après Agra : une forteresse ornée de céramiques bleues.",
        "**Orchha**, une ou deux nuits : palais et cénotaphes au bord de la Betwa, singes compris.",
        "**Khajuraho**, deux nuits : une vingtaine de temples des Xe et XIe siècles, connus pour quelques scènes érotiques et admirables pour tout le reste.",
        "**Varanasi**, deux nuits : environ 400 kilomètres, la journée la plus longue."
      ),
      "Le circuit se termine à Varanasi, d'où vous volez vers Delhi. Le retour à vide de la voiture, environ 820 kilomètres, apparaît alors séparément dans le devis. Nous le disons d'emblée, car c'est la question que tout le monde pose à la fin.",
      "Le DFAE invite à se renseigner sur les zones reculées de cet État et de l'Uttar Pradesh. Les axes touristiques ci-dessus sont fréquentés ; restez-y et roulez de jour."
    ) },
    { photo: img("fr/voyageuses-mur-peint-rishikesh", "Halte à Rishikesh", "Voyageuses devant un mur peint de couleurs vives à Rishikesh"), ...S("Itinéraire Inde 3 semaines : le Gange et l'Himalaya",
      "Trois semaines permettent de passer de la plaine à la montagne. Après les treize jours précédents et le retour à Delhi, il en reste huit pour respirer :",
      ol(
        "**Rishikesh, trois nuits :** 240 kilomètres au nord de Delhi. Yoga le matin, ponts suspendus, prière du soir au bord de l'eau.",
        "**Haridwar, un arrêt :** de janvier à avril 2027, l'Ardh Kumbh y attire des foules immenses. Évitez les grandes dates de bain.",
        "**Chandigarh, une nuit :** la ville dessinée par Le Corbusier, enfant de La Chaux-de-Fonds.",
        "**Dharamsala, trois nuits :** monastères tibétains, sentiers et cèdres.",
        "**Delhi, une nuit :** en avion depuis Kangra ou par la route."
      ),
      "Dormir à 1’700 mètres après la chaleur du Gange fait un bien fou. Emportez une polaire, même en octobre.",
      "Pour la partie montagne, la page [voiture avec chauffeur en Inde](" + HUB + ") décrit les temps de route et les étapes de repos."
    ) },
    S("Que voir en Inde du Nord selon vos envies",
      table(
        ["Vous aimez", "Allez à", "Nuits"],
        [
          ["Les palais moghols", "Agra et Delhi", "3"],
          ["Les couleurs et l'artisanat", "Jaipur, Bagru", "2"],
          ["La spiritualité", "Varanasi, Rishikesh", "4"],
          ["Les temples sculptés", "Khajuraho, Orchha", "3"],
          ["La cuisine", "Vieux Delhi, Amritsar", "3"],
          ["Les animaux", "Ranthambore", "2"],
          ["La montagne", "Dharamsala, Shimla", "4"],
        ]
      ),
      "Choisissez deux lignes, trois au plus. C'est la meilleure manière de répondre à la question **que voir en Inde** sans finir avec une liste de vingt noms et aucun souvenir précis.",
      "Le **Ladakh** séduit les randonneurs, mais il suit un autre calendrier, de juin à septembre, et demande un temps d'acclimatation. Gardez-le pour un voyage à part."
    ),
    S("Climat Inde du Nord : quand partir depuis la Suisse",
      table(
        ["Vacances romandes", "Temps à Delhi", "Notre avis"],
        [
          ["Relâches de février", "24° le jour, 11° la nuit", "Excellent"],
          ["Pâques, fin mars ou avril", "31° à 37°", "Chaud, visites tôt"],
          ["Été, juillet et août", "34° à 36°, 9 jours de pluie", "Possible avec souplesse"],
          ["Octobre", "33° le jour, 20° la nuit", "Bon, meilleur en fin de mois"],
          ["Noël", "22° le jour, 8° la nuit", "Beau, mais brume et prix élevés"],
        ],
        "Moyennes 1991–2020 du service météorologique indien, arrondies. Les dates de vacances varient selon le canton."
      ),
      "Pour un voyage en **Inde en février**, réservez les hôtels dès l'automne. Pour l'**Inde en octobre**, visez la seconde quinzaine, quand l'air s'allège.",
      "L'**Inde en août** garde ses partisans : campagne verte, sites tranquilles, chambres moins chères. Glissez un jour de réserve dans le programme, car une averse peut bloquer une route pendant trois heures.",
      "En novembre et en décembre, la pollution de Delhi gêne les personnes fragiles. Passez-y une seule nuit et partez vers Jaipur."
    ),
    S("Vol Genève Delhi et vacances scolaires romandes",
      "Depuis **Genève**, il faut une correspondance. SWISS relie Zurich à Delhi sans escale en huit heures environ ; le train jusqu'à l'aéroport de Zurich reste une solution confortable pour les habitants de Vaud, Fribourg, Neuchâtel ou du Jura.",
      "Beaucoup de vols se posent tard le soir ou en pleine nuit. Réservez donc la première chambre à Aerocity, à quelques minutes du terminal. Vous traverserez Delhi le lendemain, reposés.",
      ol(
        "Vaud, Genève et Valais n'ont pas toujours les mêmes semaines de relâches. Comparez les prix d'un samedi à l'autre.",
        "Un départ en milieu de semaine coûte souvent moins cher.",
        "Pour six jours sur place, posez cinq jours de congé et utilisez deux week-ends.",
        "Le décalage est de quatre heures et demie en hiver, trois heures et demie en été."
      ),
      "Au retour, l'avion de nuit arrive tôt à Zurich. Vous serez chez vous à midi, avec du safran dans la valise et une envie de sieste."
    ),
    S("Circuit privé, voyage sur mesure ou voyage organisé ?",
      table(
        ["Formule", "Atout", "Limite"],
        [
          ["Circuit privé avec chauffeur", "Liberté et prix clair pour la route", "Hôtels à réserver soi-même"],
          ["Voyage sur mesure en agence suisse", "Tout est réglé, garantie de voyage", "Coût nettement plus élevé"],
          ["Voyage organisé en groupe", "Guide francophone, compagnie", "Horaires imposés"],
          ["Train et taxis au jour le jour", "Budget serré", "Fatigue et billets introuvables"],
        ]
      ),
      "Go India Cab propose la première formule. Nous ne vendons ni vols, ni hôtels, ni forfaits. Si vous voulez un guide francophone du premier au dernier jour, une agence spécialisée de Suisse romande vous conviendra mieux.",
      "Entre les deux, il existe un bon compromis : votre voiture en continu et un guide local parlant français pour une demi-journée à Agra ou à Jaipur. Demandez-le tôt pour les mois d'hiver.",
      "Pour huit personnes ou plus, un minibus remplace deux voitures. Le prix total augmente peu, l'ambiance beaucoup."
    ),
    S("Train Delhi–Agra ou voiture : que choisir ?",
      table(
        ["Critère", "Train rapide", "Voiture avec chauffeur"],
        [
          ["Durée porte à porte", "Environ 3 h 30", "Environ 4 h"],
          ["Bagages", "À porter soi-même", "Dans le coffre"],
          ["Fatehpur Sikri", "Taxi à trouver", "Sur le chemin"],
          ["Souplesse", "Horaire fixe", "Vous décidez"],
          ["Pour qui", "Une excursion d'un jour, seul ou à deux", "Un circuit de plusieurs étapes"],
        ]
      ),
      "Soyons honnêtes : pour voir uniquement le Taj Mahal, le **train de Delhi à Agra** est excellent. Il part tôt et roule vite. Dès que vous continuez vers Jaipur, la voiture reprend l'avantage.",
      "L'autoroute de la Yamuna compte parmi les meilleures du pays. Les péages s'ajoutent au tarif ; leur détail figure dans notre page sur les [péages Delhi–Agra](/delhi-to-agra-toll-charges), en anglais."
    ),
    S("Une journée sur la route avec votre chauffeur",
      "Huit heures. La voiture attend devant l'hôtel, le coffre avale les valises, une bouteille d'eau roule sous le siège. Les premiers kilomètres se font entre écoliers en uniforme et tracteurs chargés de canne à sucre.",
      "Dix heures. Arrêt dans un **dhaba**, le relais routier indien. Le thé bout avec du lait et du gingembre. Le chauffeur sait quelles toilettes sont propres, et cela n'a pas de prix.",
      "Midi et demi. Un village potier, une photo, trois enfants qui demandent votre prénom. Vous repartez avec dix minutes de retard et le sourire.",
      "Quinze heures. Vous arrivez avant la grande chaleur du soir et les embouteillages. Le chauffeur vous indique l'heure du lendemain par message et rejoint son logement.",
      "Voilà le vrai luxe de cette façon de voyager. On ne court pas derrière un train, on regarde par la fenêtre."
    ),
    { photo: img("uae/visitor-with-local-women-colourful-scarves", "Rencontre avec deux habitantes", "Voyageuse souriante entre deux femmes indiennes aux voiles jaune et rose"), ...S("Inde femme seule : voyager en confiance dans le Nord",
      "Des milliers de femmes visitent l'**Inde seules** chaque année et en reviennent enchantées. Le DFAE recommande pourtant une prudence accrue, et il serait malhonnête de le taire.",
      ol(
        "Faites-vous chercher à l'aéroport par une personne dont vous connaissez le nom.",
        "Arrivez à chaque hôtel avant la tombée de la nuit.",
        "Asseyez-vous à l'arrière et partagez votre position avec un proche.",
        "Portez un pantalon ample et un grand foulard.",
        "Refusez les selfies qui vous mettent mal à l'aise. Un «no» suffit, sans excuse.",
        "Gardez le 112, numéro d'urgence national, en favori."
      ),
      "Un même chauffeur pendant tout le circuit rassure beaucoup de voyageuses. Si le courant ne passe pas, écrivez-nous et nous cherchons une solution.",
      "Le compartiment des femmes existe dans le métro de Delhi. Il est en tête de rame et signalé en rose."
    ) },
    { photo: img("fr/couple-diner-restaurant-hotel-inde", "Dîner à l'hôtel", "Couple de voyageurs à table dans le restaurant d'un hôtel en Inde"), ...S("Que manger en Inde du Nord sans tomber malade",
      "La cuisine du Nord repose sur le blé, les lentilles, le yaourt et le beurre clarifié. Elle est moins piquante qu'on ne le craint.",
      ol(
        "**Dal makhani :** lentilles noires mijotées une nuit entière.",
        "**Tandoori roti :** pain cuit contre la paroi d'un four en terre.",
        "**Chole bhature :** pois chiches et beignet soufflé, un petit-déjeuner de champion.",
        "**Thali :** un plateau avec un peu de tout, idéal pour goûter.",
        "**Jalebi :** spirale frite et sirupeuse, à partager."
      ),
      "Mangez chaud, là où les familles indiennes font la queue. Évitez glaçons, crudités et fruits déjà pelés. L'eau du robinet ne se boit pas, même pour les dents si vous êtes sensible.",
      "Les végétariens sont ici chez eux. Les personnes intolérantes au gluten doivent prévenir en cuisine : demandez du riz et méfiez-vous des fritures."
    ) },
    S("Visa, argent et téléphone avant le circuit",
      "Le passeport suisse exige un visa. La version électronique coûte 10 ou 25 dollars pour 30 jours ; tout est expliqué dans le guide [Visa Inde pour les Suisses](/fr-ch/visa-inde-suisse).",
      table(
        ["Sujet", "Ce qu'il faut savoir"],
        [
          ["Monnaie", "100 roupies valent un peu moins d'un franc"],
          ["Retraits", "Distributeurs dans les agences bancaires"],
          ["Prises", "Type C souvent compatible ; prenez un adaptateur de type D"],
          ["Téléphone", "Carte SIM locale avec passeport, ou eSIM avant le départ"],
          ["Pourboire du chauffeur", "₹300 à ₹500 par jour pour la voiture, si vous êtes contents"],
          ["Retour en Suisse", "150 francs de marchandises par personne sans TVA"],
        ]
      ),
      "Prévenez votre banque de vos dates. Une carte bloquée le premier soir gâche l'ambiance. Gardez aussi l'équivalent de cent francs en billets, séparé du reste.",
      "Et notez la Helpline du DFAE, +41 800 24-7-365, qui répond jour et nuit."
    ),
    S("Sept erreurs dans un premier itinéraire en Inde",
      ol(
        "Mettre Jaisalmer, Varanasi et Goa dans les mêmes deux semaines.",
        "Prévoir une longue étape le lendemain du vol de nuit.",
        "Réserver un vol intérieur trois heures avant le vol pour l'Europe.",
        "Oublier le vendredi du Taj Mahal et le lundi du Fort Rouge.",
        "Choisir une berline pour quatre adultes et quatre valises.",
        "Accepter une voiture à prix cassé sans facture ni plaque commerciale jaune.",
        "Remplir chaque après-midi au lieu d'en laisser un libre."
      ),
      "La sixième erreur mérite un mot. En Inde, un véhicule de location avec chauffeur porte une **plaque jaune à lettres noires**. Une plaque blanche signale une voiture privée, qui n'est pas assurée pour transporter des clients.",
      "Quant à la dernière, elle se corrige d'elle-même vers le quatrième jour, quand toute la famille réclame la piscine."
    ),
    S("Réserver votre circuit : les informations à envoyer",
      "Un message [WhatsApp](" + WA + ") ou le formulaire de cette page suffit. Indiquez :",
      ol(
        "Vos dates, avec les numéros de vol si vous les avez.",
        "Le nombre d'adultes et l'âge des enfants.",
        "Le nombre de grandes valises.",
        "Les villes souhaitées et le rythme : tranquille ou soutenu.",
        "Le véhicule qui vous tente."
      ),
      "Nous répondons en anglais, ou en français avec l'aide d'un traducteur, et joignons un devis écrit : itinéraire, kilomètres inclus, prix du kilomètre supplémentaire et frais annexes. Rien ne vous engage avant l'acompte de 15 %.",
      "Avant votre départ, vous recevez le nom du chauffeur, son numéro et celui de la plaque. Il ne vous reste qu'à chercher votre nom sur la pancarte."
    ),
  ],
  faqs: [
    Q("Combien coûte un circuit en Inde du Nord avec chauffeur ?", "Pour six jours, 181 francs en berline, 222 en Ertiga et 250 en Innova Crysta, pour toute la voiture. Péages, parkings et taxes s'ajoutent."),
    Q("Quel est le meilleur itinéraire pour une première visite ?", "Delhi, Jaipur, Agra, puis retour à Delhi. Ajoutez Varanasi en avion si vous disposez de dix jours."),
    Q("Quels sont les prix d'un voyage en Inde du Nord en 2027 ?", "Pour deux, comptez environ 976 francs sur six jours avec berline, hôtels moyens, repas et entrées, hors vol et visa. C'est une estimation, pas un forfait."),
    Q("Peut-on faire Delhi, Agra et Jaipur en cinq jours ?", "Oui, en réduisant Delhi à une demi-journée. Six jours sont plus agréables."),
    Q("Quelle est la distance entre Delhi, Agra et Jaipur ?", "Environ 230 kilomètres de Delhi à Agra, 240 d'Agra à Jaipur et 280 de Jaipur à Delhi."),
    Q("Quand partir en Inde du Nord ?", "D'octobre à mars. Février et novembre offrent le meilleur équilibre entre chaleur, lumière et ciel sec."),
    Q("Dans quelle langue parle-t-on avec le chauffeur ?", "En anglais simple, le plus souvent. Des guides francophones se réservent à la demi-journée à Agra et à Jaipur."),
    Q("Les hôtels sont-ils inclus ?", "Non. Vous les choisissez et les payez directement. Nous adaptons la route à vos adresses."),
    Q("Existe-t-il un vol direct Genève–Delhi ?", "Non. Passez par Zurich, d'où SWISS vole sans escale, ou par une autre grande ville européenne ou du Golfe."),
    Q("Faut-il ajouter Khajuraho ?", "Oui, si vous aimez l'art et que vous avez au moins douze jours. Sinon, gardez du temps pour Varanasi."),
    Q("Un enfant de cinq ans supporte-t-il ce circuit ?", "Oui, avec des étapes de cinq heures au maximum, une piscine à l'hôtel et votre propre siège auto."),
    Q("Peut-on terminer le voyage à Varanasi ?", "Oui. Vous prenez un vol pour Delhi, et le retour à vide de la voiture est indiqué dans le devis."),
    Q("Est-ce que la voiture reste avec nous en ville ?", "Oui, pendant la journée et dans la limite des kilomètres prévus. Dans les ruelles, le chauffeur vous dépose et vous reprend."),
    Q("Quel véhicule pour quatre adultes avec bagages ?", "L'Innova Crysta. Un Ertiga suffit avec des sacs souples."),
    Q("Combien de temps à l'avance faut-il réserver ?", "Deux à trois mois pour la période d'octobre à mars, davantage pour Noël."),
    Q("Quels jours les monuments sont-ils fermés ?", "Le Taj Mahal ferme le vendredi. À Delhi, le Fort Rouge, Akshardham et le temple du Lotus ferment le lundi."),
  ],
}
