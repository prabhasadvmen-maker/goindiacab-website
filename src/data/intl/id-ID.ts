import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, type RateLabels, WA } from "./helpers"

const ID_RATES: RateLabels = {
  vehicle: "Kendaraan",
  seats: "Kursi",
  pkg80: "8 jam / 80 km",
  pkg100: "10 jam / 100 km",
  extraKm: "Km tambahan",
  perKm: "Tarif per km",
  localCaption: "Paket per jam di Delhi NCR, tarif resmi dalam rupee India. Tol, parkir, pajak masuk negara bagian, biaya malam dan GST dihitung terpisah kecuali disebutkan dalam penawaran.",
  outCaption: "Perjalanan luar kota, tarif per km dalam rupee India. Uang harian sopir, tol, parkir dan pajak negara bagian ditampilkan terpisah dalam penawaran.",
  tempo: "Tempo Traveller (minibus)",
  seatsWord: "kursi",
}

export const idID: InternationalPage = {
  locale: "id-ID",
  code: "id",
  country: "Indonesia",
  short: "Indonesia",
  flag: "🇮🇩",
  lang: "id",
  inlineLinks: true,
  related: ["en-MY", "en-SG", "th-TH", "vi-VN"],
  h1: "Sewa Mobil dengan Sopir di India untuk Wisatawan Indonesia",
  h1Tagline: "Delhi, Agra, Ajmer & Wisata Ziarah",
  metaTitle: "Sewa Mobil dengan Sopir di India – Delhi, Agra, Ajmer | Go India Cab",
  metaDescription:
    "Wisatawan Indonesia di India: sewa mobil dengan sopir dari Bandara Delhi ke Taj Mahal, Jaipur, Ajmer Sharif, Haridwar dan Varanasi. Tarif rupee pasti, sedan mulai ₹11/km.",
  metaDescriptionShort: "Mobil dan sopir pribadi di India Utara untuk wisatawan Indonesia",
  primaryKeyword: "sewa mobil dengan sopir di India",
  secondaryKeywords: ["jemputan bandara Delhi", "Delhi ke Agra", "wisata halal India", "sewa minibus India"],
  intro:
    "Terbang dari Jakarta, Surabaya atau Bali ke Delhi? Pesan mobil dengan sopir dari bandara ke Taj Mahal, Ajmer Sharif atau tempat ziarah di tepi Sungai Gangga, dengan harga yang disepakati sebelum berangkat. Cek tarif di kotak pencarian atau [hubungi kami lewat WhatsApp](" + WA + ").",
  ui: {
    hub: "Wisatawan Internasional",
    relatedServices: "Layanan Terkait",
    moreWays: "Pilihan perjalanan lainnya",
    searchBook: "Cari & Pesan Mobil",
    otherCountries: "Datang dari negara lain?",
    allCountries: "Semua negara",
    faqTitle: "Pertanyaan Umum",
  },
  sections: [
    {
      kind: "intro",
      heading: "Menjelajah India Utara dengan mobil dan sopir pribadi",
      blocks: [
        p("Wisatawan Indonesia datang ke India dengan berbagai tujuan. Banyak keluarga Muslim ingin melihat **Taj Mahal** dan peninggalan Mughal lainnya, berziarah ke **Dargah Khwaja Moinuddin Chishti di Ajmer** atau **Hazrat Nizamuddin di Delhi**. Umat Hindu dari Bali sering datang untuk ziarah ke **Haridwar, Rishikesh dan Varanasi** di tepi Sungai Gangga. Ada pula yang datang untuk urusan bisnis atau sekadar berlibur ke Rajasthan dan pegunungan Himalaya."),
        p("Jarak antar kota di India Utara cukup jauh dan lalu lintasnya padat. Menyewa **mobil dengan sopir profesional** membuat perjalanan lebih nyaman: Anda tidak perlu menyetir sendiri, tidak perlu menawar taksi di setiap kota, dan bisa berhenti kapan saja."),
        p("**Go India Cab** adalah perusahaan taksi yang berbasis di Delhi. Kami menyediakan mobil, sopir dan penawaran harga tertulis. Kami tidak menjual paket tur, tiket pesawat atau hotel; Anda yang menentukan rute dan tempat singgah. Tim kami melayani dalam bahasa Inggris dan Hindi, dan sebagian besar sopir berbicara Hindi serta bahasa Inggris dasar."),
      ],
    },
    {
      kind: "why",
      heading: "Mengapa memilih mobil dengan sopir",
      blocks: [
        ul(
          "**Satu kendaraan untuk seluruh rombongan** – dari sedan untuk 2–3 orang hingga minibus 26 kursi.",
          "**Berhenti untuk salat dan makan** – minta sopir berhenti saat waktu salat atau di restoran yang Anda pilih.",
          "**Harga jelas sejak awal** – km, uang harian sopir, tol dan pajak negara bagian dirinci satu per satu.",
          "**Jemput di bandara** – sopir memantau jadwal penerbangan Anda.",
          "**Barang aman di mobil** selama Anda berkunjung ke benteng, masjid atau kuil.",
          "**Layanan 24 jam** lewat telepon dan WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Jemputan di Bandara Delhi",
      blocks: [
        p("Penerbangan internasional, termasuk dari Indonesia melalui transit, umumnya tiba di **Terminal 3 Bandara Internasional Indira Gandhi (IGI)**. Kirimkan nomor penerbangan, jumlah penumpang dan koper saat memesan."),
        ol(
          "Selesaikan imigrasi dan ambil bagasi.",
          "Sambungkan ke Wi-Fi bandara dan kirim pesan WhatsApp ke nomor sopir yang ada di konfirmasi.",
          "Temui sopir di area penjemputan di luar terminal kedatangan.",
          "Perjalanan ke hotel di pusat Delhi sekitar 30–60 menit, tergantung lalu lintas."
        ),
        p("Waktu India 1 jam 30 menit lebih lambat dari WIB. Ingin langsung ke Agra? Lihat [taksi Bandara Delhi ke Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "city",
      heading: "Destinasi favorit wisatawan Indonesia",
      blocks: [
        h3("Delhi"),
        p("Masjid Jama, Benteng Merah, Makam Humayun, Qutub Minar, Gerbang India dan Dargah Hazrat Nizamuddin. Untuk satu hari penuh, paket per jam paling praktis; lihat [taksi di Delhi](/cab-service-in-delhi)."),
        h3("Agra dan Taj Mahal"),
        p("Sekitar 230 km dari Delhi melalui Yamuna Expressway, 3,5–4,5 jam. **Taj Mahal tutup setiap hari Jumat.** Tiket untuk wisatawan asing ₹1.100 ditambah ₹200 untuk masuk ke makam utama. Baca [panduan sehari ke Agra dari Delhi](/delhi-to-agra-one-day-trip-guide)."),
        h3("Fatehpur Sikri"),
        p("Sekitar 40 km dari Agra di jalan menuju Jaipur. Kompleks ini memiliki Jama Masjid dan makam Syekh Salim Chishti; mudah disinggahi dalam perjalanan Agra–Jaipur."),
        h3("Jaipur dan Ajmer"),
        p("Jaipur terkenal dengan Benteng Amber dan Hawa Mahal. Dari Jaipur, [Ajmer](/delhi-to-ajmer-cab-service) berjarak sekitar 135 km. Dargah Khwaja Moinuddin Chishti adalah salah satu tempat ziarah Muslim terpenting di Asia Selatan, dan Pushkar berada tepat di sebelahnya."),
        h3("Haridwar, Rishikesh dan Varanasi"),
        p("Bagi umat Hindu dari Bali, [Haridwar](/delhi-to-haridwar-cab-service) (sekitar 220 km) dengan upacara Ganga Aarti di Har Ki Pauri, [Rishikesh](/delhi-to-rishikesh-cab) (sekitar 240 km) dan [Varanasi](/delhi-to-varanasi-cab-service) (sekitar 820 km) adalah tujuan utama. Varanasi biasanya ditempuh dengan pesawat lalu menggunakan mobil setempat; lihat [taksi di Varanasi](/popular-routes/cab-service-in-varanasi)."),
        h3("Mathura dan Vrindavan"),
        p("Kota-kota suci Krishna ini sekitar 160–180 km dari Delhi dan mudah digabung dengan Agra; lihat [Delhi ke Vrindavan](/delhi-to-vrindavan-cab-service)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Rute, jarak dan waktu tempuh",
      blocks: [
        table(
          ["Rute", "Perkiraan jarak", "Waktu tempuh", "Catatan"],
          [
            ["Delhi → Agra", "230 km", "3,5–4,5 jam", "Yamuna Expressway; Taj tutup hari Jumat"],
            ["Agra → Jaipur via Fatehpur Sikri", "240 km", "5–6 jam", "Singgah di Fatehpur Sikri"],
            ["Jaipur → Ajmer", "135 km", "2,5–3 jam", "Ramai pada hari Kamis dan saat Urs"],
            ["Jaipur → Delhi", "280 km", "5–6 jam", "Bisa langsung ke bandara"],
            ["Delhi → Haridwar", "220 km", "5–6 jam", "Upacara Aarti saat matahari terbenam"],
          ],
          "Jarak bersifat perkiraan dan bergantung pada titik jemput dan tujuan."
        ),
        outstationRates(ID_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Contoh rencana perjalanan",
      blocks: [
        h3("6 hari: Segitiga Emas dan Ajmer (wisata Muslim)"),
        ol(
          "Hari 1 – Tiba di Delhi, sore ke Dargah Hazrat Nizamuddin.",
          "Hari 2 – Wisata Delhi: Masjid Jama, Benteng Merah, Makam Humayun. Rencanakan Jumat di Delhi karena Taj Mahal tutup.",
          "Hari 3 – Delhi ke Agra, Taj Mahal dan Benteng Agra.",
          "Hari 4 – Fatehpur Sikri, lanjut ke Jaipur.",
          "Hari 5 – Ajmer Sharif dan Pushkar, kembali ke Jaipur.",
          "Hari 6 – Kembali ke Delhi atau langsung ke bandara."
        ),
        h3("5 hari: Ziarah Sungai Gangga (umat Hindu Bali)"),
        ol(
          "Hari 1 – Tiba di Delhi.",
          "Hari 2 – Delhi ke Haridwar, Ganga Aarti di Har Ki Pauri.",
          "Hari 3 – Rishikesh: Ram Jhula, Laxman Jhula, ashram.",
          "Hari 4 – Kembali ke Delhi, singgah di Akshardham.",
          "Hari 5 – Terbang ke Varanasi atau pulang."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Tips wisata halal dan ziarah",
      blocks: [
        ul(
          "**Makanan halal:** kawasan sekitar Masjid Jama dan Nizamuddin di Delhi terkenal dengan masakan Mughlai. Di jalan tol, minta sopir mencari dhaba milik Muslim atau pilih restoran vegetarian yang ada di mana-mana.",
          "**Waktu salat:** sopir bisa berhenti di masjid atau tempat yang layak untuk salat; sampaikan sebelum berangkat.",
          "**Hari Jumat:** Taj Mahal tutup, tetapi Jumat cocok untuk salat Jumat di Masjid Jama Delhi.",
          "**Ajmer:** lorong menuju dargah sempit dan ramai; mobil berhenti sedekat yang diizinkan dan menunggu di parkiran terdekat.",
          "**Pakaian:** di dargah, masjid dan kuil, berpakaian sopan dan lepas alas kaki; perempuan mungkin diminta menutup kepala.",
          "**Upacara di Gangga:** jika ingin melakukan upacara untuk leluhur di Haridwar atau Varanasi, atur pendeta melalui kuil atau kenalan terpercaya sebelumnya."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Liburan ke pegunungan: Shimla, Manali dan Kashmir",
      blocks: [
        p("Banyak keluarga Indonesia ingin melihat salju atau udara sejuk pegunungan Himalaya. Dari Delhi, [Shimla](/delhi-to-shimla-cab-service) berjarak sekitar 350 km dan [Manali](/delhi-to-manali-cab-service) sekitar 540 km. Keduanya membutuhkan satu hari penuh di jalan, dengan jalan berkelok setelah memasuki wilayah pegunungan. Rencanakan minimal empat sampai lima hari untuk perjalanan ini."),
        ul(
          "**Salju:** biasanya turun di Shimla dan Manali antara Desember dan Februari, tetapi tidak bisa dipastikan setiap tahun.",
          "**Musim semi dan awal musim panas (Maret–Juni):** cuaca paling nyaman untuk keluarga, jalan umumnya terbuka.",
          "**Musim hujan (Juli–September):** risiko longsor di jalan pegunungan; rencana bisa berubah.",
          "**Kendaraan:** Innova Crysta paling nyaman dan stabil di jalan berkelok.",
          "**Mabuk perjalanan:** bawa obat antimabuk untuk anak-anak dan minta sopir berhenti jika ada yang tidak enak badan."
        ),
        p("Untuk Kashmir, sebagian besar wisatawan terbang dari Delhi ke Srinagar dan menggunakan kendaraan setempat. Kami melayani perjalanan dari Delhi, termasuk antar ke bandara."),
      ],
    },
    {
      kind: "other",
      heading: "Bepergian dengan anak-anak dan orang tua",
      blocks: [
        p("Mobil dengan sopir adalah cara paling nyaman untuk menjelajahi India Utara bersama anak kecil atau orang tua. Anda bisa berhenti kapan saja, air minum dan camilan selalu dekat, dan barang tetap terkunci di mobil saat Anda berkunjung ke benteng. Beberapa tips:"),
        ul(
          "Pilih Ertiga atau Innova Crysta yang lebih mudah dinaiki orang tua dibanding sedan yang rendah.",
          "Jangan menempuh lebih dari 6–7 jam perjalanan per hari dan istirahat setiap 2–3 jam.",
          "Simpan obat-obatan, air dan camilan di tas kecil di dalam mobil, bukan di bagasi.",
          "Kursi anak tidak tersedia secara standar di taksi India; bawa booster portabel jika perlu dan sebutkan saat memesan.",
          "Di Taj Mahal dan Benteng Amber ada jalan kaki cukup jauh; bawa kursi roda lipat untuk orang tua jika diperlukan."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Belanja oleh-oleh",
      blocks: [
        p("Delhi, Agra dan Jaipur adalah tempat yang baik untuk membeli oleh-oleh: syal pashmina, kain katun cetak tangan, rempah dan teh, kerajinan marmer dari Agra, serta perhiasan perak dan batu permata dari Jaipur. Di pasar, harga bisa ditawar; toko pemerintah dengan harga pas lebih praktis jika Anda tidak suka menawar. Belanjaan tetap aman di mobil di antara tempat singgah."),
        p("Jika Anda tidak ingin mampir ke toko tertentu, cukup beri tahu sopir. Anda yang menentukan di mana mobil berhenti. Untuk perjalanan pulang dengan banyak barang, pilih kendaraan satu ukuran lebih besar saat memesan antar ke bandara."),
      ],
    },
    {
      kind: "other",
      heading: "Perjalanan bisnis di Delhi NCR",
      blocks: [
        p("Pelaku usaha dari Indonesia sering berkunjung ke pameran dagang, pabrik dan kantor di Gurgaon, Noida dan Greater Noida. Paket per jam 8 jam/80 km atau 10 jam/100 km memungkinkan mobil menunggu di antara beberapa pertemuan, sehingga Anda tidak perlu memesan taksi berulang kali. Lihat [taksi di Gurgaon](/taxi-service-in-gurgaon) dan [taksi di Noida](/popular-routes/cab-service-in-noida) untuk informasi wilayah tersebut."),
      ],
    },
    {
      kind: "other",
      heading: "Memilih kendaraan",
      blocks: [
        ul(
          "**Sedan (Dzire, Etios):** 2–3 orang dewasa dengan 2 koper besar. Paling hemat.",
          "**Ertiga atau Carens:** hingga 6 orang, atau 4 orang dengan banyak barang. Pilihan populer untuk keluarga.",
          "**Innova Crysta:** paling nyaman untuk perjalanan jauh dan orang tua; lihat [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9–26 kursi untuk rombongan pengajian, kelompok ziarah atau keluarga besar; lihat [sewa Tempo Traveller](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("Untuk rombongan lebih dari 26 orang, gunakan dua kendaraan atau [bus](/bus-rental-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Harga dan pembayaran",
      blocks: [
        p("Semua tarif dalam **rupee India (₹)**. Jika membayar dengan kartu, bank Anda mengonversi ke rupiah sesuai kursnya."),
        localRates(ID_RATES),
        p("**Termasuk:** mobil, bahan bakar, sopir dan km sesuai penawaran. **Terpisah:** uang harian sopir untuk perjalanan beberapa hari, tol, parkir, pajak masuk negara bagian, biaya malam dan GST, kecuali disebutkan. Contoh biaya tol ada di halaman [tol Delhi–Agra](/delhi-to-agra-toll-charges)."),
        p("Bayar uang muka di halaman pemesanan; sisanya dibayar sesuai konfirmasi. Halaman pemesanan menampilkan metode pembayaran yang tersedia. Jika kartu Anda ditolak, hubungi kami lewat [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Informasi praktis",
      blocks: [
        ul(
          "**Visa:** pemegang paspor Indonesia memerlukan visa India. Ajukan e-Visa hanya melalui situs resmi indianvisaonline.gov.in dan periksa aturan terbaru sebelum membeli tiket.",
          "**Cuaca:** Oktober–Maret paling nyaman. Desember–Januari sangat dingin bagi orang Indonesia, malam bisa di bawah 8°C dan pagi berkabut; bawa jaket. April–Juni sangat panas, sering di atas 40°C.",
          "**Ramadan:** perjalanan siang hari tidak masalah; beri tahu sopir jika ingin berhenti untuk berbuka.",
          "**Kartu SIM:** dibeli di gerai resmi dengan paspor dan visa.",
          "**Uang tunai:** bawa rupee untuk pembelian kecil; tidak semua toko menerima kartu asing."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Jalan dan keselamatan",
      blocks: [
        p("Yamuna Expressway menuju Agra lebar dan mulus, sedangkan jalan nasional ke Jaipur padat truk. Di luar jalan tol, rata-rata kecepatan termasuk istirahat sekitar 50–60 km/jam. Sopir kami rutin melewati rute-rute ini. Sabuk pengaman tersedia di kursi depan dan belakang, dan Anda bisa meminta sopir melambat atau beristirahat kapan saja. Sebaiknya hindari perjalanan malam di jalan raya karena banyak truk, penerangan minim dan kabut di musim dingin."),
      ],
    },
    {
      kind: "other",
      heading: "Cara memesan",
      blocks: [
        ol(
          "Masukkan titik jemput (bandara atau hotel), tujuan dan tanggal di kotak pencarian di atas, atau kirim rencana perjalanan lewat WhatsApp.",
          "Pilih kendaraan dan periksa rincian tarif.",
          "Konfirmasi dengan uang muka di halaman pemesanan.",
          "Terima nama sopir, nomor telepon dan nomor kendaraan sebelum perjalanan."
        ),
        p("Informasi lebih lanjut ada di [halaman wisatawan internasional](/international-cab-service). Bepergian bersama teman dari Malaysia? Lihat [halaman Malaysia](/en-MY/private-car-with-driver-delhi-india)."),
      ],
    },
    {
      kind: "book",
      heading: "Pesan mobil dengan sopir di India",
      blocks: [
        p("Kirimkan tanggal perjalanan dan tempat yang ingin dikunjungi. Kami membalas dengan penawaran tertulis dalam rupee, pilihan kendaraan dan rencana penjemputan."),
      ],
    },
  ],
  faqs: [
    { question: "Berapa biaya sewa mobil dengan sopir di India?", answer: "Perjalanan luar kota: sedan ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km. Satu hari di Delhi (8 jam, 80 km) mulai ₹2.000 untuk sedan. Tol, parkir dan pajak ditampilkan terpisah." },
    { question: "Apakah Taj Mahal buka hari Jumat?", answer: "Tidak. Taj Mahal tutup untuk pengunjung setiap hari Jumat." },
    { question: "Bisakah sopir berhenti untuk salat?", answer: "Bisa. Sampaikan kepada sopir kapan Anda ingin berhenti untuk salat atau makan, dan ia akan merencanakannya di sepanjang rute." },
    { question: "Berapa jarak Jaipur ke Ajmer?", answer: "Sekitar 135 km, biasanya 2,5–3 jam dengan mobil." },
    { question: "Apakah sopir bisa berbahasa Indonesia?", answer: "Tidak. Sopir berbicara Hindi dan bahasa Inggris dasar. Tim kami melayani dalam bahasa Inggris dan Hindi." },
    { question: "Kendaraan apa untuk rombongan 15 orang?", answer: "Tempo Traveller 16 kursi, sehingga semua anggota rombongan dan barangnya bisa berangkat bersama." },
    { question: "Bisakah membayar dalam rupiah?", answer: "Tarif dalam rupee India. Jika membayar dengan kartu, bank Anda yang mengonversi ke rupiah." },
    { question: "Berapa selisih waktu Indonesia dan India?", answer: "India 1 jam 30 menit lebih lambat dari WIB, 2 jam 30 menit lebih lambat dari WITA." },
    { question: "Apakah perlu visa ke India?", answer: "Ya. Ajukan e-Visa melalui situs resmi indianvisaonline.gov.in dan periksa aturan terbaru sebelum berangkat." },
  ],
}
