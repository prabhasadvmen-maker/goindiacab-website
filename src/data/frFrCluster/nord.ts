import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { S, Q, HUB, WA, L, img, type FrPage } from "./shared"

// Fares: approved rates per km, 250 km per day plus ₹500 driver allowance; about ₹100 per euro (ECB rate of 30 Nov 2026: 100.56).
// Travel advice: diplomatie.gouv.fr, December 2026. Keywords: Google Keyword Planner, France, December 2026.
export const nord: FrPage = {
  slug: "circuit-inde-du-nord",
  navTitle: "Circuit en Inde du Nord",
  navNote: "Delhi, Agra, Khajuraho, Varanasi et Rishikesh en 10 à 15 jours",
  metaTitle: "Circuit Inde du Nord : 10 à 15 jours, Varanasi, Rishikesh",
  metaDescription:
    "Circuit Inde du Nord avec chauffeur : Delhi, Agra, Khajuraho, Varanasi et Rishikesh en 10 ou 15 jours. Étapes, durées de route, budget et conseils.",
  h1: "Circuit Inde du Nord",
  h1Tagline: "10 ou 15 jours en voiture",
  h1Stacked: true,
  primaryKeyword: "circuit inde du nord",
  ctaHeading: "Construisons votre circuit en Inde du Nord",
  intro:
    "Un marbre blanc à Agra, des lampes à huile sur le Gange, des temples couverts de sculptures et, au bout de la route, les premières montagnes. Ce **circuit en Inde du Nord** relie les grands lieux entre Delhi, Varanasi et Rishikesh. Nous vous montrons quelles étapes se font bien en voiture, où le train ou l'avion est plus malin, et ce que cela coûte.",
  quick: {
    q: "Quel itinéraire choisir pour l'Inde du Nord en 15 jours ?",
    a: "Un bon programme : **Delhi, Jaipur, Agra, Orchha, Khajuraho, Varanasi, puis Rishikesh**. Faites la partie de Delhi à Khajuraho **en voiture**, et prenez l'**avion de Varanasi vers Delhi ou Dehradun**. Comptez **₹3 250 par jour en berline** (environ 33 €) avec chauffeur et 250 km. Les meilleurs mois vont **d'octobre à mars**.",
  },
  hero: img("voyageuse-sadhus-varanasi", "Rencontre avec des sadhus", "Une voyageuse souriante assise entre trois sadhus en turban orange, les mains jointes pour dire namaste"),
  sections: [
    S("L'Inde du Nord en un coup d'œil",
      table(
        ["Lieu", "Pour quoi faire ?", "Nuits conseillées"],
        [
          ["Delhi", "Monuments moghols, bazars, musées", "2"],
          ["Agra", "Taj Mahal et fort Rouge", "1"],
          ["Jaipur", "Fort d'Amber et palais", "2"],
          ["Orchha", "Palais au bord d'une rivière, peu de monde", "1"],
          ["Khajuraho", "Temples sculptés du Moyen Âge", "1–2"],
          ["Varanasi (Bénarès)", "Les ghats et le Gange", "2–3"],
          ["Rishikesh", "Yoga, forêt et rivière", "2–3"],
        ]
      ),
      "On parle souvent de « l'Inde du Nord » comme d'une seule région. En réalité, Delhi et Varanasi sont séparées par environ 820 km, plus que Paris et Marseille. Le secret d'un bon **itinéraire en Inde du Nord** est donc simple : ne pas tout faire sur la route.",
      "Cette page couvre la plaine du Gange et le pied de l'Himalaya. Pour les forteresses et le désert, lisez plutôt le [circuit au Rajasthan avec chauffeur](" + L.raj + ")."
    ),
    S("Circuit Inde de 15 jours : le programme complet",
      table(
        ["Jour", "Programme", "Transport"],
        [
          ["1", "Arrivée à Delhi, repos", "voiture"],
          ["2", "Vieux Delhi et New Delhi", "voiture"],
          ["3", "Delhi → Jaipur", "280 km, 5 h"],
          ["4", "Fort d'Amber, City Palace", "voiture"],
          ["5", "Jaipur → Fatehpur Sikri → Agra", "240 km, 5–6 h"],
          ["6", "Taj Mahal, fort d'Agra", "voiture"],
          ["7", "Agra → Gwalior → Orchha", "245 km, 6 h"],
          ["8", "Orchha → Khajuraho", "175 km, 4 h"],
          ["9", "Temples de Khajuraho", "à pied"],
          ["10", "Khajuraho → Varanasi", "avion, train ou longue route"],
          ["11–12", "Varanasi : ghats, barque, Sarnath", "à pied, rickshaw"],
          ["13", "Varanasi → Dehradun ou Delhi → Rishikesh", "avion, puis voiture"],
          ["14", "Rishikesh", "à pied"],
          ["15", "Rishikesh → Delhi, vol de nuit", "240 km, 6 h environ"],
        ],
        "Distances et durées approximatives. Les vols changent selon la saison : vérifiez-les avant de fixer les dates."
      ),
      "Pour ce **circuit en Inde de 15 jours**, la voiture vous accompagne sans interruption du jour 1 au jour 9. Ensuite, un transfert local à Varanasi et une deuxième voiture pour Rishikesh suffisent. Vous évitez ainsi de payer un long trajet à vide.",
      "Le Taj Mahal ferme le **vendredi**. Dans ce programme, le jour 6 doit donc tomber un autre jour."
    ),
    S("Circuit Inde de 10 jours : l'essentiel sans courir",
      ol(
        "**Jours 1 et 2 :** Delhi, avec une vraie matinée de repos après le vol.",
        "**Jour 3 :** route vers Agra, fort d'Agra et coucher de soleil sur la Yamuna.",
        "**Jour 4 :** Taj Mahal au lever du jour, puis Fatehpur Sikri et Jaipur.",
        "**Jour 5 :** Jaipur, forts et bazars.",
        "**Jour 6 :** retour à Delhi ou vol direct vers Varanasi, selon la saison.",
        "**Jours 7 et 8 :** Varanasi, barque à l'aube et cérémonie du soir.",
        "**Jour 9 :** vol vers Delhi, derniers achats.",
        "**Jour 10 :** départ."
      ),
      "Vous préférez la nature à la ville ? Remplacez Varanasi par Rishikesh. Les deux dans dix jours, c'est possible sur le papier et pénible dans la réalité.",
      "Les quatre premiers jours suivent la même route que notre [Triangle d'or](" + L.tri + "). Vous y trouverez les horaires précis et les billets."
    ),
    S("Voiture, train ou avion : le bon moyen pour chaque étape",
      table(
        ["Trajet", "Distance", "Meilleur choix"],
        [
          ["Delhi – Agra", "230 km", "Voiture, 3 h 30 à 4 h"],
          ["Agra – Jaipur", "240 km", "Voiture, avec Fatehpur Sikri"],
          ["Agra – Khajuraho", "400 km", "Voiture, avec une nuit à Orchha"],
          ["Khajuraho – Varanasi", "400 km", "Avion ou train si l'horaire convient"],
          ["Delhi – Varanasi", "820 km", "Avion ou train de nuit"],
          ["Delhi – Rishikesh", "240 km", "Voiture, 6 h environ"],
        ],
        "Distances arrondies."
      ),
      "La voiture gagne chaque fois qu'il y a quelque chose à voir en chemin. Elle perd dès que la journée dépasse sept heures.",
      "Pour le train, la classe **AC 2-Tier** ou **AC Chair Car** convient bien. Les places partent vite et le site officiel demande un peu de patience. France Diplomatie signale des vols de bagages sur les lignes Varanasi–Delhi et Agra–Delhi : attachez votre valise et gardez les papiers sur vous. Refusez aussi la nourriture offerte par un inconnu."
    ),
    S("Prix d'un circuit en Inde du Nord avec chauffeur",
      table(
        ["Véhicule", "Par jour", "9 jours en route", "12 jours"],
        [
          ["Berline, 2–3 personnes", "₹3 250 (33 €)", "₹29 250 (293 €)", "₹39 000 (390 €)"],
          ["Ertiga, 3–4 personnes", "₹4 000 (40 €)", "₹36 000 (360 €)", "₹48 000 (480 €)"],
          ["Innova Crysta, 4–6 personnes", "₹4 500 (45 €)", "₹40 500 (405 €)", "₹54 000 (540 €)"],
          ["Tempo Traveller, 12 places", "₹6 000 (60 €)", "₹54 000 (540 €)", "₹72 000 (720 €)"],
        ],
        "Avec 250 km par jour et l'indemnité du chauffeur de ₹500. Prix par véhicule, à environ ₹100 pour 1 €."
      ),
      "À ajouter : péages, stationnement, taxes de chaque État traversé et GST. Si la voiture finit loin de Delhi, par exemple à Khajuraho, le retour du véhicule figure sur le devis.",
      "Un **voyage sur mesure en Inde** n'a donc rien d'un luxe. À quatre dans une Innova Crysta, neuf jours de route coûtent environ **101 € par personne**. L'hôtel et les vols pèsent plus lourd que la voiture. Le calcul complet se trouve dans [quand partir en Inde, saisons et budget](" + L.quand + ")."
    ),
    { photo: img("couple-gurdwara-bangla-sahib-delhi", "Devant le temple sikh Bangla Sahib à Delhi", "Un couple de voyageurs sur l'esplanade de marbre du gurdwara Bangla Sahib, avec ses dômes dorés"), ...S("Que voir à Delhi en deux jours ?",
      "Delhi est grande, bruyante et passionnante. Beaucoup de voyageurs veulent la quitter tout de suite, et beaucoup le regrettent. Deux jours permettent d'apprivoiser le bruit, la nourriture et le décalage horaire.",
      "**Premier jour, la vieille ville :** la mosquée Jama Masjid, un tour en cyclo-pousse à Chandni Chowk, le marché aux épices. Commencez tôt. Vers midi, la foule devient compacte.",
      "**Deuxième jour, la ville impériale :** le tombeau d'Humayun, qui annonce le Taj Mahal, les jardins de Lodi, la Porte de l'Inde et le minaret du Qutub Minar.",
      "Gardez une heure pour le gurdwara **Bangla Sahib**. Le bassin est calme, les visiteurs de toutes religions sont bienvenus, et la cuisine communautaire sert chaque jour des repas gratuits. Couvrez vos cheveux et laissez vos chaussures à l'entrée.",
      "Jusqu'au 21 mars 2027, onze monuments protégés de Delhi se visitent avec un **pass de l'India Biennale** et non avec un billet simple. La presse locale indique ₹100 pour un jour et ₹200 pour trois jours."
    ) },
    { photo: img("groupe-barque-gange-varanasi", "En barque sur le Gange", "Un groupe de voyageurs assis dans une grande barque sur le fleuve, les ghats et les maisons derrière eux"), ...S("Varanasi : les ghats du Gange au lever du jour",
      "**Bénarès**, l'ancien nom français de **Varanasi**, est l'une des plus vieilles villes habitées du monde. Des millions d'hindous souhaitent y prier au moins une fois. Pour un visiteur, elle peut être bouleversante, belle et épuisante dans la même heure.",
      "Réservez une barque la veille et partez avant le soleil. **Les ghats de Varanasi**, ces longs escaliers qui descendent vers l'eau, se réveillent un par un : des ablutions, des cours de yoga, des lessives, des cloches. Une heure ou une heure et demie suffit.",
      "Le soir, la cérémonie de l'**aarti** réunit une foule immense au ghat de Dashashwamedh. La vue depuis une barque est plus calme. Pour une version intime, essayez l'aarti du matin au ghat d'Assi.",
      "Deux ghats servent aux **crémations**. Restez à distance, parlez bas et ne prenez **aucune photo**. Si quelqu'un vous réclame de l'argent pour du bois, remerciez et partez.",
      "Le fleuve est sacré, mais son eau est très polluée. Trempez les doigts si vous voulez, sans plus.",
      "Logez au bord des ghats pour l'ambiance ou dans le quartier de Cantonment pour le confort. Aucune voiture n'atteint la rive : il faut marcher cinq à quinze minutes. Emportez un petit sac et laissez le reste à la consigne de l'hôtel."
    ) },
    S("Autour de Varanasi : Sarnath et les ateliers de soie",
      "À une dizaine de kilomètres, **Sarnath** est l'endroit où le Bouddha aurait donné son premier enseignement. Le parc est vaste et silencieux. Le petit musée garde le chapiteau aux lions, devenu l'emblème de l'Inde. Vérifiez le jour de fermeture avant d'y aller.",
      "La ville est aussi célèbre pour ses **saris en soie**. Voir un métier à tisser en action est un beau moment. Soyez simplement prudent avec les « visites gratuites d'atelier » proposées dans la rue : elles se terminent dans une boutique, et la commission est dans le prix.",
      "Goûtez un **lassi** dans un bol en terre, un **chaat** aux tomates et, en hiver, la mousse de lait appelée malaiyo. Mieux vaut manger là où les familles locales font la queue.",
      "Pour une voiture à la journée sur place, voir notre service de [taxi à Varanasi](/popular-routes/cab-service-in-varanasi)."
    ),
    { photo: img("visiteurs-temples-khajuraho", "Devant un temple sculpté", "Des voyageurs avec des chapeaux de soleil, vus de dos, regardent un mur de temple entièrement sculpté"), ...S("Khajuraho et Orchha : l'étape que l'on n'oublie pas",
      "**Khajuraho** est connue pour quelques scènes érotiques. Elles ne représentent pourtant qu'une petite partie des sculptures. Autour d'elles défilent des musiciennes, des guerriers, des éléphants et des femmes qui retirent une épine de leur pied. Les temples datent surtout des 10e et 11e siècles.",
      "Visitez le **groupe ouest** à l'ouverture, puis le groupe est à vélo. Un guide agréé vaut son prix ici, car sans explication on passe à côté de l'essentiel.",
      "Sur la route, **Orchha** est une petite merveille. Des palais dorés se reflètent dans la rivière Betwa, des vautours nichent sur les toits et le soir, on n'entend presque rien. Après Delhi et Agra, c'est exactement ce qu'il faut.",
      "Entre Agra et Orchha, faites une pause à **Gwalior**. La forteresse est posée sur un long rocher et décorée de tuiles bleues et jaunes.",
      "Ces lieux sont très chauds d'avril à juin. En hiver, le matin est frais et la lumière parfaite."
    ) },
    { photo: img("voyageuses-mur-peint-rishikesh", "« We Love Rishikesh »", "Deux voyageuses devant un mur coloré qui porte l'inscription We Love Rishikesh"), ...S("Rishikesh : yoga, ashrams et premières montagnes",
      "Au nord, le Gange sort des montagnes. Il est vert, rapide et froid. **Rishikesh** s'étire sur ses deux rives, avec ses ponts suspendus, ses cafés et ses salles de yoga. Après deux semaines de villes, l'air paraît neuf.",
      "Choisir un **ashram à Rishikesh** demande un peu de lecture. Certains accueillent les étrangers pour quelques nuits, avec des horaires stricts, une cuisine végétarienne et le silence le soir. D'autres ressemblent à un hôtel avec cours de yoga. Demandez par écrit le programme, le prix et les règles avant de réserver.",
      "Les amateurs de musique visitent l'ancien ashram où les **Beatles** ont séjourné en 1968. Les bâtiments vides sont couverts de peintures, et la forêt a repris ses droits.",
      "Le soir, la cérémonie du feu au Parmarth Niketan ou au Triveni Ghat est plus simple que celle de Varanasi. Asseyez-vous, écoutez, et laissez le téléphone dans la poche.",
      "La ville est végétarienne et l'alcool n'y est pas servi. Le trajet depuis la capitale est décrit sur la page [Delhi–Rishikesh](/delhi-to-rishikesh-cab)."
    ) },
    { photo: img("rafting-riviere-himalaya-inde", "Rafting sur une rivière de l'Himalaya indien", "Trois femmes et un homme barbu en gilet de sauvetage et casque dans un canot pneumatique"), ...S("Rafting et marche : bouger au pied de l'Himalaya",
      "La descente en **raft** est l'activité la plus connue de Rishikesh. Les parcours vont d'une douzaine de kilomètres à plus de vingt-cinq. La saison s'étend en général de la fin septembre à juin. Pendant la mousson, les descentes sont suspendues, car le courant est trop fort.",
      "Choisissez un opérateur autorisé et regardez le matériel : casque à votre taille, gilet bien fermé, briefing en anglais clair. Si l'on vous propose de sauter sans gilet, changez de bateau. Vérifiez aussi que votre assurance française couvre les sports en eau vive.",
      "Sans adrénaline, montez au temple de **Kunjapuri** avant l'aube. Par temps clair, on aperçoit les sommets enneigés. La cascade de Neer et les sentiers derrière Laxman Jhula sont faciles à atteindre.",
      "Prévoyez un pull, même en mars. Les soirées près de l'eau sont fraîches."
    ) },
    S("Haridwar : une étape sacrée sur la route",
      "À quarante-cinq minutes environ avant Rishikesh, **Haridwar** est l'une des villes saintes du pays. Au ghat de Har Ki Pauri, la cérémonie du soir réunit des familles venues de toute l'Inde. Peu de touristes étrangers s'y arrêtent, et l'accueil est souvent très chaleureux.",
      "**Attention en 2027 :** une grande **Ardh Kumbh Mela** est prévue à Haridwar pendant les premiers mois de l'année. Les jours de bain, des foules considérables arrivent, des routes sont fermées et les hôtels affichent complet. Demandez-nous la situation avant de fixer cette étape.",
      "France Diplomatie recommande la prudence dans les grands rassemblements religieux. Si vous tenez à voir la fête, logez sur place, évitez les dates principales et convenez d'un point de rendez-vous."
    ),
    S("Voyage spirituel en Inde : les bons gestes",
      "Beaucoup de Français choisissent le Nord pour un **voyage spirituel en Inde**. Il n'est pas nécessaire de croire à quelque chose de précis. Quelques gestes simples suffisent :",
      ol(
        "Retirez vos chaussures avant d'entrer dans un temple, un gurdwara ou une maison.",
        "Couvrez les épaules et les genoux. Un grand foulard règle presque tout.",
        "Donnez et recevez avec la **main droite**.",
        "Demandez avant de photographier une personne, surtout un sadhu. Un petit don est alors normal.",
        "Refusez avec douceur les bénédictions que vous n'avez pas demandées.",
        "Acceptez que certains sanctuaires soient réservés aux hindous."
      ),
      "Un « **namaste** » les mains jointes remplace très bien la poignée de main. Entre hommes et femmes, c'est même la meilleure façon de saluer."
    ),
    S("Circuit organisé, voyage sur mesure ou en liberté ?",
      table(
        ["Formule", "Ce que vous gagnez", "Ce que vous perdez"],
        [
          ["Voyage organisé en groupe", "Aucun souci d'organisation", "Le choix du rythme"],
          ["Agence avec guide francophone", "Des explications dans votre langue", "Un budget plus élevé"],
          ["Voiture avec chauffeur", "La liberté, un prix par véhicule", "Il faut réserver les hôtels"],
          ["Sac à dos en train", "Le prix le plus bas", "Du temps et parfois du sommeil"],
        ]
      ),
      "**Go India Cab** ne vend pas de **voyage organisé en Inde**. Nous louons des voitures avec chauffeur depuis Delhi. C'est à vous de choisir les hôtels et, si vous le souhaitez, un guide agréé dans chaque ville.",
      "Cette formule plaît aux couples, aux familles et aux petits groupes d'amis qui savent ce qu'ils veulent. Si c'est votre premier grand voyage et que l'anglais vous inquiète, un guide francophone à Agra et à Varanasi change beaucoup de choses. Demandez-le à l'office du tourisme ou à votre hôtel, plusieurs semaines avant."
    ),
    S("Sept, douze ou vingt et un jours : d'autres idées",
      h3("Une semaine : Delhi, Agra et Rishikesh"),
      "Deux nuits à Delhi, une à Agra, trois à Rishikesh. Un monument, une rivière et peu de valises. Très bien au printemps.",
      h3("Douze jours : la route des temples"),
      "Delhi, Agra, Orchha, Khajuraho et Varanasi, avec un vol de retour. C'est l'itinéraire préféré de ceux qui connaissent déjà Jaipur.",
      h3("Trois semaines : le grand Nord"),
      "Ajoutez Jodhpur et Udaipur avant Agra, puis terminez par Rishikesh ou Amritsar. Prévoyez deux jours sans programme. Ce sont souvent ceux dont on parle au retour.",
      "Avec les enfants, remplacez Khajuraho par une réserve comme Ranthambore. Avec des parents âgés, supprimez une ville et dormez trois nuits à Varanasi, dans un hôtel avec ascenseur."
    ),
    S("Une journée à Varanasi, heure par heure",
      table(
        ["Heure", "À faire"],
        [
          ["5 h", "Marcher jusqu'au ghat d'Assi dans la fraîcheur"],
          ["5 h 30", "Barque vers le nord au lever du soleil"],
          ["7 h 30", "Thé et petit déjeuner sur une terrasse"],
          ["9 h", "Ruelles de la vieille ville, avec un guide"],
          ["12 h", "Déjeuner et repos, il fait chaud et bruyant"],
          ["15 h", "Sarnath en voiture"],
          ["18 h", "Retour au fleuve pour l'aarti"],
          ["20 h", "Dîner léger et lit"],
        ],
        "Les heures changent avec la saison et le lever du soleil."
      ),
      "Varanasi se comprend à pied. Les ruelles sont si étroites qu'une vache suffit à bloquer le passage. Perdez-vous sans inquiétude : en descendant, vous retrouvez toujours le Gange.",
      "Beaucoup de voyageurs sont secoués par ce qu'ils voient ici, surtout la mort si proche de la vie quotidienne. Gardez une demi-journée vide pour en parler ou pour ne rien faire. C'est une ville que l'on aime souvent après l'avoir quittée."
    ),
    S("Exemple de budget : quinze jours à deux",
      table(
        ["Dépense", "Pour deux personnes"],
        [
          ["Voiture avec chauffeur, 12 jours", "390 €"],
          ["Quatorze nuits d'hôtel à 55 €", "770 €"],
          ["Repas, 17 € par personne et par jour", "510 €"],
          ["Vols intérieurs, deux trajets", "280 €"],
          ["Monuments, barques et guides", "160 €"],
          ["Divers", "120 €"],
          ["**Total sans le vol international**", "**2 230 €**"],
        ],
        "Estimation de notre équipe. Le prix des vols intérieurs varie beaucoup. Péages et taxes en plus."
      ),
      "Cela donne environ **1 115 € par personne** sur place. Un voyage plus simple, avec des trains et des maisons d'hôtes, descend sous 800 €. Un voyage dans des hôtels de charme dépasse facilement 2 000 €.",
      "Le meilleur moyen d'économiser sans rien perdre est de réduire le nombre d'étapes. Une ville en moins, c'est un trajet, une arrivée et un réveil en moins."
    ),
    S("Prolonger vers Amritsar ou les collines",
      "**Amritsar**, au Pendjab, abrite le Temple d'Or, entouré d'eau et ouvert à tous. Le train ou l'avion depuis Delhi est plus rapide que la route, longue de 450 km environ. Restez une nuit pour voir le temple éclairé, puis encore au petit matin.",
      "Beaucoup de guides ajoutent la cérémonie de la frontière à Wagah. France Diplomatie **déconseille formellement** cette zone, y compris Wagah-Attari. Nous ne la proposons donc pas dans un circuit pour voyageurs français.",
      "Pour respirer, **Shimla** se trouve à environ sept ou huit heures de Delhi. C'est une ancienne station britannique, avec des forêts de cèdres et un petit train de montagne. Au printemps, elle complète bien une semaine dans la plaine. Voir le trajet [Delhi–Shimla](/delhi-to-shimla-cab).",
      "Ne combinez pas Amritsar, Shimla et Varanasi dans un même séjour de quinze jours. Chaque ville est belle, mais le voyage se transformerait en une longue liste de gares."
    ),
    S("Quelques mots de hindi qui font sourire",
      table(
        ["Hindi", "Sens", "Quand l'utiliser"],
        [
          ["Namaste", "Bonjour, au revoir", "Partout"],
          ["Dhanyavaad", "Merci", "Après un service"],
          ["Kitna hai ?", "Combien ?", "Au marché"],
          ["Mirch kam", "Peu de piment", "Au restaurant"],
          ["Pani", "Eau", "En route"],
          ["Bas", "Assez, stop", "Quand on remplit encore votre assiette"],
          ["Chalo", "On y va", "Avec le chauffeur"],
        ]
      ),
      "Personne n'attend que vous parliez hindi. Un seul mot suffit pourtant pour changer le ton d'une conversation. Avec votre chauffeur, un « chalo » le matin crée tout de suite une bonne ambiance.",
      "Le mouvement de tête de gauche à droite signifie en général « oui », « d'accord » ou « je vous écoute ». Après deux jours, vous le ferez aussi sans y penser."
    ),
    S("À quelle saison visiter l'Inde du Nord ?",
      table(
        ["Période", "Plaine : Delhi, Agra, Varanasi", "Rishikesh"],
        [
          ["Octobre–novembre", "Chaud le jour, doux le soir", "Très agréable"],
          ["Décembre–janvier", "Frais, brouillard fréquent le matin", "Froid la nuit, soleil le jour"],
          ["Février–mars", "Le meilleur équilibre", "Doux, rafting possible"],
          ["Avril–juin", "Très chaud, 40 °C et plus", "Chaud, mais plus respirable"],
          ["Juillet–septembre", "Mousson, chaleur humide", "Fortes pluies, routes parfois coupées"],
        ]
      ),
      "Le **brouillard** de fin décembre et de janvier retarde trains et avions. Gardez une marge d'un jour avant le vol international. En novembre et décembre, l'air de Delhi est souvent mauvais ; un masque FFP2 aide.",
      "Pendant la mousson, la route de Rishikesh peut être bloquée et le Gange monte jusqu'aux marches hautes de Varanasi. Les barques sont alors parfois interdites."
    ),
    S("Santé, eau et repas dans la plaine du Gange",
      "Faites le point avec un médecin avant le départ. France Diplomatie cite entre autres l'hépatite A et la typhoïde, et signale que Varanasi ne dispose que de soins d'urgence de base. Une bonne assurance avec rapatriement n'est donc pas une option.",
      ol(
        "Eau en bouteille scellée ou filtrée, aussi pour les dents.",
        "Repas cuits et chauds, fruits à peler.",
        "Répulsif le soir, surtout pendant et après la mousson.",
        "Sachets de réhydratation et gel pour les mains.",
        "Médicaments dans leur boîte, avec l'ordonnance.",
        "Distance avec les chiens et les singes, nombreux à Varanasi et à Rishikesh."
      ),
      "La cuisine du Nord est riche en crème et en pain. Après trois jours de beurre et de naan, un simple **khichdi**, du riz et des lentilles, fait des miracles."
    ),
    S("Voyager seule en Inde du Nord",
      "Des Françaises voyagent seules dans cette région chaque année, et beaucoup y retournent. France Diplomatie signale cependant des cas de harcèlement et d'agression, et demande d'éviter les lieux isolés après la tombée de la nuit. Prenez-le au sérieux, sans vous interdire le voyage.",
      ol(
        "Arrivez dans chaque nouvelle ville **avant la nuit**.",
        "Choisissez un hôtel avec des avis récents de voyageuses.",
        "Partagez votre position et le numéro de la voiture avec une amie.",
        "Asseyez-vous à l'arrière et gardez votre téléphone chargé.",
        "Dites non une seule fois, clairement, puis continuez à marcher.",
        "Notez le **112**, numéro d'urgence, et le **1091**, ligne d'aide aux femmes."
      ),
      "Un même chauffeur pendant plusieurs jours simplifie les choses : pas de négociation le soir, pas de rue sombre à la recherche d'un rickshaw. Dites-nous si vous souhaitez un accueil devant la porte de la gare ou de l'hôtel."
    ),
    S("Combien d'heures de route par jour ?",
      "Sur les autoroutes récentes, on avance bien. Ailleurs, une moyenne de **50 km par heure** est honnête. Les vélos, les vaches et les cortèges ont tous la priorité.",
      "Nous conseillons quatre à cinq heures par jour et une seule longue étape par semaine. Le chauffeur a besoin de repos, et vous aussi. Nous ne prévoyons pas de circuit avec des nuits complètes au volant.",
      "Une journée type : départ à 8 h, thé vers 10 h, déjeuner sur la route, arrivée vers 14 h, sieste ou douche, visite dans la lumière de la fin d'après-midi. C'est le rythme qui laisse les meilleurs souvenirs.",
      "La ceinture est obligatoire, et nous vous demandons de la mettre aussi à l'arrière."
    ),
    S("Formalités et préparation depuis la France",
      ol(
        "**Visa :** l'e-Visa de 30 jours convient pour quinze jours. Le détail est dans notre page [visa Inde pour les Français](" + L.visa + ").",
        "**Vols :** arrivez à Delhi et repartez de Delhi. C'est là que nos voitures se trouvent.",
        "**Vols intérieurs :** réservez Varanasi en même temps que le vol international, avec bagages.",
        "**Hôtels :** Varanasi et Rishikesh se remplissent pendant les fêtes.",
        "**Argent :** la carte passe dans les hôtels, les espèces partout ailleurs.",
        "**Réseau :** une eSIM évite d'attendre au comptoir après un vol de nuit."
      ),
      "Laissez un double du programme à un proche et inscrivez-vous sur **Fil d'Ariane**, le service gratuit du ministère."
    ),
    S("Voyage en Inde en groupe ou voyage privé ?",
      "Un **voyage en groupe en Inde** avec départ garanti réunit des inconnus autour d'un programme fixe. Le prix par personne est clair, un accompagnateur gère les hôtels, et l'on n'est jamais seul. En échange, l'heure du réveil et la durée des visites sont les mêmes pour tous.",
      "Un **voyage en Inde** privé convient aux couples, aux familles et aux amis déjà réunis. À partir de sept personnes, un Tempo Traveller garde tout le monde dans le même véhicule. Nous fournissons ce véhicule et le chauffeur ; nous n'organisons pas de départs groupés et ne vendons ni vols ni hôtels."
    ),
    S("Demander un devis pour votre itinéraire",
      "Écrivez-nous sur [WhatsApp](" + WA + ") : dates, nombre de personnes, nombre de valises et villes. Si vous hésitez entre deux versions, envoyez les deux. Nous vous dirons franchement laquelle est trop chargée.",
      "Vous recevez un prix écrit en roupies. **15 % d'acompte** suffisent pour confirmer. Les modes de paiement, les véhicules et l'accueil à l'aéroport sont présentés sur la page [voiture avec chauffeur en Inde](" + HUB + ").",
      "Deux circuits existent déjà avec un tarif : [Triangle d'or et Varanasi](/golden-triangle-with-varanasi-cab) et [Triangle d'or et Rishikesh](/golden-triangle-with-rishikesh-cab). Ces pages sont en anglais."
    ),
  ],
  faqs: [
    Q("Proposez-vous un voyage organisé en Inde en groupe ?", "Non, pas de départs groupés. Si votre groupe existe déjà, nous fournissons un Tempo Traveller ou plusieurs voitures avec chauffeur."),
    Q("Combien de jours pour visiter l'Inde du Nord ?", "Dix jours pour Delhi, Agra, Jaipur et Varanasi. Quinze jours pour ajouter Khajuraho et Rishikesh."),
    Q("Quel budget pour un circuit en Inde du Nord ?", "La voiture avec chauffeur coûte environ 33 € par jour en berline et 45 € en Innova Crysta. Hôtels, repas, billets et vols s'ajoutent."),
    Q("Faut-il aller à Varanasi en voiture depuis Delhi ?", "Plutôt non. Avec 820 km, l'avion ou un train de nuit est plus confortable. Prenez ensuite une voiture sur place."),
    Q("Combien de nuits à Varanasi ?", "Deux au minimum, pour voir un lever du soleil et une cérémonie du soir. Trois si vous ajoutez Sarnath."),
    Q("Varanasi et Bénarès, est-ce la même ville ?", "Oui. Bénarès est l'ancien nom encore utilisé en français. Les Indiens disent aussi Kashi."),
    Q("Peut-on se baigner dans le Gange ?", "À Varanasi, c'est déconseillé à cause de la pollution. À Rishikesh, l'eau est plus claire, mais le courant est dangereux."),
    Q("Quelle est la meilleure période pour l'Inde du Nord ?", "D'octobre à mars. Février et mars offrent le meilleur équilibre."),
    Q("Rishikesh ou Varanasi : que choisir ?", "Varanasi pour l'intensité et les rites, Rishikesh pour le calme, le yoga et la nature."),
    Q("Faut-il réserver un ashram à l'avance ?", "Oui, surtout en février et mars. Demandez le règlement et le prix par écrit."),
    Q("Les vols entre Khajuraho et Varanasi existent-ils toute l'année ?", "Pas toujours. Les liaisons changent selon la saison. Vérifiez avant de fixer l'itinéraire."),
    Q("Le circuit convient-il aux enfants ?", "Oui, avec moins de villes. Delhi, Agra et Rishikesh fonctionnent bien en famille."),
    Q("Peut-on combiner l'Inde du Nord et le Rajasthan ?", "Oui, en trois semaines. En quinze jours, choisissez l'un des deux."),
    Q("Le chauffeur sert-il de guide ?", "Non. Il conduit et vous aide en route. Pour les monuments, engagez un guide agréé."),
    Q("Le Taj Mahal est-il ouvert tous les jours ?", "Non, il est fermé le vendredi aux visiteurs."),
    Q("Le Cachemire et le Ladakh font-ils partie de ce circuit ?", "Non. La France déconseille formellement la vallée du Cachemire, et le Ladakh demande un voyage séparé, à cause de l'altitude."),
    Q("Comment réserver ?", "Par WhatsApp ou par le formulaire de cette page, avec 15 % d'acompte après réception du devis."),
  ],
}
