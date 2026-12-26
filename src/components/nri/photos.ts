/** Real guest photos, each placed right after the section heading it illustrates. */
const PHOTOS = [
  { after: "<h3>NRIs coming home</h3>", src: "/guest-photos/delhi-airport-innova-guests.jpg", width: 960, height: 1200, caption: "Airport arrival in Delhi", alt: "Guests with luggage beside an Innova at Delhi airport" },
  { after: "<h2>Your arrival at Delhi airport</h2>", src: "/guest-photos/delhi-airport-arrival-guests-with-goindiacab-sign.jpg", width: 946, height: 946, caption: "Guests arriving at Delhi Airport", alt: "Four guests arriving at Delhi airport holding the GoIndiaCab sign" },
  { after: "<h3>Meeting your driver</h3>", src: "/guest-photos/delhi-airport-garland-welcome-tempo-traveller.jpg", width: 960, height: 1280, caption: "A garland and flower welcome at Delhi Airport", alt: "A family group wearing welcome garlands beside a Tempo Traveller at Delhi airport" },
  { after: "<h2>Choosing the right vehicle after a long flight</h2>", src: "/guest-photos/golden-triangle-group-van-sunset-private-driver.jpg", width: 1280, height: 960, caption: "Group van on a tour", alt: "White group van parked at sunset on a private driver tour in India" },
  { after: "<h3>Agra and the Taj Mahal</h3>", src: "/guest-photos/taj-mahal-agra-family-group.jpg", width: 1200, height: 900, caption: "A family group at the Taj Mahal", alt: "Large family group in front of the Taj Mahal in Agra" },
  { after: "<h3>Golden Triangle</h3>", src: "/guest-photos/us-guests-rajasthan-turbans-garlands.jpg", width: 1200, height: 900, caption: "A Rajasthani welcome", alt: "Guests wearing turbans and marigold garlands in Rajasthan" },
  { after: "<h2>Visiting relatives across Delhi NCR</h2>", src: "/guest-photos/india-gate-delhi-guests-with-driver.jpg", width: 576, height: 920, caption: "Guests with their driver at India Gate", alt: "Three guests with their driver in front of India Gate in Delhi" },
];

// Plain <img>: the site serves images unoptimised (next.config), so next/image would add nothing here.
export function addPhotos(html: string) {
  return PHOTOS.reduce((out, { after, src, width, height, caption, alt }) => {
    const shape = width > height ? "wide" : "tall";
    const figure = `<figure class="nri-photo ${shape}"><img src="${src}" width="${width}" height="${height}" alt="${alt}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`;
    return out.replace(after, () => after + figure);
  }, html);
}
