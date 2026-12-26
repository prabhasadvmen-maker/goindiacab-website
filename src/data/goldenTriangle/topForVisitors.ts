/** The ten "Golden Triangle with ..." pages cross-linked with every international page. */
export const TOP_VISITOR_PLACES = ["Varanasi", "Udaipur", "Jodhpur", "Jaisalmer", "Fatehpur Sikri", "Amritsar", "Ranthambore", "Pushkar", "Rishikesh", "Khajuraho"].map((place) => {
  const slug = `golden-triangle-with-${place.toLowerCase().replace(/ /g, "-")}-cab`
  return { place, slug, href: `/${slug}`, label: `Golden Triangle with ${place} Cab` }
})
