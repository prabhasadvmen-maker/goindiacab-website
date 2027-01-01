import type { InternationalPage } from "@/src/data/internationalPages"
import { fleetTable } from "./fleet"
import { p, h3, ul, ol, table, WA } from "./helpers"

// Checked 1 January 2027. e-Tourist Visa fee: Brazil row of the fee list on indianvisaonline.gov.in. Paper visa: Consulate General of India, São Paulo, fee list from 1 April 2026.
// Keyword data: Keyword Planner, location Brazil. R$1 = ₹16.36 (same rate as "br" in ./fleet).
// The word on this page is "cab", by the owner's choice. Trip fares: km x published rate (min. 250 km a day) + ₹500 driver allowance a day.
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")
const real = (rupees: number) => `R$\u00a0${fmt(rupees / 16.36)}`
const fare = (rupees: number) => `₹${fmt(rupees)} (${real(rupees)})`

export const ptBR: InternationalPage = {
  locale: "pt-BR",
  code: "br",
  country: "Brasil",
  short: "Brasil",
  flag: "🇧🇷",
  lang: "pt",
  hreflang: "pt-BR",
  inlineLinks: true,
  related: ["pt-PT", "es-MX", "en-US", "es-AR"],
  h1: "Cab na Índia para sua viagem",
  h1Tagline: "Carro com motorista particular em Délhi",
  h1Stacked: true,
  metaTitle: "Cab na Índia com motorista: viagem, preços e visto",
  metaDescription:
    `Cab na Índia com motorista desde o aeroporto de Délhi: Taj Mahal, Rio Ganges, Rishikesh e grupos. Sedã a partir de ₹3.250 (${real(3250)}) por dia.`,
  metaDescriptionShort: "Cab com motorista na Índia, preços em reais e ajuda com o visto para brasileiros",
  primaryKeyword: "cab na Índia",
  secondaryKeywords: [
    "viagem para Índia", "carro com motorista Índia", "motorista particular Índia", "Taj Mahal", "Rio Ganges", "Varanasi", "Rishikesh", "ashram Índia",
    "visto para Índia", "viagem em grupo para Índia", "viagem espiritual Índia", "pontos turísticos da Índia", "Vrindavan", "Jaipur", "triângulo dourado Índia",
    "aeroporto de Délhi", "melhor época para viajar para Índia",
  ],
  intro:
    "Vai fazer uma **viagem para a Índia**? Reserve um **cab com motorista particular** para o aeroporto de Délhi, o Taj Mahal, o Rio Ganges ou o roteiro inteiro. Veja os preços na busca acima ou [mande seu plano no WhatsApp](" + WA + ").",
  ui: {
    hub: "Viajantes Internacionais",
    relatedServices: "Serviços relacionados",
    moreWays: "Outras formas de viajar",
    searchBook: "Buscar e reservar cab",
    otherCountries: "Vem de outro país?",
    allCountries: "Todos os países",
    faqTitle: "Perguntas frequentes",
  },
  sections: [
    {
      kind: "intro",
      heading: "Cab na Índia: resposta rápida",
      blocks: [
        p(`**Um cab com motorista na Índia custa a partir de ${fare(3250)} por dia.** O valor é do sedã inteiro, não por pessoa. Ele cobre até 250 km, o combustível, o motorista e ₹500 para a comida e a hospedagem dele.`),
        p("**Cab** é a palavra que os indianos usam para o carro com motorista. Você vai ver essa palavra no aeroporto, no hotel e nos aplicativos. Se disser \"I need a cab\", todo mundo entende."),
        ul(
          "**Onde começa:** aeroporto de Délhi, seu hotel ou qualquer endereço em Délhi, Noida e Gurugram.",
          "**O que você pode reservar:** só um transfer, um dia de passeio ou a viagem completa.",
          "**Para quem:** casais, famílias, quem viaja sozinho, turmas de yoga e grupos de até 26 pessoas por veículo.",
          "**Visto:** brasileiro precisa de visto e do certificado de febre amarela.",
          "**Como confirmar:** preço por escrito no WhatsApp e sinal de 15%."
        ),
        p("A Go India Cab é uma empresa de transporte de Nova Délhi. Nós cuidamos do cab e do motorista. Passagem aérea, hotel, guia e curso de yoga ficam por sua conta, então você sabe exatamente o que está pagando."),
      ],
    },
    {
      kind: "other",
      heading: "Preço do cab na Índia em reais",
      blocks: [
        p("Esta é a lista completa dos nossos veículos para viagens fora de Délhi, do sedã pequeno à van de 26 lugares."),
        fleetTable("br", [5, 10], "Preço por veículo. R$ 1 vale cerca de ₹16,36 (1º de janeiro de 2027). Cada dia inclui 250 km e a diária do motorista. Pedágio, estacionamento, taxa estadual e GST são à parte."),
        p(`Quando você divide o cab, o preço cai rápido. Duas pessoas no sedã pagam cerca de ${real(1625)} cada uma por dia. Cinco pessoas na Innova Crysta pagam cerca de ${real(900)} cada uma. Dez amigos na van de 12 lugares pagam cerca de ${real(600)} cada um.`),
        p("Os quilômetros são somados no fim da viagem. Um dia parado em Jaipur ajuda a compensar um dia longo na estrada. Só o que passar da média de 250 km por dia é cobrado pelo valor por km da tabela."),
      ],
    },
    {
      kind: "airport",
      heading: "Cab no aeroporto de Délhi",
      blocks: [
        p("Quem sai de São Paulo, Rio de Janeiro ou Brasília normalmente faz uma conexão ou mais, na Europa, no Golfo ou na África. Os voos internacionais chegam quase sempre ao **Terminal 3 do aeroporto de Nova Délhi**. Depois de mais de 20 horas de viagem, é bom ter um carro esperando."),
        h3("Seus primeiros passos na chegada"),
        ol(
          "Preencha o e-Arrival Card pela internet nos três dias antes do pouso. É grátis, e o nosso [guia do e-Arrival Card](/blog/india-e-arrival-card) mostra cada campo.",
          "Na imigração, mostre o passaporte, o visto impresso e o certificado de febre amarela.",
          "Pegue as malas e troque só um pouco de dinheiro.",
          "Entre no Wi-Fi do aeroporto e abra o WhatsApp. O nome do motorista, o telefone e a placa já estarão lá.",
          "Encontre o motorista no ponto combinado e confira a placa antes de entrar no cab."
        ),
        p("Mande o número do voo, não só o horário. Se o avião atrasar, nós mudamos a hora da busca. Do aeroporto até os hotéis do centro são de 30 a 60 minutos. Você também pode ir direto para Agra com o [cab do aeroporto de Délhi para Agra](/delhi-airport-to-agra-taxi)."),
        p("**Chegou de madrugada?** O cab funciona a qualquer hora. Mesmo assim, para Rishikesh ou Jaipur, durma primeiro em Délhi. A estrada é melhor e mais segura de dia."),
      ],
    },
    {
      kind: "other",
      heading: "Visto para a Índia: preço e documentos para brasileiros",
      blocks: [
        p("**Sim, brasileiro precisa de visto para a Índia.** O mais simples é o visto eletrônico, chamado e-Visa. Você pede pela internet, envia uma foto e a página do passaporte, e recebe a autorização por e-mail."),
        table(
          ["Visto eletrônico de turismo", "Taxa oficial para o Brasil"],
          [
            ["30 dias, chegada de abril a junho", "US$ 10"],
            ["30 dias, chegada de julho a março", "US$ 25"],
            ["1 ano, várias entradas", "US$ 40"],
            ["5 anos, várias entradas", "US$ 200"],
          ],
          "Lista de taxas por país em indianvisaonline.gov.in, lida em 1º de janeiro de 2027. O banco cobra uma pequena taxa extra. Confirme o valor final no site antes de pagar."
        ),
        ul(
          "Peça pelo menos quatro dias antes da chegada. Duas ou três semanas é mais tranquilo.",
          "O passaporte deve valer por seis meses ou mais.",
          "Use somente o site **indianvisaonline.gov.in**. Muitos sites parecidos cobram bem mais caro.",
          "Leve a autorização impressa, porque a companhia aérea pode pedir no embarque no Brasil.",
          "Prefere o visto no passaporte? O Consulado da Índia em São Paulo cobra R$ 540 pelo visto de turismo de até 1 ano, mais uma taxa fixa de R$ 20."
        ),
        h3("Vacina de febre amarela para a Índia"),
        p("**A Índia pede o certificado internacional de febre amarela (CIVP) de quem chega do Brasil.** A vacina passa a valer dez dias depois da dose. Quem chega sem o certificado pode ficar até seis dias em quarentena. O documento é grátis e sai pelo site gov.br ou pelo Meu SUS Digital. Leve uma cópia impressa junto com o passaporte."),
        p("Formulário campo por campo, tamanho da foto, consulados e chegada em Délhi: veja [visto para a Índia 2027 e cab no aeroporto](/pt-br/visto-india-cab-aeroporto)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Taj Mahal: cab de Délhi para Agra",
      blocks: [
        p(`O **Taj Mahal** fica em Agra, a cerca de 230 km de Délhi. De cab, pela autoestrada Yamuna, são umas quatro horas. O sedã sai a partir de **${fare(4284)} só ida** ou **${fare(6048)} ida e volta no mesmo dia**.`),
        table(
          ["Plano", "Como é o dia", "Bom para quem"],
          [
            ["Ida e volta no mesmo dia", "Saída às 5h, Taj Mahal, almoço, Forte de Agra, volta até 20h", "Tem só um dia livre"],
            ["Uma noite em Agra", "Forte à tarde e Taj Mahal ao nascer do sol", "Quer menos calor e menos gente"],
            ["No caminho de Jaipur", "Agra, Fatehpur Sikri e depois Jaipur", "Vai fazer o Triângulo Dourado"],
          ]
        ),
        h3("Taj Mahal: ingresso e dias de visita"),
        p(`O Taj Mahal **fecha às sextas-feiras**. O ingresso para estrangeiros custa ₹1.100, mais ₹200 para entrar no mausoléu: no total, cerca de ${real(1300)}. Crianças com menos de 15 anos não pagam. Deixe comida, tripé e mochila grande no cab.`),
        h3("A história do Taj Mahal em duas linhas"),
        p("O imperador Shah Jahan mandou construir o Taj Mahal no século 17 para sua esposa Mumtaz Mahal. Os dois estão enterrados ali. É um túmulo de mármore branco, não um palácio, e por isso as visitas são feitas em silêncio na parte de dentro."),
        p("Veja todas as tarifas em [cab de Délhi para Agra](/delhi-to-agra-cab-service) e o passo a passo no [roteiro de um dia em Agra](/delhi-to-agra-one-day-trip-guide). Preço de ida e volta por veículo, plano de dois dias, fotos e história estão na página do [cab para o Taj Mahal](/pt-br/cab-taj-mahal-agra)."),
      ],
    },
    {
      kind: "city",
      heading: "Rio Ganges e Varanasi de cab",
      blocks: [
        p("O **Rio Ganges** é sagrado para os hindus, que o chamam de Mãe Ganga. Ele nasce no Himalaia, passa por Rishikesh e Haridwar, e chega a **Varanasi**, a cidade mais procurada por quem quer ver os rituais na beira do rio."),
        table(
          ["Onde ver o Rio Ganges", "Distância de Délhi", "Como ir"],
          [
            ["Haridwar", "cerca de 220 km", "Cab, 5 a 6 horas"],
            ["Rishikesh", "cerca de 240 km", "Cab, 6 a 7 horas"],
            ["Varanasi", "cerca de 820 km", "Avião e cab local, ou cab com paradas"],
          ]
        ),
        h3("O que fazer em Varanasi"),
        ul(
          "**Barco ao nascer do sol:** o melhor momento para ver os ghats, as escadas que descem até o rio.",
          "**Ganga Aarti:** cerimônia com fogo e música, todas as noites, no ghat Dashashwamedh.",
          "**Sarnath:** onde Buda fez seu primeiro ensinamento, a 10 km da cidade.",
          "**Ghats de cremação:** olhe de longe, em silêncio, e não tire fotos."
        ),
        p("O carro não entra nas ruas estreitas perto do rio. O motorista deixa você no ponto mais próximo e espera a sua ligação. Para poucos dias, voe de Délhi e use um [cab em Varanasi](/popular-routes/cab-service-in-varanasi). Se você tem uma semana, faça o caminho por terra com paradas em Lucknow e Ayodhya: veja o [cab de Délhi para Varanasi](/delhi-to-varanasi-cab-service)."),
        p("**Pode tomar banho no Ganges?** Muita gente toma, mas a água em Varanasi é poluída. Em Rishikesh ela é bem mais limpa e também mais fria. Horários da cerimônia, barco, ghats e onde o carro para estão em [cab em Varanasi e no Rio Ganges](/pt-br/cab-varanasi-rio-ganges)."),
      ],
    },
    {
      kind: "city",
      heading: "Rishikesh: cab para yoga, ashram e retiro",
      blocks: [
        p(`**Rishikesh** é a cidade do yoga na Índia. Muitos brasileiros passam ali uma semana de retiro ou um mês inteiro de formação. Três dias de cab, com ida, passeio e volta, saem por ${fare(9750)} no sedã.`),
        ul(
          "**Ashram:** é uma casa de prática espiritual, com quartos simples, comida vegetariana e horários fixos. Reserve direto com o ashram.",
          "**Escolas de yoga:** a maioria fica em Tapovan, Laxman Jhula e Ram Jhula.",
          "**Ashram dos Beatles:** o lugar onde a banda ficou em 1968. Hoje é um parque com pinturas nas paredes e entrada paga.",
          "**Haridwar:** a cerimônia da noite em Har Ki Pauri fica no caminho, uns 20 a 25 km antes.",
          "**Comida e bebida:** a cidade é vegetariana e não vende álcool."
        ),
        p("**Vai ficar um mês?** Não precisa pagar o cab parado. Reserve uma viagem de ida e outra de volta. Algumas ruas são só para pedestres, então pergunte à escola onde o carro pode parar."),
        p("**Atenção em 2027:** o Ardh Kumbh, grande festa religiosa em Haridwar, está anunciado de 14 de janeiro a 20 de abril. Nos dias principais de banho, as ruas perto do rio fecham para carros. Em julho, a peregrinação Kanwar também deixa a estrada lenta. Preço, ashrams, retiros e ayurveda estão em [cab para Rishikesh: yoga na Índia](/pt-br/cab-rishikesh-yoga-india). Veja distâncias em [cab de Délhi para Rishikesh](/delhi-to-rishikesh-cab) e [cab para Haridwar](/delhi-to-haridwar-cab-service)."),
      ],
    },
    {
      kind: "city",
      heading: "Vrindavan e Mathura: cab para a terra de Krishna",
      blocks: [
        p(`Quem conhece o movimento **Hare Krishna** no Brasil costuma sonhar com **Vrindavan**. A cidade fica a cerca de 160 km de Délhi. No sedã, a ida e volta no mesmo dia custa ${fare(5229)}, com GST e diária do motorista.`),
        ul(
          "**Templo ISKCON Krishna Balaram:** muitos devotos estrangeiros, cantos durante o dia e restaurante vegetariano.",
          "**Banke Bihari:** o templo mais cheio da cidade. Vá cedo e deixe a bolsa no cab.",
          "**Prem Mandir:** templo de mármore branco, muito bonito com as luzes da noite.",
          "**Mathura:** a cidade onde Krishna nasceu, ao lado de Vrindavan."
        ),
        p("Muitos templos fecham no meio do dia e abrem de novo no fim da tarde. Saia cedo ou durma uma noite. Cuidado com os macacos: eles gostam de óculos e celulares. Agra fica a mais ou menos uma hora e meia, então dá para juntar Krishna e Taj Mahal na mesma viagem. Templos, festas e horários estão em [cab para Vrindavan, terra de Krishna](/pt-br/cab-vrindavan-hare-krishna). Rota: [cab de Délhi para Vrindavan](/delhi-to-vrindavan-cab-service)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Triângulo Dourado: Délhi, Agra e Jaipur de cab",
      blocks: [
        p("O **Triângulo Dourado** é o roteiro mais comum para a primeira viagem à Índia. São três cidades em um círculo de uns 720 km, e nenhum trecho passa de seis horas."),
        table(
          ["Dia", "Trajeto", "O que ver"],
          [
            ["1", "Délhi", "Qutub Minar, Portão da Índia, Túmulo de Humayun"],
            ["2", "Délhi a Agra", "Forte de Agra e Taj Mahal visto do outro lado do rio"],
            ["3", "Agra a Jaipur", "Taj Mahal cedo e Fatehpur Sikri no caminho"],
            ["4", "Jaipur", "Forte Amber, Hawa Mahal, mercado de joias"],
            ["5", "Jaipur a Délhi", "Café na estrada e voo à noite"],
          ]
        ),
        p(`Cinco dias custam **${fare(16250)} no sedã**, ${fare(20000)} na Ertiga e ${fare(22500)} na Innova Crysta. Para quatro amigos na Crysta, dá cerca de ${real(5625)} por pessoa.`),
        p("Escolha o tempo que você tem: [3 dias](/golden-triangle-3-days), [4 dias](/golden-triangle-4-days), [5 dias](/golden-triangle-5-days) ou [6 dias](/golden-triangle-6-days). Para ver tigres, inclua o parque de [Ranthambore](/golden-triangle-with-ranthambore-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "Jaipur e Rajastão: cab para palácios e deserto",
      blocks: [
        p("Se você lembra das roupas coloridas e dos palácios da novela **Caminho das Índias**, é o **Rajastão** que você quer conhecer. O estado tem fortes enormes, camelos, mercados e cidades pintadas."),
        ul(
          "**Jaipur:** a Cidade Rosa. Reserve duas noites para o Forte Amber, o Palácio da Cidade e o Hawa Mahal.",
          "**Pushkar:** cidade pequena em volta de um lago, com um raro templo de Brahma.",
          "**Jodhpur:** a Cidade Azul, com o forte Mehrangarh no alto da pedra.",
          "**Udaipur:** lagos, palácios e o pôr do sol mais calmo do estado.",
          "**Jaisalmer:** forte dourado e noite no deserto de Thar. Fica longe, então só vale com dez dias ou mais.",
          "**Templo dos ratos:** o Karni Mata, em Deshnok, perto de Bikaner. Os ratos são sagrados e andam livres entre os visitantes."
        ),
        p(`Dez dias custam ${fare(32500)} no sedã ou ${fare(45000)} na Innova Crysta, com até 2.500 km. Ingressos, roteiro de 4 e de 10 dias e dicas de compras estão em [cab em Jaipur e no Triângulo Dourado](/pt-br/cab-jaipur-triangulo-dourado). Compare os caminhos em [cab de Délhi para Jaipur](/delhi-to-jaipur-cab) e [cab de Délhi para Udaipur](/delhi-to-udaipur-cab-service).`),
      ],
    },
    {
      kind: "other",
      heading: "Viagem em grupo para a Índia: van com motorista",
      blocks: [
        p("Uma **viagem em grupo para a Índia** não precisa ser em ônibus cheio de desconhecidos. Turma de yoga, família, igreja, centro espiritual ou agência pode reservar uma van só para o grupo. Aqui ela se chama Tempo Traveller: tem teto alto, ar-condicionado e motorista próprio."),
        table(
          ["Pessoas com malas", "Van", "Um dia", "Por pessoa"],
          [
            ["7", "9 lugares", fare(5500), `cerca de ${real(5500 / 7)}`],
            ["10", "12 lugares", fare(6000), `cerca de ${real(6000 / 10)}`],
            ["14", "16 lugares", fare(6750), `cerca de ${real(6750 / 14)}`],
            ["18", "20 lugares", fare(7500), `cerca de ${real(7500 / 18)}`],
            ["24", "26 lugares", fare(8500), `cerca de ${real(8500 / 24)}`],
          ],
          "Inclui 250 km e a diária do motorista. Pedágio, estacionamento, taxa estadual e GST são à parte."
        ),
        h3("Viagem espiritual em grupo: como organizar"),
        ol(
          "Escolha um líder. Só ele combina os horários com o motorista.",
          "Conte as malas, não só as pessoas. Duas malas grandes por pessoa não cabem em uma van cheia.",
          "Mande todos os números de voo. Podemos buscar cada pessoa ou juntar o grupo em um hotel perto do aeroporto.",
          "Deixe meio dia livre a cada três dias. Grupo cansado atrasa."
        ),
        p("Para mais de 26 pessoas, use dois veículos ou veja o [aluguel de ônibus em Délhi](/bus-rental-in-delhi). Fotos e assentos estão em [van Tempo Traveller em Délhi](/tempo-traveller-on-rent-in-delhi) e [van de 12 lugares](/12-seater-tempo-traveller-in-delhi). Agências brasileiras também podem reservar só o transporte e manter o próprio programa. Roteiros, malas e orçamento por pessoa: [viagem em grupo para a Índia de cab](/pt-br/cab-van-grupo-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Himalaia: cab para Dharamsala e Manali",
      blocks: [
        p(`**Dharamsala** é a casa do **Dalai Lama** e da comunidade tibetana na Índia. O templo e os cafés ficam em McLeod Ganj, na parte alta da cidade, a cerca de 480 km de Délhi. Conte um dia inteiro para ir e outro para voltar. Quatro dias de sedã custam ${fare(13000)}. As datas de ensinamentos do Dalai Lama saem no site oficial dele e podem mudar.`),
        p("**Manali** tem montanha, rio e neve, em geral de dezembro a fevereiro. Para subir a serra com quatro pessoas e malas, escolha a Innova Crysta em vez do sedã. Veja o [cab para McLeod Ganj](/delhi-to-mcleodganj-cab) e o [cab para Manali](/delhi-to-manali-cab)."),
        p("**Ladakh, Caxemira e Nepal** ficam longe para uma viagem curta de carro. Voe a partir de Délhi e guarde o cab para o norte da Índia."),
      ],
    },
    {
      kind: "city",
      heading: "Nova Délhi: cab por dia para passeios e compras",
      blocks: [
        p("Dentro da cidade, você paga por horas. O cab espera na porta e suas compras ficam guardadas nele."),
        table(
          ["Veículo", "8 horas / 80 km", "10 horas / 100 km", "Km extra"],
          [
            ["Sedã (Dzire, Etios)", fare(2000), fare(2400), "₹12"],
            ["Maruti Ertiga", fare(2500), fare(3000), "₹15"],
            ["Innova Crysta", fare(3500), fare(4000), "₹20"],
            ["Van de 12 lugares", fare(5500), fare(6000), "₹25"],
            ["Van de 16 lugares", fare(6000), fare(6800), "₹28"],
          ],
          "Preço por veículo em Délhi, Noida e Gurugram. Pedágio, estacionamento, adicional noturno e GST são à parte."
        ),
        ul(
          "**Manhã:** Qutub Minar e Templo de Lótus.",
          "**Almoço:** Khan Market ou Connaught Place.",
          "**Tarde:** Túmulo de Humayun e Portão da Índia.",
          "**Compras:** Dilli Haat para artesanato e Chandni Chowk para tecidos e temperos. Nessa última rua, os carros não entram durante o dia."
        ),
        p("O Forte Vermelho, o Templo de Lótus e o Akshardham fecham às segundas-feiras. Mais ideias em [cab em Délhi](/cab-service-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Roteiro de 10 dias na Índia de cab",
      blocks: [
        p("Este **roteiro na Índia** junta o Taj Mahal, Krishna, o Rajastão e o Rio Ganges sem pressa demais."),
        table(
          ["Dia", "Trajeto", "Distância"],
          [
            ["1", "Chegada a Délhi e descanso", "local"],
            ["2", "Passeio em Délhi", "local"],
            ["3", "Délhi a Vrindavan", "cerca de 160 km"],
            ["4", "Vrindavan a Agra", "cerca de 75 km"],
            ["5", "Agra a Jaipur", "cerca de 240 km"],
            ["6", "Jaipur", "local"],
            ["7", "Jaipur a Délhi", "cerca de 280 km"],
            ["8", "Délhi a Rishikesh, com parada em Haridwar", "cerca de 240 km"],
            ["9", "Rishikesh: yoga e rio", "local"],
            ["10", "Rishikesh ao aeroporto de Délhi", "cerca de 250 km"],
          ],
          `Dez dias custam ${fare(32500)} no sedã ou ${fare(45000)} na Innova Crysta. Inclui até 2.500 km.`
        ),
        p("**Tem 15 dias?** Ponha Jodhpur e Udaipur depois de Jaipur, ou voe para Varanasi por três noites. **Tem só 7 dias?** Fique com Délhi, Agra, Jaipur e dois dias em Rishikesh. O motorista é o mesmo do começo ao fim. Os três planos completos, com preço por pessoa, estão em [viagem para a Índia 2027: preço e roteiro](/pt-br/viagem-india-preco-roteiro)."),
      ],
    },
    {
      kind: "other",
      heading: "Quanto custa uma viagem para a Índia?",
      blocks: [
        p("A passagem aérea costuma ser a parte mais cara. Depois vêm os hotéis, que têm opções para todo bolso. O cab é fácil de calcular antes de sair do Brasil:"),
        table(
          ["Viagem de cab", "Sedã para dois", "Crysta para cinco"],
          [
            ["Agra, no mesmo dia", fare(6048), "Peça o preço"],
            ["Haridwar e Rishikesh, 3 dias", fare(9750), fare(13500)],
            ["Triângulo Dourado, 5 dias", fare(16250), fare(22500)],
            ["Norte da Índia, 10 dias", fare(32500), fare(45000)],
          ],
          "Preço do carro inteiro. Pedágio, estacionamento, taxa estadual e GST são à parte."
        ),
        h3("Pacote para a Índia ou cab próprio?"),
        table(
          ["Pergunta", "Pacote em grupo", "Cab particular"],
          [
            ["Quem escolhe as paradas?", "A agência", "Você, todos os dias"],
            ["Voo e hotel", "Quase sempre incluídos", "Você reserva"],
            ["Carro", "Dividido com outras pessoas", "Só seu"],
            ["Preço", "Por pessoa", "Por veículo"],
            ["Melhor para", "Quem viaja sozinho e quer companhia", "Casal, família e grupo fechado"],
          ]
        ),
        p("Já comprou um **pacote para a Índia**? Use o cab antes ou depois dele, por exemplo para ficar mais dois dias em Rishikesh ou Vrindavan."),
      ],
    },
    {
      kind: "other",
      heading: "Moeda da Índia: rupia para real",
      blocks: [
        p("**A moeda da Índia é a rupia indiana (₹, INR).** Em 1º de janeiro de 2027, R$ 1 valia cerca de ₹16,36. Para uma conta rápida, divida o preço em rupias por 16."),
        table(
          ["Rupias", "Reais", "Exemplo"],
          [
            ["₹100", "cerca de R$ 6", "Água e chá na estrada"],
            ["₹500", "cerca de R$ 31", "Almoço simples para dois"],
            ["₹1.300", "cerca de R$ 79", "Taj Mahal com mausoléu"],
            ["₹3.250", "cerca de R$ 199", "Um dia de cab sedã"],
          ]
        ),
        p("O cab é cobrado em rupias. No cartão, o banco converte para reais e soma o IOF. Leve um cartão de reserva e um pouco de dinheiro para templos, gorjetas e cidades pequenas. Troque em banco ou casa de câmbio e guarde o recibo."),
      ],
    },
    {
      kind: "other",
      heading: "Melhor época para viajar para a Índia",
      blocks: [
        p("**De outubro a março é a melhor época para viajar de cab no norte da Índia.** O tempo é seco, e dá para caminhar durante o dia."),
        table(
          ["Férias no Brasil em 2027", "Clima em Délhi", "Bons roteiros de cab"],
          [
            ["Janeiro", "Frio, 7 a 20 °C, neblina de manhã", "Rajastão, Agra"],
            ["Carnaval (9 de fevereiro)", "Agradável, 10 a 25 °C", "Triângulo Dourado, Varanasi"],
            ["Páscoa (28 de março)", "Quente, 17 a 33 °C", "Agra, Jaipur, Vrindavan"],
            ["Julho", "Chuva forte e muito úmido", "Délhi e Agra, com calma"],
            ["Outubro e novembro", "Seco, 14 a 32 °C", "Todos"],
          ]
        ),
        p("**Festa das cores:** o Holi é em 22 de março de 2027. Vrindavan e Mathura comemoram por vários dias, com muita gente na rua. **Diwali**, a festa das luzes, é em 29 de outubro. Para essas semanas, reserve o cab com dois ou três meses de antecedência."),
      ],
    },
    {
      kind: "other",
      heading: "Fuso horário, tomada e comida na Índia",
      blocks: [
        p("**A Índia está 8 horas e 30 minutos à frente de Brasília, o ano todo.** Quando é meio-dia em São Paulo, são 20h30 em Délhi. Bom saber antes de ligar para casa ou para nós."),
        ul(
          "**Tomada:** o plugue brasileiro de três pinos não entra na tomada indiana. Leve um adaptador. A energia é de 230 V, então confira se secador e chapinha são bivolt.",
          "**Chip de celular:** compre em loja oficial, com passaporte e visto, ou use um eSIM.",
          "**Comida indiana:** arroz, lentilha, pães quentes e muito tempero. Peça \"less spicy\" para menos pimenta. Restaurantes vegetarianos estão em toda parte.",
          "**Água:** só lacrada ou filtrada, e sem gelo na rua.",
          "**Roupa:** ombros e joelhos cobertos nos templos. Leve meias para o chão quente."
        ),
        p("O motorista para quando você pedir. Em dia longo, uma pausa a cada duas horas deixa todos mais felizes."),
      ],
    },
    {
      kind: "why",
      heading: "Alugar carro na Índia ou ir de cab?",
      blocks: [
        p("Na Índia, os carros andam do lado esquerdo, o contrário do Brasil. Motos vêm dos dois lados, a buzina é normal e uma vaca pode estar deitada na pista. Por isso quase nenhum turista dirige."),
        table(
          ["Pergunta", "Carro alugado", "Uber na Índia", "Cab com motorista"],
          [
            ["Serve para outra cidade?", "Sim, mas você dirige", "Depende do carro disponível", "Sim"],
            ["Preço combinado antes?", "Mais combustível e caução", "Muda com a procura", "Sim, por escrito"],
            ["Espera nos passeios?", "Você procura vaga", "Normalmente não", "Sim"],
            ["Bom para", "Quem conhece o trânsito indiano", "Trajeto curto na cidade", "Aeroporto, dia inteiro e viagem"],
          ]
        ),
        p("Para ir do hotel a um restaurante, o aplicativo resolve. Para malas, família e estrada, o cab reservado é mais tranquilo."),
      ],
    },
    {
      kind: "other",
      heading: "Qual cab escolher?",
      blocks: [
        ul(
          "**Sedã (Dzire, Etios):** duas pessoas com duas malas médias. É o mais barato.",
          "**Ertiga ou Carens:** casal com um ou dois filhos. Com todos os bancos em uso, sobra pouco espaço para malas.",
          "**Innova Crysta:** pais mais velhos, pessoas altas e estrada de serra. É a nossa indicação para mais de cinco dias.",
          "**Tempo Traveller:** de seis pessoas para cima que querem ir juntas."
        ),
        p("Todos têm ar-condicionado. Avise antes se precisa de espaço para cadeira de rodas. Cadeirinha de criança é rara nos carros da Índia, então traga a sua se precisar."),
      ],
    },
    {
      kind: "other",
      heading: "É seguro viajar para a Índia de cab?",
      blocks: [
        p("Muitos turistas viajam pelo norte da Índia sem problema. O mais comum são pequenos incômodos: alguém insistindo para vender, loja que você não pediu, carro sem preço combinado. O cab reservado evita boa parte disso."),
        ul(
          "Compare a placa e o nome do motorista com a nossa mensagem.",
          "Mande a placa e a sua localização para alguém no Brasil.",
          "Evite estrada à noite. Caminhões, neblina e pouca luz são o maior risco.",
          "**Mulher viajando sozinha:** sente atrás, chegue ao hotel antes de escurecer e ligue para nós a qualquer hora.",
          "Use o cinto, também no banco de trás.",
          "O número de emergência na Índia é **112**."
        ),
        p("A Embaixada do Brasil fica em Nova Délhi. Salve o telefone dela e guarde fotos do passaporte e do visto no celular. Faça também um seguro viagem com boa cobertura médica."),
      ],
    },
    {
      kind: "other",
      heading: "Como reservar seu cab na Índia",
      blocks: [
        ol(
          "Mande datas, número de pessoas, malas e lugares pelo [WhatsApp](" + WA + "). Para um só trajeto, use a busca no topo da página.",
          "Nós indicamos o carro e enviamos o preço em rupias, com quilômetros, diária e extras separados.",
          "Peça mudanças até o roteiro ficar do seu jeito.",
          "Pague o sinal de 15%. A reserva é confirmada por escrito.",
          "Receba o nome, o telefone e a placa do motorista antes da busca."
        ),
        p("**Idioma:** nossa equipe responde em inglês e hindi. Escreva em inglês simples no WhatsApp; um tradutor do celular já resolve. O motorista fala hindi e inglês básico, então um aplicativo de tradução ajuda na estrada."),
        p("Veja também nosso [serviço de cab para viajantes internacionais](/international-cab-service). Amigos de outros países podem usar a página de [Portugal](/pt-pt/private-car-with-driver-delhi-india) ou da [Argentina](/es-ar/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Reserve seu cab com motorista na Índia",
      blocks: [
        p("Diga quando você chega, quantas pessoas vão e o que quer visitar. Respondemos com o cab certo, o roteiro dia a dia e o preço por escrito."),
      ],
    },
  ],
  faqs: [
    { question: "O que é cab na Índia?", answer: "Cab é o nome usado na Índia para o carro com motorista. Você reserva o carro inteiro para um trajeto, um dia ou a viagem toda." },
    { question: "Quanto custa um cab com motorista por dia na Índia?", answer: `A partir de ${fare(3250)} no sedã, com até 250 km e a diária do motorista. A Ertiga custa ${fare(4000)} e a Innova Crysta ${fare(4500)}. Pedágio, estacionamento, taxa estadual e GST são à parte.` },
    { question: "Brasileiro precisa de visto para a Índia?", answer: "Sim. Para turismo, peça o visto eletrônico em indianvisaonline.gov.in pelo menos quatro dias antes da chegada." },
    { question: "Quanto custa o visto para a Índia?", answer: "Na lista oficial para o Brasil, o visto de 30 dias custa US$ 10 para chegada de abril a junho e US$ 25 nos outros meses. O de 1 ano custa US$ 40 e o de 5 anos, US$ 200, mais a taxa do banco." },
    { question: "Precisa de vacina de febre amarela para a Índia?", answer: "Sim, quem chega do Brasil deve levar o certificado internacional de febre amarela. A vacina vale dez dias depois da dose." },
    { question: "Quanto custa o cab de Délhi para o Taj Mahal?", answer: `O sedã sai a partir de ${fare(4284)} só ida e ${fare(6048)} ida e volta no mesmo dia. São cerca de 230 km em cada sentido.` },
    { question: "Onde fica o Taj Mahal?", answer: "Fica em Agra, no norte da Índia, a cerca de 230 km de Nova Délhi. De cab são umas quatro horas. Ele fecha às sextas-feiras." },
    { question: "Onde fica o Rio Ganges e onde é melhor visitar?", answer: "O Rio Ganges passa pelo norte da Índia. Rishikesh e Haridwar ficam a 5 a 7 horas de cab de Délhi. Varanasi fica a cerca de 820 km, e muita gente vai de avião." },
    { question: "Tem cab do aeroporto de Délhi para Rishikesh?", answer: "Sim. São cerca de 250 km e de 6 a 7 horas. Mande o número do voo e o endereço do ashram ou da escola de yoga." },
    { question: "Vocês reservam ashram ou curso de yoga?", answer: "Não. Cuidamos só do cab. Reserve o ashram ou o curso direto com a escola e mande o endereço para nós." },
    { question: "Qual van serve para um grupo de 14 pessoas?", answer: `A Tempo Traveller de 16 lugares, por ${fare(6750)} por dia, com 250 km e diária do motorista. Com muitas malas, escolha a de 20 lugares.` },
    { question: "Quantos dias são bons para conhecer a Índia?", answer: "Dez dias bastam para Délhi, Vrindavan, Agra, Jaipur e Rishikesh. Com cinco dias, faça o Triângulo Dourado." },
    { question: "O motorista fala português?", answer: "Não. Ele fala hindi e inglês básico. Nossa equipe atende em inglês e hindi. Um aplicativo de tradução no celular ajuda bastante." },
    { question: "Posso pagar o cab em reais?", answer: "O preço é em rupias indianas. Se você usar cartão brasileiro, o banco converte para reais e soma o IOF." },
    { question: "Qual é o melhor mês para viajar para a Índia?", answer: "Novembro, fevereiro e março são os meses mais fáceis no norte. Em julho chove muito, e em maio e junho o calor passa de 40 °C." },
    { question: "Qual é a diferença de horário entre o Brasil e a Índia?", answer: "A Índia está 8 horas e 30 minutos à frente de Brasília durante o ano todo." },
    { question: "Uber funciona na Índia?", answer: "Sim, nas cidades grandes, e é bom para trajetos curtos. Para aeroporto com malas, passeio de um dia ou outra cidade, o cab reservado dá preço e carro certos." },
  ],
}
