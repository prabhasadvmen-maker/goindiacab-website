import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, L, fare, real, img, type BrPage } from "./shared"

// Read 1 January 2027: tajmahal.gov.in (₹1,100 + ₹200, under 15 free, closed Friday, 30 minutes before sunrise to 30 minutes before sunset, night view ₹750, five nights a month, not on Fridays or in Ramzan) and its Agra Fort page (₹650, Friday ₹600).
// Same-day fares ₹6,048 / ₹7,371 / ₹9,576 and one way ₹4,284 are the published Agra fares. Two days: 540 km x rate + 2 x ₹500. 12 seats same day: 460 km x ₹22 + ₹500.
// Keyword Planner, Brazil, Dec 2025 to Nov 2026: taj mahal, 7 maravilhas do mundo: 10k to 100k a month. taj mahal india, onde fica o taj mahal, taj mahal por dentro, shah jahan, mumtaz mahal, agra india: 1k to 10k.
// taj mahal fotos, taj mahal historia, quem construiu o taj mahal, forte de agra, fatehpur sikri: 100 to 1k. taj mahal ingresso, preço, horario, curiosidades: 10 to 100.
export const tajMahal: BrPage = {
  slug: "cab-taj-mahal-agra",
  navTitle: "Cab para o Taj Mahal",
  navNote: "Preço de Délhi a Agra por veículo, ingresso, horários e planos de 1 ou 2 dias",
  metaTitle: "Cab para o Taj Mahal: preço de Délhi a Agra e ingresso",
  metaDescription: "Cab para o Taj Mahal com motorista: sedã de Délhi a Agra, ida e volta, a partir de ₹6.048 (R$ 370). Veja ingresso, horários e planos de 1 e 2 dias.",
  h1: "Cab para o Taj Mahal",
  h1Tagline: "Tour de Délhi a Agra com motorista",
  h1Stacked: true,
  primaryKeyword: "taj mahal india",
  ctaHeading: "Reserve seu cab para o Taj Mahal",
  intro: "O **Taj Mahal** não fica em Délhi. Ele está em **Agra**, a cerca de 230 km da capital. Com um **cab particular**, o motorista busca você no hotel ou no aeroporto, espera durante a visita e traz você de volta. Aqui estão o preço de cada veículo, o ingresso, os horários e o plano do dia.",
  quick: {
    q: "Quanto custa um cab de Délhi para o Taj Mahal?",
    a: `Ida e volta no mesmo dia: **sedã ${fare(6048)}**, **Ertiga ${fare(7371)}** e **Innova Crysta ${fare(9576)}**. Só ida no sedã: **${fare(4284)}**. O preço é do carro inteiro. O ingresso para estrangeiros custa **₹1.100**, mais **₹200** para entrar no mausoléu. **O Taj Mahal fecha às sextas-feiras.**`,
  },
  hero: img("/tour-photos/taj-mahal-agra-couple-in-the-gardens.jpg", 1280, 853, "Casal nos jardins do Taj Mahal, Agra", "Homem de camisa rosa e mulher de vestido estampado nos jardins com o Taj Mahal ao fundo"),
  sections: [
    S("Preço do cab de Délhi a Agra",
      "São três formas de reservar. Ache a sua linha e compare.",
      table(
        ["Veículo e pessoas", "Só ida", "Ida e volta no dia", "2 dias com 1 noite"],
        [
          ["Sedã, 2 a 3 pessoas", fare(4284), fare(6048), fare(6940)],
          ["Ertiga, 3 a 4 pessoas", "Peça o preço", fare(7371), fare(8560)],
          ["Innova Crysta, 4 a 5 pessoas", "Peça o preço", fare(9576), fare(9640)],
          ["Van de 12 lugares, 8 a 10 pessoas", "Peça o preço", fare(10620), fare(12880)],
        ],
        "Preço inicial por veículo. O plano de 2 dias inclui 540 km. A van no mesmo dia inclui 460 km. Pedágio, estacionamento, taxa estadual e GST são à parte."
      ),
      "Repare na Innova Crysta: o plano de dois dias custa só ₹64 a mais que o de um dia. A distância é quase a mesma. Você paga o hotel e ganha o pôr do sol e o nascer do sol no Taj Mahal.",
      `Dividindo o sedã por dois, a ida e volta no dia sai por ${real(3024)} para cada um. Quatro amigos na Crysta pagam ${real(2394)} cada. Dez pessoas na van pagam ${real(1062)} cada.`,
      "**O que está no preço:** carro, combustível, motorista e os quilômetros indicados. **O que não está:** ingressos, guia, refeições e hotel. Essa lista vai por escrito antes de você pagar o sinal."
    ),
    {
      ...S("Taj Mahal: ingresso, horário e dia fechado",
        table(
          ["Item", "Informação"],
          [
            ["Ingresso para estrangeiros", fare(1100)],
            ["Entrada no mausoléu", `${fare(200)} a mais`],
            ["Crianças com menos de 15 anos", "Grátis, com passaporte"],
            ["Abre", "30 minutos antes do nascer do sol"],
            ["Fecha", "30 minutos antes do pôr do sol"],
            ["Dia fechado", "Todas as sextas-feiras"],
            ["Visita à noite", `${fare(750)}, cinco noites por mês`],
          ],
          "Site oficial tajmahal.gov.in, lido em 1º de janeiro de 2027."
        ),
        "O **ingresso do Taj Mahal** pode ser comprado na internet ou na bilheteria. Com o ingresso no celular, você pula uma fila. A outra fila, a da segurança, todo mundo enfrenta. Compre só pelo caminho que aparece no site oficial, pois há páginas parecidas que cobram taxa.",
        "Brasileiro paga o preço de estrangeiro. Carteirinha de estudante não dá desconto na tabela oficial.",
        "**Não pode entrar com:** comida, cigarro, isqueiro, faca, tripé, drone, mochila grande e bandeira. Deixe tudo no porta-malas do cab. Leve passaporte, celular, água e um pouco de dinheiro."
      ),
    },
    S("Roteiro de um dia: cab de Délhi ao Taj Mahal",
      "É um dia longo, mas funciona bem quando a saída é cedo. Este é o plano que mais usamos:",
      table(
        ["Hora", "O que acontece"],
        [
          ["5h00", "O cab busca você no hotel. Peça um café para viagem na noite anterior"],
          ["7h00", "Parada na autoestrada: banheiro limpo e café"],
          ["9h00", "Chegada a Agra e carrinho elétrico até o portão"],
          ["9h20", "Taj Mahal: portão, jardim, plataforma e mausoléu"],
          ["12h15", "Almoço em lugar com ar-condicionado"],
          ["13h30", "Forte de Agra"],
          ["15h30", "Saída para Délhi"],
          ["20h00", "De volta ao hotel"],
        ],
        "Trânsito e neblina podem mudar os horários em cerca de uma hora."
      ),
      "Sair às 7h parece mais agradável, mas custa caro em tempo. Só para deixar Délhi você perde quase uma hora a mais, e chega ao Taj Mahal junto com os ônibus.",
      "Tem voo para o Brasil nessa mesma noite? Só vá se o embarque for depois das 23h. Um acidente na autoestrada pode atrasar a volta em duas horas."
    ),
    {
      ...S("Roteiro de dois dias: nascer do sol no Taj Mahal",
        "Se você pode dormir uma noite em Agra, este é o melhor plano. O mesmo prédio muda de cor duas vezes.",
        h3("Primeiro dia"),
        ol(
          "Saída de Délhi às 9h e almoço em Agra.",
          "Visita ao túmulo de Itimad-ud-Daulah, pequeno, calmo e cheio de detalhes em mármore.",
          "Uma hora antes do pôr do sol, jardim Mehtab Bagh, do outro lado do rio Yamuna. Dali você vê o Taj Mahal por trás, sem multidão.",
          "Jantar cedo e cama."
        ),
        h3("Segundo dia"),
        ol(
          "Fila no portão 40 minutos antes do nascer do sol.",
          "Assim que entrar, vá direto até a plataforma. As fotos do jardim podem esperar.",
          "Volte ao hotel para o café da manhã e um banho.",
          "Veja o Forte de Agra e volte para Délhi, ou siga com o mesmo cab para Jaipur."
        )
      ),
      photo: img("/tour-photos/taj-mahal-agra-young-travellers-by-the-pool.jpg", 1024, 682, "Grupo de viajantes diante do Taj Mahal", "Vinte jovens viajantes sentados e em pé junto ao espelho d'água do Taj Mahal"),
    },
    {
      ...S("Taj Mahal por dentro: o que você vai ver",
        "Muita gente pergunta como é o **Taj Mahal por dentro**. A sala principal é pequena e escura, com uma grade de mármore e dois túmulos. O que impressiona é o trabalho de pedra visto de perto.",
        ol(
          "**Portão principal:** pelo arco vermelho aparece a cúpula branca. Dê alguns passos para trás e para a frente: ela parece mudar de tamanho.",
          "**Jardim e água:** quatro partes iguais, com um canal no meio que reflete o prédio.",
          "**Plataforma:** aqui você cobre os sapatos. As quatro torres são um pouco inclinadas para fora.",
          "**Flores na parede:** não são pintura. São pedras coloridas cortadas e encaixadas no mármore.",
          "**Mausoléu:** não pode tirar foto. Os túmulos que você vê são simbólicos, e os verdadeiros ficam no andar de baixo.",
          "**Prédios laterais:** uma mesquita de um lado e, do outro, um prédio igual só para manter a simetria."
        ),
        "Duas horas e meia bastam para ver tudo com calma. Não há placas em português, então baixe um áudio ou contrate um guia com crachá do governo."
      ),
      photo: img("/my/visitor-touching-marble-flowers-taj-mahal.webp", 1400, 788, "Flores esculpidas no mármore do Taj Mahal", "Visitante observa de perto flores em relevo na parede de mármore branco do Taj Mahal"),
    },
    S("História do Taj Mahal: Shah Jahan e Mumtaz Mahal",
      "**Quem construiu o Taj Mahal?** Foi **Shah Jahan**, imperador mogol, em memória da esposa **Mumtaz Mahal**. Ela morreu em 1631, no parto do 14º filho. A obra começou no ano seguinte.",
      table(
        ["Pergunta", "Resposta"],
        [
          ["Onde fica o Taj Mahal?", "Em Agra, no estado de Uttar Pradesh, norte da Índia"],
          ["O que é?", "Um túmulo, não um palácio nem um templo"],
          ["Quando foi feito?", "A partir de 1632, em cerca de 20 anos"],
          ["Qual é a altura?", "Cerca de 73 metros"],
          ["De que é feito?", "Mármore branco de Makrana, no Rajastão"],
          ["É patrimônio mundial?", "Sim, da UNESCO, desde 1983"],
        ]
      ),
      "O fim da história é triste. Aurangzeb, filho de Shah Jahan, tomou o poder e prendeu o pai no **Forte de Agra**. Dizem que o velho imperador passava os dias olhando o Taj Mahal pela janela. Por isso gostamos de visitar o forte depois: a história se completa ali.",
      "Duas lendas você vai ouvir muitas vezes: a de um segundo Taj Mahal preto e a das mãos cortadas dos artesãos. Nenhuma das duas tem prova histórica."
    ),
    S("Taj Mahal e as 7 maravilhas do mundo",
      "O Taj Mahal é uma das **7 maravilhas do mundo moderno**, escolhidas por votação em 2007. O Brasil também está na lista, com o Cristo Redentor. Quem mora no Rio já conhece uma e pode somar a segunda nesta viagem.",
      table(
        ["Maravilha", "País"],
        [
          ["Taj Mahal", "Índia"],
          ["Cristo Redentor", "Brasil"],
          ["Machu Picchu", "Peru"],
          ["Chichén Itzá", "México"],
          ["Coliseu", "Itália"],
          ["Petra", "Jordânia"],
          ["Grande Muralha", "China"],
        ]
      ),
      "No Brasil, o nome também lembra a música de Jorge Ben Jor, que canta o amor do príncipe Shah Jahan pela princesa Mumtaz Mahal. É uma boa trilha para ouvir no cab quando a cúpula aparecer no horizonte."
    ),
    S("Curiosidades do Taj Mahal para contar na viagem",
      ol(
        "O mármore muda de cor: rosado de manhã, branco ao meio-dia e dourado no fim da tarde.",
        "As letras em volta das portas ficam maiores no alto. De baixo, todas parecem do mesmo tamanho.",
        "As torres inclinadas para fora protegem o túmulo: em um terremoto, cairiam para longe dele.",
        "De tempos em tempos, a parede recebe uma camada de argila que tira a sujeira da poluição.",
        "O túmulo de Shah Jahan é a única coisa fora do centro. Ele foi colocado ali depois do da esposa.",
        "Carros a gasolina e a diesel param longe do portão para proteger o mármore."
      ),
      "Conte isso às crianças antes de chegar. Elas passam a visita procurando as letras e as torres tortas, e ninguém reclama da fila."
    ),
    {
      ...S("Forte de Agra e Fatehpur Sikri no mesmo cab",
        h3("Forte de Agra"),
        `Fica a 15 minutos do Taj Mahal. O **Forte de Agra** é uma cidade de pedra vermelha, com palácios brancos por dentro. O ingresso custa ${fare(650)}, e às sextas ₹600. Ele abre também na sexta, então serve de plano B se você só tem esse dia.`,
        h3("Fatehpur Sikri"),
        "A cidade abandonada do imperador Akbar fica a 40 km de Agra, no caminho de Jaipur. O portão Buland Darwaza é um dos maiores da Índia. O cab para no estacionamento e um ônibus local leva até a entrada.",
        h3("Itimad-ud-Daulah"),
        "Chamado de \"pequeno Taj\", é mais antigo que o Taj Mahal. Poucos grupos passam por lá, e isso já é um bom motivo para ir.",
        "Dá para ver dois desses lugares no plano de um dia. Os três pedem uma noite em Agra."
      ),
      photo: img("/tour-photos/agra-fort-gate-couple-on-the-ramp.jpg", 1400, 1050, "Casal na rampa do Forte de Agra", "Casal encostado no muro da rampa com as torres de pedra vermelha do Forte de Agra"),
    },
    S("Como ir ao Taj Mahal: cab, trem ou ônibus?",
      table(
        ["Meio", "Tempo", "Lado bom", "Lado ruim"],
        [
          ["Cab particular", "3h30 a 4h", "Busca na porta, malas no carro, horário livre", "Caro para uma pessoa só"],
          ["Trem rápido", "1h40 a 2h", "Rápido e confortável", "Esgota, e falta o transporte na estação"],
          ["Trem comum", "2h a 4h", "Mais barato", "Atrasos frequentes"],
          ["Tour de ônibus", "14h ou mais", "Bom para quem viaja sozinho", "Paradas em lojas e horário fixo"],
        ]
      ),
      "Viaja sozinho e com pouco dinheiro? Vá de trem. A partir de duas pessoas, a diferença diminui. Com três ou mais, o cab quase sempre vence, porque o preço é do carro e não da pessoa.",
      "Também dá para misturar: ida de trem e um cab nosso esperando na estação de Agra para o passeio e a volta. Você dorme no trem de manhã e não carrega sacola à tarde."
    ),
    S("Cab do aeroporto de Délhi direto para Agra",
      `Seu voo pousa de manhã ou no começo da tarde? Você pode sair do terminal e seguir direto para Agra com o [cab do aeroporto de Délhi](/delhi-airport-to-agra-taxi). O sedã custa a partir de ${fare(4284)}. São umas quatro horas, e você já acorda perto do Taj Mahal.`,
      "Se o voo chega à noite, durma perto do aeroporto e saia às 5h. Uma viagem de quatro horas depois de um dia inteiro de avião cansa você e não é segura no escuro, principalmente com a neblina de dezembro e janeiro.",
      "Conte de uma hora a uma hora e meia para a imigração e as malas. Os documentos que o agente pede estão na página do [visto para a Índia e cab no aeroporto](" + L.visa + ")."
    ),
    S("Qual cab escolher para Agra",
      fleetTable("br", [2, 4], "Para quem vai além de Agra: 250 km e diária do motorista por dia. Preço por veículo. R$ 1 vale cerca de ₹16,36. Pedágio, estacionamento, taxa estadual e GST são à parte."),
      "A autoestrada Yamuna é lisa e reta, então o sedã resolve para um casal. Escolha a Ertiga se levar uma criança e um carrinho. Escolha a Crysta se viajar com seus pais, se alguém for alto ou se houver três malas grandes.",
      "Para um grupo, uma van é melhor que três carros: todos chegam juntos e a fila anda de uma vez. Diga o número de malas, porque a van de 12 lugares com dez malas grandes já está cheia."
    ),
    S("Fotos no Taj Mahal: lugares e horários",
      ol(
        "**No arco do portão:** a moldura escura deixa o mármore mais branco. Seja rápido, todo mundo quer o mesmo lugar.",
        "**Na ponta do canal:** abaixe o celular até perto da água e o reflexo aparece inteiro.",
        "**No banco de mármore:** é o da foto da princesa Diana. De manhã cedo a espera é curta.",
        "**No arco da mesquita:** sombra, luz suave e quase ninguém.",
        "**No Mehtab Bagh:** pôr do sol com o rio na frente."
      ),
      "Roupa colorida sai melhor que roupa branca. Vermelho, azul e amarelo funcionam. É um túmulo, então cubra ombros e joelhos. Saia muito longa atrapalha na escada da plataforma.",
      "Fotógrafos oferecem serviço logo na entrada. Se quiser, combine antes o número de fotos e o valor total. Se não quiser, um \"no, thank you\" basta."
    ),
    S("Visita ao Taj Mahal à noite",
      "Em cinco noites por mês o Taj Mahal abre com a lua: na lua cheia, nas duas noites antes e nas duas depois. A visita é das 20h30 às 0h30, em grupos de 30 minutos. **Não há visita às sextas nem no mês do Ramadã**, que em 2027 vai do começo de fevereiro ao começo de março.",
      `O ingresso noturno custa ${fare(750)}. Você vê o prédio de longe, de um ponto fixo, e não entra. Com nuvem ou neblina, aparece só uma sombra. Por isso, faça a visita de dia primeiro e deixe a noite como extra.`,
      "Se for à noite, durma em Agra. O motorista também precisa descansar antes de pegar a estrada."
    ),
    S("Melhor época para visitar o Taj Mahal",
      table(
        ["Período", "Tempo em Agra", "Nossa dica"],
        [
          ["Outubro e novembro", "18 a 33 °C", "Muito bom, com um pouco de névoa"],
          ["Dezembro e janeiro", "7 a 22 °C, neblina cedo", "Entre depois das 10h"],
          ["Fevereiro até meados de março", "12 a 29 °C, céu limpo", "A melhor época"],
          ["Abril a junho", "Pode passar de 40 °C", "Só ao nascer do sol"],
          ["Julho a setembro", "Calor e chuva", "Leve capa e sapato que não escorrega"],
        ]
      ),
      "Nas férias de janeiro, muitos brasileiros ficam tristes com a neblina. Há manhãs em que a cúpula some até as 10h. Nesse mês, troque o nascer do sol pelo fim da manhã e guarde meio dia de folga.",
      "Julho também é mês de férias, mas é época de chuva. A parte boa: os jardins ficam verdes e há menos gente. Fins de semana e feriados indianos são cheios o ano todo, então prefira terça, quarta ou quinta."
    ),
    S("Taj Mahal com crianças, idosos e cadeira de rodas",
      "Do estacionamento ao portão são cerca de 500 metros a 1 km. Um carrinho elétrico faz esse trecho. Lá dentro, conte mais 1 km de caminhada entre ida e volta.",
      "Carrinho de bebê passa bem no jardim, mas precisa ser carregado na escada da plataforma. Um canguru é mais prático. Cadeira de rodas pode estar disponível na entrada; pergunte no dia. Os banheiros ficam perto do portão, e é bom passar por eles logo na chegada.",
      `Para avós, escolha dois dias. Oito horas de carro em um só dia pesam para qualquer pessoa. Na Ertiga, o plano de dois dias custa ${fare(8560)}, cerca de ${real(1189)} a mais que o de um dia.`
    ),
    S("Ver o Taj Mahal de fora: outros pontos de vista",
      "Nem toda foto boa sai de dentro do complexo. Se sobrar tempo no seu dia, peça ao motorista um destes lugares:",
      ol(
        "**Mehtab Bagh:** jardim do outro lado do rio, com o Taj Mahal de frente para a água. Tem ingresso próprio e fecha ao pôr do sol.",
        "**Terraços de Taj Ganj:** cafés simples no alto dos prédios. Um suco paga a vista.",
        "**Forte de Agra:** das varandas de mármore você vê o Taj Mahal pequeno ao longe, como Shah Jahan via.",
        "**Margem do Yamuna:** há um caminho ao lado do muro leste que termina perto do rio. Vá de dia e acompanhado."
      ),
      "Esses pontos também salvam a viagem de quem só consegue estar em Agra na sexta-feira. Você não entra, mas vê o prédio, visita o forte e volta com boas fotos.",
      "Nenhum deles substitui a visita. De longe se vê a forma. De perto se vê o trabalho."
    ),
    S("Golpes em Agra e como evitar",
      ol(
        "**\"O Taj Mahal está fechado hoje.\"** Se não é sexta-feira, é mentira. A pessoa quer levar você a uma loja.",
        "**\"O ingresso é vendido ali.\"** Use só a bilheteria ou o site oficial.",
        "**Fábrica de mármore.** Entrar é grátis, sair sem comprar é difícil.",
        "**Guia sem crachá.** Peça o documento do governo, com nome e foto.",
        "**Riquixá que muda o preço.** Confirme se o valor é por pessoa ou pelo carro, antes de subir."
      ),
      "Na reserva, escreva **\"no shopping stops\"**. Nós avisamos o motorista, e ele segue o seu plano. Se alguém insistir na rua, continue andando sem discutir."
    ),
    S("Onde comer e dormir em Agra",
      "Agra tem cozinha mogol: molhos cremosos, carne na brasa e pão quente do forno. Para quem não gosta de pimenta, peça butter chicken ou dal, e diga \"less spicy\". De sobremesa, prove a **petha**, um doce de abóbora branca vendido em caixinhas.",
      table(
        ["Região", "Boa para", "O cab chega?"],
        [
          ["Portão Leste", "Quem quer ver o nascer do sol", "Sim, também van"],
          ["Taj Ganj", "Mochileiros", "Só até a entrada das ruas estreitas"],
          ["Fatehabad Road", "Famílias e grupos", "Sim, com estacionamento"],
        ]
      ),
      "Cuidado na busca por hotel: o famoso Taj Mahal Palace fica em Mumbai, a mais de mil quilômetros dali. Confira se o endereço diz Agra. \"Vista para o Taj\" às vezes é só um pedaço da cúpula, então olhe as fotos de outros hóspedes."
    ),
    S("Portões do Taj Mahal: onde o cab deixa você",
      "O Taj Mahal tem duas entradas em uso para visitantes, a leste e a oeste. As duas levam ao mesmo pátio. A diferença está na fila e no caminho.",
      table(
        ["Entrada", "Vantagem", "Quando escolher"],
        [
          ["Portão Leste", "Perto de muitos hotéis, com bom estacionamento", "Nascer do sol e quem vem da autoestrada"],
          ["Portão Oeste", "Perto do centro e do Forte de Agra", "Visita no fim da manhã"],
        ]
      ),
      "O motorista sabe qual fila está menor no dia, então vale perguntar. Anote por onde você entrou: o ponto de encontro é do mesmo lado, e sair pelo portão errado custa uns 20 minutos de caminhada.",
      h3("Como é a entrada, passo a passo"),
      ol(
        "O cab para no estacionamento, e você combina o local de encontro com o motorista.",
        "Um carrinho elétrico leva até perto do portão. Guarde o bilhete para a volta.",
        "Mostre o ingresso e o passaporte.",
        "Homens e mulheres passam por filas de revista separadas. Casais se encontram do outro lado.",
        "A bolsa passa no raio X. Quanto menos coisa, mais rápido."
      ),
      "Dentro do complexo a internet pode ficar lenta. Tire uma captura de tela do ingresso e combine um horário de saída com o motorista antes de entrar. Assim ninguém depende do sinal."
    ),
    S("Cab para o Taj Mahal em casal, família e grupo",
      "O mesmo passeio pede um plano diferente para cada tipo de viagem. Estes são pedidos que recebemos com frequência:",
      h3("Casal"),
      `Duas pessoas ficam bem no sedã. O plano de dois dias custa ${fare(6940)}, ou ${real(3470)} para cada um, e inclui a luz da tarde e a da manhã.`,
      h3("Família com dois filhos"),
      `A Ertiga leva quatro pessoas com malas médias por ${fare(7371)} no dia. Crianças com menos de 15 anos não pagam o Taj Mahal. Os pais gastam ${fare(2600)} nos dois ingressos completos.`,
      h3("Amigos"),
      `Cinco amigos na Innova Crysta pagam ${real(9576 / 5)} cada pela ida e volta. Com cinco malas grandes, fale conosco antes, porque o espaço fica justo.`,
      h3("Grupo de igreja, yoga ou estudo"),
      "Na van, todos entram juntos. Uma pessoa do grupo guarda os ingressos e faz a contagem na saída. Marque um ponto de encontro na sombra, perto do portão principal, para quem se atrasar."
    ),
    {
      ...S("Estrada de Délhi a Agra: paradas e pedágio",
        "O cab usa a **autoestrada Yamuna**, com três faixas de cada lado e pouca curva. Ela começa em Greater Noida e termina perto de Agra.",
        ol(
          "**Saída de Délhi:** é a parte mais lenta, de 40 a 90 minutos conforme a hora.",
          "**Áreas de descanso:** têm banheiro, café, água e comida simples. Peça uma parada quando quiser.",
          "**Pedágio:** o motorista paga na cabine, e o recibo entra na conta final.",
          "**Chegada a Agra:** os últimos 15 km têm tratores, motos e vacas. A paciência faz parte."
        ),
        "Quem está em Gurugram deve somar uns 45 minutos. Quem está em Noida economiza tempo, porque já fica do lado da autoestrada. Se alguém enjoa em viagem, peça o banco da frente, que é estável nessa estrada lisa.",
        "Na volta, o sol bate de lado e muita gente dorme. Deixe uma blusa à mão por causa do ar-condicionado, e carregue o celular no carro para o jantar em Délhi."
      ),
      photo: img("/guest-photos/fatehpur-sikri-buland-darwaza-guests-selfie.jpg", 1024, 792, "Selfie em Fatehpur Sikri, perto de Agra", "Viajantes fazem uma selfie diante do grande portão Buland Darwaza, em Fatehpur Sikri"),
    },
    S("Depois do Taj Mahal: Jaipur, Vrindavan e Varanasi de cab",
      `**Jaipur:** 240 km, cerca de cinco horas. Délhi, Agra e Jaipur em cinco dias custam ${fare(16250)} no sedã. Veja as etapas no [Triângulo Dourado de 5 dias](/golden-triangle-5-days).`,
      "**Vrindavan:** a cidade de Krishna fica no caminho de volta para Délhi. Duas ou três horas bastam para os templos principais.",
      "**Varanasi:** cerca de 600 km para o leste. É longe para um dia só, então a maioria volta a Délhi e voa. Os rituais e o barco estão na página do [cab em Varanasi e no Rio Ganges](" + L.ganges + ").",
      "Quer juntar tudo? Compare os planos de 7, 10 e 15 dias em [viagem para a Índia: preços e roteiro](" + L.trip + "). Todos os veículos e serviços estão no [cab na Índia para brasileiros](" + HUB + ")."
    ),
    S("Como reservar o cab para o Taj Mahal",
      ol(
        "Mande a data, o endereço da busca e o número de pessoas pelo [WhatsApp](" + WA + ").",
        "Diga se quer um dia, dois dias ou só ida.",
        "Receba o preço por escrito, com os extras separados.",
        "Pague 15% para confirmar.",
        "Na véspera, chegam o nome do motorista, o telefone e a placa."
      ),
      "Confira uma coisa antes de escolher a data: **não pode ser sexta-feira**. Parece óbvio, mas é o erro mais comum de quem monta o roteiro sozinho. Mais detalhes da estrada estão em [cab de Délhi para Agra](/delhi-to-agra-cab-service)."
    ),
  ],
  faqs: [
    Q("Onde fica o Taj Mahal?", "Fica em Agra, no norte da Índia, à beira do rio Yamuna. São cerca de 230 km de Nova Délhi, umas quatro horas de cab."),
    Q("Quanto custa o cab de Délhi para o Taj Mahal, ida e volta?", `No mesmo dia, o sedã custa a partir de ${fare(6048)}, a Ertiga ${fare(7371)} e a Innova Crysta ${fare(9576)}. Pedágio, estacionamento, taxa estadual e GST são à parte.`),
    Q("Qual é o preço do ingresso do Taj Mahal para brasileiros?", `₹1.100, mais ₹200 para entrar no mausoléu. No total são ${fare(1300)}. Crianças com menos de 15 anos não pagam.`),
    Q("Em que dia o Taj Mahal fecha?", "Às sextas-feiras. Nos outros dias abre 30 minutos antes do nascer do sol e fecha 30 minutos antes do pôr do sol."),
    Q("Dá para visitar o Taj Mahal em um dia saindo de Délhi?", "Sim. Saia às 5h e volte por volta das 20h. Com uma noite em Agra, a visita fica mais calma."),
    Q("Quem construiu o Taj Mahal e por quê?", "O imperador Shah Jahan mandou construir o túmulo para sua esposa Mumtaz Mahal, que morreu em 1631."),
    Q("O que tem dentro do Taj Mahal?", "Uma sala com dois túmulos simbólicos, uma grade de mármore e paredes com flores de pedra. Fotos são proibidas ali."),
    Q("O Taj Mahal é uma das 7 maravilhas do mundo?", "Sim. Ele entrou na lista das maravilhas modernas em 2007, junto com o Cristo Redentor."),
    Q("O motorista espera durante a visita?", "Sim. Ele fica no estacionamento com as malas no carro e busca você quando ligar."),
    Q("Posso deixar as malas no cab?", "Pode deixar malas e sacolas no porta-malas. Leve com você passaporte, dinheiro, remédios e eletrônicos."),
    Q("O cab inclui guia em português?", "Não. O motorista dirige e não faz o papel de guia. Guias em português são poucos em Agra, então procure com antecedência. Em inglês é fácil achar na entrada."),
    Q("Qual veículo serve para dez pessoas?", `A van Tempo Traveller de 12 lugares. Ida e volta no dia custa a partir de ${fare(10620)}.`),
    Q("Quanto tempo leva a visita ao Taj Mahal?", "De duas a duas horas e meia. Some cerca de 30 minutos para segurança e carrinho elétrico."),
    Q("Posso sair do aeroporto de Délhi direto para Agra?", `Sim. O sedã só de ida custa a partir de ${fare(4284)}. Se o voo chega à noite, é melhor dormir em Délhi primeiro.`),
    Q("Qual é o melhor horário para ver o Taj Mahal?", "O nascer do sol, entre fevereiro e novembro. Em dezembro e janeiro, a neblina atrapalha, e é melhor entrar depois das 10h."),
    Q("O cab para em lojas no caminho?", "Só se você quiser. Escreva \"no shopping stops\" na reserva e avisamos o motorista."),
  ],
}
