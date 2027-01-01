import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, L, fare, real, img, type BrPage } from "./shared"

// Checked 1 January 2027. Trips = days x (250 km x rate + ₹500); distances are road estimates.
// Jaipur fees for foreign visitors from 1 January 2026 (Amber 1,000; Hawa Mahal, Jantar Mantar, Nahargarh, Albert Hall 600): Pink City Post, 29 December 2025. Other sites still show older prices, so the page says to check.
// Caminho das Índias: first scenes filmed from 1 October 2008 in Jaipur and Agra (Wikipedia, Guia da Semana).
// Keyword Planner, Brazil, Dec 2025 to Nov 2026: caminho das indias: 10k to 100k a month. jaipur, udaipur, udaipur india, jodhpur, jodhpur india, rajastão, templo dos ratos, sari indiano, roupas indianas: 1k to 10k.
// jaipur india, hawa mahal, forte amber, amber fort, jaisalmer, pushkar, bikaner, karni mata, deserto de thar, chand baori, triangulo dourado, rajastao india, elefantes na india, joias indianas: 100 to 1k.
// triangulo dourado india, cidade rosa india, cidade azul india, palacio dos ventos, ranthambore, tigre india, abhaneri: 10 to 100.
export const jaipur: BrPage = {
  slug: "cab-jaipur-triangulo-dourado",
  navTitle: "Cab em Jaipur e Triângulo Dourado",
  navNote: "Preço de 3 a 10 dias, Forte Amber, Hawa Mahal, Jodhpur, Udaipur e deserto",
  metaTitle: "Cab em Jaipur e Triângulo Dourado: preço e roteiro",
  metaDescription: "Cab em Jaipur, Triângulo Dourado e Rajastão: 4 dias de sedã por ₹13.000 (R$ 795). Forte Amber, Hawa Mahal, Jodhpur, Udaipur e deserto de Thar.",
  h1: "Cab em Jaipur e no Triângulo Dourado",
  h1Tagline: "Palácios do Rajastão com motorista",
  h1Stacked: true,
  primaryKeyword: "jaipur",
  ctaHeading: "Peça o preço do cab para Jaipur",
  intro: "**Jaipur** é a **Cidade Rosa** da Índia e a porta do **Rajastão**, a terra dos palácios que o Brasil conheceu na novela **Caminho das Índias**. Com um **cab e motorista**, você junta Délhi, Agra e Jaipur no **Triângulo Dourado** ou segue até Jodhpur, Udaipur e o deserto. Veja preços, ingressos e quantos dias reservar.",
  quick: {
    q: "Quanto custa o Triângulo Dourado de cab?",
    a: `No sedã, **3 dias custam ${fare(9750)}, 4 dias ${fare(13000)} e 5 dias ${fare(16250)}**. Para quatro ou cinco pessoas, a Innova Crysta custa **${fare(18000)} por 4 dias**. O preço é do carro, com motorista, combustível e até 250 km por dia. A volta toda entre **Délhi, Agra e Jaipur** soma cerca de 750 km.`,
  },
  hero: img("/tour-photos/hawa-mahal-jaipur-pink-facade.jpg", 1400, 1000, "Hawa Mahal, o Palácio dos Ventos, em Jaipur", "Fachada rosa do Hawa Mahal em Jaipur com centenas de janelas pequenas"),
  sections: [
    S("Preço do Triângulo Dourado na Índia, de 3 a 6 dias",
      table(
        ["Dias", "Sedã", "Ertiga", "Innova Crysta", "Para quem"],
        [
          ["3", fare(9750), fare(12000), fare(13500), "Quem tem só um fim de semana longo"],
          ["4", fare(13000), fare(16000), fare(18000), "Casal e amigos, o mais pedido"],
          ["5", fare(16250), fare(20000), fare(22500), "Família e pais"],
          ["6", fare(19500), fare(24000), fare(27000), "Quem quer ver tigres"],
        ],
        "Preço por veículo, com 250 km por dia, combustível e diária do motorista. Pedágio, estacionamento, taxa estadual e GST são à parte."
      ),
      `**Por pessoa:** quatro dias no sedã para três amigas dão ${real(13000 / 3)} cada. Na Crysta, para quatro pessoas, ${real(4500)} cada.`,
      "**Por que se chama Triângulo Dourado?** No mapa, Délhi, Agra e Jaipur formam um triângulo quase perfeito. O \"dourado\" vem da riqueza dos palácios e da cor do fim da tarde. Não confunda com a região de mesmo nome entre Tailândia, Laos e Mianmar."
    ),
    S("Roteiro do Triângulo Dourado em 4 dias de cab",
      table(
        ["Dia", "Estrada", "Visitas"],
        [
          ["1", "Délhi a Agra, 230 km", "Forte de Agra e fim de tarde no jardim Mehtab Bagh"],
          ["2", "Agra a Jaipur, 240 km", "Taj Mahal cedo, Fatehpur Sikri e Chand Baori"],
          ["3", "Jaipur, sem estrada longa", "Forte Amber, Hawa Mahal, Palácio da Cidade"],
          ["4", "Jaipur a Délhi, 280 km", "Mercado de manhã, chegada no fim da tarde"],
        ]
      ),
      "Dá para girar ao contrário, com Jaipur primeiro. Faça isso se o segundo ou o terceiro dia cair em uma sexta-feira, quando o Taj Mahal fecha. É a mesma distância e o mesmo preço.",
      "**O dia 2 é cheio, mas bonito.** Você vê o nascer do sol no mármore branco, almoça ao lado de uma cidade abandonada e dorme na Cidade Rosa. Saia de Agra até as 10h30 para não chegar a Jaipur no escuro.",
      "Horários e ingresso da primeira parte estão em [cab para o Taj Mahal](" + L.taj + "). Quem prefere um plano pronto em outro número de dias pode ver [3 dias](/golden-triangle-3-days), [4 dias](/golden-triangle-4-days) e [6 dias](/golden-triangle-6-days)."
    ),
    {
      ...S("O que fazer em Jaipur, a Cidade Rosa da Índia",
        "Em 1876, Jaipur pintou as casas de rosa para receber um príncipe inglês. A cor ficou, e hoje é regra no centro antigo. Na prática, é um tom de barro que brilha no fim da tarde.",
        ol(
          "**Forte Amber:** o principal. Reserve três horas.",
          "**Hawa Mahal:** o Palácio dos Ventos, com 953 janelas pequenas.",
          "**Palácio da Cidade:** a família real ainda mora em uma parte. Procure o pátio das quatro portas pintadas.",
          "**Jantar Mantar:** relógios de sol gigantes, feitos há quase 300 anos.",
          "**Jal Mahal:** palácio dentro de um lago. Só se vê da margem.",
          "**Forte Nahargarh:** o melhor pôr do sol sobre a cidade.",
          "**Albert Hall:** museu iluminado à noite.",
          "**Galta Ji:** templo entre pedras, com piscinas e muitos macacos."
        ),
        "Não faça tudo em um dia. Com duas noites, divida: forte e palácios de manhã, descanso no calor e mercado depois das 17h."
      ),
      photo: img("/tour-photos/jantar-mantar-jaipur-sundial.jpg", 1400, 1000, "Jantar Mantar em Jaipur", "Instrumento de astronomia vermelho e branco do Jantar Mantar com palmeiras ao fundo"),
    },
    S("Ingressos em Jaipur: preço para estrangeiros",
      "Os monumentos do governo do Rajastão ficaram mais caros em janeiro de 2026. Muitos blogs ainda mostram o valor antigo. Use esta lista para montar o orçamento:",
      table(
        ["Lugar", "Estrangeiro", "Dica"],
        [
          ["Forte Amber", fare(1000), "Chegue na abertura, às 8h"],
          ["Hawa Mahal", fare(600), "Por fora é grátis, e é a melhor parte"],
          ["Jantar Mantar", fare(600), "Vá com guia, senão são só pedras"],
          ["Forte Nahargarh", fare(600), "Fim da tarde"],
          ["Albert Hall", fare(600), "Bonito também só de fora"],
          ["Palácio da Cidade", "Confira no dia", "É particular e tem vários tipos de ingresso"],
        ],
        "Valores publicados pelo jornal Pink City Post em 29 de dezembro de 2025. Confirme na bilheteria, pois podem ter mudado."
      ),
      `Forte Amber, Hawa Mahal e Jantar Mantar somam ${fare(2200)} por pessoa. Se quiser gastar menos, entre só no forte e veja o resto por fora: ${fare(1000)}.`,
      "Brasileiro não tem desconto especial. Estudante estrangeiro pode ter preço menor em alguns lugares, com carteira internacional. Pergunte antes de pagar."
    ),
    {
      ...S("Forte Amber: como visitar com cab",
        "O **Forte Amber** fica a 11 km do centro, no alto de uma colina. Por fora é uma muralha. Por dentro há jardins, pátios e a **Sala dos Espelhos**, onde uma só vela parecia um céu cheio de estrelas.",
        h3("Como subir"),
        ol(
          "**A pé:** 15 minutos por uma rampa. É o nosso conselho de manhã.",
          "**Jipe:** para quem tem dificuldade de andar. Combine ida e volta.",
          "**Elefante:** não recomendamos."
        ),
        "**Sobre os elefantes na Índia:** grupos de proteção animal criticam esse passeio, pelo peso, pelo calor e pela forma de treino. Se quer ver elefantes, procure na floresta, em parques como Corbett. A foto é melhor, e o animal está livre.",
        "O cab espera no estacionamento de baixo. Na descida, pare no lago Maota: dali o forte inteiro cabe na foto.",
        "À noite, às vezes, há um show de luz e som em inglês. Pergunte no hotel se está funcionando."
      ),
      photo: img("/tour-photos/amber-fort-jaipur-two-travellers-by-maota-lake.jpg", 1400, 788, "Forte Amber e lago Maota, Jaipur", "Duas viajantes apoiadas no muro do lago Maota com o Forte Amber na colina ao fundo"),
    },
    S("Um dia em Jaipur de cab, hora por hora",
      table(
        ["Hora", "Onde", "Por quê"],
        [
          ["7h30", "Café em frente ao Hawa Mahal", "Sol na fachada e rua ainda vazia"],
          ["8h30", "Forte Amber", "Antes dos ônibus de turismo"],
          ["11h30", "Lago Maota e Jal Mahal", "Duas paradas rápidas para foto"],
          ["12h30", "Almoço", "Peça uma refeição completa do Rajastão"],
          ["14h00", "Palácio da Cidade e Jantar Mantar", "Um ao lado do outro"],
          ["16h00", "Hotel", "Piscina ou soneca"],
          ["17h30", "Forte Nahargarh", "Pôr do sol com a cidade embaixo"],
          ["19h30", "Jantar", "Volta tranquila com o cab"],
        ]
      ),
      "O segundo dia fica para os mercados, o templo Galta Ji e uma vila de tecidos. Se só tiver um dia, corte o Jantar Mantar e fique mais tempo no forte.",
      "O motorista conhece a hora em que cada rua enche. Mostre a ele o seu plano na noite anterior, e pergunte se a ordem faz sentido. Muitas vezes ele troca dois lugares e poupa uma hora."
    ),
    S("Hawa Mahal, o Palácio dos Ventos",
      "O **Hawa Mahal** parece um prédio de cinco andares, mas é quase só uma parede. As mulheres da corte não podiam ser vistas na rua. Das janelinhas, elas olhavam as festas sem ninguém saber. O vento que passa pelos buracos refresca tudo, e daí vem o nome.",
      "**Melhor foto:** do café em frente, no andar de cima, entre 7h30 e 9h. O sol bate direto na fachada. Peça um café e fique o tempo que quiser.",
      "Na calçada do lado de baixo também funciona, mas cuidado com as motos. O cab não pode parar ali. O motorista deixa você na esquina e volta quando você chamar."
    ),
    S("Caminho das Índias: lugares do Rajastão que lembram a novela",
      "Em 2009, a novela **Caminho das Índias** encheu as casas do Brasil de saris, danças e palavras em hindi. As primeiras cenas foram gravadas em outubro de 2008 em **Jaipur e Agra**. O resto da \"Índia\" foi construído em estúdio, no Rio. Estes lugares têm o mesmo clima:",
      table(
        ["O que você lembra", "Onde sentir isso"],
        [
          ["Palácios com arcos e pátios", "Palácio da Cidade, em Jaipur"],
          ["Mercado de tecidos coloridos", "Johari Bazaar e Bapu Bazaar, em Jaipur"],
          ["Lago com palácio no meio", "Udaipur"],
          ["Camelos e areia", "Jaisalmer, no deserto de Thar"],
          ["Casas azuis", "Jodhpur"],
          ["Rio sagrado e velas", "Varanasi, no Ganges"],
        ]
      ),
      "A palavra \"are baba\", que virou moda no Brasil, existe mesmo. É um jeito de dizer \"meu Deus!\" ou \"que isso!\". Use com o motorista em um engarrafamento, e ele vai rir.",
      "A novela também falava de castas. É um assunto sério na Índia real. Ouça com respeito, e evite perguntar a casta de alguém que acabou de conhecer."
    ),
    {
      ...S("Rajastão de cab: roteiro de 10 dias",
        table(
          ["Dia", "Trajeto", "Distância"],
          [
            ["1", "Délhi a Jaipur", "280 km"],
            ["2", "Jaipur", "Passeios na cidade"],
            ["3", "Jaipur a Pushkar", "150 km"],
            ["4", "Pushkar a Jodhpur", "190 km"],
            ["5", "Jodhpur", "Passeios na cidade"],
            ["6", "Jodhpur a Udaipur por Ranakpur", "250 km"],
            ["7", "Udaipur", "Lagos e palácio"],
            ["8", "Udaipur a Bundi", "270 km"],
            ["9", "Bundi a Agra", "370 km"],
            ["10", "Taj Mahal e volta a Délhi", "230 km"],
          ],
          `Cerca de 1.800 a 2.000 km. Sedã ${fare(32500)}, Ertiga ${fare(40000)}, Innova Crysta ${fare(45000)}.`
        ),
        "O dia 9 é o mais longo, com umas oito horas. Se isso assusta, termine em Udaipur e volte de avião. Nesse caso peça outro preço, porque o carro precisa voltar vazio para Délhi, e essa volta entra na conta.",
        "**Com 12 a 14 dias**, ponha Jaisalmer entre Pushkar e Jodhpur. São mais dois dias de estrada, mas a noite no deserto compensa."
      ),
      photo: img("/tour-photos/udaipur-lakeside-palace-pool-and-domes.jpg", 1100, 800, "Palácio na beira do lago em Udaipur", "Cúpulas amarelas, flores e piscina de um palácio na beira do lago em Udaipur"),
    },
    {
      ...S("Jodhpur, Udaipur e Jaisalmer: qual escolher?",
        "Com poucos dias, você talvez precise escolher uma. Veja a diferença:",
        table(
          ["Cidade", "Apelido", "O melhor", "Distância de Jaipur"],
          [
            ["Jodhpur", "Cidade Azul", "Forte Mehrangarh no alto da rocha", "340 km"],
            ["Udaipur", "Cidade dos Lagos", "Barco ao pôr do sol no lago Pichola", "400 km"],
            ["Jaisalmer", "Cidade Dourada", "Forte onde ainda mora gente, e deserto", "560 km"],
          ]
        ),
        "**Jodhpur** é forte e barulhenta. As casas azuis ficam melhores vistas do alto do forte. Há uma tirolesa sobre o muro para quem tem coragem.",
        "**Udaipur** é calma. Ótima para o fim da viagem, para casais e para quem cansou de buzina.",
        "**Jaisalmer** fica longe, mas não se parece com nada. Casas cor de areia, com janelas que parecem renda de pedra.",
        "Distâncias e preços de cada rota: [cab para Jodhpur](/delhi-to-jodhpur-cab-service), [cab para Udaipur](/delhi-to-udaipur-cab-service) e [cab para Jaisalmer](/delhi-to-jaisalmer-cab-service)."
      ),
      photo: img("/tour-photos/jodhpur-blue-lane-seen-from-above.jpg", 800, 533, "Rua da Cidade Azul, Jodhpur", "Rua estreita com casas pintadas de azul em Jodhpur vista de cima"),
    },
    S("Deserto de Thar: noite em tenda e passeio de camelo",
      "O **deserto de Thar** fica perto da fronteira com o Paquistão. As dunas mais visitadas são as de Sam, a 40 km de Jaisalmer.",
      ol(
        "Chegue às dunas uma hora e meia antes do pôr do sol.",
        "O passeio de camelo dura de 30 minutos a uma hora. Sente inclinado para trás quando ele se levantar.",
        "Escolha um camelo com boa aparência e sem feridas. Se não gostar do que vê, vá de jipe ou a pé.",
        "Jantar com música e dança em volta do fogo.",
        "De manhã cedo, suba uma duna sozinho. É o melhor momento."
      ),
      "Em dezembro e janeiro a noite chega perto de 5 °C. De abril a junho, o dia passa de 43 °C, e não vale a pena ir. Escolha uma tenda com banheiro próprio, e pergunte se há aquecedor ou ventilador.",
      "Para quem tem pouco tempo, **Pushkar** também tem camelos e areia, a apenas três horas de Jaipur. É uma versão pequena, mas dá para sentir."
    ),
    S("Templo dos ratos em Bikaner: Karni Mata",
      "Sim, ele existe. O **templo dos ratos**, ou **Karni Mata**, fica em Deshnok, a 30 km de **Bikaner**. Milhares de ratos vivem ali, comem doces e bebem leite em tigelas grandes. Os devotos acreditam que eles são filhos da deusa renascidos.",
      ol(
        "Você entra sem sapato. Leve uma meia velha e jogue fora depois.",
        "Ande arrastando o pé, para não pisar em nenhum.",
        "Ver um rato branco é sinal de sorte.",
        "Um rato passar por cima do seu pé também.",
        "Não toque e não coma nada ali."
      ),
      "Fica fora do caminho mais comum. Encaixe entre Jaipur e Jaisalmer, com uma noite em Bikaner, que tem um forte enorme e quase vazio. Se você tem medo de ratos, espere no cab com ar-condicionado. Ninguém vai julgar."
    ),
    {
      ...S("Ver tigres na Índia: Ranthambore perto de Jaipur",
        "**Ranthambore** é um dos melhores lugares do mundo para ver **tigre na Índia** solto. Fica a 160 km de Jaipur, de três a quatro horas.",
        table(
          ["Ponto", "O que saber"],
          [
            ["Safári", "Manhã e tarde, cerca de 3 horas e meia"],
            ["Veículo", "Jipe de 6 lugares ou caminhão aberto de 20"],
            ["Reserva", "No site oficial do governo, semanas antes, com passaporte"],
            ["Época", "De outubro a junho; no calor de abril e maio se vê mais"],
            ["Chance", "Ninguém pode garantir; faça dois ou três safáris"],
          ]
        ),
        "O nosso cab leva você até o hotel perto do parque. Dentro, só entram os veículos do próprio parque. O Triângulo Dourado com Ranthambore pede seis dias; veja o [roteiro com tigres](/golden-triangle-with-ranthambore-cab).",
        "Use roupa verde ou bege e leve casaco. Às 6h da manhã, em carro aberto, faz mais frio do que você imagina."
      ),
      photo: img("/guest-photos/ranthambore-tiger-in-golden-grass.jpg", 1600, 999, "Tigre em Ranthambore", "Tigre andando no capim dourado do parque de Ranthambore"),
    },
    S("Chand Baori em Abhaneri: a escada do caminho",
      "Entre Agra e Jaipur, um desvio curto leva a **Abhaneri**, uma vila com um poço de mais de mil anos. O **Chand Baori** tem 3.500 degraus em forma de losango, que descem uns 20 metros. Parece um desenho impossível.",
      "A visita leva 40 minutos. Hoje não se pode descer até o fundo, e uma grade protege a borda. O melhor ângulo é no canto do lado da entrada, com o sol alto.",
      "Peça essa parada na hora da reserva. Ela soma perto de uma hora ao dia, e fica melhor do que mais uma loja de tapetes."
    ),
    S("Pushkar e Ajmer: parada calma no caminho",
      "**Pushkar** é uma cidade pequena em volta de um lago sagrado. Tem um dos poucos templos de **Brahma** do mundo, cafés no terraço e ruas onde se anda devagar. Fica a três horas de Jaipur.",
      ol(
        "Chegue depois do almoço e caminhe pela margem. Tire os sapatos perto da água.",
        "Suba ao templo Savitri, de teleférico ou a pé, para o pôr do sol.",
        "Na beira do lago, homens oferecem flores e uma oração rápida, e depois pedem muito dinheiro. Agradeça e siga.",
        "Compre anéis de prata e roupas leves. Os preços são melhores que em Jaipur.",
        "Durma uma noite e saia cedo para Jodhpur."
      ),
      "A cidade é vegetariana e não vende álcool. Ao lado fica **Ajmer**, com um santuário sufi muito visitado por muçulmanos e hindus. Cubra a cabeça para entrar, e deixe a bolsa no cab. O roteiro pronto está em [Triângulo Dourado com Pushkar](/golden-triangle-with-pushkar-cab)."
    ),
    S("Comida do Rajastão: o que provar",
      table(
        ["Prato", "O que é", "Pimenta"],
        [
          ["Dal baati churma", "Lentilha, bolinha de trigo assada e farofa doce", "Média"],
          ["Laal maas", "Carne de cabrito em molho vermelho", "Muito forte"],
          ["Gatte ki sabzi", "Bolinhos de grão-de-bico com iogurte", "Média"],
          ["Pyaaz kachori", "Salgado frito com cebola", "Média"],
          ["Ghevar", "Doce em forma de favo de mel", "Nenhuma"],
          ["Lassi", "Iogurte batido, em copo de barro", "Nenhuma"],
        ]
      ),
      "A farofa do churma é doce e surpreende qualquer brasileiro. Já o laal maas arde de verdade. Se não está acostumado, divida um prato e peça arroz ao lado.",
      "Em Jaipur há jantares com música e dança em que a comida é servida sem parar. São turísticos, mas divertidos com crianças e grupos. O motorista espera do lado de fora até você sair."
    ),
    S("Exemplos de viagem de cab pelo Rajastão com preço",
      h3("Casal de São Paulo, 6 dias"),
      `Délhi, Agra, Jaipur e duas noites perto do parque de Ranthambore. Sedã: ${fare(19500)}, ou ${real(9750)} para cada um.`,
      h3("Mãe e duas filhas, 8 dias"),
      `Jaipur, Pushkar, Jodhpur e Udaipur, com tempo para compras. Ertiga: ${fare(32000)}. São ${real(32000 / 3)} por pessoa. Se voltarem de avião, pedimos que confirmem o preço da volta do carro.`,
      h3("Quatro amigos, 12 dias"),
      `O círculo completo com Jaisalmer e uma noite no deserto. Innova Crysta: ${fare(54000)}, ou ${real(13500)} para cada um.`,
      "As três contas usam a nossa tabela por dia. Hotel, ingresso e comida ficam por sua conta. Planos mais longos, com Rishikesh ou Varanasi, estão em [viagem para a Índia 2027](" + L.trip + ")."
    ),
    S("Compras em Jaipur: joias, saris e roupas indianas",
      "Jaipur é a melhor cidade do norte para compras. Saiba o que procurar:",
      table(
        ["Produto", "Onde", "Como não errar"],
        [
          ["Sari indiano", "Johari Bazaar e Nehru Bazaar", "São cerca de 5,5 m de tecido; peça para aprender a vestir"],
          ["Roupas indianas prontas", "Bapu Bazaar", "Túnica de algodão (kurta) serve para o dia a dia no Brasil"],
          ["Joias e prata", "Johari Bazaar", "Peça nota com o teor da prata e o nome da pedra"],
          ["Sapato bordado (jutti)", "Bapu Bazaar", "Aperta no começo; prove com calma"],
          ["Tecido com carimbo", "Sanganer e Bagru", "Veja o artesão carimbar à mão"],
          ["Cerâmica azul", "Lojas do centro", "Peça embalagem com papel bolha"],
        ]
      ),
      "**Golpe das pedras:** alguém simpático pede que você leve joias ao Brasil e promete lucro na venda. Não aceite nunca. Muitos turistas já perderam milhares de dólares assim.",
      "**Como negociar:** ofereça metade, sorria e suba devagar. Se o preço não agradar, saia andando. Lojas com preço fixo também existem e poupam tempo.",
      "Diga na reserva se você quer ou não quer compras. Sem o seu pedido, o motorista não para em lojas."
    ),
    S("Jaipur com crianças, pais e avós",
      "A Cidade Rosa agrada a todas as idades, desde que o plano tenha pausas.",
      ol(
        "**Crianças:** oficina de carimbo em tecido, pipas no terraço e a Sala dos Espelhos. Prometa a piscina depois do forte.",
        "**Adolescentes:** tirolesa em Jodhpur, aula de culinária e compras no Bapu Bazaar.",
        "**Avós:** jipe até o portão do Forte Amber, cadeira na sombra e um só monumento por manhã.",
        "**Quem usa cadeira de rodas:** o Palácio da Cidade é o mais plano. O forte tem rampas íngremes e degraus.",
        "**Bebês:** canguru em vez de carrinho, pois as calçadas têm buracos e vacas."
      ),
      "Peça ao motorista para deixar e buscar no portão mais próximo de cada lugar. Cinco minutos a menos de sol fazem diferença para quem tem 75 anos.",
      "Nas estradas, leve jogos e lanches secos. A cada duas horas há um restaurante com banheiro, e muitos têm um pequeno parque infantil."
    ),
    S("Onde ficar em Jaipur e no Rajastão",
      "O Rajastão é o lugar certo para dormir em um palácio de verdade. Os **haveli**, casas antigas de comerciantes, viraram hotéis com pátio e paredes pintadas. Muitos custam menos que um hotel comum no Rio.",
      table(
        ["Região de Jaipur", "Combina com"],
        [
          ["Bani Park", "Haveli calmo, perto da estação"],
          ["C-Scheme", "Restaurantes e hotéis modernos"],
          ["Cidade antiga", "Mercado na porta; rua cheia e carro longe"],
          ["Estrada de Amber", "Resort e piscina"],
        ]
      ),
      "Pergunte se há estacionamento. Na cidade antiga, o cab às vezes para a 300 metros do hotel.",
      "Palácio antigo tem charme e defeitos: escada íngreme, água quente que demora, Wi-Fi fraco no quarto. Para pais idosos, peça um quarto no térreo."
    ),
    S("Melhor época para Jaipur e o Rajastão",
      table(
        ["Meses", "Temperatura", "Observação"],
        [
          ["Novembro a fevereiro", "8 a 28 °C", "Alta temporada; leve casaco para a noite"],
          ["Março", "15 a 33 °C", "Bom no começo; Holi em 22 de março de 2027"],
          ["Abril a junho", "25 a 44 °C", "Muito quente; hotéis baratos"],
          ["Julho a setembro", "24 a 35 °C", "Chuva leve, lagos cheios e colinas verdes"],
          ["Outubro", "19 a 35 °C", "Dias claros e menos gente"],
        ]
      ),
      "**Festival de camelos de Pushkar:** em 2027 deve ser em meados de novembro. Hotéis triplicam o preço. **Diwali**, em 29 de outubro, deixa Jaipur toda acesa, e é a noite mais bonita do ano na cidade.",
      "Férias de julho? O Rajastão é a melhor escolha do norte nesse mês, porque chove menos do que na montanha."
    ),
    S("Estradas do Rajastão: tempo real e paradas",
      table(
        ["Trecho", "Tempo", "Boa parada"],
        [
          ["Délhi a Jaipur", "4h30 a 6h", "Forte de Neemrana"],
          ["Agra a Jaipur", "5h, mais paradas", "Fatehpur Sikri e Abhaneri"],
          ["Jaipur a Pushkar", "2h30 a 3h", "Ajmer"],
          ["Jaipur a Jodhpur", "6h a 7h", "Pushkar"],
          ["Jodhpur a Jaisalmer", "5h", "Museu de guerra, perto da chegada"],
          ["Jodhpur a Udaipur", "5h a 6h", "Templo jainista de Ranakpur"],
        ]
      ),
      "As estradas são boas, mas há caminhões, vacas e carroças. Não planejamos viagem à noite. Saia às 8h e chegue no meio da tarde, com tempo para a piscina.",
      "No templo de Ranakpur não se entra com nada de couro: deixe cinto, carteira e bolsa no carro. Cubra ombros e joelhos."
    ),
    S("Qual cab escolher para o Rajastão",
      fleetTable("br", [4, 10], "Preço por veículo, com 250 km por dia e diária do motorista. R$ 1 vale cerca de ₹16,36. Pedágio, estacionamento, taxa estadual e GST são à parte."),
      "Para três ou quatro dias, o sedã é suficiente para um casal. Para dez dias, pense no conforto: na Innova Crysta cada um tem o próprio espaço, e as compras cabem no porta-malas.",
      "Vai com seis ou mais? Uma van fica mais barata por pessoa. Os preços e os assentos estão em [van e cab para grupo na Índia](" + L.group + ")."
    ),
    S("Como reservar o cab em Jaipur",
      ol(
        "Escolha os dias e as cidades. Se não souber, diga só quantos dias tem.",
        "Mande pelo [WhatsApp](" + WA + ") com número de pessoas e malas.",
        "Receba o preço por escrito, com os quilômetros incluídos.",
        "Confirme com 15% de sinal.",
        "Receba na véspera o nome do motorista, o telefone e a placa."
      ),
      "Já está em Jaipur e quer só um dia de passeio? Também fazemos, com preço conforme as horas. Veja o [cab em Jaipur](/popular-routes/cab-service-in-jaipur) e o [cab de Délhi para Jaipur](/delhi-to-jaipur-cab).",
      "Para juntar o Rajastão com o Ganges, leia [cab em Varanasi](" + L.ganges + "). Para ver todos os serviços, volte ao [cab na Índia para brasileiros](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Quantos dias são necessários para o Triângulo Dourado?", "Quatro ou cinco dias. Em três dá, mas com pouco tempo em cada cidade."),
    Q("Quanto custa um cab de 4 dias para Agra e Jaipur?", `${fare(13000)} no sedã, ${fare(16000)} na Ertiga e ${fare(18000)} na Innova Crysta, com motorista e até 1.000 km.`),
    Q("Por que Jaipur é chamada de Cidade Rosa?", "Porque a cidade foi pintada de rosa em 1876 para receber um príncipe inglês. O centro antigo mantém a cor até hoje."),
    Q("Quanto tempo ficar em Jaipur?", "Duas noites. Com três, você inclui o forte Nahargarh, as vilas de tecido ou Pushkar."),
    Q("O que é o Hawa Mahal?", "É o Palácio dos Ventos, uma fachada rosa com 953 janelas. As mulheres da corte olhavam a rua dali sem serem vistas."),
    Q("Quanto custa o ingresso do Forte Amber?", `${fare(1000)} para estrangeiros, segundo notícia do fim de 2025. Confirme na bilheteria.`),
    Q("Qual é a distância de Délhi a Jaipur?", "Cerca de 280 km. De cab, leva de quatro horas e meia a seis horas."),
    Q("Onde fica o templo dos ratos na Índia?", "Em Deshnok, perto de Bikaner, no Rajastão. O nome do templo é Karni Mata."),
    Q("Jodhpur ou Udaipur: qual é melhor?", "Jodhpur para quem gosta de forte e cidade viva. Udaipur para quem quer lago, calma e hotel bonito."),
    Q("Dá para ver tigre perto de Jaipur?", "Sim, no parque de Ranthambore, a três ou quatro horas. Faça pelo menos dois safáris, pois não há garantia."),
    Q("Qual cidade tem passeio no deserto?", "Jaisalmer, no deserto de Thar. Com pouco tempo, Pushkar tem passeios menores de camelo."),
    Q("Onde foi gravada a novela Caminho das Índias?", "As cenas na Índia foram gravadas em Jaipur e Agra, a partir de outubro de 2008. A maior parte da novela foi feita em estúdio, no Rio de Janeiro."),
    Q("Posso terminar a viagem em Jaipur ou Udaipur?", "Pode, e voar dali. O preço muda, porque o carro volta vazio para Délhi. Peça o valor antes."),
    Q("O motorista fica conosco a viagem toda?", "Sim, o mesmo motorista acompanha todos os dias. A comida e a hospedagem dele já estão na diária de ₹500."),
    Q("Qual roupa usar no Rajastão?", "Roupa leve que cubra ombros e joelhos, chapéu e tênis. De dezembro a fevereiro, leve um casaco para a manhã e a noite."),
    Q("O Rajastão é bom para crianças?", "Sim. Fortes, camelos e piscinas agradam. Fique duas noites em cada cidade e evite os meses de abril a junho."),
  ],
}
