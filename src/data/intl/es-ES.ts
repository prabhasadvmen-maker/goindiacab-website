import type { InternationalPage } from "@/src/data/internationalPages"
import type { RateLabels } from "./helpers"
import { p, h3, ul, ol, table, localRates, outstationRates, WA } from "./helpers"

const ES_RATES: RateLabels = {
  vehicle: "Vehículo",
  seats: "Plazas",
  pkg80: "8 h / 80 km",
  pkg100: "10 h / 100 km",
  extraKm: "Km adicional",
  perKm: "Tarifa por km",
  localCaption: "Paquetes por horas en Delhi y NCR, tarifas publicadas en rupias indias. Peajes, aparcamiento, tasa de entrada de los estados, recargo nocturno y GST aparte, salvo que el presupuesto diga otra cosa.",
  outCaption: "Viajes fuera de la ciudad, tarifa por kilómetro en rupias indias. Dietas del conductor, peajes, aparcamiento e impuestos estatales figuran por separado en el presupuesto.",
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
  h1: "Coche con conductor en India para viajeros de España",
  h1Tagline: "Rajastán, Taj Mahal, Holi y Benarés a tu ritmo",
  metaTitle: "Coche con conductor en India desde Delhi – Rajastán y Taj Mahal",
  metaDescription:
    "Viaja por India con coche y conductor privado: recogida en el aeropuerto de Delhi, Taj Mahal, ruta por Rajastán, Benarés. Precio cerrado en rupias, sedán desde ₹11/km.",
  metaDescriptionShort: "Ruta por Rajastán y el norte de India con conductor privado",
  primaryKeyword: "coche con conductor India",
  secondaryKeywords: ["conductor privado India", "ruta Rajastán por libre", "traslado aeropuerto Delhi", "Delhi Agra en coche"],
  intro:
    "¿Vuelas de Madrid o Barcelona a Delhi? Reserva un coche con conductor para la llegada, el Taj Mahal o tu ruta por Rajastán, con el precio cerrado por escrito antes de salir. Tarifas en el buscador de arriba o [por WhatsApp](" + WA + ").",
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
      heading: "India por libre, pero sin conducir",
      blocks: [
        p("Muchos viajeros españoles organizan India por su cuenta: compran el vuelo, eligen los hoteles y diseñan una ruta de dos o tres semanas por **Rajastán**, con el **Taj Mahal** como parada obligatoria y, si hay tiempo, **Benarés** (Varanasi) a orillas del Ganges. Lo que casi nadie hace es conducir: en India se circula por la izquierda, el tráfico es intenso y se comparte la carretera con camiones, tractores, vacas y rickshaws."),
        p("La fórmula habitual es el **coche con conductor**: tú decides la ruta y las paradas, el conductor se ocupa de la carretera, los peajes y la orientación. **Go India Cab** es una empresa de taxis con sede en Delhi. Ponemos el vehículo, el conductor y un presupuesto por escrito en rupias. No somos agencia de viajes y no reservamos hoteles ni visitas guiadas."),
        p("Nuestro equipo habla inglés e hindi; los conductores hablan hindi y un inglés más o menos fluido, casi nunca español. Una app de traducción en el móvil ayuda mucho."),
      ],
    },
    {
      kind: "why",
      heading: "Qué incluye",
      blocks: [
        ul(
          "**Coche solo para vosotros** – paradas para fotos, un chai o un desvío cuando queráis.",
          "**Presupuesto desglosado** – kilómetros, dietas del conductor, peajes, aparcamiento e impuestos estatales por separado.",
          "**Recogida en el aeropuerto** con seguimiento del vuelo.",
          "**El mismo conductor** durante toda la ruta.",
          "**Equipaje en el coche** mientras visitáis fuertes y templos.",
          "**Atención 24 horas** por teléfono y WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Llegada a Delhi",
      blocks: [
        p("Los vuelos desde España, con escala en el Golfo, Europa o Turquía, aterrizan en la **Terminal 3 del aeropuerto internacional Indira Gandhi**. India va **4 horas y 30 minutos por delante de la España peninsular en invierno** y 3 horas y 30 en verano."),
        ol(
          "Pasa inmigración con el e-Visa y recoge el equipaje.",
          "Conéctate al wifi del aeropuerto y escribe al conductor por WhatsApp; su número está en la confirmación.",
          "Os espera en la zona de recogida frente a la sala de llegadas.",
          "Hasta los hoteles del centro de Delhi, 30–60 minutos según el tráfico."
        ),
        p("Para ir directamente a Agra, consulta [taxi del aeropuerto de Delhi a Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Ruta por Rajastán en 16 días",
      blocks: [
        table(
          ["Días", "Etapa", "Carretera aprox."],
          [
            ["1–2", "Delhi", "ciudad"],
            ["3", "Delhi → Mandawa (Shekhawati)", "~260 km, ~6 h"],
            ["4", "Mandawa → Bikaner", "~190 km, ~4 h"],
            ["5–6", "Bikaner → Jaisalmer", "~330 km, ~6 h"],
            ["7–8", "Jaisalmer → Jodhpur", "~285 km, ~5–6 h"],
            ["9–10", "Jodhpur → Ranakpur → Udaipur", "~250 km, ~6 h con el templo"],
            ["11–12", "Udaipur → Pushkar", "~280 km, ~5–6 h"],
            ["13", "Pushkar → Jaipur", "145 km, ~3 h"],
            ["14", "Jaipur → Agra (vía Fatehpur Sikri)", "240 km, ~5–6 h"],
            ["15", "Agra → Delhi", "230 km, ~4 h"],
            ["16", "Vuelo de regreso", "—"],
          ],
          "Orientativo; adaptamos las etapas a tus hoteles."
        ),
        p("La región de **Shekhawati** (Mandawa, Nawalgarh) es poco conocida y muy fotogénica, con havelis decoradas con frescos. El conductor os acompaña todo el viaje y sus **dietas diarias** cubren comida y alojamiento: no tenéis que reservarle nada, la mayoría de hoteles tienen habitaciones para conductores."),
        p("Tramos sueltos: [Delhi–Jaipur](/delhi-to-jaipur-cab), [Delhi–Jaisalmer](/delhi-to-jaisalmer-cab-service), [Delhi–Jodhpur](/delhi-to-jodhpur-cab-service), [Delhi–Udaipur](/delhi-to-udaipur-cab-service), [Delhi–Pushkar](/delhi-to-pushkar-cab-service)."),
        outstationRates(ES_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Holi y otras fiestas",
      blocks: [
        p("**Holi**, la fiesta de los colores, se celebra con la luna llena de febrero o marzo y a menudo coincide con fechas cercanas a la Semana Santa o las vacaciones de primavera. Donde se vive con más intensidad es en **Mathura** y **Vrindavan**, a 160–180 km de Delhi, donde las celebraciones duran varios días. Ver [Delhi–Vrindavan](/delhi-to-vrindavan-cab-service) y [Delhi–Mathura](/delhi-to-mathura-cab-service)."),
        ul(
          "Llevad ropa vieja y protege el móvil en una bolsa estanca.",
          "Las multitudes son enormes; mejor ir en grupo y acordar un punto de encuentro con el conductor.",
          "El coche espera en un aparcamiento fuera de las calles más concurridas.",
          "**Diwali** (octubre o noviembre) y la **feria de Pushkar** (normalmente noviembre) también llenan hoteles: reservad pronto."
        ),
      ],
    },
    {
      kind: "city",
      heading: "Imprescindibles",
      blocks: [
        h3("Delhi"),
        p("La Vieja Delhi con la Jama Masjid y Chandni Chowk, el Fuerte Rojo, la tumba de Humayun, el Qutub Minar y la Puerta de la India. Ver [taxi en Delhi](/cab-service-in-delhi)."),
        h3("Agra y el Taj Mahal"),
        p("Unos 230 km por la autopista Yamuna. **El Taj Mahal cierra los viernes.** Los extranjeros pagan ₹1.100, más ₹200 para entrar al mausoleo principal. Horarios en la [guía de la excursión de un día a Agra](/delhi-to-agra-one-day-trip-guide)."),
        h3("Benarés (Varanasi)"),
        p("Unos 820 km de Delhi; casi todos vuelan y usan un coche allí para los ghats y Sarnath. Ver [taxi en Varanasi](/popular-routes/cab-service-in-varanasi)."),
        h3("Rishikesh"),
        p("Yoga, ashrams y el Ganges a unos 240 km al norte; ver [Delhi–Rishikesh](/delhi-to-rishikesh-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "Cómo son las carreteras",
      blocks: [
        p("La **autopista Yamuna** hacia Agra es ancha y rápida; la **NH-48** hacia Jaipur tiene mucho tráfico de camiones. Las carreteras secundarias de Rajastán atraviesan pueblos y son más lentas. Fuera de autopista, calcula una media de 50–60 km/h con paradas."),
        p("Evitamos conducir de noche por carretera (camiones, poca iluminación y niebla en diciembre y enero) y planificamos para llegar al hotel con luz. Salir de las ciudades temprano ahorra mucho tiempo."),
      ],
    },
    {
      kind: "other",
      heading: "Elegir vehículo",
      blocks: [
        ul(
          "**Sedán (Dzire o Etios):** dos personas con dos maletas grandes; la opción más económica.",
          "**Ertiga o Carens:** hasta 6 personas, o 4 con mucho equipaje.",
          "**Innova Crysta:** la más cómoda para etapas largas; ver [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** de 9 a 26 plazas para grupos; ver [alquiler de Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Tarifas y pago",
      blocks: [
        p("Precios en **rupias indias (₹)**; tu banco convierte a euros al pagar con tarjeta. **Incluido:** vehículo, combustible, conductor y kilómetros acordados. **Aparte:** dietas del conductor en viajes de varios días, peajes, aparcamiento, tasas de entrada de los estados, recargo nocturno y GST, salvo que se indique. Ejemplo: [peajes Delhi–Agra](/delhi-to-agra-toll-charges)."),
        localRates(ES_RATES),
        p("Una pequeña señal confirma la reserva; el resto se paga como indique la confirmación. La página de reserva muestra los métodos disponibles; si te rechazan la tarjeta, escríbenos por [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Consejos prácticos",
      blocks: [
        ul(
          "**Visado:** los españoles necesitan visado; solicita el e-Visa solo en el portal oficial indianvisaonline.gov.in.",
          "**Mejor época:** de octubre a marzo para Rajastán; abril a junio, mucho calor.",
          "**Agua:** solo embotellada o filtrada.",
          "**Ropa:** hombros y rodillas cubiertos en templos; descalzarse a la entrada.",
          "**Propina:** no obligatoria; al final de la ruta es habitual dejar una al conductor si estáis contentos.",
          "**Guías:** el conductor no es guía; hay guías oficiales en la entrada de los monumentos."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Cómo reservar",
      blocks: [
        ol(
          "Introduce origen, destino y fecha arriba, o envía toda la ruta por WhatsApp.",
          "Elige el vehículo y revisa el desglose.",
          "Confirma con la señal.",
          "Recibe nombre, teléfono del conductor y matrícula antes de viajar."
        ),
        p("Más información en la [página de viajeros internacionales](/international-cab-service). Desde México, consulta la [página de México](/es-mx/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "other",
      heading: "Benarés y Rishikesh para cerrar el viaje",
      blocks: [
        p("Muchos viajeros españoles terminan la ruta junto al Ganges. Para **Benarés**, lo práctico es un vuelo interno desde Delhi, Jaipur o Udaipur según las conexiones del momento, y un coche allí para los ghats, el paseo en barca al amanecer y Sarnath. Para **Rishikesh**, a unos 240 km de Delhi, el coche es la mejor opción: seis o siete horas de carretera, con una parada en [Haridwar](/delhi-to-haridwar-cab-service) para la ceremonia del atardecer."),
        p("Las clases de yoga y los ashrams se reservan directamente; nosotros solo hacemos el traslado. En estas ciudades sagradas la carne y el alcohol están restringidos."),
      ],
    },
    {
      kind: "other",
      heading: "Viajar en Semana Santa o en agosto",
      blocks: [
        p("Las fechas favoritas de muchos españoles no siempre coinciden con la mejor época en el norte de India. En **Semana Santa** (marzo o abril) ya hace calor en las llanuras, sobre todo a partir de abril: salid temprano, descansad a mediodía y dejad las visitas al aire libre para la mañana y la tarde. En **agosto** es plena temporada de monzón: llueve a ratos, el paisaje está verde y los hoteles son más baratos, pero conviene acortar las etapas y evitar la montaña por los desprendimientos."),
        ul(
          "Navidad y Reyes: fresco y niebla matinal; llevad ropa de abrigo.",
          "Puente de diciembre: muy buena época, pero hoteles llenos en Rajastán.",
          "Puente de mayo: mucho calor; mejor Shimla o Mussoorie."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Compras y regateo",
      blocks: [
        p("Jaipur es famosa por los textiles estampados a mano, la joyería y las piedras; Agra por el mármol con incrustaciones; Delhi por mercados como Dilli Haat. Tú decides las paradas de compras: si no queréis entrar en tiendas, decídselo al conductor. Regatear es normal en los mercados, no tanto en tiendas de precio fijo."),
      ],
    },
    {
      kind: "book",
      heading: "Pide tu coche con conductor",
      blocks: [
        p("Envíanos tus fechas y los lugares que quieres ver. Te respondemos con un presupuesto por escrito en rupias y una propuesta de etapas día a día."),
      ],
    },
  ],
  faqs: [
    { question: "¿Cuánto cuesta un coche con conductor en India?", answer: "Fuera de la ciudad: sedán ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, más dietas del conductor, peajes e impuestos. Un día en Delhi (8 h, 80 km) desde ₹2.000 en sedán." },
    { question: "¿Dónde duerme el conductor?", answer: "Sus dietas diarias cubren comida y alojamiento; muchos hoteles tienen habitaciones para conductores." },
    { question: "¿El conductor habla español?", answer: "Casi nunca. Los conductores hablan hindi y un inglés variable; nuestro equipo habla inglés e hindi." },
    { question: "¿Dónde vivir Holi?", answer: "En Mathura y Vrindavan, a 160–180 km de Delhi, donde las celebraciones duran varios días." },
    { question: "¿El Taj Mahal abre los viernes?", answer: "No, cierra a los visitantes los viernes." },
    { question: "¿Puedo pagar en euros?", answer: "Los precios son en rupias; tu banco convierte al pagar con tarjeta." },
    { question: "¿Cuál es la diferencia horaria?", answer: "India va 4 h 30 min por delante de la España peninsular en invierno y 3 h 30 min en verano." },
    { question: "¿Necesito carné internacional?", answer: "No, conduce el conductor. Solo necesitas pasaporte y visado." },
    { question: "¿Puedo terminar la ruta fuera de Delhi?", answer: "Sí. El regreso del coche a Delhi aparece claramente en el presupuesto." },
    { question: "¿Qué es la región de Shekhawati?", answer: "Una zona del norte de Rajastán, con pueblos como Mandawa y Nawalgarh, conocida por sus havelis decoradas con frescos. Encaja bien entre Delhi y Bikaner." },
    { question: "¿Se puede viajar en agosto?", answer: "Sí, en pleno monzón. Llueve a ratos; acortad las etapas y evitad la montaña por los desprendimientos." },
    { question: "¿El conductor nos lleva a tiendas?", answer: "Solo si lo pedís. Las paradas las decidís vosotros." },
    { question: "¿Cuántos días hacen falta para Rajastán?", answer: "Dos semanas son ideales para Jaipur, Jodhpur, Jaisalmer y Udaipur; con Delhi, Agra y Shekhawati, unos 16 días." },
    { question: "¿Hay sillas para niños?", answer: "No son estándar en los taxis indios. Llevad un elevador y avisad al reservar." },
    { question: "¿A qué distancia está Jaipur de Delhi?", answer: "Unos 280 km por la NH-48, entre cinco y seis horas según el tráfico." },
    { question: "¿Podemos pedir un conductor con buen inglés?", answer: "Sí, indicadlo al reservar y os diremos qué conductor está disponible en vuestras fechas." },
  ],
}
