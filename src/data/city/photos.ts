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
