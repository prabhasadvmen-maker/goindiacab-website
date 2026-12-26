import type { InternationalPage } from "@/src/data/internationalPages"
import { p, ol, table, WA } from "./helpers"

// Extra sections for the Mauritius page. Visa fees checked on 26 December 2026 against the official
// e-Tourist fee list dated 8 September 2026 (indianvisaonline.gov.in).
type Section = InternationalPage["sections"][number]
const other = (heading: string, ...blocks: Section["blocks"]): Section => ({ kind: "other", heading, blocks })

export const quickAnswers: Section = other(
  "En bref : voiture avec chauffeur en Inde",
  p("**Combien ça coûte ?** Hors de la ville, ₹11 par km en berline, ₹14 en Ertiga et ₹16 en Innova Crysta. Une journée à Delhi commence à ₹2 000 pour 8 heures et 80 km."),
  p("**Faut-il un visa ?** Oui en règle générale. La liste officielle des frais indique 0 pour Maurice pour l'e-visa touristique ; vérifiez sur indianvisaonline.gov.in."),
  p("**Comment réserver ?** Envoyez dates, vol et programme sur [WhatsApp](" + WA + "). Vous recevez un prix écrit et confirmez avec 15 % d'acompte.")
)

export const moreSections: Section[] = [
  other("Guides pour les voyageurs mauriciens",
    p("Chaque grand voyage a sa page : [taxi Delhi–Agra](/fr-mu/taxi-delhi-agra), [Varanasi en voiture](/fr-mu/voyage-varanasi-en-voiture), [Ayodhya en voiture](/fr-mu/voyage-ayodhya-en-voiture), [Haridwar et Rishikesh](/fr-mu/voyage-haridwar-rishikesh-en-voiture) et [le visa pour l'Inde](/fr-mu/visa-inde-pour-mauriciens)."),
    p("Commencez par le visa si vous n'avez pas encore de billet, puis choisissez votre pèlerinage. Les prix, les distances et les précautions propres à chaque ville sont détaillés sur la page correspondante, pour préparer le voyage avec toute la famille avant le départ.")),
  other("Liste de prix : trajets depuis Delhi",
    table(["Depuis Delhi", "Berline", "Innova Crysta"], [["Mathura (180 km)", "env. ₹1 980", "env. ₹2 880"], ["Haridwar (220 km)", "env. ₹2 420", "env. ₹3 520"], ["Agra (230 km)", "env. ₹2 530", "env. ₹3 680"], ["Jaipur (280 km)", "env. ₹3 080", "env. ₹4 480"], ["Amritsar (460 km)", "env. ₹5 060", "env. ₹7 360"], ["Ayodhya (690 km)", "env. ₹7 590", "env. ₹11 040"]], "Distance en aller simple multipliée par ₹11 ou ₹16, pour comparer. Retour à vide, chauffeur, péages, stationnement et taxes en plus."),
    p("Un aller simple coûte plus que ce calcul, car la voiture doit revenir. Exemples publiés : **Delhi–Agra aller simple ₹3 774**, aller-retour dans la journée à partir de **₹5 311**, et **Delhi–Amritsar aller simple ₹8 896**. Le devis écrit donne le montant réel de votre trajet.")),
  other("Choisir le bon véhicule",
    table(["Véhicule", "Voyageurs", "Idéal pour"], [["Berline", "1 à 3", "Couple ou petit séjour"], ["Ertiga", "4 à 5", "Famille avec valises modérées"], ["Innova Crysta", "5 à 6", "Aînés et longues routes"], ["Tempo Traveller", "7 et plus", "Groupe de pèlerins"]], "Capacités indicatives."),
    p("Les familles mauriciennes voyagent souvent à trois générations. Comptez les places mais aussi les bagages : au retour, les saris, les offrandes, le Gangajal et les cadeaux prennent de la place. Mieux vaut un véhicule d'une taille au-dessus qu'une valise sur les genoux pendant cinq heures.")),
  other("Ce qu'un devis écrit doit préciser",
    ol("Véhicule et nombre de places.", "Dates, heures et lieux de prise en charge.", "Kilomètres prévus et prix du kilomètre supplémentaire.", "Indemnité et nuits du chauffeur.", "Péages, stationnement, taxes des États et GST.", "Conditions d'annulation et montant de l'acompte."),
    p("Lisez ces six points avant de payer. Un prix au kilomètre seul ne dit pas le total. Sur les longs circuits, un minimum de kilomètres par jour peut s'appliquer, même si vous roulez peu un jour de repos. Demandez-le clairement. Gardez la confirmation dans la conversation familiale pour que tout le monde ait la même information.")),
  other("Paiement depuis Maurice",
    p("Les tarifs sont fixés en roupies indiennes. Votre banque à Maurice applique son taux de change et parfois des frais sur les paiements à l'étranger : comparez avant de payer. L'acompte de 15 % confirme la voiture ; le solde suit les modalités écrites dans la confirmation."),
    p("Prévenez votre banque de votre voyage pour éviter un blocage de carte. En Inde, les petites dépenses se paient surtout en espèces ou par des applications locales souvent liées à un compte indien. Changez une petite somme à l'arrivée et gardez des coupures de 100 et 200 roupies.")),
  other("Arrivée à Delhi : la première heure",
    ol("Passer l'immigration avec le passeport et l'e-Visa imprimé.", "Récupérer les bagages.", "Activer une eSIM ou le Wi-Fi de l'aéroport.", "Retirer ou changer quelques roupies.", "Prévenir le chauffeur et sortir par la porte convenue."),
    p("Le chauffeur vous attend à la sortie du terminal avec un panneau à votre nom lorsque l'accueil est prévu. Ne suivez pas les personnes qui proposent un taxi à l'intérieur ou sur le trottoir. Vérifiez le numéro de la voiture. Si le vol est retardé, un message suffit pour ajuster l'attente.")),
  other("Faire ses courses à Delhi pour un mariage",
    p("Beaucoup de familles profitent du voyage pour acheter lehengas, saris, sherwanis et bijoux à **Chandni Chowk**, **Karol Bagh** ou **Lajpat Nagar**. Le forfait à l'heure permet à la voiture d'attendre et de garder les achats. Les ruelles anciennes se parcourent à pied ou en cyclo-pousse."),
    p("Prévoyez deux jours si le mariage est important : essayages et retouches prennent du temps. Gardez les reçus et vérifiez les limites de bagages ainsi que les droits de douane à l'arrivée à Maurice. Certaines boutiques expédient, mais demandez les frais et les délais par écrit.")),
  other("Sécurité et bonnes habitudes",
    p("Vérifiez la plaque avant de monter, attachez la ceinture à l'arrière et demandez au chauffeur de ralentir si nécessaire. Évitez les longues routes de nuit, surtout en hiver avec le brouillard. Ne laissez ni passeport ni argent dans la voiture."),
    p("Partagez l'itinéraire avec un proche à Maurice et envoyez un court message chaque soir. Notez les urgences : le 112 est le numéro d'urgence en Inde. Pour tout souci lié à la voiture, notre bureau répond par téléphone et WhatsApp.")),
  other("Santé pendant le voyage",
    p("Les premiers jours, mangez simplement, buvez de l'eau en bouteille et lavez-vous les mains. Le changement de climat et la pollution d'hiver peuvent fatiguer les personnes asthmatiques : apportez le traitement habituel en quantité suffisante, avec l'ordonnance."),
    p("Prenez une assurance couvrant l'hospitalisation et le rapatriement. Pour les aînés, demandez l'avis du médecin avant un voyage en montagne ou un long trajet. La voiture peut vous conduire à une clinique, mais elle ne remplace pas une ambulance en cas d'urgence grave.")),
  other("Le Penjab et Amritsar en plus",
    p("Certaines familles ajoutent le **Temple d'Or** d'Amritsar, à environ 460 km de Delhi. Comptez deux jours au minimum avec une nuit sur place, et la cérémonie de la frontière de Wagah en fin d'après-midi. Le train ou l'avion peuvent raccourcir l'aller."),
    p("Couvrez-vous la tête au gurdwara et retirez les chaussures. Le repas communautaire du langar est offert à tous. Voir [Delhi–Amritsar](/delhi-to-amritsar-cab-service) pour le trajet et les options de véhicule.")),
  other("Ce qui change d'une saison à l'autre",
    table(["Période", "Temps", "Conseil"], [["Octobre à novembre", "Doux, fêtes nombreuses", "Réserver tôt"], ["Décembre à février", "Froid et brouillard", "Lainages, marges sur la route"], ["Mars à avril", "Agréable puis chaud", "Bonne période pour les temples"], ["Mai à juin", "Très chaud", "Visites à l'aube"], ["Juillet à septembre", "Mousson", "Itinéraire souple"]], "Repères pour le nord de l'Inde."),
    p("Les vacances scolaires mauriciennes de fin d'année tombent en plein hiver indien. C'est une bonne période pour les visites, à condition d'emporter de vrais vêtements chauds et de ne pas programmer une longue route juste avant un vol.")),
  other("Delhi Agra taxi et autres recherches en anglais",
    p("Sur place et dans les messages, les termes anglais sont courants : **Delhi to Agra taxi**, **car with driver**, **airport pickup**, **taxi service in Delhi**. Nos confirmations utilisent ces mots, avec les prix en chiffres faciles à vérifier."),
    p("Si l'anglais vous gêne, écrivez des phrases courtes en français : date, lieu, heure, nombre de personnes. Nous répondons simplement et reformulons le programme pour que rien ne soit mal compris. Voir aussi [Delhi–Agra en taxi](/delhi-to-agra-cab-service).")),
  other("Temps de route : ne pas trop charger le programme",
    p("Une erreur fréquente est de vouloir voir Haridwar, Agra, Vrindavan et Varanasi en cinq jours. Les distances sont grandes et la circulation imprévisible. Comptez au plus une grande ville par jour, et un jour calme après trois jours de route."),
    p("Dites-nous ce qui compte le plus. Nous proposons un ordre logique, signalons les étapes où l'avion est préférable et indiquons le total avant le départ. Un programme un peu léger se complète facilement sur place ; un programme trop lourd fatigue tout le monde.")),
  other("Après le voyage",
    p("Avant le dernier trajet vers l'aéroport, vérifiez l'heure du vol, pesez les valises et gardez les liquides en soute selon les règles. Convenez de l'heure de départ la veille, avec une marge pour la circulation de Delhi."),
    p("De retour à Maurice, dites-nous ce qui a bien marché et ce qui a manqué. Si un parent ou un voisin prépare le même pèlerinage, transmettez-lui notre numéro et cette page, avec vos propres conseils.")),
  other("Comment se déroule une réservation",
    ol("Vous envoyez le programme.", "Nous répondons avec le véhicule, le prix et les conditions.", "Vous relisez et posez vos questions.", "Vous confirmez avec l'acompte.", "Vous recevez le nom du chauffeur, son numéro et la plaque."),
    p("Vous pouvez réserver plusieurs semaines à l'avance, ce qui est utile avant les grandes fêtes. L'Inde a 1 h 30 d'avance sur Maurice : un message envoyé dans la soirée à Port-Louis arrive tard à Delhi, et la réponse suit le plus souvent le matin.")),
]

