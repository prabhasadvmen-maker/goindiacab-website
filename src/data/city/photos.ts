import type { GuestPhoto } from "@/src/data/intlPhotos"

const ph = (src: string, width: number, height: number, caption: string, alt: string): GuestPhoto => ({ src, width, height, caption, alt })

export const CP = {
  innova: ph("/mumbai-photos/toyota-innova-white-cab-mumbai-v3.webp", 730, 404, "A white Toyota Innova, a popular pick for long drives", "White Toyota Innova cab for airport, city and outstation trips"),
  tempoLed: ph("/mumbai-photos/tempo-traveller-interior-seats-led-lights.jpg", 900, 1200, "Inside a Tempo Traveller", "Rows of pushback seats with LED lighting inside a Tempo Traveller for group travel"),
  tempoPink: ph("/uttarakhand-photos/tempo-traveller-interior-pushback-seats-led-lights.jpg", 800, 1067, "Pushback seats for a family group", "Tempo Traveller interior with pushback seats and soft lights for long road trips"),
  guestsDriver: ph("/uttarakhand-photos/guests-and-driver-beside-white-toyota-go-india-cab.jpg", 800, 1067, "Guests with their Go India Cab driver", "Two guests standing with their driver beside a white Toyota with Go India Cab lettering on the rear window"),
  vanFront: ph("/hyderabad-photos/force-urbania-tourist-van-white-front-view.jpg", 800, 1067, "A white group van with a tourist permit", "White Force Urbania tourist van parked on a driveway, suited to group and family trips"),
  vanSunset: ph("/hyderabad-photos/force-urbania-white-group-van-sunset.jpg", 1000, 750, "A white group van at sunset", "White Force Urbania group van parked at sunset, used for family, wedding and office trips"),
  seatsCream: ph("/hyderabad-photos/urbania-interior-cream-leather-seats-mood-lighting.jpg", 800, 1067, "Cream leather seats in a group van", "Cream leather reclining seats with cushions and warm cabin lighting inside a group van"),
  seatsTan: ph("/hyderabad-photos/urbania-interior-tan-leather-reclining-seats.jpg", 800, 1067, "Reclining seats in a group van", "Rows of tan leather reclining seats with a wide aisle inside a group van"),
  seatsWhite: ph("/hyderabad-photos/urbania-interior-white-quilted-seats.jpg", 600, 1285, "Quilted reclining seats for long drives", "White quilted reclining seats with armrests inside a group van for long highway journeys"),
}

// Destination photos from public/tour-photos, for the Uttar Pradesh city pages.
import { TP } from "@/src/data/goldenTriangle/ext/tourPhotos"
const tpc = (key: string, caption: string, alt: string): GuestPhoto => ({ src: `/tour-photos/${key}.jpg`, width: TP[key][0], height: TP[key][1], caption, alt })

export const UPP = {
  rumiSide: tpc("rumi-darwaza-lucknow-side-view-at-golden-hour", "Rumi Darwaza and the arcaded wall beside it", "Rumi Darwaza and the arcaded wall beside it in Lucknow in golden evening light"),
  rumiFront: tpc("rumi-darwaza-lucknow-gate-with-traffic", "The Rumi Darwaza, Lucknow's best-known gate", "Front view of the tall carved Rumi Darwaza gate in Lucknow with rickshaws and bikes passing through"),
}

// Real customer photos with Go India Cab drivers and cars (no landmarks), for the Uttar Pradesh city pages.
const gp = (file: string, width: number, height: number, caption: string, alt: string): GuestPhoto => ({ src: `/guest-photos/${file}.jpg`, width, height, caption, alt })

export const CUST = {
  innovaGuests: gp("delhi-airport-innova-guests", 960, 1200, "Guests beside a white Innova Crysta before their ride", "Group of guests standing beside a white Innova Crysta with their luggage before a Go India Cab ride"),
  welcomeSign: gp("delhi-airport-welcome-sign-guests-with-driver", 960, 1280, "Guests meeting their driver, who holds a welcome sign", "Guests posing with a Go India Cab driver who holds a welcome sign at an arrival pickup"),
  garlandVan: gp("delhi-airport-garland-welcome-tempo-traveller", 960, 1280, "A garland welcome beside a Tempo Traveller", "Guests welcomed with garlands beside a white Tempo Traveller of Go India Cab"),
  besideCar: gp("guests-with-guide-beside-car-india", 900, 1200, "Guests and their driver beside the car", "Guests and their driver standing beside a white car before leaving on a Go India Cab trip"),
  carPark: gp("guests-with-guide-at-car-park-india", 768, 1024, "Guests at the car park before the drive", "Guests at a car park with their driver and car before a Go India Cab journey"),
  pickupWelcome: gp("delhi-airport-pickup-welcome", 960, 1200, "A warm welcome at the pickup point", "Guests welcomed by a Go India Cab driver at the pickup point with luggage"),
  arrivalSign: gp("delhi-airport-arrival-guests-with-goindiacab-sign", 946, 946, "Guests with the Go India Cab sign at arrival", "Guests holding a Go India Cab sign at an arrival pickup"),
}
