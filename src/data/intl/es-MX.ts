import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, type RateLabels, WA } from "./helpers"

const MX_RATES: RateLabels = {
  vehicle: "Vehículo",
  seats: "Asientos",
  pkg80: "8 h / 80 km",
  pkg100: "10 h / 100 km",
  extraKm: "Km adicional",
  perKm: "Tarifa por km",
  localCaption: "Paquetes por hora en Delhi y NCR, tarifas publicadas en rupias indias. Casetas, estacionamiento, impuesto de entrada estatal, cargo nocturno y GST se cobran aparte, salvo que la cotización diga lo contrario.",
  outCaption: "Viajes foráneos, tarifa por km en rupias indias. Viáticos del chofer, casetas, estacionamiento e impuestos estatales aparecen por separado en la cotización.",
  tempo: "Tempo Traveller (camioneta)",
  seatsWord: "asientos",
}

export const esMX: InternationalPage = {
  locale: "es-MX",
  code: "mx",
  country: "México",
  short: "México",
  flag: "🇲🇽",
  lang: "es",
  inlineLinks: true,
  related: ["es-ES", "pt-BR", "en-US", "en-CA"],
  h1: "Auto con Chofer en India para Viajeros de México",
  h1Tagline: "Delhi, Taj Mahal, Jaipur y Rishikesh",
  metaTitle: "Auto con Chofer en India – Delhi, Agra y Jaipur | Go India Cab",
  metaDescription:
    "Mexicanos en India: renta un auto con chofer desde el aeropuerto de Delhi al Taj Mahal, Jaipur, Rishikesh y los Himalaya. Precio fijo en rupias, sedán desde ₹11/km.",
  metaDescriptionShort: "Auto y chofer privado en el norte de India para viajeros mexicanos",
  primaryKeyword: "auto con chofer en India",
  secondaryKeywords: ["chofer privado India", "traslado aeropuerto Delhi", "Delhi a Agra en auto", "Triángulo Dorado India"],
  intro:
    "¿Vuelas de la Ciudad de México, Guadalajara o Monterrey a Delhi? Reserva un auto con chofer para el aeropuerto, el Taj Mahal o un recorrido por Rajastán, con el precio acordado antes de viajar. Consulta tarifas arriba o [escríbenos por WhatsApp](" + WA + ").",
  ui: {
    hub: "Viajeros Internacionales",
    relatedServices: "Servicios relacionados",
    moreWays: "Otras formas de viajar",
    searchBook: "Buscar y reservar",
    otherCountries: "¿Vienes de otro país?",
    allCountries: "Todos los países",
    faqTitle: "Preguntas frecuentes",
  },
  sections: [
    {
      kind: "intro",
      heading: "Recorre el norte de India con auto y chofer",
      blocks: [
        p("Para muchos mexicanos, India es el gran viaje: el **Taj Mahal**, los palacios y fuertes de **Rajastán**, el yoga en **Rishikesh** y las montañas del **Himalaya**. Son distancias largas por carreteras muy transitadas, y manejar uno mismo no es recomendable: se circula por la izquierda, el tráfico tiene sus propias reglas y es normal compartir el camino con vacas, tractores y rickshaws."),
        p("Rentar un **auto con chofer profesional** es la forma más práctica de moverse. Tú decides la ruta y las paradas; el chofer se encarga del tráfico, las casetas y el camino. **Go India Cab** es una empresa de taxis con sede en Delhi. Ponemos el vehículo, el chofer y una cotización por escrito. No vendemos paquetes, vuelos ni hoteles."),
        p("Nuestro equipo atiende en inglés e hindi; los choferes hablan principalmente hindi e inglés básico, así que conviene tener una app de traducción en el celular."),
      ],
    },
    {
      kind: "why",
      heading: "Ventajas de rentar auto con chofer",
      blocks: [
        ul(
          "**Un vehículo solo para ti o tu grupo** – nada de tours compartidos; para a tomar fotos o un chai cuando quieras.",
          "**Precio claro desde el inicio** – kilómetros, viáticos del chofer, casetas e impuestos estatales desglosados.",
          "**Recogida en el aeropuerto** con seguimiento del vuelo.",
          "**Equipaje seguro en el auto** mientras visitas fuertes y templos.",
          "**Tus paradas, tu decisión** – si no quieres entrar a una tienda, solo dilo.",
          "**Soporte 24/7** por teléfono y WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Llegada al aeropuerto de Delhi",
      blocks: [
        p("Los vuelos desde México llegan a Delhi con escala, normalmente en Europa, Estados Unidos o el Golfo, y aterrizan en la **Terminal 3 del Aeropuerto Internacional Indira Gandhi (IGI)**. Tras más de 20 horas de viaje, tener el traslado reservado se agradece mucho."),
        ol(
          "Pasa migración con tu visa electrónica (impresa o en el celular) y recoge tu equipaje.",
          "Conéctate al Wi-Fi del aeropuerto y escribe al chofer por WhatsApp; su número viene en la confirmación.",
          "Encuéntralo en la zona de recogida a la salida de llegadas.",
          "Los hoteles del centro de Delhi están a 30–60 minutos según el tráfico."
        ),
        p("India va **11 h 30 min adelante del centro de México** (horario sin cambio de verano). Si quieres ir directo a Agra, consulta el [taxi del aeropuerto de Delhi a Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "city",
      heading: "Qué visitar",
      blocks: [
        h3("Delhi"),
        p("Vieja Delhi con la mezquita Jama Masjid y el bazar de Chandni Chowk, el Fuerte Rojo, la tumba de Humayun, el Qutub Minar, la Puerta de la India y el templo Akshardham. Un paquete por hora deja el auto contigo todo el día; consulta [taxi en Delhi](/cab-service-in-delhi)."),
        h3("Agra y el Taj Mahal"),
        p("A unos 230 km de Delhi por la autopista Yamuna, alrededor de cuatro horas. **El Taj Mahal cierra los viernes.** Los extranjeros pagan ₹1,100 más ₹200 para entrar al mausoleo principal. Revisa la [guía de un día a Agra](/delhi-to-agra-one-day-trip-guide) y la [mejor hora para visitar el Taj Mahal](/best-time-to-visit-taj-mahal-from-delhi)."),
        h3("Jaipur"),
        p("La Ciudad Rosa: Fuerte Amber, Hawa Mahal, Palacio de la Ciudad y mercados llenos de color. Unos 280 km desde Delhi; consulta [Delhi a Jaipur](/delhi-to-jaipur-cab)."),
        h3("Más Rajastán"),
        p("Con más días: [Udaipur](/delhi-to-udaipur-cab-service) y sus lagos, [Jodhpur](/delhi-to-jodhpur-cab-service) y el fuerte de Mehrangarh, y [Pushkar](/delhi-to-pushkar-cab-service) con su lago sagrado. A muchos mexicanos les encantan los textiles, la plata y los colores de estos mercados."),
        h3("Rishikesh y Haridwar"),
        p("Yoga, ashrams y la ceremonia Ganga Aarti a orillas del Ganges. [Rishikesh](/delhi-to-rishikesh-cab) está a unos 240 km al norte de Delhi."),
        h3("Himalaya"),
        p("[Shimla](/delhi-to-shimla-cab-service) (unos 350 km) y [Manali](/delhi-to-manali-cab-service) (unos 540 km) son ideales de marzo a junio, cuando las planicies están muy calurosas."),
      ],
    },
    {
      kind: "outstation",
      heading: "Itinerario de 10 días: Triángulo Dorado y Rishikesh",
      blocks: [
        ol(
          "Día 1 – Llegada a Delhi, descanso.",
          "Día 2 – Recorrido por Delhi con paquete por hora.",
          "Día 3 – Delhi → Agra, Fuerte de Agra, atardecer en Mehtab Bagh frente al Taj.",
          "Día 4 – Taj Mahal al amanecer, Fatehpur Sikri, llegada a Jaipur.",
          "Día 5 – Jaipur: Fuerte Amber y ciudad vieja.",
          "Día 6 – Jaipur → Delhi.",
          "Día 7 – Delhi → Rishikesh.",
          "Días 8–9 – Yoga, Ganga Aarti, Haridwar.",
          "Día 10 – Rishikesh → aeropuerto de Delhi."
        ),
        table(
          ["Ruta", "Distancia aprox.", "Tiempo"],
          [
            ["Delhi → Agra", "230 km", "3.5–4.5 h"],
            ["Agra → Jaipur (vía Fatehpur Sikri)", "240 km", "5–6 h"],
            ["Jaipur → Delhi", "280 km", "5–6 h"],
            ["Delhi → Rishikesh", "240 km", "6–7 h"],
          ],
          "Distancias aproximadas; dependen del punto exacto de salida y llegada."
        ),
        p("En un viaje de varios días el mismo chofer te acompaña todo el recorrido. Sus **viáticos diarios** cubren su comida y hospedaje; tú no tienes que reservar nada para él. Muchos hoteles tienen cuartos para choferes."),
        outstationRates(MX_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Cómo son las carreteras",
      blocks: [
        p("La **autopista Yamuna** a Agra es amplia y rápida. La **NH-48** a Jaipur tiene muchos tráileres y obras. Las carreteras estatales de Rajastán son más angostas y cruzan pueblos. Fuera de autopistas, calcula un promedio de 50–60 km/h incluyendo paradas."),
        p("Lo más lento suele ser entrar y salir de las ciudades grandes: salir de Delhi antes de las 7 a. m. puede ahorrarte una hora. Conviene evitar manejar de noche en carretera por los camiones, la poca iluminación y la niebla de diciembre y enero; planeamos los trayectos para que llegues al hotel con luz de día."),
      ],
    },
    {
      kind: "other",
      heading: "Festivales y temporadas",
      blocks: [
        ul(
          "**Diwali (octubre o noviembre):** ciudades iluminadas, pero hoteles llenos y mucho tráfico.",
          "**Holi (febrero o marzo):** la fiesta de los colores; usa ropa que no te importe manchar.",
          "**Feria de Pushkar (normalmente noviembre):** muy fotogénica; reserva con tiempo.",
          "**Niebla de invierno (mediados de diciembre a enero):** retrasos en vuelos y salidas temprano.",
          "**Monzón (julio a septiembre):** Rajastán reverdece; en la montaña hay riesgo de deslaves."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Elige tu vehículo",
      blocks: [
        ul(
          "**Sedán (Dzire o Etios):** dos viajeros con dos maletas grandes; el más económico.",
          "**Ertiga o Carens:** hasta 6 personas, o 4 con mucho equipaje.",
          "**Innova Crysta:** el más cómodo para jornadas largas y montaña; consulta [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** de 9 a 26 asientos para grupos o familias grandes; consulta [renta de Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("Los taxis en India no traen sillas para niños; si tu hijo usa booster, llévalo y avísanos al reservar."),
      ],
    },
    {
      kind: "other",
      heading: "De compras y recuerdos",
      blocks: [
        p("Delhi, Agra y Jaipur son lugares ideales para comprar recuerdos: chales de pashmina, textiles estampados a mano, especias y té, artesanías de mármol en Agra y plata y piedras en Jaipur. En los mercados se regatea; en las tiendas del gobierno los precios son fijos, más fácil si no te gusta negociar. Tus compras se quedan seguras en el auto entre paradas. Si no quieres entrar a alguna tienda, díselo al chofer: tú decides dónde se detiene el auto."),
      ],
    },
    {
      kind: "other",
      heading: "Trabaja bien con tu chofer",
      blocks: [
        p("En un viaje largo pasas mucho tiempo con el chofer, y una buena relación lo hace todo más fácil. Acuerden cada noche la hora de salida del día siguiente. Dile si quieres parar para fotos, comer o caminar: conoce buenos lugares en el camino. El chofer no es guía dentro de los monumentos; si quieres uno, contrata un guía autorizado en la entrada. Si prefieres un viaje tranquilo, puedes decírselo; si quieres música o recomendaciones locales, normalmente ayuda con gusto."),
      ],
    },
    {
      kind: "other",
      heading: "Excursiones de un día desde Delhi",
      blocks: [
        ul(
          "**Taj Mahal en un día:** salida a las 6 a. m., regreso hacia las 9 p. m.; consulta [ida y vuelta a Agra el mismo día](/delhi-to-agra-same-day-return-taxi).",
          "**Jaipur en un día:** posible pero pesado; mejor dos días.",
          "**Mathura y Vrindavan:** 160–180 km, templos de Krishna; consulta [Delhi a Vrindavan](/delhi-to-vrindavan-cab-service).",
          "**Delhi completo:** un paquete de 8 o 10 horas con la ciudad vieja y la nueva."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Precios y pago",
      blocks: [
        p("Todos los precios están en **rupias indias (₹)**. Si pagas con tarjeta, tu banco convierte a pesos con su tipo de cambio y puede cobrar comisión por compra en el extranjero."),
        localRates(MX_RATES),
        p("**Incluye:** vehículo, gasolina, chofer y los kilómetros cotizados. **Aparte:** viáticos del chofer en viajes de varios días, casetas, estacionamiento, impuestos de entrada estatales, cargo nocturno y GST, salvo indicación. Consulta un ejemplo de casetas en [casetas Delhi–Agra](/delhi-to-agra-toll-charges)."),
        p("Un pequeño anticipo confirma la reserva en el sitio; el resto se paga según la confirmación. La página de reserva muestra los métodos de pago disponibles; si tu tarjeta es rechazada, escríbenos por [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Consejos prácticos para mexicanos",
      blocks: [
        ul(
          "**Visa:** los mexicanos necesitan visa para India; la visa electrónica se tramita solo en el portal oficial indianvisaonline.gov.in. Revisa las reglas vigentes antes de comprar vuelos.",
          "**Clima:** octubre a marzo es la mejor época. En diciembre y enero Delhi es fría, con noches de 5–8 °C; lleva chamarra. De abril a junio supera los 40 °C.",
          "**Comida:** la comida del norte de India puede ser picante, pero de otra forma que la mexicana; pide 'less spicy' si quieres algo más suave. Hay muchísimas opciones vegetarianas.",
          "**Agua:** toma solo agua embotellada o filtrada.",
          "**Ropa:** hombros y rodillas cubiertos en templos, mezquitas y gurdwaras; los zapatos se quitan en la entrada.",
          "**Propinas:** no son obligatorias; al final de un viaje de varios días muchos viajeros dejan propina al chofer."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Viajar en familia o en grupo",
      blocks: [
        p("Si viajas con papás, abuelos o niños, un auto con chofer te permite parar cuando alguien lo necesite, tener agua y botanas a la mano y dejar las compras guardadas mientras visitas un fuerte. Para familias de 4 a 6, una Ertiga o Innova Crysta es lo más cómodo. Para grupos de amigos, viajes de egresados o grupos de yoga de 9 a 26 personas, un Tempo Traveller lleva a todos juntos y reduce el costo por persona. Para más de 26, podemos poner dos vehículos o un [autobús](/bus-rental-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Cómo reservar",
      blocks: [
        ol(
          "Usa el buscador arriba para un traslado sencillo o mándanos tu itinerario completo por WhatsApp.",
          "Elige el vehículo y revisa la cotización.",
          "Paga el anticipo para confirmar.",
          "Recibe nombre y teléfono del chofer y placas del auto antes del viaje."
        ),
        p("Más información en la [página para viajeros internacionales](/international-cab-service) o en nuestra [página en español para España](/es-es/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Reserva tu auto con chofer en India",
      blocks: [
        p("Mándanos tus fechas, tu ruta y cuántos viajan. Te respondemos con una cotización por escrito en rupias y el plan de recogida."),
      ],
    },
  ],
  faqs: [
    { question: "¿Cuánto cuesta un auto con chofer en India?", answer: "En viajes foráneos: sedán ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km. Un día en Delhi (8 horas, 80 km) desde ₹2,000 en sedán. Casetas e impuestos van por separado." },
    { question: "¿El Taj Mahal abre los viernes?", answer: "No. El Taj Mahal cierra los viernes." },
    { question: "¿El chofer habla español?", answer: "No. Los choferes hablan hindi e inglés básico; nuestro equipo atiende en inglés e hindi." },
    { question: "¿Dónde duerme el chofer en un viaje de varios días?", answer: "Sus viáticos cubren comida y hospedaje. Muchos hoteles tienen cuartos para choferes; no necesitas reservar nada." },
    { question: "¿Necesito licencia internacional?", answer: "No, el que maneja es el chofer. Solo necesitas pasaporte y visa india." },
    { question: "¿Puedo pagar en pesos mexicanos?", answer: "Los precios son en rupias. Con tarjeta, tu banco hace la conversión a pesos." },
    { question: "¿Cuál es la diferencia de horario con México?", answer: "India va 11 horas 30 minutos adelante del centro de México." },
    { question: "¿Qué vehículo conviene para un grupo de 12?", answer: "Un Tempo Traveller de 12 o 16 asientos, para que todos viajen juntos con su equipaje." },
    { question: "¿Cuál es la mejor época para viajar?", answer: "De octubre a marzo en las planicies; de marzo a junio en la montaña." },
  ],
}
