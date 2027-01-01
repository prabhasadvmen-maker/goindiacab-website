import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, L, fare, real, img, type BrPage } from "./shared"

// Checked 1 January 2027. Van price = days x (250 km x rate + ₹500): 9 seats ₹5,500, 12 seats ₹6,000, 16 seats ₹6,750, 20 seats ₹7,500, 26 seats ₹8,500 a day. Same-day Agra in a 12-seat van ₹10,620.
// Taj Mahal ₹1,100 + ₹200, Agra Fort ₹650: tajmahal.gov.in. No hotel, flight or guide price is given.
// Keyword Planner, Brazil, Dec 2025 to Nov 2026: aluguel de van: 10k to 100k a month. aluguel de van com motorista, aluguel de micro onibus: 1k to 10k (mostly local searches inside Brazil).
// van com motorista, viagem em grupo: 100 to 1k. viagem em grupo para india, excursão para india, excursão india, excursão internacional, pacote india, tour india, tour pela india, retiro india, peregrinação india, viagem espiritual india, guia brasileiro na india, feira india, intercambio india: 10 to 100.
export const group: BrPage = {
  slug: "cab-van-grupo-india",
  navTitle: "Viagem em grupo para a Índia: cab e van",
  navNote: "Van com motorista de 9 a 26 lugares, preço por pessoa e roteiros para grupos",
  metaTitle: "Viagem em grupo para a Índia: van e cab com motorista",
  metaDescription: "Viagem em grupo para a Índia com van e motorista: 12 lugares por ₹6.000 (R$ 367) por dia. Preço por pessoa, roteiros e dicas para excursão e retiro.",
  h1: "Viagem em grupo para a Índia de cab",
  h1Tagline: "Van com motorista para 6 a 24 pessoas",
  h1Stacked: true,
  primaryKeyword: "viagem em grupo para índia",
  ctaHeading: "Peça o preço da van para seu grupo",
  intro: "Organizar uma **viagem em grupo para a Índia** fica mais fácil com todos no mesmo carro. Nós levamos grupos de 6 a 24 pessoas em **van com motorista**, do aeroporto de Délhi ao último hotel. Serve para turma de amigos, família grande, igreja, retiro de yoga, empresa ou **excursão** de agência. Veja o preço por pessoa e como planejar sem dor de cabeça.",
  quick: {
    q: "Quanto custa uma van com motorista na Índia?",
    a: `A van de **12 lugares custa ${fare(6000)} por dia**, cerca de **${real(600)} por pessoa** em um grupo de dez. A de **16 lugares custa ${fare(6750)}** e a de **26 lugares, ${fare(8500)}**. O preço inclui motorista, combustível e até 250 km por dia. Pedágio, estacionamento, taxa estadual e GST são à parte.`,
  },
  hero: img("/my/tour-group-india-gate-new-delhi.webp", 1200, 900, "Grupo de viajantes no Portão da Índia", "Sete viajantes em pé diante do Portão da Índia em Nova Délhi"),
  sections: [
    S("Aluguel de van com motorista na Índia: preço por grupo",
      "Procure o tamanho do seu grupo. A conta por pessoa já considera a van com espaço para as malas.",
      table(
        ["Pessoas", "Veículo", "7 dias", "Por pessoa em 7 dias", "10 dias"],
        [
          ["6", "Van de 9 lugares", fare(38500), real(38500 / 6), fare(55000)],
          ["8", "Van de 12 lugares", fare(42000), real(42000 / 8), fare(60000)],
          ["10", "Van de 12 lugares", fare(42000), real(42000 / 10), fare(60000)],
          ["14", "Van de 16 lugares", fare(47250), real(47250 / 14), fare(67500)],
          ["18", "Van de 20 lugares", fare(52500), real(52500 / 18), fare(75000)],
          ["24", "Van de 26 lugares", fare(59500), real(59500 / 24), fare(85000)],
        ],
        "Preço inicial por veículo, com 250 km por dia e diária do motorista. R$ 1 vale cerca de ₹16,36."
      ),
      "**Repare:** de 8 para 10 pessoas, a van é a mesma. Se o seu grupo tem oito, convide mais um casal e todos pagam menos.",
      "Não fazemos desconto falso com prazo de duas horas. O preço vem por escrito, com tudo separado, e você tem tempo de mostrar ao grupo."
    ),
    {
      ...S("Como é a van Tempo Traveller por dentro",
        "Na Índia, a van de turismo se chama **Tempo Traveller**. Ela é mais alta que uma van brasileira comum, e dá para andar meio em pé no corredor.",
        ol(
          "**Assentos:** individuais, com encosto que reclina.",
          "**Ar-condicionado:** com saídas ao longo do teto.",
          "**Porta:** larga, na lateral, com degrau. Idosos podem pedir um banquinho.",
          "**Som e microfone:** em alguns modelos. Diga se o guia precisa.",
          "**Tomada USB:** muitas têm, mas não todas. Leve um carregador portátil.",
          "**Malas:** atrás ou no teto, com lona."
        ),
        "Cada van tem um interior diferente. Peça foto do modelo antes de confirmar. Se o grupo quer mais luxo, pergunte pela **Force Urbania**, uma van mais nova e silenciosa, com outro preço.",
        "Não há banheiro a bordo. Paramos a cada duas horas, ou antes, se alguém pedir. Fotos e modelos estão em [Tempo Traveller em Délhi](/tempo-traveller-on-rent-in-delhi)."
      ),
      photo: img("/guest-photos/group-van-interior-tan-pushback-seats.jpg", 1200, 1600, "Interior da van com assentos reclináveis", "Assentos de cor caramelo com costura e corredor no interior de uma van de grupo"),
    },
    S("Van, dois cabs ou ônibus: o que vale mais?",
      table(
        ["Opção", "Lado bom", "Lado ruim"],
        [
          ["Uma van", "Todos juntos, conversa, um só horário", "Não entra em rua estreita"],
          ["Duas Innova Crysta", "Mais rápido e flexível", "O grupo se separa, e custa mais"],
          ["Van e um sedã", "O líder pode ir na frente", "Dois motoristas para combinar"],
          ["Ônibus", "Para mais de 26 pessoas", "Lento na cidade, estacionamento longe"],
        ]
      ),
      `**Exemplo com dez pessoas:** duas Innova Crysta custam ${fare(9000)} por dia. Uma van de 12 lugares custa ${fare(6000)}. Em dez dias, a diferença é de ${fare(30000)}.`,
      "Dois carros valem a pena quando metade do grupo quer compras e a outra metade quer templo. Para grupos acima de 26, usamos duas vans ou indicamos o [aluguel de ônibus em Délhi](/bus-rental-in-delhi)."
    ),
    S("Viagem em grupo para a Índia: roteiro de 8 dias",
      table(
        ["Dia", "Programa", "Por que funciona em grupo"],
        [
          ["1", "Chegadas em Délhi e hotel", "Cada um no seu horário"],
          ["2", "Délhi com calma", "Todos ajustam o fuso juntos"],
          ["3", "Délhi a Agra", "Só quatro horas de van"],
          ["4", "Taj Mahal e estrada para Jaipur", "Foto do grupo às 7h"],
          ["5", "Jaipur, fortes e palácio", "Guia local com fone"],
          ["6", "Jaipur, dia livre", "Compras ou piscina"],
          ["7", "Volta a Délhi", "Jantar de despedida"],
          ["8", "Aeroporto", "Duas ou três saídas da van"],
        ],
        `Van de 12 lugares por oito dias: ${fare(48000)}. Com dez pessoas, ${real(4800)} cada.`
      ),
      "O dia 6 parece perdido no papel. É ele que salva a viagem. Depois de cinco dias juntos, as pessoas precisam de algumas horas sozinhas.",
      "Quer outro número de dias? Os planos de 7, 10 e 15 dias, com preço do cab, estão em [viagem para a Índia 2027](" + L.trip + "). Para mais palácios e deserto, leia [cab em Jaipur e no Triângulo Dourado](" + L.jaipur + ")."
    ),
    {
      ...S("Viagem espiritual em grupo: yoga, templos e Ganges",
        "Muitos grupos brasileiros viajam com uma professora de yoga, um centro espiritual ou uma comunidade de meditação. Uma **viagem espiritual para a Índia** pede ritmo diferente: menos cidades e mais silêncio.",
        table(
          ["Tema", "Caminho", "Dias"],
          [
            ["Yoga e Ganges", "Délhi, Haridwar e Rishikesh", "7 a 10"],
            ["Krishna", "Délhi, Vrindavan, Mathura e Agra", "5 a 7"],
            ["Buda", "Délhi, Sarnath, Bodh Gaya e Kushinagar", "9 a 11"],
            ["Ganges e Shiva", "Délhi, Ayodhya e Varanasi", "7 a 8"],
            ["Tibete e Dalai Lama", "Délhi, Amritsar e Dharamsala", "8 a 9"],
          ]
        ),
        "**Combine com o motorista:** silêncio na van em certas horas, parada ao nascer do sol ou música de mantra. Ele se adapta, mas precisa saber antes.",
        "Leia também sobre [yoga e ashram em Rishikesh](" + L.yoga + "), [Vrindavan e o movimento Hare Krishna](" + L.krishna + ") e [os rituais do Ganges em Varanasi](" + L.ganges + ")."
      ),
      photo: img("/tour-photos/taj-mahal-agra-group-with-folded-hands.jpg", 1400, 1000, "Grupo com as mãos juntas no Taj Mahal", "Grupo de viajantes com as mãos em gesto de namastê nos jardins do Taj Mahal"),
    },
    S("Excursão para a Índia: pacote de agência ou grupo próprio?",
      "Uma **excursão para a Índia** comprada pronta tem data fixa, guia e hotel. Você só faz a mala. Em troca, divide o ônibus com desconhecidos e segue o relógio deles.",
      table(
        ["Ponto", "Excursão pronta", "Grupo próprio com van"],
        [
          ["Companhia", "Pessoas de vários lugares", "Só quem você convidou"],
          ["Data", "Da agência", "Sua"],
          ["Trabalho do líder", "Quase nenhum", "Médio; ajudamos com o transporte"],
          ["Mudança de plano", "Difícil", "Fácil, com aviso"],
          ["Guia em português", "Às vezes incluído", "Você contrata à parte"],
          ["Preço", "Por pessoa, fechado", "Você vê cada gasto"],
        ]
      ),
      "Não tem tempo de organizar? Escolha a excursão. Tem um grupo unido e alguém que gosta de planilha? O grupo próprio costuma sair melhor.",
      "**Um caminho do meio:** a agência da sua cidade cuida de voo, hotel e seguro, e reserva só a van conosco. Trabalhamos bem assim."
    ),
    S("Quanto custa uma viagem em grupo: orçamento por pessoa",
      "Estes são os gastos de um grupo de dez pessoas em oito dias. Deixamos em branco o que muda todo dia, para você completar.",
      table(
        ["Gasto", "Valor por pessoa", "Observação"],
        [
          ["Van de 12 lugares, 8 dias", real(4800), "Preço nosso"],
          ["Visto eletrônico de 30 dias", "US$ 10 ou US$ 25", "Depende do mês de chegada"],
          ["Taj Mahal com mausoléu", real(1300), "Fecha às sextas"],
          ["Forte de Agra", real(650), "Aberto também na sexta"],
          ["Pedágio, estacionamento e taxas", "Dividir por dez", "Com recibo no fim"],
          ["Hotel, 7 noites", "Sua cotação", "Peça preço de grupo"],
          ["Passagem aérea", "Sua cotação", "Grupos de dez podem ter tarifa especial"],
          ["Guia local", "Dividir por dez", "Um por cidade"],
          ["Gorjetas", "Livre", "Junte em um envelope"],
        ]
      ),
      "**Dica de tesouraria:** crie um caixa comum com o mesmo valor de cada um, para água, gorjeta e banheiro. Uma pessoa cuida dele. Isso evita dez conversas sobre trocados por dia."
    ),
    S("Como organizar uma viagem em grupo, passo a passo",
      ol(
        "**8 meses antes:** escolha o tema e o mês. Pergunte quem vai de verdade, e não quem \"talvez\" vai.",
        "**7 meses antes:** peça o preço da van com um número mínimo e um máximo de pessoas.",
        "**6 meses antes:** compre as passagens e confira a validade de cada passaporte.",
        "**4 meses antes:** reserve hotéis, com a lista de quartos.",
        "**2 meses antes:** confira a vacina de febre amarela de todos.",
        "**3 semanas antes:** cada um faz o seu pedido de visto.",
        "**1 semana antes:** mande ao grupo o plano final em uma página.",
        "**Na véspera:** receba o contato do motorista."
      ),
      "O visto é o ponto que mais atrasa grupos. Uma foto errada, e uma pessoa fica para trás. Mande a todos a página de [visto para a Índia e cab no aeroporto](" + L.visa + ") e peça uma cópia da aprovação de cada um.",
      "**Regra de ouro:** cobre um sinal de quem confirma. Quem pagou não desiste por qualquer motivo."
    ),
    {
      ...S("Chegada do grupo no aeroporto de Délhi",
        "Raramente todos chegam no mesmo voo. Há três jeitos de resolver:",
        table(
          ["Situação", "Solução"],
          [
            ["Todos no mesmo voo", "A van espera no ponto combinado"],
            ["Chegadas com até 3 horas de diferença", "Quem chega primeiro toma café no terminal"],
            ["Chegadas em horas bem diferentes", "Cabs separados até o hotel; a van começa no dia seguinte"],
          ]
        ),
        "A terceira opção costuma ser a melhor. Ninguém fica sentado em mala por seis horas, e a diária da van só começa quando o passeio começa.",
        "Mande uma lista com nome, voo, hora de chegada e número de malas. Nós devolvemos com o carro de cada um. Na saída do aeroporto, use um lenço ou boné da mesma cor: parece bobo, mas funciona muito bem no meio da multidão."
      ),
      photo: img("/guest-photos/family-welcomed-with-marigold-garlands-tempo-traveller.jpg", 1600, 900, "Recepção de uma família com guirlandas", "Família com crianças usando guirlandas de flores laranja em frente a uma van de turismo"),
    },
    S("Malas: o erro mais comum de quem aluga van",
      "Uma van de 12 lugares com 12 pessoas e 12 malas grandes **não fecha a porta**. Por isso contamos pessoas com bagagem, e não só assentos.",
      table(
        ["Van", "Assentos", "Conforto com mala média", "Com mala grande"],
        [
          ["9 lugares", "9", "6 a 7 pessoas", "5 a 6"],
          ["12 lugares", "12", "8 a 10 pessoas", "8"],
          ["16 lugares", "16", "11 a 14 pessoas", "11 a 12"],
          ["20 lugares", "20", "15 a 18 pessoas", "15"],
          ["26 lugares", "26", "19 a 24 pessoas", "20"],
        ]
      ),
      "Peça a cada um uma mala média e uma mochila. Mostre a foto do porta-malas antes da viagem. No fim, com as compras, sempre aparece mais uma sacola.",
      "Instrumentos musicais, tapetes de yoga e cadeira de rodas contam como mala. Avise na reserva."
    ),
    S("Guia brasileiro na Índia ou guia local?",
      "Um **guia brasileiro na Índia**, que viaja com o grupo desde o Brasil, conhece o jeito da turma e resolve problemas em português. O custo dele entra na conta: passagem, quarto e diária.",
      "Um guia local fala inglês, às vezes espanhol e raramente português. Ele tem licença do governo e sabe detalhes de cada monumento. Pela lei, dentro dos monumentos, só guias licenciados podem explicar ao público.",
      ol(
        "Para grupo pequeno com bom inglês: guia local por cidade.",
        "Para grupo grande sem inglês: líder brasileiro mais guia local, com tradução.",
        "Peça sistema de fones para mais de doze pessoas. Ninguém ouve nada no Taj Mahal.",
        "Combine antes que o guia não leve a lojas."
      ),
      "O nosso motorista não é guia. Ele dirige, cuida da van e conhece as estradas. É melhor cada um fazer bem a sua parte."
    ),
    S("Grupos de empresa, feira e visita técnica",
      "Empresas brasileiras vão à Índia para **feiras**, visitas a fábricas e reuniões em Délhi, Gurugram, Noida e Jaipur. O transporte aqui pede pontualidade e nota correta.",
      ol(
        "Mande o endereço de cada reunião. O trânsito entre Noida e Gurugram pode levar duas horas.",
        "Deixe 45 minutos de folga entre compromissos.",
        "Peça a van no hotel meia hora antes da saída da feira, porque a fila de carros é grande.",
        "Informe os dados da empresa para a nota.",
        "Veja com o consulado se o visto certo é o de negócios."
      ),
      "Depois do trabalho, muitos grupos tiram um dia para o [Taj Mahal](" + L.taj + "). A van de 12 lugares faz ida e volta no mesmo dia por " + fare(10620) + "."
    ),
    S("Viagem em família grande: avós, pais e crianças",
      "Três gerações na mesma van dão as melhores histórias e as maiores discussões sobre ar-condicionado. O que aprendemos:",
      ol(
        "Avós na primeira fila, com mais espaço e menos balanço.",
        "Crianças no meio, longe da porta.",
        "No máximo quatro horas de estrada por dia.",
        "Hotel com elevador e piscina.",
        "Um dia em que os avós descansam e os outros saem.",
        "Lanches do Brasil para os pequenos."
      ),
      "Cadeirinha infantil não é comum nas vans da Índia. Traga a sua e avise, para vermos se o cinto do assento serve. Remédios de uso diário ficam na bolsa de mão, e nunca na mala do teto."
    ),
    S("Grupos só de mulheres e grupos da terceira idade",
      h3("Grupo de mulheres"),
      "É um dos pedidos que mais combinam com a van. Vocês chegam e saem juntas, sem depender de transporte na rua à noite.",
      ol(
        "Prefira hotéis no centro, com recepção aberta a noite toda.",
        "Combine duplas para compras e passeios livres.",
        "Leve um lenço grande. Ele serve para templo, sol e frio do ar-condicionado.",
        "Se algo incomodar durante a viagem, fale direto com a nossa central."
      ),
      h3("Terceira idade"),
      "Troque quantidade por conforto: três cidades em dez dias, com hotéis de elevador e saídas às 9h. Na van de 16 lugares com dez pessoas, cada uma tem dois assentos. O dia custa " + real(675) + " para cada uma.",
      "Peça um atestado médico com a lista de remédios em inglês. Meias de compressão ajudam no voo e na estrada. E reserve cadeira de rodas no aeroporto para quem anda devagar: é um serviço da companhia aérea, e evita filas."
    ),
    S("Perguntas para fazer antes de alugar uma van na Índia",
      "Copie esta lista e mande para qualquer empresa, inclusive para nós. As respostas mostram com quem você está falando.",
      ol(
        "Qual é o modelo e o ano da van? Pode mandar foto de dentro e de fora?",
        "O preço inclui combustível, motorista e diária dele?",
        "Quantos quilômetros estão incluídos, por dia ou no total?",
        "Quanto custa o quilômetro extra?",
        "Pedágio, estacionamento e taxa estadual: quem paga e quando?",
        "O ar-condicionado fica ligado nas subidas de montanha?",
        "O que acontece se a van quebrar?",
        "Qual é o sinal, e quando ele é devolvido?",
        "Há um telefone que atende à noite?"
      ),
      "Compare pelo menos duas respostas lado a lado, com o mesmo roteiro e o mesmo número de dias. Sem isso, um preço parece menor só porque deixou alguma coisa de fora.",
      "Peça tudo por escrito. Preço muito abaixo dos outros quase sempre esconde uma coisa: quilômetros curtos, van velha ou paradas em lojas com comissão.",
      "No nosso caso, a resposta às três primeiras já está nesta página. As outras vão no orçamento, antes do sinal de 15%."
    ),
    S("Documentos do grupo: lista para o líder",
      table(
        ["Documento", "Quem guarda", "Quando conferir"],
        [
          ["Passaporte com 6 meses de validade", "Cada um, com cópia para o líder", "6 meses antes"],
          ["Certificado de febre amarela", "Cada um, junto do passaporte", "2 meses antes"],
          ["Visto aprovado, impresso", "Cada um, com cópia para o líder", "10 dias antes"],
          ["Seguro viagem", "Líder, com todos os números", "1 mês antes"],
          ["Lista de quartos", "Líder", "1 mês antes"],
          ["Lista de voos e malas", "Líder e a nossa central", "10 dias antes"],
          ["Contatos de família no Brasil", "Líder", "1 semana antes"],
        ]
      ),
      "Uma pasta compartilhada no celular resolve quase tudo. Imprima só o que a imigração pede, porque a internet pode falhar na fila."
    ),
    S("Estudantes, intercâmbio e voluntariado",
      "Turmas de faculdade, grupos de **intercâmbio** e voluntários costumam viajar com orçamento curto. A van grande ajuda: com 24 pessoas, um dia custa " + real(8500 / 24) + " para cada uma.",
      ol(
        "Nomeie um responsável para cada seis alunos.",
        "Faça a contagem em voz alta sempre que a van fechar a porta.",
        "Guarde cópia dos passaportes com o professor e com alguém no Brasil.",
        "Menores de idade precisam da autorização dos pais para sair do Brasil.",
        "Combine hora de voltar ao hotel, e cumpra."
      ),
      "Para voluntariado, confirme qual visto a instituição exige. Ensinar ou trabalhar em projeto, mesmo sem salário, pode não caber no visto de turismo."
    ),
    S("Três grupos, três contas: exemplos com preço",
      h3("Retiro com doze alunas, 9 dias"),
      `Aeroporto, Rishikesh, Haridwar e Taj Mahal. Van de 16 lugares, por causa das malas e dos tapetes: ${fare(60750)}. São ${real(60750 / 12)} por pessoa.`,
      h3("Família de sete pessoas, 7 dias"),
      `Délhi, Agra e Jaipur, com dois avós. Van de 9 lugares: ${fare(38500)}, ou ${real(5500)} por pessoa.`,
      h3("Paróquia com vinte pessoas, 10 dias"),
      `Viagem cultural pelo norte, com ritmo calmo. Van de 26 lugares: ${fare(85000)}, ou ${real(4250)} por pessoa.`,
      "As contas usam a tabela desta página, com 250 km por dia. Pedágio, estacionamento, taxa estadual e GST entram à parte. Para comparar, peça o mesmo roteiro em dois tamanhos de van."
    ),
    S("Hotel e refeições para grupo na Índia",
      "Transporte resolvido, o próximo desafio é dormir e comer com vinte pessoas.",
      ol(
        "**Lista de quartos:** feche dupla por dupla antes de reservar. Mudar na recepção às 22h é um pesadelo.",
        "**Estacionamento:** confirme que a van chega à porta. Alguns hotéis em ruas antigas só recebem carro pequeno.",
        "**Café da manhã cedo:** para sair às 6h, peça caixas de lanche na noite anterior.",
        "**Almoço na estrada:** avise o restaurante com uma hora. Vinte pratos levam tempo.",
        "**Restrições:** faça uma lista de alergias e de quem não come carne, e traduza para o inglês.",
        "**Conta:** peça uma só, e divida depois."
      ),
      "Na Índia, comer sem carne é muito fácil, e comer sem pimenta é difícil. Diga \"no chilli, please\" para o grupo inteiro e peça pimenta à parte. Os corajosos se servem.",
      "Leve água em caixas na van. Sai barato, e ninguém compra garrafa aberta na rua. O motorista ajuda a comprar no primeiro dia."
    ),
    S("Saúde e segurança do grupo",
      table(
        ["Risco", "Prevenção simples"],
        [
          ["Alguém se perde", "Cartão com nome do hotel e telefone do líder"],
          ["Dor de barriga", "Água lacrada, sem gelo, mãos limpas"],
          ["Calor", "Sair cedo, parar das 12h às 15h"],
          ["Golpes", "Ninguém compra joias ou pedras para revender"],
          ["Passaporte perdido", "Cópia digital com o líder"],
          ["Emergência médica", "Seguro de todos, com o número à mão"],
        ]
      ),
      "Escolha no grupo uma pessoa da saúde, mesmo que não seja médica. Ela leva termômetro, soro em pó e a lista de remédios de cada um.",
      "Se alguém adoecer, a van pode levar ao hospital mais próximo ou deixar a pessoa no hotel e seguir com os outros. Quem fica precisa de companhia. Combine isso antes da viagem, e não na hora.",
      "Crie um grupo de mensagens só para avisos, sem figurinhas. Hora de saída, local de encontro e foto da van: três linhas por dia bastam."
    ),
    S("Parada na estrada: como é um dia na van",
      "Um dia de 250 km parece curto no mapa. Com vinte pessoas, ele fica assim:",
      table(
        ["Hora", "Na prática"],
        [
          ["7h30", "Malas na van e contagem"],
          ["8h00", "Saída; sempre falta alguém"],
          ["10h00", "Banheiro e chá, 25 minutos"],
          ["12h30", "Almoço, uma hora e meia"],
          ["15h00", "Passeio no caminho"],
          ["17h30", "Chegada ao hotel e chaves"],
          ["19h30", "Jantar"],
        ]
      ),
      "Cada parada com grupo leva o dobro do tempo de um casal. Por isso planejamos no máximo dois lugares por dia de estrada. O líder que aceita isso volta para casa com amigos."
    ),
    S("Regras da van e do motorista: o que o líder precisa saber",
      table(
        ["Assunto", "Como funciona"],
        [
          ["Quilômetros", "250 por dia na média da viagem; o que passar é cobrado por km"],
          ["Horário", "Dirigimos de dia; à noite só o necessário"],
          ["Descanso", "O motorista precisa de uma noite inteira de sono"],
          ["Pedágio e taxas", "Cada estado cobra; entregamos os recibos"],
          ["Ruas estreitas", "A van para na avenida; o resto é a pé ou de riquixá"],
          ["Cigarro e álcool", "Não são permitidos dentro da van"],
          ["Mudança de plano", "Fale com a central, e não só com o motorista"],
        ]
      ),
      "**Ruas onde a van não chega:** os ghats de Varanasi, o centro de Vrindavan, Ram Jhula em Rishikesh e a cidade velha de Délhi. Some meia hora ao plano nesses lugares.",
      "Peça que só uma pessoa fale com o motorista. Dez pedidos diferentes ao mesmo tempo fazem qualquer um se perder."
    ),
    S("Melhor época para grupos na Índia",
      table(
        ["Período", "Para grupos", "Motivo"],
        [
          ["Fevereiro", "Ótimo", "Clima bom e hotéis ainda com vaga"],
          ["Março, até o dia 15", "Ótimo", "Dias longos; depois vem o calor e o Holi"],
          ["Abril a junho", "Difícil", "Calor pesado para idosos"],
          ["Julho", "Possível", "Férias escolares no Brasil, mas com chuva"],
          ["Outubro", "Ótimo", "Céu limpo depois das chuvas"],
          ["Novembro", "Muito bom", "Reserve hotel cedo"],
          ["Dezembro e janeiro", "Bom, com cuidado", "Neblina atrasa voo e estrada"],
        ]
      ),
      "Grupos grandes precisam reservar antes, porque um hotel com doze quartos livres na mesma noite não é fácil de achar. Para outubro e novembro, comece com seis meses.",
      "Em 2027, evite a região de Haridwar e Rishikesh nos grandes dias da festa Ardh Kumbh, entre janeiro e abril. Uma van de grupo sofre mais com rua fechada do que um carro."
    ),
    S("Todos os veículos para grupo e preço por dia",
      fleetTable("br", [8, 12], "Preço por veículo, com 250 km por dia e diária do motorista. Pedágio, estacionamento, taxa estadual e GST são à parte."),
      "Entre dois tamanhos, escolha o maior. Um assento vazio vira lugar para a mochila, o casaco e quem quer dormir.",
      "Modelos por tamanho, em inglês: [9 lugares](/9-seater-tempo-traveller-in-delhi), [12 lugares](/12-seater-tempo-traveller-in-delhi), [16 lugares](/16-seater-tempo-traveller-in-delhi), [20 lugares](/20-seater-tempo-traveller-in-delhi) e [26 lugares](/26-seater-tempo-traveller-in-delhi)."
    ),
    S("Como reservar a van para o grupo",
      ol(
        "Mande as datas, o número de pessoas e as cidades pelo [WhatsApp](" + WA + ").",
        "Diga quantas malas grandes e se há idosos ou crianças.",
        "Receba o preço por escrito e a foto do tipo de van.",
        "Mostre ao grupo e tire dúvidas.",
        "Pague 15% para segurar a van.",
        "Mande a lista final de voos dez dias antes."
      ),
      "O número de pessoas mudou? Avise logo. Trocar de 12 para 16 lugares é fácil com um mês de antecedência, e difícil na semana da viagem.",
      "Quem viaja em dupla ou em quatro pessoas encontra os carros menores em [cab na Índia para brasileiros](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Quanto custa alugar van com motorista na Índia?", `A de 12 lugares custa ${fare(6000)} por dia, a de 16 custa ${fare(6750)} e a de 26 custa ${fare(8500)}. Inclui 250 km, combustível e motorista.`),
    Q("Quantas pessoas cabem na van de 12 lugares?", "De oito a dez pessoas com malas. Com malas grandes, o melhor é oito."),
    Q("Posso alugar a van sem motorista?", "Não. Nossas vans só saem com motorista, que conhece as estradas e as regras de cada estado."),
    Q("Qual é o tamanho mínimo de um grupo?", "Seis pessoas já aproveitam bem uma van de 9 lugares. Para quatro ou cinco, a Innova Crysta é mais barata."),
    Q("A van busca no aeroporto de Délhi?", "Sim, a qualquer hora. Mande o número de cada voo e a quantidade de malas."),
    Q("E se as pessoas chegarem em voos diferentes?", "Usamos cabs menores até o hotel, e a van começa no dia seguinte. Costuma ser mais barato e menos cansativo."),
    Q("Vocês trabalham com agências de viagem brasileiras?", "Sim. A agência pode reservar só o transporte e manter o próprio programa, hotel e guia."),
    Q("Vocês oferecem guia em português?", "Não. Cuidamos da van e do motorista. Guias em português são poucos na Índia, então procure com meses de antecedência."),
    Q("Existe banheiro na van?", "Não. Fazemos paradas a cada duas horas, em lugares com banheiro limpo."),
    Q("Quantos quilômetros estão incluídos?", "Em média, 250 por dia. Os dias curtos compensam os longos. O que passar do total é cobrado por km."),
    Q("Qual é o melhor roteiro para um grupo na primeira viagem?", "Délhi, Agra e Jaipur em sete ou oito dias. As distâncias são curtas e há hotéis grandes."),
    Q("Com quanto tempo devemos reservar?", "De quatro a seis meses para outubro a março. Fora dessa época, dois meses costumam bastar."),
    Q("Como o grupo faz o pagamento?", "Um sinal de 15% confirma a reserva. O líder paga pelo grupo, e o restante segue o combinado por escrito."),
    Q("Há van para mais de 26 pessoas?", "Usamos duas vans ou um ônibus. Diga o número exato, e comparamos os preços."),
    Q("A van serve para viagem à montanha?", "Serve até cidades como Rishikesh, Mussoorie e Dharamsala. Em estradas altas e estreitas, usamos vans menores ou carros."),
    Q("Grupos podem levar comida e bebida na van?", "Comida e água, sim. Álcool e cigarro não são permitidos dentro do veículo."),
  ],
}
