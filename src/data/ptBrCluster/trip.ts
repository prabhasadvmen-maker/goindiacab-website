import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, L, fare, real, img, type BrPage } from "./shared"

// Checked 1 January 2027. Trip price = days x (250 km x rate + ₹500 driver allowance). Distances are road estimates.
// Tickets: Taj Mahal ₹1,100 + ₹200 (tajmahal.gov.in), Agra Fort ₹650. No flight or hotel price is given, because those change daily.
// Keyword Planner, Brazil, Dec 2025 to Nov 2026: capital da india: 10k to 100k a month. india pontos turisticos, cidades da india: 1k to 10k.
// viagem para india, viagem india, turismo na india, o que fazer na india, india cultura, passagem para india: 100 to 1k. pacote de viagem para india, roteiro india, quanto custa viajar para india, lugares para visitar na india: 10 to 100.
export const trip: BrPage = {
  slug: "viagem-india-preco-roteiro",
  navTitle: "Viagem para a Índia: preço e roteiro",
  navNote: "Roteiros de 7, 10 e 15 dias de cab, com o preço de cada um em reais",
  metaTitle: "Viagem para a Índia 2027: preço do cab e roteiro",
  metaDescription: "Viagem para a Índia em 2027: roteiros de 7, 10 e 15 dias de cab com motorista, preço em reais, pontos turísticos, melhor época e dicas para brasileiros.",
  h1: "Viagem para a Índia 2027 de cab",
  h1Tagline: "Preços e roteiros de 7, 10 e 15 dias",
  h1Stacked: true,
  primaryKeyword: "viagem para índia",
  ctaHeading: "Monte sua viagem para a Índia de cab",
  intro: `Uma **viagem para a Índia** fica mais simples quando o transporte já está resolvido. Com um **cab e motorista particular**, você liga Délhi, Agra, Jaipur, Rishikesh e Varanasi no seu ritmo. Nesta página estão três roteiros prontos, o preço de cada um em reais e o que você precisa somar por fora.`,
  quick: {
    q: "Quanto custa o transporte em uma viagem para a Índia?",
    a: `Um cab sedã com motorista custa **${fare(3250)} por dia**. Uma viagem de **7 dias sai por ${fare(22750)}**, de **10 dias por ${fare(32500)}** e de **15 dias por ${fare(48750)}**. O preço é do carro inteiro, com até 250 km por dia, combustível e diária do motorista. Passagem, hotel, visto e ingressos são à parte.`,
  },
  hero: img("/guest-photos/eight-guests-with-marigold-garlands-beside-group-van.jpg", 1200, 900, "Grupo com guirlandas ao lado da van", "Oito viajantes com guirlandas de flores laranja ao lado de uma van branca"),
  sections: [
    S("Preço da viagem para a Índia de cab: 7, 10 e 15 dias",
      "Comece pela linha do tempo que você tem e pela coluna do seu grupo.",
      table(
        ["Duração", "Sedã, 2 a 3 pessoas", "Ertiga, 3 a 4", "Innova Crysta, 4 a 5", "Van de 12 lugares, 8 a 10"],
        [
          ["7 dias", fare(22750), fare(28000), fare(31500), fare(42000)],
          ["10 dias", fare(32500), fare(40000), fare(45000), fare(60000)],
          ["15 dias", fare(48750), fare(60000), fare(67500), fare(90000)],
        ],
        "Preço por veículo, com 250 km por dia e diária do motorista. R$ 1 vale cerca de ₹16,36. Pedágio, estacionamento, taxa estadual e GST são à parte."
      ),
      "E por pessoa? Aqui a conta já está feita para dez dias:",
      table(
        ["Grupo", "Veículo", "Por pessoa em 10 dias", "Por pessoa por dia"],
        [
          ["2 pessoas", "Sedã", real(16250), real(1625)],
          ["4 pessoas", "Innova Crysta", real(11250), real(1125)],
          ["10 pessoas", "Van de 12 lugares", real(6000), real(600)],
        ]
      ),
      "Quilômetros não usados em um dia ficam para o outro. Se a soma da viagem passar do limite, só a diferença é cobrada, no valor por km do veículo."
    ),
    S("Quanto custa viajar para a Índia: monte seu orçamento",
      "Nós podemos garantir só o preço do cab. Mas ajudamos você a não esquecer nada na conta:",
      table(
        ["Gasto", "Quanto", "Quem cobra"],
        [
          ["Cab com motorista", `${real(3250)} por dia no sedã`, "Nós, com preço por escrito"],
          ["Visto eletrônico de 30 dias", "US$ 10 ou US$ 25, conforme o mês", "Governo da Índia"],
          ["Certificado de febre amarela", "Grátis", "Governo do Brasil"],
          ["Taj Mahal com mausoléu", `${real(1300)} por pessoa`, "Bilheteria"],
          ["Forte de Agra", `${real(650)} por pessoa`, "Bilheteria"],
          ["Passagem aérea", "Muda todo dia", "Companhia aérea"],
          ["Hotel", "De hostel a palácio", "Site de reservas"],
          ["Seguro viagem", "Depende da idade e da cobertura", "Seguradora"],
        ]
      ),
      "**Como gastar menos sem perder conforto:** viaje com mais duas pessoas, fuja das semanas de festa, compre a passagem antes e fique duas noites por cidade. Trocar de hotel todo dia custa mais e cansa mais.",
      "**Onde não economizar:** seguro viagem, água lacrada e horas de sono. Uma diária a mais em Délhi na chegada vale muito depois de um voo longo."
    ),
    {
      ...S("Roteiro na Índia de 7 dias: Taj Mahal, Jaipur e Rishikesh",
        table(
          ["Dia", "Trajeto de cab", "Destaque"],
          [
            ["1", "Aeroporto até o hotel em Délhi", "Descanso e jantar leve"],
            ["2", "Délhi a Agra, 230 km", "Forte de Agra e pôr do sol no Mehtab Bagh"],
            ["3", "Agra a Jaipur, 240 km", "Taj Mahal cedo e Fatehpur Sikri"],
            ["4", "Jaipur", "Forte Amber, Hawa Mahal e mercado"],
            ["5", "Jaipur a Délhi, 280 km", "Compras no fim da tarde"],
            ["6", "Délhi a Rishikesh, 240 km", "Cerimônia na beira do Ganges"],
            ["7", "Rishikesh ao aeroporto, 250 km", "Manhã de yoga e voo à noite"],
          ],
          `Sedã: ${fare(22750)}. Innova Crysta: ${fare(31500)}.`
        ),
        "Sete dias é pouco, mas dá certo para quem tem só uma semana de folga. O ponto fraco é o dia 5 colado no dia 6, com bastante estrada. Se isso parecer pesado, tire Rishikesh e fique mais um dia em Délhi e outro em Jaipur.",
        "O dia 3 não pode ser sexta-feira, porque o Taj Mahal fecha. Monte o calendário de trás para a frente a partir dessa data."
      ),
    },
    {
      ...S("Roteiro na Índia de 10 dias com Varanasi",
        "Esta versão troca a serra pela cidade dos rituais. Na página principal há outro plano de dez dias, com Vrindavan e Rishikesh.",
        table(
          ["Dia", "Trajeto", "Destaque"],
          [
            ["1", "Chegada a Délhi", "Cab até o hotel"],
            ["2", "Délhi", "Velha Délhi e Túmulo de Humayun"],
            ["3", "Délhi a Jaipur", "Almoço na estrada, mercado à noite"],
            ["4", "Jaipur", "Fortes e palácio"],
            ["5", "Jaipur a Agra", "Fatehpur Sikri no caminho"],
            ["6", "Agra", "Taj Mahal ao nascer do sol"],
            ["7", "Agra a Lucknow", "Autoestrada e jantar de kebab"],
            ["8", "Lucknow a Varanasi", "Ganga Aarti à noite"],
            ["9", "Varanasi", "Barco cedo e Sarnath"],
            ["10", "Voo de Varanasi a Délhi", "Conexão para o Brasil"],
          ],
          `Sedã: cerca de ${fare(32500)}. Como o carro volta vazio de Varanasi, a volta pode mudar o valor. Peça o preço com suas datas.`
        ),
        "Os horários do barco, os ghats e o lugar onde o cab para estão em [cab em Varanasi e no Rio Ganges](" + L.ganges + "). Para o dia 6, leia as dicas de portão e ingresso em [cab para o Taj Mahal](" + L.taj + ")."
      ),
      photo: img("/tour-photos/city-palace-jaipur-peacock-gate-guests.jpg", 1290, 860, "Porta dos Pavões no Palácio da Cidade, Jaipur", "Casal diante da Porta dos Pavões, pintada e colorida, no Palácio da Cidade de Jaipur"),
    },
    S("Roteiro na Índia de 15 dias: Rajastão e Himalaia",
      table(
        ["Dias", "Onde", "Por que vale"],
        [
          ["1 e 2", "Délhi", "Chegada, mercados e túmulos mogóis"],
          ["3 e 4", "Agra", "Taj Mahal em duas luzes"],
          ["5 e 6", "Jaipur", "Fortes e joias"],
          ["7", "Pushkar", "Lago, templos e ruas sem pressa"],
          ["8 e 9", "Jodhpur", "Cidade azul e forte Mehrangarh"],
          ["10 e 11", "Udaipur", "Lagos e palácios"],
          ["12", "Voo Udaipur a Délhi", "Evita 660 km de estrada"],
          ["13 e 14", "Rishikesh", "Yoga, rio e montanha"],
          ["15", "Aeroporto de Délhi", "Voo para o Brasil"],
        ],
        `Quinze dias de sedã: ${fare(48750)}. Com o voo do dia 12, o cab pode ser dividido em duas reservas menores.`
      ),
      "Quinze dias é o tempo que mais recomendamos para quem sai do Brasil. A passagem é cara e o voo é longo, então cada dia a mais na Índia deixa a viagem mais barata por dia.",
      "Entre Jodhpur e Udaipur, peça para parar no templo jainista de Ranakpur. São centenas de colunas de mármore, todas diferentes, no meio do mato."
    ),
    {
      ...S("Pontos turísticos da Índia: o que fazer em cada cidade",
        "Estes são os **pontos turísticos da Índia** que nossos passageiros mais pedem no norte do país:",
        ol(
          "**Délhi:** Qutub Minar, torre de pedra de 73 metros, e o passeio de riquixá na cidade velha.",
          "**Agra:** Taj Mahal e Forte de Agra.",
          "**Jaipur:** Forte Amber de manhã e Hawa Mahal visto do café do outro lado da rua.",
          "**Varanasi:** barco no Ganges e a cerimônia do fogo.",
          "**Rishikesh:** pontes, ashrams e rafting no rio.",
          "**Amritsar:** Templo Dourado, aberto dia e noite, com refeição grátis para todos.",
          "**Khajuraho:** templos com esculturas de mil anos. Vá de avião.",
          "**Jaisalmer:** forte de areia e noite no deserto."
        ),
        "Não tente ver os oito em uma viagem só. Escolha quatro e fique mais tempo em cada um. A lembrança boa quase nunca é o quinto templo do dia. É o chá que você tomou com calma em uma esquina."
      ),
      photo: img("/tour-photos/old-delhi-cycle-rickshaw-ride-guests.jpg", 1400, 1050, "Passeio de riquixá em Délhi", "Duas mulheres em um riquixá vermelho em uma rua com árvores de Délhi"),
    },
    S("Capital da Índia e principais cidades",
      "**A capital da Índia é Nova Délhi.** Ela faz parte da grande Délhi, onde fica também a cidade velha, com mesquitas, fortes e mercados. Mumbai é maior nos negócios e no cinema, mas não é a capital.",
      table(
        ["Cidade da Índia", "Conhecida por", "Como chegar desde Délhi"],
        [
          ["Agra", "Taj Mahal", "Cab, 4 horas"],
          ["Jaipur", "Palácios cor-de-rosa", "Cab, 5 a 6 horas"],
          ["Rishikesh", "Yoga", "Cab, 6 a 7 horas"],
          ["Amritsar", "Templo Dourado", "Cab, 7 a 8 horas, ou avião"],
          ["Varanasi", "Rio Ganges", "Avião, ou cab com paradas"],
          ["Mumbai", "Cinema e mar", "Avião"],
          ["Goa", "Praias e igrejas portuguesas", "Avião"],
          ["Calcutá", "Literatura e Madre Teresa", "Avião"],
        ]
      ),
      "Goa foi território português até 1961, e alguns moradores mais velhos ainda falam a nossa língua. É um bom final de viagem para quem quer praia. O nosso cab atende o norte; em Goa, alugue o transporte local.",
      "Com o mapa da Índia aberto, veja que quase tudo que um brasileiro sonha em ver na primeira vez fica no norte, a até um dia de carro da capital. É por isso que os roteiros começam em Délhi."
    ),
    S("Pacote de viagem para a Índia ou roteiro próprio?",
      "Um **pacote de viagem para a Índia** resolve tudo em uma compra, e isso tem valor. Só confira o que vem dentro.",
      ol(
        "Quantas pessoas vão no mesmo ônibus?",
        "As noites em cada cidade dão tempo de passear, ou só de dormir?",
        "O guia fala português o tempo todo ou só em alguns passeios?",
        "Há paradas obrigatórias em lojas?",
        "Ingressos, gorjetas e almoços estão incluídos?",
        "O que acontece se você ficar doente e perder um dia?"
      ),
      "Com roteiro próprio, você compra a passagem, reserva os hotéis e deixa a estrada com o cab. Dá mais trabalho no começo e mais liberdade depois. Muitos fazem um meio-termo: pedem para uma agência no Brasil reservar voo e hotel e contratam só o carro conosco.",
      "**Guarde esta diferença:** pacote tem preço por pessoa, cab tem preço por veículo. Para três ou quatro pessoas, compare os dois antes de decidir."
    ),
    S("Passagem para a Índia: dicas de voo",
      "As rotas mais usadas saem de São Paulo com conexão na Europa, no Oriente Médio ou na África. Com partida de Recife, Salvador, Porto Alegre ou Belo Horizonte, conte mais um trecho.",
      ol(
        "Compare o tempo total, e não só o preço. Dez horas paradas em um aeroporto cansam mais do que o voo.",
        "Veja se todos os trechos estão no mesmo bilhete. Se não estiverem, a mala precisa ser retirada e despachada de novo.",
        "Escolha um pouso em Délhi de dia, se puder.",
        "Olhe também o voo de volta saindo de madrugada: você ganha um dia inteiro de passeio.",
        "Confira se o país da conexão pede visto de trânsito.",
        "Só compre quando o passaporte tiver seis meses de validade além da viagem."
      ),
      "Mande o número do voo que chega à Índia. O motorista acompanha o pouso, e a espera por atraso do avião não vira problema seu. Os passos da imigração estão em [visto para a Índia e cab no aeroporto](" + L.visa + ")."
    ),
    S("Melhor mês para viajar para a Índia",
      table(
        ["Mês", "Norte da Índia", "Vale a viagem?"],
        [
          ["Janeiro", "Frio e neblina de manhã", "Sim, com saídas mais tarde"],
          ["Fevereiro", "Sol e noites frescas", "Excelente"],
          ["Março", "Calor chegando, festa Holi", "Excelente até o meio do mês"],
          ["Abril", "Quente", "Só montanha ou passeios cedo"],
          ["Maio e junho", "Muito quente", "Troque por Manali e Dharamsala"],
          ["Julho e agosto", "Chuva", "Com calma; evite a serra"],
          ["Setembro", "Chuva acabando, tudo verde", "Bom na segunda metade"],
          ["Outubro", "Seco e claro", "Excelente"],
          ["Novembro", "Ameno, com poluição em Délhi", "Muito bom fora da capital"],
          ["Dezembro", "Fresco e cheio", "Bom; reserve cedo"],
        ]
      ),
      "Em novembro, o ar de Délhi pode ficar pesado. Quem tem asma deve passar pouco tempo na capital e levar máscara. Em Jaipur e Udaipur o céu costuma ser mais limpo.",
      "Para quem só tem férias em julho, o Rajastão recebe menos chuva que o resto do norte. Saia cedo, descanse no meio do dia e aproveite os palácios com menos gente."
    ),
    S("Cultura da Índia: o que surpreende o brasileiro",
      "A **cultura da Índia** aparece primeiro na rua, e não no museu. Algumas coisas vão parecer estranhas, outras muito familiares.",
      ol(
        "**O balanço de cabeça** de um lado para o outro quer dizer \"sim\", \"entendi\" ou \"tudo bem\".",
        "**A mão direita** serve para comer, dar e receber. A esquerda é considerada impura.",
        "**Sapatos ficam do lado de fora** de templos e de muitas casas.",
        "**Beijo e abraço em público** chamam atenção. Um \"namastê\" com as mãos juntas é a saudação mais segura.",
        "**Selfies:** famílias vão pedir fotos com você. Aceite se quiser, ou diga não com um sorriso.",
        "**Família vem primeiro:** perguntar se você tem filhos é simpatia, não invasão.",
        "**A buzina** significa \"estou aqui\", e não raiva."
      ),
      "Brasileiros costumam se adaptar rápido. O barulho, a comida forte e a conversa com desconhecidos lembram um pouco a nossa casa. O que mais cansa é a insistência dos vendedores. Com o motorista esperando na porta, você entra no carro e respira."
    ),
    {
      ...S("Viagem para a Índia em família, casal ou sozinho",
        h3("Casal"),
        "O sedã basta. Separe uma noite especial em um hotel-palácio de Udaipur ou Jaipur e deixe o resto simples.",
        h3("Família com crianças"),
        "Escolha uma Crysta, no máximo quatro horas de estrada por dia e hotel com piscina. Crianças gostam do forte de Jaipur, do passeio de camelo e do barco. Leve biscoitos conhecidos para os dias em que a comida não agradar.",
        h3("Pais e avós"),
        "Duas noites por cidade e elevador no hotel. O motorista deixa na porta e busca na porta, o que poupa muita caminhada.",
        h3("Viajar sozinho ou sozinha"),
        "O cab fica mais caro para uma pessoa, então use-o nos trechos que importam: a chegada no aeroporto, os dias longos e as saídas de madrugada. Entre cidades grandes, o trem ajuda a baixar a conta.",
        h3("Grupo"),
        "De sete pessoas para cima, uma van junta todos. Os preços por pessoa estão na parte de [viagem em grupo da página principal](" + HUB + ")."
      ),
      photo: img("/tour-photos/white-water-rafting-guests-on-the-ganga-rishikesh.jpg", 960, 640, "Rafting no Ganges em Rishikesh", "Quatro viajantes de colete e capacete em um bote de rafting no rio verde de Rishikesh"),
    },
    S("Preço do cab por veículo e por dia",
      "Se nenhum dos três roteiros serve, calcule o seu com esta tabela. Multiplique o preço do dia pelo número de dias.",
      fleetTable("br", [7, 15], "Preço por veículo, com 250 km por dia e diária do motorista. Pedágio, estacionamento, taxa estadual e GST são à parte."),
      "**Exemplo:** quatro amigos querem oito dias de Innova Crysta. São 8 vezes ₹4.500, ou seja, " + fare(36000) + ". Cada um paga cerca de " + real(9000) + ".",
      "Dias parados também contam, porque o motorista e o carro ficam com você. Vai passar uma semana em um ashram ou na praia? Divida a viagem em duas reservas e não pague por carro parado."
    ),
    {
      ...S("Como funciona a viagem de cab pela Índia, dia a dia",
        "Quem nunca viajou com motorista costuma ter dúvidas simples. Um dia normal é assim:",
        ol(
          "Na noite anterior, você combina a hora de saída pelo WhatsApp.",
          "De manhã, o cab está na porta do hotel. O motorista coloca as malas no carro.",
          "Na estrada, você pede parada para banheiro, café ou foto.",
          "No passeio, o motorista espera no estacionamento, e as malas ficam no carro.",
          "No fim da tarde, ele deixa você no hotel e vai descansar."
        ),
        "O motorista não é guia e não entra nos monumentos. Mas ele conhece as estradas, os banheiros limpos e os restaurantes onde o estômago do turista não sofre.",
        "**E a língua?** Os motoristas falam hindi e um inglês simples. Frases curtas funcionam: \"toilet, please\", \"stop here\", \"tomorrow, 8 o'clock\". Para o resto, um tradutor no celular ajuda.",
        "**Posso escolher a música e a temperatura?** Claro. O carro é seu durante a viagem. Muitos brasileiros ligam a própria lista de músicas e acabam ensinando um samba ao motorista."
      ),
      photo: img("/guest-photos/go-india-cab-guests-with-backpacks-and-suitcases.jpg", 960, 960, "Viajantes com malas ao lado do cab", "Mulher e homem com mochilas e malas segurando uma placa da GoIndiaCab ao lado de um cab branco"),
    },
    S("Distância entre as cidades da Índia de cab",
      "O mapa engana. Aqui, 250 km podem levar seis horas. Use estes tempos para montar o seu plano:",
      table(
        ["Trecho", "Distância", "Tempo real", "Boa parada"],
        [
          ["Délhi a Agra", "230 km", "3h30 a 4h", "Vrindavan"],
          ["Agra a Jaipur", "240 km", "5h", "Fatehpur Sikri"],
          ["Jaipur a Délhi", "280 km", "5h a 6h", "Neemrana"],
          ["Délhi a Rishikesh", "240 km", "6h a 7h", "Haridwar"],
          ["Jaipur a Jodhpur", "340 km", "6h a 7h", "Pushkar"],
          ["Jodhpur a Udaipur", "250 km", "5h a 6h", "Ranakpur"],
          ["Délhi a Amritsar", "450 km", "7h a 8h", "Almoço em um dhaba do Punjab"],
        ],
        "Tempo com uma parada curta, de dia e sem festa na estrada."
      ),
      "Uma boa regra: no máximo um trecho longo a cada dois dias. Assim você chega com vontade de passear, e não só de deitar."
    ),
    {
      ...S("Três exemplos de viagem para a Índia com preço",
        "Os números ajudam mais do que a teoria. Veja três grupos e a conta do cab de cada um:",
        h3("Casal do Rio, 9 dias"),
        `Délhi, Agra, Jaipur e Udaipur, com voo de volta a Délhi. Sedã por nove dias: ${fare(29250)}. Cada um paga ${real(14625)} de transporte.`,
        h3("Família de Curitiba, 12 dias"),
        `Pais, dois adolescentes e a avó. Innova Crysta por doze dias: ${fare(54000)}. São ${real(10800)} por pessoa, com no máximo cinco horas de estrada por dia e duas noites em cada lugar.`,
        h3("Dez amigas de Belo Horizonte, 8 dias"),
        `Triângulo Dourado e uma semana curta de yoga. Van de 12 lugares por oito dias: ${fare(48000)}. São ${real(4800)} por pessoa.`,
        "Esses valores são contas feitas com a nossa tabela, e não promoções. Pedágio, estacionamento, taxa estadual e GST entram à parte, com recibo."
      ),
      photo: img("/tour-photos/india-gate-delhi-at-sunset.jpg", 1400, 875, "Portão da Índia em Nova Délhi", "Portão da Índia iluminado pelo sol do fim da tarde em Nova Délhi"),
    },
    S("Comida, água e saúde durante a viagem",
      "A comida indiana é uma das melhores partes da viagem, desde que você comece devagar.",
      table(
        ["Peça", "O que é", "Pimenta"],
        [
          ["Butter chicken", "Frango em molho de tomate e manteiga", "Pouca"],
          ["Dal", "Lentilha cozida, parecida com o nosso feijão", "Pouca"],
          ["Naan", "Pão de forno, quente e macio", "Nenhuma"],
          ["Biryani", "Arroz temperado com legumes ou carne", "Média"],
          ["Paneer", "Queijo fresco em cubos, com molho", "Depende do molho"],
          ["Thali", "Prato com várias porções pequenas", "Variada"],
        ]
      ),
      "\"No spicy\" na Índia ainda quer dizer um pouco picante. Peça iogurte ao lado para aliviar. Carne de vaca quase não existe nos cardápios do norte, e muitos restaurantes são só vegetarianos.",
      "Leve soro em pó e o remédio de estômago que você já conhece. Consulte seu médico um mês antes sobre vacinas além da febre amarela. Se passar mal na estrada, avise o motorista: ele procura uma farmácia ou um hospital particular."
    ),
    S("O que levar na mala para a Índia",
      table(
        ["Leve", "Por quê"],
        [
          ["Calça leve e camisa de manga", "Templos pedem ombros e joelhos cobertos"],
          ["Casaco", "Noites frias de dezembro a fevereiro e ar-condicionado do carro"],
          ["Tênis usado e sandália fácil de tirar", "Muita caminhada e muitos templos"],
          ["Adaptador de tomada", "O plugue brasileiro não serve"],
          ["Remédios com receita", "Farmácia há em todo lugar, mas a marca muda"],
          ["Papel higiênico e álcool em gel", "Nem todo banheiro tem"],
          ["Cópias do passaporte e do visto", "Hotéis pedem na entrada"],
          ["Uma bolsa vazia", "Você vai comprar tecidos"],
        ]
      ),
      "Duas pessoas com uma mala média cada viajam folgadas no sedã. Mala rígida gigante é o que mais complica o porta-malas. Se cada um levar duas, escolha um carro maior."
    ),
    S("Moeda da Índia, pagamento e internet na viagem",
      "A moeda da Índia é a **rupia indiana (₹)**. Para uma conta rápida, divida o preço em rupias por 16 e você tem o valor aproximado em reais.",
      ol(
        "**Caixa eletrônico:** saque em bancos grandes e recuse a conversão oferecida na tela.",
        "**Cartão:** funciona em hotéis e lojas maiores. Avise o seu banco antes de viajar.",
        "**Notas pequenas:** guarde as de ₹10, ₹20 e ₹50 para água, banheiro e riquixá.",
        "**Pagamento por QR code:** está em toda parte, mas quase sempre pede conta na Índia. Não conte com ele."
      ),
      "Com internet no celular, a viagem muda: mapa, tradutor e WhatsApp com o motorista. Um eSIM comprado antes do voo é o jeito mais simples. Baixe também o mapa do norte da Índia para usar sem sinal na serra."
    ),
    S("Erros comuns na primeira viagem para a Índia",
      ol(
        "**Cidades demais.** Seis hotéis em nove dias viram uma viagem de malas.",
        "**Acreditar no tempo do mapa.** Some uma hora para trânsito, almoço e vacas.",
        "**Deixar o visto para a última semana.** O prazo mínimo é de quatro dias, mas um erro na foto pode atrasar tudo.",
        "**Esquecer a vacina de febre amarela.** Ela só vale dez dias depois da dose.",
        "**Planejar o Taj Mahal na sexta-feira.** Ele fecha.",
        "**Estrada longa no dia do voo de volta.** Durma perto de Délhi na última noite.",
        "**Comer de tudo no primeiro dia.** Dê dois dias para o estômago se acostumar."
      ),
      "O último erro é bem humano: querer voltar tendo visto a Índia inteira. Ninguém consegue. Deixe algo para a segunda viagem."
    ),
    S("A Índia é perigosa para turistas brasileiros?",
      "O norte da Índia recebe muitos visitantes, e a maior parte volta só com boas histórias. Os problemas mais comuns são golpes pequenos, dor de barriga e trânsito.",
      ol(
        "Combine todo preço antes de subir em riquixá ou barco.",
        "Guarde dinheiro e passaporte junto do corpo em mercados cheios.",
        "Não aceite passeio ou bebida de quem você acabou de conhecer.",
        "Evite estrada depois que escurece.",
        "Mulheres sozinhas: prefiram hotéis com recepção 24 horas e cheguem de dia.",
        "Tenha seguro viagem que cubra hospital e volta ao Brasil."
      ),
      "No cab reservado, você sabe o nome do motorista e a placa antes de entrar. Mande esses dados para a família. Se algo não estiver bem, ligue para a nossa central, e não só para o motorista."
    ),
    S("Como planejar sua viagem para a Índia, passo a passo",
      table(
        ["Quando", "O que fazer"],
        [
          ["6 meses antes", "Escolher o mês e conferir o passaporte"],
          ["4 meses antes", "Comprar a passagem"],
          ["3 meses antes", "Montar o roteiro e pedir o preço do cab"],
          ["2 meses antes", "Reservar hotéis e tomar a vacina"],
          ["3 semanas antes", "Pedir o visto eletrônico"],
          ["10 dias antes", "Confirmar o cab com o sinal de 15%"],
          ["3 dias antes", "Preencher o e-Arrival Card e mandar o voo"],
        ]
      ),
      "Em semanas de festa, como Holi e Diwali, e no fim do ano, reserve o cab junto com a passagem.",
      "**O que mandar para receber o preço:** datas, cidades na ordem, número de pessoas e malas. Escreva no [WhatsApp](" + WA + "). Se ainda não sabe as cidades, diga só os dias e o que você gosta: templo, natureza, compras ou comida. Nós sugerimos o caminho."
    ),
    S("Mais ideias de roteiro de cab no norte da Índia",
      "Alguns passeios curtos para encaixar no seu plano:",
      ol(
        "**Um dia:** [Agra com o roteiro hora por hora](/delhi-to-agra-one-day-trip-guide).",
        "**Dois ou três dias:** [Triângulo Dourado em 3 dias](/golden-triangle-3-days), corrido mas possível.",
        "**Três dias:** [Haridwar](/delhi-to-haridwar-cab-service) e Rishikesh, perto do Himalaia.",
        "**Quatro dias:** [Amritsar](/delhi-to-amritsar-cab-service) e a cerimônia da fronteira de Wagah.",
        "**Cinco dias:** [Manali](/delhi-to-manali-cab), para quem quer ver neve."
      ),
      "Todos saem do seu hotel em Délhi, Noida ou Gurugram. Os detalhes do serviço estão em [cab na Índia com motorista](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Quantos dias são necessários para uma viagem à Índia?", "Dez a quinze dias é o ideal para quem sai do Brasil. Em sete dias dá para ver Délhi, Agra, Jaipur e Rishikesh, com ritmo rápido."),
    Q("Quanto custa um cab por 10 dias na Índia?", `${fare(32500)} no sedã, ${fare(40000)} na Ertiga e ${fare(45000)} na Innova Crysta. Inclui 250 km por dia e a diária do motorista.`),
    Q("Qual é a capital da Índia?", "Nova Délhi. A maioria das viagens pelo norte começa no aeroporto dessa cidade."),
    Q("Quais são os principais pontos turísticos da Índia?", "No norte: Taj Mahal, Forte Amber, Rio Ganges em Varanasi, Rishikesh, Templo Dourado de Amritsar e os palácios do Rajastão."),
    Q("Qual é o melhor mês para viajar para a Índia?", "Outubro, fevereiro e o começo de março. Maio e junho são muito quentes, e julho e agosto têm chuva forte."),
    Q("É melhor comprar pacote ou reservar por conta própria?", "Pacote é mais prático para quem viaja sozinho. Para casal, família ou grupo de amigos, hotel reservado na internet e cab próprio dão mais liberdade."),
    Q("Vocês vendem passagem e hotel?", "Não. Cuidamos do cab e do motorista. Você ou sua agência reserva voo e hotel, e nós seguimos o seu roteiro."),
    Q("Onde o motorista dorme e come?", "A diária de ₹500 já está no preço e cobre a comida e a hospedagem dele. Você não precisa reservar quarto."),
    Q("Posso mudar o roteiro durante a viagem?", "Sim. Fale com a central antes de mudar. Se a distância ou os dias aumentarem, enviamos o novo valor por escrito."),
    Q("Dá para incluir o Nepal na viagem?", "Dá, mas de avião a partir de Délhi. Verifique o visto: para voltar à Índia, ele precisa aceitar mais de uma entrada."),
    Q("Preciso falar inglês para viajar pela Índia?", "O básico ajuda bastante. Um aplicativo de tradução no celular resolve hotel, restaurante e conversa com o motorista."),
    Q("Quanto devo dar de gorjeta ao motorista?", "A gorjeta é livre e não é obrigatória. Quem gostou do serviço costuma entregar um valor em dinheiro no último dia."),
    Q("A água da Índia faz mal?", "Não beba água da torneira. Use água lacrada ou filtrada, também para escovar os dentes nos primeiros dias."),
    Q("Posso levar reais para trocar na Índia?", "O real é pouco aceito nas casas de câmbio. Leve cartão internacional e alguns dólares ou euros."),
    Q("O cab é só para nós ou dividido com outras pessoas?", "É só seu. Nenhum outro passageiro entra no carro."),
    Q("Com quanto tempo devo reservar o cab?", "Um mês antes é bom na maior parte do ano. Para Holi, Diwali e fim de ano, reserve com dois ou três meses."),
  ],
}
