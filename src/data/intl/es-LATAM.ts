import type { InternationalPage } from "@/src/data/internationalPages"
import type { RateLabels } from "./helpers"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"

const LA_RATES: RateLabels = {
  vehicle: "Vehículo",
  seats: "Asientos",
  pkg80: "8 h / 80 km",
  pkg100: "10 h / 100 km",
  extraKm: "Km adicional",
  perKm: "Tarifa por km",
  localCaption: "Paquetes por horas en Delhi y alrededores, tarifas publicadas en rupias indias. Peajes, estacionamiento, impuesto de entrada a cada estado, recargo nocturno y GST se cobran aparte, salvo que la cotización indique otra cosa.",
  outCaption: "Viajes fuera de la ciudad, tarifa por kilómetro en rupias indias. El viático del conductor, los peajes, el estacionamiento y los impuestos estatales aparecen por separado en la cotización.",
  tempo: "Tempo Traveller (minibús)",
  seatsWord: "asientos",
}

// Regional Spanish page for Latin America (Argentina, Chile, Colombia, Peru and others).
// Mexico and Spain keep their own pages (es-MX, es-ES).
export const esLATAM: InternationalPage = {
  locale: "es",
  code: "latam",
  country: "Latinoamérica",
  short: "Latinoamérica",
  flag: "🌎",
  lang: "es",
  inlineLinks: true,
  related: ["es-MX", "es-ES", "pt-BR", "pt-PT"],
  h1: "Auto con conductor en India para viajeros de Latinoamérica",
  h1Tagline: "Argentina, Chile, Colombia, Perú: un viaje largo que vale cada kilómetro",
  metaTitle: "Auto con conductor en India – viajeros de Latinoamérica",
  metaDescription:
    "¿Viajas desde Argentina, Chile, Colombia o Perú a India? Auto con conductor desde el aeropuerto de Delhi al Taj Mahal, Jaipur, Varanasi y Rishikesh. Precio por km en rupias, sedán desde ₹11/km.",
  metaDescriptionShort: "Viajes de dos o tres semanas por el norte de India con conductor privado",
  primaryKeyword: "auto con conductor en India",
  secondaryKeywords: ["chofer privado India", "Triángulo Dorado India", "traslado aeropuerto Delhi", "viajar a India desde Sudamérica"],
  intro:
    "¿Llegas a Delhi desde Buenos Aires, Santiago, Bogotá o Lima? Reserva un auto con conductor para el traslado desde el aeropuerto, el Taj Mahal o un recorrido completo por el norte de India, con el precio acordado por escrito antes de viajar. Consulta las tarifas en el buscador o [escríbenos por WhatsApp](" + WA + ").",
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
      heading: "Al otro lado del mundo, sin complicarte con el transporte",
      blocks: [
        p("Desde Sudamérica, India está literalmente al otro lado del planeta. El vuelo con escalas suele llevar más de un día de viaje puerta a puerta, y la diferencia horaria supera las ocho horas. Por eso quienes viajan desde **Argentina, Chile, Colombia o Perú** rara vez van por una semana: lo habitual son dos o tres semanas para combinar el **Triángulo Dorado** (Delhi, Agra y Jaipur) con el Ganges en **Varanasi**, el yoga en **Rishikesh** o el Templo Dorado de **Amritsar**."),
        p("En un viaje así, el transporte entre ciudades es la parte más cansadora si se organiza mal. Manejar por cuenta propia no se recomienda: en India se circula por la izquierda, el tránsito es denso e impredecible y en la ruta se comparte espacio con camiones, tractores, vacas y rickshaws. La solución más común es el **auto con conductor**: tú decides las paradas y el ritmo, el conductor se encarga de manejar, de los peajes y de encontrar el camino."),
        p("**Go India Cab** es una empresa de taxis con base en Delhi. Ponemos el vehículo, el conductor y una cotización escrita en rupias. No somos agencia de viajes y no reservamos hoteles, vuelos ni guías. Nuestro equipo habla inglés e hindi; los conductores hablan hindi e inglés con distinto nivel, no español. Una aplicación de traducción en el teléfono ayuda mucho. Si necesitas un conductor con buen inglés, indícalo al reservar."),
      ],
    },
    {
      kind: "why",
      heading: "Qué incluye el servicio",
      blocks: [
        ul(
          "**Un auto solo para ustedes**: paradas para fotos, un té o un desvío cuando quieran.",
          "**Precio desglosado**: kilómetros, viático del conductor, peajes e impuestos estatales por separado.",
          "**Recogida en el aeropuerto** con seguimiento del vuelo, útil si la escala se retrasa.",
          "**El mismo conductor** durante todo el recorrido.",
          "**El equipaje queda en el auto** mientras visitan los monumentos.",
          "**Contacto las 24 horas** por teléfono y WhatsApp, también en tu madrugada."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Llegada a Delhi después de un viaje largo",
      blocks: [
        p("Desde Sudamérica no hay vuelos directos a Delhi: se viaja con una o dos escalas, normalmente por Europa o por Medio Oriente. Consulta las rutas vigentes con las aerolíneas. Llegarás a la **Terminal 3 del aeropuerto Indira Gandhi**, muchas veces de madrugada."),
        ol(
          "Pasa el control de pasaportes con tu visa electrónica y retira el equipaje.",
          "Conéctate al Wi-Fi del aeropuerto y escribe al conductor por WhatsApp; el número está en la confirmación.",
          "Se encuentran en la zona de recogida frente a la sala de llegadas.",
          "Hasta los hoteles del centro hay entre 30 y 60 minutos según el tránsito."
        ),
        p("Nuestro consejo: después de un viaje de más de veinte horas, reserva la primera noche en Delhi y deja la ruta a Agra para el día siguiente. Si igual quieres ir directo, mira [taxi del aeropuerto de Delhi a Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "other",
      heading: "Diferencia horaria y datos por país",
      blocks: [
        table(
          ["País", "India va adelantada", "Moneda de tu tarjeta"],
          [
            ["Argentina", "8 h 30 min", "Peso argentino; el banco convierte desde rupias"],
            ["Chile", "8 h 30 min (verano austral) / 9 h 30 min (invierno austral)", "Peso chileno"],
            ["Colombia", "10 h 30 min", "Peso colombiano"],
            ["Perú", "10 h 30 min", "Sol"],
          ],
          "Las tarifas siempre se cotizan en rupias indias (₹)."
        ),
        p("Con más de diez horas de diferencia, el cuerpo tarda unos días en adaptarse. Planifica las jornadas largas de ruta a partir del tercer día y evita salir de madrugada los primeros días. Para hablar con tu familia, las mañanas en India coinciden con la noche anterior en Sudamérica."),
      ],
    },
    {
      kind: "outstation",
      heading: "Itinerario de 16 días: Triángulo Dorado, Ganges y Himalaya",
      blocks: [
        table(
          ["Días", "Ruta", "Ruta aprox."],
          [
            ["1–2", "Llegada y descanso en Delhi", "en la ciudad"],
            ["3", "Delhi → Agra", "230 km, ~4 h"],
            ["4", "Taj Mahal al amanecer, Fatehpur Sikri → Jaipur", "240 km, ~5–6 h"],
            ["5–6", "Jaipur", "en la ciudad"],
            ["7", "Jaipur → Pushkar", "145 km"],
            ["8", "Pushkar → Delhi", "~400 km, día completo"],
            ["9", "Delhi → Rishikesh", "240 km, ~6–7 h"],
            ["10–11", "Rishikesh y Haridwar", "trayectos cortos"],
            ["12", "Rishikesh → Delhi", "240 km"],
            ["13", "Vuelo Delhi → Varanasi", "auto en destino"],
            ["14–15", "Varanasi y Sarnath", "en la ciudad"],
            ["16", "Vuelo de regreso", "—"],
          ],
          "Orientativo; lo ajustamos a tus hoteles y a tu ritmo."
        ),
        p("El conductor puede acompañarlos todo el viaje; su viático diario cubre comida y alojamiento, así que no tienen que reservarle nada. También pueden contratar solo algunos tramos y combinar con trenes o vuelos internos. Tramos individuales: [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Agra](/delhi-to-agra-cab-service), [Delhi–Pushkar](/delhi-to-pushkar-cab-service), [Delhi–Rishikesh](/delhi-to-rishikesh-cab)."),
        outstationRates(LA_RATES),
      ],
    },
    {
      kind: "city",
      heading: "Las paradas principales",
      blocks: [
        h3("Delhi"),
        p("La Vieja Delhi con la mezquita Jama Masjid y el bazar Chandni Chowk, el Fuerte Rojo, la Tumba de Humayun, el Qutub Minar y la Puerta de la India. Para un día completo conviene un paquete por horas; mira [taxi en Delhi](/cab-service-in-delhi)."),
        h3("Agra y el Taj Mahal"),
        p("**El Taj Mahal cierra los viernes.** Los extranjeros pagan ₹1.100 y ₹200 más para entrar al mausoleo principal; los menores de 15 años entran gratis. Al amanecer la luz es más suave y hay menos gente. Mira la [guía de excursión de un día a Agra](/delhi-to-agra-one-day-trip-guide) y el [mejor momento para visitar el Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi)."),
        h3("Jaipur y Pushkar"),
        p("En Jaipur, el Fuerte Amber, el Palacio de los Vientos y el observatorio Jantar Mantar. Pushkar es un pueblo sagrado alrededor de un lago, con un ambiente tranquilo y muchos viajeros mochileros."),
        h3("Varanasi"),
        p("Una de las ciudades habitadas más antiguas del mundo, a orillas del Ganges y a unos 820 km de Delhi; casi todos vuelan y usan un auto allí para los ghats, el paseo en bote al amanecer y Sarnath. Mira [taxi en Varanasi](/popular-routes/cab-service-in-varanasi)."),
      ],
    },
    {
      kind: "other",
      heading: "Rishikesh: yoga y Ganges al pie del Himalaya",
      blocks: [
        p("Rishikesh está a unos 240 km al norte de Delhi, donde el Ganges sale de las montañas. Los ashrams y escuelas de yoga se concentran alrededor de los puentes Lakshman Jhula y Ram Jhula y en Tapovan. Algunas calles son peatonales, así que el conductor te deja en el estacionamiento más cercano."),
        ul(
          "Los cursos y el alojamiento se reservan directamente; nosotros hacemos el traslado de ida y vuelta.",
          "Si haces un retiro largo, puedes reservar solo la ida y la vuelta y no pagar por un auto parado.",
          "En [Haridwar](/delhi-to-haridwar-cab-service) cada tarde se celebra la ceremonia Ganga Aarti en el ghat Har Ki Pauri.",
          "Rishikesh y Haridwar son ciudades sagradas: la venta de carne y alcohol está restringida.",
          "Durante la peregrinación Kanwar Yatra (generalmente en julio) la ruta Delhi–Haridwar tiene cortes parciales."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Amritsar y el Templo Dorado",
      blocks: [
        p("Si te quedan días, [Amritsar](/delhi-to-amritsar-cab-service) está a unos 450 km al norte de Delhi. El **Harmandir Sahib**, el Templo Dorado de los sijs, está abierto día y noche, y su cocina comunitaria sirve comida gratis a miles de personas cada día. Hay que cubrirse la cabeza (en la entrada prestan pañuelos) y dejar los zapatos en el guardarropa. Por la tarde, muchos visitantes van a la ceremonia de arriar banderas en la frontera de Attari–Wagah, a unos 30 km."),
      ],
    },
    {
      kind: "other",
      heading: "Cuándo viajar",
      blocks: [
        table(
          ["Meses en India", "Clima en el norte", "Consejo"],
          [
            ["Octubre–noviembre", "Cálido y soleado", "Diwali puede llenar los hoteles"],
            ["Diciembre–enero", "Noches frescas, niebla matinal", "Lleva abrigo; salidas más tarde"],
            ["Febrero–marzo", "Muy agradable", "De las mejores épocas; Holi suele caer en marzo"],
            ["Abril–junio", "Mucho calor en las llanuras", "Sal muy temprano; mejor la montaña"],
            ["Julio–septiembre", "Monzón", "Lluvias y humedad; deslizamientos en la montaña"],
          ]
        ),
        p("Ojo con las estaciones invertidas: tus vacaciones de verano (enero–febrero) coinciden con el invierno indio, que en el norte es seco y agradable de día pero frío de noche. Julio, cuando en el sur del continente son las vacaciones de invierno, es plena temporada de monzón en India."),
      ],
    },
    {
      kind: "other",
      heading: "Cómo son las rutas",
      blocks: [
        p("La autopista **Yamuna Expressway** a Agra es ancha y rápida. La **NH-48** a Jaipur tiene muchos camiones y obras frecuentes. Fuera de las autopistas, el promedio con paradas es de 50–60 km/h."),
        ul(
          "La bocina significa «cuidado, estoy aquí», no enojo.",
          "Vacas, perros y cabras en la ruta son algo normal.",
          "Hay cinturones en los asientos traseros; úsenlos en la autopista.",
          "Evitamos los viajes largos de noche y planificamos llegar con luz.",
          "En diciembre y enero la niebla matinal puede retrasar la salida varias horas."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Qué vehículo elegir",
      blocks: [
        ul(
          "**Sedán (Dzire o Etios):** dos personas con dos valijas grandes; la opción más económica.",
          "**Ertiga o Carens:** hasta 6 personas, o 4 con mucho equipaje.",
          "**Innova Crysta:** la más cómoda para jornadas largas; mira [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** de 9 a 26 asientos para grupos de amigos o de yoga; mira [Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("En viajes de dos o tres semanas se acumula mucho equipaje, y en la Ertiga o la Innova Crysta hay más lugar para valijas y mochilas."),
      ],
    },
    {
      kind: "other",
      heading: "Cuánto cuesta el transporte: ejemplos",
      blocks: [
        table(
          ["Ruta", "Km aprox.", "Sedán ₹11/km", "Ertiga ₹14/km"],
          [
            ["Delhi → Agra → Delhi en el día", "460", "₹5.060", "₹6.440"],
            ["Triángulo Dorado: Delhi → Agra → Jaipur → Delhi", "750", "₹8.250", "₹10.500"],
            ["Delhi → Rishikesh → Delhi", "480", "₹5.280", "₹6.720"],
          ],
          "Solo el costo de los kilómetros. Se suman el viático del conductor, peajes, estacionamiento e impuestos estatales, todo detallado en la cotización."
        ),
        p("Fuera de la ciudad se paga por kilómetro y no por persona, así que en grupo el costo se reparte. Para un día en Delhi hay paquetes por horas:"),
        localRates(LA_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Pago",
      blocks: [
        p("Todos los precios están en **rupias indias (₹)**; tu banco hace la conversión al pagar con tarjeta. Revisa antes de viajar los recargos y límites de tu tarjeta para compras en el exterior. **Incluido:** vehículo, combustible, conductor y kilómetros acordados. **Aparte:** viático del conductor en viajes de varios días, peajes, estacionamiento, impuesto de entrada a cada estado, recargo nocturno y GST, salvo que se indique otra cosa. Ejemplo: [peajes Delhi–Agra](/delhi-to-agra-toll-charges)."),
        p("Un pequeño anticipo confirma la reserva y el resto se paga según indique la confirmación. Los medios de pago disponibles aparecen en la página de reserva. Si tu tarjeta es rechazada, escríbenos por [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Consejos prácticos",
      blocks: [
        ul(
          "**Visa:** pide la visa electrónica solo en el portal oficial indianvisaonline.gov.in y revisa las reglas vigentes para tu nacionalidad.",
          "**Agua:** toma solo agua embotellada o filtrada, también para lavarte los dientes.",
          "**Ropa:** hombros y rodillas cubiertos en templos y mezquitas; los zapatos se quitan en la entrada.",
          "**Propina:** voluntaria; al final de un viaje de varios días es habitual dejarle algo al conductor si quedaste conforme.",
          "**Compras:** tú decides las paradas; si no quieres entrar a tiendas, díselo al conductor.",
          "**Guías:** el conductor no es guía; los guías habilitados están en la entrada de los monumentos.",
          "**Internet:** muchos compran un chip local o una eSIM; revisa el costo del roaming de tu operador."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Comer en la ruta",
      blocks: [
        p("En los trayectos largos paramos en dhabas, restaurantes sencillos al borde de la ruta. Hay platos vegetarianos en todas partes: lentejas (dal), queso fresco paneer y pan recién hecho. Si no estás acostumbrado al picante, pide «less spicy», y elige lugares concurridos, donde la comida es fresca. Para quien extraña el mate o el café de casa: en las ciudades hay cafeterías, pero en la ruta manda el chai, té con leche y especias."),
      ],
    },
    {
      kind: "other",
      heading: "Cómo reservar",
      blocks: [
        ol(
          "Ingresa el punto de partida, el destino y la fecha en el buscador o envía la ruta completa por WhatsApp.",
          "Elige el vehículo y revisa el desglose del precio.",
          "Confirma con el anticipo.",
          "Antes del viaje recibes el nombre y el teléfono del conductor y la patente del auto."
        ),
        p("Más información en la [página para viajeros internacionales](/international-cab-service). ¿Viajas desde México o España? Mira la página de [México](/es-mx/private-car-with-driver-delhi-india) o la de [España](/es-es/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Pide tu cotización de auto con conductor",
      blocks: [
        p("Envíanos las fechas, cuántas personas viajan y los lugares que quieren conocer. Recibirás una cotización escrita en rupias, con todos los costos detallados y una propuesta de etapas por día."),
      ],
    },
  ],
  faqs: [
    { question: "¿Cuánto cuesta un auto con conductor en India?", answer: "Fuera de la ciudad: sedán ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, más viático del conductor, peajes e impuestos estatales. Un día en Delhi (8 h, 80 km) desde ₹2.000 en sedán." },
    { question: "¿Hay vuelos directos desde Sudamérica a Delhi?", answer: "No. Se viaja con una o dos escalas, normalmente por Europa o Medio Oriente. Consulta las rutas vigentes con las aerolíneas." },
    { question: "¿El conductor habla español?", answer: "No. Los conductores hablan hindi e inglés con distinto nivel; una app de traducción ayuda mucho." },
    { question: "¿El Taj Mahal abre los viernes?", answer: "No, cierra al público todos los viernes." },
    { question: "¿Cuál es la diferencia horaria?", answer: "India va 8 h 30 min adelantada respecto de Argentina, 10 h 30 min respecto de Colombia y Perú, y entre 8 h 30 min y 9 h 30 min respecto de Chile según la época del año." },
    { question: "¿Puedo pagar en pesos o soles?", answer: "Las tarifas están en rupias; tu banco hace la conversión al pagar con tarjeta." },
    { question: "¿Dónde duerme el conductor?", answer: "El viático diario cubre su comida y alojamiento; muchos hoteles tienen habitaciones para conductores." },
    { question: "¿Cuántos días conviene viajar?", answer: "Por la distancia, la mayoría viaja entre dos y tres semanas para combinar el Triángulo Dorado con Varanasi, Rishikesh o Amritsar." },
    { question: "¿Puedo reservar solo algunos tramos?", answer: "Sí. Pagas solo los tramos en auto y puedes combinarlos con trenes o vuelos internos." },
    { question: "¿Los niños pagan entrada al Taj Mahal?", answer: "Los menores de 15 años entran gratis." },
    { question: "¿Necesito licencia de conducir internacional?", answer: "No, maneja el conductor. Solo necesitas pasaporte y visa." },
  ],
}
