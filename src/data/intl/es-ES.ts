import type { InternationalPage } from "@/src/data/internationalPages"
import type { RateLabels } from "./helpers"
import { p, h3, ol, table, localRates, outstationRates, WA } from "./helpers"

// Read 29 December 2026: e-Tourist Visa fee for Spain (indianvisaonline.gov.in fee list), Taj Mahal tickets (tajmahal.gov.in), embassy contacts and
// vaccines (exteriores.gob.es). €1 = ₹99.75. Trip fares: published rate x 250 km a day + ₹500 driver allowance a day. Holi 2027: sources differ, 22 March (panchang) or 23 March (some holiday lists).
// Keywords: Google Keyword Planner, Spain, December 2026.
const ES_RATES: RateLabels = {
  vehicle: "Vehículo",
  seats: "Plazas",
  pkg80: "8 h / 80 km",
  pkg100: "10 h / 100 km",
  extraKm: "Km adicional",
  perKm: "Tarifa por km",
  localCaption: "Paquetes por horas en Delhi y alrededores, en rupias indias. Peajes, aparcamiento, tasa de entrada de los estados, recargo nocturno y GST aparte, salvo que el presupuesto diga otra cosa.",
  outCaption: "Viajes fuera de la ciudad, tarifa por kilómetro en rupias indias. Dietas del conductor, peajes, aparcamiento e impuestos estatales figuran por separado.",
  tempo: "Tempo Traveller (minibús)",
  seatsWord: "plazas",
}

