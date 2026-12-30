import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { S, Q, HUB, WA, L, img, type FrPage } from "./shared"

// Fares: 250 km per day at the approved rate per km plus ₹500 driver allowance per day. About ₹100 per euro (ECB rate of 30 Nov 2026: 100.56).
// Travel advice: diplomatie.gouv.fr, December 2026. Jaipur tickets: Pinkcity Post, rates from 1 Jan 2026. Keywords: Google Keyword Planner, France, December 2026.
export const rajasthan: FrPage = {
  slug: "circuit-rajasthan-avec-chauffeur",
  navTitle: "Circuit au Rajasthan avec chauffeur",
  navNote: "Itinéraires de 7, 10 et 15 jours, distances, villes et prix de la voiture",
  metaTitle: "Circuit Rajasthan avec chauffeur : 10 ou 15 jours, prix",
  metaDescription:
    "Circuit Rajasthan avec chauffeur au départ de Delhi : itinéraires de 7, 10 et 15 jours, étapes, durées de route et prix dès ₹3 250 par jour (environ 33 €).",
  h1: "Circuit Rajasthan",
  h1Tagline: "avec chauffeur privé",
  h1Stacked: true,
  primaryKeyword: "circuit rajasthan",
  ctaHeading: "Recevez votre devis pour le Rajasthan",
  intro:
    "Des forteresses posées sur la roche, une ville bleue, une ville dorée, des lacs et le désert : un **circuit au Rajasthan** ressemble à plusieurs voyages en un. La région est vaste, et c'est la route qui relie tout. Avec une voiture et un chauffeur, vous décidez du rythme. Voici des itinéraires réalistes, les vraies durées de trajet et le prix du véhicule.",
  quick: {
    q: "Combien coûte un circuit au Rajasthan avec chauffeur ?",
    a: "Comptez **₹3 250 par jour pour une berline** (environ 33 €) et **₹4 500 pour une Innova Crysta** (environ 45 €), chauffeur, carburant et 250 km par jour compris. Un circuit de **15 jours** revient donc à **₹48 750 en berline**, soit environ 490 € pour toute la voiture. Péages, stationnement, taxes des États et GST s'ajoutent. La meilleure période va **d'octobre à mars**.",
  },
  hero: img("voyageurs-chauffeur-innova-crysta-inde", "Deux voyageurs avec leur chauffeur en Inde", "Une femme en robe rayée et un homme en marinière avec leur chauffeur en uniforme blanc devant une Innova Crysta"),
  sections: [
    S("7, 10 ou 15 jours au Rajasthan : que peut-on voir ?",
      table(
        ["Durée sur place", "Villes possibles", "Pour qui ?"],
        [
          ["7 jours", "Jaipur, Pushkar, Jodhpur ou Udaipur", "Un premier aperçu, sans le désert"],
          ["10 jours", "Jaipur, Pushkar, Jodhpur, Udaipur, Agra", "Le meilleur compromis"],
          ["15 jours", "Shekhawati, Bikaner, Jaisalmer, Jodhpur, Udaipur, Pushkar, Jaipur, Agra", "La grande boucle"],
          ["3 semaines", "La grande boucle, plus Bundi, Ranthambore ou Varanasi", "Les voyageurs qui aiment s'arrêter"],
        ],
        "Jours complets sur place, sans les vols depuis la France."
      ),
      "La tentation est grande de tout voir en une semaine. Sur la carte, Jaisalmer semble proche de Jaipur. En réalité, il y a environ 560 km et une longue journée de route entre les deux. Si vous avez moins de dix jours, laissez le désert pour une autre fois.",
      "Le **circuit Rajasthan de 15 jours** est la formule la plus recherchée en France, et elle est logique : deux semaines de congés, deux week-ends, aucune étape vraiment pénible."
    ),
    S("Circuit Rajasthan de 15 jours : l'itinéraire jour par jour",
      table(
        ["Jour", "Étape", "Route"],
        [
          ["1", "Delhi, repos et première promenade", "en ville"],
          ["2", "Delhi → Mandawa (Shekhawati)", "240 km, 6 h"],
          ["3", "Mandawa → Bikaner", "190 km, 4 h"],
          ["4", "Bikaner → Jaisalmer", "330 km, 6 h"],
          ["5", "Jaisalmer, ville fortifiée et dunes", "en ville"],
          ["6", "Jaisalmer → Jodhpur", "285 km, 5–6 h"],
          ["7", "Jodhpur, Mehrangarh et ville bleue", "en ville"],
          ["8", "Jodhpur → Ranakpur → Udaipur", "250 km, 6 h"],
          ["9–10", "Udaipur, lacs et palais", "en ville"],
          ["11", "Udaipur → Pushkar", "280 km, 5–6 h"],
          ["12", "Pushkar → Jaipur", "145 km, 3 h"],
          ["13", "Jaipur, fort d'Amber et bazars", "en ville"],
          ["14", "Jaipur → Fatehpur Sikri → Agra", "240 km, 5–6 h"],
          ["15", "Taj Mahal au lever du soleil, puis Delhi", "230 km, 4 h"],
        ],
        "Distances et durées approximatives, pauses courtes comprises."
      ),
      "Cette boucle représente environ 2 200 km entre les villes. Même avec les visites, vous restez sous les 3 750 km compris dans quinze jours de location. Il y a donc de la marge pour un village, un temple ou un détour.",
      "Vérifiez que le jour 15 ne tombe pas un **vendredi** : le Taj Mahal est fermé. Si c'est le cas, inversez Agra et Jaipur ou décalez le départ d'un jour."
    ),
    S("Circuit Rajasthan de 10 jours : la version équilibrée",
      ol(
        "**Jour 1 :** arrivée à Delhi, nuit près de l'aéroport ou dans le centre.",
        "**Jour 2 :** Delhi à Jaipur, 280 km. Soirée tranquille.",
        "**Jour 3 :** Jaipur : fort d'Amber tôt le matin, City Palace, Hawa Mahal.",
        "**Jour 4 :** Jaipur à Pushkar, petite étape de trois heures, lac au coucher du soleil.",
        "**Jour 5 :** Pushkar à Jodhpur, environ 190 km.",
        "**Jour 6 :** Jodhpur : forteresse de Mehrangarh, marché, ruelles bleues.",
        "**Jour 7 :** route vers Udaipur avec arrêt au temple jaïn de Ranakpur.",
        "**Jour 8 :** Udaipur : City Palace et promenade en barque.",
        "**Jour 9 :** retour vers Jaipur, environ 395 km. C'est la longue étape du circuit.",
        "**Jour 10 :** Jaipur à Delhi et vol de nuit."
      ),
      "Pour éviter les deux derniers jours de route, prenez un vol intérieur d'Udaipur à Delhi. Le retour à vide de la voiture figure alors sur votre devis. Comparez les deux solutions : selon la date, l'avion coûte parfois moins qu'une nuit d'hôtel supplémentaire.",
      "Dans cette version, Agra ne trouve pas sa place sans courir. Si le Taj Mahal est votre priorité, choisissez plutôt le [Triangle d'or en cinq jours](" + L.tri + ") et ajoutez Udaipur en avion."
    ),
    S("Une semaine au Rajasthan : deux idées sans marathon",
      h3("Jaipur, Pushkar et Jodhpur"),
      "Deux nuits à Jaipur, une à Pushkar, deux à Jodhpur, puis un vol ou un train de retour vers Delhi. Vous passez de la ville rose à la ville bleue en traversant un bourg sacré. Les étapes ne dépassent pas quatre heures.",
      h3("Jaipur, Udaipur et la campagne"),
      "Deux nuits à Jaipur, une nuit dans un village ou près d'un lac en chemin, trois nuits à Udaipur. C'est la version douce, idéale en couple. Vous voyez moins de monuments et davantage de matins calmes.",
      "Dans les deux cas, sept jours de berline coûtent environ ₹22 750, soit 228 €, avant péages et taxes. Demandez un devis pour un trajet qui se termine loin de Delhi."
    ),
    S("Prix d'une voiture avec chauffeur au Rajasthan",
      table(
        ["Véhicule", "Par jour", "7 jours", "10 jours", "15 jours"],
        [
          ["Berline, 2–3 voyageurs", "₹3 250 (33 €)", "₹22 750 (228 €)", "₹32 500 (325 €)", "₹48 750 (488 €)"],
          ["Ertiga, 3–4 voyageurs", "₹4 000 (40 €)", "₹28 000 (280 €)", "₹40 000 (400 €)", "₹60 000 (600 €)"],
          ["Innova Crysta, 4–6 voyageurs", "₹4 500 (45 €)", "₹31 500 (315 €)", "₹45 000 (450 €)", "₹67 500 (675 €)"],
          ["Tempo Traveller, 12 places", "₹6 000 (60 €)", "₹42 000 (420 €)", "₹60 000 (600 €)", "₹90 000 (900 €)"],
        ],
        "250 km par jour au tarif de ₹11, ₹14, ₹16 ou ₹22 par km, plus ₹500 par jour pour le chauffeur. Prix par véhicule, à environ ₹100 pour 1 €."
      ),
      "Ne sont pas compris : péages, stationnement, taxe d'entrée au Rajasthan, GST, hôtels, repas et billets. Un kilomètre au-delà du forfait est facturé au même tarif.",
      "À quatre dans une Innova Crysta, quinze jours reviennent à environ **169 € par personne** pour le transport. Vous partagez le prix, et quelqu'un d'autre s'occupe de la circulation.",
      "Pour estimer le voyage complet avec hôtels et repas, consultez notre page [quand partir en Inde et avec quel budget](" + L.quand + ")."
    ),
    { photo: img("couple-maison-bleue-jodhpur", "Devant une maison bleue à Jodhpur", "Un homme assis sur les marches et une femme en longue robe bleue devant l'entrée d'une maison peinte en bleu"), ...S("Jodhpur : la ville bleue sous la forteresse",
      "Le premier regard tombe toujours sur **Mehrangarh**. La forteresse sort de la falaise comme si elle avait poussé là. À l'intérieur, les salles sont fines et colorées, et l'audioguide est l'un des plus agréables d'Inde. Prévoyez deux à trois heures, de préférence à l'ouverture.",
      "Descendez ensuite à pied vers la vieille ville. Les maisons bleues se concentrent au pied du fort, dans le quartier de **Brahmpuri**. Ce ne sont pas des décors : des familles y vivent. Un sourire et une question avant la photo ouvrent beaucoup de portes.",
      "Autour de la tour de l'horloge, le marché vend du piment, du thé, des bracelets et des lassis épais au safran. Allez-y en fin d'après-midi, quand la chaleur retombe.",
      "Le soir, choisissez une terrasse avec vue sur les remparts éclairés. Demandez à votre chauffeur de vous déposer à une porte de la vieille ville, car les ruelles sont trop étroites pour une voiture.",
      "Deux nuits suffisent. Avec une demi-journée de plus, partez à la rencontre des villages bishnoïs au sud de la ville, connus pour leur respect des arbres et des gazelles."
    ) },
    { photo: img("terrasse-vieille-ville-rajasthan", "Pause sur une terrasse dans une vieille ville du Rajasthan", "Un homme et une femme rient, assis sur les coussins jaunes d'une terrasse au milieu de maisons en pierre dorée"), ...S("Jaisalmer : le grès doré et le désert du Thar",
      "Après des heures de plaine sèche, une couronne de tours apparaît à l'horizon. **Jaisalmer** est une forteresse encore habitée, avec des temples jaïns, des ateliers et des linges aux fenêtres. Toute la ville est bâtie dans la même pierre blonde.",
      "Dormez de préférence **au pied du fort** et non à l'intérieur : l'eau des hôtels fragilise les fondations, et la vue sur les remparts est meilleure d'en bas. Les havelis des anciens marchands, sculptées comme de la dentelle, se visitent à pied en une matinée.",
      "Les dunes se trouvent à environ 40 km. Les camps vont du simple au très confortable. Lisez les avis récents, et demandez s'il y a de la musique forte le soir. Pour le silence, choisissez un petit camp loin de Sam.",
      "**Un point de sécurité :** la frontière avec le Pakistan n'est pas très loin, et le ministère français des Affaires étrangères déconseille ses abords. Restez dans les zones touristiques et consultez la carte officielle avant de réserver.",
      "Pour Jaisalmer, prévoyez deux nuits. Une seule nuit après huit cents kilomètres aller et retour, ce serait dommage."
    ) },
    S("Jaipur : la ville rose et le fort d'Amber",
      "Capitale du Rajasthan, **Jaipur** a été dessinée au cordeau en 1727. C'est la ville la plus animée du circuit, et souvent la première grande étape.",
      ol(
        "**Fort d'Amber :** à l'ouverture, avant les groupes et la chaleur.",
        "**Jal Mahal :** un arrêt photo sur la route du retour.",
        "**City Palace :** pour les cours et la célèbre porte aux paons.",
        "**Jantar Mantar :** un observatoire de pierre du 18e siècle.",
        "**Hawa Mahal :** à voir de la rue, le matin.",
        "**Nahargarh :** la ville qui s'allume au crépuscule."
      ),
      "Depuis le 1er janvier 2026, le billet pour étrangers coûte **₹1 000 à Amber** et **₹600** pour le Hawa Mahal, le Jantar Mantar, l'Albert Hall ou Nahargarh, d'après la presse locale. Vérifiez sur place, car les tarifs évoluent.",
      "Nous ne proposons pas la montée à dos d'éléphant. Une jeep ou vingt minutes de marche vous mènent à la même porte, sans fatiguer un animal."
    ),
    S("Udaipur, Ranakpur et les routes du sud",
      "**Udaipur** est la ville où l'on range le programme. Le City Palace domine le lac Pichola, les barques glissent entre deux palais, et les ruelles sentent le cuir et le papier artisanal. Gardez deux nuits, trois si vous le pouvez.",
      "Entre Jodhpur et Udaipur, la route traverse les monts Aravalli. L'arrêt à **Ranakpur** est l'un des plus beaux du voyage : un temple jaïn de marbre clair avec des centaines de colonnes, toutes différentes. Les visiteurs y sont généralement admis à partir de la fin de matinée. Laissez tout objet en cuir dans la voiture.",
      "La forteresse de **Kumbhalgarh**, avec ses longues murailles, demande un détour d'une heure et demie environ. C'est possible le même jour si vous quittez Jodhpur avant 8 h.",
      "Au sud-est, **Chittorgarh** et **Bundi** séduisent ceux qui fuient la foule. Elles se glissent entre Udaipur et Jaipur et transforment une étape monotone en deux belles journées."
    ),
    { photo: img("voyageuses-chameaux-rajasthan", "Parmi les chameaux au Rajasthan", "Deux voyageuses en débardeur noir devant un troupeau de chameaux dans une plaine sablonneuse"), ...S("Pushkar et sa foire aux chameaux",
      "Autour d'un petit lac sacré, **Pushkar** aligne ses temples, ses marches blanches et ses cafés. On y vient pour ralentir. La ville est végétarienne et sans alcool, ce qui surprend certains visiteurs et en repose d'autres.",
      "Une fois par an, en général en novembre, les éleveurs arrivent du désert pour la grande foire. Des milliers d'animaux, des turbans, des concours de moustaches et une grande roue occupent la plaine. Les premiers jours sont les plus intéressants pour voir le bétail ; les derniers sont surtout religieux et très denses.",
      "Pour cette semaine-là, réservez l'hôtel **plusieurs mois à l'avance**, ou dormez à Ajmer, à une quinzaine de kilomètres. Les prix montent fortement.",
      "Au bord du lac, un inconnu vous tendra peut-être une fleur pour une cérémonie, puis demandera une somme importante. Vous pouvez refuser poliment dès le début. Si vous acceptez, fixez vous-même le montant.",
      "Le lever du soleil depuis le temple de Savitri, à pied ou en téléphérique, vaut un réveil matinal."
    ) },
    S("Shekhawati et Bikaner : la route des fresques",
      "Entre Delhi et le désert, beaucoup de circuits filent sans s'arrêter. C'est une erreur. Le **Shekhawati** est une région de petites villes où de riches marchands ont fait peindre leurs maisons du sol au toit. On y voit des dieux, des trains, des ballons et des dames en crinoline.",
      "**Mandawa** est la base la plus pratique, avec plusieurs havelis transformées en hôtels. Une promenade guidée de deux heures suffit pour comprendre l'histoire de ces familles.",
      "Plus à l'ouest, **Bikaner** possède un fort magnifique et peu visité, **Junagarh**, et une spécialité que toute l'Inde connaît : le bhujia, un petit vermicelle croustillant. Les amateurs d'étrange iront au temple de Karni Mata à Deshnok, où vivent des centaines de rats considérés comme sacrés. On y entre sans chaussures. Vous voilà prévenus."
    ),
    S("Ce que fait votre chauffeur, et ce qu'il ne fait pas",
      table(
        ["Il s'en occupe", "Ce n'est pas son rôle"],
        [
          ["Conduire, faire le plein, payer les péages", "Guider les visites dans les monuments"],
          ["Choisir la route selon le trafic", "Réserver vos hôtels"],
          ["Garder les bagages pendant les visites", "Vous imposer un magasin"],
          ["Trouver un restaurant propre en route", "Conduire toute la nuit"],
          ["Vous déposer au point autorisé le plus proche", "Traduire en français"],
        ]
      ),
      "Les chauffeurs parlent hindi et un anglais simple. Le français est rare. Avec des phrases courtes et une application de traduction, tout se passe bien.",
      "Ses repas et son hébergement sont couverts par l'indemnité de ₹500 par jour. Vous n'avez pas à lui chercher une chambre, sauf si votre hôtel est très isolé : dites-le-nous alors à l'avance.",
      "Le **pourboire** n'est pas obligatoire. Si vous êtes content du service, donnez-le à la fin, directement et dans une enveloppe."
    ),
    { photo: img("voyageurs-turbans-guirlandes-rajasthan", "Accueil avec turbans et guirlandes au Rajasthan", "Sept voyageurs souriants avec des turbans roses et jaunes, plusieurs portant des guirlandes d'œillets d'Inde orange"), ...S("Voyager à plusieurs : famille, amis ou petit groupe",
      "Le Rajasthan se prête bien aux voyages à plusieurs, à condition de choisir le bon véhicule. À cinq avec de grandes valises, une Innova Crysta est pleine. À partir de sept personnes, un **Tempo Traveller** est plus agréable que deux voitures : tout le monde partage le même paysage et les mêmes fous rires.",
      "Un minibus de douze places coûte environ ₹6 000 par jour. À dix, cela fait 6 € par personne et par jour. Les ruelles des vieilles villes lui sont interdites ; vous terminez à pied ou en rickshaw.",
      "Avec des **enfants**, limitez les étapes à quatre heures et alternez un fort, une piscine, un atelier. Les turbans, les marionnettes et les histoires de batailles font le reste.",
      "Avec des **parents âgés**, demandez des chambres au rez-de-chaussée. Les palais anciens ont de beaux escaliers et rarement un ascenseur. À Amber et à Mehrangarh, il existe des solutions pour réduire la montée ; renseignez-vous à l'entrée.",
      "Désignez une seule personne pour parler au chauffeur du programme du jour. Sept avis différents à 8 h du matin, cela retarde tout le monde. Notre page sur le [Tempo Traveller à Delhi](/tempo-traveller-on-rent-in-delhi) montre les tailles disponibles."
    ) },
    S("Ranthambore et Bundi : deux détours pour respirer",
      "Entre Udaipur et Jaipur, **Bundi** ressemble au Rajasthan d'avant les autocars. Un palais couvert de peintures turquoise domine une petite ville bleue, et des puits à degrés s'enfoncent sous les rues. Il y a peu d'hôtels et presque pas de vendeurs insistants. Une nuit suffit pour s'y attacher.",
      "Plus au nord, le parc de **Ranthambore** mêle forêt sèche, lacs et ruines d'une forteresse. On y vient pour le tigre, et l'on repart souvent ravi d'avoir vu des crocodiles, des cerfs et des martins-pêcheurs. Les zones principales ferment en général pendant la mousson. Réservez les safaris longtemps à l'avance, avec le numéro de passeport de chacun.",
      "Ces deux étapes ajoutent trois nuits. Elles remplacent bien Bikaner et le Shekhawati si vous préférez la nature aux façades peintes. Dites-nous simplement ce que vous aimez : l'itinéraire suit vos envies, et non l'inverse."
    ),
    S("Dormir dans une haveli, un palais ou un camp",
      "L'hébergement fait partie du plaisir. Une **haveli** est une ancienne maison de marchand ou de noble, construite autour d'une cour. Beaucoup sont tenues par la famille. Les chambres ont du caractère, parfois aussi une plomberie de caractère.",
      ol(
        "Demandez une chambre **sur cour** si vous avez le sommeil léger.",
        "Vérifiez l'accès en voiture. Dans les vieilles villes, un porteur ou un rickshaw prend le relais.",
        "En hiver, posez la question du chauffage. Les nuits sont fraîches et les murs épais.",
        "En été, vérifiez la climatisation et la piscine.",
        "Gardez la plus belle adresse pour la fin du séjour."
      ),
      "Nous ne vendons pas de chambres et ne touchons pas de commission sur votre choix. Réservez où vous voulez, puis envoyez-nous la liste des adresses : nous vérifions que l'ordre des étapes est cohérent."
    ),
    S("Quand partir au Rajasthan ?",
      table(
        ["Mois", "Climat", "Notre avis"],
        [
          ["Octobre et novembre", "Chaud puis agréable", "Très bien, Diwali et foire de Pushkar"],
          ["Décembre et janvier", "Jours doux, nuits froides", "Belle lumière, haute saison"],
          ["Février et mars", "Doux puis chaud", "Excellent, Holi en mars"],
          ["Avril à juin", "Jusqu'à 45 °C", "Seulement avec des siestes et une piscine"],
          ["Juillet à septembre", "Averses, collines vertes", "Moins de monde, routes parfois inondées"],
        ]
      ),
      "Les vacances de la Toussaint, de Noël et de février tombent bien. C'est aussi à ces dates que les hôtels de charme se remplissent. Réservez-les trois à quatre mois avant.",
      "Le détail pour chaque région se trouve dans notre guide [quand partir en Inde](" + L.quand + ")."
    ),
    S("La route au Rajasthan : durée réelle et sécurité",
      "Un GPS français vous dirait : 285 km, trois heures. Au Rajasthan, comptez **50 à 60 km par heure**. Il y a de bonnes voies rapides, mais aussi des dos-d'âne, des troupeaux, des tracteurs sans feux et des processions.",
      ol(
        "Partez vers 8 h et arrivez avant la nuit.",
        "Attachez votre ceinture, aussi à l'arrière.",
        "Prévoyez une pause toutes les deux heures.",
        "Ne demandez pas au chauffeur de rattraper un retard.",
        "Gardez de l'eau, un pull et des mouchoirs à portée de main."
      ),
      "France Diplomatie rappelle que l'Inde compte le plus grand nombre de morts sur la route au monde. C'est une bonne raison de laisser le volant à quelqu'un qui connaît le terrain, et de refuser les étapes de nuit.",
      "Le même site signale que certaines zones du Rajasthan, proches de la frontière, demandent un permis spécial. Les étapes de cette page n'en font pas partie, mais vérifiez avant tout détour vers l'ouest."
    ),
    S("Manger au Rajasthan sans souci",
      "La cuisine est généreuse et souvent végétarienne. Goûtez le **dal baati churma**, des boules de blé cuites au feu avec des lentilles, le **gatte ki sabzi** à base de pois chiche et, si vous mangez de la viande, le **laal maas**, un agneau au piment rouge qui ne plaisante pas.",
      "Dites « **no spicy** » dès la commande, puis répétez-le avec le sourire. Le premier jour, choisissez du riz, des lentilles et des légumes cuits. Votre estomac vous remerciera.",
      "Buvez de l'eau en bouteille scellée ou filtrée. Évitez les glaçons au bord de la route. Un thé bouillant dans un petit gobelet en terre est en revanche une excellente idée.",
      "Emportez une solution pour les mains, un traitement contre la diarrhée conseillé par votre médecin et des sachets de réhydratation. Dans neuf cas sur dix, ils resteront dans la valise, et c'est très bien ainsi."
    ),
    { photo: img("voyageurs-porte-city-palace-jaipur", "Devant une porte sculptée à Jaipur", "Trois voyageurs entre deux gardiens en blanc avec un turban rouge devant une grande porte en bois sculpté"), ...S("Artisanat et achats : le bon prix, le bon moment",
      "Chaque ville a sa spécialité. À **Jaipur**, ce sont les cotons imprimés au bloc, les pierres et la poterie bleue. À **Jodhpur**, les textiles et les épices. À **Udaipur**, la miniature et les carnets en papier artisanal. À **Jaisalmer**, le cuir et les couvertures brodées.",
      "Regardez d'abord, achetez ensuite. Après trois jours, vous connaissez les prix et vous repérez les copies. Dans un bazar, la négociation est un jeu poli : proposez la moitié, montez doucement, et partez sans rancune si cela ne va pas.",
      "Un magasin « du gouvernement » recommandé par un inconnu dans la rue n'est presque jamais officiel. De même, une pierre précieuse vendue comme un placement est un piège classique.",
      "Votre chauffeur s'arrête où vous voulez. Dites-lui dès le premier jour : « **No shopping stops, please, only when we ask.** » Il comprendra, et la question sera réglée.",
      "Pour l'avion, gardez les factures et pesez votre valise. Les objets anciens de plus de cent ans ne peuvent pas quitter l'Inde sans autorisation."
    ) },
    S("Agence, voiture avec chauffeur ou train ?",
      table(
        ["Formule", "Avantage", "Limite"],
        [
          ["Circuit organisé en groupe", "Tout est prévu, guide francophone possible", "Horaires fixes, arrêts imposés"],
          ["Agence sur mesure", "Un interlocuteur pour tout", "Prix plus élevé, coûts peu visibles"],
          ["Voiture avec chauffeur et hôtels réservés par vous", "Liberté et prix clair", "Une ou deux soirées de préparation"],
          ["Train", "Économique et vivant", "Billets à réserver tôt, bagages à porter"],
        ]
      ),
      "Notre place est la troisième ligne. **Go India Cab** est une société de taxis à Delhi, pas une agence de voyages. Nous fournissons la voiture, le chauffeur et un prix écrit. Si vous souhaitez un guide francophone chaque jour et des hôtels choisis pour vous, une agence sera plus adaptée.",
      "Vous pouvez aussi mélanger : un train de Delhi à Jaipur, puis la voiture pour la suite. Dites-nous simplement où commence la route."
    ),
    S("Prolonger vers Agra, Varanasi ou l'Himalaya",
      "Un **voyage au Rajasthan** se combine facilement avec le reste du nord. Agra est à cinq ou six heures de Jaipur, avec Fatehpur Sikri en chemin. Le programme complet est sur notre page du [Triangle d'or](" + L.tri + ").",
      "Pour le Gange, prenez un vol depuis Jaipur, Udaipur ou Delhi vers Varanasi, et gardez deux nuits. Notre guide du [circuit en Inde du Nord](" + L.nord + ") explique comment relier Delhi, Agra, Khajuraho et Bénarès.",
      "Après deux semaines de poussière et de soleil, trois jours à **Rishikesh** font du bien. La ville se trouve à environ 240 km au nord de Delhi : voir le trajet [Delhi–Rishikesh](/delhi-to-rishikesh-cab)."
    ),
    S("Avant le départ : visa, santé et valise",
      ol(
        "**Visa :** obligatoire pour les Français. L'e-Visa de 30 jours suffit pour quinze jours sur place. Suivez notre guide du [visa Inde pour les Français](" + L.visa + ").",
        "**Santé :** consultez un médecin ou un centre de vaccination six à huit semaines avant.",
        "**Assurance :** frais médicaux et rapatriement, avec un numéro joignable jour et nuit.",
        "**Vêtements :** coton léger, manches longues, foulard, une vraie veste de novembre à février.",
        "**Cigarette électronique et drone :** laissez-les à la maison, tous deux posent un vrai problème légal.",
        "**Espèces :** des petits billets pour les entrées, les chaussures et les pourboires."
      ),
      "La cigarette électronique est interdite en Inde, même dans une valise en soute. L'amende annoncée par France Diplomatie est d'au moins 1 300 €."
    ),
    S("Réserver votre circuit au Rajasthan",
      "Envoyez-nous un message sur [WhatsApp](" + WA + ") avec vos dates, le nombre de voyageurs, les villes souhaitées et vos hôtels, s'ils sont déjà choisis. Écrivez en français si vous voulez : nous répondons en anglais ou à l'aide d'une traduction.",
      "Vous recevez un devis en roupies, ligne par ligne : kilomètres, chauffeur, péages, taxes. Un **acompte de 15 %** confirme la voiture. Le nom du chauffeur, son téléphone et l'immatriculation arrivent avant le départ.",
      "Pour l'accueil à l'aéroport, les autres tarifs et les conditions, ouvrez notre page principale : [voiture avec chauffeur en Inde](" + HUB + "). Les trajets simples sont détaillés pour [Jaipur](/delhi-to-jaipur-cab), [Jodhpur](/delhi-to-jodhpur-cab-service), [Jaisalmer](/delhi-to-jaisalmer-cab-service) et [Udaipur](/delhi-to-udaipur-cab-service)."
    ),
  ],
  faqs: [
    Q("Un voyage au Rajasthan en groupe est-il possible ?", "Oui, si vous formez déjà un groupe : un Tempo Traveller de 9 à 26 places remplace plusieurs voitures. Nous ne regroupons pas des voyageurs qui ne se connaissent pas."),
    Q("Un circuit au Rajasthan de 10 jours suffit-il ?", "Oui pour Jaipur, Jodhpur et Udaipur avec Agra. Pour ajouter Jaisalmer et le désert, comptez plutôt 15 jours."),
    Q("Combien de jours faut-il pour visiter le Rajasthan ?", "Dix jours pour Jaipur, Pushkar, Jodhpur et Udaipur. Quinze jours pour ajouter Jaisalmer, le Shekhawati et Agra sans courir."),
    Q("Quel est le prix d'un chauffeur au Rajasthan ?", "Environ ₹3 250 par jour en berline, soit 33 €, avec 250 km et l'indemnité du chauffeur. Péages, taxes et GST sont en plus."),
    Q("Peut-on faire le circuit au départ de Jaipur ?", "Oui, sur demande. La voiture vient de Delhi, et ce trajet apparaît dans le devis."),
    Q("Le chauffeur parle-t-il français ?", "Rarement. Les chauffeurs parlent hindi et un anglais simple."),
    Q("Où dort le chauffeur ?", "Son indemnité journalière couvre ses repas et sa chambre. Vous n'avez rien à organiser."),
    Q("Faut-il réserver les hôtels à l'avance ?", "Oui d'octobre à mars, surtout pour Noël, Diwali et la foire de Pushkar."),
    Q("Jaisalmer vaut-elle le détour ?", "Oui, si vous disposez d'au moins douze jours. Sur une semaine, la route prend trop de place."),
    Q("Peut-on terminer à Udaipur et rentrer en avion ?", "Oui. Le retour de la voiture à Delhi est indiqué dans le prix."),
    Q("Le Rajasthan est-il adapté aux enfants ?", "Oui, avec des étapes de quatre heures au maximum et des hôtels avec piscine."),
    Q("Une femme peut-elle voyager seule avec un chauffeur ?", "C'est une solution pratique. Partagez votre position avec un proche, évitez les lieux isolés le soir et asseyez-vous à l'arrière."),
    Q("Quelle voiture choisir pour quatre personnes ?", "Une Ertiga avec des sacs souples, une Innova Crysta avec quatre grandes valises."),
    Q("Quelle est la meilleure saison ?", "D'octobre à mars. Janvier a des nuits froides, avril devient déjà très chaud."),
    Q("Peut-on voir des tigres pendant le circuit ?", "Oui, à Ranthambore, entre Jaipur et Agra. Ajoutez deux nuits et réservez les safaris tôt. Aucune observation n'est garantie."),
    Q("Les péages sont-ils compris ?", "Pas dans les prix de ce guide. Votre devis précise ce qui est inclus."),
    Q("Peut-on modifier l'itinéraire en route ?", "Oui. Si la distance ou la durée augmente, nous vous indiquons le nouveau prix avant."),
    Q("Quel visa faut-il pour quinze jours ?", "L'e-Tourist Visa de 30 jours. Faites la demande entre 30 et 4 jours avant l'arrivée."),
  ],
}
