import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, WA } from "./helpers"
import { fleetTable } from "./fleet"

// ₹1 = Rp197.19 (open.er-api.com, 30 December 2026), rounded to the nearest thousand rupiah.
const dots = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")
const rp = (rupees: number) => "Rp" + dots(Math.round((rupees * 197.19) / 1000) * 1000)
const both = (rupees: number) => "₹" + dots(rupees) + " (" + rp(rupees) + ")"
// Fee table: indianvisaonline.gov.in/evisa/images/Etourist_fee_final.pdf (Indonesia: 0 for 30 days, 1 year and 5 years), read 30 December 2026.
const FEES = "https://indianvisaonline.gov.in/evisa/images/Etourist_fee_final.pdf"
const EVISA = "https://indianvisaonline.gov.in/evisa/tvoa.html"

export const idID: InternationalPage = {
  locale: "id-ID",
  code: "id",
  country: "Indonesia",
  short: "Indonesia",
  flag: "🇮🇩",
  lang: "id",
  inlineLinks: true,
  related: ["en-MY", "en-SG", "th-TH", "vi-VN"],
  h1: "Sewa Mobil di India 2027",
  h1Tagline: "Taksi Delhi dengan Sopir",
  h1Stacked: true,
  metaTitle: "Sewa Mobil di India 2027 dengan Sopir: Harga Taksi Delhi",
  metaDescription:
    "Sewa mobil di India 2027 dengan sopir: taksi Bandara Delhi ke Agra, Taj Mahal, Jaipur dan Ajmer. Sedan mulai ₹3.250 per hari, minibus 9–26 kursi.",
  metaDescriptionShort: "Taksi dan sewa mobil dengan sopir di India Utara untuk wisatawan Indonesia",
  primaryKeyword: "sewa mobil di india",
  secondaryKeywords: ["taksi di India", "taksi Bandara Delhi", "Delhi ke Agra", "new delhi ke taj mahal", "harga taksi di india", "transportasi di india"],
  intro:
    "**Sewa mobil di India** dengan sopir mulai " + rp(3250) + " per hari untuk satu sedan di tahun 2027, atau " + rp(2000) + " untuk keliling Delhi 8 jam. Kami adalah perusahaan **taksi di Delhi**: sopir menjemput di bandara lalu mengantar ke Agra, Taj Mahal, Jaipur atau Ajmer dengan harga yang disepakati sebelum berangkat. Cek tarif di kotak pencarian atau [hubungi kami lewat WhatsApp](" + WA + ").",
  ui: {
    hub: "Wisatawan Internasional",
    relatedServices: "Layanan Terkait",
    moreWays: "Pilihan perjalanan lainnya",
    searchBook: "Cari & Pesan Taksi",
    otherCountries: "Datang dari negara lain?",
    allCountries: "Semua negara",
    faqTitle: "Pertanyaan Umum",
  },
  sections: [
    {
      kind: "intro",
      heading: "Layanan taksi dan sewa mobil dengan sopir di India",
      blocks: [
        p("**Go India Cab** adalah perusahaan taksi yang berkantor di Delhi. Anda menyewa satu mobil utuh beserta sopirnya, bukan membeli kursi. Tidak ada penumpang lain, dan mobil yang sama menemani Anda sejak keluar bandara sampai kembali ke terminal keberangkatan."),
        p("Yang bisa Anda pesan dari Indonesia:"),
        ul(
          "**Taksi bandara** dari Terminal 3 Delhi ke hotel atau langsung ke luar kota.",
          "**Taksi harian di Delhi** selama 8 atau 10 jam, mobil menunggu di setiap tempat.",
          "**Taksi luar kota** ke Agra, Jaipur, Ajmer, Haridwar, Rishikesh, Varanasi, Shimla dan Manali.",
          "**Sewa mobil beberapa hari** untuk keluarga yang berpindah kota.",
          "**Minibus 9–26 kursi** untuk rombongan pengajian, tirtayatra atau keluarga besar."
        ),
        p("Kami tidak menjual paket tur, tiket pesawat atau kamar hotel. Anda menentukan rute dan tempat singgah, kami mengurus kendaraan dan sopir. Tim kantor menjawab dalam bahasa Inggris dan Hindi, sedangkan sebagian besar sopir berbicara Hindi dan bahasa Inggris dasar. Aplikasi penerjemah di ponsel sudah cukup untuk percakapan sehari-hari."),
      ],
    },
    {
      kind: "other",
      heading: "Harga sewa mobil di India 2027: per hari, 5 hari dan 7 hari",
      blocks: [
        p("Harga di bawah berlaku untuk **satu mobil**, bukan per orang. Cari jumlah penumpang Anda, lalu lihat kolom lama perjalanan."),
        fleetTable("id", [5, 7], "Dihitung 250 km per hari ditambah uang harian sopir ₹500. Kurs ₹1 = Rp197 (30 Desember 2026). Sudah termasuk mobil, bahan bakar dan sopir. Tol, parkir, pajak negara bagian dan GST ditagih terpisah."),
        p("Contoh hitungan: empat orang memakai Ertiga selama lima hari membayar " + rp(20000) + " untuk satu mobil, atau sekitar " + rp(5000) + " per orang. Rombongan sepuluh orang dengan minibus 12 kursi membayar " + rp(30000) + ", jadi sekitar " + rp(3000) + " per orang."),
        p("Jika suatu hari jaraknya melebihi 250 km, kelebihannya dikalikan tarif per km di kolom ketiga. Tidak ada rumus lain. Tagihan resmi memakai **rupee India**, sehingga angka rupiah bisa sedikit berubah mengikuti kurs pada hari Anda membayar."),
      ],
    },
    {
      kind: "other",
      heading: "Harga taksi di Delhi per hari: 8 jam dan 10 jam",
      blocks: [
        p("Kalau hanya berkeliling Delhi, jangan pakai tarif luar kota. Paket per jam lebih murah karena mobil tidak menempuh jarak jauh."),
        table(
          ["Kendaraan", "8 jam / 80 km", "10 jam / 100 km", "Km tambahan"],
          [
            ["Sedan (Dzire, Etios)", both(2000), both(2400), "₹12"],
            ["Maruti Ertiga", both(2500), both(3000), "₹15"],
            ["Toyota Innova Crysta", both(3500), both(4000), "₹20"],
            ["Tempo Traveller 12 kursi", both(5500), both(6000), "₹25"],
            ["Tempo Traveller 16 kursi", both(6000), both(6800), "₹28"],
          ],
          "Harga satu kendaraan di Delhi NCR. Tol, parkir, pajak, biaya malam dan GST terpisah kecuali tertulis di penawaran."
        ),
        p("Delapan jam cukup untuk Masjid Jama, Makam Humayun, Gerbang India dan satu pasar. Pilih sepuluh jam bila ingin menambah Qutub Minar yang letaknya di selatan kota. Rincian wilayah layanan ada di halaman [taksi di Delhi](/cab-service-in-delhi)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Taksi dari Delhi ke Agra, Jaipur, Ajmer dan kota lain",
      blocks: [
        p("Ini rute yang paling sering ditanyakan, dengan harga sedan untuk satu mobil. Untuk Ertiga, Innova atau minibus, kirim tanggalnya dan kami hitungkan."),
        table(
          ["Rute taksi", "Jarak dan waktu", "Jenis perjalanan", "Harga sedan"],
          [
            ["Delhi – Agra (Taj Mahal)", "230 km, 3,5–4,5 jam", "Pulang pergi 1 hari", both(6048)],
            ["Delhi – Agra (Taj Mahal)", "230 km, 3,5–4,5 jam", "2 hari 1 malam", both(6500)],
            ["Delhi – Agra – Jaipur", "sekitar 750 km", "5 hari", both(16250)],
            ["Delhi – Agra – Jaipur – Ajmer", "sekitar 1.020 km", "6 hari", both(19500)],
            ["Delhi – Shimla", "350 km, 8–9 jam", "Pulang pergi, mulai", both(7700)],
            ["Delhi – Manali", "540 km, 12–14 jam", "Pulang pergi, mulai", both(11900)],
            ["Delhi – Varanasi", "sekitar 810 km, 12–14 jam", "Sekali jalan", both(15605)],
          ],
          "Jarak dan waktu adalah perkiraan. Tol, parkir dan pajak negara bagian terpisah; hari menginap tambahan dihitung sendiri."
        ),
        p("Baca detail tiap rute (bahasa Inggris): [Delhi ke Ajmer](/delhi-to-ajmer-cab-service), [Delhi ke Jaipur](/delhi-to-jaipur-cab), [Delhi ke Varanasi](/delhi-to-varanasi-cab-service), [Delhi ke Shimla](/delhi-to-shimla-cab) dan [Delhi ke Manali](/delhi-to-manali-cab)."),
      ],
    },
    {
      kind: "airport",
      heading: "Taksi Bandara Delhi untuk penerbangan dari Indonesia",
      blocks: [
        p("Dari Jakarta, Surabaya atau Medan, kebanyakan penumpang transit dulu, misalnya di Singapura, Kuala Lumpur atau Mumbai. Penerbangan internasional umumnya mendarat di **Terminal 3 Bandara Indira Gandhi (DEL)**. Jika Anda transit di kota India lain, imigrasi dilakukan di sana dan terminal kedatangan di Delhi bisa berbeda. Karena itu, kirimkan nomor penerbangan **terakhir** Anda."),
        ol(
          "Selesaikan imigrasi, ambil bagasi, lalu sambungkan ponsel ke Wi-Fi atau roaming.",
          "Kirim pesan WhatsApp ke sopir. Nomornya ada di konfirmasi.",
          "Temui sopir di area penjemputan di luar terminal kedatangan.",
          "Cocokkan nama sopir dan nomor polisi mobil sebelum naik.",
          "Perjalanan ke pusat kota Delhi memakan 30–60 menit, tergantung kemacetan."
        ),
        p("Mendarat pagi? Anda bisa langsung berangkat dengan [taksi Bandara Delhi ke Agra](/delhi-airport-to-agra-taxi) dan tidur di dekat Taj Mahal malam itu. Mendarat setelah pukul 20.00 sebaiknya menginap dulu di sekitar bandara, karena jalan raya antarkota pada malam hari penuh truk dan minim lampu."),
        p("Abaikan orang di pintu keluar yang mengatakan mobil Anda batal atau hotel Anda tutup. Telepon nomor di konfirmasi dan tunggu jawabannya."),
      ],
    },
    {
      kind: "city",
      heading: "Taksi New Delhi ke Taj Mahal: jadwal, tiket dan hari tutup",
      blocks: [
        p("Pertanyaan paling umum dari Indonesia adalah berapa jarak New Delhi ke Taj Mahal. Jawabannya sekitar **230 km**, atau 3,5–4,5 jam lewat jalan tol Yamuna Expressway yang lebar dan mulus. Pulang pergi dalam sehari bisa dilakukan, tetapi berangkatlah sebelum pukul 06.00."),
        ul(
          "**Hari tutup:** Taj Mahal tutup setiap hari Jumat. Jadikan Jumat hari untuk Delhi.",
          "**Tiket:** wisatawan Indonesia membayar tarif asing ₹1.100, ditambah ₹200 untuk masuk ke bangunan makam. Totalnya " + both(1300) + ".",
          "**Anak di bawah 15 tahun** tidak membayar tiket masuk; bawa paspornya.",
          "**Jam terbaik:** saat gerbang dibuka sekitar matahari terbit, sebelum panas dan rombongan datang.",
          "**Turun dari mobil:** kendaraan berbahan bakar berhenti di area parkir, lalu Anda berjalan kaki atau naik kendaraan listrik ke gerbang."
        ),
        p("Apakah Taj Mahal itu masjid? Bukan. Bangunan utamanya adalah **makam** Mumtaz Mahal yang dibangun Kaisar Shah Jahan pada abad ke-17. Masjidnya berupa bangunan batu pasir merah di sisi barat, dan tetap dipakai untuk salat Jumat."),
        p("Setelah Taj Mahal, sopir dapat mengantar ke Benteng Agra, lalu ke taman Mehtab Bagh di seberang sungai untuk melihat matahari terbenam. Jadwal per jam ada di [panduan sehari ke Agra dari Delhi](/delhi-to-agra-one-day-trip-guide)."),
      ],
    },
    {
      kind: "other",
      heading: "Taksi ke Jaipur dan Rajasthan: benteng, pasar dan gurun",
      blocks: [
        p("**Jaipur**, kota merah muda, berjarak sekitar 280 km dari Delhi atau 5–6 jam dengan taksi. Kalau datang dari Agra, jaraknya sekitar 240 km dan Fatehpur Sikri ada di tengah jalan. Karena itu hampir semua tamu kami memilih jalur melingkar, bukan bolak-balik lewat Delhi."),
        ul(
          "**Benteng Amber:** datang pukul 08.00. Mobil biasa berhenti di bawah bukit, dan jip setempat mengantar ke atas dengan biaya terpisah.",
          "**Hawa Mahal:** paling bagus difoto pagi hari dari seberang jalan. Sopir menurunkan Anda dan berputar, karena tidak ada tempat parkir di depannya.",
          "**Jodhpur dan Udaipur:** masing-masing menambah sekitar 5–7 jam perjalanan dari Jaipur. Sediakan minimal delapan hari.",
          "**Jaisalmer:** gurun pasir dan unta, tetapi hampir 800 km dari Delhi. Hanya cocok bila Anda punya sepuluh hari atau lebih."
        ),
        p("Untuk Rajasthan yang lebih panjang, sewa harian lebih adil daripada harga per rute, sebab jarak hari yang pendek menutup jarak hari yang panjang. Tarif satu arah dan pulang pergi dari Delhi bisa dibaca di halaman [taksi Delhi ke Jaipur](/delhi-to-jaipur-cab)."),
      ],
    },
    {
      kind: "other",
      heading: "Seperti apa satu hari bersama sopir taksi di India",
      blocks: [
        p("Malam sebelumnya Anda menyepakati jam berangkat lewat WhatsApp. Pagi harinya mobil sudah menunggu di depan hotel dan sopir membantu mengangkat koper. Selama perjalanan Anda bebas meminta berhenti untuk foto, toilet, teh susu panas atau salat."),
        p("Di tempat wisata, sopir menurunkan Anda di titik terdekat yang diizinkan, lalu menunggu di area parkir. Telepon ia sekitar sepuluh menit sebelum Anda selesai, supaya mobil sudah di jalan ketika Anda keluar gerbang. Simpan foto pelat nomor, karena puluhan mobil putih di parkiran terlihat sama."),
        p("Sopir **bukan pemandu wisata**. Ia tidak masuk ke monumen dan tidak menjelaskan sejarahnya. Kalau ingin mendengar kisah Taj Mahal, sewalah pemandu berlisensi hanya untuk dua jam di sana. Pemandu berbahasa Indonesia sangat jarang, jadi biasanya pilihannya bahasa Inggris."),
        p("Hari kerja yang wajar sekitar sepuluh sampai dua belas jam termasuk waktu tunggu. Sopir yang tidur cukup mengemudi lebih aman, jadi hindari makan malam jauh dari hotel bila besok berangkat subuh."),
      ],
    },
    {
      kind: "other",
      heading: "Memilih mobil: sedan, Ertiga, Innova atau minibus",
      blocks: [
        p("Hitung koper dulu, baru hitung orang. Bagasi mobil di India sering lebih kecil daripada bayangan kita, karena banyak taksi memakai tabung gas CNG di belakang."),
        ul(
          "**Sedan (Dzire, Etios):** 2–3 orang dewasa dengan dua koper besar. Pilihan paling hemat.",
          "**Ertiga atau Carens:** 4 orang dengan koper. Enam orang masih muat bila hanya membawa tas kecil.",
          "**Innova Crysta:** 4–5 orang. Mobil yang sudah akrab bagi orang Indonesia, dengan kursi tinggi dan kabin tenang untuk perjalanan jauh. Lihat [Innova Crysta ke Agra](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller 9–12 kursi:** 6–10 orang. Bentuknya mirip Hiace, dengan lorong di tengah.",
          "**Tempo Traveller 16–26 kursi:** 11–24 orang. Lihat [sewa Tempo Traveller di Delhi](/tempo-traveller-on-rent-in-delhi)."
        ),
        p("Ragu antara dua ukuran? Ambil yang lebih besar. Selisih sedan dan Ertiga hanya sekitar " + rp(750) + " per hari untuk satu mobil, sementara oleh-oleh selalu bertambah di hari terakhir. Untuk rombongan lebih dari 26 orang, gunakan dua kendaraan atau [bus](/bus-rental-in-delhi)."),
      ],
    },
    {
      kind: "why",
      heading: "Taksi online, kereta atau sewa mobil dengan sopir di India",
      blocks: [
        p("Transportasi di India banyak pilihannya, dan tidak semuanya cocok untuk setiap perjalanan. Kami jujur saja soal kapan Anda **tidak** perlu menyewa mobil."),
        ul(
          "**Taksi online** praktis untuk satu perjalanan pendek di dalam kota. Untuk itu Anda perlu nomor ponsel aktif, dan tarifnya naik saat jam sibuk.",
          "**Metro Delhi** murah dan bebas macet, bagus untuk satu atau dua orang tanpa koper.",
          "**Kereta cepat ke Agra** sekitar 2 jam. Cocok bila tiket sudah di tangan, tetapi Anda tetap butuh kendaraan di Agra, dan kabut Januari sering membuat kereta terlambat.",
          "**Pesawat** lebih masuk akal untuk Varanasi atau Srinagar bila waktu Anda sempit.",
          "**Sewa mobil dengan sopir** unggul untuk keluarga, orang tua, rombongan, dan perjalanan lebih dari satu kota dengan koper."
        ),
        p("Bagaimana dengan menyetir sendiri? India memakai lajur kiri seperti Indonesia, tetapi klakson, sapi di jalan dan truk yang melawan arah membuatnya melelahkan. Biaya sopir sudah ada di dalam harga, jadi hampir tidak ada penghematan dengan menyetir sendiri."),
      ],
    },
    {
      kind: "other",
      heading: "Taksi untuk wisata Muslim: Masjid Jama, Nizamuddin dan Ajmer",
      blocks: [
        p("Banyak keluarga Indonesia menggabungkan Taj Mahal dengan ziarah. Rute ini berjalan paling lancar dengan satu mobil, karena masjid, dargah dan restoran halal letaknya berjauhan."),
        ul(
          "**Masjid Jama, Delhi Lama:** masjid besar peninggalan Shah Jahan. Mobil berhenti di jalan utama, lalu Anda berjalan sekitar 10 menit atau naik becak. Kawasan sekitarnya terkenal dengan kebab dan biryani halal.",
          "**Dargah Hazrat Nizamuddin:** paling ramai Kamis malam, saat lantunan qawwali. Gangnya sempit, jadi titipkan tas di mobil.",
          "**Fatehpur Sikri:** ada Jama Masjid dan makam Syekh Salim Chishti, sekitar 40 km dari Agra, tepat di jalur taksi menuju Jaipur.",
          "**Ajmer Sharif:** makam Khwaja Moinuddin Chishti, sekitar 135 km dari Jaipur atau 2,5–3 jam. Sopir menunggu di area parkir terdekat yang diizinkan."
        ),
        p("**Waktu salat:** sampaikan sejak pagi agar sopir merencanakan tempat berhenti. Di jalan tol, area istirahat besar punya toilet dan tempat wudu yang layak, tetapi musala tidak selalu ada, jadi bawalah sajadah lipat. **Makanan:** tanyakan sertifikat atau pemilik restoran sebelum memesan daging. Bila ragu, menu vegetarian tersedia hampir di mana saja."),
        p("Perempuan sebaiknya membawa kerudung, dan semua pengunjung melepas alas kaki di dalam dargah. Tarif taksi ke Ajmer dalam bahasa Inggris ada di halaman [Delhi ke Ajmer Sharif](/delhi-to-ajmer-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Taksi untuk tirtayatra: Haridwar, Rishikesh dan Varanasi",
      blocks: [
        p("Umat Hindu dari Bali biasanya datang berkelompok, membawa sarana upacara dan ingin tiba di tepi **Sungai Gangga** sebelum matahari terbenam. Haridwar adalah titik terdekat dari Delhi."),
        ol(
          "**Hari 1:** taksi dari Bandara Delhi ke hotel, istirahat.",
          "**Hari 2:** berangkat pukul 06.00 ke [Haridwar](/delhi-to-haridwar-cab-service), sekitar 220 km. Sore mengikuti Ganga Aarti di Har Ki Pauri.",
          "**Hari 3:** [Rishikesh](/delhi-to-rishikesh-cab), sekitar 25 km dari Haridwar. Mengunjungi ashram dan jembatan di atas Gangga.",
          "**Hari 4:** kembali ke Delhi, singgah di kuil Akshardham.",
          "**Hari 5:** terbang ke Varanasi atau pulang ke Indonesia."
        ),
        p("Untuk kelompok 8–10 orang, minibus 12 kursi menyisakan tempat bagi banten, kain dan air suci. Kemas cairan dengan rapat, karena maskapai membatasinya di kabin."),
        p("**Varanasi** berjarak sekitar 810 km dari Delhi. Kalau hanya ingin ke sana, terbang lebih ringan. Kalau ingin singgah di Ayodhya atau Lucknow, taksi dua hari lebih berguna. Lihat juga [taksi di Varanasi](/popular-routes/cab-service-in-varanasi). Pendeta untuk upacara leluhur sebaiknya diatur melalui kuil atau kenalan tepercaya sebelum berangkat, karena kami hanya menyediakan kendaraan."),
      ],
    },
    {
      kind: "other",
      heading: "Contoh perjalanan 6 hari dengan taksi: Delhi, Agra, Jaipur, Ajmer",
      blocks: [
        table(
          ["Hari", "Rute dengan mobil", "Yang dikunjungi", "Menginap"],
          [
            ["1", "Bandara – Delhi", "Dargah Nizamuddin sore hari", "Delhi"],
            ["2 (Jumat)", "Dalam kota Delhi", "Makam Humayun, salat Jumat di Masjid Jama, Benteng Merah", "Delhi"],
            ["3", "Delhi – Agra, 230 km", "Benteng Agra, Taj Mahal sore hari", "Agra"],
            ["4", "Agra – Jaipur, 240 km", "Fatehpur Sikri di tengah jalan", "Jaipur"],
            ["5", "Jaipur – Ajmer pulang pergi, 270 km", "Ajmer Sharif, danau Pushkar", "Jaipur"],
            ["6", "Jaipur – Bandara Delhi, 280 km", "Hawa Mahal pagi hari", "Terbang pulang"],
          ],
          "Mulailah hari Kamis agar Jumat jatuh di Delhi. Penerbangan pulang pada hari ke-6 sebaiknya setelah pukul 22.00."
        ),
        p("Harga mobil untuk enam hari: sedan " + rp(19500) + ", Ertiga " + rp(24000) + ", Innova Crysta " + rp(27000) + " dan minibus 12 kursi " + rp(36000) + ", semuanya untuk satu kendaraan. Jarak antarkotanya sekitar 1.020 km. Ditambah keliling kota pun masih di bawah 1.500 km yang sudah dihitung dalam tarif enam hari."),
        p("Hanya punya lima hari? Lewati Ajmer dan pulang dari Jaipur. Punya delapan hari? Tambahkan dua malam di Udaipur atau di pegunungan, tetapi jangan keduanya sekaligus."),
      ],
    },
    {
      kind: "other",
      heading: "Melihat salju dengan taksi dari Delhi: Shimla dan Manali",
      blocks: [
        p("Wisata India yang bersalju tidak harus ke Kashmir. Dari Delhi, mobil bisa langsung menuju [Shimla](/delhi-to-shimla-cab) sekitar 350 km dan [Manali](/delhi-to-manali-cab) sekitar 540 km. Keduanya menghabiskan satu hari penuh di jalan, sehingga siapkan minimal empat sampai lima hari."),
        ul(
          "**Peluang salju:** akhir Desember sampai Februari, tetapi tidak dijamin setiap tahun. Di sekitar Manali, salju bertahan lebih lama di tempat yang lebih tinggi.",
          "**Mobil yang cocok:** Innova Crysta, karena stabil di tikungan dan lega untuk jaket tebal.",
          "**Kendaraan setempat:** di beberapa titik bersalju Anda harus pindah ke mobil 4x4 lokal dengan biaya sendiri.",
          "**Musim hujan Juli–September:** hindari jalan gunung karena longsor.",
          "**Mabuk perjalanan:** duduk di kursi depan dan minum obat sebelum tanjakan, bukan sesudahnya."
        ),
        p("**Bagaimana dengan Kashmir?** Kebanyakan wisatawan terbang dari Delhi ke Srinagar dan memakai mobil setempat di lembah. Beberapa pemerintah asing mengeluarkan peringatan perjalanan untuk wilayah ini, jadi periksa imbauan Kementerian Luar Negeri RI dan syarat asuransi sebelum membeli tiket. Kami bisa menangani perjalanan di Delhi dan antar ke bandara. Informasi jalan daratnya ada di halaman [Delhi ke Srinagar](/delhi-to-srinagar-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Kapan sebaiknya menyewa mobil di India tahun 2027",
      blocks: [
        p("Tarif per km kami sama sepanjang tahun. Yang berubah adalah cuaca, kemacetan dan ketersediaan mobil besar."),
        table(
          ["Waktu 2027", "Kondisi di India Utara", "Saran perjalanan dengan mobil"],
          [
            ["Januari", "Dingin, malam bisa di bawah 8°C, kabut tebal", "Berangkat setelah pukul 09.00"],
            ["8 Februari – 9 Maret", "Perkiraan Ramadan, cuaca sejuk", "Minta sopir berhenti menjelang berbuka"],
            ["9–15 Maret", "Libur dan cuti bersama Idul Fitri di Indonesia, cuaca nyaman", "Pesan sebulan sebelumnya; Jumat 12 Maret Taj Mahal tutup"],
            ["22 Maret", "Festival Holi, banyak jalan sepi sampai siang", "Pakai baju lama, jalan-jalan setelah pukul 14.00"],
            ["April – Juni", "Sangat panas, sering di atas 40°C", "Pilih Innova, berangkat pukul 05.00"],
            ["Libur sekolah Juni – Juli", "Panas lalu mulai hujan", "Tambah waktu cadangan setengah hari"],
            ["Oktober – November", "Kering dan cerah; Diwali 29 Oktober", "Musim terbaik, minibus cepat habis"],
            ["Desember", "Sejuk, lalu berkabut di akhir bulan", "Pesan 6–8 minggu sebelum Natal"],
          ],
          "Tanggal Ramadan dan Idul Fitri mengikuti keputusan pemerintah; libur nasional menurut SKB 3 Menteri 2027."
        ),
        p("Pilihan kami untuk keluarga dari Indonesia adalah pekan setelah Lebaran. Udara masih enak, siang belum terik, dan bunga di taman Taj Mahal sedang mekar."),
      ],
    },
    {
      kind: "other",
      heading: "Visa India untuk Indonesia: gratis, tetapi tetap harus diajukan",
      blocks: [
        p("Pemegang paspor Indonesia **perlu visa** untuk masuk India. Kabar baiknya, [tabel biaya resmi e-Tourist Visa](" + FEES + ") mencantumkan angka 0 untuk Indonesia, baik untuk masa berlaku 30 hari, 1 tahun maupun 5 tahun. Tabel ini kami baca pada 30 Desember 2026; aturan bisa berubah, jadi lihat kembali sebelum mengisi formulir."),
        ol(
          "Buka [situs resmi e-Visa India](" + EVISA + "), bukan situs perantara yang meminta biaya layanan.",
          "Siapkan foto persegi berlatar terang dan pindaian halaman data paspor.",
          "Isi formulir dua sampai tiga minggu sebelum terbang.",
          "Cetak surat persetujuan (ETA) setelah statusnya Granted.",
          "Isi [e-Arrival Card India](/blog/india-e-arrival-card) dalam 72 jam sebelum tiba.",
          "Pesan taksi bandara, lalu simpan alamat hotel pertama untuk ditunjukkan kepada petugas."
        ),
        p("Kami tidak mengurus visa dan tidak bisa mempercepatnya. Tanya harga mobil boleh kapan saja, tetapi sebaiknya uang muka dibayar setelah visa disetujui."),
      ],
    },
    {
      kind: "other",
      heading: "Berapa biaya liburan ke India selama 5 hari",
      blocks: [
        p("Biaya ke India dari Indonesia paling banyak ditentukan oleh tiket pesawat, yang harganya berubah setiap hari. Setelah mendarat, inilah perkiraan untuk **dua orang** di rute Delhi, Agra dan Jaipur."),
        table(
          ["Pos biaya", "Perkiraan untuk 2 orang", "Per orang"],
          [
            ["Sedan dengan sopir, 5 hari", both(16250), rp(8125)],
            ["Tol, parkir dan pajak", both(3000), rp(1500)],
            ["Hotel kelas menengah, 4 malam", both(14000), rp(7000)],
            ["Makan, 5 hari", both(8000), rp(4000)],
            ["Tiket masuk tempat wisata", both(7000), rp(3500)],
            ["Kartu SIM, tip dan lain-lain", both(3000), rp(1500)],
            ["**Total di India**", "**" + both(51250) + "**", "**" + rp(25625) + "**"],
          ],
          "Harga mobil adalah tarif kami. Pos lain hanya perkiraan dan bergantung pada musim serta gaya perjalanan. Belum termasuk tiket pesawat dan belanja."
        ),
        p("Cara paling mudah menghemat adalah mengajak teman. Dengan empat orang di satu Ertiga, biaya mobil lima hari turun menjadi sekitar " + rp(5000) + " per orang. Sebaliknya, jangan menghemat dengan memilih mobil yang terlalu kecil atau hotel yang jauh dari pusat kota, karena waktu Anda habis di jalan."),
        p("Rupee sulit didapat di Indonesia. Bawa dolar secukupnya, tukar sedikit di bandara untuk hari pertama, lalu gunakan ATM bank. Simpan pecahan ₹10 sampai ₹100 untuk toilet, minuman dan tip."),
      ],
    },
    {
      kind: "other",
      heading: "Apa saja yang termasuk dalam harga taksi",
      blocks: [
        h3("Sudah termasuk"),
        ul(
          "Mobil ber-AC untuk rombongan Anda sendiri.",
          "Sopir beserta uang hariannya sesuai penawaran.",
          "Bahan bakar untuk jarak yang disepakati.",
          "Penjemputan di hotel atau bandara sesuai rencana."
        ),
        h3("Dibayar terpisah"),
        ul(
          "Tol dan parkir sesuai struk. Contohnya ada di halaman [tol Delhi–Agra](/delhi-to-agra-toll-charges).",
          "Pajak masuk negara bagian, misalnya Uttar Pradesh dan Rajasthan.",
          "GST dan biaya malam bila berlaku.",
          "Tiket masuk, pemandu, makan dan hotel Anda.",
          "Tip, yang sifatnya sukarela."
        ),
        p("Sebelum membandingkan dua perusahaan, ajukan pertanyaan yang sama kepada keduanya: berapa km yang termasuk, apakah GST sudah dihitung, dan dari mana jarak mulai dihitung. Penawaran yang jauh lebih murah biasanya menghilangkan salah satu dari tiga hal itu."),
      ],
    },
    {
      kind: "other",
      heading: "Apakah India aman untuk turis Indonesia yang naik taksi",
      blocks: [
        p("Jutaan orang berwisata di Delhi, Agra dan Jaipur setiap tahun tanpa masalah berarti. Yang lebih sering terjadi adalah penipuan kecil dan kelelahan di jalan. Beberapa kebiasaan ini membantu:"),
        ul(
          "Pakai sabuk pengaman, termasuk di kursi belakang.",
          "Minta sopir melambat kapan pun Anda merasa tidak nyaman. Itu hak Anda.",
          "Hindari perjalanan antarkota setelah gelap, terutama saat kabut Desember dan Januari.",
          "Perempuan yang bepergian sendiri sebaiknya membagikan lokasi langsung dan nomor polisi mobil kepada keluarga.",
          "Tolak ajakan mampir ke toko yang tidak Anda minta. Cukup katakan \"no shopping, please\".",
          "Simpan paspor asli di tubuh, dan salinannya di koper."
        ),
        p("Di luar jalan tol, kecepatan rata-rata termasuk istirahat hanya sekitar 50–60 km per jam. Jadwal yang terlalu padat membuat sopir terburu-buru, jadi batasi satu perpindahan kota per hari."),
      ],
    },
    {
      kind: "other",
      heading: "Naik taksi bersama anak-anak dan orang tua",
      blocks: [
        ul(
          "Pilih Ertiga atau Innova Crysta, yang lebih mudah dinaiki orang tua dibanding sedan rendah.",
          "Batasi perjalanan 6–7 jam per hari dan istirahat setiap 2–3 jam.",
          "Kursi anak bukan perlengkapan standar taksi India. Bawa booster portabel dan sebutkan saat memesan.",
          "Taruh obat, air dan camilan di tas kecil dalam kabin, bukan di bagasi.",
          "Taj Mahal dan Benteng Amber menuntut banyak jalan kaki. Kursi roda lipat muat di bagasi Innova."
        ),
        p("Perut orang Indonesia biasanya tahan pedas, tetapi belum tentu tahan air setempat. Minum air kemasan bersegel, hindari es di pinggir jalan, dan bawa oralit. Sopir bisa berhenti di apotek kapan saja."),
      ],
    },
    {
      kind: "other",
      heading: "Oleh-oleh khas India dan tempat membelinya di jalur taksi",
      blocks: [
        p("Karena mobil menunggu, belanjaan tidak perlu dibawa keliling. Beli di kota asalnya agar harganya masuk akal."),
        ul(
          "**Delhi:** rempah di Khari Baoli, baju India dan kain di Lajpat Nagar, kerajinan di Dilli Haat.",
          "**Agra:** kotak marmer bertatah dan permen petha dari labu.",
          "**Jaipur:** kain katun cap tangan, gelang lac, selimut tipis razai dan perhiasan perak.",
          "**Ajmer:** minyak wangi attar dan kembang gula sohan halwa."
        ),
        p("Tawar di pasar mulai dari separuh harga, lalu bertemu di tengah. Toko pemerintah memakai harga pas dan lebih cocok bila Anda tidak suka menawar. Untuk pashmina, minta struk yang menyebutkan bahan kainnya."),
      ],
    },
    {
      kind: "other",
      heading: "Sewa mobil untuk perjalanan bisnis di Delhi, Gurgaon dan Noida",
      blocks: [
        p("Untuk pameran dagang, kunjungan pabrik atau rapat beruntun, paket 8 atau 10 jam membuat mobil selalu siap di depan gedung. Anda tidak perlu memesan ulang setiap selesai bertemu klien, dan contoh barang bisa ditinggal di bagasi. Beri tahu alamat lengkap semua tempat pada malam sebelumnya, karena blok kantor di Gurgaon dan Greater Noida mudah tertukar. Info wilayah tersedia di halaman [taksi di Gurgaon](/taxi-service-in-gurgaon) dan [taksi di Noida](/popular-routes/cab-service-in-noida)."),
      ],
    },
    {
      kind: "other",
      heading: "Cara memesan taksi di India dari Indonesia",
      blocks: [
        ol(
          "Isi titik jemput, tujuan dan tanggal di kotak pencarian di atas, atau kirim rencana lewat [WhatsApp](" + WA + ").",
          "Sebutkan jumlah orang, jumlah koper, dan kebutuhan khusus seperti waktu salat atau kursi roda.",
          "Periksa penawaran tertulis: mobil, sopir, km, tol, pajak dan GST terpisah per baris.",
          "Pastikan hari kunjungan Taj Mahal bukan hari Jumat.",
          "Bayar uang muka di halaman pemesanan. Sisanya dibayar sesuai konfirmasi.",
          "Terima nama sopir, nomor telepon dan nomor polisi sebelum perjalanan."
        ),
        p("Kantor kami 1,5 jam di belakang WIB, jadi pesan yang Anda kirim pukul 10.00 pagi di Jakarta tiba pukul 08.30 di Delhi. Jika kartu ditolak di halaman pembayaran, beri tahu kami lewat WhatsApp dan jangan mencoba berulang kali, karena bank bisa memblokirnya."),
        p("Pergi bersama teman dari negara tetangga? Halaman untuk [Malaysia](/en-my/private-car-with-driver-delhi-india), [Singapura](/en-sg/private-car-with-driver-delhi-india) dan [Thailand](/th-th/private-car-with-driver-delhi-india) memuat informasi yang sama dalam mata uang masing-masing. Semua negara ada di [halaman wisatawan internasional](/international-cab-service)."),
      ],
    },
    {
      kind: "book",
      heading: "Pesan taksi dengan sopir di India",
      blocks: [
        p("Kirimkan tanggal, jumlah orang dan kota tujuan. Kami membalas dengan penawaran tertulis, pilihan mobil dan rencana penjemputan di Bandara Delhi."),
      ],
    },
  ],
  faqs: [
    { question: "Berapa harga sewa mobil di India per hari?", answer: "Untuk luar kota, sedan dengan sopir sekitar " + rp(3250) + " per hari, Ertiga " + rp(4000) + " dan Innova Crysta " + rp(4500) + " per mobil, sampai 250 km per hari. Tol, parkir, pajak dan GST terpisah." },
    { question: "Berapa harga taksi di Delhi untuk satu hari?", answer: "Paket 8 jam atau 80 km mulai ₹2.000, sekitar " + rp(2000) + ", untuk satu sedan. Paket 10 jam atau 100 km mulai ₹2.400." },
    { question: "Dari New Delhi ke Taj Mahal berapa jam?", answer: "Sekitar 3,5–4,5 jam dengan mobil untuk jarak kurang lebih 230 km. Kereta cepat sekitar 2 jam, belum termasuk perjalanan ke stasiun." },
    { question: "Berapa harga taksi Delhi ke Agra pulang pergi?", answer: "Sedan pulang pergi dalam satu hari ₹6.048, sekitar " + rp(6048) + " untuk satu mobil. Tol, parkir dan tiket masuk terpisah." },
    { question: "Apakah ke India perlu visa untuk WNI?", answer: "Ya. WNI mengajukan e-Visa sebelum terbang. Tabel biaya resmi mencantumkan 0 untuk e-Tourist Visa paspor Indonesia; periksa kembali di indianvisaonline.gov.in." },
    { question: "Apakah Taj Mahal buka hari Jumat?", answer: "Tidak. Taj Mahal tutup untuk wisatawan setiap hari Jumat, kecuali jemaah yang datang untuk salat Jumat." },
    { question: "Bisakah sopir berhenti untuk salat?", answer: "Bisa. Sampaikan waktunya sejak pagi agar sopir merencanakan masjid atau tempat berhenti yang layak." },
    { question: "Apakah sopir bisa berbahasa Indonesia?", answer: "Tidak. Sopir berbicara Hindi dan bahasa Inggris dasar. Aplikasi penerjemah dan nama tempat dalam bahasa Inggris sangat membantu." },
    { question: "Mobil apa untuk rombongan 15 orang?", answer: "Tempo Traveller 20 kursi, agar koper ikut muat. Dengan tas kecil saja, 16 kursi masih mungkin." },
    { question: "Berapa jarak Jaipur ke Ajmer?", answer: "Sekitar 135 km, biasanya 2,5–3 jam dengan mobil. Bisa pulang pergi dalam satu hari." },
    { question: "Bisakah membayar dalam rupiah?", answer: "Tagihan memakai rupee India. Jika membayar dengan kartu, bank Anda yang mengonversi ke rupiah." },
    { question: "Berapa selisih waktu Indonesia dan India?", answer: "India 1 jam 30 menit lebih lambat dari WIB, 2 jam 30 menit dari WITA dan 3 jam 30 menit dari WIT." },
    { question: "Apakah hotel dan makan sopir ditanggung penumpang?", answer: "Tidak perlu dipesankan. Uang harian sopir ₹500 sudah ada dalam harga per hari di tabel luar kota." },
  ],
}
