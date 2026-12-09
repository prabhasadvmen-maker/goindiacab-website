import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, type RateLabels, WA } from "./helpers"

const VI_RATES: RateLabels = {
  vehicle: "Loại xe",
  seats: "Số chỗ",
  pkg80: "8 giờ / 80 km",
  pkg100: "10 giờ / 100 km",
  extraKm: "Km phát sinh",
  perKm: "Giá mỗi km",
  localCaption: "Gói theo giờ tại Delhi NCR, giá niêm yết bằng rupee Ấn Độ. Phí cầu đường, đỗ xe, thuế nhập bang, phụ phí ban đêm và GST tính riêng trừ khi ghi trong báo giá.",
  outCaption: "Chuyến đi liên tỉnh, giá mỗi km bằng rupee Ấn Độ. Phụ cấp tài xế, phí cầu đường, đỗ xe và thuế bang được ghi riêng trong báo giá.",
  tempo: "Xe Tempo Traveller (xe khách nhỏ)",
  seatsWord: "chỗ",
}

export const viVN: InternationalPage = {
  locale: "vi-VN",
  code: "vn",
  country: "Việt Nam",
  short: "Việt Nam",
  flag: "🇻🇳",
  lang: "vi",
  inlineLinks: true,
  related: ["th-TH", "en-LK", "ko-KR", "en-PH"],
  h1: "Thuê xe có tài xế ở Ấn Độ cho du khách và đoàn hành hương Việt Nam",
  h1Tagline: "Delhi, Taj Mahal và các Phật tích",
  metaTitle: "Thuê xe có tài xế ở Ấn Độ – Delhi, Agra, Phật tích | Go India Cab",
  metaDescription:
    "Du khách Việt Nam đến Ấn Độ: thuê xe có tài xế từ sân bay Delhi đi Taj Mahal, Jaipur và tuyến hành hương Phật tích. Giá rupee báo trước, xe 16–26 chỗ cho đoàn.",
  metaDescriptionShort: "Xe và tài xế riêng cho đoàn hành hương và du khách Việt Nam",
  primaryKeyword: "thuê xe có tài xế ở Ấn Độ",
  secondaryKeywords: ["đón sân bay Delhi", "Delhi đi Agra", "hành hương Ấn Độ", "thuê xe 16 chỗ Ấn Độ"],
  intro:
    "Bay từ Hà Nội hoặc TP. Hồ Chí Minh đến Delhi? Đặt xe có tài xế đón tại sân bay, đi Taj Mahal hoặc đưa đoàn hành hương đến các Phật tích, với giá thỏa thuận trước. Xem giá ở ô tìm kiếm phía trên hoặc [nhắn tin WhatsApp cho chúng tôi](" + WA + ").",
  ui: {
    hub: "Du khách quốc tế",
    relatedServices: "Dịch vụ liên quan",
    moreWays: "Các lựa chọn di chuyển khác",
    searchBook: "Tìm & Đặt xe",
    otherCountries: "Bạn đến từ quốc gia khác?",
    allCountries: "Tất cả quốc gia",
    faqTitle: "Câu hỏi thường gặp",
  },
  sections: [
    {
      kind: "intro",
      heading: "Du lịch Bắc Ấn bằng xe riêng có tài xế",
      blocks: [
        p("Ngày càng nhiều người Việt đến Ấn Độ, và phần lớn đi theo **đoàn hành hương** để chiêm bái **Tứ động tâm**: Lâm Tỳ Ni (nơi Đức Phật đản sinh), Bồ Đề Đạo Tràng (nơi thành đạo), Lộc Uyển – Sarnath (nơi chuyển pháp luân) và Câu Thi Na (nơi nhập Niết Bàn), cùng Xá Vệ (Sravasti) và Tăng Ca Thi (Sankassa). Nhiều du khách khác đến để ngắm **Taj Mahal**, các pháo đài Rajasthan, hoặc công tác tại Delhi."),
        p("Khoảng cách giữa các điểm đến ở Bắc Ấn rất xa và giao thông đông đúc. Thuê **xe có tài xế chuyên nghiệp** giúp đoàn đi cùng nhau, hành lý luôn trên xe và có thể dừng nghỉ bất cứ lúc nào."),
        p("**Go India Cab** là công ty taxi có trụ sở tại Delhi. Chúng tôi cung cấp xe, tài xế và báo giá bằng văn bản. Chúng tôi không bán tour, không đặt chùa hay khách sạn; bạn tự lên lịch trình, chúng tôi lo phần di chuyển. Đội ngũ đặt xe dùng tiếng Anh và tiếng Hindi; tài xế chủ yếu nói tiếng Hindi và tiếng Anh cơ bản, nên trưởng đoàn nên có ứng dụng dịch trên điện thoại."),
      ],
    },
    {
      kind: "why",
      heading: "Vì sao nên thuê xe có tài xế",
      blocks: [
        ul(
          "**Một xe cho cả đoàn** – từ xe 4 chỗ đến xe Tempo Traveller 26 chỗ.",
          "**Lịch trình linh hoạt** – dừng lễ Phật, dùng bữa, nghỉ ngơi theo nhu cầu của đoàn.",
          "**Giá rõ ràng trước chuyến đi** – km, phụ cấp tài xế, phí cầu đường và thuế bang được liệt kê từng dòng.",
          "**Đón sân bay** – tài xế theo dõi chuyến bay, trễ chuyến vẫn được đón.",
          "**Hành lý an toàn** – đồ cúng dường, y áo và quà lưu niệm để trên xe khi đoàn tham quan.",
          "**Hỗ trợ 24/7** qua điện thoại và WhatsApp."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Đón tại sân bay Delhi",
      blocks: [
        p("Các chuyến bay quốc tế, kể cả từ Việt Nam, thường hạ cánh tại **Nhà ga số 3 sân bay quốc tế Indira Gandhi (IGI)**. Khi đặt xe, hãy gửi số hiệu chuyến bay, số người và số kiện hành lý. Với đoàn đông, chúng tôi bố trí xe có đủ chỗ cho vali."),
        ol(
          "Làm thủ tục nhập cảnh và nhận hành lý.",
          "Kết nối Wi-Fi sân bay và nhắn WhatsApp cho tài xế theo số trong xác nhận.",
          "Gặp tài xế tại khu vực đón khách bên ngoài sảnh đến.",
          "Đi đến khách sạn trung tâm Delhi mất khoảng 30–60 phút tùy giao thông."
        ),
        p("Giờ Ấn Độ chậm hơn Việt Nam 1 giờ 30 phút. Muốn đi thẳng Agra sau khi hạ cánh? Xem [taxi từ sân bay Delhi đi Agra](/delhi-airport-to-agra-taxi)."),
      ],
    },
    {
      kind: "other",
      heading: "Tuyến Phật tích: điểm nào đi được từ Delhi",
      blocks: [
        p("Các Phật tích trải dài qua bang Uttar Pradesh, Bihar và miền nam Nepal. Phần lớn đoàn kết hợp máy bay, tàu hỏa và xe đường bộ."),
        table(
          ["Phật tích", "Ý nghĩa", "Cách đi"],
          [
            ["Sarnath – Lộc Uyển (gần Varanasi)", "Nơi Đức Phật chuyển pháp luân", "Bay hoặc đi xe đến Varanasi; Sarnath cách khoảng 10 km"],
            ["Sravasti – Xá Vệ", "Tinh xá Kỳ Viên", "Đường bộ qua Lucknow"],
            ["Kushinagar – Câu Thi Na", "Nơi Đức Phật nhập Niết Bàn", "Thành phố lớn gần nhất là Gorakhpur"],
            ["Sankassa – Tăng Ca Thi", "Nơi Đức Phật từ cõi trời Đao Lợi trở về", "Đường bộ từ Agra hoặc Delhi, đoạn cuối là đường nông thôn"],
            ["Bodh Gaya – Bồ Đề Đạo Tràng", "Nơi Đức Phật thành đạo", "Ở bang Bihar, đi qua Gaya hoặc Varanasi"],
            ["Lumbini – Lâm Tỳ Ni", "Nơi Đức Phật đản sinh", "Ở Nepal, qua biên giới từ khu vực Gorakhpur"],
          ],
          "Nếu lịch trình qua Nepal, vui lòng kiểm tra riêng quy định thị thực và cửa khẩu."
        ),
        p("Từ Delhi, các chặng đường bộ thuận tiện nhất là **Delhi – Sankassa**, **Delhi – Sravasti qua Lucknow** và chặng dài đi **Varanasi**. Xem [Delhi đi Lucknow](/delhi-to-lucknow-cab-service), [Delhi đi Varanasi](/delhi-to-varanasi-cab-service) và [taxi tại Varanasi](/popular-routes/cab-service-in-varanasi) cho Sarnath."),
      ],
    },
    {
      kind: "city",
      heading: "Điểm tham quan nổi bật",
      blocks: [
        h3("Delhi"),
        p("Pháo đài Đỏ, thánh đường Jama Masjid, tháp Qutub Minar, lăng Humayun, Cổng Ấn Độ và đền Akshardham. Bảo tàng Quốc gia trưng bày nghệ thuật Phật giáo. Gói theo giờ phù hợp cho một ngày tham quan; xem [taxi tại Delhi](/cab-service-in-delhi)."),
        h3("Agra – Taj Mahal"),
        p("Cách Delhi khoảng 230 km theo cao tốc Yamuna, mất 3,5–4,5 giờ. **Taj Mahal đóng cửa vào thứ Sáu hằng tuần.** Vé cho khách nước ngoài ₹1.100, thêm ₹200 nếu vào lăng chính. Xem [hướng dẫn đi Agra trong ngày từ Delhi](/delhi-to-agra-one-day-trip-guide)."),
        h3("Jaipur"),
        p("Thành phố Hồng với pháo đài Amber và cung điện Hawa Mahal, cách Delhi khoảng 280 km; xem [taxi Delhi đi Jaipur](/delhi-to-jaipur-cab)."),
        h3("Dharamshala – McLeod Ganj"),
        p("Nơi cư trú của Đức Dalai Lama và cộng đồng Tây Tạng, [McLeod Ganj](/delhi-to-mcleodganj-cab) cách Delhi khoảng 480 km trên núi bang Himachal Pradesh."),
        h3("Rishikesh và Haridwar"),
        p("Thành phố yoga bên sông Hằng (Ganga) với nghi lễ Ganga Aarti buổi tối; [Rishikesh](/delhi-to-rishikesh-cab) cách Delhi khoảng 240 km."),
      ],
    },
    {
      kind: "outstation",
      heading: "Lịch trình mẫu 7 ngày: Tam giác vàng và Sankassa",
      blocks: [
        ol(
          "Ngày 1 – Đến Delhi, nghỉ ngơi.",
          "Ngày 2 – Tham quan Delhi, Bảo tàng Quốc gia.",
          "Ngày 3 – Delhi đi Agra, Taj Mahal và Pháo đài Agra.",
          "Ngày 4 – Agra đi Sankassa (khoảng 200 km) lễ Phật, nghỉ gần đó hoặc về Agra.",
          "Ngày 5 – Đi Lucknow chuẩn bị cho Sravasti.",
          "Ngày 6 – Sravasti, Tinh xá Kỳ Viên.",
          "Ngày 7 – Về Lucknow, bay về qua Delhi."
        ),
        table(
          ["Chặng", "Khoảng cách", "Thời gian"],
          [
            ["Delhi → Agra", "230 km", "3,5–4,5 giờ"],
            ["Agra → Jaipur (qua Fatehpur Sikri)", "240 km", "5–6 giờ"],
            ["Delhi → Lucknow", "550 km", "8–9 giờ"],
            ["Delhi → Varanasi", "820 km", "Nên chia làm 2 ngày"],
          ],
          "Khoảng cách ước tính, tùy điểm đón và trả thực tế."
        ),
        outstationRates(VI_RATES),
      ],
    },
    {
      kind: "other",
      heading: "Đi theo đoàn chùa hoặc đoàn hành hương",
      blocks: [
        p("Đoàn hành hương Việt Nam thường đông người và có quý thầy, quý sư cô đi cùng. Với đoàn 9–26 người, nên dùng xe Tempo Traveller; xem [thuê xe Tempo Traveller](/tempo-traveller-on-rent-in-delhi). Đoàn lớn hơn có thể dùng hai xe hoặc [xe buýt](/bus-rental-in-delhi)."),
        ul(
          "Gửi danh sách thành viên và số kiện hành lý ít nhất một tuần trước khi đến.",
          "Báo trước nếu có quý thầy, quý sư cô để sắp xếp giờ thọ trai trước giờ ngọ và chỗ ngồi.",
          "Cử một trưởng đoàn xác nhận giờ xuất phát với tài xế mỗi ngày.",
          "Lễ Phật tại các Phật tích vào sáng sớm, trời mát và vắng người.",
          "Để riêng túi đồ cúng dường, hoa và nến; có thể để trên xe."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Đi cùng người cao tuổi",
      blocks: [
        ul(
          "Chọn xe dễ lên xuống như Ertiga hoặc Innova Crysta thay vì xe sedan thấp.",
          "Không nên đi quá 6–7 giờ mỗi ngày, nghỉ mỗi 2–3 giờ.",
          "Mang nước, đồ ăn nhẹ và thuốc trong túi nhỏ trên xe, không để trong cốp.",
          "Tại một số Phật tích phải đi bộ khá xa từ bãi đỗ xe; nên mang xe lăn gấp gọn nếu cần."
        ),
        p("Tài xế hỗ trợ mang hành lý và lái xe an toàn, nhưng không phải nhân viên y tế; vui lòng có người thân đi kèm nếu người cao tuổi cần trợ giúp."),
      ],
    },
    {
      kind: "other",
      heading: "Chọn loại xe",
      blocks: [
        ul(
          "**Sedan (Dzire, Etios):** 2–3 người lớn và 2 vali lớn, tiết kiệm nhất.",
          "**Ertiga hoặc Carens:** tối đa 6 người, hoặc 4 người nhiều hành lý.",
          "**Innova Crysta:** thoải mái nhất cho đường dài và đường nông thôn; xem [Innova Crysta](/delhi-to-agra-innova-crysta-taxi).",
          "**Tempo Traveller:** 9–26 chỗ cho đoàn hành hương."
        ),
        p("Đoạn cuối đường đến Sankassa và Sravasti là đường nông thôn hẹp; xe gầm cao như Innova Crysta hoặc Tempo Traveller đi êm hơn sedan."),
      ],
    },
    {
      kind: "other",
      heading: "Giá và thanh toán",
      blocks: [
        p("Mọi mức giá tính bằng **rupee Ấn Độ (₹)**. Khi thanh toán bằng thẻ, ngân hàng của bạn sẽ quy đổi sang đồng Việt Nam."),
        localRates(VI_RATES),
        p("**Đã bao gồm:** xe, nhiên liệu, tài xế và số km theo báo giá. **Tính riêng:** phụ cấp tài xế cho chuyến nhiều ngày, phí cầu đường, đỗ xe, thuế nhập bang, phụ phí ban đêm và GST, trừ khi có ghi chú khác. Ví dụ phí cầu đường xem tại [phí cầu đường Delhi – Agra](/delhi-to-agra-toll-charges)."),
        p("Đặt cọc trên trang đặt xe, phần còn lại thanh toán theo xác nhận. Trang đặt xe hiển thị các phương thức thanh toán khả dụng. Nếu thẻ bị từ chối, liên hệ [WhatsApp](" + WA + ")."),
      ],
    },
    {
      kind: "other",
      heading: "Thông tin hữu ích",
      blocks: [
        ul(
          "**Thị thực:** công dân Việt Nam cần thị thực Ấn Độ. Chỉ nộp e-Visa trên trang chính thức indianvisaonline.gov.in và kiểm tra quy định mới nhất trước khi mua vé.",
          "**Thời tiết:** tháng 10–3 dễ chịu nhất. Tháng 12–1 rất lạnh với người Việt, ban đêm có thể dưới 8°C, sáng có sương mù dày; hãy mang áo ấm. Tháng 4–6 rất nóng, thường trên 40°C.",
          "**Ăn uống:** món chay có ở khắp nơi; bữa ăn Bắc Ấn chủ yếu là bánh mì roti, cơm ít hơn.",
          "**Trang phục:** ăn mặc kín đáo tại nơi linh thiêng, cởi giày trước khi vào.",
          "**Tiền mặt:** các thị trấn nhỏ trên tuyến hành hương ít ATM; nên mang đủ rupee."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Cách đặt xe",
      blocks: [
        ol(
          "Nhập điểm đón, điểm đến và ngày đi vào ô tìm kiếm phía trên, hoặc gửi lịch trình qua WhatsApp.",
          "Chọn loại xe và kiểm tra chi tiết giá.",
          "Xác nhận bằng khoản đặt cọc hiển thị trên trang đặt xe.",
          "Nhận tên tài xế, số điện thoại và biển số xe trước chuyến đi."
        ),
        p("Tìm hiểu thêm tại [trang dành cho du khách quốc tế](/international-cab-service)."),
      ],
    },
    {
      kind: "book",
      heading: "Đặt xe có tài xế tại Ấn Độ",
      blocks: [
        p("Gửi cho chúng tôi ngày đi, các điểm muốn đến và số người trong đoàn. Chúng tôi sẽ phản hồi lịch trình đề xuất và báo giá bằng rupee rõ ràng."),
      ],
    },
  ],
  faqs: [
    { question: "Thuê xe có tài xế ở Ấn Độ giá bao nhiêu?", answer: "Chuyến liên tỉnh: sedan ₹11/km, Ertiga ₹14/km, Innova Crysta ₹16/km, Tempo Traveller ₹20–32/km. Phí cầu đường và thuế ghi riêng." },
    { question: "Taj Mahal có mở cửa thứ Sáu không?", answer: "Không. Taj Mahal đóng cửa vào thứ Sáu hằng tuần." },
    { question: "Đoàn 25 người nên đi xe gì?", answer: "Xe Tempo Traveller 26 chỗ để cả đoàn đi chung cùng hành lý." },
    { question: "Từ Delhi đi Sarnath bằng xe được không?", answer: "Sarnath gần Varanasi, cách Delhi khoảng 820 km. Có thể đi đường bộ chia làm 2 ngày, nhưng phần lớn đoàn bay đến Varanasi rồi dùng xe tại chỗ." },
    { question: "Tài xế có nói tiếng Việt không?", answer: "Không. Tài xế nói tiếng Hindi và tiếng Anh cơ bản; đội ngũ đặt xe dùng tiếng Anh và tiếng Hindi." },
    { question: "Giờ Ấn Độ chênh lệch với Việt Nam bao nhiêu?", answer: "Ấn Độ chậm hơn Việt Nam 1 giờ 30 phút." },
    { question: "Có thể trả bằng đồng Việt Nam không?", answer: "Giá tính bằng rupee Ấn Độ. Khi thanh toán bằng thẻ, ngân hàng sẽ quy đổi." },
    { question: "Công ty có đặt chùa hoặc chỗ nghỉ cho đoàn không?", answer: "Không. Chúng tôi chỉ cung cấp xe và tài xế; vui lòng đặt chỗ nghỉ riêng." },
    { question: "Có đón ở sân bay Delhi vào ban đêm không?", answer: "Có. Gửi số hiệu chuyến bay, tài xế sẽ theo dõi giờ hạ cánh và đón tại Nhà ga số 3." },
  ],
}
