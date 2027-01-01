import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, L, fare, real, img, type BrPage } from "./shared"

// Checked 1 January 2027. Distances are road estimates. There is no published fixed fare for Varanasi airport pickup or a local day, so the page says "ask for the price".
// Trip price = days x (250 km x rate + ₹500). Temple phone rules come from travel guides, so the page says to check at the hotel.
// Keyword Planner, Brazil, Dec 2025 to Nov 2026: rio ganges, ganges rio, shiva: 10k to 100k a month. varanasi, varanasi ganges, ganges, ghats, sadhu, deuses hindus, templo hindu: 1k to 10k.
// varanasi india, benares, kashi, kashi vishwanath, sarnath, prayagraj, allahabad, ayodhya, onde fica o rio ganges, rio ganges poluição, sadhus india, rio sagrado da india: 100 to 1k. ganga aarti, banho no rio ganges, varanasi o que fazer, ghats varanasi, cremação no rio ganges: 10 to 100.
export const varanasi: BrPage = {
  slug: "cab-varanasi-rio-ganges",
  navTitle: "Cab em Varanasi e no Rio Ganges",
  navNote: "Aeroporto, ghats, barco, Ganga Aarti, Sarnath e Ayodhya com motorista",
  metaTitle: "Cab em Varanasi: Rio Ganges, ghats e passeio de barco",
  metaDescription: "Cab em Varanasi com motorista para aeroporto, Rio Ganges, ghats, Sarnath e Ayodhya. Viagem de sedã a partir de ₹3.250 (R$ 199) por dia. Veja horários.",
  h1: "Cab em Varanasi e no Rio Ganges",
  h1Tagline: "Aeroporto, ghats, Sarnath e Ayodhya",
  h1Stacked: true,
  primaryKeyword: "rio ganges",
  ctaHeading: "Peça o preço do seu cab em Varanasi",
  intro: "**Varanasi** é a cidade mais sagrada do **Rio Ganges**, e também uma das mais confusas para quem chega. Com um **cab e motorista**, você vai do aeroporto ao hotel, visita Sarnath e segue até Ayodhya sem discutir preço na rua. Veja onde o carro chega, a que horas são os rituais e quanto custa cada viagem.",
  quick: {
    q: "Como visitar o Rio Ganges em Varanasi de cab?",
    a: `Voe de Délhi a **Varanasi** em cerca de 1h30 e reserve um cab no aeroporto, que fica a 25 km da cidade. O carro para perto dos ghats, e o final do caminho é a pé. Viagens para fora da cidade custam a partir de **${fare(3250)} por dia** no sedã. Fique **duas noites**: uma para a cerimônia do fogo e uma manhã para o barco.`,
  },
  hero: img("/tour-photos/varanasi-ghats-at-sunset-from-the-ganga.jpg", 1310, 874, "Ghats de Varanasi no fim da tarde", "Barcos no Rio Ganges e torres de templos de Varanasi sob um céu laranja"),
  sections: [
    S("Serviços de cab em Varanasi",
      "Nem todo mundo precisa de carro o tempo todo. Veja qual destas opções combina com a sua viagem:",
      table(
        ["Serviço", "Distância e tempo", "Indicado para"],
        [
          ["Aeroporto ao hotel", "25 km, 50 a 90 minutos", "Quem chega de avião"],
          ["Sarnath, meio dia", "20 km ida e volta, 3 a 4 horas", "Quem gosta de budismo"],
          ["Cab por um dia", "Cidade e arredores, 8 horas", "Famílias e idosos"],
          ["Varanasi a Prayagraj", "125 km, 3 horas", "Encontro dos rios"],
          ["Varanasi a Ayodhya", "220 km, 5 horas", "Templo de Ram"],
          ["Délhi a Varanasi com paradas", "820 km, 2 dias", "Quem quer ver o caminho"],
        ],
        "Tempos aproximados. Em dias de festa, some pelo menos uma hora."
      ),
      "**Nossa opinião sincera:** para dois dias só em Varanasi, reserve o aeroporto e Sarnath. Na beira do rio, o carro não ajuda, porque ali se anda a pé. O cab para a viagem inteira compensa quando você junta Ayodhya, Lucknow ou Agra."
    ),
    S("Preço do cab em Varanasi e para outras cidades",
      fleetTable("br", [3, 7], "Preço por veículo para viagens entre cidades, com 250 km por dia e diária do motorista. R$ 1 vale cerca de ₹16,36. Pedágio, estacionamento, taxa estadual e GST são à parte."),
      "O transfer do aeroporto, o passeio a Sarnath e o dia na cidade têm preço conforme a data e o veículo. Mande o dia e o número de pessoas, e a resposta vem por escrito. Em viagem só de ida, a volta do carro vazio entra na conta, e isso aparece separado.",
      `**Exemplo:** três amigas vão de Varanasi a Ayodhya e voltam em dois dias de sedã. O valor base é ${fare(6500)}, cerca de ${real(6500 / 3)} para cada uma.`
    ),
    {
      ...S("Cab no aeroporto de Varanasi",
        "O aeroporto fica em Babatpur, a noroeste da cidade. Ele recebe voos de Délhi, Mumbai e outras cidades da Índia. Ao sair, você já verá o trânsito: motos, vacas, procissões e caminhões na mesma rua.",
        ol(
          "Mande o número do voo que chega a Varanasi, e não o do voo do Brasil.",
          "Passe o nome e o telefone do hotel. Muitas pousadas ficam em becos sem número.",
          "Peça ao hotel alguém para esperar você no ponto onde o carro para.",
          "Combine antes o valor de quem vai carregar a mala.",
          "Se alguém disser que o seu hotel fechou, ligue para ele. Quase sempre é mentira para ganhar comissão."
        ),
        "**Chega depois das 22h?** Durma a primeira noite na região de Cantonment, onde o cab para na porta. Procurar um beco escuro com malas não é um bom começo."
      ),
      photo: img("/guest-photos/family-garlands-varanasi-airport-toyota-cars.jpg", 1600, 721, "Família com guirlandas e carros em Varanasi", "Sete pessoas com guirlandas de flores entre dois carros brancos no estacionamento"),
    },
    S("Onde fica o Rio Ganges",
      "**O Rio Ganges fica no norte da Índia.** Ele nasce do gelo do Himalaia, corre para o leste por cerca de 2.500 km e termina no mar, no Golfo de Bengala, em Bangladesh. Na Índia, todos dizem **Ganga**. Use esse nome com o motorista.",
      table(
        ["Cidade no Ganges", "De Délhi", "Como é o rio ali"],
        [
          ["Rishikesh", "240 km", "Verde, frio e rápido"],
          ["Haridwar", "220 km", "Largo, com muitos peregrinos"],
          ["Prayagraj", "690 km", "Encontra o rio Yamuna"],
          ["Varanasi", "820 km", "Largo, calmo e cheio de rituais"],
          ["Patna", "1.050 km", "Enorme, com ilhas de areia"],
        ]
      ),
      "Por que ele é o **rio sagrado da Índia**? Os hindus contam que Ganga é uma deusa que desceu do céu. Para a terra não quebrar com a força da água, o deus Shiva segurou a queda nos cabelos. Por isso muitas imagens de Shiva têm um fio de água saindo da cabeça."
    ),
    {
      ...S("O que fazer em Varanasi: dois dias com cab e a pé",
        table(
          ["Hora", "Primeiro dia", "Segundo dia"],
          [
            ["5h15", "", "Barco ao nascer do sol"],
            ["7h00", "", "Chá e café da manhã nos becos"],
            ["9h30", "", "Cab para Sarnath"],
            ["13h00", "Chegada e almoço", "Almoço e descanso"],
            ["16h00", "Caminhada pelos ghats", "Loja de seda ou universidade"],
            ["17h30", "Lugar para a cerimônia", "Segundo passeio de barco"],
            ["19h30", "Jantar vegetariano", "Jantar com vista para o rio"],
          ],
          "Horários de inverno. No verão, comece 30 minutos antes e deixe a noite para uma hora depois."
        ),
        "O meio do dia fica livre de propósito. O calor, o barulho e as emoções cansam. Varanasi é uma cidade para ver devagar.",
        "Com um terceiro dia, atravesse o rio até o forte de Ramnagar ou passeie pelo campus da universidade hindu, que é verde e silencioso."
      ),
    },
    S("Ghats de Varanasi: qual visitar primeiro",
      "**Ghats** são escadarias de pedra que descem até a água. Varanasi tem mais de oitenta, lado a lado, na margem oeste. Como o sol nasce do outro lado, todas ficam douradas de manhã.",
      table(
        ["Ghat", "O que tem", "Melhor hora"],
        [
          ["Assi", "Cafés, yoga e menos gente", "Nascer do sol"],
          ["Dashashwamedh", "A maior cerimônia do fogo", "Noite"],
          ["Manikarnika", "O principal lugar de cremação", "De longe, em silêncio"],
          ["Harishchandra", "Cremação, em lugar menor", "De longe, em silêncio"],
          ["Panchganga", "Escadas antigas e calma", "Fim da tarde"],
          ["Namo", "Novo, largo, com acesso de carro", "Noite, com idosos"],
        ]
      ),
      "Do Assi até o centro são uns 40 minutos andando pela margem. Entre julho e setembro o rio sobe, cobre as escadas e a caminhada fica impossível. Nessa época os barcos também podem parar.",
      "As pedras molhadas escorregam muito. Use sandália presa no pé ou tênis, e não chinelo."
    ),
    S("Passeio de barco no Rio Ganges",
      "O barco é o melhor jeito de entender a cidade. De dentro da água, os ghats passam como um filme.",
      ol(
        "**Vá 30 minutos antes do sol.** O céu muda de cor no caminho.",
        "**Escolha barco a remo** para ouvir os sinos. O barco a motor vai mais longe, mas faz barulho.",
        "**Pergunte três coisas antes de subir:** o preço é por barco ou por pessoa? Quanto tempo dura? Onde termina?",
        "**Peça colete.** Nem sempre oferecem.",
        "**Não pague tudo no começo.** Metade antes e metade no fim é justo.",
        "**Evite barco cheio demais** na hora da cerimônia."
      ),
      "O barqueiro conta histórias no caminho, quase sempre em inglês simples. Algumas são lendas e outras são propaganda de loja, então ouça com um sorriso e não prometa compras. Uma hora é suficiente para ver os ghats principais. Com duas horas, você vai de uma ponta à outra. De dezembro a fevereiro faz frio na água, então leve casaco. O valor do barco é pago direto ao barqueiro e não entra no preço do cab."
    ),
    {
      ...S("Ganga Aarti: o ritual no Rio Ganges à noite",
        "Todas as noites, sacerdotes levantam lâmpadas de fogo e incenso para agradecer ao rio. Essa cerimônia se chama **Ganga Aarti**. A mais famosa é no ghat Dashashwamedh e dura cerca de 45 minutos.",
        ol(
          "No inverno começa perto das 18h, e no verão perto das 19h.",
          "Chegue uma hora antes para sentar na escada.",
          "Ver de um barco é mais confortável para quem não gosta de multidão.",
          "No Assi há uma cerimônia menor de manhã cedo, com música e yoga.",
          "É de graça. Se alguém cobrar pela escada, procure outro lugar."
        ),
        "Na saída, milhares de pessoas se levantam ao mesmo tempo. Combine com o motorista um encontro meia hora depois do fim, em um ponto fácil, e tome um chá enquanto a rua esvazia."
      ),
      photo: img("/guest-photos/varanasi-ganga-aarti-priests-with-brass-lamps.jpg", 1100, 800, "Cerimônia Ganga Aarti em Varanasi", "Sacerdotes levantam grandes lâmpadas de metal com fogo durante a Ganga Aarti em Varanasi"),
    },
    S("Banho no Rio Ganges e poluição: pode entrar?",
      "Para os hindus, o **banho no Rio Ganges** limpa os erros desta vida e das outras. De manhã, centenas de pessoas entram na água. Turista também pode, mas nós não recomendamos em Varanasi.",
      "**O Rio Ganges é poluído?** Nesse trecho, sim. Ele já passou por muitas cidades e recebe esgoto, lixo e cinzas. Engolir um pouco pode dar problema de estômago, e um corte na pele pode infeccionar.",
      ol(
        "Quer participar? Toque a água com a ponta dos dedos.",
        "Ou solte na água uma vela com flores, chamada diya.",
        "Lave as mãos antes de comer.",
        "Não beba a água vendida em garrafinhas de lembrança.",
        "Para molhar os pés de verdade, vá a Rishikesh, onde o rio desce limpo da montanha."
      ),
      "Quem entrar deve ir com roupa. Biquíni e sunga não são bem vistos. O fundo cai de repente, e a corrente puxa, então não solte a corrente de metal presa nos degraus."
    ),
    S("Cremação no Rio Ganges: respeito antes da foto",
      "Os hindus acreditam que morrer em Varanasi liberta a alma de nascer de novo. Por isso, famílias trazem seus mortos de longe, e o fogo nos ghats de cremação não apaga, nem de dia nem de noite.",
      ol(
        "Não fotografe nem filme, nem mesmo do barco.",
        "Fique longe das famílias. É um enterro, não um passeio.",
        "Fale baixo.",
        "Não siga quem oferece \"vista melhor\" de um terraço.",
        "Recuse pedidos de dinheiro para lenha. Não há como saber para onde vai."
      ),
      "Você vai notar que quase ninguém chora. Muitos acreditam que as lágrimas prendem a alma que precisa partir. Vá preparado, porque a cena mexe com muita gente. Com crianças, peça ao barqueiro para virar antes do ghat Manikarnika."
    ),
    {
      ...S("Shiva, deuses hindus e os sadhus de Varanasi",
        "Varanasi é a cidade de **Shiva**. Saber quem é quem ajuda a entender as imagens em cada esquina:",
        table(
          ["Deus hindu", "Como reconhecer", "O que representa"],
          [
            ["Shiva", "Tridente, cobra no pescoço, lua no cabelo", "Transformação"],
            ["Vishnu", "Pele azul, disco e concha", "Proteção"],
            ["Brahma", "Quatro cabeças", "Criação"],
            ["Ganesha", "Cabeça de elefante", "Boa sorte e novos começos"],
            ["Hanuman", "Forma de macaco", "Força e devoção"],
            ["Durga", "Muitos braços, montada em um leão ou tigre", "Coragem"],
            ["Lakshmi", "Flor de lótus e moedas", "Riqueza"],
          ]
        ),
        "**Sadhus** são homens santos que deixaram casa e família. Alguns cobrem o corpo de cinza, outros usam roupa laranja. Há sadhus de verdade e há quem se vista assim para foto. Peça licença antes de fotografar e espere um pedido de dinheiro em troca."
      ),
      photo: img("/fr/voyageuse-sadhus-varanasi.webp", 1400, 1000, "Viajante com sadhus em Varanasi", "Mulher com as mãos juntas sentada entre três sadhus de turbante laranja diante de um muro de pedra"),
    },
    S("Templo Kashi Vishwanath: como entrar",
      "**Kashi** é o nome antigo de Varanasi, e **Kashi Vishwanath** é o templo de Shiva mais importante da cidade, com a torre coberta de ouro. Este **templo hindu** tem segurança forte.",
      ol(
        "Deixe celular, câmera, relógio inteligente e caneta no hotel. Há armários na rua, mas o hotel é mais seguro.",
        "Leve o passaporte, porque podem pedir.",
        "Cubra ombros e joelhos e evite couro.",
        "Não aceite flores sem perguntar o preço.",
        "Segunda-feira é o dia de Shiva: a fila pode durar horas."
      ),
      "As regras mudam em dias de festa, então pergunte no hotel na noite anterior. Se não quiser entrar, a passagem larga entre o templo e o rio já vale a visita, e é boa para quem anda com dificuldade.",
      "A cidade tem três nomes: Kashi, **Benares** e Varanasi. Em placas, mapas e bilhetes de trem, todos significam o mesmo lugar."
    ),
    S("Sarnath de cab: onde Buda ensinou",
      "A 10 km do centro, **Sarnath** é o contrário de Varanasi: gramado, silêncio e espaço. Foi ali que Buda fez o primeiro ensinamento, para cinco companheiros.",
      ol(
        "**Estupa Dhamek:** torre redonda de tijolo e pedra com mais de 40 metros.",
        "**Ruínas dos mosteiros:** bases de tijolo em um jardim grande, com pouca sombra.",
        "**Museu:** guarda os quatro leões que viraram o símbolo da Índia. Veja o dia de fechamento antes de ir.",
        "**Templos de outros países:** Tailândia, Japão e Tibete têm os seus."
      ),
      "Duas a três horas bastam. O cab espera no estacionamento. Vá de manhã, logo depois do barco, e volte para o almoço.",
      "**Bodh Gaya**, onde Buda alcançou a iluminação, fica a 250 km, de cinco a seis horas de estrada. Dá para ir de cab e voar de volta a partir de Gaya."
    ),
    {
      ...S("De Varanasi a Ayodhya e Prayagraj de cab",
        h3("Ayodhya"),
        "**Ayodhya** é a cidade do deus Ram. O grande templo novo abriu em janeiro de 2024 e recebe multidões. São cinco horas de estrada desde Varanasi. Durma uma noite: veja as luzes do rio Saryu à noite e entre no templo de manhã. Celular e bolsa ficam em armários na entrada.",
        h3("Prayagraj, a antiga Allahabad"),
        "Em **Prayagraj**, o Ganges encontra o Yamuna. Um barco leva até o ponto em que as duas cores de água se juntam. A cidade recebe a Kumbh Mela, a maior reunião religiosa do mundo; a última grande foi em 2025. Todo ano, em janeiro e fevereiro, há uma festa menor, com ruas fechadas.",
        h3("Lucknow"),
        "Boa parada entre Délhi e Ayodhya. O portão Rumi Darwaza e o kebab que desmancha na boca valem uma noite.",
        "Rotas e distâncias: [cab de Délhi para Ayodhya](/delhi-to-ayodhya-cab-service), [cab de Délhi para Prayagraj](/delhi-to-prayagraj-cab-service) e [cab de Délhi para Lucknow](/delhi-to-lucknow-cab-service)."
      ),
      photo: img("/tour-photos/ayodhya-saryu-ghats-lit-up-at-night.jpg", 597, 335, "Ayodhya à noite, na beira do rio Saryu", "Ghats de Ayodhya com luzes coloridas refletidas no rio Saryu"),
    },
    S("Como ir de Délhi a Varanasi: avião, trem ou cab",
      table(
        ["Meio", "Tempo", "Para quem"],
        [
          ["Avião", "1h30 mais aeroportos", "Quem tem poucos dias"],
          ["Trem Vande Bharat", "Cerca de 8 horas", "Quem gosta de ver a paisagem"],
          ["Trem noturno", "9 a 12 horas", "Quem quer economizar uma noite"],
          ["Cab com motorista", "13 a 15 horas, em 2 dias", "Quem quer parar em Lucknow e Ayodhya"],
        ]
      ),
      `De cab, a viagem de ida e volta com calma leva sete dias: Lucknow, Ayodhya, Varanasi e Agra. Ela custa ${fare(22750)} no sedã e ${fare(31500)} na Innova Crysta. No último dia você ainda vê o [Taj Mahal](${L.taj}).`,
      "Não aceite fazer os 820 km em um dia só. É cansativo para você e arriscado para o motorista. Detalhes da estrada estão em [cab de Délhi para Varanasi](/delhi-to-varanasi-cab-service)."
    ),
    S("Onde o cab para: dicas para encontrar o motorista",
      ol(
        "Marque o encontro em um prédio grande na avenida, nunca em um beco.",
        "Tire foto do lugar onde você desceu e mande a localização.",
        "Para o barco das 5h, peça o cab 20 minutos antes do que parece necessário.",
        "Em dia de festa, deixe o carro parado e ande a pé ou de riquixá elétrico.",
        "Para sair da cidade, parta antes das 7h. Depois, as escolas e o comércio enchem tudo."
      ),
      "As barreiras para carros mudam de lugar conforme a hora e a festa. Do ponto de parada até o rio são de 10 a 20 minutos. Quem tem dificuldade para andar deve escolher o ghat Namo ou o Assi, que têm acesso melhor.",
      "No dia de ir embora, deixe as malas no cab e aproveite a manhã só com uma bolsa pequena. Passaporte, dinheiro e remédios ficam sempre com você."
    ),
    S("Hotel em Varanasi: perto do rio ou na cidade?",
      table(
        ["Região", "Lado bom", "Lado difícil"],
        [
          ["Em frente ao rio", "Vista e nascer do sol da janela", "Escadas, barulho, sem carro na porta"],
          ["Assi", "Cafés e clima jovem", "Longe da cerimônia principal"],
          ["Godowlia", "Perto do mercado", "Trânsito parado"],
          ["Cantonment", "Hotel grande, cab na porta", "20 a 40 minutos até o rio"],
        ]
      ),
      "Pergunte sempre quantos degraus há até o quarto. Muitos hotéis com vista não têm elevador. Para viajar com os pais, durma em Cantonment e use o cab cedo e à noite. Para um casal ou amigos, ao menos uma noite na beira do rio é especial: você acorda com os sinos."
    ),
    S("Kumbh Mela e festas no Rio Ganges em 2027",
      "As datas das festas mudam a cada ano, porque seguem a lua. Elas mudam também o trânsito, o preço dos hotéis e o lugar onde o cab pode parar.",
      table(
        ["Festa", "Quando em 2027", "Onde"],
        [
          ["Ardh Kumbh Mela", "De janeiro a abril", "Haridwar"],
          ["Maha Shivaratri, noite de Shiva", "Começo de março", "Varanasi e Rishikesh"],
          ["Holi, festa das cores", "22 de março", "Todo o norte"],
          ["Diwali", "29 de outubro", "Todo o país; Ayodhya se enche de luzes"],
          ["Dev Deepawali", "Meados de novembro", "Varanasi"],
        ],
        "Datas previstas. Confirme antes de comprar a passagem."
      ),
      "Festa é emoção e também é multidão. Quem quer paz deve chegar uma semana depois. Quem quer ver a fé de perto deve reservar cedo, levar pouca coisa e aceitar andar bastante a pé."
    ),
    S("Comida em Varanasi e o aviso sobre o bhang lassi",
      "A cidade é ótima para comer doces e comida vegetariana. Prove o lassi, um iogurte grosso servido em copo de barro, e o kachori com batata no café da manhã. No inverno, procure o malaiyo, uma espuma doce de leite.",
      "**Cuidado com a palavra \"bhang\" no cardápio.** É uma preparação de cannabis. Ela é vendida ali por tradição religiosa, demora a fazer efeito e já levou muito turista ao hospital. Peça \"plain lassi\" ou \"mango lassi\".",
      "Perto do rio quase não há carne nem álcool. Nos primeiros dias, evite gelo e fruta já cortada. Passar mal em um hotel cheio de escadas não é divertido."
    ),
    S("Exemplos de viagem de cab com Varanasi",
      "Três planos que funcionam bem, do mais curto ao mais completo:",
      h3("3 dias: só Varanasi"),
      "Voo de Délhi pela manhã, cab do aeroporto, duas noites na cidade e volta no terceiro dia. Serve para quem já tem o Triângulo Dourado no roteiro e quer somar o rio.",
      h3("4 dias: Varanasi e Ayodhya"),
      `Duas noites em Varanasi, uma em Ayodhya e voo de volta por Lucknow. Com sedã nos quatro dias, o valor base é ${fare(13000)}. Como o carro não volta com você, peça o preço exato da viagem só de ida.`,
      h3("6 dias: caminho de Buda"),
      `Varanasi, Sarnath, Bodh Gaya e Rajgir, com volta a Varanasi. Na Innova Crysta são ${fare(27000)}. Dividido por quatro, dá ${real(6750)} por pessoa.`,
      "Em todos eles, a última noite deve ser perto de um aeroporto grande. Estrada e voo internacional no mesmo dia não combinam."
    ),
    S("Compras em Varanasi: seda sem cair em golpe",
      "A cidade é famosa pelos tecidos de seda com fio dourado. Um lenço ou uma capa de almofada cabe na mala e dura anos.",
      ol(
        "Desconfie da loja para onde um desconhecido leva você. A comissão dele está no preço.",
        "Olhe o lado de trás do tecido. No trabalho feito à mão, os fios são um pouco irregulares.",
        "Pergunte \"pure silk or mixed?\" e peça a resposta escrita na nota.",
        "Compare duas lojas antes de pagar.",
        "Nunca aceite enviar pedras ou joias para revender no Brasil. É um golpe antigo."
      ),
      "Fora a seda, procure brinquedos de madeira pintada, incenso e instrumentos musicais. Uma tabla pequena faz sucesso na volta. Se não quiser compras, avise na reserva: o cab segue direto entre os passeios."
    ),
    S("Varanasi com idosos e crianças de cab",
      "Com um pouco de cuidado, avós e crianças aproveitam tanto quanto os outros.",
      table(
        ["Situação", "O que ajuda"],
        [
          ["Escadas altas nos ghats", "Entrar pelo Assi ou pelo Namo"],
          ["Multidão na cerimônia", "Assistir de um barco ou de um terraço"],
          ["Calor no meio do dia", "Hotel com ar-condicionado e soneca"],
          ["Cheiro e fumaça", "Máscara simples na bolsa"],
          ["Medo de vacas e cachorros", "Andar do lado da parede, sem tocar nos animais"],
          ["Criança cansada", "Meio dia em Sarnath, com gramado para correr"],
        ]
      ),
      "Dê a cada criança um papel com o telefone dos pais e o nome do hotel. Nos becos, andem em fila, com um adulto na frente e outro atrás. Carrinho de bebê quase não serve na parte antiga.",
      "Para quem usa cadeira de rodas, combine antes com o hotel e com o barqueiro, porque o embarque depende da altura do rio naquele dia."
    ),
    S("Melhor época para visitar Varanasi",
      table(
        ["Meses", "Tempo", "No rio"],
        [
          ["Outubro e novembro", "18 a 32 °C", "Água baixa, escadas livres"],
          ["Dezembro e janeiro", "8 a 23 °C, neblina forte", "O sol pode não aparecer"],
          ["Fevereiro e março", "13 a 32 °C", "Melhor época para o barco"],
          ["Abril a junho", "Acima de 40 °C", "Só bem cedo ou à noite"],
          ["Julho a setembro", "Chuva e umidade", "Escadas cobertas, barcos parados"],
        ]
      ),
      "**Dev Deepawali** é a noite em que todos os ghats se enchem de lamparinas. Em 2027, deve cair em meados de novembro. É linda e lotada: reserve hotel e cab muitos meses antes.",
      "Em janeiro, voos e trens atrasam por causa da neblina. Não marque o voo para o Brasil no mesmo dia em que sai de Varanasi. Durma uma noite em Délhi."
    ),
    S("Varanasi em grupo: van para viagem espiritual",
      `Grupos de yoga, centros espirituais e turmas de estudo costumam juntar Varanasi, Sarnath e Bodh Gaya. Para dez pessoas, a van de 12 lugares custa ${fare(6000)} por dia, cerca de ${real(600)} para cada uma. Para 14, a de 16 lugares custa ${fare(6750)}.`,
      ol(
        "A van não chega aos ghats. Reserve meia hora a mais para trocar por riquixás elétricos.",
        "Dê a cada pessoa um cartão com o nome do hotel e o telefone do líder.",
        "Escolha um ponto de encontro para quem se perder. Alguém sempre se perde.",
        "Deixe um momento livre para quem quiser ficar em silêncio na beira do rio."
      ),
      "Fotos da van estão em [Tempo Traveller em Délhi](/tempo-traveller-on-rent-in-delhi). Outros preços para grupos estão na página de [cab na Índia para brasileiros](" + HUB + ")."
    ),
    S("Como reservar o cab em Varanasi",
      ol(
        "Mande as datas, o voo ou trem e o hotel no [WhatsApp](" + WA + ").",
        "Diga se quer só o aeroporto, Sarnath, um dia inteiro ou viagem para outra cidade.",
        "Informe pessoas, malas e se alguém tem dificuldade para andar.",
        "Receba o preço por escrito e pague 15% para confirmar.",
        "Antes da chegada, você recebe nome, telefone e placa."
      ),
      "Varanasi não é a melhor primeira cidade da viagem. Passe antes por Délhi ou Agra e chegue com o corpo já acostumado. Veja onde encaixá-la nos [roteiros de 10 e 15 dias](" + L.trip + "), e cuide antes do [visto e da vacina de febre amarela](" + L.visa + "). O serviço local em inglês está em [cab em Varanasi](/popular-routes/cab-service-in-varanasi)."
    ),
  ],
  faqs: [
    Q("Onde fica o Rio Ganges?", "No norte da Índia. Ele nasce no Himalaia, passa por Rishikesh, Haridwar, Prayagraj e Varanasi, e termina no Golfo de Bengala."),
    Q("Quanto custa um cab em Varanasi?", `Viagens para outras cidades custam a partir de ${fare(3250)} por dia no sedã. Aeroporto, Sarnath e dia na cidade têm preço conforme a data. Peça no WhatsApp.`),
    Q("Qual é a distância do aeroporto de Varanasi até os ghats?", "Cerca de 25 km. De cab, leva de 50 a 90 minutos, e o final do caminho é a pé."),
    Q("O cab chega até o Rio Ganges?", "Ele para perto, na barreira para carros. Dali são de 10 a 20 minutos andando ou de riquixá elétrico. O ghat Namo tem o acesso mais fácil."),
    Q("Quantos dias ficar em Varanasi?", "Duas noites. Assim você vê a cerimônia da noite, faz o barco ao nascer do sol e visita Sarnath."),
    Q("A que horas é a Ganga Aarti?", "Perto das 18h no inverno e das 19h no verão, todas as noites. Chegue uma hora antes."),
    Q("Turista pode tomar banho no Rio Ganges?", "Pode, mas a água em Varanasi é poluída. Em Rishikesh ela é bem mais limpa."),
    Q("Por que o Rio Ganges é sagrado?", "Para os hindus, ele é a deusa Ganga, que desceu do céu. O banho limpa os erros, e as cinzas lançadas ali libertam a alma."),
    Q("Posso fotografar a cremação em Varanasi?", "Não. É falta de respeito com as famílias e pode causar briga. Guarde o celular perto desses ghats."),
    Q("Varanasi é segura para mulher sozinha?", "De dia, nos ghats cheios, costuma ser tranquila. À noite, evite becos vazios e volte com o cab ou com alguém do hotel."),
    Q("Varanasi e Benares são a mesma cidade?", "Sim. Kashi, Benares e Varanasi são nomes do mesmo lugar."),
    Q("Dá para ir de Délhi a Varanasi de cab?", "Dá, em dois dias, com uma noite em Lucknow. São 820 km. Com pouco tempo, prefira o avião."),
    Q("O que é Sarnath?", "É o lugar do primeiro ensinamento de Buda, a 10 km de Varanasi. A visita de cab leva meio dia."),
    Q("Como ir de Varanasi a Ayodhya?", "De cab são cerca de 220 km e cinco horas. O melhor é dormir uma noite em Ayodhya."),
    Q("O passeio de barco está no preço do cab?", "Não. Você paga o barqueiro na hora. Combine antes se o valor é por barco ou por pessoa."),
    Q("Qual roupa usar em Varanasi?", "Roupa leve que cubra ombros e joelhos, e calçado que não escorregue. No inverno, leve casaco para o barco."),
  ],
}
