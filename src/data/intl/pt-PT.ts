import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, type RateLabels, WA } from "./helpers"

const PT_RATES: RateLabels = {
  vehicle: "Viatura",
  seats: "Lugares",
  pkg80: "8 h / 80 km",
  pkg100: "10 h / 100 km",
  extraKm: "Km extra",
  perKm: "Preço por km",
  localCaption: "Pacotes à hora em Nova Deli e NCR, tarifas publicadas em rupias indianas. Portagens, estacionamento, taxa de entrada estadual, suplemento noturno e GST são extra, salvo indicação no orçamento.",
  outCaption: "Viagens interurbanas, preço por km em rupias indianas. Ajudas de custo do motorista, portagens, estacionamento e taxas estaduais aparecem à parte no orçamento.",
  tempo: "Tempo Traveller (minibus)",
  seatsWord: "lugares",
}

export const ptPT: InternationalPage = {
  locale: "pt-PT",
  code: "pt",
  country: "Portugal",
  short: "Portugal",
  flag: "🇵🇹",
  lang: "pt",
  inlineLinks: true,
  related: ["pt-BR", "es-ES", "fr-FR", "en-IE"],
  h1: "Carro com Motorista na Índia para Viajantes de Portugal",
  h1Tagline: "Nova Deli, Agra, Jaipur e o Rajastão",
  metaTitle: "Carro com Motorista na Índia – Nova Deli, Taj Mahal e Rajastão",
  metaDescription:
    "Viaje pela Índia com carro e motorista privado: recolha no aeroporto de Nova Deli, Triângulo Dourado, Rajastão e Rishikesh. Preços fixos em rupias, sedan desde ₹11/km.",
  metaDescriptionShort: "Carro e motorista privado no Norte da Índia para portugueses",
  primaryKeyword: "carro com motorista na Índia",
  secondaryKeywords: ["motorista privado Índia", "transfer aeroporto Nova Deli", "Triângulo Dourado de carro", "Nova Deli Agra"],
  intro:
    "Vai voar de Lisboa ou do Porto para Nova Deli? Reserve um carro com motorista para o aeroporto, o Taj Mahal ou uma viagem pelo Rajastão, com o preço combinado antes de partir. Consulte tarifas acima ou [envie-nos o roteiro por WhatsApp](" + WA + ").",
  ui: {
    hub: "Viajantes Internacionais",
    relatedServices: "Serviços relacionados",
    moreWays: "Outras formas de viajar",
    searchBook: "Pesquisar e reservar",
    otherCountries: "Vem de outro país?",
    allCountries: "Todos os países",
    faqTitle: "Perguntas frequentes",
  },
  sections: [
    {
      kind: "intro",
      heading: "Porque contratar carro com motorista na Índia",
      blocks: [
        p("Conduzir na Índia não é boa ideia para quem está de visita: circula-se pela esquerda, o trânsito tem regras próprias, há vacas, tratores e riquexós na estrada, e a sinalização nem sempre ajuda. Contratar um **carro com motorista profissional** resolve tudo isso e, para distâncias longas, costuma custar pouco mais do que alugar um carro e pagar combustível na Europa."),
        p("Os viajantes portugueses preferem muitas vezes organizar a viagem por conta própria: duas ou três semanas, uma mistura de monumentos famosos e cidades mais pequenas, e a vontade de saber quanto vão gastar antes de sair de casa. A **Go India Cab** encaixa nesse estilo. Somos uma empresa de táxis de Nova Deli com sedans, SUV e Innova Crysta. Vocês escolhem o roteiro; nós fornecemos o carro, o motorista e um orçamento por escrito. Não vendemos pacotes nem hotéis."),
        p("A nossa equipa fala inglês e hindi; os motoristas falam sobretudo hindi e inglês básico. Uma aplicação de tradução no telemóvel ajuda bastante."),
      ],
    },
    {
      kind: "why",
      heading: "O que inclui o serviço",
      blocks: [
        ul(
          "**Carro só para si** – sem minibus partilhado; pare para fotografias, chá ou um desvio quando quiser.",
          "**Motorista experiente** nas estradas de Nova Deli, da autoestrada Yamuna, do Rajastão e da montanha.",
          "**Orçamento detalhado** – quilómetros, ajudas de custo do motorista, portagens, estacionamento e taxas estaduais em linhas separadas.",
          "**Recolha no aeroporto** com acompanhamento do voo.",
          "**As suas paragens, a sua escolha** – se não quiser visitar uma loja, basta dizer.",
          "**Apoio 24 horas** por telefone e WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Chegada a Nova Deli",
      blocks: [
        p("A maioria dos voos de Portugal chega a Nova Deli com uma escala, num hub europeu ou do Golfo, e aterra no **Terminal 3 do Aeroporto Internacional Indira Gandhi**. Muitos chegam de madrugada — exatamente quando uma recolha reservada é mais útil."),
        ol(
          "Passe a imigração com o visto eletrónico (impresso ou no telemóvel) e recolha a bagagem.",
          "Ligue-se ao Wi-Fi do aeroporto e envie mensagem ao motorista por WhatsApp; o número vem na confirmação.",
          "Encontre o motorista na zona de recolha à saída das chegadas.",
          "Até aos hotéis do centro de Nova Deli são 30 a 60 minutos, conforme o trânsito."
        ),
        p("A Índia está **5 h 30 min à frente de Portugal continental no inverno** e 4 h 30 min no horário de verão. Quer seguir diretamente para Agra? Veja o [táxi do aeroporto de Deli para Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "city",
      heading: "O que visitar",
      blocks: [
        h3("Nova Deli e Velha Deli"),
        p("De manhã, a mesquita Jama Masjid, as vielas de Chandni Chowk e o Forte Vermelho; à tarde, o Túmulo de Humayun, a Porta da Índia e o Qutub Minar. Um pacote à hora mantém o carro consigo o dia todo; veja [táxi em Deli](/cab-service-in-delhi)."),
        h3("Agra e o Taj Mahal"),
        p("Cerca de 230 km de Nova Deli pela autoestrada Yamuna, perto de quatro horas. **O Taj Mahal está fechado às sextas-feiras.** Os estrangeiros pagam ₹1100 e mais ₹200 para entrar no mausoléu principal. Consulte o [guia de excursão de um dia a Agra](/delhi-to-agra-one-day-trip-guide) e a página sobre a [melhor altura para visitar o Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi)."),
        h3("Jaipur"),
        p("A Cidade Rosa fica a cerca de 240 km de Agra: Forte Amber, Palácio da Cidade, Jantar Mantar e os bazares. Dois dias chegam bem; veja [táxi Deli–Jaipur](/delhi-to-jaipur-cab)."),
        h3("Rajastão para além do Triângulo"),
        p("Com mais tempo, siga para [Udaipur](/delhi-to-udaipur-cab-service) e os seus lagos, [Jodhpur](/delhi-to-jodhpur-cab-service) e o forte de Mehrangarh, e [Pushkar](/delhi-to-pushkar-cab-service) com os seus ghats. O Rajastão pede ritmo lento: uma ou duas noites por cidade."),
        h3("Rishikesh e os Himalaias"),
        p("Para ioga, caminhadas junto ao Ganges e a cerimónia Ganga Aarti ao fim do dia, [Rishikesh](/delhi-to-rishikesh-cab) fica a cerca de 240 km a norte de Nova Deli."),
        h3("Goa: uma ligação histórica"),
        p("Muitos portugueses incluem Goa na viagem pela herança histórica e pelas igrejas de Velha Goa. Goa fica longe de Nova Deli (mais de 1 800 km), por isso a maioria voa; nós tratamos da parte do Norte da Índia e dos transferes para o aeroporto de Deli."),
      ],
    },
    {
      kind: "outstation",
      heading: "Roteiro de duas semanas pelo Rajastão",
      blocks: [
        table(
          ["Dias", "Percurso", "Condução aproximada"],
          [
            ["1–2", "Chegada a Nova Deli, visitas", "Só cidade"],
            ["3", "Nova Deli → Agra", "230 km, ~4 h"],
            ["4", "Agra → Fatehpur Sikri → Jaipur", "240 km, ~5–6 h"],
            ["5–6", "Jaipur", "Só cidade"],
            ["7", "Jaipur → Pushkar", "145 km, ~3 h"],
            ["8–9", "Pushkar → Jodhpur", "190 km, ~4 h"],
            ["10–12", "Jodhpur → Udaipur (templo de Ranakpur)", "~250 km, ~6 h com a visita"],
            ["13–14", "Udaipur → voo para Deli ou regresso por estrada", "Udaipur–Deli ~660 km por estrada"],
          ],
          "Distâncias aproximadas; ajustamos o plano aos seus hotéis e ao seu ritmo."
        ),
        p("Numa viagem de vários dias, o mesmo motorista acompanha-o do princípio ao fim. As **ajudas de custo diárias** cobrem as refeições e o alojamento dele — não precisa de reservar nada; muitos hotéis do Rajastão têm quartos para motoristas. Se terminar em Udaipur e voar de volta, o regresso do carro a Deli aparece claramente no orçamento."),
      ],
    },
    {
      kind: "other",
      heading: "Como são as estradas",
      blocks: [
        p("A **autoestrada Yamuna** até Agra é larga e rápida. A **NH-48** até Jaipur tem muitos camiões e obras. As estradas estaduais entre Pushkar, Jodhpur e Udaipur são mais estreitas e atravessam aldeias. Fora das autoestradas, conte com uma média de 50 a 60 km/h, incluindo pausas."),
        p("A parte mais lenta é quase sempre entrar e sair das grandes cidades. Sair de Nova Deli antes das 7h pode poupar uma hora. Conduzir de noite nas estradas nacionais deve evitar-se: há muitos camiões, pouca iluminação e nevoeiro em dezembro e janeiro. Planeamos os percursos para chegar ao hotel de dia."),
      ],
    },
    {
      kind: "other",
      heading: "Festas e épocas a ter em conta",
      blocks: [
        ul(
          "**Diwali (outubro ou novembro):** cidades iluminadas, mas hotéis cheios e estradas movimentadas.",
          "**Feira de Pushkar (normalmente novembro):** muito fotogénica; reserve cedo.",
          "**Holi (fevereiro ou março):** festa das cores; use roupa que possa estragar.",
          "**Nevoeiro de inverno (meados de dezembro a janeiro):** atrasos em voos e saídas cedo.",
          "**Monção (julho a setembro):** o Rajastão fica verde; na montanha há risco de deslizamentos."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Escolher a viatura",
      blocks: [
        ul(
          "**Sedan (Dzire ou Etios):** dois viajantes e duas malas grandes; o mais económico.",
          "**Ertiga ou Carens:** três ou quatro adultos com bagagem, ou uma família.",
          "**Innova Crysta:** o mais confortável para dias longos no Rajastão; veja [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9 a 26 lugares para grupos; veja [aluguer de Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("Cadeirinhas de criança não são padrão nos táxis indianos; se precisar de um assento elevatório, traga-o e avise na reserva."),
      ],
    },
    {
      kind: "other",
      heading: "Viajar com crianças ou com pais mais velhos",
      blocks: [
        p("Um carro com motorista é a forma mais simples de ver o Norte da Índia com crianças pequenas ou com avós. Pode parar sempre que alguém precisar, ter água e lanches à mão e deixar a bagagem fechada no carro enquanto visita um forte. Para famílias, uma Ertiga ou uma Innova Crysta dá espaço para esticar as pernas. Não faça mais de 6 a 7 horas de estrada por dia e combine pausas a cada duas ou três horas. No Taj Mahal e no Forte Amber há bastante caminhada; uma cadeira de rodas dobrável pode ajudar os mais velhos."),
      ],
    },
    {
      kind: "other",
      heading: "Trabalhar bem com o seu motorista",
      blocks: [
        p("Numa viagem longa passa muito tempo com o motorista, e uma boa relação torna tudo mais fácil. Combine a hora de saída do dia seguinte todas as noites. Diga-lhe se quer parar para fotografias, almoço ou um passeio a pé: ele conhece bons sítios pelo caminho. O motorista não faz de guia dentro dos monumentos; se quiser um guia, contrate um guia oficial à entrada. Se preferir uma viagem tranquila, pode dizê-lo; se quiser música ou recomendações locais, ele costuma ajudar com gosto."),
      ],
    },
    {
      kind: "other",
      heading: "Compras e lembranças",
      blocks: [
        p("Nova Deli, Agra e Jaipur são bons sítios para comprar lembranças: xailes de pashmina, algodão estampado à mão, especiarias e chá, peças de mármore em Agra e prata e pedras em Jaipur. Nos mercados regateia-se; nas lojas estatais os preços são fixos, o que é mais simples para quem não gosta de negociar. As compras ficam em segurança no carro entre paragens. Se não quiser entrar numa loja, basta dizer ao motorista: é sempre você quem decide onde o carro para."),
      ],
    },
    {
      kind: "other",
      heading: "Preços e o que está incluído",
      blocks: [
        p("Todos os preços estão em **rupias indianas (₹)**; o seu banco converte para euros quando paga com cartão."),
        outstationRates(PT_RATES),
        localRates(PT_RATES),
        p("**Incluído:** viatura, combustível e motorista para os quilómetros combinados. **À parte:** ajudas de custo do motorista em viagens de vários dias, portagens, estacionamento, taxas de entrada estaduais, suplemento noturno e GST, salvo indicação em contrário. Veja um exemplo de portagens na página [portagens Deli–Agra](/delhi-to-agra-toll-charges)."),
        p("Um pequeno sinal confirma a reserva no nosso site; o restante paga-se conforme indicado na confirmação. A página de reserva mostra os métodos de pagamento disponíveis; se o cartão for recusado, fale connosco por [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Dicas práticas",
      blocks: [
        ul(
          "**Visto:** os cidadãos portugueses precisam de visto; o visto eletrónico pede-se apenas no portal oficial indianvisaonline.gov.in. Confirme as regras atuais antes de comprar voos.",
          "**Melhor época:** outubro a março. De abril a junho as planícies passam dos 40 °C.",
          "**Gorjetas:** não são obrigatórias; no fim de uma viagem de vários dias muitos viajantes deixam uma gorjeta ao motorista.",
          "**Saúde:** beba apenas água engarrafada ou filtrada.",
          "**Vestuário:** ombros e joelhos cobertos em templos, mesquitas e gurdwaras; os sapatos tiram-se à entrada."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Excursões de um dia a partir de Nova Deli",
      blocks: [
        ul(
          "**Taj Mahal num dia:** saída às 6h, regresso por volta das 21h; veja [ida e volta a Agra no mesmo dia](/delhi-to-agra-same-day-return-taxi).",
          "**Jaipur num dia:** possível mas longo; dois dias é melhor.",
          "**Mathura e Vrindavan:** cerca de 160–180 km, templos de Krishna; veja [Deli–Vrindavan](/delhi-to-vrindavan-cab-service).",
          "**Nova Deli completa:** um pacote de 8 ou 10 horas com a cidade velha e a nova."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Como reservar",
      blocks: [
        ol(
          "Use a caixa de pesquisa no topo da página para uma viagem simples ou envie o roteiro completo por WhatsApp.",
          "Confira o orçamento e a viatura.",
          "Pague o sinal para confirmar.",
          "Receba o nome do motorista, o telefone e a matrícula antes da viagem."
        ),
        p("Saiba mais na [página para viajantes internacionais](/international-cab-service) ou veja a [página para viajantes do Brasil](/pt-br/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Reserve o seu carro com motorista",
      blocks: [
        p("Envie-nos as datas e o percurso aproximado. Respondemos com um orçamento escrito em rupias e um plano diário sugerido, que pode alterar à vontade antes de viajar."),
      ],
    },
  ],
  faqs: [
    { question: "Quanto custa um carro com motorista na Índia?", answer: "Em viagens interurbanas: sedan ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, mais ajudas de custo do motorista, portagens e taxas indicadas no orçamento. Em Nova Deli, um pacote de 8 horas e 80 km começa em ₹2000 para sedan." },
    { question: "Onde dorme o motorista numa viagem de vários dias?", answer: "As ajudas de custo cobrem a comida e o alojamento dele. Muitos hotéis têm quartos para motoristas; não precisa de reservar nada." },
    { question: "O Taj Mahal abre à sexta-feira?", answer: "Não. O Taj Mahal está fechado aos visitantes às sextas-feiras." },
    { question: "O motorista fala português?", answer: "Não. Os motoristas falam hindi e inglês básico; a nossa equipa fala inglês e hindi." },
    { question: "Preciso de carta de condução internacional?", answer: "Não. Quem conduz é o motorista; basta o passaporte e o visto indiano." },
    { question: "Posso pagar em euros?", answer: "Os preços são em rupias indianas. Com cartão, o seu banco faz a conversão para euros." },
    { question: "Qual a melhor época para o Rajastão?", answer: "De outubro a março. De abril a junho faz muito calor." },
    { question: "Posso acabar a viagem em Udaipur e voar para Deli?", answer: "Sim. O orçamento inclui o regresso do carro a Deli, indicado de forma clara." },
    { question: "Qual a diferença horária entre Portugal e a Índia?", answer: "A Índia está 5 h 30 min à frente de Portugal continental no inverno e 4 h 30 min no verão." },
  ],
}
