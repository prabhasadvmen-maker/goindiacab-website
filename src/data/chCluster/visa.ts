import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { EVISA, FR_HUB as HUB, Q, S, WA, img, type ChPage } from "./shared"

const DFAE = "https://www.eda.admin.ch/fr/conseils-pour-les-voyages-inde"

// Same verified sources as visum.ts (official fee table, VFS Switzerland, Swiss travel advice). Keywords: Google Keyword Planner, Switzerland, December 2026.
export const visaCh: ChPage = {
  slug: "visa-inde-suisse",
  guide: true,
  navTitle: "Visa Inde pour les Suisses",
  navNote: "Prix en francs, demande en ligne, photo, délai, permis B et C, Genève et Berne",
  metaTitle: "Visa Inde pour les Suisses 2027 : prix, demande, taxi Delhi",
  metaDescription: "Visa Inde 2027 depuis la Suisse : prix de l'e-Visa dès 9 francs, site officiel, photo, délai, Genève et Berne, plus les tarifs du taxi avec chauffeur.",
  h1: "Visa Inde pour les Suisses",
  h1Tagline: "Prix 2027, taxi à Delhi",
  h1Stacked: true,
  primaryKeyword: "visa inde suisse",
  ctaHeading: "Visa en poche ? Réservez votre voiture avec chauffeur à Delhi",
  intro: "Pour obtenir un **visa pour l'Inde depuis la Suisse**, la voie la plus simple est l'**e-Visa touristique**, demandé en ligne sur le site du gouvernement indien. Il coûte **10 ou 25 dollars** pour 30 jours selon la saison, soit environ 9 à 22 francs. Vous ne vous déplacez ni à Berne ni à Genève, et votre passeport reste chez vous.",
  quick: {
    q: "Comment un Suisse demande-t-il un visa pour l'Inde ?",
    a: "Il remplit la demande sur **indianvisaonline.gov.in**, joint une photo carrée et la page de son passeport, puis paie par carte. Comptez **10 dollars d'avril à juin** ou **25 dollars de juillet à mars** pour 30 jours, plus 3 % de frais. La demande se fait **entre 120 et 4 jours avant l'arrivée**.",
  },
  hero: img("fr/voyageuses-arrivee-aeroport-delhi", "Arrivée à l'aéroport de Delhi", "Quatre voyageuses saluent avec une pancarte GoIndiaCab devant l'aéroport de Delhi"),
  sections: [
    S("Visa Inde prix : combien paie un passeport suisse ?",
      table(
        ["Durée de l'e-Visa", "Taxe officielle", "Total avec 3 %", "En francs, environ"],
        [
          ["30 jours, arrivée d'avril à juin", "10 $", "10.30 $", "9 CHF"],
          ["30 jours, arrivée de juillet à mars", "25 $", "25.75 $", "22 CHF"],
          ["1 an", "40 $", "41.20 $", "35 CHF"],
          ["5 ans", "200 $", "206 $", "176 CHF"],
        ],
        "Barème officiel, ligne «Switzerland», consulté en décembre 2026. Votre banque fixe le change final."
      ),
      "Le tarif est identique pour un adulte, un adolescent ou un nourrisson. Un couple de Lausanne qui part en février paie donc environ 44 francs en tout.",
      "La taxe rémunère l'examen du dossier et non le résultat. Elle reste acquise à l'administration si vous renoncez au voyage ou si la demande est refusée.",
      "Le printemps coûte moins cher pour une raison simple : il fait plus de 40 degrés dans la plaine. Ne choisissez pas mai pour économiser treize francs, à moins de filer directement à la montagne."
    ),
    S("Visa Inde site officiel : ne vous trompez pas d'adresse",
      "Une seule adresse délivre l'e-Visa : [indianvisaonline.gov.in](" + EVISA + "). Les lettres **.gov.in** à la fin sont la signature de l'État indien.",
      "Les autres sites affichés en haut des résultats sont des intermédiaires. Leur métier consiste à recopier vos réponses dans le vrai formulaire, puis à facturer 70, 100 ou 150 francs. Ce n'est pas forcément illégal, mais c'est rarement utile.",
      ol(
        "Un prix annoncé en euros ou en francs trahit un site privé.",
        "Une option «express» payante aussi : elle n'existe pas chez les autorités.",
        "Un formulaire en français parfait, sans une seule faute, doit vous étonner. Le portail public est surtout en anglais.",
        "Un numéro surtaxé n'a rien à faire sur une page gouvernementale.",
        "L'ambassade de l'Inde à Berne publie elle-même une mise en garde contre les faux portails."
      ),
      "Vous avez déjà payé un intermédiaire ? Demandez-lui le numéro de dossier, puis vérifiez le statut vous-même sur le portail public."
    ),
    S("Demande de visa Inde : remplir le formulaire en ligne",
      "Installez-vous devant un ordinateur, pas devant un téléphone. Le formulaire est long, et les menus déroulants se prêtent mal aux petits écrans.",
      ol(
        "Cliquez sur **Apply here for e-visa** et choisissez «Switzerland».",
        "Indiquez l'aéroport d'arrivée, votre date de naissance, votre courriel et la date prévue.",
        "Cochez **e-Tourist Visa**, puis la durée.",
        "Copiez le numéro provisoire dans un message que vous vous envoyez.",
        "Saisissez l'état civil, la formation, les parents et la profession.",
        "Ajoutez une adresse en Inde et une personne de contact en Suisse.",
        "Chargez la photo et le PDF du passeport.",
        "Relisez à deux, passeport ouvert.",
        "Payez et téléchargez le reçu."
      ),
      "Prévoyez trois quarts d'heure pour la première demande et vingt minutes pour les suivantes. La session se ferme sans avertir : enregistrez chaque page.",
      "Quelques jours plus tard, un courriel annonce la décision. Vérifiez sur le site que le statut est bien «Granted», et imprimez l'autorisation, appelée **ETA**."
    ),
    S("Visa Inde formulaire : lieu d'origine ou lieu de naissance ?",
      "C'est la question qui piège les Suisses. Notre passeport mentionne le **lieu d'origine**, une commune où vous n'avez peut-être jamais mis les pieds. Le formulaire indien demande **Place of birth**, c'est-à-dire l'endroit où vous êtes né.",
      table(
        ["Champ en anglais", "Votre réponse"],
        [
          ["Town/City of birth", "Votre ville de naissance réelle"],
          ["Citizenship/National ID No.", "Numéro de carte d'identité ou «NA»"],
          ["Educational qualification", "Le niveau le plus proche dans la liste"],
          ["Nationality by", "«Birth» ou «Naturalization»"],
          ["Visible identification marks", "Cicatrice, grain de beauté ou «none»"],
          ["Reference in India", "Votre premier hôtel avec son téléphone"],
          ["Countries visited in last 10 years", "Une liste simple en anglais"],
        ]
      ),
      "Oubliez les accents et les cédilles. Un François devient FRANCOIS, comme dans les deux lignes codées au bas de la page. Pour les noms composés, regardez ces mêmes lignes et recopiez-les telles quelles.",
      "Le numéro AVS n'a sa place nulle part. Quant à la religion, vous pouvez choisir «others» sans conséquence pour un voyage d'agrément."
    ),
    S("Visa Inde photo : dimensions et erreurs fréquentes",
      "La photo doit être **carrée**, au format JPEG, entre 10 Ko et 1 Mo. Le fond est blanc ou très clair, le visage de face, les yeux ouverts, sans lunettes ni ombre.",
      "Les images faites pour la carte d'identité suisse sont rectangulaires. Si vous les téléchargez sans les recadrer, le site les écrase et le visage paraît élargi. Coupez en haut et en bas, ne déformez jamais.",
      ol(
        "Placez la personne à un mètre d'un mur blanc, près d'une fenêtre.",
        "Tenez l'appareil à hauteur des yeux.",
        "Évitez le flash et les pulls blancs qui se confondent avec le mur.",
        "Gardez l'original : on vous demandera peut-être une nouvelle version."
      ),
      "Le passeport, lui, se transmet en **PDF de 10 à 300 Ko**. La page en plastique renvoie la lumière ; un scanner à plat donne un bien meilleur résultat qu'un téléphone. Toute la page doit apparaître, y compris les chevrons du bas."
    ),
    S("Visa Inde délai : quand envoyer votre demande",
      table(
        ["Avant le départ", "Action"],
        [
          ["Quatre mois", "Vérifier la validité des passeports"],
          ["Deux mois", "Consulter un centre de vaccination"],
          ["Trois semaines", "Déposer la demande d'e-Visa"],
          ["Huit jours", "Contrôler le statut et imprimer"],
          ["Trois jours", "Carte d'arrivée et déclaration de santé"],
        ]
      ),
      "Le portail accepte les demandes **de 120 à 4 jours** avant la date d'arrivée. La réponse tombe souvent en deux à quatre jours, mais l'administration ne s'engage sur rien. Les fêtes indiennes, comme Diwali en octobre ou novembre, ralentissent tout.",
      "Trois semaines d'avance suffisent pour refaire une photo ou corriger une lettre. S'y prendre quatre mois avant n'apporte rien pour un visa de 30 jours, et raccourcit la durée utile d'un visa d'un an.",
      "Attention au calcul : si votre vol quitte la Suisse le 12 et atterrit à Delhi le 13 au petit matin, c'est le 13 qui compte."
    ),
    S("Visa Inde urgent : que faire à moins de quatre jours ?",
      "Il n'existe pas de guichet rapide pour un voyage touristique. Passé le délai de quatre jours, le site bloque simplement la date. Voici les options, dans l'ordre :",
      ol(
        "Décaler le vol. Appelez la compagnie avant le départ, car un billet non utilisé perd souvent toute valeur.",
        "Demander à VFS Berne s'il est encore temps pour un visa papier. Le traitement annoncé est de trois à cinq jours ouvrables.",
        "En cas de décès ou d'hospitalisation d'un proche en Inde, téléphoner à l'ambassade avec les documents en main.",
        "Se méfier des sites qui garantissent un visa en deux heures."
      ),
      "Si votre demande est déjà déposée mais reste en attente, regardez vos courriers indésirables. Une demande de nouvelle photo s'y cache souvent. Écrivez ensuite à l'assistance du portail en indiquant votre numéro de dossier.",
      "Le meilleur remède reste un rappel dans le calendrier, le jour même où vous achetez le billet d'avion."
    ),
    S("Visa Inde 30 jours, 1 an ou 5 ans : le bon choix",
      h3("30 jours"),
      "Le compteur démarre à votre première entrée sur le territoire. C'est le choix évident pour un circuit de deux ou trois semaines. Vous pouvez sortir au Népal et revenir en avion tant que les 30 jours courent.",
      h3("1 an"),
      "La validité débute à l'approbation. Pour treize francs de plus, vous supprimez l'angoisse d'un vol annulé au vingt-neuvième jour. Idéal pour qui combine un voyage en février et une retraite de yoga en novembre.",
      h3("5 ans"),
      "À 200 dollars, il s'adresse à ceux qui ont de la famille ou des affaires régulières là-bas, tout en venant en simples touristes.",
      "Avec les formules longues, le séjour cumulé ne dépasse pas **180 jours par année civile**. Aucune ne permet de travailler. Et aucune ne se prolonge sur place, sauf cas de force majeure traité par le bureau des étrangers, le FRRO."
    ),
    S("Visa Inde Genève et Berne : ambassade, consulat et VFS",
      "Beaucoup de Romands cherchent le **consulat de l'Inde à Genève**. Pour un e-Visa, vous n'en avez pas besoin. Pour un visa collé dans le passeport, la situation a changé : depuis le 1er juillet 2025, l'**ambassade de l'Inde à Berne** a confié ce service à la société **VFS Global**.",
      table(
        ["Visa papier", "Informations de décembre 2026"],
        [
          ["Centre VFS de Berne", "Weststrasse 2, 3005 Berne"],
          ["Guichet", "Lundi, mercredi et vendredi, de 9 h à 12 h"],
          ["Centre VFS de Genève", "Rue de Lausanne 70, fermé temporairement"],
          ["Visa touristique jusqu'à 1 an", "109 CHF avec les frais"],
          ["Visa touristique de 1 à 5 ans", "197 CHF avec les frais"],
        ],
        "Montants pour un passeport suisse. Consultez le site de VFS avant de prendre le train."
      ),
      "Comparez : 22 francs depuis votre canapé, ou 109 francs plus un billet pour Berne. Le visa papier se justifie pour un emploi, un reportage, une entrée par la route ou une ascendance pakistanaise."
    ),
    S("Permis B, C ou G : quel visa pour un étranger en Suisse ?",
      "Le visa dépend de votre **passeport**, pas de votre adresse. Un Portugais installé à Sion suit la ligne «Portugal» du barème, une Française de Morges la ligne «France». Pour ces deux pays, vérifiez simplement que le montant affiché correspond.",
      table(
        ["Votre situation", "À retenir"],
        [
          ["Permis B ou C", "Vérifiez qu'il sera encore valable au retour"],
          ["Frontalier avec permis G", "Adresse de domicile en France dans le formulaire"],
          ["Double national", "Un seul passeport du début à la fin"],
          ["Carte OCI", "Entrée sans visa ; contrôlez les données après un nouveau passeport"],
          ["Titre de voyage pour réfugié", "Renseignez-vous à l'ambassade avant tout achat"],
        ]
      ),
      "Certaines nationalités n'ont pas accès à l'e-Visa. Le portail l'indique dès le premier menu. Dans ce cas, il ne reste que la demande classique, avec un délai nettement plus long.",
      "À votre retour, la compagnie vérifiera votre droit d'entrer en Suisse. Un permis échu dans le portefeuille peut vous retenir à Delhi. Demandez le renouvellement ou un visa de retour avant de partir."
    ),
    S("Passeport diplomatique et organisations internationales à Genève",
      "Genève compte des milliers de fonctionnaires internationaux, et leur cas mérite un mot. Un **passeport diplomatique ou de service** ne donne pas droit à l'e-Visa. Il en va de même pour le laissez-passer des Nations Unies. Les titulaires s'adressent directement à l'ambassade.",
      "Pour des vacances privées, la solution est simple : utilisez votre passeport national ordinaire et demandez l'e-Visa comme tout le monde. Ne mélangez pas les deux documents pendant le voyage.",
      "La carte de légitimation délivrée par le DFAE prouve votre statut en Suisse. Elle n'intéresse pas l'immigration indienne, mais gardez-la pour le vol du retour.",
      "Vous participez à une conférence à New Delhi ? Demandez à l'organisateur quelle catégorie il recommande et obtenez une lettre d'invitation. Un visa de touriste ne convient pas pour représenter une organisation."
    ),
    S("Passeport pour l'Inde : validité et renouvellement",
      "L'Inde demande un **passeport valable six mois** au minimum et **deux pages vierges**. La carte d'identité ne suffit pas. Gardez une marge en comptant les six mois à partir du retour.",
      "Un passeport neuf s'obtient auprès du service cantonal compétent, à Lausanne, Fribourg, Sion, Neuchâtel, Delémont ou Genève. Il coûte 140 francs pour un adulte et 60 francs pour un enfant, plus le port. La livraison prend en général dix jours ouvrables.",
      "Commandez-le avant de demander le visa, puisque l'autorisation porte le numéro du document. Et photographiez l'ancien avant de le rendre : la liste de vos voyages passés s'y trouve, et le formulaire vous la réclamera.",
      "Une page décollée, une couverture trempée, un coin rongé par le chien ? Renouvelez sans hésiter. Un agent peut refuser un document abîmé, même valable."
    ),
    { photo: img("uae/parents-and-children-taj-mahal-agra", "En famille au Taj Mahal", "Parents étrangers avec deux enfants devant le Taj Mahal à Agra"), ...S("Visa Inde pour les enfants : autorisation et photo de bébé",
      "Chaque enfant possède son passeport et reçoit son propre visa. Un parent signe à sa place et paie la même somme que pour un adulte.",
      "La photo d'un nourrisson demande un peu de ruse. Couchez-le sur un drap blanc, attendez qu'il regarde l'objectif et photographiez d'en haut. Ni lolette, ni main, ni peluche dans le cadre.",
      "Si un seul parent voyage, emportez une **autorisation signée** de l'autre, avec une copie de sa pièce d'identité. Rédigez-la en anglais. Le livret de famille aide quand les noms diffèrent, ce qui est courant chez nous.",
      "Côté route, prévoyez des étapes de moins de cinq heures et apportez votre siège auto. Les voitures indiennes n'en ont pas. Un trajet Delhi, Agra et Jaipur convient très bien dès cinq ou six ans."
    ) },
    { photo: img("fr/voyageurs-guirlandes-valises-inde", "Bienvenue avec des guirlandes", "Quatre voyageurs portant des guirlandes de fleurs orange à côté de leurs valises rouges"), ...S("Voyage de groupe : un visa par personne",
      "Chœur, club de marche ou classe d'adultes : le portail ne connaît pas les demandes collectives. Chacun remplit son dossier. Voici comment éviter la panique de la dernière semaine :",
      ol(
        "Nommez une personne qui tient le tableau des dossiers.",
        "Envoyez à tous la même fiche avec l'hôtel, le vol et l'aéroport.",
        "Fixez une date limite, vingt jours avant le départ.",
        "Organisez une soirée informatique pour ceux qui n'aiment pas les écrans.",
        "Ne faites pas circuler les passeports dans un groupe WhatsApp."
      ),
      "Les noms doivent correspondre à la lettre près entre billet, passeport et visa. «Jean-Pierre» sur le billet et «Jean Pierre» sur le passeport ne posent en général pas de problème, «Pierrot» si.",
      "Une fois les autorisations reçues, envoyez-nous le nombre de personnes et de valises. Un minibus de douze places coûte environ 56 francs par jour avec chauffeur, 250 kilomètres et carburant compris."
    ) },
    S("e-Arrival Card Inde : la carte à remplir avant l'atterrissage",
      "La fiche cartonnée que l'on griffonnait dans l'avion a disparu. À la place, une **e-Arrival Card** se remplit sur internet dans les **72 heures** qui précèdent l'arrivée.",
      ol(
        "Elle est entièrement gratuite.",
        "Elle demande passeport, vol, adresse en Inde et motif du séjour.",
        "Depuis Genève, indiquez le vol qui se pose en Inde, pas celui vers Zurich, Paris ou Doha.",
        "Chaque voyageur a la sienne.",
        "Elle s'ajoute au visa et ne le remplace jamais."
      ),
      "Conservez la confirmation hors ligne. Besoin d'images ? Elles se trouvent dans notre [article sur l'e-Arrival Card](/blog/india-e-arrival-card), rédigé en anglais."
    ),
    S("Air Suvidha : la déclaration de santé en vigueur",
      "Une troisième formalité s'est ajoutée : la **déclaration de santé Air Suvidha**, sur le site de l'aviation civile indienne. Elle est liée à la surveillance d'Ebola en Afrique centrale. Les ministères français et italien des affaires étrangères la signalent à leurs voyageurs.",
      "Elle se remplit peu avant le départ, avec vos coordonnées, votre vol et les pays traversés récemment. Un passager fiévreux peut être retenu pour un contrôle à l'arrivée.",
      "Ces mesures naissent et disparaissent au rythme des alertes sanitaires. Vérifiez donc la semaine du vol si elle est toujours exigée. Votre compagnie aérienne le saura, puisqu'elle contrôle les documents avant l'embarquement.",
      "Récapitulons : le visa en premier, la carte d'arrivée ensuite, la santé pour finir. Trois confirmations dans la même pochette."
    ),
    S("Vol Genève–Delhi : quelle escale et quels documents ?",
      "Il n'y a pas de vol direct entre **Genève et Delhi**. Le plus simple est souvent de rejoindre Zurich, d'où SWISS vole sans escale en huit heures environ. D'autres passent par Paris, Francfort, Istanbul ou le Golfe.",
      table(
        ["Trajet", "Point à surveiller"],
        [
          ["Train jusqu'à Zurich, puis vol direct", "Une marge de trois heures à l'aéroport"],
          ["Correspondance sur un seul billet", "Bagages enregistrés jusqu'à Delhi"],
          ["Deux billets séparés", "Aucune protection en cas de retard"],
          ["Escale longue dans le Golfe", "Conditions d'entrée du pays de transit"],
        ]
      ),
      "Dès le premier comptoir, on vous demandera le passeport et l'autorisation de voyage. Sans elle, vous ne partez pas. Imprimez-la même si tout est sur votre téléphone.",
      "Depuis le 28 octobre 2026, SWISS relie aussi Zurich à Bengaluru. Avec un e-Visa, vous pouvez donc entrer par le sud et ressortir par Delhi."
    ),
    { photo: img("jp/delhi-airport-arrival-driver-welcome", "Accueil avec des roses à Delhi", "Deux voyageurs reçoivent un bouquet de roses devant l'aéroport de Delhi, valise rouge au premier plan"), ...S("Entrée en Inde : contrôle du visa à l'aéroport de Delhi",
      "À Delhi, suivez **Immigration**, puis les files réservées à l'e-Visa. Un agent compare votre visage à la photo, scanne vos doigts et tamponne une page. Prenez deux secondes pour lire la date inscrite.",
      "Il pose parfois une ou deux questions : où logez-vous, combien de temps restez-vous ? Répondez simplement et montrez l'adresse de l'hôtel. Un billet de retour peut aussi être demandé.",
      "Récupérez vos valises, passez la douane et sortez sans vous arrêter auprès des rabatteurs. Le DFAE conseille d'organiser le transfert à l'avance ou d'utiliser celui de l'hôtel.",
      "Si nous venons vous chercher, vous recevez avant le vol le nom du chauffeur et le numéro de la voiture. Tout est décrit sur la page [voiture avec chauffeur en Inde](" + HUB + ")."
    ) },
    S("Visa transit Inde : correspondance à Delhi ou Mumbai",
      "Vous changez d'avion en Inde pour Katmandou, Colombo ou Malé ? Tout dépend de vos bagages. S'ils suivent jusqu'au bout et que vous restez dans la zone internationale, le visa n'est en principe pas exigé.",
      "Dès que vous devez les récupérer, changer de terminal par la ville ou dormir à l'hôtel, il en faut un. Interrogez la compagnie par écrit et gardez sa réponse.",
      "Le visa touristique de 30 jours rend presque toujours service, puisqu'il coûte à peine plus. Il transforme une attente de douze heures en promenade : tombeau de Humayun, thé dans un jardin, retour trois heures avant le vol. Une berline avec chauffeur revient à ₹2’000 pour huit heures et 80 kilomètres, soit environ 19 francs."
    ),
    S("Visa affaires Inde, yoga ou bénévolat : la bonne catégorie",
      table(
        ["Projet", "Catégorie à examiner"],
        [
          ["Tourisme et visite à des proches", "e-Tourist"],
          ["Stage de yoga de quelques jours", "e-Tourist"],
          ["Salon professionnel, fournisseurs", "e-Business"],
          ["Soins à l'hôpital", "e-Medical"],
          ["Semestre universitaire", "Visa étudiant"],
          ["Mission pour un journal", "Visa de journaliste, sur papier"],
        ],
        "Orientation générale. L'autorité indienne tranche dans chaque cas."
      ),
      "Dites la vérité. Un ingénieur qui répare une machine avec un visa de vacances prend un risque réel, pour lui comme pour son employeur. Le **visa affaires** demande une lettre de l'entreprise indienne et une carte de visite.",
      "L'accord de libre-échange entre l'Inde et l'AELE, en vigueur depuis le 1er octobre 2025, n'a pas supprimé cette obligation. Il facilite le commerce, pas le passage à la frontière.",
      "Pour une mission bénévole, écrivez d'abord à l'association et demandez quel visa ses anciens volontaires ont obtenu. Joignez sa réponse à votre dossier."
    ),
    S("Vaccins pour l'Inde : avis médical avant le départ",
      "Aucun **vaccin** n'est exigé si vous arrivez directement de Suisse. Le certificat contre la fièvre jaune devient indispensable après un séjour dans un pays à risque d'Afrique ou d'Amérique du Sud.",
      "Pour le reste, prenez rendez-vous chez votre médecin ou dans une consultation du voyageur. L'Office fédéral de la santé publique renvoie à **healthytravel.ch**. On vous parlera probablement de ceci :",
      ol(
        "Rappels contre le tétanos, la diphtérie et la polio.",
        "Hépatite A, et parfois hépatite B.",
        "Fièvre typhoïde.",
        "Rage, selon la durée du séjour et l'âge des enfants.",
        "Paludisme, d'après la région et la saison."
      ),
      "L'assurance de base ne rembourse généralement pas ces vaccins. Certaines complémentaires participent. Souscrivez aussi une assurance qui couvre le rapatriement : le DFAE rappelle que les hôpitaux privés réclament souvent une avance."
    ),
    S("Conseils du DFAE pour un voyage en Inde",
      "Le visa autorise l'entrée, il ne garantit pas la sécurité partout. Lisez les [conseils du DFAE pour l'Inde](" + DFAE + "). À fin décembre 2026, ils déconseillent notamment de se rendre au **Jammu-et-Cachemire**, le long de la frontière pakistanaise, ainsi qu'au Manipur et au Nagaland.",
      ol(
        "Pour le Ladakh : l'avion ou la route directe depuis Manali, rien d'autre.",
        "Pas de longs trajets de nuit.",
        "Une voiture avec chauffeur plutôt qu'une location sans chauffeur.",
        "Aucun drone, téléphone satellite ou GPS de randonnée sans permis indien, même en transit.",
        "Les cigarettes électroniques sont interdites et peuvent valoir une peine de prison."
      ),
      "Enregistrez votre itinéraire dans l'application **Travel Admin**. En cas d'ennui grave, la **Helpline DFAE** répond jour et nuit au +41 800 24-7-365. L'ambassade de Suisse se trouve à Chanakyapuri, à New Delhi."
    ),
    S("Refus de visa et fautes à corriger",
      h3("Une lettre fausse dans le nom"),
      "Avant le paiement, corrigez. Après, l'autorisation ne se modifie pas : déposez une nouvelle demande et payez une seconde fois. C'est vexant pour 22 francs, mais moins qu'un refus à l'embarquement.",
      h3("Paiement débité, dossier inchangé"),
      "Attendez quelques heures, puis utilisez la fonction **Verify Payment**. Ne payez pas à nouveau dans la minute. Votre banque a peut-être bloqué l'opération ; activez les achats à l'étranger dans l'application de votre carte.",
      h3("Demande refusée"),
      "Le motif est rarement expliqué. Relisez surtout la photo, l'orthographe, les parents nés au Pakistan et les anciens séjours. Une seconde demande propre aboutit parfois. Sinon, passez par le visa papier.",
      h3("Passeport perdu sur place"),
      "Déclarez la perte à la police, contactez l'ambassade de Suisse, puis demandez l'autorisation de sortie au FRRO. Une photo de votre visa dans une messagerie accélère chaque étape."
    ),
    S("Arriver en Inde : les papiers à garder sur soi",
      ol(
        "Le passeport et une photocopie rangée ailleurs.",
        "L'ETA imprimée en deux exemplaires.",
        "Les confirmations de la carte d'arrivée et de la déclaration de santé.",
        "Le billet de retour.",
        "L'adresse complète du premier hôtel, avec téléphone.",
        "L'attestation d'assurance en anglais.",
        "Les ordonnances et les médicaments dans leur boîte.",
        "Un stylo. Il manque toujours."
      ),
      "Mettez cette pochette dans votre sac à main. Une valise égarée entre Cointrin et Delhi ne doit pas emporter votre droit d'entrée avec elle.",
      "Au-delà de 5’000 dollars en billets, ou 10’000 dollars toutes formes confondues, une déclaration en douane est obligatoire. Les roupies, elles, se retirent sur place."
    ),
    S("Voiture avec chauffeur en Inde : prix 2027 par véhicule",
      "Après le **prix du visa**, voici l'autre question que les Romands nous posent : combien coûte une **voiture avec chauffeur en Inde** ? Notre liste va de la berline pour un couple au minibus pour une chorale entière.",
      fleetTable("fr", [3, 7], "Montants pour le véhicule entier, au cours de 1 franc = ₹108. Chauffeur, carburant et 250 km quotidiens compris ; péages, stationnement, taxes des États et GST à ajouter."),
      "Trois jours suffisent pour Delhi et une nuit à Agra. Une semaine laisse le temps d'ajouter Jaipur sans courir. À quatre, l'Ertiga revient à moins de dix francs par personne et par jour.",
      "Comptez les bagages avant de choisir. Une Innova Crysta accueille cinq passagers avec des sacs souples ; avec cinq grandes valises rigides, prenez plutôt le minibus de neuf places."
    ),
    S("Préparer la suite : circuit, saison et chauffeur",
      "Le visa obtenu, le plus agréable commence. Pour une première fois, la plupart des Romands choisissent Delhi, Agra et Jaipur, puis ajoutent le Gange ou le Rajasthan selon le temps disponible.",
      ol(
        "Regardez les étapes possibles dans le guide du [circuit en Inde du Nord](/fr-ch/circuit-inde-du-nord-depuis-la-suisse).",
        "Réservez l'hôtel des deux premières nuits, puisque son adresse figure dans la demande.",
        "Choisissez la taille de la voiture en comptant les valises, pas seulement les personnes.",
        "Envoyez-nous le numéro du vol [par WhatsApp](" + WA + ")."
      ),
      "Une berline avec chauffeur coûte ₹3’250 par jour, environ 30 francs pour toute la voiture, avec 250 kilomètres et le carburant. Nous n'intervenons pas dans les visas : personne ne peut signer cette demande à votre place."
    ),
  ],
  faqs: [
    Q("Un Suisse a-t-il besoin d'un visa pour l'Inde ?", "Oui, même pour trois jours. L'e-Visa touristique convient à presque tous les voyages de loisirs."),
    Q("Combien coûte le visa pour l'Inde en francs suisses ?", "Environ 9 francs pour une arrivée d'avril à juin et 22 francs de juillet à mars, pour 30 jours et frais de 3 % compris."),
    Q("Quel est le prix d'une voiture avec chauffeur en Inde en 2027 ?", "À partir de 30 francs par jour pour une berline et de 42 francs pour une Innova Crysta, véhicule entier, avec 250 kilomètres. Les péages, parkings et taxes sont en plus."),
    Q("Sur quel site déposer la demande d'e-Visa ?", "indianvisaonline.gov.in. Toute adresse qui ne se termine pas par .gov.in appartient à un intermédiaire."),
    Q("Quel délai faut-il prévoir ?", "Déposez la demande trois semaines avant le départ. La limite technique est de quatre jours avant l'arrivée."),
    Q("Peut-on obtenir le visa à Genève ?", "Le centre VFS de Genève était fermé temporairement fin 2026. L'e-Visa se demande de toute façon en ligne, sans rendez-vous."),
    Q("Où se trouve l'ambassade de l'Inde en Suisse ?", "À Berne. Les demandes de visa papier passent par le centre VFS, Weststrasse 2, 3005 Berne."),
    Q("Que faut-il écrire à la place du lieu d'origine ?", "Le formulaire demande le lieu de naissance. Indiquez la ville où vous êtes né, pas la commune d'origine."),
    Q("Le visa à l'arrivée existe-t-il pour les Suisses ?", "Non. Sans autorisation préalable, la compagnie refuse l'embarquement."),
    Q("Un permis C dispense-t-il de visa ?", "Non. Seul le passeport compte. Vérifiez aussi que votre permis reste valable jusqu'au retour."),
    Q("Un frontalier peut-il faire la demande depuis la Suisse ?", "Oui, l'e-Visa se remplit de partout. Indiquez votre passeport et votre domicile réels."),
    Q("L'e-Visa sur le téléphone suffit-il ?", "Mieux vaut une copie papier de l'ETA, contrôlée à l'embarquement puis à l'arrivée."),
    Q("Peut-on prolonger un e-Visa en Inde ?", "En principe non. Choisissez le visa d'un an si votre séjour approche des 30 jours."),
    Q("Un bébé doit-il avoir un visa ?", "Oui, avec son propre passeport, sa photo et la taxe complète."),
    Q("Peut-on aller au Népal puis revenir ?", "Oui, si le visa est encore valable et que vous rentrez par un point autorisé. L'avion est la solution la plus sûre."),
    Q("Go India Cab s'occupe-t-il du visa ?", "Non. Nous fournissons la voiture, le chauffeur et l'accueil à l'aéroport."),
  ],
}