export const moreFaqs: InternationalPage["faqs"] = [
  { question: "Faut-il un visa pour l'Inde avec un passeport mauricien ?", answer: "Oui en règle générale. La liste officielle indique 0 de frais pour l'e-visa touristique ; vérifiez sur indianvisaonline.gov.in." },
  { question: "Quel est le prix d'un taxi Delhi–Agra ?", answer: "₹3 774 l'aller simple en berline et dès ₹5 311 l'aller-retour dans la journée." },
  { question: "Quel acompte faut-il verser ?", answer: "15 % pour confirmer la réservation." },
  { question: "Les péages sont-ils compris ?", answer: "Cela est indiqué ligne par ligne dans le devis ; vérifiez avant de confirmer." },
  { question: "Quel véhicule pour sept personnes ?", answer: "Un Tempo Traveller." },
  { question: "Peut-on payer depuis Maurice ?", answer: "Les prix sont en roupies indiennes ; la page de réservation affiche les moyens disponibles." },
  { question: "Puis-je faire des courses avec la voiture ?", answer: "Oui, avec un forfait à l'heure à Delhi." },
  { question: "Quel est le numéro d'urgence en Inde ?", answer: "Le 112." },
  { question: "Organisez-vous les hôtels ?", answer: "Non, seulement la voiture avec chauffeur." },
]
