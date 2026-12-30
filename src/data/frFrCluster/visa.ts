import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, L, img, type FrPage } from "./shared"

// Checked 29 December 2026: indianvisaonline.gov.in (instructions, e-Tourist fee list of 8 September 2026: France 10/25/40/200 US$)
// and France Diplomatie, conseils aux voyageurs Inde (pages dated 11 and 28 December 2026). Euro figures: about US$1.08 per euro, own conversion.
const PORTAL = "https://indianvisaonline.gov.in/evisa/tvoa.html"
const FD = "https://www.diplomatie.gouv.fr/fr/information-par-pays/inde/conseils-aux-voyageurs-entree-sejour"

export const visa: FrPage = {
  slug: "visa-inde-pour-francais",
  guide: true,
  navTitle: "Visa Inde pour les Français",
  navNote: "Prix de l'e-Visa, délais, documents, formalités d'arrivée et erreurs à éviter",
  metaTitle: "Visa Inde pour Français 2027 : prix, e-Visa et taxi à Delhi",
  metaDescription: "Visa Inde pour Français en 2027 : prix de l'e-Visa, documents, délais, e-Arrival Card. Et le taxi à l'aéroport de Delhi, avec la liste des tarifs.",
  h1: "Visa Inde pour Français",
  h1Tagline: "Prix 2027 et taxi à Delhi",
  h1Stacked: true,
  primaryKeyword: "visa inde",
  ctaHeading: "Visa obtenu ? Réservez votre voiture à Delhi",
  intro:
    "Pour entrer en Inde, un passeport français ne suffit pas : il faut un **visa**, même pour trois jours. Bonne nouvelle, la plupart des touristes le demandent en ligne en moins d'une heure. Ce guide donne les prix officiels, les délais et les formalités ajoutées récemment. Nous avons vérifié les règles le **29 décembre 2026**.",
  quick: {
    q: "Quel est le prix du visa pour l'Inde pour un Français ?",
    a: "L'**e-Visa touristique de 30 jours coûte 25 $ US** de juillet à mars et **10 $ d'avril à juin**. Comptez **40 $ pour un an** et **200 $ pour cinq ans**, plus environ 3 % de frais bancaires. La demande se fait uniquement sur **indianvisaonline.gov.in**, au plus tard **4 jours avant l'arrivée**. Il faut aussi remplir l'**e-Arrival Card** (gratuite) et une déclaration de santé en ligne.",
  },
  hero: img("voyageuses-arrivee-aeroport-delhi", "Arrivée à l'aéroport de Delhi", "Quatre voyageuses souriantes avec leurs bagages et une pancarte GoIndiaCab à la sortie de l'aéroport de Delhi"),
  sections: [
    S("Visa Inde : l'essentiel en un tableau",
      table(
        ["Question", "Réponse pour un passeport français"],
        [
          ["Faut-il un visa ?", "Oui, toujours avant le départ"],
          ["Visa à l'arrivée ?", "Non, pas pour les Français"],
          ["Formule la plus courante", "e-Tourist Visa de 30 jours"],
          ["Prix", "10, 25, 40 ou 200 $ selon la durée et la saison"],
          ["Quand demander ?", "30 jours : de 30 à 4 jours avant. 1 ou 5 ans : de 120 à 4 jours avant"],
          ["Passeport", "2 pages vierges et validité de 6 mois après la fin du visa"],
          ["Carte d'identité", "Non acceptée"],
          ["À remplir avant le vol", "e-Arrival Card et déclaration de santé Air Suvidha"],
        ],
        "Sources : portail officiel indien et France Diplomatie, décembre 2026."
      ),
      "Les règles changent parfois en quelques jours. Avant de payer, ouvrez le [portail officiel indien](" + PORTAL + "). Avant de partir, relisez la page [Inde de France Diplomatie](" + FD + "). En cas de différence avec notre texte, ces deux sites ont raison."
    ),
    S("Après le visa : votre taxi à Delhi, tarifs 2027",
      "Visa accordé, billet en poche : il reste le trajet depuis l'aéroport. Notre service de taxi vous attend à Delhi et peut vous accompagner pendant tout le séjour.",
      fleetTable("frEu", [5, 10], "Tarifs 2027 par véhicule : 250 km par jour et ₹500 pour le chauffeur compris, à environ ₹100 pour 1 €. Péages, parking, taxes et GST en plus."),
      "Réservez la voiture une fois le visa reçu. Pour un devis, le numéro de vol, les dates et le nombre de valises suffisent."
    ),
    S("Prix du visa pour l'Inde : le tarif officiel",
      table(
        ["e-Tourist Visa", "Tarif officiel", "Avec 3 % de frais", "Environ en euros"],
        [
          ["30 jours, arrivée d'avril à juin", "10 $", "10,30 $", "10 €"],
          ["30 jours, arrivée de juillet à mars", "25 $", "25,75 $", "24 €"],
          ["1 an", "40 $", "41,20 $", "38 €"],
          ["5 ans", "200 $", "206 $", "190 €"],
        ],
        "Liste officielle des tarifs par pays du 8 septembre 2026. Conversion indicative ; votre banque applique son propre taux."
      ),
      "Le tarif s'applique **par personne**, bébés compris. Une famille de quatre paie donc 103 $ pour un voyage à Noël et 41,20 $ pour un voyage en mai.",
      "La somme n'est jamais remboursée, même si la demande est refusée ou si vous annulez. Il n'existe pas non plus de supplément officiel pour aller plus vite.",
      "Vous lisez ailleurs 80 $ pour cinq ans ? Ce montant circule encore sur beaucoup de sites. La liste officielle que nous avons consultée indique **200 $** pour la France. Le montant affiché au moment du paiement reste le seul valable."
    ),
    S("Le site officiel du visa indien, et tous les autres",
      "Le seul **site officiel** est **indianvisaonline.gov.in**. Les adresses du gouvernement indien se terminent par **.gov.in**. Tapez-la vous-même au lieu de cliquer sur la première annonce d'un moteur de recherche.",
      "Autour de ce portail, des dizaines de sites utilisent un drapeau, un emblème et le mot « officiel ». Certains sont de simples intermédiaires qui facturent leur aide. D'autres cherchent vos données.",
      ol(
        "Lisez l'adresse jusqu'au premier « / ». Finit-elle bien par **.gov.in** ?",
        "Comparez le prix avec le tableau ci-dessus.",
        "Fermez la page si l'on vous propose un traitement « express » payant.",
        "Ne payez jamais pour l'e-Arrival Card : elle est gratuite.",
        "N'envoyez pas de copie de passeport par messagerie à un inconnu."
      ),
      "Passer par une agence sérieuse n'est pas interdit. C'est utile pour un dossier compliqué. Vous devez seulement savoir que vous payez un service en plus du visa."
    ),
    S("30 jours, 1 an ou 5 ans : lequel choisir ?",
      table(
        ["Durée", "Début de validité", "Idéal pour"],
        [
          ["30 jours", "Jour de la première arrivée", "Un circuit de deux ou trois semaines"],
          ["1 an", "Jour de l'accord", "Un séjour de plus d'un mois ou deux voyages"],
          ["5 ans", "Jour de l'accord", "Des visites régulières"],
        ],
        "Le portail prévoit des entrées multiples. Pour les visas d'un et de cinq ans, le séjour est limité à 180 jours par année civile."
      ),
      "La date de début crée beaucoup de malentendus. Le visa de 30 jours commence quand vous arrivez. Celui d'un an commence quand il est accordé. Si vous le demandez en juin pour partir en octobre, quatre mois sont déjà passés.",
      "Pour un **circuit de quinze jours**, le visa de 30 jours est parfait. Si votre vol de retour tombe au 28e ou au 29e jour, prenez plutôt celui d'un an. Pour 15 $ de plus, un vol annulé ou une fièvre ne devient pas un problème administratif.",
      "L'e-Visa ne peut être ni prolongé ni transformé en un autre visa sur place."
    ),
    S("Demander l'e-Visa pour l'Inde : les étapes",
      ol(
        "Ouvrez le portail officiel et choisissez la demande d'e-Visa.",
        "Indiquez la nationalité, le type de passeport, l'aéroport d'arrivée, la date de naissance et l'adresse e-mail.",
        "Sélectionnez **e-Tourist Visa**, puis la durée.",
        "Notez aussitôt le numéro provisoire. Il permet de reprendre une demande interrompue.",
        "Remplissez les informations sur la famille, le métier et les voyages précédents.",
        "Indiquez une adresse en Inde, par exemple votre premier hôtel, et un contact en France.",
        "Téléversez la photo et la page d'identité du passeport.",
        "Relisez chaque ligne avec le passeport ouvert devant vous.",
        "Payez, puis enregistrez le reçu.",
        "Attendez l'e-mail avec l'autorisation, appelée **ETA**, et vérifiez le statut « Granted » sur le portail."
      ),
      "Imprimez l'autorisation, une par voyageur, et gardez-la dans le bagage à main. Un écran de téléphone convient souvent, mais une batterie vide ne convient à personne.",
      "Le formulaire est en anglais. Une traduction automatique du navigateur aide à comprendre les questions, mais répondez toujours en anglais et sans accents."
    ),
    S("Les documents à préparer avant de commencer",
      ol(
        "Le passeport, avec au moins **deux pages vierges**.",
        "Une photo d'identité récente en format numérique.",
        "Un scan net de la page avec votre photo.",
        "Les dates du voyage et l'aéroport d'arrivée.",
        "Le nom, l'adresse et le téléphone du premier hôtel.",
        "Une personne à contacter en France.",
        "Les noms et lieux de naissance de vos parents.",
        "La liste des pays visités ces dix dernières années.",
        "Une carte de paiement internationale."
      ),
      "France Diplomatie demande que le passeport reste valable **au moins six mois après la fin de validité du visa**. Pour un visa d'un an, cela fait donc dix-huit mois. Si votre passeport expire bientôt, renouvelez-le d'abord. En mairie, les délais varient beaucoup selon les villes et la saison.",
      "Les officiers peuvent aussi vous demander un billet de retour et la preuve que vous avez assez d'argent pour le séjour."
    ),
    S("Photo et passeport : les formats qui passent",
      table(
        ["Fichier", "Exigence"],
        [
          ["Photo", "JPEG, de 10 Ko à 1 Mo"],
          ["Forme", "Carrée, hauteur égale à la largeur"],
          ["Visage", "De face, yeux ouverts, sans lunettes"],
          ["Fond", "Blanc ou très clair, sans ombre"],
          ["Passeport", "PDF, de 10 à 300 Ko, page d'identité complète"],
        ],
        "La photo d'identité française est rectangulaire. Recadrez-la en carré sans déformer le visage."
      ),
      "La photo de vacances recadrée est la première cause d'ennuis. Placez-vous devant un mur blanc, près d'une fenêtre, et demandez à quelqu'un de prendre la photo.",
      "Pour le passeport, scannez plutôt que de photographier : le film plastique reflète la lumière. Les deux lignes de chevrons en bas de la page doivent être lisibles.",
      "Si un fichier ne convient pas, le portail vous demande par e-mail d'en envoyer un autre. Regardez aussi les courriers indésirables."
    ),
    S("Délais : quand faire la demande ?",
      table(
        ["Avant le départ", "À faire"],
        [
          ["3 mois", "Vérifier le passeport de chaque voyageur"],
          ["6 à 8 semaines", "Consultation santé et vaccins"],
          ["3 semaines", "Demande d'e-Visa de 30 jours"],
          ["10 jours", "Contrôle du statut, impression, réservation de la voiture"],
          ["72 heures", "e-Arrival Card et déclaration Air Suvidha"],
          ["Jour du vol", "Passeport, visa imprimé, adresse de l'hôtel"],
        ]
      ),
      "La règle officielle est de déposer la demande au moins **quatre jours** avant l'arrivée. Beaucoup de réponses arrivent plus vite, mais personne ne peut le garantir. Trois semaines d'avance laissent le temps de corriger une photo.",
      "Attention à l'autre limite : pour le visa de 30 jours, vous ne pouvez pas faire la demande plus de **30 jours** avant. Si vous avez acheté vos billets six mois à l'avance, mettez un rappel dans votre agenda."
    ),
    { photo: img("couple-hall-arrivees-delhi", "Dans le hall des arrivées à Delhi", "Un couple de voyageurs avec un bouquet rouge entre deux hommes qui les accueillent, un chariot à bagages devant eux"), ...S("À l'aéroport de Delhi : du contrôle au chauffeur",
      "Les vols directs depuis Paris arrivent au **Terminal 3**. Suivez les panneaux « Immigration », puis la file réservée aux e-Visas. Préparez le passeport, l'autorisation imprimée et l'adresse de votre hôtel.",
      "Un officier prend vos empreintes et une photo, puis tamponne le passeport. **Regardez la date du tampon** avant de partir : elle fait foi pour la durée du séjour. Selon l'heure, comptez entre 45 et 90 minutes de l'atterrissage à la sortie.",
      "Récupérez les bagages, changez une petite somme et connectez-vous au Wi-Fi. Écrivez alors à votre chauffeur. Il vous attend à l'endroit indiqué dans la confirmation, avec le numéro d'immatriculation que vous avez reçu.",
      "Ne suivez pas les personnes qui vous abordent dans le hall avec une histoire de route fermée ou d'hôtel complet. C'est un vieux scénario, et France Diplomatie met aussi en garde contre les rabatteurs.",
      "Nos tarifs et le déroulement de l'accueil sont sur la page [voiture avec chauffeur en Inde](" + HUB + "). Si vous voulez partir directement vers le Taj Mahal, lisez le [programme du Triangle d'or](" + L.tri + ")."
    ) },
    S("e-Arrival Card : la carte d'arrivée en ligne",
      "Depuis le **1er octobre 2025**, l'ancien papier distribué dans l'avion a disparu. Tous les étrangers remplissent une **e-Arrival Card** sur le portail indien ou dans l'application officielle.",
      ol(
        "Elle est **gratuite**.",
        "Elle se remplit dans les 72 heures qui précèdent le voyage.",
        "Elle demande le passeport, le numéro de vol, l'adresse en Inde et le motif du séjour.",
        "Elle ne remplace pas le visa.",
        "Gardez la confirmation avec vos papiers."
      ),
      "Notre [guide de l'e-Arrival Card](/blog/india-e-arrival-card), en anglais, montre les champs un par un. Faites-le tranquillement à la maison, et non dans la file d'embarquement."
    ),
    S("Air Suvidha 2.0 : la déclaration de santé",
      "C'est la nouveauté que beaucoup de guides n'ont pas encore. À cause de l'épidémie d'**Ebola** dans certains pays d'Afrique, l'Inde demande à tous les passagers internationaux une déclaration de santé en ligne, **Air Suvidha 2.0**. France Diplomatie la mentionnait encore le 28 décembre 2026.",
      "Elle se remplit sur **airsuvidha.civilaviation.gov.in**, au plus tôt 72 heures avant l'arrivée. Elle est distincte du visa et de l'e-Arrival Card. Vous avez donc **trois démarches** différentes, et non une seule.",
      "Si vous avez séjourné dans les 21 derniers jours dans un pays concerné, comme la République démocratique du Congo, l'Ouganda ou le Soudan du Sud, un contrôle supplémentaire est prévu à l'aéroport.",
      "Cette mesure est liée à la situation sanitaire. Elle peut disparaître ou être renforcée. Vérifiez-la la semaine du départ."
    ),
    S("Les questions du formulaire qui bloquent les Français",
      table(
        ["Question en anglais", "Ce qu'il faut répondre"],
        [
          ["Surname / Given name", "Nom, puis tous les prénoms du passeport, sans accent"],
          ["Visible identification marks", "Une cicatrice ou un grain de beauté, sinon « none »"],
          ["Citizenship / National ID number", "Numéro de la carte d'identité, ou « NA » si le champ l'accepte"],
          ["Religion", "Votre réponse, ou « others »"],
          ["Did you acquire nationality by birth or naturalization?", "« By birth » ou « naturalization »"],
          ["Reference name in India", "Le nom et l'adresse du premier hôtel"],
          ["Reference name in home country", "Un proche ou un ami en France"],
          ["Countries visited in last 10 years", "Une liste simple, en anglais"],
        ],
        "Les intitulés peuvent varier un peu selon la version du formulaire."
      ),
      "Pour le nom d'usage après un mariage, suivez exactement ce qui figure sur la page d'identité. Les traits d'union et les apostrophes posent parfois un problème : remplacez-les alors par un espace.",
      "Le formulaire se ferme après une période d'inactivité. Enregistrez chaque page. Vous pouvez revenir avec le numéro provisoire et finir le lendemain.",
      "Les questions sur la famille ou les voyages passés paraissent indiscrètes. Répondez avec honnêteté et sans commentaire. Une réponse courte et exacte vaut mieux qu'une longue explication."
    ),
    S("Quel visa pour quel projet ?",
      table(
        ["Votre projet", "Visa à examiner"],
        [
          ["Circuit de deux ou trois semaines", "e-Tourist, 30 jours"],
          ["Stage de yoga court à Rishikesh", "e-Tourist"],
          ["Visite à des amis ou à la famille", "e-Tourist"],
          ["Salon, réunion, achat de marchandises", "e-Business"],
          ["Opération ou traitement à l'hôpital", "e-Medical, avec e-Medical Attendant pour l'accompagnant"],
          ["Stage en entreprise, emploi, reportage", "Visa classique, à voir avec l'ambassade"],
        ],
        "Repères généraux. La catégorie finale dépend de votre situation."
      ),
      "Le but déclaré doit correspondre à ce que vous faites vraiment. Donner des cours, même gratuitement, ou filmer un documentaire avec un visa de tourisme peut conduire à une expulsion.",
      "Vous hésitez pour un travail à distance pendant vos vacances ? Le portail ne prévoit pas de visa spécial pour ce cas. Posez la question par écrit à l'ambassade avant de partir et gardez la réponse."
    ),
    S("Payer le visa : cartes, frais et reçu",
      "Le paiement arrive à la fin du formulaire, et c'est souvent là que les choses se compliquent. Le portail indique des frais bancaires de **3 %**, et de **4 % avec PayPal**. Votre banque peut ajouter sa propre commission pour une opération en dollars.",
      ol(
        "Prévenez votre banque si votre carte est souvent bloquée à l'étranger.",
        "Gardez le téléphone à côté de vous pour le code de validation.",
        "N'actualisez pas la page pendant le traitement.",
        "En cas d'échec, vérifiez le relevé de la banque avant de recommencer.",
        "Essayez une autre carte ou un autre moyen de paiement, plus tard dans la journée."
      ),
      "Tant que le statut du paiement n'est pas clair, votre dossier n'avance pas. Une vérification de deux minutes sur le portail évite d'attendre une réponse qui ne viendra jamais. Conservez le reçu avec le numéro de demande, en PDF et en capture d'écran.",
      "Pour une famille, faites et payez chaque demande séparément. Cela semble plus long, mais une erreur chez l'un ne bloque pas les autres."
    ),
    S("Double nationalité, carte OCI et résidents en France",
      "Si vous avez **deux passeports**, choisissez-en un et gardez-le du début à la fin : demande, billet d'avion, e-Arrival Card et contrôle à Delhi. Le tarif et les règles dépendent du passeport utilisé.",
      "Les titulaires d'une carte **OCI** entrent sans visa touristique. Vérifiez qu'elle est lisible et qu'elle correspond à votre passeport actuel, puis emportez les deux.",
      "Vous vivez en France avec une autre nationalité ? Votre titre de séjour français ne change rien. Cherchez votre propre pays dans la liste du portail, car le prix peut être très différent. Pensez aussi à la validité de votre titre pour le **retour en France**.",
      "Les personnes nées au Pakistan, ou dont un parent ou un grand-parent y est né, ne passent en général pas par l'e-Visa. Elles s'adressent à l'ambassade et prévoient beaucoup plus de temps."
    ),
    S("Première heure à Delhi : argent, téléphone et transport",
      "Le visa est contrôlé, le tampon est clair. Il reste trois petites choses à régler avant de quitter le terminal.",
      h3("Un peu d'argent"),
      "Changez 30 à 50 €, pas plus. Le taux de l'aéroport est rarement le meilleur. Demandez des billets de ₹100 et vérifiez la somme au guichet.",
      h3("Une connexion"),
      "Une **eSIM** achetée en France s'active dès l'atterrissage. Une carte locale coûte moins cher, mais demande le passeport, une photo et de la patience. Le Wi-Fi de l'aéroport suffit pour un message à l'hôtel ou au chauffeur, à condition de recevoir le code de connexion.",
      h3("Un transport fiable"),
      "Réservez avant le départ, surtout si vous arrivez entre minuit et 5 h. Comparez le nom, le téléphone et la plaque avec votre confirmation. Un inconnu qui dit « c'est moi, votre chauffeur » sans connaître votre nom n'est pas votre chauffeur."
    ),
    S("Visa classique : quand l'e-Visa ne suffit pas",
      "Certains voyageurs doivent demander un visa à l'**ambassade de l'Inde à Paris** ou au **consulat général à Marseille** :",
      ol(
        "Vous restez plus longtemps que ne le permet l'e-Visa.",
        "Vous venez pour un travail salarié, des études longues ou un reportage. Les journalistes ont besoin d'un visa particulier.",
        "Vous utilisez un passeport temporaire ou un document de voyage spécial.",
        "Vous ou vos parents avez un lien avec le Pakistan. Des règles spécifiques s'appliquent.",
        "Vous entrez par un point de passage que l'e-Visa n'autorise pas."
      ),
      "L'e-Visa permet d'arriver dans **33 aéroports, 33 ports et 4 postes terrestres**, d'après France Diplomatie. Delhi en fait bien sûr partie. Pour une entrée par la route depuis le Népal, vérifiez le nom exact du poste.",
      "Un dossier papier demande plus de temps. Commencez deux mois avant et suivez uniquement les instructions du site de l'ambassade."
    ),
    S("Voyager avec des enfants et des adolescents",
      "Chaque enfant a besoin de **son propre passeport et de son propre visa**. Le tarif est le même que pour un adulte. Une seule faute dans une date de naissance suffit pour bloquer toute la famille au comptoir.",
      "Un mineur qui quitte la France sans ses parents doit avoir une **autorisation de sortie du territoire** signée, avec une copie de la pièce d'identité du parent. Si vous voyagez seul avec votre enfant, emportez aussi le livret de famille. Ce n'est pas toujours demandé, mais une question à 2 h du matin est plus simple avec un document.",
      "Pour les enfants binationaux d'origine indienne, regardez si la carte **OCI** est possible. Elle remplace le visa touristique et évite de refaire une demande à chaque voyage.",
      "Vous préparez un voyage en famille ? Les étapes courtes du [Triangle d'or](" + L.tri + ") sont les plus faciles avec des enfants."
    ),
    { photo: img("voyageurs-porte-de-l-inde-delhi", "Devant la Porte de l'Inde à Delhi", "Sept voyageurs debout devant l'arche de la Porte de l'Inde à New Delhi"), ...S("Vaccins et santé : ce que conseille la France",
      "Aucun vaccin n'est exigé pour un voyageur qui arrive directement de France. En revanche, France Diplomatie recommande de consulter un médecin ou un centre de vaccination **bien avant le départ** et de mettre à jour les vaccins habituels : diphtérie, tétanos, polio, coqueluche et rougeole.",
      "Selon la durée et le type de voyage, le médecin peut parler de l'**hépatite A**, de la **typhoïde**, de l'hépatite B, de la **rage** ou de l'encéphalite japonaise. La rage mérite une vraie discussion : en Inde, on ne caresse ni les chiens ni les singes, et toute morsure est une urgence.",
      "Contre les **moustiques**, pensez aux manches longues le soir et au répulsif. Le traitement contre le paludisme se décide avec un professionnel de santé, selon les régions et la saison.",
      "Le certificat de **fièvre jaune** concerne les personnes qui arrivent d'un pays où la maladie circule. Vérifiez-le si vous revenez d'Afrique ou d'Amérique du Sud.",
      "À Delhi, l'air est souvent très mauvais en hiver. Un masque FFP2 prend peu de place. Cette page ne remplace pas un avis médical."
    ) },
    S("Ce qu'il ne faut pas mettre dans la valise",
      table(
        ["Objet", "Règle en Inde"],
        [
          ["Cigarette électronique", "Interdite, même en transit et en soute"],
          ["Drone", "Vol de loisir interdit aux étrangers"],
          ["Téléphone ou balise satellite", "Interdits sans autorisation"],
          ["GPS de randonnée", "Risque de confiscation et d'amende"],
          ["Médicaments", "Boîte d'origine, ordonnance et quantité raisonnable"],
          ["Plus de 10 000 $ en devises", "À déclarer à l'arrivée"],
        ],
        "D'après France Diplomatie, décembre 2026. Le GPS d'un téléphone ordinaire n'est pas concerné."
      ),
      "Les randonneurs sont souvent surpris par la règle sur les appareils satellites. Une balise de secours utile dans les Pyrénées peut vous conduire devant un juge en Inde. Laissez-la à la maison.",
      "Ne photographiez ni les aéroports ni les installations militaires. Et ne participez à aucune manifestation : depuis fin décembre 2026, un texte permet de refuser l'entrée ou le séjour aux étrangers qui le font."
    ),
    S("Neuf erreurs qui coûtent du temps ou de l'argent",
      ol(
        "Payer 90 € sur un site qui n'est pas officiel.",
        "Oublier le deuxième prénom inscrit sur le passeport.",
        "Confondre le jour et le mois dans une date.",
        "Écrire O à la place de 0 dans le numéro du passeport.",
        "Faire la demande de visa de 30 jours trop tôt.",
        "Choisir « business » pour un simple voyage.",
        "Prendre un visa de 30 jours pour un séjour de 31 jours.",
        "Croire que l'e-Arrival Card remplace le visa.",
        "Voyager avec un nouveau passeport alors que le visa cite l'ancien."
      ),
      "Si vous découvrez une faute avant de payer, corrigez-la. Après le paiement, une nouvelle demande est souvent la seule solution. Ne partez pas avec un numéro de passeport faux en espérant que personne ne le verra."
    ),
    S("Refus, attente, passeport perdu : que faire ?",
      h3("Le statut ne change pas"),
      "Regardez vos e-mails, puis le portail. À moins de trois jours du vol, contactez l'assistance indiquée sur le site officiel avec votre numéro de demande, et demandez à la compagnie si le billet peut être déplacé.",
      h3("La demande est refusée"),
      "La somme est perdue. Cherchez la cause : photo, incohérence, voyage passé mal déclaré. Vous pouvez déposer une nouvelle demande ou passer par l'ambassade.",
      h3("Vous perdez votre passeport en Inde"),
      "Faites une déclaration à la police, puis adressez-vous au consulat de France. Avec un document provisoire, il faut encore demander une **autorisation de sortie** aux autorités indiennes. France Diplomatie parle d'environ une semaine. Gardez donc des copies en ligne et sur papier.",
      "En cas d'urgence en Inde, le numéro unique est le **112**."
    ),
    S("Escale en Inde : faut-il un visa de transit ?",
      "Pour une escale de **moins de 24 heures**, sans quitter la zone internationale et avec un seul dossier de réservation, un visa n'est en général pas nécessaire. Dès que vous sortez, changez d'aéroport ou reprenez vos bagages pour un autre billet, la situation change.",
      "Il existe un **e-Visa de transit**. Si vous avez douze heures et l'envie de voir Delhi, comparez-le avec l'e-Visa touristique de 30 jours, qui donne plus de liberté.",
      "Avec dix ou douze heures devant vous, un petit tour avec chauffeur est possible : tombeau d'Humayun, Porte de l'Inde, déjeuner et retour à l'aéroport quatre heures avant le vol. Une berline pour huit heures et 80 km coûte ₹2 000, environ 20 €."
    ),
    { photo: img("voyageurs-guirlandes-valises-inde", "Bienvenue en Inde avec des guirlandes", "Quatre voyageurs avec des guirlandes d'œillets d'Inde et des valises rouges au bord du trottoir"), ...S("Le visa est là : choisissez maintenant votre voyage",
      "La partie sérieuse est terminée. Voici quatre façons d'utiliser vos trente jours, toutes au départ de Delhi.",
      ol(
        "**Cinq ou six jours :** Delhi, Agra et Jaipur. Notre page sur le [Triangle d'or](" + L.tri + ") donne le programme jour par jour.",
        "**Dix à quinze jours :** les palais, les forts et le désert. Voir le [circuit au Rajasthan avec chauffeur](" + L.raj + ").",
        "**Douze à quatorze jours :** Agra, Khajuraho, Varanasi et le Gange. Voir le [circuit en Inde du Nord](" + L.nord + ").",
        "**Pas encore de dates ?** Notre guide [quand partir en Inde](" + L.quand + ") compare les mois et les budgets."
      ),
      "Gardez toujours un jour libre avant la fin du visa. Le brouillard de janvier ou une grève peuvent retarder un départ, et un dépassement de séjour coûte cher en temps et en argent.",
      "Les guirlandes de la photo sont un accueil traditionnel. Elles ne font pas partie d'une prise en charge normale, mais vous pouvez nous demander si c'est possible pour une surprise."
    ) },
    S("Avant de fermer la valise : la liste finale",
      ol(
        "Passeport et visa imprimé, dans le bagage à main.",
        "Confirmation de l'e-Arrival Card et de la déclaration de santé.",
        "Adresse et téléphone du premier hôtel.",
        "Billet de retour.",
        "Contrat d'assurance avec le numéro d'urgence.",
        "Copies des documents dans votre messagerie.",
        "Inscription gratuite sur **Fil d'Ariane**, le service d'alerte de France Diplomatie.",
        "Nom, téléphone et immatriculation de votre chauffeur."
      ),
      "Nous sommes une société de taxis à Delhi et nous ne délivrons pas de visas. Pour la route, en revanche, écrivez-nous sur [WhatsApp](" + WA + ") avec le numéro de vol et vos dates. Vous recevrez un prix écrit en roupies."
    ),
  ],
  faqs: [
    Q("Un Français a-t-il besoin d'un visa pour l'Inde ?", "Oui, quelle que soit la durée. Sans visa valable, vous êtes refusé à l'embarquement ou à l'arrivée."),
    Q("Combien coûte l'e-Visa pour l'Inde ?", "25 $ pour 30 jours de juillet à mars, 10 $ d'avril à juin, 40 $ pour un an et 200 $ pour cinq ans, plus environ 3 % de frais."),
    Q("Quel est le site officiel du visa indien ?", "indianvisaonline.gov.in. Les autres sites sont des intermédiaires privés."),
    Q("Combien de temps faut-il pour obtenir l'e-Visa ?", "Aucun délai n'est garanti. Faites la demande au moins quatre jours avant, de préférence trois semaines avant."),
    Q("Peut-on obtenir un visa à l'arrivée à Delhi ?", "Non, pas avec un passeport français. Il faut l'e-Visa ou un visa classique avant le vol."),
    Q("Quelle doit être la validité du passeport ?", "France Diplomatie demande six mois après la fin du visa, avec deux pages vierges."),
    Q("L'e-Visa peut-il être prolongé sur place ?", "Non. Il ne peut être ni prolongé ni transformé."),
    Q("Un enfant paie-t-il le visa ?", "Oui, au même tarif qu'un adulte, avec son propre passeport."),
    Q("L'e-Arrival Card est-elle payante ?", "Non. Elle est gratuite et se remplit dans les 72 heures avant le voyage."),
    Q("Qu'est-ce qu'Air Suvidha 2.0 ?", "Une déclaration de santé en ligne demandée à tous les passagers internationaux. Elle s'ajoute au visa et à l'e-Arrival Card."),
    Q("Faut-il imprimer l'e-Visa ?", "C'est fortement conseillé. Les hôtels et la compagnie aérienne peuvent aussi le demander."),
    Q("Peut-on entrer plusieurs fois avec le visa de 30 jours ?", "Le portail officiel prévoit des entrées multiples pendant les 30 jours. Vérifiez la mention sur votre autorisation."),
    Q("Quel visa pour des réunions professionnelles ?", "L'e-Business Visa. Un visa touristique ne convient pas."),
    Q("Des vaccins sont-ils obligatoires ?", "Pas pour une arrivée directe de France. Plusieurs sont recommandés, à voir avec un médecin."),
    Q("Peut-on apporter sa cigarette électronique ?", "Non. Elle est interdite, y compris en transit et dans un bagage en soute."),
    Q("Go India Cab peut-il demander le visa pour moi ?", "Non. Nous fournissons la voiture et le chauffeur. Le visa vient uniquement des autorités indiennes."),
  ],
}
