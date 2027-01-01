import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, L, fare, real, img, type BrPage } from "./shared"

// Checked 1 January 2027. Vrindavan fares (₹3,717 / ₹5,229 sedan, ₹4,095 / ₹6,363 Ertiga, ₹4,851 / ₹8,253 Crysta) are those of /delhi-to-vrindavan-cab-service: GST and driver allowance included, toll, parking and entry tax extra.
// Temple hours come from 2026 listings that differ from each other, so the page says to check. Holi 22 March 2027; Barsana about 16 or 17 March (sources differ). Janmashtami 25 August 2027 (Drik Panchang). Kartik and Gaura Purnima follow the full moons of 15 October, 14 November and 22 March.
// Brazil: first members in 1973, Nova Gokula farm bought in 1978 near Pindamonhangaba (PUC-SP and Cadernos de História articles).
// Keyword Planner, Brazil, Dec 2025 to Nov 2026: krishna, hare krishna, bhagavad gita, holi, festival das cores: 10k to 100k a month. holi festival: 1k to 10k.
// vrindavan, mathura, iskcon, radha krishna, radha, movimento hare krishna, mantra hare krishna, templo hare krishna, bhakti yoga, prabhupada, srila prabhupada, janmashtami, holi india, festival das cores india: 100 to 1k. vrindavan india, prem mandir, banke bihari, govardhan, mayapur, vaca sagrada india, peregrinação india: 10 to 100.
export const vrindavan: BrPage = {
  slug: "cab-vrindavan-hare-krishna",
  navTitle: "Cab para Vrindavan, terra de Krishna",
  navNote: "Templo Hare Krishna, Mathura, Govardhan e Holi, com preço desde Délhi",
  metaTitle: "Cab para Vrindavan: Krishna, templo Hare Krishna e Holi",
  metaDescription: "Cab para Vrindavan e Mathura, terra de Krishna: sedã de Délhi por ₹3.717 (R$ 227) só ida. Templo Hare Krishna, Govardhan, Holi e horários.",
  h1: "Cab para Vrindavan, terra de Krishna",
  h1Tagline: "Templo Hare Krishna e Mathura desde Délhi",
  h1Stacked: true,
  primaryKeyword: "hare krishna",
  ctaHeading: "Reserve seu cab para Vrindavan",
  intro: "**Vrindavan** é a cidade onde **Krishna** passou a infância, segundo a tradição. Para quem segue o **movimento Hare Krishna**, é o lugar mais querido da Índia. Fica a cerca de três horas de Délhi, perto de **Mathura** e no caminho do Taj Mahal. Com um **cab e motorista**, você chega cedo ao templo, guarda as malas e faz a viagem no seu ritmo de fé.",
  quick: {
    q: "Quanto custa um cab de Délhi para Vrindavan?",
    a: `No sedã, **só ida custa ${fare(3717)}**, e **ida e volta no mesmo dia, ${fare(5229)}**. A Innova Crysta custa **${fare(4851)}** só ida e **${fare(8253)}** ida e volta. São de 160 a 180 km, **3 horas a 3 horas e meia**. Esses valores já incluem GST e diária do motorista. Pedágio, estacionamento e taxa de entrada são à parte.`,
  },
  hero: img("/vrindavan-prem-mandir-at-sunset.jpg", 547, 365, "Templo Prem Mandir em Vrindavan", "Templo de mármore Prem Mandir em Vrindavan com o céu colorido do pôr do sol e visitantes no pátio"),
  sections: [
    S("Preço do cab de Délhi para Vrindavan e Mathura",
      table(
        ["Veículo", "Só ida", "Ida e volta no dia", "2 dias com 1 noite"],
        [
          ["Sedã, 2 a 3 pessoas", fare(3717), fare(5229), fare(6500)],
          ["Ertiga, 3 a 4 pessoas", fare(4095), fare(6363), fare(8000)],
          ["Innova Crysta, 4 a 5 pessoas", fare(4851), fare(8253), fare(9000)],
        ],
        "Só ida e ida e volta no dia já incluem GST e diária do motorista. No plano de 2 dias, com 500 km, o GST é à parte. Pedágio, estacionamento e taxas de entrada são à parte em todos."
      ),
      `**Compare:** na Crysta, dormir uma noite custa pouco mais que voltar correndo no mesmo dia. Três pessoas no sedã pagam ${real(5229 / 3)} cada pela ida e volta.`,
      "Quer incluir Mathura, Govardhan ou Barsana? Diga na reserva. Os quilômetros a mais aparecem no preço por escrito, antes do pagamento.",
      "Vai ficar uma semana ou um mês em Vrindavan? Reserve só a ida. Dentro da cidade, você anda a pé ou de riquixá elétrico."
    ),
    S("Onde fica Vrindavan e como chegar",
      "**Vrindavan** fica no estado de Uttar Pradesh, na beira do rio Yamuna. **Mathura**, a cidade vizinha, está a 12 km. As duas ficam entre Délhi e Agra.",
      table(
        ["Saindo de", "Distância", "Tempo de cab"],
        [
          ["Centro de Délhi", "Cerca de 180 km", "3h a 3h30"],
          ["Aeroporto de Délhi", "Cerca de 170 km", "3h a 4h"],
          ["Agra", "75 km", "1h30"],
          ["Jaipur", "230 km", "5h"],
          ["Rishikesh", "400 km", "9h a 10h"],
        ]
      ),
      "Há trem rápido de Délhi até a estação de Mathura em menos de duas horas. De lá ainda faltam 12 km com malas. Para uma pessoa leve, funciona. Para um casal com bagagem de um mês, o carro na porta vale a diferença.",
      "**Chega do Brasil de manhã?** Muitos devotos vão do aeroporto direto para Vrindavan. Se o voo pousa até o meio-dia, você chega a tempo da cerimônia da noite. Se pousa à noite, durma em Délhi e saia às 6h."
    ),
    S("Templo Hare Krishna em Vrindavan: ISKCON Krishna Balaram",
      "O **templo Hare Krishna** de Vrindavan se chama **Krishna Balaram Mandir**. Ele é da **ISKCON**, a sociedade fundada por **Srila Prabhupada**. Foi aberto em 1975, e ele mesmo viveu ali. O lugar do seu descanso final, o Samadhi, fica logo na entrada, em mármore branco.",
      table(
        ["Hora", "O que acontece"],
        [
          ["4h30", "Mangala Arati, a primeira cerimônia do dia"],
          ["5h às 7h", "Mantra com contas, chamado japa"],
          ["7h15, mais ou menos", "As imagens aparecem com roupa nova"],
          ["8h", "Aula sobre os livros sagrados"],
          ["Meio do dia", "Almoço oferecido a Krishna e descanso"],
          ["16h30", "O templo abre de novo"],
          ["19h", "Cerimônia da noite e canto longo"],
        ],
        "Horários comuns. Eles mudam no inverno e em festas; confira o quadro na entrada."
      ),
      "Devotos do mundo inteiro visitam o templo, e muitos moram perto. Se o seu inglês é pouco, procure quem fale espanhol ou português na hora do almoço. Costuma ser um bom momento para pedir dicas.",
      "A casa de hóspedes do templo enche rápido. Escreva com meses de antecedência, direto para eles. Nós cuidamos só do cab."
    ),
    S("Movimento Hare Krishna: do Brasil para a Índia",
      "O **movimento Hare Krishna** nasceu em Nova York em 1966 e chegou ao Brasil em 1973. Em 1978, os devotos compraram a fazenda Nova Gokula, perto de Pindamonhangaba, aos pés da Serra da Mantiqueira. Muitos brasileiros conheceram ali, ou em um restaurante vegetariano da sua cidade, o canto que se ouve em Vrindavan.",
      h3("O mantra Hare Krishna"),
      "Hare Krishna, Hare Krishna, Krishna Krishna, Hare Hare. Hare Rama, Hare Rama, Rama Rama, Hare Hare. São nomes de Deus. Os devotos repetem o **mantra** em um colar de 108 contas.",
      h3("O que é bhakti yoga"),
      "Não são posturas. **Bhakti yoga** é o caminho do amor e do serviço: cantar, cozinhar, limpar o templo e oferecer tudo a Krishna. Quem quer posturas e respiração deve olhar a página de [yoga em Rishikesh](" + L.yoga + ").",
      h3("Precisa ser devoto para visitar?"),
      "Não. O templo recebe todos. Basta roupa discreta, pés descalços e respeito. Se alguém oferecer um livro, aceite ou recuse com gentileza."
    ),
    S("Quem é Krishna? Radha, a flauta e as vacas",
      "**Krishna** é um dos deuses mais amados da Índia. Para muitos hindus, ele é uma forma de Vishnu. Para os Hare Krishnas, ele é o próprio Deus. Nas imagens, tem a pele azul, uma flauta e uma pena de pavão.",
      table(
        ["Nome", "Quem é"],
        [
          ["Radha", "A amada de Krishna; em Vrindavan, todos se cumprimentam com \"Radhe Radhe\""],
          ["Balaram", "O irmão mais velho, de pele clara"],
          ["Yashoda", "A mãe que o criou"],
          ["Gopis", "As pastoras que dançavam com ele"],
          ["Kamsa", "O rei mau que queria matá-lo"],
          ["Arjuna", "O guerreiro com quem ele fala na Bhagavad Gita"],
        ]
      ),
      "**Por que a vaca é sagrada na Índia?** Krishna cresceu como pastor, e a vaca dá leite sem pedir nada. Ela é vista como mãe. Por isso anda livre na rua, e ninguém a expulsa. No cab, tenha paciência: se uma vaca deitar na estrada, nós desviamos.",
      "Aprenda a dizer **\"Radhe Radhe\"**. Serve para bom dia, com licença e obrigado. Até o homem do riquixá responde com um sorriso."
    ),
    S("Bhagavad Gita: o livro e o lugar onde ela foi falada",
      "A **Bhagavad Gita** é a conversa entre Krishna e Arjuna antes de uma grande batalha. São 700 versos sobre dever, medo, morte e amor. Muitos brasileiros leem a versão comentada por Prabhupada.",
      "O lugar dessa conversa, segundo a tradição, não é Vrindavan. É **Kurukshetra**, a 160 km ao norte de Délhi. Em **Jyotisar**, uma árvore antiga marca o ponto. É um passeio de um dia de cab, ou uma parada na estrada para Amritsar.",
      ol(
        "Vá de manhã, quando há pouca gente.",
        "Leve o seu livro e leia um capítulo debaixo da árvore.",
        "Visite o lago Brahma Sarovar no fim da tarde.",
        "Peça o preço com a rota completa, porque fica do lado oposto de Vrindavan."
      ),
      "Muitos devotos fazem os dois lugares na mesma viagem: primeiro a terra da infância, depois a do ensinamento."
    ),
    {
      ...S("Templos de Vrindavan: quais visitar e em que ordem",
        "Dizem que Vrindavan tem mais de cinco mil templos. Com um dia inteiro, veja estes:",
        table(
          ["Templo", "Por que ir", "Dica"],
          [
            ["ISKCON Krishna Balaram", "Canto e devotos do mundo todo", "Comece por aqui, cedo"],
            ["Radha Raman", "Imagem pequena, com quase 500 anos", "Calmo e emocionante"],
            ["Banke Bihari", "O mais famoso entre os indianos", "Muito cheio; evite fim de semana"],
            ["Radha Damodar", "Prabhupada viveu aqui antes de ir ao Ocidente", "Peça para ver o quarto"],
            ["Govinda Dev", "Templo antigo de pedra vermelha", "Bom para ver a arquitetura"],
            ["Prem Mandir", "Mármore branco e luzes coloridas", "Deixe para a noite"],
            ["Nidhivan", "Jardim onde se diz que Krishna dança à noite", "Fecha ao anoitecer"],
          ]
        ),
        "**Banke Bihari:** no verão abre perto de 7h45 a 12h e de 17h30 a 21h30. No inverno, de 8h45 a 13h e de 16h30 a 20h30. As listas de 2026 não concordam entre si, então confirme no hotel.",
        "**Prem Mandir:** costuma abrir de manhã até o meio-dia e de novo das 16h30 às 20h30, com show de luz e água no começo da noite.",
        "Quase tudo fecha entre 12h e 16h. Use essas horas para almoçar e dormir. É o que a cidade inteira faz."
      ),
    },
    S("Mathura de cab: a cidade onde Krishna nasceu",
      "A tradição conta que Krishna nasceu em uma cela de prisão em **Mathura**, à meia-noite. O templo **Krishna Janmabhoomi** fica nesse ponto.",
      ol(
        "A segurança é forte. Celular, câmera, bolsa e chave eletrônica ficam no carro ou no armário.",
        "Leve passaporte e um pouco de dinheiro.",
        "Feche a visita antes do meio-dia ou volte depois das 16h.",
        "No fim da tarde, vá ao **Vishram Ghat**, onde há uma cerimônia pequena na beira do Yamuna.",
        "Prove o **peda**, doce de leite escuro que é a marca da cidade. Lembra um pouco o nosso doce de leite de corte."
      ),
      "Mathura é maior, mais barulhenta e menos turística. Duas ou três horas bastam. Veja também o [cab de Délhi para Mathura](/delhi-to-mathura-cab-service)."
    ),
    S("Govardhan, Barsana e Nandgaon: um dia na terra de Braj",
      "A região em volta de Vrindavan se chama **Braj**. Cada vila guarda uma história de Krishna.",
      h3("Govardhan"),
      "É a colina que Krishna levantou com um dedo para proteger o povo da chuva. Os peregrinos dão a volta nela a pé: cerca de **21 km**, de cinco a sete horas, muitos descalços. O cab deixa você antes do sol nascer e espera no final com água e meia seca. Quem não pode andar faz o caminho de riquixá elétrico.",
      h3("Radha Kund"),
      "Dois lagos lado a lado, muito sagrados para os devotos. Fica no caminho da volta de Govardhan. Fale baixo, pois muita gente está em oração.",
      h3("Barsana"),
      "A cidade de **Radha**, no alto de um morro. São muitos degraus, e a vista compensa.",
      h3("Nandgaon"),
      "Onde Krishna viveu quando menino. O pátio do templo é azul e cheio de desenhos.",
      "Barsana, Nandgaon e Govardhan no mesmo dia somam uns 130 km. Saia às 6h e volte no fim da tarde."
    ),
    {
      ...S("Holi em Vrindavan: o festival das cores da Índia",
        "O **Holi** é o **festival das cores**. No resto da Índia dura um ou dois dias. Em Braj, dura mais de uma semana. Em 2027, o dia principal é **22 de março**.",
        table(
          ["Festa", "Quando em 2027", "Como é"],
          [
            ["Lathmar Holi em Barsana", "Por volta de 16 ou 17 de março", "Mulheres batem com varas nos escudos dos homens"],
            ["Lathmar Holi em Nandgaon", "Um dia depois", "A mesma festa na vila vizinha"],
            ["Holi das flores", "Nos dias antes do principal", "Pétalas no lugar do pó"],
            ["Fogueiras", "21 de março, à noite", "O bem vence o mal"],
            ["Holi das cores", "22 de março", "Pó e água colorida para todo lado"],
          ],
          "Datas previstas. Os templos confirmam perto da festa."
        ),
        "**Verdade sem enfeite:** é lindo e também é duro. As ruas ficam lotadas, o empurrão é forte, e mulheres relatam toques sem permissão. Vá em grupo, com um homem de confiança ou um guia local, e saia se ficar desconfortável. Ver de um terraço é mais seguro.",
        ol(
          "Passe óleo no cabelo e na pele antes.",
          "Use roupa velha de manga comprida e óculos.",
          "Proteja o celular em saco plástico.",
          "Cubra o banco do cab com um lençol, ou leve roupa limpa para a volta.",
          "Reserve hotel e carro três meses antes."
        )
      ),
      photo: img("/fr/voyageurs-fete-holi-inde.webp", 455, 673, "Viajantes na festa das cores, o Holi", "Casal coberto de pó colorido segurando potes na cabeça durante a festa de Holi na Índia"),
    },
    S("Festas de Krishna em 2027: Janmashtami, Kartik e Gaura Purnima",
      table(
        ["Festa", "Data em 2027", "O que esperar"],
        [
          ["Gaura Purnima", "Por volta de 22 de março", "Dia de jejum e canto para os Hare Krishnas"],
          ["Janmashtami", "25 de agosto", "Nascimento de Krishna, festa até a meia-noite"],
          ["Radhashtami", "Cerca de duas semanas depois", "Dia de Radha, muito forte em Barsana"],
          ["Kartik", "De meados de outubro a meados de novembro", "Mês de velas e votos; muitos devotos estrangeiros"],
          ["Diwali", "29 de outubro", "Luzes em todas as casas"],
          ["Govardhan Puja", "Um ou dois dias depois do Diwali", "Montanha de comida oferecida a Krishna"],
        ],
        "As datas seguem a lua e podem variar um dia entre templos."
      ),
      "**Kartik** é a nossa sugestão para quem viaja pela fé. O clima é bom, há canto todas as noites e você acende uma vela para Krishna. **Janmashtami** cai na época das chuvas, com calor e multidão. Nesse dia, o carro para longe, e você caminha bastante.",
      "No dia 29 de outubro e perto dele, a estrada entre Délhi e Agra enche. Saia antes das 6h."
    ),
    S("Roteiro em Vrindavan: 1, 2 ou 3 dias",
      h3("Um dia"),
      "Saída às 5h de Délhi. ISKCON às 8h30, Radha Raman, almoço vegetariano, descanso, Prem Mandir aceso e volta. Você chega perto das 23h. É possível, mas cansa.",
      h3("Dois dias"),
      "No primeiro, templos de Vrindavan com calma e canto da noite. No segundo, Mangala Arati às 4h30, café da manhã, Mathura e volta. É o melhor equilíbrio.",
      h3("Três dias"),
      "Some Govardhan e Radha Kund. Ou siga para Agra e veja o Taj Mahal no terceiro dia, se não for sexta-feira.",
      table(
        ["Plano com cab", "Sedã", "Innova Crysta"],
        [
          ["2 dias: Vrindavan e Mathura", fare(6500), fare(9000)],
          ["3 dias: com Agra", fare(9750), fare(13500)],
          ["5 dias: com Agra e Jaipur", fare(16250), fare(22500)],
        ],
        "250 km por dia, combustível e diária do motorista. Pedágio, estacionamento, taxas e GST são à parte."
      ),
      "Horários e ingresso de Agra estão em [cab para o Taj Mahal](" + L.taj + "). O caminho até Jaipur está em [cab no Triângulo Dourado](" + L.jaipur + ")."
    ),
    S("Macacos, óculos e outras dicas de Vrindavan",
      "Os macacos de Vrindavan são famosos. Eles pegam os óculos do seu rosto em um segundo e só devolvem em troca de um suco. Parece engraçado até acontecer.",
      ol(
        "Guarde óculos, chapéu e celular perto do Banke Bihari e do Nidhivan.",
        "Se usa grau, leve um par reserva ou lentes.",
        "Não olhe nos olhos nem mostre comida.",
        "Se pegarem algo, peça ajuda a um comerciante. Não puxe de volta.",
        "Mordida ou arranhão pede médico no mesmo dia, por causa da raiva."
      ),
      "**Outros cuidados:** não dê dinheiro a quem se diz sacerdote e escreve o seu nome em um livro. Sapatos somem na porta dos templos cheios, então use sandália simples. E evite caminhar sozinho nos becos depois das 21h."
    ),
    {
      ...S("O que vestir e como se portar nos templos",
      table(
        ["Pode", "Evite"],
        [
          ["Calça ou saia longa", "Short e saia curta"],
          ["Blusa que cubra os ombros", "Regata e decote"],
          ["Xale leve na bolsa", "Cinto e bolsa de couro dentro do templo"],
          ["Pés limpos ou meia", "Entrar de sapato"],
          ["Receber a comida com a mão direita", "Recusar jogando fora"],
          ["Sentar com as pernas cruzadas", "Apontar os pés para o altar"],
        ]
      ),
      "Muitas brasileiras compram um sári no primeiro dia. As lojas da rua do ISKCON ensinam a vestir em cinco minutos. Para homens, o dhoti é um pano longo enrolado na cintura. Ninguém exige, e todos gostam de ver.",
      "Fotos do altar são proibidas em vários templos, como o Banke Bihari. Procure a placa, ou pergunte."
    ),
      photo: img("/tour-photos/travellers-with-local-women-in-bright-saris.jpg", 1400, 1000, "Viajantes com mulheres de sári", "Três viajantes ao lado de quatro mulheres indianas com saris coloridos em um jardim"),
    },
    S("Um dia de devoto em Vrindavan, hora por hora",
      "Quer viver a cidade por dentro, e não só fotografar? Siga o ritmo dos moradores por um dia:",
      table(
        ["Hora", "O que fazer"],
        [
          ["4h00", "Banho e roupa limpa"],
          ["4h30", "Mangala Arati no Krishna Balaram"],
          ["5h30", "Mantra com contas no pátio, ainda escuro"],
          ["8h00", "Aula e café da manhã simples"],
          ["9h30", "Caminhada até Radha Damodar e Radha Raman"],
          ["12h30", "Almoço do templo e descanso"],
          ["16h30", "Passeio de barco no Yamuna, em Keshi Ghat"],
          ["18h30", "Canto e cerimônia da noite"],
          ["20h30", "Jantar leve e cama"],
        ]
      ),
      "Nesse dia, você quase não precisa do cab. Deixe o motorista descansar e marque Mathura ou Govardhan para o seguinte.",
      "**Keshi Ghat** é a escadaria mais bonita do rio Yamuna em Vrindavan, com um palácio antigo de pedra. Os barqueiros pedem um preço alto a estrangeiros: combine o valor do barco inteiro, e não por pessoa."
    ),
    S("Viagem a Vrindavan pela primeira vez: o que esperar",
      "Quem leu sobre Vrindavan nos livros imagina bosques e silêncio. A cidade de hoje tem obras, buzinas, lixo e prédios novos. Muitos devotos contam que levaram um susto no primeiro dia e choraram de saudade no último.",
      ol(
        "**Dê tempo.** A cidade se mostra de madrugada e à noite, e não ao meio-dia.",
        "**Ande por becos pequenos.** Os templos menores guardam o clima antigo.",
        "**Sente e ouça.** Uma hora de canto vale mais do que dez fotos.",
        "**Ajude com critério.** Há muitas viúvas e pessoas pobres. Dê comida, ou doe a uma casa conhecida.",
        "**Cuide do corpo.** Água, sono e comida simples. Fé não substitui soro."
      ),
      "Escreva em um papel, antes de viajar, o que você veio buscar. Pode ser uma promessa, uma dúvida ou só curiosidade. Nos dias de multidão e calor, essa frase ajuda a lembrar por que você está ali, e a escolher o que deixar de lado.",
      "Não é devoto e viaja com alguém que é? Um dia e meio costuma ser um bom acordo. Depois, Agra agrada aos dois.",
      "Com crianças, conte antes as histórias de Krishna menino: o roubo da manteiga, a serpente no rio, a colina no dedo. Elas vão procurar cada cena no jardim iluminado do Prem Mandir."
    ),
    S("Compras em Vrindavan: o que levar para o Brasil",
      table(
        ["Produto", "Dica"],
        [
          ["Colar de contas de tulsi", "Peça na loja do templo; há muita imitação na rua"],
          ["Saquinho para o colar", "Bordado, leve e barato; bom presente"],
          ["Roupas para imagens", "Leve a medida da sua imagem"],
          ["Livros", "Há títulos em português; pesam na mala"],
          ["Incenso e óleo", "Embrulhe bem, porque vazam"],
          ["Harmônio e tambor", "Compre com capa rígida e veja a regra da companhia aérea"],
        ]
      ),
      "Produtos de planta e semente podem ser barrados na chegada ao Brasil. Consulte a regra do Vigiagro antes de comprar colares e sementes em quantidade.",
      "O peda e outros doces de leite também têm restrição. Coma tudo na Índia. É a melhor solução, e a mais gostosa."
    ),
    S("Comida em Vrindavan: prasadam e cozinha sem cebola",
      "A comida do templo se chama **prasadam**. Ela é oferecida a Krishna antes de ser servida. Não leva carne, peixe, ovo, cebola nem alho. Mesmo assim é cheia de sabor.",
      ol(
        "**Restaurante do ISKCON:** pratos indianos e alguns ocidentais.",
        "**Kachori e jalebi:** fritura salgada e doce em espiral, no café da manhã.",
        "**Lassi em copo de barro:** iogurte doce e grosso.",
        "**Khichdi:** arroz com lentilha, leve para o estômago cansado.",
        "**Peda:** doce de leite e cardamomo, ótimo com chá."
      ),
      "Não há carne nem álcool na área sagrada, e não peça. Beba água lacrada. O leite de rua é fresco, mas pode pesar em quem acabou de chegar do Brasil."
    ),
    S("Onde ficar em Vrindavan",
      table(
        ["Lugar", "Para quem", "Carro na porta?"],
        [
          ["Casa de hóspedes do ISKCON", "Devotos", "Perto, conforme o dia"],
          ["Raman Reti", "Quem quer andar até o templo", "Quase sempre"],
          ["Estrada de Chhatikara", "Famílias, hotéis novos", "Sim"],
          ["Perto do Banke Bihari", "Quem gosta do centro antigo", "Não"],
        ]
      ),
      "Quem fica mais de uma semana costuma alugar um quarto em um ashram ou apartamento de devoto. Veja antes se há filtro de água, rede contra macacos na janela e gerador.",
      "No fim de semana, Délhi inteira desce para Vrindavan. Se puder, chegue no domingo à noite e saia na sexta de manhã."
    ),
    S("Mayapur e outros lugares Hare Krishna na Índia",
      "**Mayapur** é a sede mundial da ISKCON e fica longe de Vrindavan: no leste, a 130 km de Calcutá. É preciso voar de Délhi a Calcutá, e de lá seguir por estrada. O nosso cab atende o norte, então esse trecho você combina com o templo.",
      table(
        ["Lugar", "Ligação com Krishna", "Como ir"],
        [
          ["Mayapur", "Nascimento de Chaitanya", "Voo até Calcutá"],
          ["Jagannath Puri", "Templo de Jagannath; estrangeiro não entra", "Voo até Bhubaneswar"],
          ["Dwarka", "O reino de Krishna adulto", "Voo até Jamnagar ou Rajkot"],
          ["Kurukshetra", "Onde a Gita foi falada", "Cab desde Délhi"],
          ["Templo ISKCON de Délhi", "Bom para o primeiro dia", "Cab dentro da cidade"],
        ]
      ),
      "Com quinze dias, um plano comum entre brasileiros é Vrindavan, Kurukshetra e depois um voo para Mayapur. Com dez, fique só no norte e vá também a [Varanasi, no Rio Ganges](" + L.ganges + ")."
    ),
    S("Grupo de devotos: van de Délhi a Vrindavan",
      `Um grupo de dez pessoas vai bem na van de 12 lugares, por ${fare(6000)} por dia. Dois dias saem por ${fare(12000)}, ou ${real(1200)} para cada um. Harmônio, tambor e malas entram na conta do espaço, então avise.`,
      "A van para na entrada da cidade, e os riquixás elétricos fazem o resto. Combine um só lugar de encontro para todos os dias. O portão do ISKCON é o mais fácil.",
      "Como montar o grupo, dividir custos e organizar a chegada está em [van e cab para grupo na Índia](" + L.group + ")."
    ),
    {
      ...S("Todos os veículos e preços por dia",
      fleetTable("br", [3, 5], "Para viagens de vários dias: 250 km por dia e diária do motorista. R$ 1 vale cerca de ₹16,36. Pedágio, estacionamento, taxa estadual e GST são à parte."),
      "Para duas pessoas com malas de um mês, o sedã serve. Três pessoas com bagagem grande ficam melhor na Ertiga ou na Crysta. Livros pesam: conte as caixas que você vai trazer."
    ),
      photo: img("/guest-photos/senior-guests-garlands-bouquet-from-driver-innova.jpg", 1600, 1200, "Motorista recebe passageiros com flores", "Motorista de camisa branca entrega flores a quatro passageiros com guirlandas ao lado de um cab branco"),
    },
    S("Como reservar o cab para Vrindavan",
      ol(
        "Mande a data e o lugar da busca pelo [WhatsApp](" + WA + ").",
        "Diga se quer só ida, um dia ou mais.",
        "Conte quais templos e vilas quer visitar.",
        "Receba o preço por escrito e pague 15%.",
        "Na véspera, chegam nome, telefone e placa do motorista."
      ),
      "Quer chegar para o Mangala Arati das 4h30? Durma em Vrindavan na noite anterior. Dirigir de madrugada não é seguro, e você vai cantar melhor descansado.",
      "Antes de tudo, veja o [visto e a vacina de febre amarela](" + L.visa + "). A rota detalhada, em inglês, está em [cab de Délhi para Vrindavan](/delhi-to-vrindavan-cab-service), e os outros serviços em [cab na Índia para brasileiros](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Onde fica Vrindavan?", "No estado de Uttar Pradesh, norte da Índia, entre Délhi e Agra. São cerca de 180 km de Délhi e 75 km de Agra."),
    Q("Quanto custa o cab de Délhi para Vrindavan?", `Sedã só ida: ${fare(3717)}. Ida e volta no mesmo dia: ${fare(5229)}. GST e motorista já estão incluídos; pedágio, estacionamento e taxa de entrada, não.`),
    Q("Quanto tempo leva de Délhi a Vrindavan?", "De três horas a três horas e meia. Em fim de semana e dia de festa, conte mais uma ou duas horas."),
    Q("Posso ir do aeroporto de Délhi direto para Vrindavan?", "Sim, se o voo pousar de manhã ou até o meio-dia. Se chegar à noite, durma em Délhi e saia cedo."),
    Q("Qual é o templo Hare Krishna de Vrindavan?", "É o Krishna Balaram Mandir, da ISKCON, aberto em 1975. Ali fica o Samadhi de Srila Prabhupada."),
    Q("Quem não é devoto pode entrar no templo Hare Krishna?", "Pode. Use roupa discreta, tire os sapatos e siga as regras de foto."),
    Q("O que significa Hare Krishna?", "São nomes de Deus usados em um canto. \"Hare\" chama a energia divina, e \"Krishna\" quer dizer o todo atraente."),
    Q("Onde Krishna nasceu?", "Em Mathura, segundo a tradição. A cidade fica a 12 km de Vrindavan."),
    Q("Quando é o Holi em 2027?", "O dia principal é 22 de março. Em Barsana e Vrindavan as festas começam cerca de uma semana antes."),
    Q("Quando é o Janmashtami em 2027?", "Em 25 de agosto. A festa principal acontece à meia-noite."),
    Q("Dá para visitar Vrindavan e o Taj Mahal na mesma viagem?", `Dá. Agra fica a uma hora e meia. Três dias de sedã custam ${fare(9750)}. Lembre que o Taj Mahal fecha às sextas.`),
    Q("O cab chega até o templo Banke Bihari?", "Não. A área antiga é fechada para carros, principalmente no fim de semana. Você segue a pé ou de riquixá elétrico."),
    Q("Os macacos de Vrindavan são perigosos?", "Eles roubam óculos e celulares e podem morder. Guarde tudo na bolsa e não mostre comida. Se houver mordida, procure um médico no mesmo dia."),
    Q("Qual é a melhor época para ir a Vrindavan?", "De outubro a março. O mês de Kartik, entre outubro e novembro, é o preferido dos devotos."),
    Q("Qual é a distância de Vrindavan a Mayapur?", "Mais de 1.300 km. O melhor caminho é voltar a Délhi e voar até Calcutá."),
    Q("Vocês reservam quarto no templo?", "Não. Escreva direto para a casa de hóspedes do ISKCON ou para o ashram. Nós cuidamos do cab e do motorista."),
  ],
}
