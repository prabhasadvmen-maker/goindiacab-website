import type { GuestPhoto } from "@/src/data/intlPhotos"

// Captions and alt text describe the place and what is visible only. We do not state where any guest comes from.
const ph = (file: string, width: number, height: number, caption: string, alt: string): GuestPhoto => ({
  src: `/guest-photos/${file}.jpg`, width, height, caption, alt,
})

export const PHOTO = {
  airportSign: ph("delhi-airport-arrival-guests-with-goindiacab-sign", 946, 946, "Guests arriving at Delhi Airport", "Guests holding a GoIndiaCab welcome sign after arriving at Delhi Airport"),
  airportWelcome: ph("delhi-airport-pickup-welcome", 960, 1200, "Airport pickup in Delhi", "Guests welcomed at Delhi Airport by a Go India Cab driver for a private car pickup"),
  airportInnova: ph("delhi-airport-innova-guests", 960, 1200, "Guests with an Innova at Delhi Airport", "Guests standing beside an Innova Crysta at Delhi Airport before a private transfer"),
  airportTempo: ph("delhi-airport-garland-welcome-tempo-traveller", 960, 1280, "Group welcome at the airport", "A group welcomed with garlands beside a Tempo Traveller at Delhi Airport"),
  carPark: ph("guests-with-guide-at-car-park-india", 768, 1024, "Guests at the car park before a day trip", "Two travelers smiling beside a local host in a car park with taxis behind them, India"),
  besideCar: ph("guests-with-guide-beside-car-india", 900, 1200, "Guests and their host beside the car", "Two travelers standing next to a white car with their local host, India"),
  tajBench: ph("taj-mahal-agra-guests-on-bench", 960, 1280, "Guests at the Taj Mahal, Agra", "Guests sitting on a marble bench in front of the Taj Mahal, Agra"),
  tajWall: ph("taj-mahal-marble-wall-tour-group", 1200, 900, "Tour group at the Taj Mahal complex", "Tour group posing near the marble platform of the Taj Mahal, Agra"),
  tajCouple: ph("couple-at-taj-mahal-agra-reflecting-pool", 900, 1200, "Visitors at the Taj Mahal reflecting pool", "A couple seated on a marble bench with the Taj Mahal and its reflecting pool behind them"),
  tajFamily: ph("taj-mahal-agra-family-group", 1200, 900, "A family at the Taj Mahal", "Family group photographed in front of the Taj Mahal, Agra"),
  tajGate: ph("taj-mahal-gate-agra-tour-group", 1200, 900, "Tour group at the Taj Mahal gate", "Tour group in front of the entrance gate to the Taj Mahal, Agra"),
  indiaGateGroup: ph("india-gate-delhi-tour-group", 1200, 900, "Guests at India Gate, Delhi", "Tour group in front of India Gate, New Delhi"),
  indiaGateDriver: ph("india-gate-delhi-guests-with-driver", 576, 920, "Sightseeing at India Gate, Delhi", "Visitors with their driver in front of India Gate, New Delhi"),
  indiaGateIntl: ph("india-gate-delhi-international-guests", 1200, 900, "Guests at India Gate, Delhi", "Visitors posing in front of India Gate during a Delhi sightseeing day"),
  amberGanesh: ph("amber-fort-jaipur-ganesh-pol-group", 960, 1280, "Guests at Amber Fort, Jaipur", "Group of guests at the Ganesh Pol gate inside Amber Fort, Jaipur"),
  amberSteps: ph("amber-fort-jaipur-steps-group", 960, 1280, "Guests on the steps of Amber Fort", "Guests posing on the stone steps of Amber Fort, Jaipur"),
  camel: ph("rajasthan-camel-ride-guest", 576, 1050, "A camel ride in Rajasthan", "A guest on a decorated camel in Rajasthan"),
  rajDress: ph("rajasthan-traditional-dress-guests", 576, 1170, "Guests in Rajasthani dress", "Guests wearing traditional Rajasthani clothing during a trip"),
  turban: ph("rajasthan-turban-garland-welcome", 1200, 900, "A Rajasthani welcome", "Guests in turbans and marigold garlands receiving a welcome in Rajasthan"),
  ganges: ph("varanasi-ghats-boats-on-the-ganges", 720, 479, "Boats and ghats on the Ganges, Varanasi", "Boats along the stone ghats of the Ganges at Varanasi"),
  smiling: ph("travellers-smiling-together-in-india", 335, 597, "Travelers enjoying their trip", "Two smiling travelers during a sightseeing day in India"),
  redStone: ph("travellers-selfie-red-sandstone-monument-india", 1024, 792, "Travelers at a red sandstone monument", "Group selfie of travelers in front of a red sandstone monument in India"),
  fsJama: ph("fatehpur-sikri-jama-masjid-tour-group", 1200, 900, "Guests at Fatehpur Sikri", "Tour group in the courtyard of Jama Masjid at Fatehpur Sikri near Agra"),
  fsSelfie: ph("fatehpur-sikri-buland-darwaza-guests-selfie", 1024, 792, "Selfie at Fatehpur Sikri", "Five travelers and their host taking a selfie in front of Buland Darwaza, Fatehpur Sikri"),
  fsCourtyard: ph("fatehpur-sikri-palace-courtyard-guests", 1024, 768, "A palace courtyard at Fatehpur Sikri", "Travelers seated on a red stone bench in a courtyard at Fatehpur Sikri"),
  fsPalace: ph("fatehpur-sikri-red-sandstone-palace-group", 900, 1200, "Group at a Fatehpur Sikri palace", "Group of travelers in front of a red sandstone palace at Fatehpur Sikri"),
  fsBuland: ph("fatehpur-sikri-buland-darwaza-tour-group", 768, 1024, "Buland Darwaza, Fatehpur Sikri", "Tour group standing below the tall Buland Darwaza gateway at Fatehpur Sikri"),
  fsPanch: ph("fatehpur-sikri-panch-mahal-guests-selfie", 1200, 900, "Panch Mahal, Fatehpur Sikri", "Three people taking a selfie with the Panch Mahal behind them at Fatehpur Sikri"),
  fsPeace: ph("buland-darwaza-fatehpur-sikri-guests-peace-sign", 768, 1024, "Guests at Buland Darwaza", "Women making peace signs on the steps of Buland Darwaza, Fatehpur Sikri"),
  fsTomb: ph("fatehpur-sikri-salim-chishti-tomb-guests", 1024, 768, "Salim Chishti's tomb, Fatehpur Sikri", "Guests in front of the white marble tomb in the Fatehpur Sikri courtyard"),
  fsGuide: ph("guest-with-guide-fatehpur-sikri-courtyard", 900, 1200, "A guest and his host at Fatehpur Sikri", "A traveler standing with a local host in a Fatehpur Sikri courtyard"),
}
