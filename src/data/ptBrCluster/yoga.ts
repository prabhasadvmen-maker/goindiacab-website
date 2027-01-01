import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, L, fare, real, img, type BrPage } from "./shared"

// Checked 1 January 2027. One-way fare ₹5,000 to ₹6,500 (sedan) is the range on /delhi-to-rishikesh-cab. Trips = days x (250 km x rate + ₹500).
// International Yoga Festival 9 to 15 March 2027, Parmarth Niketan (internationalyogafestival.org). Haridwar Ardh Kumbh 14 January to 20 April 2027: news reports.
// Beatles Ashram fee for foreigners: guides of 2026 say ₹600 or ₹1,200, so the page gives both. Lakshman Jhula closed; the new Bajrang Setu was reported open in 2026, not confirmed by an official notice.
// Keyword Planner, Brazil, Dec 2025 to Nov 2026: ayurveda, himalaia: 10k to 100k a month. rishikesh, ashram, hatha yoga, ashtanga yoga, kundalini yoga, massagem ayurvedica, meditação transcendental, comer rezar amar: 1k to 10k.
// rishikesh india, haridwar, retiro de yoga, panchakarma: 100 to 1k. yoga na india, yoga india, curso de yoga na india, formação de yoga, retiro espiritual india, ashram na india, viagem espiritual india, beatles ashram, beatles na india, rafting rishikesh, himalaia india: 10 to 100.
export const yoga: BrPage = {
  slug: "cab-rishikesh-yoga-india",
  navTitle: "Cab para Rishikesh: yoga na Índia",
  navNote: "Preço de Délhi ao ashram, retiro, formação de yoga, ayurveda e Haridwar",
  metaTitle: "Cab para Rishikesh: yoga na Índia, ashram e retiro",
  metaDescription: "Cab para Rishikesh, a cidade do yoga na Índia: sedã só ida de ₹5.000 a ₹6.500, 3 dias por ₹9.750 (R$ 596). Ashram, retiro, ayurveda e Haridwar.",
  h1: "Cab para Rishikesh: yoga na Índia",
  h1Tagline: "De Délhi ao ashram com motorista",
  h1Stacked: true,
  primaryKeyword: "rishikesh",
  ctaHeading: "Reserve seu cab para Rishikesh",
  intro: "**Rishikesh** é a cidade do **yoga na Índia**. Fica onde o Rio Ganges sai do Himalaia, a cerca de 240 km de Délhi. Com um **cab e motorista**, você vai do aeroporto até a porta do **ashram** ou da escola, com malas e tapete, sem trocar de trem. Veja o preço, o tempo de estrada e como escolher seu **retiro de yoga**.",
  quick: {
    q: "Quanto custa um cab de Délhi para Rishikesh?",
    a: `Só ida no sedã: de **${fare(5000)} a ${fare(6500)}**, conforme a data. Três dias com ida, passeios e volta: **${fare(9750)}**. São cerca de 240 km e de **5 a 7 horas** de estrada. Para um curso longo, reserve só a ida e depois só a volta. Assim você não paga por dias com o carro parado.`,
  },
  hero: img("/tour-photos/laxman-jhula-rishikesh-bridge-over-the-ganga.jpg", 1250, 834, "Rishikesh e o Rio Ganges", "Rio Ganges verde, ponte suspensa e prédios de Rishikesh com as montanhas do Himalaia ao fundo"),
  sections: [
    S("Preço do cab de Délhi para Rishikesh",
      "O melhor plano depende de quantos dias você fica. Compare antes de reservar:",
      table(
        ["Plano", "Sedã", "Ertiga", "Innova Crysta"],
        [
          ["Só ida", `${fare(5000)} a ${fare(6500)}`, "Peça o preço", "Peça o preço"],
          ["2 dias, ida e volta", fare(6500), fare(8000), fare(9000)],
          ["3 dias, com Haridwar", fare(9750), fare(12000), fare(13500)],
          ["5 dias, com Mussoorie", fare(16250), fare(20000), fare(22500)],
        ],
        "Preço por veículo. Os planos de dias incluem 250 km por dia, combustível e diária do motorista. Pedágio, estacionamento, taxa estadual e GST são à parte."
      ),
      "**A conta que poucos fazem:** um curso de 28 dias com o carro parado custaria uma fortuna. Duas viagens só de ida, uma para chegar e outra para sair, custam a partir de " + fare(10000) + " no sedã. O motorista que busca você no fim pode ser outro, e isso não muda nada.",
      `Duas amigas que dividem o sedã de ida pagam de ${real(2500)} a ${real(3250)} cada. Três pessoas em três dias pagam ${real(3250)} cada.`
    ),
    S("Como chegar a Rishikesh: cab, trem, ônibus ou avião",
      table(
        ["Caminho", "Tempo total", "Como é"],
        [
          ["Cab direto do aeroporto ou hotel", "5 a 7 horas", "Uma viagem só, paradas quando quiser"],
          ["Trem até Haridwar e cab", "6 a 7 horas", "Mais barato, com malas na estação"],
          ["Voo até Dehradun e cab", "5 a 6 horas", "Voo curto, aeroporto a 20 km de Rishikesh"],
          ["Ônibus noturno", "7 a 9 horas", "O mais barato, chega de madrugada"],
        ]
      ),
      "Quem viaja sozinho e leve pode ir bem de trem. Quem chega do Brasil depois de mais de vinte horas de viagem, com mala de um mês, agradece um carro na porta. A partir de duas pessoas, a diferença de preço já fica pequena.",
      "Chega pelo aeroporto de Dehradun? Mande o número desse voo. O cab espera na saída e sobe até Tapovan em menos de uma hora, se o trânsito ajudar."
    ),
    S("Estrada de Délhi a Rishikesh: tempo e paradas",
      "A estrada mudou bastante. A autoestrada nova entre Délhi e Dehradun abriu em 2026 e tirou parte do trânsito do caminho antigo. Mesmo assim, o último trecho, entre Haridwar e Rishikesh, continua lento.",
      ol(
        "**5h a 6h da manhã:** melhor hora para sair. Você deixa Délhi antes dos caminhões.",
        "**Primeira parada, depois de duas horas:** banheiro, chá e pão parantha em um restaurante de estrada.",
        "**Haridwar:** boa parada para ver o rio. Some uma hora.",
        "**Chegada perto do meio-dia:** a tempo do almoço no ashram."
      ),
      "**Sexta à noite e sábado de manhã são ruins.** Metade de Délhi sobe para a montanha no fim de semana, e a viagem pode passar de oito horas. Prefira ir entre segunda e quinta.",
      "**Seu voo pousa à noite?** Durma perto do aeroporto. A estrada no escuro, com sono e neblina no inverno, não vale a pressa. O primeiro dia do curso quase sempre começa só à tarde."
    ),
    {
      ...S("Ashram na Índia: como funciona e como escolher",
        "Um **ashram** é uma casa de prática espiritual. Você dorme ali, segue os horários e come a comida da casa. Não é hotel, e não tenta ser.",
        table(
          ["Ponto", "Ashram", "Escola de yoga", "Hotel ou pousada"],
          [
            ["Objetivo", "Vida simples e prática", "Aula e diploma", "Descanso"],
            ["Horário", "Fixo, começa cedo", "Fixo em dias de aula", "Livre"],
            ["Comida", "Vegetariana, na hora certa", "Vegetariana, incluída", "Você escolhe"],
            ["Quarto", "Muito simples", "Simples", "Do básico ao luxo"],
            ["Silêncio", "Comum à noite", "Depende", "Depende"],
          ]
        ),
        "**Antes de reservar, pergunte:** aceita estrangeiros? O quarto tem banheiro e água quente? A estadia mínima é de quantos dias? Há portão que fecha à noite? O cab pode entrar na rua?",
        "A última pergunta é a nossa preferida. Vários ashrams ficam em ruas só para pedestres, do outro lado do rio. Nesses casos, o carro para na margem e um carregador leva a mala. Saber disso antes evita surpresa."
      ),
      photo: img("/tour-photos/evening-aarti-fire-lamps-at-the-river-rishikesh.jpg", 719, 479, "Cerimônia do fogo na beira do Ganges", "Sacerdotes com lâmpadas de fogo na beira do Rio Ganges ao anoitecer, com montanhas ao fundo"),
    },
    S("Retiro de yoga em Rishikesh: 3, 7 ou 14 dias",
      "Um **retiro de yoga** é mais leve que um curso. Há duas aulas por dia, meditação, comida simples e tempo livre.",
      h3("3 dias"),
      "Serve para provar. Você faz quatro ou cinco aulas, vê a cerimônia da noite e volta. Combine com o cab de três dias.",
      h3("7 dias"),
      "É o tempo que mais indicamos. O corpo leva dois dias só para se ajustar ao fuso. No quarto dia você começa a dormir bem e a aproveitar.",
      h3("14 dias"),
      "Bom para quem quer mudar hábitos ou juntar yoga com ayurveda. Deixe um dia livre por semana.",
      "Os preços mudam muito entre as casas. Desconfie de site sem endereço, sem nome de professor e com foto de banco de imagens. Peça uma chamada de vídeo curta antes de pagar. Uma escola séria aceita.",
      "**O que perguntar sobre um retiro espiritual na Índia:** quantas pessoas por turma? As aulas são em inglês? O que acontece se eu ficar doente? O transporte desde Délhi está incluído ou eu levo meu próprio cab?"
    ),
    S("Formação de yoga na Índia: curso de 200 horas",
      "O **curso de yoga na Índia** mais procurado é a formação de 200 horas, que dura cerca de quatro semanas. Muitas escolas de Rishikesh têm registro na Yoga Alliance, uma associação dos Estados Unidos. É bom saber que esse registro não é uma licença do governo.",
      table(
        ["Hora", "Um dia comum no curso"],
        [
          ["6h00", "Respiração e meditação"],
          ["7h30", "Aula prática forte"],
          ["9h00", "Café da manhã"],
          ["10h30", "Filosofia ou anatomia"],
          ["13h00", "Almoço e descanso"],
          ["15h30", "Como ensinar e corrigir posturas"],
          ["17h00", "Segunda prática"],
          ["19h30", "Jantar e estudo"],
        ],
        "Exemplo. Cada escola tem o seu horário."
      ),
      "**É difícil?** Sim, mais pela rotina do que pelas posturas. Você vai acordar cedo seis dias por semana. Quem já pratica há pelo menos seis meses sofre menos.",
      "**E o inglês?** Quase todas as aulas são em inglês. Se o seu for básico, procure uma turma com professor que fale português ou espanhol, ou peça a apostila antes para traduzir em casa.",
      "**Visto:** pergunte à escola e ao consulado qual visto serve para um curso com certificado. A explicação dos tipos está em [visto para a Índia e cab no aeroporto](" + L.visa + ")."
    ),
    S("Hatha, Ashtanga ou Kundalini yoga: qual fazer?",
      table(
        ["Estilo", "Como é a aula", "Para quem"],
        [
          ["Hatha yoga", "Posturas lentas, com tempo em cada uma", "Iniciantes e quem busca calma"],
          ["Ashtanga yoga", "Sequência fixa, forte, com suor", "Quem tem bom preparo"],
          ["Vinyasa", "Movimento ligado à respiração", "Quem gosta de variar"],
          ["Kundalini yoga", "Respiração, mantra e movimentos repetidos", "Quem busca o lado espiritual"],
          ["Iyengar", "Detalhe e apoio com blocos e cintos", "Quem tem dor ou lesão"],
          ["Yoga nidra", "Deitado, relaxamento guiado", "Quem dorme mal"],
        ]
      ),
      "**Hatha** é o estilo mais comum em Rishikesh. Se está em dúvida, comece por ele. Muitas casas aceitam aula avulsa, então faça uma por dia em lugares diferentes antes de escolher.",
      "Diga ao professor sobre dor no joelho, na coluna ou no ombro. Alguns ajustam a postura com as mãos. Se não quiser ser tocado, fale antes da aula. É um pedido normal."
    ),
    S("Ayurveda, massagem e panchakarma em Rishikesh",
      "**Ayurveda** é a medicina tradicional da Índia. Em Rishikesh ela aparece em três formas bem diferentes:",
      ol(
        "**Massagem ayurvédica:** óleo morno no corpo todo, uma hora. Boa depois da estrada.",
        "**Consulta:** um médico de ayurveda pergunta sobre sono, comida e digestão, e sugere uma rotina.",
        "**Panchakarma:** tratamento de limpeza de vários dias, com dieta e repouso. Não é passeio, e pede acompanhamento."
      ),
      "Se você toma remédio, está grávida ou tem doença do coração, converse com o seu médico no Brasil antes de um **panchakarma**. Não pare nenhum remédio porque alguém na rua sugeriu.",
      "Cuidado também com pós e comprimidos sem rótulo. Alguns produtos já foram encontrados com metais pesados. Compre em farmácia conhecida, com nota e lista de ingredientes, e confira as regras da Anvisa antes de levar na mala.",
      "Na massagem, é comum que mulher atenda mulher e homem atenda homem. Se a casa oferecer outra coisa e você não se sentir bem, diga não e saia."
    ),
    S("Beatles na Índia: o ashram e a meditação transcendental",
      "Em 1968, os **Beatles** foram a Rishikesh aprender **meditação transcendental** com Maharishi Mahesh Yogi. Muitas canções do Álbum Branco nasceram ali. O lugar ficou fechado por anos, e a mata tomou conta. Hoje o **Beatles Ashram** está aberto para visita, com casas redondas de pedra e pinturas coloridas nas paredes.",
      table(
        ["Informação", "Detalhe"],
        [
          ["Nome antigo", "Chaurasi Kutia"],
          ["Ingresso para estrangeiros", "Guias de 2026 falam em ₹600 ou em ₹1.200; leve dinheiro e confira na entrada"],
          ["Tempo de visita", "1 hora e meia a 2 horas"],
          ["Como chegar", "O cab para perto de Ram Jhula; depois, 15 a 20 minutos a pé"],
          ["O que levar", "Água, repelente e tênis"],
        ]
      ),
      "Fica dentro de uma área de floresta protegida. Entre de manhã, quando a luz atravessa as janelas quebradas e há pouca gente. O salão grande, com os rostos pintados, é a foto que todo fã procura.",
      "**Lembra de Comer, Rezar, Amar?** O ashram da história fica na Índia, mas a autora nunca contou o nome, e não há prova de que seja em Rishikesh. O clima de silêncio e descoberta, esse você encontra aqui."
    ),
    {
      ...S("O que fazer em Rishikesh além do yoga",
        ol(
          "**Ganga Aarti em Parmarth Niketan:** canto e fogo na beira do rio, todo fim de tarde. Sente cedo na escada.",
          "**Triveni Ghat:** outra cerimônia, com mais gente da cidade e menos turistas.",
          "**Rafting no Ganges:** descidas de 9 a 26 km. Não há na época de chuva, em geral de julho até setembro.",
          "**Cachoeiras de Neer Garh:** subida curta e banho frio.",
          "**Templo Kunjapuri:** nascer do sol com vista da neve, se o céu estiver limpo. O cab sai por volta das 4h30.",
          "**Cafés de Tapovan:** comida do mundo todo, com o rio lá embaixo.",
          "**Caverna de Vashishta:** lugar antigo de meditação, a 25 km."
        ),
        "**Sobre as pontes:** a famosa Lakshman Jhula está fechada para travessia. Uma ponte nova, com partes de vidro, foi feita ao lado, e notícias de 2026 dizem que ela já abriu. Confira no hotel qual ponte está em uso, porque isso muda o caminho até a sua escola.",
        "Rafting só com empresa que dá colete, capacete e explicação. Quem não sabe nadar deve avisar o guia e escolher o trecho fácil."
      ),
      photo: img("/my/rafting-group-himalayan-river.webp", 960, 640, "Rafting no rio em Rishikesh", "Quatro viajantes de colete vermelho sorriem em um bote de rafting sobre água verde"),
    },
    {
      ...S("Haridwar de cab: a cidade vizinha no Ganges",
        "**Haridwar** fica a 25 km de Rishikesh e no caminho de Délhi. Aqui o Ganges entra na planície. Enquanto Rishikesh recebe alunos do mundo inteiro, Haridwar é dos peregrinos indianos.",
        "O lugar principal é a escadaria **Har Ki Pauri**. Ao anoitecer, milhares de pessoas soltam folhas com flores e velas na água. A torre do relógio serve de ponto de encontro.",
        ol(
          "Chegue uma hora antes da cerimônia.",
          "Não aceite a \"oração especial\" de quem se aproxima com um caderno. Ela termina com um pedido alto de dinheiro.",
          "Segure crianças pela mão.",
          "Suba de teleférico ao templo Mansa Devi se tiver meio dia."
        ),
        "**Atenção em 2027:** a grande festa **Ardh Kumbh** está anunciada para Haridwar de 14 de janeiro a 20 de abril. Em dias principais de banho, como 6 e 8 de março e 14 de abril, ruas fecham e hotéis lotam. Se você tem curso nessa época, chegue alguns dias antes dessas datas. Mais detalhes em [cab de Délhi para Haridwar](/delhi-to-haridwar-cab-service)."
      ),
      photo: img("/guest-photos/haridwar-har-ki-pauri-ghat-and-clock-tower-crowds.jpg", 1400, 1000, "Har Ki Pauri em Haridwar", "Multidão de peregrinos nas margens do Ganges com a ponte e a torre do relógio de Haridwar"),
    },
    S("Festival Internacional de Yoga 2027 em Rishikesh",
      "O **International Yoga Festival** acontece de **9 a 15 de março de 2027** no ashram Parmarth Niketan. Professores de vários países dão aulas durante uma semana. O ingresso é vendido no site oficial do festival.",
      "Essas datas caem dentro do período do Ardh Kumbh. É muita gente na mesma região. Nossa sugestão para quem vai:",
      ol(
        "Chegue a Rishikesh no dia 5 de março ou antes, para fugir dos banhos de 6 e 8.",
        "Reserve quarto e cab assim que comprar o ingresso.",
        "Escolha hospedagem do mesmo lado do rio que o ashram.",
        "Deixe o carro para a chegada e a saída. Durante o festival, você fará tudo a pé."
      ),
      "Quer a mesma cidade sem multidão? Escolha outubro ou novembro. As escolas funcionam, o céu está limpo, e o rio fica verde."
    ),
    S("Roteiro de 5 dias em Rishikesh com cab",
      table(
        ["Dia", "Manhã", "Tarde e noite"],
        [
          ["1", "Saída de Délhi às 6h", "Chegada, descanso e Ganga Aarti"],
          ["2", "Aula de yoga e café em Tapovan", "Beatles Ashram"],
          ["3", "Nascer do sol em Kunjapuri", "Massagem ayurvédica e leitura"],
          ["4", "Rafting ou cachoeira", "Cab até Haridwar para a cerimônia"],
          ["5", "Última aula", "Volta a Délhi, chegada à noite"],
        ],
        `Sedã por cinco dias: ${fare(16250)}. Para gastar menos, reserve só a ida e a volta e use riquixá na cidade.`
      ),
      "Não marque voo para o Brasil na noite do quinto dia. Um acidente na estrada ou uma festa religiosa pode atrasar você em três horas. Durma em Délhi e voe no sexto.",
      "Tem dez dias ou mais? Junte com o Taj Mahal e Jaipur. Os planos e os preços estão em [viagem para a Índia 2027 de cab](" + L.trip + ")."
    ),
    S("Melhor época para yoga em Rishikesh",
      table(
        ["Meses", "Clima", "Como é a prática"],
        [
          ["Outubro e novembro", "12 a 30 °C, seco", "A melhor época, cidade animada"],
          ["Dezembro e janeiro", "6 a 21 °C", "Frio de manhã; peça água quente"],
          ["Fevereiro e março", "10 a 29 °C", "Ótimo clima; em 2027 há festa em Haridwar"],
          ["Abril a junho", "18 a 40 °C", "Calor forte à tarde, cheio de turistas indianos"],
          ["Julho a setembro", "Chuva forte", "Verde e vazio; estrada pode fechar"],
        ]
      ),
      "Em julho ou agosto acontece a **peregrinação Kanwar**. Milhões de pessoas vão a pé buscar água do Ganges, e a estrada muda de mão ou fecha. Se as suas férias são em julho, mande a data exata, e nós dizemos como está o caminho.",
      "No inverno, a maioria dos quartos não tem aquecimento. Leve meia grossa, gorro e um cobertor leve para a meditação da manhã."
    ),
    S("Onde ficar em Rishikesh: Tapovan, Ram Jhula ou centro",
      table(
        ["Região", "Ambiente", "Carro na porta?"],
        [
          ["Tapovan", "Escolas, cafés e estrangeiros", "Quase sempre"],
          ["Lakshman Jhula", "Lojas e vista do rio", "Em parte das ruas"],
          ["Ram Jhula e Swarg Ashram", "Ashrams e templos, sem carros", "Não; há caminhada"],
          ["Centro", "Mercado e estação", "Sim"],
          ["Beira do rio, fora da cidade", "Hotéis calmos e caros", "Sim"],
        ]
      ),
      "Para um primeiro curso, Tapovan é o mais prático. Para silêncio, escolha Swarg Ashram, do outro lado da ponte. Ali não passam carros, e de manhã você só escuta sinos.",
      "Vacas e macacos andam soltos nas pontes. Não ande com comida na mão, e guarde os óculos."
    ),
    S("Meditação em Rishikesh: silêncio, mantra e respiração",
      "Nem todo mundo vem pelas posturas. A **meditação** é metade da vida aqui, e muitas aulas são abertas a visitantes.",
      table(
        ["Tipo", "Como é", "Bom para"],
        [
          ["Atenção na respiração", "Sentado, em silêncio, 20 a 40 minutos", "Quem nunca meditou"],
          ["Mantra com contas", "Repetir um som em voz baixa", "Quem se distrai fácil"],
          ["Pranayama", "Exercícios de respiração guiados", "Quem vive ansioso"],
          ["Satsang", "Conversa com um mestre, perguntas e canto", "Quem busca respostas"],
          ["Retiro de silêncio", "Dias sem falar e sem celular", "Quem já tem prática"],
        ]
      ),
      "Comece com dez minutos por dia ainda no Brasil. Chegar direto a um retiro de silêncio de dez dias é duro, e muita gente desiste no terceiro.",
      "Se você trata depressão ou ansiedade, fale com o seu médico antes de um retiro longo e conte à equipe da casa. Silêncio demais, na hora errada, pode fazer mal.",
      "**Um lugar gratuito para tentar:** as pedras da margem ao nascer do sol. Leve um pano, sente longe da correnteza e escute o rio."
    ),
    S("Quanto custa uma semana de yoga em Rishikesh",
      "O preço das escolas muda a cada mês, e por isso não colocamos um número inventado. Use esta lista para somar o seu:",
      table(
        ["Gasto", "Valor", "Como economizar"],
        [
          ["Cab de Délhi, ida e volta separadas", `a partir de ${fare(10000)}`, "Dividir com uma colega de turma"],
          ["Retiro com quarto e comida", "Peça à escola", "Quarto duplo em vez de individual"],
          ["Massagem ayurvédica", "Veja a tabela na porta", "Evite lojas dentro de hotéis caros"],
          ["Visto de 30 dias", "US$ 10 ou US$ 25", "De abril a junho é mais barato"],
          ["Beatles Ashram", "₹600 ou ₹1.200", "Vá uma vez, com calma"],
          ["Riquixá na cidade", "Combine antes", "Compartilhado custa pouco"],
        ]
      ),
      "Muitas alunas do mesmo curso chegam no mesmo dia. Pergunte no grupo da escola quem quer dividir o cab. Três pessoas com uma mala cada cabem na Ertiga, e o custo cai para um terço."
    ),
    S("O que levar para um retiro ou ashram",
      ol(
        "Calça larga e camiseta que cubra os ombros. Shorts curto não combina com ashram.",
        "Um xale, útil no frio e no templo.",
        "Seu tapete, se gosta dele. Os da escola são finos.",
        "Lanterna pequena, pois a luz pode cair.",
        "Garrafa para encher com água filtrada.",
        "Remédio de estômago, repelente e protetor solar.",
        "Caderno. Você vai querer escrever.",
        "Dinheiro trocado. Nem todo ashram aceita cartão."
      ),
      "**A cidade é vegetariana e não vende álcool.** Não leve carne nem bebida para o ashram. Muitos também pedem celular desligado em certas horas.",
      "No cab cabem duas malas grandes no sedã e três ou quatro na Innova Crysta. Um tapete enrolado vai em cima das malas, sem problema."
    ),
    S("Segurança para mulheres em Rishikesh",
      "Muitas brasileiras viajam sozinhas para praticar, e Rishikesh é um dos lugares mais fáceis do norte para isso. Alguns cuidados ajudam:",
      ol(
        "Chegue de dia e mande a placa do cab para alguém de casa.",
        "Procure avaliações recentes escritas por mulheres.",
        "Desconfie de \"mestre\" que oferece sessão particular de graça no quarto.",
        "Não entre no rio em lugar vazio. A corrente é forte, mesmo quando a água parece calma.",
        "À noite, volte pela rua iluminada, e não pelas pedras.",
        "Ninguém precisa tocar você para ensinar meditação."
      ),
      "Se a escola não for o que você esperava, saia. Ligue para nós, e mandamos um cab até o lugar que você escolher. Perder parte do dinheiro é melhor do que ficar onde não se sente bem."
    ),
    S("Cab para grupo de yoga e professores brasileiros",
      `Professoras que trazem alunos do Brasil costumam pedir uma van do aeroporto ao ashram. Para dez pessoas, a van de 12 lugares custa ${fare(6000)} por dia. Três dias saem por ${fare(18000)}, ou ${real(1800)} para cada uma.`,
      ol(
        "Junte as chegadas no mesmo dia, ou peça um hotel perto do aeroporto como ponto de encontro.",
        "Conte tapetes e malas. Para doze alunas, peça a van de 16 lugares.",
        "Avise a escola: a van não entra nas ruas estreitas de Tapovan.",
        "Deixe um dia para Haridwar e outro sem nada."
      ),
      "O passo a passo para organizar tudo, com preço de cada van, está em [cab e van para grupo na Índia](" + L.group + ")."
    ),
    S("Himalaia perto de Rishikesh: para onde ir depois",
      "Rishikesh é a porta do **Himalaia**. De lá saem as estradas para cidades frias e templos altos.",
      table(
        ["Destino", "De Rishikesh", "Por que ir"],
        [
          ["Mussoorie", "75 km, 2h30 a 3h", "Cidade de montanha com vista"],
          ["Devprayag", "70 km, 2h30", "Onde dois rios formam o Ganges"],
          ["Dehradun", "45 km, 1h30", "Aeroporto e mosteiros tibetanos"],
          ["Chopta", "160 km, 6 a 7h", "Caminhada curta e neve no inverno"],
          ["Gangotri", "270 km, 10 a 12h", "Perto da nascente do Ganges, só de maio a outubro"],
        ]
      ),
      "Em Devprayag, um rio claro e um rio escuro se juntam diante dos seus olhos. É um passeio de um dia que quase nenhum turista brasileiro conhece.",
      "Na serra, 70 km podem levar três horas. Quem enjoa deve sentar na frente, comer pouco e olhar para longe. Carros pequenos sobem bem; para quatro pessoas com malas, prefira a Crysta."
    ),
    S("Todos os veículos e preços por dia",
      fleetTable("br", [2, 3], "Preço por veículo, com 250 km por dia e diária do motorista. R$ 1 vale cerca de ₹16,36. Pedágio, estacionamento, taxa estadual e GST são à parte."),
      "Os quilômetros de Délhi a Rishikesh e volta somam uns 500. Em três dias você tem 750 incluídos, então sobra para Haridwar e para um passeio na serra.",
      "Quer comparar com outros lugares? O [Rio Ganges em Varanasi](" + L.ganges + ") mostra os rituais, e a [terra de Krishna em Vrindavan](" + L.krishna + ") reúne os devotos. Todos os serviços estão em [cab na Índia para brasileiros](" + HUB + ")."
    ),
    S("Como reservar o cab para Rishikesh",
      ol(
        "Mande o voo ou o hotel e o nome da escola ou do ashram pelo [WhatsApp](" + WA + ").",
        "Diga se quer só ida, ida e volta ou alguns dias com o carro.",
        "Conte pessoas, malas e tapetes.",
        "Receba o preço por escrito e pague 15% para confirmar.",
        "Na véspera, você recebe o nome do motorista, o telefone e a placa."
      ),
      "Já tem a data da volta? Reserve junto. No último dia do curso, muitas turmas saem ao mesmo tempo, e os carros somem. Rota e distâncias em inglês estão em [cab de Délhi para Rishikesh](/delhi-to-rishikesh-cab)."
    ),
  ],
  faqs: [
    Q("Onde fica Rishikesh?", "No estado de Uttarakhand, norte da Índia, na beira do Rio Ganges e aos pés do Himalaia. São cerca de 240 km de Délhi."),
    Q("Quanto custa um cab de Délhi para Rishikesh?", `Só ida no sedã, de ${fare(5000)} a ${fare(6500)}. Três dias, com ida e volta, custam ${fare(9750)}. Pedágio, estacionamento, taxas e GST são à parte.`),
    Q("Quanto tempo leva de Délhi a Rishikesh?", "De cinco a sete horas. No fim de semana e em festas pode passar de oito."),
    Q("Posso ir do aeroporto de Délhi direto para Rishikesh?", "Sim, se o voo pousar de manhã ou até o começo da tarde. Quem chega à noite deve dormir em Délhi primeiro."),
    Q("O que é um ashram?", "É uma casa de prática espiritual, com quartos simples, comida vegetariana e horários fixos. Você segue as regras da casa durante a estadia."),
    Q("Iniciante pode fazer retiro de yoga na Índia?", "Pode. Escolha uma casa com aulas de hatha yoga para iniciantes e comece com três a sete dias."),
    Q("Quanto tempo dura a formação de yoga em Rishikesh?", "A formação de 200 horas dura cerca de quatro semanas. As aulas costumam ser em inglês, seis dias por semana."),
    Q("Preciso pagar o cab durante o mês do curso?", "Não. Reserve uma viagem de ida e outra de volta. Você só paga os dias em que usa o carro."),
    Q("Pode tomar banho no Ganges em Rishikesh?", "Pode, em lugares com escada e corrente para segurar. A água é fria, e a corrente é forte. É mais limpa do que em Varanasi, mas não beba."),
    Q("Quanto custa entrar no Beatles Ashram?", "Guias de 2026 citam ₹600 ou ₹1.200 para estrangeiros. Leve dinheiro e confirme na bilheteria."),
    Q("Qual é a melhor época para ir a Rishikesh?", "Outubro e novembro. Fevereiro e março também são bons, mas em 2027 a festa Ardh Kumbh em Haridwar traz muita gente."),
    Q("Rishikesh vende carne e bebida alcoólica?", "Não na cidade. A comida é vegetariana e o álcool não é vendido."),
    Q("Qual é a distância de Rishikesh a Haridwar?", "Cerca de 25 km. O cab leva de 45 minutos a uma hora e pouco."),
    Q("Quando é o festival de yoga de Rishikesh em 2027?", "De 9 a 15 de março, no ashram Parmarth Niketan. Os ingressos são vendidos no site oficial."),
    Q("Tem cab no aeroporto de Dehradun?", "Sim, com reserva. O aeroporto fica a cerca de 20 km de Rishikesh. Mande o número do voo e peça o preço."),
    Q("Vocês reservam ashram ou curso?", "Não. Cuidamos só do cab e do motorista. Reserve a estadia direto com o ashram ou a escola."),
  ],
}
