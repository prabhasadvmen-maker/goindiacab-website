// Hand-written local facts for each Delhi locality page. The doc copy is
// largely the same template with the area name swapped; these facts give
// every page its own, verifiable local detail (GEO), feed the schema
// markup, and drive the "nearby areas" internal links.

export type DelhiZone = "Central Delhi" | "Old Delhi" | "North Delhi" | "West Delhi" | "South West Delhi" | "South Delhi" | "South East Delhi"

export interface LocalityGeo {
  zone: DelhiZone
  pincode: string
  /** Nearest Delhi Metro stations (line in brackets). */
  metro: string[]
  /** Well-known pickup points and landmarks in or next to the area. */
  landmarks: string[]
  /** Slugs of neighbouring locality pages, closest first. */
  nearby: string[]
  /** One line on what the area is, written for this page only. */
  about: string
}

export const localityGeo: Record<string, LocalityGeo> = {
  "moti-bagh": {
    zone: "South West Delhi", pincode: "110021",
    metro: ["Moti Bagh (Pink Line)", "Durgabai Deshmukh South Campus (Pink & Yellow Lines)"],
    landmarks: ["Moti Bagh Gurudwara", "Nanakpura", "R.K. Puram", "Ring Road"],
    nearby: ["shanti-niketan", "anand-niketan", "safdarjung-enclave", "chanakyapuri", "sarojini-nagar"],
    about: "Moti Bagh is a residential and government-housing area on Ring Road, between R.K. Puram, Nanakpura and the Delhi University South Campus.",
  },
  "anand-niketan": {
    zone: "South West Delhi", pincode: "110021",
    metro: ["Durgabai Deshmukh South Campus (Pink & Yellow Lines)"],
    landmarks: ["Benito Juarez Marg", "Delhi University South Campus", "Satya Niketan", "Vasant Vihar"],
    nearby: ["shanti-niketan", "moti-bagh", "vasant-kunj", "chanakyapuri", "safdarjung-enclave"],
    about: "Anand Niketan is a quiet residential colony off Benito Juarez Marg, close to the Delhi University South Campus and Vasant Vihar.",
  },
  "shanti-niketan": {
    zone: "South West Delhi", pincode: "110021",
    metro: ["Durgabai Deshmukh South Campus (Pink & Yellow Lines)", "Moti Bagh (Pink Line)"],
    landmarks: ["Vasant Vihar", "Delhi University South Campus", "Moti Bagh", "Benito Juarez Marg"],
    nearby: ["anand-niketan", "moti-bagh", "vasant-kunj", "chanakyapuri", "safdarjung-enclave"],
    about: "Shanti Niketan is a residential enclave between Vasant Vihar and Moti Bagh, a short drive from the diplomatic area of Chanakyapuri.",
  },
  "panchsheel-enclave": {
    zone: "South Delhi", pincode: "110017",
    metro: ["Chirag Delhi (Magenta Line)", "Malviya Nagar (Yellow Line)"],
    landmarks: ["Siri Fort", "Chirag Delhi", "Outer Ring Road", "Sheikh Sarai"],
    nearby: ["malviya-nagar", "greater-kailash", "hauz-khas", "saket", "green-park"],
    about: "Panchsheel Enclave is a South Delhi residential area on the Outer Ring Road near Siri Fort, Chirag Delhi and Sheikh Sarai.",
  },
  "malviya-nagar": {
    zone: "South Delhi", pincode: "110017",
    metro: ["Malviya Nagar (Yellow Line)", "Saket (Yellow Line)"],
    landmarks: ["Malviya Nagar Market", "Saket District Centre", "Shivalik Road", "Press Enclave Marg"],
    nearby: ["saket", "panchsheel-enclave", "hauz-khas", "mehrauli", "green-park"],
    about: "Malviya Nagar is a busy South Delhi neighbourhood with a large local market, next to Saket District Centre and Hauz Khas.",
  },
  "aerocity": {
    zone: "South West Delhi", pincode: "110037",
    metro: ["Delhi Aerocity (Airport Express Line)", "IGI Airport T3 (Airport Express Line)"],
    landmarks: ["IGI Airport Terminal 3", "Aerocity hotel district", "Worldmark", "Mahipalpur"],
    nearby: ["dwarka-sector-21", "dwarka-sector-12", "vasant-kunj", "delhi"],
    about: "Aerocity is the hotel and business district next to Indira Gandhi International (IGI) Airport, a few minutes from Terminal 3.",
  },
  "dwarka-sector-21": {
    zone: "South West Delhi", pincode: "110077",
    metro: ["Dwarka Sector 21 (Blue Line & Airport Express Line)"],
    landmarks: ["Dwarka Sector 21 Metro Station", "Yashobhoomi (IICC), Sector 25", "IGI Airport", "Dwarka Expressway"],
    nearby: ["dwarka-sector-12", "aerocity", "uttam-nagar", "janakpuri"],
    about: "Dwarka Sector 21 is where the Blue Line meets the Airport Express Line, making it a common pickup point for airport and Dwarka Expressway trips.",
  },
  "dwarka-sector-12": {
    zone: "South West Delhi", pincode: "110078",
    metro: ["Dwarka Sector 12 (Blue Line)", "Dwarka Sector 11 (Blue Line)"],
    landmarks: ["Sector 12 Market", "Dwarka Sector 12 Metro Station", "Sector 10 District Centre", "IGI Airport"],
    nearby: ["dwarka-sector-21", "uttam-nagar", "janakpuri", "aerocity"],
    about: "Dwarka Sector 12 is a residential sector on the Blue Line with its own market, about midway between Uttam Nagar and the airport side of Dwarka.",
  },
  "rajouri-garden": {
    zone: "West Delhi", pincode: "110027",
    metro: ["Rajouri Garden (Blue & Pink Lines)", "Tagore Garden (Blue Line)"],
    landmarks: ["Rajouri Garden Main Market", "Tagore Garden", "Ring Road", "Najafgarh Road"],
    nearby: ["tilak-nagar", "punjabi-bagh", "patel-nagar", "janakpuri", "paschim-vihar"],
    about: "Rajouri Garden is a West Delhi shopping and residential hub on Najafgarh Road, known for its main market and the Blue–Pink Line metro interchange.",
  },
  "paschim-vihar": {
    zone: "West Delhi", pincode: "110063",
    metro: ["Paschim Vihar East (Green Line)", "Paschim Vihar West (Green Line)", "Peeragarhi (Green Line)"],
    landmarks: ["Peeragarhi Chowk", "Outer Ring Road", "Rohtak Road", "Jwalaheri Market"],
    nearby: ["punjabi-bagh", "vikaspuri", "rohini", "pitampura", "rajouri-garden"],
    about: "Paschim Vihar is a large West Delhi residential area between Rohtak Road and the Outer Ring Road, around Peeragarhi.",
  },
  "punjabi-bagh": {
    zone: "West Delhi", pincode: "110026",
    metro: ["Punjabi Bagh (Green Line)", "Punjabi Bagh West (Pink & Green Lines)"],
    landmarks: ["Punjabi Bagh Club", "Ring Road", "Rohtak Road", "Madipur"],
    nearby: ["paschim-vihar", "rajouri-garden", "ashok-vihar", "shalimar-bagh", "patel-nagar"],
    about: "Punjabi Bagh is an established West Delhi residential area where Ring Road meets Rohtak Road, with quick access to North and Central Delhi.",
  },
  "tilak-nagar": {
    zone: "West Delhi", pincode: "110018",
    metro: ["Tilak Nagar (Blue Line)", "Subhash Nagar (Blue Line)"],
    landmarks: ["Tilak Nagar Market", "Najafgarh Road", "Chaukhandi", "Subhash Nagar"],
    nearby: ["janakpuri", "rajouri-garden", "vikaspuri", "uttam-nagar"],
    about: "Tilak Nagar is a West Delhi market and residential area on Najafgarh Road, between Rajouri Garden and Janakpuri.",
  },
  "uttam-nagar": {
    zone: "West Delhi", pincode: "110059",
    metro: ["Uttam Nagar East (Blue Line)", "Uttam Nagar West (Blue Line)", "Dwarka Mor (Blue Line)"],
    landmarks: ["Najafgarh Road", "Dwarka Mor", "Matiala", "Hastsal"],
    nearby: ["janakpuri", "vikaspuri", "dwarka-sector-12", "tilak-nagar", "dwarka-sector-21"],
    about: "Uttam Nagar is a densely populated West Delhi area on Najafgarh Road, linking Janakpuri with Dwarka.",
  },
  "janakpuri": {
    zone: "West Delhi", pincode: "110058",
    metro: ["Janakpuri West (Blue & Magenta Lines)", "Janakpuri East (Blue Line)"],
    landmarks: ["Janakpuri District Centre", "Pankha Road", "Outer Ring Road", "Mata Chanan Devi Hospital"],
    nearby: ["vikaspuri", "tilak-nagar", "uttam-nagar", "dwarka-sector-12", "rajouri-garden"],
    about: "Janakpuri is one of West Delhi's largest planned colonies, with a District Centre and the Blue–Magenta Line interchange at Janakpuri West.",
  },
  "vikaspuri": {
    zone: "West Delhi", pincode: "110018",
    metro: ["Janakpuri West (Blue & Magenta Lines)", "Krishna Park Extension (Magenta Line)"],
    landmarks: ["Outer Ring Road", "Pankha Road", "Vikaspuri Block markets", "Keshopur"],
    nearby: ["janakpuri", "paschim-vihar", "uttam-nagar", "tilak-nagar"],
    about: "Vikaspuri is a residential area on West Delhi's Outer Ring Road, bordering Janakpuri and Paschim Vihar.",
  },
  "connaught-place": {
    zone: "Central Delhi", pincode: "110001",
    metro: ["Rajiv Chowk (Blue & Yellow Lines)", "Barakhamba Road (Blue Line)", "Janpath (Violet Line)"],
    landmarks: ["Inner & Outer Circle", "Janpath", "Jantar Mantar", "India Gate", "Palika Bazaar"],
    nearby: ["paharganj", "karol-bagh", "chanakyapuri", "daryaganj", "rajiv-chowk"],
    about: "Connaught Place (CP) is the commercial heart of New Delhi, built around Rajiv Chowk and close to Janpath, Jantar Mantar and India Gate.",
  },
  "daryaganj": {
    zone: "Old Delhi", pincode: "110002",
    metro: ["Delhi Gate (Violet Line)", "Lal Quila (Violet Line)"],
    landmarks: ["Netaji Subhash Marg", "Red Fort", "Jama Masjid", "Delhi Gate"],
    nearby: ["chandni-chowk", "connaught-place", "paharganj", "sadar-bazaar"],
    about: "Daryaganj sits on Netaji Subhash Marg at the edge of Old Delhi, a short ride from the Red Fort and Jama Masjid.",
  },
  "civil-lines": {
    zone: "North Delhi", pincode: "110054",
    metro: ["Civil Lines (Yellow Line)", "Kashmere Gate (Red, Yellow & Violet Lines)"],
    landmarks: ["Delhi Vidhan Sabha", "ISBT Kashmere Gate", "Metcalfe House", "Majnu ka Tilla"],
    nearby: ["model-town", "chandni-chowk", "daryaganj", "sadar-bazaar"],
    about: "Civil Lines is a leafy North Delhi area around the Delhi Vidhan Sabha, next to ISBT Kashmere Gate for inter-state buses.",
  },
  "model-town": {
    zone: "North Delhi", pincode: "110009",
    metro: ["Model Town (Pink Line)", "GTB Nagar (Yellow Line)"],
    landmarks: ["Model Town Lake", "Mall Road", "Delhi University North Campus", "Azadpur"],
    nearby: ["civil-lines", "ashok-vihar", "shalimar-bagh", "pitampura"],
    about: "Model Town is a North Delhi residential area near Delhi University's North Campus, with the Model Town lake at its centre.",
  },
  "shalimar-bagh": {
    zone: "North Delhi", pincode: "110088",
    metro: ["Shalimar Bagh (Pink Line)", "Haiderpur Badli Mor (Yellow Line)"],
    landmarks: ["Shalimar Bagh Mughal garden", "Fortis Hospital Shalimar Bagh", "Outer Ring Road", "Haiderpur"],
    nearby: ["pitampura", "ashok-vihar", "model-town", "rohini", "punjabi-bagh"],
    about: "Shalimar Bagh is a North West Delhi residential area named after its Mughal-era garden, on the Outer Ring Road near Pitampura.",
  },
  "patel-nagar": {
    zone: "Central Delhi", pincode: "110008",
    metro: ["Patel Nagar (Blue Line)", "Shadipur (Blue Line)"],
    landmarks: ["Patel Road", "Shadipur", "Baljit Nagar", "Pusa Road"],
    nearby: ["karol-bagh", "rajouri-garden", "punjabi-bagh", "paharganj"],
    about: "Patel Nagar is a residential and commercial area along Patel Road on the Blue Line, between Karol Bagh and Rajouri Garden.",
  },
  "paharganj": {
    zone: "Central Delhi", pincode: "110055",
    metro: ["RK Ashram Marg (Blue Line)", "New Delhi (Yellow & Airport Express Lines)"],
    landmarks: ["Main Bazaar", "New Delhi Railway Station", "Chitragupta Road", "Qutab Road"],
    nearby: ["karol-bagh", "connaught-place", "chandni-chowk", "daryaganj", "sadar-bazaar"],
    about: "Paharganj faces the New Delhi Railway Station and is known for Main Bazaar and its many budget hotels.",
  },
  "chandni-chowk": {
    zone: "Old Delhi", pincode: "110006",
    metro: ["Chandni Chowk (Yellow Line)", "Lal Quila (Violet Line)", "Jama Masjid (Violet Line)"],
    landmarks: ["Red Fort", "Jama Masjid", "Gurudwara Sis Ganj Sahib", "Old Delhi Railway Station"],
    nearby: ["daryaganj", "sadar-bazaar", "civil-lines", "paharganj"],
    about: "Chandni Chowk is Old Delhi's historic market street, running from the Red Fort to Fatehpuri Masjid beside Old Delhi Railway Station.",
  },
  "sadar-bazaar": {
    zone: "Old Delhi", pincode: "110006",
    metro: ["Pul Bangash (Red Line)", "Tis Hazari (Red Line)"],
    landmarks: ["Sadar Bazaar wholesale market", "Old Delhi Railway Station", "Teliwara", "Qutab Road"],
    nearby: ["chandni-chowk", "paharganj", "civil-lines", "karol-bagh"],
    about: "Sadar Bazaar is one of Delhi's largest wholesale markets, west of Old Delhi Railway Station.",
  },
  "nizamuddin": {
    zone: "South East Delhi", pincode: "110013",
    metro: ["Hazrat Nizamuddin (Pink Line)", "JLN Stadium (Violet Line)"],
    landmarks: ["Hazrat Nizamuddin Railway Station", "Hazrat Nizamuddin Dargah", "Humayun's Tomb", "Mathura Road"],
    nearby: ["friends-colony", "maharani-bagh", "defence-colony", "lajpat-nagar"],
    about: "Nizamuddin is home to the Hazrat Nizamuddin Dargah, Humayun's Tomb and the Hazrat Nizamuddin railway station on Mathura Road.",
  },
  "mehrauli": {
    zone: "South Delhi", pincode: "110030",
    metro: ["Qutub Minar (Yellow Line)", "Chhatarpur (Yellow Line)"],
    landmarks: ["Qutub Minar", "Mehrauli Archaeological Park", "Mehrauli–Badarpur Road", "Mehrauli–Gurgaon Road"],
    nearby: ["chhatarpur", "malviya-nagar", "saket", "vasant-kunj"],
    about: "Mehrauli is one of Delhi's oldest settlements, home to the Qutub Minar and the Mehrauli Archaeological Park.",
  },
  "chhatarpur": {
    zone: "South Delhi", pincode: "110074",
    metro: ["Chhatarpur (Yellow Line)"],
    landmarks: ["Chhatarpur Mandir", "Mehrauli–Gurgaon Road", "Chhatarpur farmhouses", "Qutub Minar"],
    nearby: ["mehrauli", "vasant-kunj", "saket", "malviya-nagar"],
    about: "Chhatarpur is a South Delhi area on the Mehrauli–Gurgaon Road, known for the Chhatarpur Mandir and its farmhouse wedding venues.",
  },
  "maharani-bagh": {
    zone: "South East Delhi", pincode: "110065",
    metro: ["Ashram (Pink Line)", "Sarai Kale Khan–Nizamuddin (Pink Line)"],
    landmarks: ["Ashram Chowk", "Ring Road", "New Friends Colony", "Mathura Road"],
    nearby: ["friends-colony", "nizamuddin", "lajpat-nagar", "okhla"],
    about: "Maharani Bagh is a South East Delhi residential colony on Ring Road near Ashram Chowk and New Friends Colony.",
  },
  "friends-colony": {
    zone: "South East Delhi", pincode: "110025",
    metro: ["Ashram (Pink Line)", "Okhla NSIC (Magenta Line)"],
    landmarks: ["New Friends Colony Community Centre", "Mathura Road", "Ashram Chowk", "Okhla"],
    nearby: ["maharani-bagh", "nizamuddin", "okhla", "lajpat-nagar"],
    about: "Friends Colony (New Friends Colony) is a South East Delhi residential area with a popular community-centre market, between Ashram and Okhla.",
  },
}
