import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, L, fare, img, type BrPage } from "./shared"

// Read 1 January 2027: indianvisaonline.gov.in/evisa/tvoa.html (4 days, 120 days, 3% bank charge, photo and PDF sizes, yellow fever card, 6-day quarantine, land borders not allowed) and its e-Tourist fee list (Brazil: US$10 / 25 / 40 / 200).
// Consulate General of India, São Paulo: fees for Brazilian nationals from 1 April 2026 (R$540 / R$1,070 + R$20 ICWF, R$82 Sedex), address, hours, yellow fever reminder. Embassy of India, Brasília: jurisdiction page.
// The 5-year fee is US$80 on some other pages; the page tells readers to check the amount on the payment screen.
// Keyword Planner, Brazil, Dec 2025 to Nov 2026: certificado internacional de vacinação: 10k to 100k a month. civp, certificado internacional febre amarela: 1k to 10k.
// visto para india, visto india, visto indiano, evisa india, e visa india, consulado da india, embaixada da india no brasil, aeroporto indira gandhi: 100 to 1k. visto india preço, como tirar visto para india, vacina febre amarela india: 10 to 100.
export const visa: BrPage = {
  slug: "visto-india-cab-aeroporto",
  navTitle: "Visto para a Índia e cab no aeroporto",
  navNote: "Passo a passo do e-Visa, taxas, febre amarela, consulados e a chegada em Délhi",
  metaTitle: "Visto para a Índia 2027 e cab no aeroporto de Délhi",
  metaDescription: "Visto para a Índia 2027 para brasileiros: taxa do e-Visa, foto, passo a passo, certificado de febre amarela, consulados e cab no aeroporto de Délhi.",
  h1: "Visto para a Índia 2027 e cab no aeroporto",
  h1Tagline: "Passo a passo para brasileiros",
  h1Stacked: true,
  guide: true,
  primaryKeyword: "visto para índia",
  ctaHeading: "Visto aprovado? Reserve seu cab no aeroporto",
  intro: "Todo brasileiro que viaja a turismo precisa de **visto para a Índia**, e quase todos usam o visto eletrônico, o **e-Visa**. Esta página mostra como pedir, quanto custa e quais erros evitar. Depois vem a nossa parte: o **cab no aeroporto de Délhi**, com motorista à sua espera quando o avião pousa.",
  quick: {
    q: "Brasileiro precisa de visto para a Índia? Quanto custa?",
    a: "**Sim, precisa.** O visto eletrônico de 30 dias custa **US$ 10** para quem chega de abril a junho e **US$ 25** nos outros meses. O de 1 ano custa **US$ 40** e o de 5 anos, **US$ 200**, mais 3% do banco. Peça em **indianvisaonline.gov.in** pelo menos **4 dias antes** de chegar. Leve também o **certificado de febre amarela**.",
  },
  hero: img("/my/four-guests-goindiacab-sign-delhi-airport.webp", 946, 946, "Viajantes na chegada ao aeroporto de Délhi", "Quatro mulheres sorrindo na saída do aeroporto de Délhi com malas e uma placa da GoIndiaCab"),
  sections: [
    S("Visto para a Índia: preço do e-Visa para brasileiros",
      "A taxa muda de país para país. Esta é a linha do Brasil na lista oficial:",
      table(
        ["Visto eletrônico de turismo", "Taxa", "Entradas", "Tempo máximo na Índia"],
        [
          ["30 dias, chegada de abril a junho", "US$ 10", "Várias", "30 dias desde a primeira entrada"],
          ["30 dias, chegada de julho a março", "US$ 25", "Várias", "30 dias desde a primeira entrada"],
          ["1 ano", "US$ 40", "Várias", "180 dias por ano"],
          ["5 anos", "US$ 200", "Várias", "180 dias por ano"],
        ],
        "Lista por país em indianvisaonline.gov.in, lida em 1º de janeiro de 2027. O banco soma 3%."
      ),
      "Alguns sites ainda mostram US$ 80 para o visto de cinco anos. Por isso, antes de digitar o cartão, olhe o valor na tela de pagamento do site oficial. É ele que vale.",
      "**Qual escolher?** Para uma viagem de até quatro semanas, o de 30 dias resolve. Para um curso longo de yoga ou uma viagem que passa de um mês, escolha o de 1 ano. A diferença é de só US$ 15, e você ganha folga se o voo mudar.",
      "A taxa não volta, mesmo que o pedido seja negado. Leia tudo antes de enviar."
    ),
    S("Como tirar o visto para a Índia pela internet",
      "Reserve uma hora tranquila e use um computador. Anexar arquivos no celular dá mais trabalho.",
      ol(
        "Prepare a foto e o PDF do passaporte. As regras estão logo abaixo.",
        "Digite **indianvisaonline.gov.in/evisa** na barra do navegador. Não clique em anúncio.",
        "Comece um novo pedido. Escolha Brasil, passaporte comum, o aeroporto de chegada e a data.",
        "Anote o número temporário. Com ele você volta ao formulário se a página cair.",
        "Escreva o nome igual ao do passaporte, com todos os sobrenomes.",
        "Informe os nomes dos pais, a profissão, o hotel na Índia e um contato no Brasil.",
        "Anexe os arquivos e confira linha por linha.",
        "Pague com cartão internacional. Se falhar, tente outro cartão antes de refazer o pedido.",
        "Acompanhe no mesmo site até aparecer **Granted**.",
        "Imprima duas cópias: uma na bolsa de mão e outra na mala."
      ),
      "O documento que chega por e-mail se chama ETA. Ele é a autorização de viagem. O carimbo do visto é colocado no passaporte em Délhi, depois da foto e das digitais.",
      "A Go India Cab não preenche nem vende visto. Somos uma empresa de cab e contamos aqui o que está nas páginas oficiais."
    ),
    S("Foto e passaporte: tamanho certo para o e-Visa",
      table(
        ["Arquivo", "Formato", "Tamanho", "Como deve ser"],
        [
          ["Sua foto", "JPEG", "10 KB a 1 MB", "Quadrada, fundo claro, rosto de frente, sem óculos"],
          ["Página do passaporte", "PDF", "10 KB a 300 KB", "Nítida, reta, com os quatro cantos visíveis"],
        ],
        "Regras da página oficial do e-Visa."
      ),
      "A foto 3x4 que usamos no Brasil **não serve direto**, porque é mais alta do que larga. Tire uma nova, de frente para uma janela, e corte em quadrado. Deixe a cabeça inteira e um pouco dos ombros.",
      "No passaporte, desligue o flash. O plástico da página brilha e apaga os números. Um aplicativo de scanner no celular faz um bom PDF. Se passar de 300 KB, salve em preto e branco e abra de novo para ver se as letras de baixo continuam legíveis.",
      "Quando a imagem não serve, chega um e-mail pedindo outra. Isso come um ou dois dias do prazo."
    ),
    S("Formulário do visto indiano: dúvidas de brasileiros",
      table(
        ["Campo em inglês", "O que escrever"],
        [
          ["Surname", "Seus sobrenomes, como no passaporte"],
          ["Given name", "Seus nomes, como no passaporte"],
          ["Have you ever changed your name?", "Sim, se você mudou o nome em algum momento da vida"],
          ["Citizenship / National ID no.", "Número da identidade"],
          ["Visible identification marks", "Uma pinta ou cicatriz, ou NONE"],
          ["Religion", "A sua; se não tem, escolha Others"],
          ["Places to be visited", "Delhi, Agra, Jaipur, Varanasi"],
          ["Reference in India", "Nome, endereço e telefone do primeiro hotel"],
          ["Reference in Brazil", "Um parente ou amigo que fica no Brasil"],
          ["Countries visited in last 10 years", "Os países do seu passaporte"],
        ]
      ),
      "**Acentos e cedilha:** escreva sem eles. João vira JOAO, Gonçalves vira GONCALVES. Use como guia as duas linhas de letras e setas na parte de baixo do passaporte.",
      "**Nomes longos:** se o nome não couber, não invente abreviação. Siga exatamente a linha impressa no passaporte, e confira se a passagem está igual.",
      "Os lugares que você escreve não prendem ninguém. Pode incluir outra cidade depois e mudar o trajeto do cab."
    ),
    {
      ...S("Certificado internacional de vacinação: febre amarela",
        "Este é o ponto que mais pega brasileiro de surpresa. A Índia exige o **certificado internacional de vacinação contra febre amarela (CIVP)** de quem vem de país com risco da doença, e o Brasil está entre eles.",
        ol(
          "Procure no seu cartão de vacina se já tomou a dose. Uma dose completa vale para a vida toda.",
          "Se nunca tomou, vá ao posto de saúde. **Conte dez dias** entre a vacina e a chegada na Índia.",
          "Peça o certificado de graça no **gov.br** ou no **Meu SUS Digital**.",
          "Confira se nome e número do documento batem com o passaporte.",
          "Imprima, assine e guarde com o passaporte."
        ),
        "**E quem chega sem ele?** A página oficial do visto diz que o viajante pode ficar **seis dias em quarentena**. A companhia aérea também pode barrar o embarque ainda no Brasil.",
        "**Dose fracionada:** quem tomou a dose menor em campanhas, como em 2018, deve perguntar no posto. Ela não é aceita para o certificado internacional.",
        "**Não pode tomar a vacina?** Gestantes, idosos e pessoas com certas doenças devem falar com o médico sobre o atestado de isenção. Leve esse papel em inglês e pergunte antes ao consulado se ele será aceito."
      ),
    },
    S("Prazo: quando pedir o visto para a Índia",
      "O limite é de **quatro dias antes da chegada**. O site oficial também aceita pedidos com até 120 dias de antecedência. Entre um extremo e outro, este calendário funciona bem:",
      table(
        ["Antes do voo", "Tarefa"],
        [
          ["3 meses", "Ver a validade do passaporte e renovar na Polícia Federal"],
          ["6 semanas", "Conferir a vacina de febre amarela"],
          ["3 semanas", "Enviar o pedido de e-Visa"],
          ["10 dias", "Ver se o status é Granted e confirmar o cab"],
          ["3 dias", "Preencher o e-Arrival Card, que é grátis"],
          ["1 dia", "Mandar o número do voo no WhatsApp"],
        ]
      ),
      "Atenção ao visto de 1 ou 5 anos: o prazo começa no dia da aprovação, e não no dia da viagem. Já os 30 dias do visto curto começam quando você entra na Índia.",
      "Trocou de passaporte depois de pedir? O visto é ligado ao número antigo. Faça um novo pedido."
    ),
    S("Sites falsos de visto: como reconhecer",
      ol(
        "O endereço oficial termina em **.gov.in**. Palavras como \"evisa\", \"india\" e \"online\" em outro endereço não provam nada.",
        "O primeiro resultado da busca muitas vezes é um anúncio. Role a página.",
        "Cobrança de US$ 80, US$ 100 ou mais por um visto de 30 dias é taxa de intermediário.",
        "Site oficial não chama no WhatsApp nem promete visto em duas horas.",
        "Se já pagou no lugar errado, avise o banco no mesmo dia e peça a contestação."
      ),
      "Uma agência de vistos no Brasil pode ajudar quem não se sente seguro com o inglês. É um serviço legal. Só peça que o preço do serviço venha separado da taxa do governo, para saber o que está pagando."
    ),
    {
      ...S("Cab no aeroporto de Délhi: da imigração ao hotel",
        "O aeroporto de Délhi se chama **Indira Gandhi International (DEL)**, e os voos internacionais usam o Terminal 3. Veja o caminho:",
        ol(
          "Siga as placas de Immigration e procure os balcões de **e-Visa**.",
          "Mostre passaporte, autorização impressa, certificado de febre amarela e a confirmação do e-Arrival Card. O preenchimento está no [guia do e-Arrival Card](/blog/india-e-arrival-card).",
          "Tire a foto, deixe as digitais e espere o carimbo. Confira a data antes de sair do balcão.",
          "Pegue as malas e passe pela alfândega.",
          "Entre no Wi-Fi e abra o WhatsApp: nome do motorista, telefone e placa estarão lá.",
          "Vá ao ponto combinado, compare a placa e entre no cab."
        ),
        "A fila da imigração leva de dez minutos a mais de uma hora. O motorista acompanha o voo e sabe disso, então não corra.",
        "Na saída, várias pessoas vão oferecer carro, hotel e chip. Diga que já tem motorista e continue andando. Quem diz que o seu hotel fechou ou que a rua está bloqueada quer vender outra coisa."
      ),
      photo: img("/fr/couple-hall-arrivees-delhi.webp", 1086, 1448, "Recepção na área de desembarque", "Mulher com um buquê vermelho e três homens ao lado de um carrinho de malas no desembarque do aeroporto de Délhi"),
    },
    S("Preço do cab saindo do aeroporto de Délhi",
      table(
        ["Destino", "Distância e tempo", "Sedã"],
        [
          ["Hotel perto do aeroporto (Aerocity)", "5 a 10 km, 15 a 25 minutos", "Peça o preço"],
          ["Centro de Nova Délhi", "15 a 20 km, 30 a 60 minutos", "Peça o preço"],
          ["Cab por 8 horas em Délhi", "Até 80 km", fare(2000)],
          ["Agra, só ida", "230 km, 4 horas", fare(4284)],
          ["Viagem de vários dias", "Até 250 km por dia", `${fare(3250)} por dia`],
        ],
        "Preço por veículo. Pedágio, estacionamento, adicional noturno, taxa estadual e GST são à parte."
      ),
      "O transfer curto depende da hora e do tamanho do carro, por isso mandamos o preço com o número do voo em mãos. Assim o valor já leva em conta a madrugada.",
      "**Quantas malas?** Diga a verdade. Um sedã leva duas grandes. Quatro pessoas com quatro malas grandes precisam de uma Innova Crysta. Mais opções em [cab do aeroporto de Délhi](/airport-taxi-in-delhi)."
    ),
    {
      ...S("Chegada de madrugada: o que fazer",
        "Muitas conexões que saem do Brasil pousam em Délhi entre meia-noite e 5h. Não é problema, desde que o transporte esteja marcado.",
        ol(
          "Avise o hotel que você chega de madrugada, para não perder a reserva.",
          "Pergunte se o quarto fica pronto cedo ou se vale pagar mais uma noite.",
          "Combine o cab antes. Negociar preço às 3h da manhã, com sono, quase sempre sai caro.",
          "Não siga para Jaipur, Agra ou Rishikesh nessa hora. Durma primeiro."
        ),
        "O hotel perto do aeroporto é uma boa saída para a primeira noite. Você dorme logo, e o cab busca você depois do café, já com a estrada clara."
      ),
      photo: img("/my/four-guests-suitcases-beside-car-delhi.webp", 960, 1200, "Quatro viajantes com malas ao lado do cab", "Quatro viajantes com malas de rodinha ao lado de um cab branco no estacionamento do aeroporto"),
    },
    S("Consulado da Índia em São Paulo e Embaixada em Brasília",
      "Para o e-Visa você não vai a lugar nenhum. O consulado só é preciso para o visto em papel ou para casos especiais. O endereço depende do seu estado:",
      table(
        ["Onde você mora", "Quem atende"],
        [
          ["São Paulo, Rio de Janeiro, Paraná, Santa Catarina, Rio Grande do Sul", "**Consulado-Geral da Índia em São Paulo**"],
          ["Todos os outros estados e o Distrito Federal", "**Embaixada da Índia em Brasília**"],
        ],
        "Página de jurisdição da Embaixada da Índia em Brasília."
      ),
      "**São Paulo:** Avenida Paulista, 925, 7º andar. A entrega de documentos é das 9h30 às 12h, de segunda a sexta. **Brasília:** SES 805, lote 24, Asa Sul. Os dois fecham em feriados brasileiros e indianos, então olhe o calendário no site antes de sair de casa.",
      h3("Visto em papel: preço"),
      table(
        ["Visto de turismo no passaporte", "Taxa em São Paulo"],
        [
          ["Até 1 ano", "R$ 540"],
          ["De 1 a 5 anos", "R$ 1.070"],
          ["Taxa fixa por pedido", "R$ 20 a mais"],
          ["Devolução por Sedex", "R$ 82 a mais"],
        ],
        "Tabela do consulado para brasileiros, válida desde 1º de abril de 2026."
      ),
      "O pagamento é por depósito ou transferência. Para a maioria dos turistas, o e-Visa é mais barato e não pede que o passaporte saia de casa."
    ),
    S("Qual visto pedir: turismo, yoga, negócios ou estudo",
      table(
        ["Sua viagem", "Visto"],
        [
          ["Taj Mahal, Rajastão, templos", "e-Tourist"],
          ["Retiro ou curso curto de yoga", "e-Tourist"],
          ["Visita a amigos", "e-Tourist"],
          ["Reunião, feira, compra de mercadoria", "e-Business"],
          ["Tratamento em hospital", "e-Medical"],
          ["Acompanhante do paciente", "e-Medical Attendant"],
          ["Faculdade, trabalho ou jornalismo", "Visto em papel, no consulado"],
        ]
      ),
      "Vai fazer uma **formação de yoga** com diploma? Pergunte à escola e ao consulado qual visto eles indicam. As regras falam em curso curto, e um mês inteiro com certificado pode gerar dúvida.",
      "Tem segundo passaporte, como o italiano ou o português? A taxa e as regras seguem o passaporte que você usar. Entre e saia da Índia com o mesmo."
    ),
    S("Regras do visto que mudam o roteiro",
      ol(
        "**Entrada só por aeroporto ou porto da lista.** Délhi, Mumbai, Jaipur, Goa e Calcutá estão nela. Com e-Visa não se entra por terra.",
        "**Nepal no meio da viagem:** o e-Visa aceita várias entradas, mas você precisa voltar de avião.",
        "**Não dá para prolongar.** Também não dá para trocar por outro tipo de visto dentro da Índia.",
        "**Áreas protegidas:** partes de Ladakh, Sikkim e do nordeste pedem permissão extra.",
        "**Cada criança precisa do próprio visto**, até bebê de colo. Para sair do Brasil com só um dos pais, leve a autorização de viagem do outro.",
        "**Telefone via satélite** não pode entrar sem autorização. Deixe em casa."
      ),
      "Um detalhe de planejamento: se o seu voo internacional vai embora no 30º dia, peça o visto de 1 ano. Um cancelamento no último dia deixaria você com o visto vencido."
    ),
    S("e-Visa ou visto em papel: qual é melhor?",
      table(
        ["Ponto", "e-Visa", "Visto em papel"],
        [
          ["Onde pedir", "Na internet", "Consulado ou embaixada"],
          ["Passaporte", "Fica com você", "Vai para o consulado"],
          ["Preço para 1 ano", "US$ 40 mais 3%", "R$ 540 mais taxas"],
          ["Entrada", "Aeroportos e portos da lista", "Também por fronteiras de terra abertas a turistas"],
          ["Troca de tipo", "Não pode", "Pergunte ao consulado"],
        ]
      ),
      "Para uma viagem comum com chegada em Délhi, o e-Visa ganha em tudo. O papel faz sentido para quem quer cruzar do Nepal por terra, vai estudar ou trabalhar, ou teve o pedido eletrônico negado."
    ),
    S("Exemplos: qual visto e qual cab para cada viagem",
      h3("Casal com 12 dias em fevereiro"),
      `Cada um pede o visto de 30 dias, a US$ 25. Um sedã por doze dias custa ${fare(39000)}. O pedido sai em janeiro, três semanas antes do voo.`,
      h3("Mãe e filha em um curso de yoga em maio"),
      "Vinte dias na Índia, com chegada em maio: a taxa cai para US$ 10 por pessoa. O cab leva do aeroporto até Rishikesh e volta para buscar as duas no fim. Não há motivo para pagar por um carro parado durante o curso.",
      h3("Aposentado que quer ir e voltar duas vezes no ano"),
      "O visto de 1 ano, a US$ 40, cobre as duas viagens. Basta respeitar o limite de dias e chegar sempre por avião.",
      h3("Grupo de doze pessoas"),
      "Cada pessoa faz o próprio pedido. Uma pessoa do grupo deve conferir os doze nomes com os doze passaportes, porque um erro de letra segura o grupo inteiro no balcão. Uma van espera todos no mesmo ponto do aeroporto."
    ),
    S("Perguntas do agente na imigração de Délhi",
      "A conversa é curta e em inglês. Ter a resposta pronta tira o nervosismo:",
      table(
        ["Pergunta", "Em português", "Resposta possível"],
        [
          ["Purpose of visit?", "Qual é o motivo da viagem?", "Tourism"],
          ["How many days?", "Quantos dias?", "Fifteen days"],
          ["Where are you staying?", "Onde vai ficar?", "Mostre a reserva do hotel"],
          ["First time in India?", "Primeira vez na Índia?", "Yes, first time"],
          ["Yellow fever card?", "Certificado de febre amarela?", "Entregue o original"],
          ["Put your four fingers here", "Coloque quatro dedos aqui", "Siga o desenho na máquina"],
        ]
      ),
      "Fale a verdade e responda só ao que foi perguntado. Quem tem visto de turismo não deve dizer que veio trabalhar, nem de brincadeira.",
      "Se não entender, diga \"please repeat slowly\". Mantenha os papéis na mão, em ordem, e o celular guardado. Não fotografe a área de imigração.",
      "Viajando em família, aproximem-se juntos do balcão. As crianças também passam pelo agente, e o adulto responde por elas."
    ),
    S("Conexão, mala despachada e alfândega na Índia",
      "O Brasil e a Índia ficam longe, e quase todo passageiro faz ao menos uma conexão. Três cuidados evitam dor de cabeça.",
      ol(
        "**Mala:** pergunte no balcão do Brasil até onde ela vai. Se você tem um voo interno depois de Délhi, em geral é preciso retirar a mala em Délhi, passar pela alfândega e despachar de novo.",
        "**Tempo:** deixe pelo menos quatro horas entre a chegada internacional e o voo interno. A fila da imigração é imprevisível.",
        "**Remédios:** leve na embalagem original, com receita. Guarde na bolsa de mão o que você toma todo dia."
      ),
      "**Mala que não chegou?** Vá ao balcão da companhia antes de sair da área de bagagem e peça o número do registro. Avise também o motorista, porque isso pode levar uma hora. Depois, a mala é entregue no hotel, então confirme o endereço e o telefone.",
      "Dinheiro em espécie acima de US$ 5.000, ou US$ 10.000 somando cheques de viagem, precisa ser declarado na chegada. A maioria dos turistas não chega perto disso e sai pelo caminho verde.",
      "Ao trocar de terminal para um voo interno, confira no bilhete qual é o terminal. O T1 fica longe do T3. Um cab entre os dois leva cerca de 20 a 30 minutos, mais o trânsito."
    ),
    S("Cab no aeroporto de Délhi: reservado, balcão ou aplicativo?",
      table(
        ["Opção", "Lado bom", "Lado ruim"],
        [
          ["Cab reservado", "Preço e placa antes do voo, ajuda com malas", "Precisa reservar"],
          ["Balcão no aeroporto", "Paga antes, sem conversa", "Fila e carro que você não escolhe"],
          ["Aplicativo", "Barato de dia", "Pede internet, e o ponto de encontro confunde"],
          ["Metrô", "O mais barato", "Não funciona de madrugada e cansa com malas"],
        ]
      ),
      "Viaja leve e chega ao meio-dia? O metrô até o centro é ótimo. Com malas, criança, pais idosos ou chegada à noite, o cab reservado vale a diferença.",
      "Na reserva, confirme cinco pontos: preço total, estacionamento, adicional noturno, tempo de espera e tamanho do carro. Peça tudo na mesma mensagem e guarde a resposta."
    ),
    S("Visto negado, demorado ou com erro: o que fazer",
      table(
        ["Problema", "Solução"],
        [
          ["Status parado há vários dias", "Veja a caixa de spam: pode haver pedido de nova foto"],
          ["Pagamento saiu, mas o site não mostra", "Use a opção Verify Payment antes de pagar de novo"],
          ["Nome com uma letra errada", "Faça um novo pedido; o erro pode barrar o embarque"],
          ["Data de chegada mudou", "Veja se ainda está no prazo escrito na autorização"],
          ["Pedido negado", "Procure o consulado e tente o visto em papel"],
        ]
      ),
      "A ajuda oficial do e-Visa atende em inglês pelo e-mail **indian-evisa@gov.in**. Mande o número do pedido e uma frase curta com o problema.",
      "Enquanto o visto está em análise, você já pode reservar o cab. Só nos avise. Se a data mudar, mudamos a busca junto com o voo."
    ),
    S("Depois do aeroporto: preço do cab para viajar",
      fleetTable("br", [3, 7], "Preço por veículo, com 250 km por dia e diária do motorista. R$ 1 vale cerca de ₹16,36. Pedágio, estacionamento, taxa estadual e GST são à parte."),
      `O primeiro passeio de quase todo mundo é o [cab para o Taj Mahal](${L.taj}), a partir de ${fare(6048)} ida e volta. Quem tem mais tempo escolhe um dos [roteiros de 7, 10 e 15 dias](${L.trip}).`,
      `Procura os rituais do rio sagrado? Veja o [cab em Varanasi](${L.ganges}). Todos os serviços estão reunidos no [cab na Índia para brasileiros](${HUB}).`
    ),
    S("Família com crianças: documentos e chegada",
      "Viajar com filhos pede alguns papéis a mais. Separe uma pasta para cada criança.",
      ol(
        "Passaporte próprio e visto próprio, também para bebês.",
        "Foto quadrada da criança sozinha, sem chupeta e sem a mão de um adulto aparecendo.",
        "Certificado de vacinação. Bebês pequenos podem não ter idade para a vacina de febre amarela, então pergunte ao pediatra e ao consulado.",
        "Autorização de viagem do pai ou da mãe que não vai junto, conforme a regra brasileira.",
        "Certidão de nascimento, útil quando os sobrenomes são diferentes."
      ),
      "No aeroporto, leve um lanche e um casaco na bolsa de mão. A fila cansa os pequenos, e o ar-condicionado é forte. Para a busca, escolha um carro maior do que você acha necessário: carrinho de bebê e malas enchem rápido o porta-malas.",
      "Precisa de cadeirinha? Avise na reserva. Nem todo carro na Índia tem uma, e por isso muitos pais trazem a própria."
    ),
    S("Dinheiro, chip e primeiras horas em Délhi",
      ol(
        "**Dinheiro:** saque ou troque pouco no aeroporto, só para o primeiro dia. Na cidade a taxa costuma ser melhor.",
        "**Chip:** peça na loja oficial do desembarque, com passaporte e visto. A ativação pode levar algumas horas. Um eSIM comprado no Brasil já chega funcionando.",
        "**Água:** compre uma garrafa lacrada antes de sair.",
        "**Banheiro:** use o do terminal, que é limpo.",
        "**Endereço do hotel:** tenha por escrito em inglês, com telefone.",
        "**Hora:** adiante o relógio 8 horas e 30 minutos em relação a Brasília."
      ),
      "No primeiro dia, não marque nada além de um passeio curto. O corpo ainda está no Brasil. Uma volta de cab pelo Portão da Índia no fim da tarde e um jantar cedo ajudam a ajustar o sono."
    ),
    S("Lista final antes de embarcar para a Índia",
      table(
        ["Documento", "Impresso", "No celular"],
        [
          ["Passaporte com 6 meses de validade e 2 páginas livres", "Original", "Foto"],
          ["Autorização do e-Visa com status Granted", "2 cópias", "Sim"],
          ["Certificado de febre amarela", "Original assinado", "Foto"],
          ["Confirmação do e-Arrival Card", "1 cópia", "Sim"],
          ["Passagem de volta", "1 cópia", "Sim"],
          ["Endereço do primeiro hotel", "1 cópia", "Sim"],
          ["Seguro viagem", "1 cópia", "Sim"],
          ["Confirmação do cab", "Não precisa", "No WhatsApp"],
        ]
      ),
      "Deixe uma cópia de tudo com alguém no Brasil. Se a bolsa sumir, essa pessoa manda os arquivos em minutos.",
      "Pronto para marcar a chegada? Mande o voo, o hotel e o número de malas no [WhatsApp](" + WA + "). O preço vem por escrito, e a reserva é confirmada com 15%."
    ),
  ],
  faqs: [
    Q("Brasileiro precisa de visto para a Índia em 2027?", "Sim. Para turismo, o caminho mais simples é o visto eletrônico no site indianvisaonline.gov.in."),
    Q("Quanto custa o visto para a Índia?", "O de 30 dias custa US$ 10 de abril a junho e US$ 25 de julho a março. O de 1 ano custa US$ 40 e o de 5 anos, US$ 200, mais 3% do banco. Confirme na tela de pagamento."),
    Q("Quanto tempo demora o visto eletrônico da Índia?", "O site não promete prazo fixo. O limite para pedir é de quatro dias antes da chegada, mas três semanas é mais seguro."),
    Q("Qual é o site oficial do visto da Índia?", "indianvisaonline.gov.in. Endereços que não terminam em .gov.in são de empresas particulares."),
    Q("A Índia exige vacina de febre amarela de brasileiros?", "Sim. Leve o certificado internacional. A vacina deve ser tomada pelo menos dez dias antes da chegada."),
    Q("Como tirar o certificado internacional de vacinação?", "Com a vacina registrada, peça de graça no gov.br ou no Meu SUS Digital. Depois imprima e assine."),
    Q("A foto 3x4 serve para o visto da Índia?", "Não sem corte. A foto precisa ser quadrada, com fundo claro, sem óculos, em JPEG de 10 KB a 1 MB."),
    Q("Posso trabalhar na Índia com visto de turismo?", "Não. Trabalho pago pede outro visto, solicitado no consulado."),
    Q("Criança precisa de visto para a Índia?", "Sim. Cada criança, mesmo bebê, precisa do próprio passaporte e do próprio visto."),
    Q("Onde fica o consulado da Índia no Brasil?", "Em São Paulo, na Avenida Paulista, 925, 7º andar. Ele atende SP, RJ, PR, SC e RS. Os outros estados são atendidos pela Embaixada em Brasília."),
    Q("Posso entrar na Índia por terra com e-Visa?", "Não. O e-Visa vale só para chegada pelos aeroportos e portos da lista oficial."),
    Q("Posso prolongar o visto eletrônico na Índia?", "Não. Ele não pode ser prolongado nem trocado. Se pensa em ficar mais de 30 dias, peça o de 1 ano."),
    Q("Como encontro o motorista no aeroporto de Délhi?", "Você recebe nome, telefone e placa pelo WhatsApp. Ao sair do desembarque, vá ao ponto combinado e confira a placa."),
    Q("E se o meu voo atrasar?", "Acompanhamos o número do voo e mudamos o horário da busca. Se perder a conexão, avise pelo WhatsApp com o novo voo."),
    Q("Tem cab no aeroporto de Délhi de madrugada?", "Sim, a qualquer hora, com reserva. Pode haver adicional noturno, que aparece no preço por escrito."),
    Q("Vocês fazem o visto para mim?", "Não. Cuidamos do cab e do motorista. O pedido de visto é feito por você ou por uma agência de vistos."),
  ],
}