export const esES: InternationalPage = {
  locale: "es-ES",
  code: "es",
  country: "España",
  short: "España",
  flag: "🇪🇸",
  lang: "es",
  inlineLinks: true,
  related: ["es-MX", "pt-PT", "it-IT", "fr-FR"],
  h1: "Coche con conductor",
  h1Tagline: "para recorrer India",
  h1Stacked: true,
  metaTitle: "Coche con conductor en India: precios, rutas y visado",
  metaDescription:
    "Viaje a India por libre con coche y conductor desde Delhi: precio en euros, rutas de 5, 10 y 15 días por Rajastán, visado, Taj Mahal y Holi. Desde ₹11/km.",
  metaDescriptionShort: "Ruta por Rajastán y el norte de India con conductor privado",
  primaryKeyword: "coche con conductor India",
  secondaryKeywords: ["viaje a India", "viajar a India por libre", "viaje organizado India", "visado India", "Rajastán", "triángulo de oro India", "Taj Mahal", "Holi India", "minibús India"],
  intro:
    "Un **viaje a India** cambia mucho según cómo te muevas. Con **coche y conductor privado** decides la ruta, paras donde te apetece y conoces el precio antes de salir de casa. Aquí tienes tarifas en euros, itinerarios, visado y consejos para viajar desde España. ¿Ya tienes fechas? [Escríbenos por WhatsApp](" + WA + ").",
  ui: {
    hub: "Viajeros internacionales",
    relatedServices: "Servicios relacionados",
    moreWays: "Otras formas de viajar",
    searchBook: "Buscar y reservar",
    otherCountries: "¿Viajas desde otro país?",
    allCountries: "Todos los países",
    faqTitle: "Preguntas frecuentes",
  },
  sections: [
    {
      kind: "intro",
      heading: "¿Cuánto cuesta un coche con conductor en India?",
      blocks: [
        p("**Respuesta rápida:** un sedán con conductor sale por unas **₹3.250 al día, unos 33 €**, para un máximo de cuatro personas. El cálculo es sencillo: 250 km diarios a ₹11 por kilómetro, más ₹500 de dietas del conductor. El combustible va incluido. Peajes, aparcamiento, impuestos estatales y GST se suman aparte."),
        table(
          ["Vehículo", "5 días", "10 días", "15 días"],
          [
            ["Sedán, hasta 4", "₹16.250 (163 €)", "₹32.500 (326 €)", "₹48.750 (489 €)"],
            ["Ertiga, hasta 6", "₹20.000 (201 €)", "₹40.000 (401 €)", "₹60.000 (602 €)"],
            ["Innova Crysta, hasta 6", "₹22.500 (226 €)", "₹45.000 (451 €)", "₹67.500 (677 €)"],
            ["Tempo Traveller, 12 plazas", "₹30.000 (301 €)", "₹60.000 (602 €)", "₹90.000 (902 €)"],
            ["Tempo Traveller, 16 plazas", "₹33.750 (338 €)", "₹67.500 (677 €)", "₹101.250 (1.015 €)"],
          ],
          "Precio por vehículo, no por persona, con el mínimo de 250 km al día. Cambio del 29 de diciembre de 2026: 1 € = ₹99,75."
        ),
        p("Pasar de **rupias a euros** es fácil con el cambio actual: divide entre cien. ₹2.000 son unos 20 €. Si la ruta supera la media de 250 km diarios, cobramos los kilómetros reales."),
        p("**Go India Cab** es una empresa de taxis de Delhi. Ponemos el vehículo, el conductor y un presupuesto por escrito. No vendemos vuelos, hoteles ni visitas guiadas, y preferimos decirlo desde la primera línea."),
      ],
    },
    {
      kind: "why",
      heading: "¿Viaje organizado, por libre o con conductor?",
      blocks: [
        p("Casi todas las dudas de quien planea **viajar a India** se resumen en esta. No hay una respuesta única, pero sí una forma rápida de aclararse."),
        table(
          ["", "Viaje organizado", "Coche con conductor", "Tren y autobús"],
          [
            ["Quién decide la ruta", "La agencia", "Tú", "Tú, según haya billetes"],
            ["Grupo", "Personas que no conoces", "Solo los tuyos", "Compartes vagón"],
            ["Hoteles", "Incluidos", "Los eliges tú", "Los eliges tú"],
            ["Guía en español", "Muchas veces", "Lo contratas aparte", "Lo contratas aparte"],
            ["Equipaje", "En el autocar", "En el maletero todo el día", "Siempre contigo"],
            ["Ideal para", "Quien no quiere preparar nada", "Parejas, familias y amigos", "Mochileros con tiempo"],
          ],
          "Comparación general. Cada agencia y cada ruta tienen sus condiciones."
        ),
        p("Un **viaje organizado a India** tiene mucho sentido si viajas por primera vez fuera de Europa, si vas solo y quieres compañía o si te agobia reservar. Las ofertas de \"todo incluido\" ahorran decisiones, aunque conviene leer qué comidas, entradas y vuelos internos cubren de verdad."),
        p("**India por libre** es posible y más sencilla de lo que parece. Lo que desgasta no son los monumentos, sino los traslados: estaciones, regateos y maletas. Ahí es donde un **conductor privado** cambia el viaje, sin quitarte la libertad de cambiar de idea a media mañana."),
      ],
    },
    {
      kind: "other",
      heading: "Cómo funciona el día a día con tu conductor",
      blocks: [
        p("Por la mañana, el coche te espera a la hora que hayáis acordado la noche anterior. Cargáis el equipaje, comentáis las paradas y salís. El conductor conoce los restaurantes con baños limpios, los accesos a los monumentos y los atascos que merece la pena esquivar."),
        ol(
          "**Mientras visitas,** él espera en el aparcamiento con las maletas. Avísale por WhatsApp unos minutos antes de salir.",
          "**A la hora de comer,** no estás obligado a invitarlo. Sus dietas ya cubren comida y alojamiento, aunque un chai compartido siempre se agradece.",
          "**Por la noche,** duerme por su cuenta. No tienes que reservarle habitación.",
          "**Si quieres cambiar la ruta,** dilo cuanto antes y te confirmamos si varía el precio.",
          "**Si no quieres tiendas,** basta con decirlo el primer día."
        ),
        p("El conductor no es un guía turístico y no entra contigo en los monumentos. Habla hindi y un inglés básico o medio, casi nunca español. Con frases cortas, un mapa y una aplicación de traducción, la comunicación funciona mejor de lo que imaginas."),
        p("¿Y **alquilar un coche en India** para conducir tú? No lo aconsejamos. Se circula por la izquierda, las normas se interpretan con mucha imaginación y una vaca tumbada en la autovía es una posibilidad real. Un **chófer** cuesta poco más y te deja mirar por la ventanilla."),
      ],
    },
    {
      kind: "airport",
      heading: "Llegada a Delhi desde Madrid o Barcelona",
      blocks: [
        p("Los **vuelos Madrid–Delhi** y Barcelona–Delhi suelen hacer una escala en Europa, Estambul o el Golfo. Los programas cambian cada temporada, así que comprueba en la web de la aerolínea si existe un vuelo directo en tus fechas. Muchos aviones aterrizan de madrugada, justo cuando menos ganas tienes de buscar un taxi."),
        ol(
          "Pasa el control de pasaportes con el visado impreso y recoge las maletas.",
          "Cambia una cantidad pequeña, o saca rupias en un cajero de la terminal.",
          "Escribe al conductor con el número que aparece en tu confirmación.",
          "Ve al punto de encuentro indicado y comprueba la matrícula.",
          "Calcula entre 30 y 60 minutos hasta un hotel del centro."
        ),
        p("En la salida encontrarás a gente amable que asegura que tu hotel ha cerrado o que hay una huelga. No es verdad. Sonríe y sigue caminando. Seguimos el número de vuelo, de modo que un retraso no te deja sin coche."),
        p("Si prefieres dormir directamente junto al Taj Mahal, existe el [traslado del aeropuerto de Delhi a Agra](/delhi-airport-to-agra-taxi). Son unas cuatro horas; tras un vuelo nocturno, nosotros descansaríamos antes."),
      ],
    },
    {
      kind: "other",
      heading: "¿Qué hora es en India?",
      blocks: [
        p("India tiene una sola zona horaria, **UTC+5:30**, y no cambia la hora en verano. La **diferencia horaria con India** depende, por tanto, de la estación en España:"),
        table(
          ["Época", "Península y Baleares", "Canarias", "Si en Madrid son las 12:00"],
          [
            ["Horario de invierno", "4 h 30 min más en India", "5 h 30 min más", "En Delhi son las 16:30"],
            ["Horario de verano", "3 h 30 min más en India", "4 h 30 min más", "En Delhi son las 15:30"],
          ],
          "En 2027, España adelanta el reloj el domingo 28 de marzo."
        ),
        p("El desfase es suave. Aun así, el primer día conviene un plan ligero: un paseo, una cena temprana y a dormir."),
      ],
    },
    {
      kind: "other",
      heading: "Visado para India: precio, pasos y errores comunes",
      blocks: [
        p("Los españoles necesitan **visado para viajar a India**. Para turismo, lo más cómodo es el **e-Visa**, que se pide en internet y llega por correo electrónico. Estas son las tasas oficiales para pasaporte español:"),
        table(
          ["e-Visa de turismo", "Tasa oficial", "Para quién"],
          [
            ["30 días, llegada de abril a junio", "10 US$", "Viajes de primavera"],
            ["30 días, llegada de julio a marzo", "25 US$", "La mayoría de los viajes"],
            ["1 año", "40 US$", "Si piensas volver pronto"],
            ["5 años", "200 US$", "Viajeros muy frecuentes"],
          ],
          "Lista de tasas de indianvisaonline.gov.in, consultada el 29 de diciembre de 2026. El banco añade una pequeña comisión."
        ),
        ol(
          "Entra solo en la [web oficial del visado de India](https://indianvisaonline.gov.in/evisa/). Las páginas que imitan su diseño cobran varias veces más.",
          "Ten a mano el pasaporte, con seis meses de validez y dos páginas libres, una foto cuadrada y un escaneo nítido.",
          "Copia los dos apellidos tal como figuran en el pasaporte.",
          "Solicita el visado de 30 días entre 120 y 4 días antes de llegar. Tres semanas es un margen razonable.",
          "Espera a que el estado sea \"Granted\" e imprime el documento.",
          "Rellena la **e-Arrival Card**, el formulario de entrada gratuito, en las 72 horas previas al vuelo. Tienes el paso a paso, en inglés, en [nuestra guía](/blog/india-e-arrival-card)."
        ),
        p("El fallo más repetido es escribir un solo apellido. El segundo, pedir el visado antes de renovar el pasaporte. Ambos se pagan con otra solicitud. Si quieres añadir Nepal, ten en cuenta que con un e-Visa no se puede **entrar** en India por tierra: vuelve en avión."),
      ],
    },
    {
      kind: "outstation",
      heading: "Itinerario de 15 días por Rajastán y el Taj Mahal",
      blocks: [
        p("Es la ruta que más nos piden desde España: desierto, palacios, ciudades de colores y, al final, el Taj Mahal."),
        table(
          ["Día", "Etapa", "Carretera"],
          [
            ["1", "Llegada a Delhi y descanso", "Ciudad"],
            ["2", "Vieja y Nueva Delhi", "Ciudad"],
            ["3", "Delhi – Mandawa", "260 km, 6 h"],
            ["4", "Mandawa – Bikaner", "190 km, 4 h"],
            ["5 y 6", "Bikaner – Jaisalmer, noche en el desierto de Thar", "330 km, 6 h"],
            ["7 y 8", "Jaisalmer – Jodhpur", "285 km, 5–6 h"],
            ["9 y 10", "Jodhpur – Ranakpur – Udaipur", "250 km, 6 h"],
            ["11", "Udaipur – Pushkar", "280 km, 5–6 h"],
            ["12 y 13", "Pushkar – Jaipur", "145 km, 3 h"],
            ["14", "Jaipur – Fatehpur Sikri – Agra", "240 km, 5–6 h"],
            ["15", "Taj Mahal al amanecer, Delhi y vuelo de noche", "230 km, 4 h"],
          ],
          "Distancias y tiempos aproximados. Son unos 2.200 km, por debajo del mínimo diario, así que se aplica el precio de 15 días de la primera tabla."
        ),
        p("Dividido entre cuatro, el sedán sale por unos **122 € por persona para las dos semanas**, sin extras. Entre dos personas son unos 245 €. Comprueba que el día 15 no sea viernes, porque el Taj Mahal cierra."),
        outstationRates(ES_RATES),
        p("¿Prefieres reservar solo un tramo? Mira [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Jaisalmer](/delhi-to-jaisalmer-cab-service), [Delhi–Jodhpur](/delhi-to-jodhpur-cab-service), [Delhi–Udaipur](/delhi-to-udaipur-cab-service) o [Delhi–Pushkar](/delhi-to-pushkar-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Qué ver en Rajastán, ciudad a ciudad",
      blocks: [
        h3("Jaipur, la ciudad rosa"),
        p("El **Fuerte Amber** a primera hora, el City Palace, el observatorio Jantar Mantar y el **Hawa Mahal**, el Palacio de los Vientos, con sus 953 ventanas. Reserva una tarde para los bazares de telas estampadas."),
        h3("Jodhpur, la ciudad azul"),
        p("La fortaleza de Mehrangarh vigila un laberinto de casas añil. Baja andando hasta el mercado de la Torre del Reloj y piérdete un rato; es la gracia del lugar."),
        h3("Jaisalmer y el desierto de Thar"),
        p("Una ciudadela de arenisca donde todavía vive gente. Al atardecer, las dunas de Sam se llenan; pide a tu campamento una zona más tranquila."),
        h3("Udaipur y Ranakpur"),
        p("Udaipur es agua, palacios blancos y cenas en azoteas. De camino, el templo jainista de **Ranakpur** guarda un bosque de más de mil columnas de mármol, todas diferentes."),
        h3("Bikaner, Mandawa y Pushkar"),
        p("**Mandawa** conserva mansiones de mercaderes cubiertas de frescos. **Bikaner** tiene un fuerte magnífico y muchos menos turistas. **Pushkar** rodea un lago sagrado donde el alcohol, la carne y las prisas están fuera de lugar."),
        p("¿Te gustan los animales? El parque de **Ranthambore** encaja entre Jaipur y Agra. Los safaris se reservan con antelación, y nadie puede prometerte un tigre."),
      ],
    },
    {
      kind: "other",
      heading: "Triángulo de Oro: India en 5 o 7 días",
      blocks: [
        p("Con una semana de vacaciones, el **Triángulo de Oro** une Delhi, Agra y Jaipur en unos 750 km. También lo verás escrito como Triángulo Dorado. Es la mejor introducción al **norte de India**."),
        ol(
          "**Día 1:** Delhi, con la tumba de Humayun y la Puerta de la India.",
          "**Día 2:** carretera a Agra, Fuerte Rojo de Agra y puesta de sol al otro lado del río.",
          "**Día 3:** Taj Mahal al abrir, Fatehpur Sikri y noche en Jaipur.",
          "**Día 4:** Fuerte Amber, City Palace y bazares.",
          "**Día 5:** regreso a Delhi, 280 km, con vuelo nocturno."
        ),
        p("Con dos días más, añade Ranthambore o un par de noches en Rishikesh. El programa completo está en nuestra página del [Triángulo de Oro en 5 días](/golden-triangle-5-days), en inglés, y también hay una versión de [6 días](/golden-triangle-6-days)."),
      ],
    },
    {
      kind: "city",
      heading: "Taj Mahal: entradas, horario y cómo ir desde Delhi",
      blocks: [
        p("La **entrada al Taj Mahal** cuesta **₹1.100 para extranjeros, unos 11 €**. Subir al mausoleo principal son ₹200 más. Los menores de 15 años no pagan. Abre desde poco antes del amanecer hasta poco antes de la puesta de sol y **cierra los viernes**. Los precios oficiales están en [tajmahal.gov.in](https://www.tajmahal.gov.in/ticketing.aspx)."),
        p("Agra está a unos 230 km de Delhi por la autopista Yamuna: entre tres horas y media y cuatro y media. La excursión de ida y vuelta en el día cuesta **₹5.311, unos 53 €**, en sedán, más peajes y aparcamiento. Se puede hacer, pero dormir en Agra te regala el amanecer."),
        ol(
          "Compra la entrada en la web oficial la tarde anterior.",
          "Entra por la puerta este, que suele tener menos cola.",
          "Lleva solo móvil, agua, pasaporte y un bolso pequeño.",
          "Cruza la puerta principal sin detenerte en la primera foto; el jardín del fondo está casi vacío.",
          "Dentro del mausoleo no se permiten fotografías."
        ),
        p("**Qué ver en Agra** además del Taj: el Fuerte Rojo (₹650), la delicada tumba de Itimad-ud-Daulah (₹310) y, camino de Jaipur, la ciudad abandonada de **Fatehpur Sikri** (₹610). Más ideas en la [guía de un día en Agra](/delhi-to-agra-one-day-trip-guide)."),
      ],
    },
    {
      kind: "other",
      heading: "Qué ver en Delhi en uno o dos días",
      blocks: [
        p("**Nueva Delhi** y la Vieja Delhi son dos ciudades pegadas. La primera tiene avenidas, embajadas y árboles. La segunda, cables, especias y rickshaws. Necesitas ver las dos para entender la capital."),
        ol(
          "**Mañana:** Jama Masjid, el **Fuerte Rojo** y un paseo en rickshaw por Chandni Chowk.",
          "**Tarde:** la tumba de Humayun, antepasada del Taj Mahal, y la Puerta de la India.",
          "**Segundo día:** Qutub Minar, el Templo del Loto y el templo sij Bangla Sahib, donde voluntarios dan de comer gratis a miles de personas.",
          "**Compras:** Dilli Haat para artesanía y Janpath para recuerdos."
        ),
        p("El Fuerte Rojo y el Templo del Loto suelen cerrar los lunes. Un coche para ocho horas y 80 km cuesta ₹2.000, unos 20 €. Tienes todas las tarifas urbanas en la tabla de abajo y en la página de [taxi en Delhi](/cab-service-in-delhi)."),
        localRates(ES_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Benarés y Rishikesh: el Ganges más íntimo",
      blocks: [
        p("**Benarés**, oficialmente **Varanasi**, está a unos 820 km de Delhi. Lo sensato es ir en avión y usar allí un coche con conductor. Los **ghats de Varanasi** se entienden mejor desde una barca antes de que salga el sol, cuando el río huele a leña e incienso. Al caer la tarde llega el aarti, la ceremonia del fuego. No fotografíes las cremaciones: para esas familias es una despedida."),
        p("A diez kilómetros, en **Sarnath**, Buda dio su primer sermón. Y si te queda tiempo, los templos de **Khajuraho** se combinan bien por aire o por carretera. Consulta [taxi en Varanasi](/popular-routes/cab-service-in-varanasi)."),
        p("**Rishikesh** es otra cosa: montaña, puentes colgantes y agua verde. Está a unos 240 km de Delhi, seis horas con una parada en [Haridwar](/delhi-to-haridwar-cab-service). Muchos llegan buscando **yoga** o un retiro espiritual. Reserva la escuela directamente y pregunta por el horario, el nivel y las condiciones de cancelación. Nosotros solo te llevamos; aquí tienes la [ruta Delhi–Rishikesh](/delhi-to-rishikesh-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "Holi 2027 cae en Semana Santa",
      blocks: [
        p("Es una coincidencia poco frecuente y muy útil. En 2027, la **fiesta de Holi** cae el **lunes 22 de marzo** según el calendario hindú de Delhi, con las hogueras la noche anterior. Algunas listas de festivos señalan el martes 23, así que confirma la fecha local antes de comprar el vuelo. El Domingo de Resurrección es el 28. Con los festivos de **Semana Santa** puedes vivir la fiesta de los colores gastando pocos días de vacaciones."),
        p("La celebración más intensa está en **Mathura** y **Vrindavan**, a unos 160–180 km de Delhi, donde los festejos empiezan varios días antes. Jaipur, Udaipur y Pushkar ofrecen un ambiente algo más manejable. Consulta los trayectos [Delhi–Vrindavan](/delhi-to-vrindavan-cab-service) y [Delhi–Mathura](/delhi-to-mathura-cab-service)."),
        ol(
          "Lleva ropa que no quieras volver a ver y ponte aceite en la piel y el pelo.",
          "Protege el móvil con una funda estanca y usa gafas.",
          "Las calles se llenan de verdad. Las mujeres deberían ir en grupo y evitar las zonas más apretadas.",
          "Rechaza las bebidas de desconocidos: algunas llevan cannabis.",
          "Acuerda con el conductor un punto de recogida fuera del casco antiguo.",
          "Reserva hotel y vehículo dos o tres meses antes."
        ),
        p("¿No puedes en marzo? **Diwali**, la fiesta de las luces, es el 29 de octubre de 2027. Unas dos semanas después, la **feria de Pushkar** reúne camellos, peregrinos y fotógrafos."),
      ],
    },
    {
      kind: "other",
      heading: "Mejor época para viajar a India, mes a mes",
      blocks: [
        table(
          ["Meses", "Clima en el norte", "Buena idea para"],
          [
            ["Octubre y noviembre", "Seco, 25–33 °C de día", "Rajastán, Diwali, Pushkar"],
            ["Diciembre y enero", "Frío por la noche, niebla en Delhi y Agra", "Desierto, Navidad con sol"],
            ["Febrero y marzo", "Muy agradable", "Todo, y Holi"],
            ["Abril a junio", "Calor extremo, a menudo más de 40 °C", "Himalaya; precios bajos en la llanura"],
            ["Julio a septiembre", "Monzón, verde y húmedo", "Presupuestos ajustados y viajeros flexibles"],
          ],
          "Orientativo. Mira la previsión la semana anterior."
        ),
        p("**Viajar a India en agosto** es la pregunta española por excelencia. Se puede. Llueve a ratos, no todo el día, y los palacios quedan casi para ti. Evita las carreteras de montaña, deja huecos en el plan y mete unas sandalias que se sequen rápido. En el puente de diciembre hace buen tiempo, pero los hoteles con encanto vuelan."),
      ],
    },
    {
      kind: "other",
      heading: "Viajes a India en grupo: el minibús con conductor",
      blocks: [
        p("Asociaciones, clubes, grupos de yoga, tres familias amigas o los compañeros de siempre: a partir de siete personas, un **minibús en India** resulta más barato y más divertido que dos coches. El modelo habitual es el **Tempo Traveller**, de 9 a 26 plazas, con asientos individuales y aire acondicionado."),
        p("Haz números. En un vehículo de 16 plazas ocupado por 14 personas, quince días cuestan unos 73 € por cabeza, sin peajes ni impuestos. Las dos plazas libres son para las maletas, y las agradecerás."),
        ol(
          "Nombra a una sola persona para hablar con el conductor.",
          "Envía la lista de maletas grandes antes de elegir el tamaño.",
          "Limita las etapas a unas seis horas; un grupo tarda más en cada parada.",
          "Si queréis **guía en español**, contratadlo aparte y con tiempo.",
          "Guardad un fondo común para entradas, agua y propinas."
        ),
        p("No organizamos salidas para **singles** ni montamos grupos con desconocidos. Si ya tenéis el grupo, tenemos el vehículo: mira el [alquiler de Tempo Traveller](/tempo-traveller-on-rent-in-delhi) o el [autobús con conductor](/bus-rental-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Presupuesto: cuánto cuesta un viaje a India de 15 días",
      blocks: [
        table(
          ["Gasto para dos personas", "Aproximado"],
          [
            ["Sedán con conductor, 15 días", "489 €"],
            ["Peajes, aparcamiento e impuestos", "100–150 €"],
            ["Hoteles de gama media, 14 noches a 45 €", "630 €"],
            ["Comidas y agua, 25 € al día", "375 €"],
            ["Entradas a monumentos", "120–150 €"],
            ["Propinas y pequeños gastos", "120 €"],
            ["Total sin vuelos, visado ni seguro", "1.830–1.910 €"],
          ],
          "Salvo el vehículo, son estimaciones nuestras. Navidad, Holi y los hoteles palacio cuestan más."
        ),
        p("Hablamos de unos **930 € por persona** más el vuelo. ¿Quieres bajar el **precio del viaje a India**? Comparte coche con otra pareja, come donde comen las familias indias y viaja fuera de Navidad. ¿Quieres subirlo con sentido? Gasta en una noche especial en Udaipur, no en cinco hoteles correctos."),
      ],
    },
    {
      kind: "other",
      heading: "Qué coche elegir",
      blocks: [
        ol(
          "**Sedán (Dzire o Etios):** dos viajeros con dos maletas grandes. Tres caben; cuatro, solo con equipaje ligero.",
          "**Ertiga o Carens:** tres o cuatro personas con maletas de verdad, o una familia con niños.",
          "**Innova Crysta:** la favorita para rutas largas. Va más alta, amortigua mejor y deja sitio a las piernas. Ver [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** de siete personas en adelante."
        ),
        p("En India, el número de plazas se cuenta sin pensar en el equipaje. Dinos cuántas maletas grandes lleváis y te diremos si caben. Las sillas infantiles no son habituales: trae un elevador o pregúntanos antes de reservar."),
      ],
    },
    {
      kind: "other",
      heading: "Dinero, enchufes, eSIM y maleta",
      blocks: [
        ol(
          "**Moneda de India:** la rupia. Fuera del país apenas se consigue, así que saca dinero al llegar. En hoteles se paga con tarjeta; en mercados y pueblos, en efectivo.",
          "**Cajeros:** elige siempre que te cobren en rupias, no en euros.",
          "**Enchufes en India:** la corriente es de 230 V, como en España. Las clavijas finas suelen entrar, las redondas grandes no. Lleva un adaptador para los tipos C, D y M.",
          "**Internet:** una **eSIM para India** se instala en casa y evita papeleos en el aeropuerto. Comprueba antes que tu móvil sea compatible.",
          "**Ropa:** algodón, un pañuelo grande y calcetines para los templos. En enero, un buen abrigo.",
          "**Propinas:** no son obligatorias. Muchos viajeros dejan ₹300–500 al día al conductor, por coche, si están contentos."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Comida típica y salud",
      blocks: [
        p("La **comida típica de India** no es solo curry. En el norte manda el pan: naan, roti y parathas rellenas, con lentejas (dal), queso fresco (paneer) o pollo al horno tandoor. En Rajastán pide un thali, una bandeja con diez cuencos pequeños que rellenan hasta que te rindes. Si no toleras el picante, la frase mágica es \"no chilli, please\"; aun así, algo picará."),
        ol(
          "Bebe **agua embotellada** con el precinto intacto y úsala también para los dientes.",
          "Come lo que llega humeante. Olvida el hielo, la ensalada y la fruta cortada.",
          "Mete en el botiquín suero oral, antidiarreico y tus medicinas en su caja.",
          "Contrata un **seguro de viaje** con buena cobertura médica."
        ),
        p("Sobre las **vacunas para viajar a India**, la [Embajada de España en Nueva Delhi](https://www.exteriores.gob.es/Embajadas/NuevaDelhi/es/ViajarA/Paginas/Recomendaciones-de-viaje.aspx) cita hepatitis A y B, tétanos y fiebre tifoidea, entre otras. Pide cita en un centro de vacunación internacional entre cuatro y seis semanas antes: solo un profesional puede decidir lo que necesitas."),
      ],
    },
    {
      kind: "other",
      heading: "¿Es seguro viajar a India?",
      blocks: [
        p("Millones de personas la visitan cada año sin más problema que un estómago revuelto. Los riesgos habituales son los timos, el tráfico y el exceso de confianza. **Si viajas sola**, elige hoteles con buenas reseñas recientes, evita caminar de noche y comparte tu ubicación con alguien. Un conductor asignado para todo el viaje quita de en medio la parte más incómoda, la de negociar transporte a oscuras."),
        p("Procuramos no circular de noche entre ciudades: hay camiones, animales y poca luz. En enero, la niebla puede retrasar la salida un par de horas. Preferimos llegar tarde a no llegar."),
        table(
          ["Contacto útil", "Datos"],
          [
            ["Emergencias en India", "112"],
            ["Embajada de España", "12, Prithviraj Road, Nueva Delhi 110011"],
            ["Teléfono de la Embajada", "+91 11 4129 3000"],
            ["Emergencia consular, solo casos graves", "+91 98101 74160"],
          ],
          "Datos publicados en exteriores.gob.es. Revísalos, junto con las recomendaciones de viaje, antes de salir."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Cómo reservar desde España",
      blocks: [
        ol(
          "Envíanos fechas, número de viajeros, maletas y ciudades por [WhatsApp](" + WA + "), o usa el buscador de arriba para un solo trayecto.",
          "Recibes un presupuesto en rupias con kilómetros, dietas y extras por separado.",
          "Ajustamos las etapas hasta que te convenzan.",
          "Confirmas con una señal del 15 %. El resto se paga como indique la confirmación.",
          "Antes de viajar te llegan el nombre del conductor, su teléfono y la matrícula."
        ),
        p("Un mensaje así es suficiente: \"Somos cuatro, llegamos a Delhi el 19 de marzo a las 2:30, queremos ver Holi en Vrindavan, el Taj Mahal y Jaipur, y volamos el 28\". Nuestro equipo trabaja en inglés e hindi. Si escribes en español, usa frases cortas para que la traducción no cambie el sentido."),
        p("Si comparas ofertas, mira siempre lo mismo: kilómetros incluidos, impuestos, modelo exacto y política de cambios. Puedes leer más en la [página para viajeros internacionales](/international-cab-service) o, si sales de México, en la [página mexicana](/es-mx/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Pide tu coche con conductor",
      blocks: [
        p("Cuéntanos tus fechas y los lugares que sueñas con ver. Te respondemos con una propuesta día a día y un precio por escrito."),
      ],
    },
  ],
  faqs: [
    { question: "¿Cuánto cuesta un coche con conductor en India por día?", answer: "Unas ₹3.250 (33 €) en sedán y ₹4.500 (45 €) en Innova Crysta, con 250 km y dietas del conductor. Peajes, aparcamiento e impuestos van aparte." },
    { question: "¿Cuánto cuesta un viaje a India de 15 días?", answer: "Para dos personas, calcula unos 1.830–1.910 € en total con sedán, conductor, hoteles medios, comidas y entradas, sin vuelos, visado ni seguro." },
    { question: "¿Cuántos días hacen falta para un viaje a India?", answer: "Cinco días bastan para Delhi, Agra y Jaipur. Para Rajastán con el Taj Mahal, reserva quince." },
    { question: "¿Los españoles necesitan visado para India?", answer: "Sí. El e-Visa de turismo de 30 días cuesta 10 US$ de abril a junio y 25 US$ el resto del año, más la comisión bancaria." },
    { question: "¿Cuánto tarda el visado de India online?", answer: "Muchas solicitudes se resuelven en pocos días, pero no hay garantía. Pídelo unas tres semanas antes de volar." },
    { question: "¿Cuál es la diferencia horaria entre España e India?", answer: "India va 4 h 30 min por delante de la península en invierno y 3 h 30 min en verano." },
    { question: "¿El conductor habla español?", answer: "Casi nunca. Habla hindi y algo de inglés. Si quieres explicaciones en español, contrata un guía local aparte." },
    { question: "¿Hay que pagar el hotel y la comida del conductor?", answer: "No. Las dietas de ₹500 al día cubren sus gastos en los viajes de varios días." },
    { question: "¿Cuándo es Holi en 2027?", answer: "El lunes 22 de marzo según el calendario hindú de Delhi, aunque algunas listas de festivos indican el martes 23. En ambos casos coincide con la Semana Santa." },
    { question: "¿Cuánto cuesta la entrada al Taj Mahal?", answer: "₹1.100 para extranjeros, unos 11 €, y ₹200 más para el mausoleo. Cierra los viernes." },
    { question: "¿Cómo se va de Delhi al Taj Mahal?", answer: "En coche son unos 230 km y cuatro horas. La ida y vuelta en el día cuesta desde ₹5.311 (53 €) en sedán, más peajes." },
    { question: "¿Es buena idea viajar a India en agosto?", answer: "Sí, si aceptas lluvia y humedad. Rajastán es una buena elección; evita las carreteras del Himalaya por los desprendimientos." },
    { question: "¿Ofrecéis viajes organizados a India?", answer: "No vendemos paquetes con vuelos, hoteles o guía. Ofrecemos el vehículo con conductor para la ruta que tú decidas." },
    { question: "¿Tenéis minibús para grupos?", answer: "Sí, Tempo Traveller de 9 a 26 plazas con conductor. Conviene dejar una o dos plazas libres para el equipaje." },
    { question: "¿Qué enchufe se usa en India?", answer: "Los tipos C, D y M, a 230 V. Lleva un adaptador, porque las clavijas redondas grandes de España no suelen encajar." },
    { question: "¿Puedo pagar en euros?", answer: "Las tarifas están en rupias. Si pagas con tarjeta, tu banco hace el cambio. Pregúntanos qué métodos están disponibles." },
    { question: "¿Se puede terminar la ruta en otra ciudad?", answer: "Sí, por ejemplo en Jaipur, Udaipur o Varanasi. El regreso del coche a Delhi aparece en el presupuesto." },
  ],
}
