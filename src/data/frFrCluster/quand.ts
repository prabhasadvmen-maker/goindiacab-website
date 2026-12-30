import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, L, img, type FrPage } from "./shared"

// Climate: same averages and monsoon dates as the German season guide (India Meteorological Department). Festivals 2027 as there.
// Safety and health: diplomatie.gouv.fr, December 2026. Budget: own estimates; car prices from the approved rates, about ₹100 per euro.
const FD = "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/inde/"

export const quand: FrPage = {
  slug: "quand-partir-en-inde",
  guide: true,
  navTitle: "Quand partir en Inde ?",
  navNote: "Climat mois par mois, mousson, fêtes 2027, sécurité et budget pour 2 ou 3 semaines",
  metaTitle: "Quand partir en Inde en 2027 ? Climat, mousson, prix taxi",
  metaDescription: "Quand partir en Inde en 2027 : climat mois par mois, mousson, fêtes et budget. Avec les tarifs de taxi depuis Delhi pour chaque taille de groupe.",
  h1: "Quand partir en Inde ?",
  h1Tagline: "Climat et taxi en 2027",
  h1Stacked: true,
  primaryKeyword: "quand partir en inde",
  ctaHeading: "Vos dates sont fixées ? Parlons du trajet",
  intro:
    "La bonne date dépend de trois choses : la région, votre résistance à la chaleur et vos vacances. L'Inde connaît un hiver doux, un printemps brûlant et une **mousson** qui avance du sud vers le nord. Ce guide compare les mois sans embellir, puis répond aux deux autres grandes questions : **combien coûte le voyage** et **peut-on partir en ce moment** ?",
  quick: {
    q: "Quelle est la meilleure période pour partir en Inde ?",
    a: "**D'octobre à mars** pour Delhi, Agra, le Rajasthan et Varanasi. **Février et mars** offrent le meilleur mélange de soleil et de douceur. Avril à juin est très chaud, souvent plus de 40 °C. La **mousson** touche le Nord de fin juin à fin septembre. Pour deux semaines, comptez environ **1 200 à 1 800 € par personne** en voyage simple ou confortable, vol compris.",
  },
  hero: img("voyageurs-arches-fort-amber", "Sous les arches du fort d'Amber, Jaipur", "Cinq voyageurs en vêtements légers sous un pavillon de marbre aux arches festonnées"),
  sections: [
    S("Quand partir en Inde : tableau mois par mois",
      table(
        ["Mois", "Delhi, le jour", "Delhi, la nuit", "Notre avis pour le Nord"],
        [
          ["Janvier", "20 °C", "8 °C", "Frais, brouillard, belle lumière à midi"],
          ["Février", "24 °C", "11 °C", "Excellent"],
          ["Mars", "30 °C", "16 °C", "Excellent, Holi"],
          ["Avril", "37 °C", "21 °C", "Chaud, visites tôt le matin"],
          ["Mai", "40 °C", "26 °C", "Très chaud, à éviter en ville"],
          ["Juin", "39 °C", "28 °C", "Très chaud, premières pluies"],
          ["Juillet", "36 °C", "28 °C", "Mousson"],
          ["Août", "34 °C", "27 °C", "Mousson, paysages verts"],
          ["Septembre", "34 °C", "25 °C", "La pluie diminue"],
          ["Octobre", "33 °C", "20 °C", "Très bien, surtout la deuxième moitié"],
          ["Novembre", "28 °C", "13 °C", "Excellent, air parfois pollué"],
          ["Décembre", "23 °C", "8 °C", "Bien, nuits froides"],
        ],
        "Températures moyennes à Delhi, arrondies."
      ),
      "Ce sont des moyennes. En mai, certains jours dépassent 44 °C. En janvier, il fait parfois moins de 4 °C au petit matin, et beaucoup de chambres d'hôtel n'ont pas de chauffage.",
      "Si vous avez le choix, visez la période entre le **10 février et le 20 mars**. Les journées sont longues, le brouillard est parti et la grande chaleur n'est pas encore là."
    ),
    S("Tarifs taxi 2027 : le même prix toute l'année",
      "Nos tarifs de taxi ne changent pas avec la saison. En décembre, ce sont les hôtels qui augmentent ; en juillet, ils baissent souvent.",
      fleetTable("frEu", [7, 15], "Tarifs 2027 par véhicule : 250 km par jour et ₹500 pour le chauffeur compris, à environ ₹100 pour 1 €. Péages, parking, taxes et GST en plus."),
      "En pleine chaleur, réservez un véhicule plus grand que nécessaire : la climatisation refroidit mieux quand la cabine n'est pas pleine."
    ),
    S("La meilleure période selon la région",
      table(
        ["Région", "Idéal", "À éviter"],
        [
          ["Delhi, Agra, Jaipur", "Octobre à mars", "Mai et juin"],
          ["Jodhpur, Jaisalmer, Udaipur", "Novembre à février", "Avril à juin"],
          ["Varanasi, Khajuraho", "Octobre à mars", "Mai à août"],
          ["Rishikesh et Haridwar", "Octobre, novembre, février à avril", "Juillet et août"],
          ["Shimla et Manali", "Mars à juin, ou l'hiver pour la neige", "Juillet et août"],
          ["Goa et Kerala", "Décembre à mars", "Juin et juillet"],
          ["Ladakh", "Juin à septembre", "Octobre à mai par la route"],
        ]
      ),
      "Un même mois peut donc être parfait à un endroit et pénible à un autre. En juillet, Agra est moite pendant que le Ladakh est sec et ensoleillé.",
      "Notre entreprise est basée à **Delhi** et travaille dans le nord du pays. Nous parlons du Sud et du Ladakh pour vous aider à comparer, mais nous n'y organisons pas de circuits."
    ),
    { photo: img("couple-bazar-indien", "Promenade dans un bazar indien", "Un homme en tee-shirt rouge et une femme en bleu sourient entre les étals de colliers et de bracelets d'un bazar"), ...S("Partir en Inde en octobre ou novembre",
      "La mousson vient de finir. L'air est lavé, les champs sont verts et les lacs du Rajasthan sont pleins. En octobre, le milieu de journée reste chaud ; en novembre, on marche des heures sans y penser.",
      "C'est aussi la saison des grandes fêtes. Pour **Diwali**, les maisons brillent de petites lampes, les bazars débordent et tout le monde offre des sucreries. En 2027, la fête tombe le **29 octobre**, en plein dans les vacances de la Toussaint pour beaucoup de familles françaises.",
      "Le revers : les hôtels sont pleins et les routes chargées. Réservez deux à trois mois avant. Le soir de Diwali, beaucoup de commerces ferment tôt.",
      "En novembre, la **pollution** augmente à Delhi. Si vous avez de l'asthme ou de jeunes enfants, passez une seule nuit dans la capitale et partez vite vers les petites villes.",
      "La foire aux chameaux de **Pushkar** se tient le même mois. Le programme du désert est dans notre [circuit au Rajasthan](" + L.raj + ")."
    ) },
    S("Partir en Inde en décembre ou janvier",
      "Pour beaucoup de Français, c'est le moment de fuir la grisaille. À Udaipur ou à Jodhpur, on déjeune dehors en chemise. Le soir, il faut une **vraie veste**, un bonnet et des chaussettes chaudes, surtout dans le désert.",
      "Le problème de cette saison s'appelle le **brouillard**. De la fin décembre à la fin janvier, il recouvre souvent Delhi, Agra et Varanasi jusqu'au milieu de la matinée. Des trains ont plusieurs heures de retard, et le Taj Mahal disparaît complètement.",
      ol(
        "Ne prévoyez pas de vol intérieur le matin de votre départ pour la France.",
        "Visitez le Taj Mahal vers 11 h, ou restez deux nuits à Agra.",
        "Demandez une couverture supplémentaire à l'hôtel.",
        "Gardez les longues étapes pour la fin de matinée."
      ),
      "Entre Noël et le 2 janvier, les prix de Jaipur, d'Udaipur et de Goa atteignent leur sommet. Partez une semaine plus tard, et la même chambre coûte souvent nettement moins."
    ),
    { photo: img("voyageurs-fete-holi-inde", "Holi, la fête des couleurs", "Deux voyageurs couverts de poudre rose et rouge lèvent des ballons colorés pendant la fête de Holi"), ...S("Partir en Inde en février ou mars",
      "Les matins sont frais, les après-midi chauds, les jardins en fleurs. Les oiseaux migrateurs sont encore là et la foule des fêtes est repartie. Que vous alliez à Agra, à Varanasi ou à Rishikesh, tout est agréable.",
      "Le printemps apporte **Holi**, la fête des couleurs. En 2027, elle a lieu le **22 mars**. Le matin, les rues se remplissent de poudre rose, verte et jaune, de musique et de seaux d'eau. Vers midi, tout s'arrête, et la ville va se laver.",
      "Portez de vieux vêtements blancs, de l'huile dans les cheveux et des lunettes. Fêtez Holi dans la cour de votre hôtel ou chez une famille plutôt que dans la foule. Certains groupes d'hommes ont bu, et les femmes y sont parfois importunées.",
      "Ce matin-là, nous ne prévoyons pas de route. Les magasins sont fermés et les voitures aussi sont repeintes.",
      "Après le 20 mars, la chaleur monte vite. Commencez votre circuit par le désert et finissez par la montagne."
    ) },
    S("Partir en Inde en avril, mai ou juin : la chaleur",
      "Soyons francs : visiter un fort à 14 h avec 43 °C n'est pas un plaisir. La pierre brûle, l'eau se boit par litres et les enfants craquent. Si vous n'aimez pas la chaleur, ne partez pas dans la plaine en mai.",
      "Il existe pourtant trois bonnes raisons de venir. Les hôtels baissent leurs prix. Les tigres de Ranthambore se rapprochent des points d'eau. Et l'e-Visa de 30 jours ne coûte que **10 $** pour une arrivée entre avril et juin.",
      h3("Le programme qui fonctionne quand même"),
      "Monument à 6 h, petit déjeuner à 9 h, route climatisée, sieste, piscine, promenade après 18 h. Deux jours à Agra et Jaipur, puis cap au nord vers Rishikesh ou les collines de l'Himalaya.",
      "Les **vacances de Pâques** tombent juste au début de la chaleur. Avec des enfants, choisissez des hôtels avec bassin et limitez le Rajasthan aux villes de l'est."
    ),
    S("La mousson en Inde : quand, où et à quel point ?",
      "La **mousson en Inde** arrive au Kerala vers le **1er juin**, remonte le pays et touche Delhi autour du **27 juin** en année normale. Elle se retire du Nord vers la fin de septembre. Une avance ou un retard d'une ou deux semaines est courant.",
      table(
        ["Région", "Mousson habituelle", "Effet sur le voyage"],
        [
          ["Kerala, Goa, Mumbai", "Juin à septembre", "Pluies très fortes, mer dangereuse"],
          ["Delhi, Agra", "Fin juin à fin septembre", "Averses, rues inondées pendant quelques heures"],
          ["Rajasthan", "Juillet à mi-septembre", "Moins de pluie, campagne verte"],
          ["Varanasi", "Fin juin à fin septembre", "Fleuve haut, barques parfois arrêtées"],
          ["Uttarakhand, Himachal", "Juillet à mi-septembre", "Glissements de terrain, routes coupées"],
        ],
        "Dates moyennes, variables d'une année à l'autre."
      ),
      "Il ne pleut pas du matin au soir. Souvent, le ciel devient noir, l'eau tombe pendant une heure, puis le soleil revient. C'est l'**humidité** qui fatigue le plus.",
      "France Diplomatie a publié en novembre 2026 un message de vigilance sur le phénomène **El Niño**, qui peut perturber le climat. Suivez les prévisions du service météo indien la semaine avant le départ."
    ),
    S("Climat de l'Inde du Nord : désert, plaine et montagne",
      h3("Le Rajasthan"),
      "L'air y est sec. Le jour, le soleil tape même en décembre ; la nuit, la température chute. Dans un camp du désert, on dîne en doudoune et on déjeune en tee-shirt. En mai, Jaisalmer et Bikaner comptent parmi les villes les plus chaudes du pays.",
      h3("La plaine du Gange"),
      "Agra, Khajuraho et Varanasi sont plus humides. L'hiver apporte le brouillard, l'été une chaleur lourde. La meilleure lumière se trouve en octobre, juste après les pluies, et en février.",
      h3("Le pied de l'Himalaya"),
      "À Rishikesh, les nuits sont fraîches de novembre à mars. Le printemps est idéal pour le yoga et la marche. En été, la ville est chaude, mais le vent du soir descend des montagnes. En juillet et août, les pluies rendent la route incertaine.",
      "Un circuit qui traverse les trois demande une valise en couches : un tee-shirt, une chemise, une polaire et un coupe-vent font mieux qu'un gros manteau."
    ),
    S("Noël et le Nouvel An en Inde",
      "Passer les fêtes sous un ciel bleu est tentant. C'est possible, avec quelques précautions. Dans les grandes villes, Noël est un jour férié, et les hôtels organisent souvent un dîner. À Udaipur et à Jaipur, le **31 décembre**, beaucoup d'établissements imposent un repas de gala payant. Demandez-le avant de réserver, car il peut coûter plus que la chambre.",
      "Les familles indiennes voyagent aussi à cette période. Amber et le Taj Mahal sont pleins dès 9 h. Entrez à l'ouverture ou une heure et demie avant la fermeture.",
      ol(
        "Réservez hôtels et voiture au plus tard en septembre.",
        "Gardez un jour libre avant le vol de retour.",
        "Choisissez des chambres avec un petit radiateur.",
        "Évitez de traverser la plaine avant 9 h du matin."
      ),
      "Si votre employeur vous laisse le choix, partez plutôt autour du **10 janvier** ou début février. Il y a moins de monde et l'accueil est plus détendu."
    ),
    S("Avec des enfants, des parents âgés ou pour un voyage à deux",
      table(
        ["Voyageurs", "Mois conseillés", "Pourquoi"],
        [
          ["Jeunes enfants", "Novembre, février", "Ni grande chaleur ni froid du matin"],
          ["Adolescents", "Octobre à mars", "Holi, chameaux et rafting"],
          ["Parents âgés", "Février, mars", "Pas de brouillard, marches à la fraîche"],
          ["Couples", "Novembre, février", "Terrasses le soir et belle lumière"],
          ["Photographes", "Octobre, mars", "Air plus clair et couleurs fortes"],
        ]
      ),
      "Les enfants supportent mieux un climat stable qu'un programme parfait. Deux villes en dix jours, avec une piscine, leur laissent de meilleurs souvenirs que six forts.",
      "Avec des parents, comptez les escaliers avant les kilomètres. Demandez une chambre en bas, un déjeuner assis et une pause toutes les deux heures. Une Innova Crysta est plus facile d'accès qu'une berline, car on y monte sans se plier."
    ),
    S("Tigres et oiseaux : la saison des parcs",
      "À **Ranthambore**, entre Agra et Jaipur, les zones principales sont ouvertes en général d'octobre à juin et ferment pendant les pluies. En hiver, les safaris du matin sont glacés : emportez un bonnet et des gants. En avril et mai, la végétation est sèche et les tigres viennent boire, mais il fait très chaud.",
      "Les places sont limitées et se réservent avec le numéro de passeport. Prenez deux ou trois sorties, car aucune ne garantit une rencontre. Le paysage de lacs et de ruines vaut déjà le déplacement.",
      "Les amateurs d'oiseaux préfèrent **Bharatpur**, près de Fatehpur Sikri. De novembre à février, des milliers d'oiseaux migrateurs s'y posent. On visite en vélo ou en rickshaw, dans un silence rare en Inde. Une demi-journée suffit, et l'arrêt s'intègre très bien sur la route entre Agra et Jaipur."
    ),
    S("Dix jours en février : un exemple qui marche",
      ol(
        "**Jour 1 :** arrivée à Delhi, repos, promenade dans les jardins de Lodi en fleurs.",
        "**Jour 2 :** vieille ville le matin, musée l'après-midi.",
        "**Jour 3 :** route vers Agra à 9 h, fort et coucher du soleil.",
        "**Jour 4 :** Taj Mahal à l'aube, Fatehpur Sikri, nuit à Jaipur.",
        "**Jour 5 :** Amber et bazars.",
        "**Jour 6 :** vol ou route vers Udaipur.",
        "**Jours 7 et 8 :** lacs, palais, cours de cuisine.",
        "**Jour 9 :** vol vers Delhi, achats.",
        "**Jour 10 :** retour en France."
      ),
      "Le même programme en mai demanderait deux jours de plus et beaucoup moins de visites. C'est cela, choisir sa saison : ce n'est pas seulement une question de confort, mais aussi de tout ce que vous avez le temps de voir."
    ),
    S("Partir en juillet ou en août : bonne ou mauvaise idée ?",
      "Pour les enseignants et les familles, l'été est souvent la seule possibilité. **Partir en Inde** à ce moment-là est faisable, à condition de choisir les bons endroits.",
      ol(
        "**Oui :** Udaipur, dont les lacs se remplissent, et les collines vertes autour.",
        "**Oui :** Jaipur et Agra, avec peu de visiteurs et des hôtels moins chers.",
        "**Oui, mais autrement :** le Ladakh, sec en été, en avion et avec du repos à l'arrivée.",
        "**Non :** les routes de montagne de l'Uttarakhand et de l'Himachal.",
        "**Non :** les plages de Goa et du Kerala, sauf pour l'ayurvéda à l'intérieur."
      ),
      "Glissez dans la valise des sandales qui sèchent vite, une cape légère et deux sacs étanches. Prévoyez un jour libre par semaine. Et lisez le programme court du [Triangle d'or](" + L.tri + ") : trois villes, de bonnes routes et toujours un musée quand il pleut."
    ),
    S("Fêtes et jours importants en 2027",
      table(
        ["Date 2027", "Événement", "Ce que cela change"],
        [
          ["14 janvier au 20 avril", "Ardh Kumbh Mela à Haridwar", "Foules immenses, routes fermées certains jours"],
          ["26 janvier", "Fête de la République", "Défilé et rues bloquées à Delhi"],
          ["22 mars", "Holi", "Pas de circulation le matin"],
          ["15 août", "Fête de l'Indépendance", "Contrôles renforcés, Fort Rouge fermé avant et pendant"],
          ["9 octobre", "Dussehra", "Processions le soir"],
          ["29 octobre", "Diwali", "Hôtels et trains complets"],
          ["Novembre", "Foire de Pushkar", "Chambres rares et chères"],
        ],
        "Les fêtes religieuses suivent le calendrier lunaire. Un jour de décalage est possible selon la région."
      ),
      "Une fête peut être le sommet d'un voyage ou un gros embouteillage. Tout dépend de la préparation. Dites-nous si vous voulez la vivre ou l'éviter, et nous adaptons les heures de route.",
      "Le **Taj Mahal** ferme tous les vendredis. Le Fort Rouge et le temple du Lotus ferment le lundi. Placez ces jours dans votre calendrier avant d'acheter les vols."
    ),
    S("Prix d'un voyage en Inde : budget pour 2 semaines",
      table(
        ["Par personne, à deux", "Simple", "Confort", "Charme"],
        [
          ["Vol depuis la France", "550 €", "700 €", "900 €"],
          ["Hôtels, 13 nuits", "163 €", "390 €", "975 €"],
          ["Voiture avec chauffeur, 14 jours", "228 €", "228 €", "315 €"],
          ["Repas", "112 €", "252 €", "490 €"],
          ["Monuments et guides", "50 €", "70 €", "150 €"],
          ["Visa et assurance", "60 €", "60 €", "60 €"],
          ["Pourboires, petits trajets, imprévus", "60 €", "100 €", "200 €"],
          ["**Total**", "**1 223 €**", "**1 800 €**", "**3 090 €**"],
        ],
        "Estimation de Go India Cab. Chambre double à 25, 60 ou 150 € par nuit. Voiture hors péages, stationnement et taxes."
      ),
      "Le **budget d'un voyage en Inde de 2 semaines** dépend surtout du vol et de l'hôtel. En décembre 2026, Air France affichait des vols pour Delhi à partir de 516 €. Pendant les vacances scolaires, comptez nettement plus.",
      "La voiture, elle, ne change pas de prix avec les saisons dans nos tarifs publiés : **₹3 250 par jour en berline**, soit environ 33 €, avec chauffeur et 250 km."
    ),
    S("Budget pour 3 semaines, en famille ou en solo",
      table(
        ["Voyage", "Budget estimé", "Par personne"],
        [
          ["2 personnes, 3 semaines, simple", "3 040 €", "1 520 €"],
          ["2 personnes, 3 semaines, confort", "4 640 €", "2 320 €"],
          ["2 personnes, 3 semaines, charme", "8 300 €", "4 150 €"],
          ["Famille de 4, 2 semaines, confort", "6 700 €", "1 675 €"],
          ["1 personne, 2 semaines, confort", "2 420 €", "2 420 €"],
        ],
        "Estimations arrondies, vol compris. Famille : deux chambres et une Ertiga."
      ),
      "Seul, on paie la chambre et la voiture en entier. Un train entre deux villes, puis une voiture sur place, réduit alors la note. Voyager à trois ou quatre est la solution la plus avantageuse, car le **véhicule se partage**.",
      "Pour une troisième semaine, le vol est déjà payé. Chaque jour de plus coûte donc bien moins que les premiers. Si vos congés le permettent, restez plus longtemps plutôt que d'ajouter des villes."
    ),
    { photo: img("couple-diner-restaurant-hotel-inde", "Dîner et gâteau au restaurant", "Une femme aux cheveux blancs et un homme en polo rayé rient devant un petit gâteau avec des bougies au restaurant"), ...S("Voyage pas cher ou tout compris : où va l'argent ?",
      "Un **voyage en Inde tout compris** proposé par une agence peut coûter deux fois le prix d'un voyage préparé soi-même. Ce n'est pas forcément une mauvaise affaire : vous payez aussi un guide francophone, une assistance et du temps gagné. Demandez toujours la liste des repas, billets et pourboires qui ne sont **pas** compris.",
      "Pour un **voyage en Inde pas cher**, économisez là où cela ne fait pas mal :",
      ol(
        "Partez en février plutôt qu'à Noël.",
        "Mangez dans les restaurants végétariens fréquentés par les familles.",
        "Dormez dans des maisons d'hôtes tenues par leurs propriétaires.",
        "Voyagez à trois ou quatre dans la même voiture.",
        "Choisissez moins de villes et restez plus longtemps."
      ),
      "N'économisez ni sur l'assurance, ni sur l'eau potable, ni sur les heures de sommeil du chauffeur. Un prix très bas cache souvent des péages oubliés, des arrêts dans des boutiques ou une voiture fatiguée."
    ) },
    { photo: img("tour-voiture-ancienne-jaipur", "Tour en voiture ancienne", "Un voyageur en chapeau de paille à l'arrière d'une décapotable blanche conduite par un homme en turban orange"), ...S("Payer sur place : roupies, cartes et pourboires",
      "La roupie s'échange autour de **100 pour un euro** à la fin de 2026, d'après le taux publié par la Banque centrale européenne fin novembre. C'est facile à calculer : enlevez deux zéros.",
      "Changez peu à l'aéroport et davantage en ville, ou retirez de l'argent dans un distributeur à l'intérieur d'une banque. Prévenez votre banque avant le départ. Les hôtels et les grands restaurants acceptent les cartes ; le marchand de thé, non.",
      "Le paiement par téléphone est partout, mais il fonctionne surtout avec un compte indien. Gardez donc une réserve de petits billets.",
      "Pour les **pourboires**, ₹50 à ₹100 pour un porteur et environ 10 % au restaurant conviennent, si le service n'est pas déjà sur la note. Pour le chauffeur, le montant est libre, à la fin du voyage.",
      "Une promenade en voiture ancienne, une leçon de cuisine ou un massage peuvent gonfler le budget. Demandez le prix total avant de commencer, et tout le monde reste souriant."
    ) },
    S("Peut-on voyager en Inde en ce moment ?",
      "Oui, à la date de notre mise à jour, le **29 décembre 2026**, les grandes étapes du Nord ne font pas partie des zones que la France déconseille formellement. Des restrictions existent en revanche dans d'autres régions. D'après France Diplomatie :",
      ol(
        "La vallée du **Cachemire**, y compris Srinagar, est formellement déconseillée.",
        "Les abords de la frontière avec le **Pakistan** sont formellement déconseillés, y compris Wagah-Attari.",
        "La frontière avec la Birmanie est à éviter, et le Manipur est soumis à des règles particulières.",
        "Les manifestations sont à éviter. Un texte récent permet de refuser le séjour aux étrangers qui y participent.",
        "Une déclaration de santé en ligne est demandée avant l'arrivée."
      ),
      "Cette situation peut changer d'un jour à l'autre. Ouvrez la [page officielle sur l'Inde](" + FD + ") avant de réserver, puis encore une fois la semaine du départ. Une inscription gratuite sur **Fil d'Ariane** vous envoie les alertes."
    ),
    S("L'Inde est-elle un pays dangereux ?",
      "La plupart des voyages se passent sans incident grave. Les risques les plus probables sont une indigestion, un coup de soleil et une arnaque au rickshaw. Le risque le plus sérieux est la **route** : France Diplomatie rappelle que l'Inde a le plus grand nombre de morts sur la route au monde.",
      h3("Pour les voyageuses"),
      "Des cas de harcèlement et d'agression sont signalés régulièrement. Portez des vêtements couvrants, évitez les lieux déserts le soir et ne laissez pas un inconnu organiser votre soirée. Le **1091** est la ligne d'aide aux femmes, le **112** le numéro d'urgence général.",
      h3("Pour tout le monde"),
      "Roulez de jour, bouclez la ceinture, gardez votre passeport sur vous et une copie dans la valise. Dans un train, refusez la nourriture d'un inconnu. À l'aéroport, ne suivez que la personne dont vous avez reçu le nom.",
      "Un chauffeur qui reste avec vous ne supprime pas tous les risques. Il supprime beaucoup de petites situations fatigantes."
    ),
    S("Vaccins et santé avant l'Inde",
      "Pour un voyageur venu directement de France, aucun **vaccin pour l'Inde** n'est obligatoire. Plusieurs sont recommandés, et c'est un médecin qui décide avec vous.",
      table(
        ["À vérifier", "Pourquoi"],
        [
          ["Vaccins français habituels", "Diphtérie, tétanos, polio, coqueluche, rougeole"],
          ["Hépatite A, typhoïde", "Eau et nourriture, selon la durée et les conditions"],
          ["Hépatite B", "Séjours longs ou fréquents"],
          ["Rage", "Enfants, campagne, longs séjours"],
          ["Encéphalite japonaise", "Selon la région, la saison et la durée"],
          ["Paludisme et dengue", "Protection contre les moustiques, traitement si le médecin le conseille"],
        ],
        "Résumé des conseils de France Diplomatie, décembre 2026. Il ne remplace pas une consultation."
      ),
      "Prenez rendez-vous **six à huit semaines** avant. Certains vaccins demandent plusieurs injections. Après une morsure ou une griffure, lavez la plaie longuement et allez à l'hôpital le jour même.",
      "En hiver, l'air de Delhi est parmi les plus pollués du monde. Emportez des masques FFP2, surtout pour les enfants et les personnes fragiles."
    ),
    S("La valise selon la saison",
      table(
        ["Saison", "À prendre"],
        [
          ["Octobre–novembre", "Coton léger, un gilet, crème solaire"],
          ["Décembre–janvier", "Veste chaude, bonnet, pyjama épais"],
          ["Février–mars", "Plusieurs couches, vieux vêtements pour Holi"],
          ["Avril–juin", "Lin clair, chapeau, électrolytes"],
          ["Juillet–septembre", "Cape, sandales, sacs étanches, répulsif"],
        ]
      ),
      "Toute l'année, ajoutez un grand foulard, un pantalon long et des chaussures faciles à retirer. Une prise de type C française entre dans beaucoup de prises indiennes, mais pas dans toutes : un petit adaptateur évite les surprises.",
      "Un sac souple se range mieux dans le coffre qu'une grande coque rigide."
    ),
    S("Quel voyage pour vos dates ?",
      ol(
        "**Toussaint, dix jours :** Delhi, Jaipur, Jodhpur et Udaipur. Voir le [circuit au Rajasthan avec chauffeur](" + L.raj + ").",
        "**Noël, une semaine :** le [Triangle d'or](" + L.tri + "), avec deux nuits à Agra à cause du brouillard.",
        "**Vacances de février, deux semaines :** Agra, Khajuraho et Varanasi. Voir le [circuit en Inde du Nord](" + L.nord + ").",
        "**Pâques, dix jours :** deux villes au plus dans la plaine, puis [Rishikesh](/delhi-to-rishikesh-cab).",
        "**Été, deux semaines :** Agra, Jaipur, Udaipur, avec un programme léger."
      ),
      "Dans tous les cas, commencez par les papiers. L'e-Visa de 30 jours ne se demande pas plus d'un mois avant l'arrivée. Tout est expliqué dans [visa Inde pour les Français](" + L.visa + ")."
    ),
    S("Le bon calendrier de réservation",
      table(
        ["Avant le départ", "À faire"],
        [
          ["6 mois", "Choisir la région et la saison, vérifier les passeports"],
          ["4 à 5 mois", "Acheter le vol, surtout pour Noël et la Toussaint"],
          ["3 mois", "Réserver les hôtels de charme"],
          ["6 à 8 semaines", "Voir un médecin, souscrire l'assurance"],
          ["1 mois", "Réserver la voiture avec chauffeur, demander l'e-Visa"],
          ["72 heures", "e-Arrival Card et déclaration de santé"],
        ]
      ),
      "Pour une voiture, un mois suffit la plupart du temps. À Noël, à Diwali et pendant la foire de Pushkar, doublez ce délai. Les grands véhicules partent les premiers.",
      "Si vos dates sont souples, demandez deux devis. Un départ le mardi au lieu du samedi change parfois plus le prix du vol que tout le reste du budget."
    ),
    S("Un trajet clair, quelle que soit la saison",
      "Nous sommes une société de taxis à Delhi. Dites-nous vos dates sur [WhatsApp](" + WA + ") et nous vous répondrons franchement si l'étape prévue est raisonnable à cette saison. En janvier, nous retardons le départ à cause du brouillard. En mai, nous l'avançons à 5 h 30.",
      "Le devis est écrit, en roupies, avec les kilomètres et la part du chauffeur. Un acompte de **15 %** confirme la voiture. Les véhicules, les prix et l'accueil à l'aéroport sont présentés sur la page [voiture avec chauffeur en Inde](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Quelle est la météo en Inde selon les mois ?", "Dans le Nord : doux et sec d'octobre à mars, très chaud d'avril à juin, pluvieux de juillet à septembre. Vérifiez les prévisions une semaine avant le départ."),
    Q("Quel est le meilleur mois pour partir en Inde ?", "Février ou début mars pour le Nord. Novembre est aussi excellent, malgré un air plus pollué à Delhi."),
    Q("Quand a lieu la mousson en Inde ?", "De juin à septembre. Elle atteint Delhi vers le 27 juin en année normale et se retire fin septembre."),
    Q("Peut-on partir en Inde en août ?", "Oui, à Agra, Jaipur ou Udaipur, avec un programme léger. Évitez les routes de montagne."),
    Q("Quel budget pour 2 semaines en Inde ?", "Environ 1 200 € par personne en voyage simple et 1 800 € avec plus de confort, vol compris, à deux."),
    Q("Quel budget pour 3 semaines en Inde ?", "Environ 1 520 à 2 320 € par personne à deux, vol compris. Ce sont nos estimations."),
    Q("Peut-on voyager en Inde en ce moment ?", "Oui pour les grandes étapes du Nord, au 29 décembre 2026. Consultez France Diplomatie avant de réserver."),
    Q("L'Inde est-elle dangereuse pour les touristes ?", "La plupart des voyages se passent bien. La route est le risque principal, et certaines zones frontalières sont déconseillées."),
    Q("Fait-il froid en Inde en décembre ?", "Le jour, environ 23 °C à Delhi. La nuit, environ 8 °C. Une veste chaude est utile."),
    Q("Quel temps fait-il en Inde en avril ?", "Très chaud dans la plaine : environ 37 °C à Delhi. Les visites se font tôt le matin."),
    Q("Quels vaccins faut-il pour l'Inde ?", "Aucun n'est obligatoire depuis la France. Votre médecin peut conseiller l'hépatite A, la typhoïde ou la rage."),
    Q("Quand faut-il éviter l'Inde ?", "Mai et juin dans les plaines du Nord, juillet et août dans les montagnes de l'Uttarakhand et de l'Himachal."),
    Q("Quand voir le Taj Mahal sans brouillard ?", "En octobre, novembre, février et mars. En janvier, allez-y en fin de matinée."),
    Q("Quelle est la date de Holi en 2027 ?", "Le 22 mars 2027. Le jour peut varier localement."),
    Q("Quel est le décalage horaire avec l'Inde ?", "4 h 30 de plus en hiver et 3 h 30 en été."),
    Q("Combien coûte un chauffeur par jour ?", "Environ 33 € en berline et 45 € en Innova Crysta, avec 250 km. Péages et taxes en plus."),
    Q("Quand réserver la voiture ?", "Un mois avant en temps normal, deux mois avant pour Noël, Diwali et la foire de Pushkar."),
  ],
}
