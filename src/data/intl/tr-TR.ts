import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, type RateLabels, WA } from "./helpers"

const TR_RATES: RateLabels = {
  vehicle: "Araç",
  seats: "Koltuk",
  pkg80: "8 saat / 80 km",
  pkg100: "10 saat / 100 km",
  extraKm: "Ek km",
  perKm: "Km başına ücret",
  localCaption: "Delhi NCR saatlik paketleri, Hindistan rupisi cinsinden yayımlanmış fiyatlar. Otoyol ücreti, otopark, eyalet giriş vergisi, gece ücreti ve GST, teklifte aksi belirtilmedikçe ayrıca eklenir.",
  outCaption: "Şehirlerarası yolculuklar, Hindistan rupisi cinsinden km ücreti. Şoför harcırahı, otoyol ücreti, otopark ve eyalet vergileri teklifte ayrı gösterilir.",
  tempo: "Tempo Traveller (minibüs)",
  seatsWord: "kişilik",
}

export const trTR: InternationalPage = {
  locale: "tr-TR",
  code: "tr",
  country: "Türkiye",
  short: "Türkiye",
  flag: "🇹🇷",
  lang: "tr",
  inlineLinks: true,
  related: ["ar-SA", "ru-RU", "de-DE", "ar-AE"],
  h1: "Hindistan'da Şoförlü Araç Kiralama – Türk Gezginler İçin",
  h1Tagline: "Delhi, Agra, Jaipur ve Babür Mirası",
  metaTitle: "Hindistan'da Şoförlü Araç Kiralama – Delhi, Agra, Tac Mahal",
  metaDescription:
    "Türk gezginler için Delhi Havalimanı'ndan şoförlü araç: Tac Mahal, Babür anıtları, Jaipur, Ajmer ve Himalayalar. Rupi cinsinden sabit fiyat, sedan ₹11/km'den başlar.",
  metaDescriptionShort: "Türk gezginler için Kuzey Hindistan'da özel şoförlü araç",
  primaryKeyword: "Hindistan'da şoförlü araç kiralama",
  secondaryKeywords: ["Delhi havalimanı transfer", "Delhi Agra özel araç", "Altın Üçgen turu araçla", "Hindistan özel şoför"],
  intro:
    "İstanbul'dan Delhi'ye mi uçuyorsunuz? Havalimanı karşılaması, Tac Mahal günü veya Racastan turu için şoförlü araç ayırtın; fiyat yolculuktan önce yazılı olarak belli olur. Yukarıdaki arama kutusundan fiyatı görün veya [WhatsApp'tan yazın](" + WA + ").",
  ui: {
    hub: "Uluslararası Gezginler",
    relatedServices: "İlgili hizmetler",
    moreWays: "Diğer seyahat seçenekleri",
    searchBook: "Ara ve Rezervasyon Yap",
    otherCountries: "Başka bir ülkeden mi geliyorsunuz?",
    allCountries: "Tüm ülkeler",
    faqTitle: "Sık sorulan sorular",
  },
  sections: [
    {
      kind: "intro",
      heading: "Kuzey Hindistan'ı şoförlü araçla keşfedin",
      blocks: [
        p("Türk gezginler için Kuzey Hindistan tanıdık izlerle doludur. **Babür İmparatorluğu**'nun kurucusu Babür Orta Asya kökenliydi, sarayda Farsça ve Türkçe konuşuluyordu ve **Tac Mahal**, **Hümayun Türbesi**, **Kızıl Kale** gibi eserler bu mirasın parçasıdır. Delhi'deki Kutub Minar ise Delhi Sultanlığı'nın Türk kökenli hükümdarları döneminde yükseldi. Bu yüzden pek çok Türk ziyaretçi Hindistan'a hem tarih hem de mimari için gelir."),
        p("Şehirler arası mesafeler uzun, trafik yoğun ve kurallar farklıdır: soldan akan trafik, yolda inekler, traktörler ve çekçekler. Ziyaretçilerin araç kullanması önerilmez. **Profesyonel şoförlü bir araç** bu sorunu çözer ve yolculuğun keyfini çıkarmanızı sağlar."),
        p("**Go India Cab**, Delhi merkezli bir taksi şirketidir. Araç, şoför ve yazılı fiyat teklifi sunarız. Paket tur, uçak bileti veya otel satmayız; rotayı siz belirlersiniz. Ekibimiz İngilizce ve Hintçe hizmet verir; şoförler çoğunlukla Hintçe ve temel İngilizce konuşur, telefonunuzda bir çeviri uygulaması işinizi kolaylaştırır."),
      ],
    },
    {
      kind: "why",
      heading: "Neden şoförlü araç?",
      blocks: [
        ul(
          "**Size özel araç** – paylaşımlı tur yok; fotoğraf, yemek veya çay molası istediğiniz zaman.",
          "**Baştan belli fiyat** – km, şoför harcırahı, otoyol ücreti ve eyalet vergileri ayrı ayrı yazılır.",
          "**Havalimanında karşılama** – şoför uçuşunuzu takip eder.",
          "**Namaz ve yemek molaları** – şoföre söylemeniz yeterli.",
          "**Bavullar araçta güvende** – siz kaleleri ve camileri gezerken.",
          "**7/24 destek** telefon ve WhatsApp üzerinden."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Delhi Havalimanı'na varış",
      blocks: [
        p("İstanbul'dan gelen uçuşlar dahil uluslararası seferler genellikle **Indira Gandhi Uluslararası Havalimanı Terminal 3**'e iner. İstanbul aktarmalı uçuşlar Avrupa'dan gelenler için de yaygın bir seçenektir. Rezervasyonda uçuş numaranızı, yolcu ve bavul sayısını bildirin."),
        ol(
          "Pasaport kontrolünden geçin (e-vize çıktısı veya telefonda) ve bagajınızı alın.",
          "Havalimanı Wi-Fi'ına bağlanın ve onay mesajındaki numaradan şoföre WhatsApp yazın.",
          "Şoförle geliş katının dışındaki yolcu alma alanında buluşun.",
          "Delhi merkezindeki otellere trafiğe göre 30–60 dakika sürer."
        ),
        p("Hindistan saati **Türkiye'den 2 saat 30 dakika ileridedir**. Doğrudan Agra'ya gitmek isterseniz [Delhi Havalimanı'ndan Agra'ya taksi](/delhi-airport-to-agra-taxi) sayfasına bakın."),
      ],
    },
    {
      kind: "city",
      heading: "Babür ve Sultanlık mirası: nereleri görmeli",
      blocks: [
        h3("Delhi"),
        p("**Kutub Minar** ve Kuvvetü'l-İslam Camii, **Hümayun Türbesi** (Tac Mahal'in öncüsü sayılır), **Kızıl Kale**, Şah Cihan'ın yaptırdığı **Cuma Camii** ve Hazreti Nizameddin Dergâhı. Bütün gün için saatlik paket en pratiğidir; bkz. [Delhi taksi](/cab-service-in-delhi)."),
        h3("Agra: Tac Mahal ve Agra Kalesi"),
        p("Delhi'den Yamuna otoyoluyla yaklaşık 230 km, 3,5–4,5 saat. **Tac Mahal her cuma ziyarete kapalıdır.** Yabancılar için giriş ₹1.100, ana türbeye giriş için ek ₹200'dür. Agra Kalesi ve Itimadüddevle Türbesi (\"küçük Tac\") de görülmeye değer. Ayrıntılar için [Delhi'den Agra'ya günübirlik gezi rehberi](/delhi-to-agra-one-day-trip-guide)."),
        h3("Fatehpur Sikri"),
        p("Ekber Şah'ın terk edilmiş başkenti, Agra'ya 40 km uzaklıkta; Buland Darvaza ve Şeyh Selim Çişti türbesiyle Babür mimarisinin en etkileyici örneklerinden biri."),
        h3("Jaipur ve Ajmer"),
        p("Pembe Şehir Jaipur'da Amber Kalesi ve Hava Mahal. Jaipur'dan yaklaşık 135 km uzaktaki [Ajmer](/delhi-to-ajmer-cab-service)'de Muinüddin Çişti Dergâhı bulunur; Çiştiyye tarikatının en önemli merkezlerinden biridir."),
        h3("Himalayalar"),
        p("Yaz aylarında serinlik için [Şimla](/delhi-to-shimla-cab-service) (yaklaşık 350 km) ve [Manali](/delhi-to-manali-cab-service) (yaklaşık 540 km). Yoga ve Ganj nehri için [Rishikesh](/delhi-to-rishikesh-cab) (yaklaşık 240 km)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Örnek rota: 6 günde Babür mirası",
      blocks: [
        ol(
          "1. gün – Delhi'ye varış; akşam Hazreti Nizameddin Dergâhı.",
          "2. gün – Delhi: Kutub Minar, Hümayun Türbesi, Cuma Camii, Kızıl Kale. Cuma gününü Delhi'ye ayırın, çünkü Tac Mahal kapalıdır.",
          "3. gün – Delhi → Agra: Agra Kalesi, Itimadüddevle, gün batımında Mehtab Bağı'ndan Tac Mahal.",
          "4. gün – Gün doğumunda Tac Mahal, Fatehpur Sikri, akşam Jaipur.",
          "5. gün – Jaipur ve isteğe bağlı Ajmer.",
          "6. gün – Delhi'ye dönüş veya doğrudan havalimanı."
        ),
        table(
          ["Güzergâh", "Yaklaşık mesafe", "Süre"],
          [
            ["Delhi → Agra", "230 km", "3,5–4,5 saat"],
            ["Agra → Jaipur (Fatehpur Sikri üzerinden)", "240 km", "5–6 saat"],
            ["Jaipur → Ajmer", "135 km", "2,5–3 saat"],
            ["Jaipur → Delhi", "280 km", "5–6 saat"],
          ],
          "Mesafeler yaklaşıktır ve alış-bırakış noktasına göre değişir."
        ),
        p("Çok günlük turlarda aynı şoför baştan sona sizinle olur. **Günlük şoför harcırahı** yemek ve konaklamasını karşılar; onun için bir şey ayırtmanız gerekmez."),
        outstationRates(TR_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Helal yemek ve ibadet",
      blocks: [
        ul(
          "**Yemek:** Delhi'de Cuma Camii ve Nizameddin çevresi Babür mutfağıyla (kebap, biryani, nihari) ünlüdür. Otoyolda şoförden Müslümanların işlettiği bir lokanta bulmasını isteyin veya her yerde bulunan vejetaryen restoranları seçin.",
          "**Namaz:** uzun yollarda şoför uygun bir camide veya yerde mola verebilir; yola çıkmadan söyleyin.",
          "**Cuma:** Tac Mahal kapalıdır ama Delhi Cuma Camii'nde cuma namazı kılabilirsiniz.",
          "**Kıyafet:** camilerde, dergâhlarda ve tapınaklarda kapalı giyinin, ayakkabılar girişte çıkarılır; kadınlardan başlarını örtmeleri istenebilir."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Araç seçimi",
      blocks: [
        ul(
          "**Sedan (Dzire, Etios):** 2–3 yetişkin ve 2 büyük bavul; en ekonomik seçenek.",
          "**Ertiga veya Carens:** 6 kişiye kadar ya da çok bavullu 4 kişi.",
          "**Innova Crysta:** uzun yollar ve dağ yolları için en konforlu araç; bkz. [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9–26 kişilik gruplar için; bkz. [Tempo Traveller kiralama](/tempo-traveller-on-rent-in-delhi)."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Fiyatlar ve ödeme",
      blocks: [
        p("Tüm fiyatlar **Hindistan rupisi (₹)** cinsindendir. Kartla öderseniz bankanız kendi kuruyla Türk lirasına çevirir."),
        localRates(TR_RATES),
        p("**Dahil:** araç, yakıt, şoför ve teklifteki kilometre. **Ayrıca:** çok günlük turlarda şoför harcırahı, otoyol ücretleri, otopark, eyalet giriş vergileri, gece ücreti ve GST (aksi belirtilmedikçe). Otoyol ücreti örneği için [Delhi–Agra otoyol ücretleri](/delhi-to-agra-toll-charges)."),
        p("Rezervasyonu küçük bir ön ödemeyle onaylarsınız; kalanı onayda belirtildiği şekilde ödenir. Rezervasyon sayfası kullanılabilir ödeme yöntemlerini gösterir; kartınız reddedilirse [WhatsApp](" + WA + ")'tan bize ulaşın."),
      ],
    },
    {
      kind: "other",
      heading: "Pratik bilgiler",
      blocks: [
        ul(
          "**Vize:** Türk vatandaşları Hindistan için vizeye ihtiyaç duyar; e-vizeyi yalnızca resmi site indianvisaonline.gov.in üzerinden alın ve bilet almadan önce güncel kuralları kontrol edin.",
          "**Mevsim:** Ekim–Mart arası en rahat dönemdir. Aralık–ocakta Delhi soğuk ve sisli olabilir, geceleri 5–8 °C. Nisan–haziran arasında ova bölgelerinde sıcaklık 40 °C'yi aşar.",
          "**Su:** yalnızca şişe veya filtrelenmiş su için.",
          "**Bahşiş:** zorunlu değil; çok günlük turun sonunda memnunsanız şoföre bahşiş bırakmak yaygındır.",
          "**SIM kart:** pasaport ve vizeyle resmi bayilerden alınır."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Yollar ve güvenlik",
      blocks: [
        p("Agra'ya giden **Yamuna otoyolu** geniş ve hızlıdır. Jaipur'a giden **NH-48** kamyon trafiği ve yol çalışmaları nedeniyle yoğundur. Otoyollar dışında molalar dahil ortalama 50–60 km/saat hesaplayın. Araçlarda ön ve arka emniyet kemeri vardır; şoförden yavaşlamasını veya mola vermesini her zaman isteyebilirsiniz. Kamyonlar, zayıf aydınlatma ve kış sisi nedeniyle gece otoyol yolculuğundan kaçınmak en iyisidir; rotayı otele gün ışığında varacak şekilde planlarız."),
      ],
    },
    {
      kind: "other",
      heading: "Şoförünüzle iyi çalışmak",
      blocks: [
        p("Uzun bir turda şoförünüzle çok zaman geçirirsiniz ve iyi bir iletişim yolculuğu kolaylaştırır. Her akşam ertesi günün çıkış saatini kararlaştırın. Fotoğraf, yemek veya yürüyüş için durmak istediğinizde söyleyin; yol üstündeki iyi yerleri bilir. Şoför anıtların içinde rehberlik yapmaz; rehber isterseniz girişte lisanslı bir rehber tutun. Sessiz bir yolculuk tercih ederseniz bunu söylemeniz yeterli; müzik veya yerel öneriler isterseniz genellikle memnuniyetle yardımcı olur."),
      ],
    },
    {
      kind: "other",
      heading: "Alışveriş ve hediyelik eşya",
      blocks: [
        p("Delhi, Agra ve Jaipur hediyelik eşya için iyi yerlerdir: pashmina şallar, el baskısı pamuklu kumaşlar, baharat ve çay, Agra'da Tac Mahal'deki pietra dura işçiliğini hatırlatan mermer kakma eserler, Jaipur'da gümüş ve değerli taşlar. Çarşılarda pazarlık yapılır; devlet mağazalarında fiyatlar sabittir. Alışverişleriniz duraklar arasında araçta güvende kalır. Bir mağazaya girmek istemezseniz şoföre söylemeniz yeterli; aracın nerede duracağına siz karar verirsiniz."),
      ],
    },
    {
      kind: "other",
      heading: "Rishikesh ve Himalayalar için ek bilgiler",
      blocks: [
        p("Yaz aylarında Türkiye'den gelen pek çok gezgin ovaların sıcağından kaçıp dağlara gider. Şimla'ya giden yol Kalka'dan sonra virajlı bir dağ yoluna dönüşür; Manali'ye giden yol ise Chandigarh ve Mandi üzerinden Beas nehri boyunca ilerler. Her iki yolculuk da tam bir gün sürer, bu yüzden erken çıkmak veya yolda bir gece konaklamak iyi bir fikirdir. Temmuz–eylül muson döneminde dağ yollarında heyelan riski vardır ve planlar değişebilir; programınıza esnek günler ekleyin."),
        p("Rishikesh'e giden yol Meerut ve Roorkee üzerinden geçer ve 6–7 saat sürer. Rishikesh ve Haridwar kutsal şehirlerdir; et ve alkol kısıtlamaları vardır, yemekler vejetaryendir."),
      ],
    },
    {
      kind: "other",
      heading: "Delhi'de iş seyahati",
      blocks: [
        p("Türk iş insanları Delhi'ye fuarlar, tedarikçi ziyaretleri ve toplantılar için de gelir. Delhi başkent bölgesinin iş merkezleri birbirinden uzaktır: Gurgaon'dan Noida'ya yoğun trafikte bir buçuk saatten fazla sürebilir. Birden fazla toplantınız varsa **saatlik paket** en pratik çözümdür; araç gün boyu sizi bekler ve toplantı uzasa bile yeniden araç çağırmanız gerekmez. Gurgaon için [Gurgaon taksi hizmeti](/taxi-service-in-gurgaon), Noida için [Noida taksi](/popular-routes/cab-service-in-noida) sayfalarına bakın."),
        p("Büyük Noida'daki fuar alanlarına gidecekseniz sabah trafiğini hesaba katıp erken çıkın. Grup halinde gelen şirket heyetleri için Tempo Traveller herkesi aynı anda fuar alanına ulaştırır."),
      ],
    },
    {
      kind: "other",
      heading: "Ailece veya grupla seyahat",
      blocks: [
        p("Çocuklarla ya da yaşlı ebeveynlerle seyahat ediyorsanız şoförlü araç en rahat seçenektir: istediğiniz zaman durabilir, su ve atıştırmalıkları elinizin altında tutabilir, alışverişlerinizi araçta bırakabilirsiniz. Hindistan'daki taksilerde çocuk koltuğu standart değildir; gerekiyorsa yükseltici koltuğunuzu getirin ve rezervasyonda belirtin. Tarih ve mimari meraklısı gruplar, üniversite gezileri veya şirket grupları için 9–26 kişilik Tempo Traveller herkesi bir arada taşır ve kişi başı maliyeti düşürür."),
      ],
    },
    {
      kind: "other",
      heading: "Nasıl rezervasyon yapılır",
      blocks: [
        ol(
          "Sayfanın üstündeki arama kutusuna alış noktasını, varış yerini ve tarihi girin veya tüm rotayı WhatsApp'tan gönderin.",
          "Aracı seçin ve fiyat dökümünü kontrol edin.",
          "Ön ödemeyle onaylayın.",
          "Yolculuktan önce şoförün adını, telefonunu ve araç plakasını alın."
        ),
        p("Daha fazla bilgi için [uluslararası gezginler sayfası](/international-cab-service)."),
      ],
    },
    {
      kind: "book",
      heading: "Hindistan'da şoförlü aracınızı ayırtın",
      blocks: [
        p("Tarihlerinizi ve görmek istediğiniz yerleri gönderin. Rupi cinsinden yazılı fiyat teklifi, araç önerisi ve karşılama planıyla yanıt veririz."),
      ],
    },
  ],
  faqs: [
    { question: "Hindistan'da şoförlü araç kiralamak ne kadar?", answer: "Şehirlerarası: sedan ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km. Delhi'de bir gün (8 saat, 80 km) sedan için ₹2.000'den başlar. Otoyol ücreti ve vergiler ayrı gösterilir." },
    { question: "Tac Mahal cuma günü açık mı?", answer: "Hayır. Tac Mahal her cuma ziyarete kapalıdır." },
    { question: "Şoför Türkçe biliyor mu?", answer: "Hayır. Şoförler Hintçe ve temel İngilizce konuşur; ekibimiz İngilizce ve Hintçe hizmet verir." },
    { question: "Uzun yolda namaz molası verilebilir mi?", answer: "Evet. Şoföre ne zaman durmak istediğinizi söyleyin, molaları rotaya göre planlar." },
    { question: "Türk lirasıyla ödeyebilir miyim?", answer: "Fiyatlar Hindistan rupisi cinsindendir. Kartla ödemede bankanız Türk lirasına çevirir." },
    { question: "Türkiye ile Hindistan arasındaki saat farkı nedir?", answer: "Hindistan, Türkiye'den 2 saat 30 dakika ileridedir." },
    { question: "Ajmer, Jaipur'a ne kadar uzak?", answer: "Yaklaşık 135 km, araçla 2,5–3 saat." },
    { question: "Türk vatandaşları Hindistan'a vizesiz gidebilir mi?", answer: "Hayır, vize gerekir. E-vizeyi resmi site indianvisaonline.gov.in üzerinden alın ve güncel kuralları kontrol edin." },
    { question: "Çok günlük turda şoför nerede kalıyor?", answer: "Günlük şoför harcırahı yemek ve konaklamasını karşılar; birçok otelde şoför odası vardır." },
  ],
}
