import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, type RateLabels, WA } from "./helpers"

const BR_RATES: RateLabels = {
  vehicle: "Veículo",
  seats: "Lugares",
  pkg80: "8 h / 80 km",
  pkg100: "10 h / 100 km",
  extraKm: "Km adicional",
  perKm: "Valor por km",
  localCaption: "Pacotes por hora em Nova Délhi e região (NCR), tarifas publicadas em rúpias indianas. Pedágios, estacionamento, taxa de entrada estadual, adicional noturno e GST são cobrados à parte, salvo indicação no orçamento.",
  outCaption: "Viagens intermunicipais, valor por km em rúpias indianas. Diária do motorista, pedágios, estacionamento e taxas estaduais aparecem separados no orçamento.",
  tempo: "Tempo Traveller (van)",
  seatsWord: "lugares",
}

export const ptBR: InternationalPage = {
  locale: "pt-BR",
  code: "br",
  country: "Brasil",
  short: "Brasil",
  flag: "🇧🇷",
  lang: "pt",
  inlineLinks: true,
  related: ["pt-PT", "es-MX", "en-US", "ru-RU"],
  h1: "Carro com Motorista na Índia para Brasileiros",
  h1Tagline: "Ioga, Espiritualidade, Taj Mahal e Himalaia",
  metaTitle: "Carro com Motorista na Índia para Brasileiros – Délhi, Rishikesh, Agra",
  metaDescription:
    "Brasileiros na Índia: carro com motorista desde o aeroporto de Délhi para Rishikesh, Vrindavan, Varanasi e o Taj Mahal. Valor fechado em rúpias, sedã a partir de ₹11/km.",
  metaDescriptionShort: "Carro e motorista particular na Índia para viajantes brasileiros",
  primaryKeyword: "carro com motorista na Índia",
  secondaryKeywords: ["motorista particular Índia", "transfer aeroporto Délhi", "Délhi Rishikesh de carro", "viagem espiritual Índia"],
  intro:
    "Vindo de São Paulo, Rio ou outra cidade do Brasil para Nova Délhi? Reserve um carro com motorista para o aeroporto, para Rishikesh, Vrindavan ou o Taj Mahal, com o valor combinado antes da viagem. Veja os preços na busca acima ou [chame a gente no WhatsApp](" + WA + ").",
  ui: {
    hub: "Viajantes Internacionais",
    relatedServices: "Serviços relacionados",
    moreWays: "Outras formas de viajar",
    searchBook: "Buscar e reservar",
    otherCountries: "Vem de outro país?",
    allCountries: "Todos os países",
    faqTitle: "Perguntas frequentes",
  },
  sections: [
    {
      kind: "intro",
      heading: "A Índia dos brasileiros: ioga, espiritualidade e o Taj Mahal",
      blocks: [
        p("Muitos brasileiros chegam à Índia em busca de algo além do turismo: uma formação de ioga em **Rishikesh**, um retiro de meditação, a visita a **Vrindavan** — muito conhecida por quem tem contato com o movimento Hare Krishna — ou os rituais à beira do Ganges em **Varanasi** e **Haridwar**. Quase todos aproveitam para conhecer o **Taj Mahal** e um pouco do Rajastão. São viagens longas, entre cidades distantes, em estradas movimentadas."),
        p("Dirigir na Índia não é recomendado para turistas: a mão é inglesa (pela esquerda), o trânsito é intenso e imprevisível, e é comum dividir a pista com vacas, tratores e riquixás. Um **carro com motorista profissional** resolve isso e deixa você livre para aproveitar a paisagem."),
        p("A **Go India Cab** é uma empresa de táxi com sede em Nova Délhi. Oferecemos carro, motorista e orçamento por escrito. Não vendemos pacotes, passagens ou hospedagem em ashrams: você monta o roteiro, nós cuidamos do transporte. Nossa equipe atende em inglês e hindi; os motoristas falam principalmente hindi e inglês básico, então vale ter um app de tradução no celular."),
      ],
    },
    {
      kind: "why",
      heading: "Por que reservar carro com motorista",
      blocks: [
        ul(
          "**Um carro só para você ou seu grupo** – pare para fotos, um chai na estrada ou um templo no caminho.",
          "**Valor fechado em rúpias** – km, diária do motorista, pedágios e taxas estaduais discriminados.",
          "**Busca no aeroporto** com acompanhamento do voo, inclusive de madrugada.",
          "**Bagagem segura** no carro enquanto você visita templos e fortes.",
          "**Vans para grupos de ioga** – de 9 a 26 lugares.",
          "**Suporte 24 horas** por telefone e WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Chegando a Nova Délhi",
      blocks: [
        p("Os voos do Brasil chegam a Nova Délhi com conexão, geralmente pela Europa ou pelo Golfo, e pousam no **Terminal 3 do Aeroporto Internacional Indira Gandhi (IGI)**. Depois de mais de 20 horas de viagem, o transfer já reservado faz toda a diferença."),
        ol(
          "Passe pela imigração com o visto eletrônico (impresso ou no celular) e pegue a bagagem.",
          "Conecte-se ao Wi-Fi do aeroporto e mande mensagem ao motorista pelo WhatsApp; o número vem na confirmação.",
          "Encontre o motorista na área de embarque de passageiros, na saída do desembarque.",
          "Até os hotéis do centro de Délhi são de 30 a 60 minutos."
        ),
        p("A Índia está **8 h 30 min à frente do horário de Brasília**. Se o seu destino final é Rishikesh, muita gente prefere dormir uma noite em Délhi e seguir de manhã; outros vão direto do aeroporto. Se quiser ir direto a Agra, veja o [táxi do aeroporto de Délhi para Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "other",
      heading: "Rishikesh: formação de ioga e retiros",
      blocks: [
        p("[Rishikesh](/delhi-to-rishikesh-cab) fica a cerca de 240 km ao norte de Délhi, de 6 a 7 horas de carro, passando por Meerut e Roorkee. [Haridwar](/delhi-to-haridwar-cab-service) está 25 km antes, com a famosa cerimônia Ganga Aarti em Har Ki Pauri ao pôr do sol."),
        ul(
          "**Escolas e ashrams** ficam em Tapovan, Laxman Jhula e Ram Jhula. Algumas áreas são só para pedestres; o carro para no estacionamento mais próximo.",
          "**Formações de 200 horas** costumam durar quatro semanas. Reserve o transfer de ida e o de volta; você pode marcar a volta depois.",
          "**Grupos chegando em voos diferentes** podem ser buscados separadamente ou reunidos num hotel perto do aeroporto.",
          "**Kanwar Yatra (geralmente julho):** a estrada Délhi–Haridwar fica parcialmente fechada; evite essas datas se possível.",
          "**Festival Internacional de Ioga (geralmente março):** a cidade lota; reserve hospedagem e transporte cedo."
        ),
        p("Para grupos de 9 a 26 pessoas, um único [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) leva todo mundo junto, com a bagagem, e costuma sair mais barato por pessoa do que vários carros."),
      ],
    },
    {
      kind: "city",
      heading: "Outros destinos espirituais e clássicos",
      blocks: [
        h3("Vrindavan e Mathura"),
        p("A terra de Krishna fica a cerca de 160–180 km de Délhi pela autoestrada Yamuna. Em Vrindavan estão o templo Banke Bihari, o Prem Mandir iluminado à noite e o templo ISKCON Krishna Balaram. Mathura, ao lado, guarda o local de nascimento de Krishna. Veja [Délhi–Vrindavan](/delhi-to-vrindavan-cab-service). Agra fica a uns 60 km, então dá para combinar."),
        h3("Agra e o Taj Mahal"),
        p("Cerca de 230 km de Délhi, umas quatro horas. **O Taj Mahal fecha às sextas-feiras.** Estrangeiros pagam ₹1.100, mais ₹200 para entrar no mausoléu principal. Confira o [guia de bate-volta a Agra](/delhi-to-agra-one-day-trip-guide)."),
        h3("Varanasi"),
        p("A cidade sagrada do Ganges, com os ghats, a cerimônia de aarti e Sarnath ao lado. Fica a cerca de 820 km de Délhi; quase todo mundo vai de avião e usa carro local. Veja [táxi em Varanasi](/popular-routes/cab-service-in-varanasi)."),
        h3("Jaipur"),
        p("A Cidade Rosa, com o Forte Amber e o Hawa Mahal, completa o Triângulo Dourado; veja [Délhi–Jaipur](/delhi-to-jaipur-cab)."),
        h3("Himalaia: Dharamsala, Manali e Kasol"),
        p("Para meditação budista tibetana, [McLeod Ganj](/delhi-to-mcleodganj-cab) perto de Dharamsala (cerca de 480 km). Para montanha e trilhas, [Manali](/delhi-to-manali-cab-service) e [Kasol](/delhi-to-kasol-cab-service). São viagens de um dia inteiro, com serra no final."),
      ],
    },
    {
      kind: "outstation",
      heading: "Roteiro de 12 dias: espiritualidade e Triângulo Dourado",
      blocks: [
        ol(
          "Dia 1 – Chegada a Délhi, descanso.",
          "Dia 2 – Délhi: Velha Délhi, Túmulo de Humayun, templo de Lótus.",
          "Dia 3 – Délhi → Vrindavan e Mathura.",
          "Dia 4 – Vrindavan → Agra, Taj Mahal ao pôr do sol pelo jardim Mehtab Bagh.",
          "Dia 5 – Taj Mahal ao amanhecer, Fatehpur Sikri, chegada a Jaipur.",
          "Dia 6 – Jaipur.",
          "Dia 7 – Jaipur → Délhi.",
          "Dia 8 – Délhi → Haridwar, Ganga Aarti.",
          "Dias 9–11 – Rishikesh: aulas de ioga, meditação, caminhadas.",
          "Dia 12 – Rishikesh → aeroporto de Délhi."
        ),
        table(
          ["Trecho", "Distância aprox.", "Tempo"],
          [
            ["Délhi → Vrindavan", "160–180 km", "3–4 h"],
            ["Vrindavan → Agra", "60 km", "1,5 h"],
            ["Agra → Jaipur (via Fatehpur Sikri)", "240 km", "5–6 h"],
            ["Jaipur → Délhi", "280 km", "5–6 h"],
            ["Délhi → Rishikesh", "240 km", "6–7 h"],
          ],
          "Distâncias aproximadas; dependem dos pontos de partida e chegada."
        ),
        p("Numa viagem de vários dias, o mesmo motorista acompanha você o tempo todo. A **diária do motorista** cobre alimentação e hospedagem dele; você não precisa reservar nada."),
        outstationRates(BR_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Viajando com grupo de ioga ou de meditação",
      blocks: [
        p("Professores brasileiros costumam levar grupos à Índia para formações e vivências. Para que tudo corra bem, combine alguns pontos antes de embarcar:"),
        ol(
          "**Lista de participantes e malas:** define o tamanho da van mais do que qualquer outra coisa.",
          "**Voos diferentes?** Planejamos uma busca por voo ou reunimos o grupo num hotel perto do aeroporto.",
          "**Um responsável pelo grupo:** uma pessoa confirma horários com o motorista todos os dias.",
          "**Passeios extras:** dias livres em Rishikesh podem incluir Haridwar, Dehradun ou Mussoorie; avise para incluirmos no orçamento.",
          "**Volta ao aeroporto:** voos internacionais saem muitas vezes de madrugada; saia de Rishikesh com folga, pois a estrada pode ser lenta."
        ),
        p("Com essas informações, enviamos um orçamento único para o grupo, e todos sabem o que está incluído, o que facilita dividir o valor."),
      ],
    },
    {
      kind: "other",
      heading: "Comida, água e conforto na estrada",
      blocks: [
        p("Nas cidades sagradas como Rishikesh, Haridwar e Vrindavan, a comida é vegetariana — ótimo para quem segue uma dieta sem carne. Na autoestrada Yamuna há praças de alimentação com banheiros limpos; nas outras rodovias, o motorista conhece as melhores paradas. Se preferir comida menos apimentada, peça 'less spicy'. Leve lanches para os primeiros dias e um casaco leve, porque o ar-condicionado do carro pode gelar em viagens longas."),
      ],
    },
    {
      kind: "other",
      heading: "Escolhendo o veículo",
      blocks: [
        ul(
          "**Sedã (Dzire ou Etios):** duas pessoas com duas malas grandes; o mais econômico.",
          "**Ertiga ou Carens:** até 6 pessoas, ou 4 com bastante bagagem.",
          "**Innova Crysta:** o mais confortável para viagens longas e para a serra; veja [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 a 26 lugares, ideal para grupos de ioga e excursões."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Preços e pagamento",
      blocks: [
        p("Todos os valores são em **rúpias indianas (₹)**. No cartão, o banco converte para reais pela cotação dele, com IOF de compra internacional."),
        localRates(BR_RATES),
        p("**Incluído:** veículo, combustível, motorista e os quilômetros do orçamento. **À parte:** diária do motorista em viagens de vários dias, pedágios, estacionamento, taxas de entrada estaduais, adicional noturno e GST, salvo indicação. Veja um exemplo de pedágios em [pedágios Délhi–Agra](/delhi-to-agra-toll-charges)."),
        p("Um pequeno sinal confirma a reserva no site; o restante é pago conforme a confirmação. A página de reserva mostra as formas de pagamento disponíveis; se o cartão for recusado, chame a gente no [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Dicas práticas para brasileiros",
      blocks: [
        ul(
          "**Visto:** confira as regras atuais de visto para brasileiros e peça o visto eletrônico apenas pelo portal oficial indianvisaonline.gov.in.",
          "**Clima:** outubro a março é a melhor época. Em dezembro e janeiro Délhi fica fria, com noites perto de 5–8 °C e neblina de manhã; leve casaco. De abril a junho passa dos 40 °C.",
          "**Saúde:** beba só água mineral ou filtrada e leve álcool em gel.",
          "**Roupa:** ombros e joelhos cobertos em templos; os sapatos ficam na entrada. Em Rishikesh e Vrindavan, roupas leves e discretas são bem-vindas.",
          "**Álcool e carne:** Rishikesh, Haridwar e Vrindavan são cidades sagradas, com restrições a carne e álcool.",
          "**Chip de celular:** compre numa loja oficial com passaporte e visto."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Estradas e segurança",
      blocks: [
        p("A autoestrada Yamuna, para Agra e Vrindavan, é larga e rápida. A estrada Délhi–Haridwar passa por cidades e pode ser lenta. Na serra do Himalaia, as pistas são estreitas e, na época das monções (julho a setembro), há risco de deslizamentos. Nossos motoristas fazem esses trajetos com frequência. Há cinto de segurança na frente e atrás, e você pode pedir para ir mais devagar ou parar quando quiser."),
        p("Evite viajar à noite pelas rodovias: muitos caminhões, pouca iluminação e neblina no inverno. Planejamos o roteiro para você chegar ao hotel ou ashram ainda de dia."),
      ],
    },
    {
      kind: "other",
      heading: "Como reservar",
      blocks: [
        ol(
          "Use a busca no topo da página para um trajeto simples ou mande o roteiro completo pelo WhatsApp.",
          "Escolha o veículo e confira o orçamento.",
          "Pague o sinal para confirmar.",
          "Receba nome, telefone do motorista e placa do carro antes da viagem."
        ),
        p("Saiba mais na [página para viajantes internacionais](/international-cab-service) ou veja a [página para Portugal](/pt-PT/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Reserve seu carro com motorista na Índia",
      blocks: [
        p("Mande as datas, o roteiro e o tamanho do grupo. A gente responde com um orçamento por escrito em rúpias e o plano de busca."),
      ],
    },
  ],
  faqs: [
    { question: "Quanto custa carro com motorista na Índia?", answer: "Viagens entre cidades: sedã ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km. Um dia em Délhi (8 horas, 80 km) começa em ₹2.000 no sedã. Pedágios e taxas vêm separados." },
    { question: "Vocês fazem transfer do aeroporto de Délhi para Rishikesh?", answer: "Sim. São cerca de 240 km, de 6 a 7 horas. Informe o número do voo e o endereço do ashram ou hotel." },
    { question: "O motorista fala português?", answer: "Não. Os motoristas falam hindi e inglês básico; nossa equipe atende em inglês e hindi." },
    { question: "O Taj Mahal abre na sexta-feira?", answer: "Não. O Taj Mahal fecha às sextas-feiras." },
    { question: "Qual veículo para um grupo de ioga de 15 pessoas?", answer: "Um Tempo Traveller de 16 lugares leva o grupo todo junto com a bagagem." },
    { question: "Posso pagar em reais?", answer: "Os valores são em rúpias indianas. No cartão, o banco converte para reais." },
    { question: "Qual o fuso horário em relação ao Brasil?", answer: "A Índia está 8 h 30 min à frente do horário de Brasília." },
    { question: "Dá para combinar Vrindavan e Agra?", answer: "Sim. Vrindavan fica a cerca de 60 km de Agra; muitos viajantes visitam os dois em dois dias." },
    { question: "Vocês reservam ashram ou curso de ioga?", answer: "Não. Cuidamos só do transporte; reserve ashram e curso diretamente com a escola." },
  ],
}
