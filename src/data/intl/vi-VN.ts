import type { InternationalPage } from "@/src/data/internationalPages"
import { fleetTable } from "./fleet"
import { p, h3, ul, ol, table, WA } from "./helpers"

// Checked 31 December 2026. Keyword data: Keyword Planner, location Vietnam. Exchange rate: ₹1 = 277 VND (31 December 2026), same as "vi" in ./fleet.
// Trip fares: km x published rate (min. 250 km a day) + ₹500 driver allowance a day.
// Visa: indianvisaonline.gov.in (fee list still 10/25 USD); free 30-day e-Visa for Vietnam reported by VnExpress, 3 December 2026. Climate: IMD normals 1991–2020, Safdarjung.
const dots = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")
/** Rupees with the amount in dong, rounded to the nearest thousand. */
const g = (rupees: number) => `₹${dots(rupees)} (${dots(Math.round((rupees * 277) / 1000) * 1000)}\u00a0₫)`

export const viVN: InternationalPage = {
  locale: "vi-VN",
  code: "vn",
  country: "Việt Nam",
  short: "Việt Nam",
  flag: "🇻🇳",
  lang: "vi",
  inlineLinks: true,
  related: ["th-TH", "en-LK", "ko-KR", "en-PH"],
  h1: "Taxi du lịch Ấn Độ có tài xế riêng",
  h1Tagline: "cho khách Việt và đoàn hành hương",
  h1Stacked: true,
  metaTitle: "Taxi du lịch Ấn Độ 2027: giá xe có tài xế từ Delhi",
  metaDescription:
    "Taxi du lịch Ấn Độ có tài xế cho khách Việt: đón sân bay Delhi, đền Taj Mahal, Jaipur, hành hương tứ động tâm. Giá 2027 theo đồng, xe 4 đến 26 chỗ, visa.",
  metaDescriptionShort: "Taxi có tài xế từ Delhi cho khách Việt và đoàn hành hương, giá theo đồng",
  primaryKeyword: "du lịch Ấn Độ",
  secondaryKeywords: [
    "taxi Ấn Độ", "tour Ấn Độ", "tour hành hương Ấn Độ", "tứ động tâm", "Bồ Đề Đạo Tràng", "đền Taj Mahal", "tam giác vàng Ấn Độ", "taxi Delhi",
    "sân bay New Delhi", "visa Ấn Độ", "thời tiết Ấn Độ", "vé máy bay đi Ấn Độ", "sông Hằng", "tour đoàn", "tour Ladakh",
  ],
  intro:
    "Bạn sắp bay từ Hà Nội hoặc TP. Hồ Chí Minh sang Delhi? Đặt **taxi có tài xế riêng** để đón ở sân bay, đi đền Taj Mahal trong ngày hoặc đưa cả đoàn đến các Phật tích. Giá được gửi bằng văn bản trước chuyến đi. Tìm xe ở ô phía trên hoặc [gửi lịch trình qua WhatsApp](" + WA + ").",
  ui: {
    hub: "Du khách quốc tế",
    relatedServices: "Dịch vụ liên quan",
    moreWays: "Các lựa chọn di chuyển khác",
    searchBook: "Tìm & Đặt xe",
    otherCountries: "Bạn đến từ quốc gia khác?",
    allCountries: "Tất cả quốc gia",
    faqTitle: "Câu hỏi thường gặp về taxi và du lịch Ấn Độ",
  },
  sections: [
    {
      kind: "intro",
      heading: "Taxi có tài xế cho chuyến du lịch Ấn Độ",
      blocks: [
        p("**Go India Cab là công ty taxi ở Delhi, chuyên chở khách đi khắp miền Bắc Ấn Độ.** Bạn thuê nguyên một chiếc xe kèm tài xế. Xe có thể đón bạn ở sân bay, chở bạn tham quan Delhi trong ngày, hoặc theo cả đoàn suốt mười ngày hành hương. Bạn không phải ghép xe với người lạ."),
        p("Bạn chọn thành phố, khách sạn và giờ khởi hành. Tài xế lo đường đi, chỗ đỗ và trạm thu phí. Muốn dừng uống trà, chụp ảnh hay tìm nhà vệ sinh, bạn chỉ cần nói một tiếng."),
        p("Chúng tôi không bán tour trọn gói, không bán vé máy bay và không đặt phòng khách sạn. Phần việc của chúng tôi là xe, tài xế và một báo giá rõ ràng. Văn phòng trả lời bằng tiếng Anh và tiếng Hindi. Tài xế nói tiếng Hindi, phần lớn biết tiếng Anh cơ bản, và không ai nói tiếng Việt. Một ứng dụng dịch trên điện thoại là đủ cho những trao đổi hằng ngày."),
      ],
    },
    {
      kind: "other",
      heading: "Giá taxi Ấn Độ 2027 cho từng loại xe",
      blocks: [
        p(`**Thuê taxi có tài xế đi ngoài Delhi có giá từ ${g(3250)} một ngày cho xe sedan.** Mức này gồm 250 km, nhiên liệu và phụ cấp tài xế. Giá tính cho cả xe, không tính theo đầu người, nên đi càng đông thì mỗi người trả càng ít.`),
        fleetTable("vi", [5, 7], "Giá mỗi xe khi khởi hành từ Delhi, tính 250 km một ngày và ₹500 phụ cấp tài xế một ngày. Tỷ giá ₹1 = 277 đồng (31/12/2026). Chưa gồm phí cầu đường, đỗ xe, thuế bang và GST."),
        p("Nếu lịch trình chạy nhiều hơn 250 km một ngày, phần vượt được tính theo giá mỗi km trong bảng. Vì vậy hãy gửi đủ các điểm dừng khi hỏi giá, kể cả những điểm bạn chưa chắc chắn."),
        h3("Giá những chặng khách Việt hay hỏi"),
        table(
          ["Chuyến đi", "Quãng đường", "Sedan", "Innova Crysta"],
          [
            ["Delhi đi Agra, một chiều", "230 km", g(4284), "Hỏi báo giá"],
            ["Delhi đi Agra và về trong ngày", "460 km", g(6048), g(9576)],
            ["Delhi, Agra, Jaipur trong 5 ngày", "Khoảng 750 km và đi lại trong thành phố", g(16250), g(22500)],
            ["Delhi và Rishikesh trong 3 ngày", "Khoảng 480 km", g(9750), g(13500)],
            ["Vòng Phật tích trên đất Ấn Độ, 10 ngày", "Khoảng 2.700 km", g(34700), g(48200)],
          ],
          "Giá ước tính theo bảng giá công bố. Báo giá chính thức phụ thuộc vào điểm đón, ngày đi và số km thực tế."
        ),
        p("Xem thêm cách tính chặng Agra ở trang [giá taxi Delhi đi Agra](/delhi-to-agra-taxi-fare) (tiếng Anh)."),
      ],
    },
    {
      kind: "why",
      heading: "Nên đi taxi riêng, tàu hỏa hay mua tour Ấn Độ?",
      blocks: [
        p("Mỗi cách đi hợp với một kiểu khách. Bảng dưới đây so sánh những điều người Việt thường cân nhắc trước khi quyết định."),
        table(
          ["Tiêu chí", "Taxi có tài xế", "Tàu hỏa", "Tour ghép đoàn từ Việt Nam"],
          [
            ["Giờ đi", "Bạn tự chọn", "Theo lịch tàu, hay trễ vào mùa sương mù", "Theo chương trình chung"],
            ["Hành lý", "Để trên xe", "Tự mang lên xuống", "Để trên xe khách"],
            ["Hướng dẫn viên tiếng Việt", "Không có", "Không có", "Thường có"],
            ["Đổi lịch giữa chuyến", "Được, tính lại số km", "Phải mua vé mới", "Khó"],
            ["Hợp với", "Gia đình, nhóm bạn, đoàn chùa tự tổ chức", "Người đi một mình, chi phí thấp", "Người muốn có người lo mọi việc"],
          ],
          "So sánh chung, điều kiện từng tour do công ty du lịch quy định."
        ),
        p("Nếu đây là lần đầu bạn ra nước ngoài và không dùng được tiếng Anh, một tour Ấn Độ có trưởng đoàn người Việt sẽ dễ hơn. Nếu nhóm bạn có một người nói được tiếng Anh, thuê taxi riêng cho phép đi chậm lại, ở lâu hơn tại nơi mình thích và bỏ qua các điểm mua sắm."),
        p("Một số công ty du lịch và chùa ở Việt Nam tự đặt khách sạn, hướng dẫn viên rồi thuê xe của chúng tôi cho phần đường bộ. Cách này cũng được, chỉ cần một người đại diện chốt lịch trình với văn phòng."),
      ],
    },
    {
      kind: "airport",
      heading: "Đón taxi tại sân bay New Delhi",
      blocks: [
        p("Chuyến bay từ Việt Nam hạ cánh ở **sân bay quốc tế Indira Gandhi**, mã sân bay là **DEL**. Các chuyến quốc tế dùng nhà ga số 3. Từ đây về khu trung tâm New Delhi mất khoảng 30 đến 60 phút, giờ cao điểm có thể lâu hơn."),
        ol(
          "Trước khi bay, gửi cho chúng tôi số hiệu chuyến bay, số người, số vali và tên khách sạn.",
          "Khi hạ cánh, làm thủ tục nhập cảnh ở quầy dành cho e-Visa rồi lấy hành lý.",
          "Bật Wi-Fi hoặc eSIM và nhắn tin cho tài xế theo số trong xác nhận.",
          "Gặp tài xế ở điểm hẹn ngoài sảnh đến, đối chiếu biển số xe rồi mới lên xe."
        ),
        p("Tài xế theo dõi giờ hạ cánh, nên chuyến bay trễ không làm bạn mất xe. Đoàn đông nên đếm lại vali trước khi rời băng chuyền, vì quay vào khu lấy hành lý sau khi đã ra ngoài rất khó. Đường đi trong nhà ga, giá đi các thành phố và cách đổi tiền có ở trang [taxi sân bay Delhi](/vi-vn/taxi-san-bay-delhi)."),
        p("Nhiều khách muốn đi thẳng đến Taj Mahal ngay khi xuống máy bay. Điều đó làm được nếu bạn đến vào buổi sáng: xem [taxi từ sân bay Delhi đi Agra](/delhi-airport-to-agra-taxi). Nếu hạ cánh sau 8 giờ tối, bạn nên ngủ lại Delhi một đêm."),
      ],
    },
    {
      kind: "other",
      heading: "Vé máy bay đi Ấn Độ từ Hà Nội và TP. Hồ Chí Minh",
      blocks: [
        p("**Từ Việt Nam có chuyến bay thẳng đến Delhi, bay khoảng bốn tiếng rưỡi đến năm tiếng.** Vietnam Airlines, Vietjet và Air India đều khai thác đường bay giữa hai nước. Số chuyến mỗi tuần thay đổi theo mùa, vì vậy hãy xem lịch trên trang của hãng trước khi chốt ngày nghỉ phép."),
        ul(
          "**Múi giờ Ấn Độ:** chậm hơn Việt Nam 1 giờ 30 phút. Khi Hà Nội là 12 giờ trưa thì Delhi là 10 giờ 30 sáng.",
          "**Chuyến đến buổi trưa:** đủ thời gian nhận phòng và ghé Cổng Ấn Độ lúc chiều muộn.",
          "**Chuyến đến ban đêm:** đặt taxi trước, đừng tìm xe lúc đã mệt.",
          "**Chuyến về rạng sáng:** hẹn xe đón trước giờ bay khoảng bốn tiếng."
        ),
        p("Đoàn hành hương nên so sánh thêm vé đến Varanasi, Gaya hoặc Kolkata. Bay vào một nơi và về từ nơi khác có thể tiết kiệm cả ngày đường, nhưng xe từ Delhi vẫn phải chạy quãng không có khách. Hãy hỏi báo giá cho cả hai phương án rồi cộng với tiền vé."),
      ],
    },
    {
      kind: "other",
      heading: "Taxi đi tour hành hương Ấn Độ: tứ động tâm",
      blocks: [
        p("**Tứ động tâm là bốn nơi gắn với cuộc đời Đức Phật: Lâm Tỳ Ni, Bồ Đề Đạo Tràng, Vườn Lộc Uyển và Câu Thi Na.** Ba nơi nằm ở Ấn Độ, riêng Lâm Tỳ Ni (Lumbini) thuộc Nepal. Nhiều đoàn đi thêm bốn thánh tích nữa để đủ tám nơi. Lịch trình 7, 10 và 12 ngày có ở trang [tour hành hương Ấn Độ bằng taxi](/vi-vn/taxi-hanh-huong-an-do-tu-dong-tam)."),
        table(
          ["Phật tích", "Tên trên bản đồ", "Sự kiện", "Đường đi"],
          [
            ["Lâm Tỳ Ni", "Lumbini, Nepal", "Đức Phật đản sinh", "Qua biên giới gần Gorakhpur"],
            ["Bồ Đề Đạo Tràng", "Bodh Gaya", "Thành đạo", "Cách Varanasi khoảng 250 km"],
            ["Vườn Lộc Uyển", "Sarnath", "Bài pháp đầu tiên", "Cách trung tâm Varanasi khoảng 10 km"],
            ["Câu Thi Na", "Kushinagar", "Nhập Niết Bàn", "Cách Gorakhpur khoảng 53 km"],
            ["Thành Xá Vệ", "Sravasti", "Tinh xá Kỳ Viên, nhiều mùa an cư", "Cách Lucknow khoảng 170 km"],
            ["Thành Vương Xá, núi Linh Thứu", "Rajgir", "Nơi giảng nhiều kinh", "Thường ghép với Nalanda trong một ngày"],
            ["Tỳ Xá Ly", "Vaishali", "Ni đoàn được thành lập", "Gần Patna"],
            ["Tăng Ca Thi", "Sankassa (Sankisa)", "Trở về từ cung trời Đao Lợi", "Cách Agra khoảng 200 km"],
          ],
          "Khoảng cách làm tròn. Các đoạn cuối là đường làng, xe chạy chậm."
        ),
        p("Từ Bồ Đề Đạo Tràng, một ngày đường đủ để thăm **núi Linh Thứu** và di tích **đại học Nalanda**, tổng cộng khoảng 160 km cả đi lẫn về. Hãy lên núi vào buổi sáng, vì đường bậc thang không có nhiều bóng mát."),
        h3("Vòng 10 ngày trên đất Ấn Độ, không qua Nepal"),
        ol(
          "Bay đến Delhi, nghỉ ngơi.",
          "Delhi đi Agra, thăm đền Taj Mahal.",
          "Agra đi Tăng Ca Thi, tối về hướng Lucknow.",
          "Lucknow đi Xá Vệ, tụng kinh chiều ở Kỳ Viên.",
          "Xá Vệ đi Câu Thi Na.",
          "Câu Thi Na đi Tỳ Xá Ly và Patna.",
          "Nalanda, Vương Xá, tối đến Bồ Đề Đạo Tràng.",
          "Trọn ngày ở Bồ Đề Đạo Tràng.",
          "Đi Varanasi, chiều thăm Vườn Lộc Uyển.",
          "Ngắm sông Hằng lúc bình minh, bay về Delhi."
        ),
        p("Đây là lịch trình khá dày. Đoàn có nhiều cụ cao tuổi nên thêm hai ngày, một ở Bồ Đề Đạo Tràng và một ở Varanasi. Từng chặng có thể xem ở trang [taxi Delhi đi Lucknow](/delhi-to-lucknow-cab-service) và [taxi Delhi đi Varanasi](/delhi-to-varanasi-cab-service)."),
      ],
    },
    {
      kind: "other",
      heading: "Tour hành hương Ấn Độ Nepal: lưu ý visa khi đi Lâm Tỳ Ni",
      blocks: [
        p("**Có e-Visa, bạn không thể nhập cảnh lại Ấn Độ bằng đường bộ từ Lâm Tỳ Ni.** Trang e-Visa chính thức chỉ cho nhập cảnh qua các sân bay và cảng biển được chỉ định. Rời Ấn Độ qua cửa khẩu đường bộ thì được, nhưng quay lại bằng đường đó thì không."),
        table(
          ["Kế hoạch", "Dùng e-Visa được không?"],
          [
            ["Chỉ đi các Phật tích trong Ấn Độ", "Được"],
            ["Ấn Độ, sang Lâm Tỳ Ni, rồi bay về Việt Nam từ Nepal", "Được"],
            ["Ấn Độ, sang Lâm Tỳ Ni, bay từ Nepal về một sân bay Ấn Độ được chỉ định", "Được, nếu visa còn hạn và còn lượt nhập cảnh"],
            ["Ấn Độ, sang Lâm Tỳ Ni, về lại Ấn Độ bằng xe", "Không. Cần xin visa thường nhiều lần"],
          ],
          "Theo quy định trên indianvisaonline.gov.in, xem ngày 31/12/2026."
        ),
        p("Nhiều đoàn chỉ biết điều này khi đã đứng ở cửa khẩu. Nếu muốn đi đủ tứ động tâm bằng đường bộ, hãy xin visa thường nhiều lần nhập cảnh tại cơ quan đại diện của Ấn Độ ở Việt Nam và nói rõ là đoàn đi qua Nepal rồi quay lại. Hồ sơ và lệ phí nằm ở trang [visa Ấn Độ cho người Việt](/vi-vn/visa-an-do-cho-nguoi-viet)."),
        p("Xe biển Ấn Độ cần giấy phép riêng để chạy sang Nepal. Nói với chúng tôi ngay từ đầu nếu lịch trình có Lâm Tỳ Ni. Khi đó, một cách đơn giản là xe đưa đoàn đến cửa khẩu và đoàn dùng xe Nepal ở phía bên kia. Visa Nepal là thủ tục khác, hãy kiểm tra trước khi đi."),
      ],
    },
    {
      kind: "other",
      heading: "Thuê xe cho tour đoàn và đoàn hành hương",
      blocks: [
        p("**Đoàn từ 6 đến 24 người nên đi chung một chiếc Tempo Traveller**, loại xe khách nhỏ có ghế ngả và điều hòa. Xe có các loại 9, 12, 16, 20 và 26 chỗ. Khi có vali lớn, hãy để trống vài ghế: xe 16 chỗ thoải mái cho 11 đến 14 người. Bảng giá từng xe và lịch mẫu có ở trang [thuê xe tour đoàn Ấn Độ](/vi-vn/thue-xe-tour-doan-an-do)."),
        p("Đoàn trên 24 người có thể đi hai xe hoặc thuê [xe buýt](/bus-rental-in-delhi). Hai xe nhỏ thường vào được sát cổng di tích hơn, còn xe buýt giúp cả đoàn ngồi cùng nhau. Xem chi tiết xe [16 chỗ](/16-seater-tempo-traveller-in-delhi) và [26 chỗ](/26-seater-tempo-traveller-in-delhi)."),
        h3("Trưởng đoàn cần chuẩn bị gì?"),
        ul(
          "Danh sách khách, số vali và tên khách sạn từng đêm, gửi trước ít nhất một tuần.",
          "Giờ thọ trai của quý thầy, quý sư cô. Muốn dùng bữa trước giờ ngọ, xe phải rời khách sạn sớm.",
          "Một người duy nhất chốt giờ xuất phát với tài xế vào mỗi tối.",
          "Túi riêng cho hoa, nhang, kinh sách và đồ cúng dường, để ở chỗ dễ lấy.",
          "Tiền mặt mệnh giá nhỏ để cúng dường và dùng nhà vệ sinh dọc đường."
        ),
        p("Chuyến công tác, khảo sát hay tour doanh nghiệp cũng dùng loại xe này. Hãy cho biết đoàn cần xuất hóa đơn cho công ty nào trước khi đặt cọc."),
        h3("Giá thuê xe chia theo đầu người"),
        table(
          ["Xe", "Số người có hành lý", "Vòng Phật tích 10 ngày, 2.700 km", "Mỗi người khi đủ khách"],
          [
            ["Tempo Traveller 12 chỗ", "10", g(64400), g(6440)],
            ["Tempo Traveller 16 chỗ", "14", g(72500), g(5179)],
            ["Tempo Traveller 20 chỗ", "18", g(80600), g(4478)],
            ["Tempo Traveller 26 chỗ", "24", g(91400), g(3808)],
          ],
          "Chỉ gồm xe, nhiên liệu và phụ cấp tài xế. Phí cầu đường, đỗ xe, thuế bang, GST, phòng và ăn uống tính riêng."
        ),
      ],
    },
    {
      kind: "city",
      heading: "Taxi Delhi đi đền Taj Mahal ở Agra",
      blocks: [
        p(`**Đền Taj Mahal nằm ở Agra, cách Delhi khoảng 230 km, đi taxi mất chừng bốn tiếng.** Xe sedan có giá từ ${g(4284)} một chiều và ${g(6048)} nếu đi về trong ngày. Đường cao tốc Yamuna rộng và dễ đi, trừ những sáng mùa đông có sương mù.`),
        ul(
          "**Ngày đóng cửa:** thứ Sáu hằng tuần. Hãy kiểm tra lịch trước khi mua vé máy bay.",
          "**Vé vào cửa:** ₹1.100 cho khách nước ngoài, thêm ₹200 nếu vào lăng chính. Trẻ dưới 15 tuổi miễn phí.",
          "**Giờ đẹp:** ngay khi mở cửa lúc mặt trời mọc, trời mát và ít người.",
          "**Không mang vào:** đồ ăn, chân máy ảnh, vật sắc nhọn. Để lại trong xe."
        ),
        p("Người Việt quen gọi đây là đền, nhưng Taj Mahal thật ra là lăng mộ mà vua Shah Jahan xây cho hoàng hậu Mumtaz Mahal. Sau Taj Mahal, bạn có thể ghé pháo đài Agra trong một tiếng rưỡi, ăn trưa rồi quay về Delhi trước giờ tan tầm."),
        p("Muốn xem giá, vé và lịch từng giờ, mở trang [taxi Delhi đi đền Taj Mahal](/vi-vn/taxi-delhi-taj-mahal-agra). Nhóm trên sáu người xem [Tempo Traveller Delhi đi Agra](/delhi-to-agra-tempo-traveller)."),
      ],
    },
    {
      kind: "outstation",
      heading: "Tam giác vàng Ấn Độ và Jaipur bằng taxi",
      blocks: [
        p(`**Tam giác vàng nối Delhi, Agra và Jaipur, và đi vừa đẹp trong năm ngày.** Đây là cung đường phổ biến nhất cho lần đầu du lịch Ấn Độ. Thuê sedan năm ngày tốn khoảng ${g(16250)}, Ertiga khoảng ${g(20000)}.`),
        p("**Jaipur** được gọi là Thành phố Hồng vì các dãy nhà trong khu phố cổ sơn màu hồng đất. Pháo đài Amber nằm trên đồi, nên đi lúc sáng sớm. Buổi chiều dành cho Hawa Mahal, cung điện thành phố và các chợ bán vải in tay, đá quý và giày da."),
        p("Còn nhiều thời gian, xe có thể chạy tiếp trong **Rajasthan**: Jodhpur với những ngôi nhà xanh, Udaipur bên hồ và Jaisalmer giữa sa mạc Thar. Cung này cần ít nhất chín đến mười ngày. Lịch trình đầy đủ có ở trang [tour Tam giác vàng Ấn Độ bằng taxi](/vi-vn/tour-an-do-tam-giac-vang). Tham khảo thêm [Golden Triangle taxi](/golden-triangle-taxi) và [taxi Delhi đi Jaipur](/delhi-to-jaipur-cab)."),
        h3("Lịch trình 5 ngày bằng taxi"),
        table(
          ["Ngày", "Chặng", "Thời gian trên xe", "Tham quan"],
          [
            ["1", "Sân bay về khách sạn ở Delhi", "Khoảng 1 giờ", "Nghỉ ngơi, Cổng Ấn Độ"],
            ["2", "Delhi", "Ngắn, tùy kẹt xe", "Qutub Minar, lăng Humayun, chợ cổ"],
            ["3", "Delhi đi Agra, 230 km", "Khoảng 4 giờ", "Pháo đài Agra, Taj Mahal lúc hoàng hôn"],
            ["4", "Agra đi Jaipur, 240 km", "5 đến 6 giờ", "Dừng ở Fatehpur Sikri"],
            ["5", "Jaipur rồi về Delhi, 280 km", "5 đến 6 giờ", "Pháo đài Amber, Hawa Mahal"],
          ],
          "Nếu có thêm một ngày, hãy ngủ hai đêm ở Jaipur."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Taxi Varanasi: sông Hằng và Vườn Lộc Uyển",
      blocks: [
        p("**Varanasi là thành phố bên sông Hằng, nơi người Hindu đến tắm, cầu nguyện và tiễn đưa người thân.** Với Phật tử, thành phố này là cửa ngõ đến Vườn Lộc Uyển (Sarnath), chỉ cách trung tâm khoảng 10 km."),
        p("Kế hoạch hợp lý là hai đêm. Chiều đầu tiên xem lễ dâng lửa Ganga Aarti ở bến Dashashwamedh. Sáng hôm sau đi thuyền từ lúc trời còn tối để ngắm mặt trời lên, rồi về ăn sáng và lên xe đi Sarnath. Bảo tàng Sarnath nghỉ thứ Sáu. Muốn đi tiếp đến Bồ Đề Đạo Tràng, xem [lịch trình hành hương tứ động tâm](/vi-vn/taxi-hanh-huong-an-do-tu-dong-tam)."),
        ul(
          "Ô tô không vào được các ngõ nhỏ gần bến sông. Đoạn cuối đi bộ hoặc đi xe ba bánh.",
          "Không chụp ảnh ở các bến hỏa táng.",
          "Hỏi giá thuyền trước khi bước xuống và thỏa thuận cho cả thuyền."
        ),
        p("Từ Delhi đến Varanasi khoảng 820 km. Đi đường bộ nên chia hai ngày, nghỉ ở Lucknow hoặc Agra. Giá xe, giờ đi thuyền và lịch 3 ngày nằm ở trang [taxi Varanasi và sông Hằng](/vi-vn/taxi-varanasi-song-hang). Nhiều khách bay một chiều rồi dùng [taxi tại Varanasi](/popular-routes/cab-service-in-varanasi)."),
      ],
    },
    {
      kind: "other",
      heading: "Taxi tham quan Delhi trong ngày",
      blocks: [
        p("Trong thành phố, bạn thuê xe theo gói giờ thay vì theo km đường dài. Tài xế chờ ở bãi đỗ khi bạn vào tham quan."),
        p("**New Delhi có gì chơi trong một ngày?** Buổi sáng đi Qutub Minar và lăng Humayun. Trưa ăn ở khu Connaught Place. Chiều thăm Bảo tàng Quốc gia, nơi có phòng trưng bày xá lợi Phật, rồi kết thúc ở Cổng Ấn Độ khi đèn vừa lên. Bảo tàng Quốc gia đóng cửa thứ Hai."),
        p("Pháo đài Đỏ, thánh đường Jama Masjid và chợ Chandni Chowk nằm gần nhau ở Old Delhi. Khu này đông và đường hẹp, nên để riêng nửa ngày. Đặt xe theo giờ ở trang [taxi tại Delhi](/cab-service-in-delhi)."),
        h3("Giá taxi Delhi theo giờ"),
        table(
          ["Xe", "8 giờ, 80 km", "10 giờ, 100 km", "Km phát sinh"],
          [
            ["Sedan (Dzire, Etios)", g(2000), g(2400), "₹12/km"],
            ["Maruti Ertiga", g(2500), g(3000), "₹15/km"],
            ["Innova Crysta", g(3500), g(4000), "₹20/km"],
            ["Tempo Traveller 12 chỗ", g(5500), g(6000), "₹25/km"],
            ["Tempo Traveller 16 chỗ", g(6000), g(6800), "₹28/km"],
          ],
          "Gói taxi trong vùng Delhi NCR, giá mỗi xe. Phí đỗ xe, cầu đường, thuế bang, phụ phí ban đêm và GST tính riêng."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Taxi lên Himalaya, Rishikesh, Kashmir và Ladakh",
      blocks: [
        p("Miền núi phía bắc hợp với người đã đi Tam giác Vàng hoặc muốn tránh nóng. Mỗi nơi cần số ngày khác nhau, đừng ghép quá nhiều vào một chuyến. Giấy phép, độ cao và an ninh được giải thích ở trang [thuê taxi đi Ladakh và Kashmir](/vi-vn/tour-ladakh-kashmir)."),
        table(
          ["Nơi đến", "Từ Delhi", "Nên dành", "Hợp với"],
          [
            ["[Rishikesh](/delhi-to-rishikesh-cab)", "240 km, 5 đến 6 giờ", "3 ngày", "Yoga Ấn Độ, thiền, sông Hằng trong xanh"],
            ["[Dharamshala](/delhi-to-dharamshala-cab-service)", "Khoảng 480 km", "4 đến 5 ngày", "Nơi Đức Đạt Lai Lạt Ma cư ngụ, văn hóa Tây Tạng"],
            ["[Shimla](/delhi-to-shimla-cab) và [Manali](/delhi-to-manali-cab)", "Hai chặng đường đèo", "7 ngày", "Rừng thông, tuyết mùa đông"],
            ["[Amritsar](/delhi-to-amritsar-cab-service)", "Khoảng 450 km, 7 đến 8 giờ", "3 ngày", "Đền Vàng Ấn Độ của đạo Sikh"],
            ["[Srinagar, Kashmir](/delhi-to-srinagar-cab-service)", "Khoảng 800 km, nên bay", "5 đến 6 ngày", "Hồ Dal, nhà thuyền, hoa tulip mùa xuân"],
            ["Leh, Ladakh", "Nên bay từ Delhi", "7 ngày", "Tu viện, hồ trên cao, đèo núi"],
          ],
          "Đường núi chạy chậm, thời gian phụ thuộc vào thời tiết và tình trạng đường."
        ),
        p("**Tour Ladakh** đang được khách Việt tìm kiếm nhiều. Cách an toàn là bay từ Delhi đến Leh, nghỉ hai ngày cho quen độ cao khoảng 3.500 mét, rồi dùng xe địa phương. Chúng tôi lo xe đón và tiễn ở Delhi cho phần đầu và phần cuối chuyến đi. Người có bệnh tim, phổi nên hỏi bác sĩ trước."),
        p("Với Kashmir, hãy đọc khuyến cáo mới nhất của Bộ Ngoại giao Việt Nam trước khi mua vé, vì tình hình an ninh có thể thay đổi nhanh."),
      ],
    },
    {
      kind: "other",
      heading: "Visa Ấn Độ cho người Việt: e-Visa, lệ phí, hồ sơ",
      blocks: [
        p("**Công dân Việt Nam mang hộ chiếu phổ thông cần visa để vào Ấn Độ.** Khách du lịch ngắn ngày thường xin e-Visa trên trang chính thức **indianvisaonline.gov.in**. Hãy nộp sớm: hạn chót là bốn ngày trước ngày đến."),
        table(
          ["Loại e-Visa du lịch", "Lệ phí", "Ghi chú"],
          [
            ["30 ngày", "Được thông báo miễn phí từ tháng 12/2026", "Bảng phí cũ trên trang chính thức vẫn ghi 10 USD (tháng 4 đến 6) và 25 USD (tháng 7 đến 3)"],
            ["1 năm", "40 USD", "Cộng phí ngân hàng khoảng 3%"],
            ["5 năm", "200 USD", "Nhiều trang vẫn ghi mức cũ 80 USD"],
          ],
          "Nguồn: bảng phí trên indianvisaonline.gov.in và VnExpress, xem ngày 31/12/2026."
        ),
        p("Về visa 30 ngày, báo VnExpress đưa tin Ấn Độ đã thêm Việt Nam vào danh sách miễn phí theo thông báo ngày 3/12/2026. Hai nguồn chưa khớp nhau, nên hãy tin con số hiện ra ở bước thanh toán. Dù miễn phí, bạn vẫn phải nộp đơn."),
        ul(
          "Hộ chiếu còn hạn ít nhất sáu tháng và còn trang trống.",
          "Ảnh chân dung nền sáng và bản chụp trang thông tin hộ chiếu, đúng định dạng trang web yêu cầu.",
          "Địa chỉ nơi ở tại Ấn Độ và một người liên hệ.",
          "Bản in giấy chấp thuận (ETA), mang theo khi ra sân bay."
        ),
        p("Nhiều trang trung gian có giao diện giống trang của chính phủ và thu thêm phí dịch vụ. Hãy nhìn kỹ địa chỉ web trước khi nhập số thẻ. Chúng tôi không làm visa, nhưng có thể gửi xác nhận đặt xe kèm lịch trình nếu bạn cần. Từng bước điền đơn, cách ghi tên và nơi nộp có ở trang [xin visa Ấn Độ](/vi-vn/visa-an-do-cho-nguoi-viet)."),
      ],
    },
    {
      kind: "other",
      heading: "Thời tiết Ấn Độ: nên đi tháng mấy?",
      blocks: [
        p("**Tháng 10 đến tháng 3 là mùa đẹp nhất để đi miền Bắc Ấn Độ.** Trời khô, nắng nhẹ, thuận lợi cho cả tham quan lẫn hành hương. Bảng sau là thời tiết Delhi, các thành phố lân cận khá giống. Bảng đủ 12 tháng kèm tuyến taxi hợp mùa có ở trang [thời tiết Ấn Độ 2027](/vi-vn/thoi-tiet-an-do)."),
        table(
          ["Tháng", "Ngày", "Đêm", "Lời khuyên"],
          [
            ["Tháng 2", "24°", "11°", "Rất dễ chịu, hợp với chuyến đi dịp Tết"],
            ["Tháng 3", "30°", "16°", "Ấm, lễ hội Holi"],
            ["Tháng 4", "37°", "21°", "Nóng, nên đi sớm nghỉ trưa"],
            ["Tháng 5 và 6", "39° đến 40°", "26° đến 28°", "Rất nóng, nên lên miền núi"],
            ["Tháng 7 và 8", "34° đến 36°", "27° đến 28°", "Mùa mưa, đường ngập từng lúc"],
            ["Tháng 9", "34°", "25°", "Mưa bớt dần"],
            ["Tháng 10", "33°", "20°", "Trời khô, bắt đầu mùa du lịch"],
            ["Tháng 11", "28°", "13°", "Đẹp, nhưng không khí ở Delhi hay ô nhiễm"],
            ["Tháng 12", "23°", "8°", "Đêm lạnh, sáng nhiều sương mù"],
          ],
          "Nhiệt độ trung bình 1991 đến 2020 của Cục Khí tượng Ấn Độ, trạm Safdarjung, làm tròn."
        ),
        p("**Tết Nguyên đán 2027 rơi vào ngày 6 tháng 2**, đúng lúc thời tiết Delhi, Agra và Bồ Đề Đạo Tràng dễ chịu. Vé máy bay và xe lớn cho dịp Tết nên đặt trước hai đến ba tháng."),
        p("Tháng 12 và tháng 1, sương mù có thể làm chậm xe và chuyến bay buổi sáng. Hãy để trống vài tiếng trong lịch và khởi hành sau khi trời quang. Khách miền Nam nên mang áo khoác dày, vì phòng khách sạn hạng thường ít khi có máy sưởi."),
        p("Muốn xem lễ hội, **Holi** năm 2027 vào khoảng 22 tháng 3 và **Diwali** vào khoảng 29 tháng 10. Trong những ngày này đường đông và nhiều nơi đóng cửa sớm."),
      ],
    },
    {
      kind: "other",
      heading: "Chi phí du lịch Ấn Độ tự túc 7 ngày bằng taxi",
      blocks: [
        p("Dưới đây là phần chi phí chúng tôi biết chắc, tính cho bốn người đi Delhi, Agra và Jaipur trong bảy ngày với một chiếc Ertiga."),
        table(
          ["Khoản chi", "Cả nhóm 4 người", "Mỗi người"],
          [
            ["Ertiga có tài xế, 7 ngày", g(28000), g(7000)],
            ["Vé Taj Mahal, có vào lăng chính", g(5200), g(1300)],
            ["Cộng", g(33200), g(8300)],
          ],
          "Chưa gồm cầu đường, đỗ xe, thuế bang, GST, vé máy bay, khách sạn, ăn uống và vé các điểm khác."
        ),
        p("Khách sạn và vé máy bay chiếm phần lớn ngân sách và thay đổi theo ngày. Để tiết kiệm, hãy tránh hai tuần cuối tháng 12, đi đủ bốn người một xe và chọn khách sạn có chỗ đỗ. **Tour Ấn Độ giá rẻ** cũng đáng xem, nhưng cần đọc kỹ phần không bao gồm: visa, tiền tip, bữa ăn và số lần ghé cửa hàng."),
        h3("Chọn 6 ngày 5 đêm hay 7 ngày?"),
        p("Sáu ngày năm đêm đủ cho Delhi, Agra và Jaipur với nhịp khá nhanh. Bảy ngày cho phép ở hai đêm tại Jaipur hoặc thêm Rishikesh. Đừng cố ghép Tam giác Vàng với Bồ Đề Đạo Tràng trong một tuần, vì quãng đường quá dài."),
      ],
    },
    {
      kind: "other",
      heading: "Chọn xe nào cho gia đình và người lớn tuổi?",
      blocks: [
        ul(
          "**Sedan:** hai đến ba người và hai vali. Rẻ nhất, hợp đường cao tốc.",
          "**Ertiga hoặc Carens:** gia đình bốn người. Khi dùng cả hàng ghế thứ ba thì gần như hết chỗ để vali.",
          "**Innova Crysta:** bốn đến năm người, ghế rộng, gầm cao. Đây là lựa chọn tốt cho ông bà và đường làng gần Phật tích.",
          "**Tempo Traveller:** từ sáu người trở lên. Bậc lên xe cao, người đau gối nên có người đỡ."
        ),
        p("Với người lớn tuổi, mỗi ngày chỉ nên ngồi xe tối đa sáu tiếng và nghỉ sau mỗi hai tiếng. Để thuốc, nước và áo khoác trong túi nhỏ cạnh ghế. Một số thánh tích có sân rộng phải đi bộ và phải cởi giày, nên hãy mang theo tất dày."),
        p("Xe không có sẵn ghế trẻ em. Gia đình có con nhỏ nên mang ghế từ nhà và báo trước để chúng tôi chọn xe có dây đai phù hợp."),
      ],
    },
    {
      kind: "other",
      heading: "Đi taxi ở Ấn Độ có an toàn không?",
      blocks: [
        p("Phần lớn chuyến đi diễn ra bình thường, nhưng giao thông Ấn Độ đông, còi nhiều và khác Việt Nam ở chỗ xe chạy bên trái. Vài thói quen đơn giản giúp bạn yên tâm hơn."),
        ul(
          "Đối chiếu biển số và tên tài xế với tin nhắn xác nhận trước khi lên xe.",
          "Chia sẻ vị trí với người nhà hoặc trưởng đoàn.",
          "Thắt dây an toàn ở cả hàng ghế sau.",
          "Đến khách sạn trước khi trời tối, nhất là ở vùng nông thôn.",
          "Từ chối người lạ nói rằng khách sạn của bạn đã đóng cửa hoặc điểm tham quan hôm nay nghỉ.",
          "Lưu số khẩn cấp **112** và số của Đại sứ quán Việt Nam tại New Delhi."
        ),
        p("Phụ nữ đi một mình nên đặt xe trước, tránh đi bộ một mình buổi tối và mặc kín vai, kín gối. Nếu có điều gì không ổn trên đường, hãy gọi văn phòng chúng tôi. Đường dây hoạt động suốt ngày đêm."),
      ],
    },
    {
      kind: "other",
      heading: "Tiền Ấn Độ, SIM và ăn uống trên đường",
      blocks: [
        p("**Đơn vị tiền Ấn Độ là rupee, viết tắt INR, ký hiệu ₹. Một rupee tương đương khoảng 277 đồng.** Để nhẩm nhanh, ₹100 là gần 28.000 đồng. Tiền đồng rất khó đổi ở Ấn Độ, nên hãy mang đô la Mỹ hoặc rút rupee ở máy ATM."),
        ul(
          "**Tiền lẻ:** giữ các tờ ₹10, ₹20, ₹50 cho nước uống, gửi giày và cúng dường.",
          "**Thẻ:** khách sạn và nhà hàng lớn nhận thẻ. Thị trấn nhỏ quanh các Phật tích chủ yếu dùng tiền mặt.",
          "**SIM và eSIM Ấn Độ:** mua eSIM trước khi bay là tiện nhất. Mua SIM tại sân bay cần hộ chiếu và phải chờ kích hoạt.",
          "**Ứng dụng:** cài WhatsApp trước khi đi, vì tài xế và khách sạn đều dùng.",
          "**Ổ cắm:** 230 V, thường là loại ba chân tròn. Mang theo đầu chuyển."
        ),
        h3("Ẩm thực Ấn Độ với người Việt"),
        p("Món ăn đậm gia vị và nhiều sữa. Người ăn chay sẽ rất dễ tìm quán, gần như thực đơn nào cũng có phần chay riêng. Nếu ngán cà ri, hãy gọi cơm trắng, đậu lăng dal và rau xào ít cay. Nhiều đoàn mang theo mì gói, muối mè và ruốc chay."),
        p("Chỉ uống nước đóng chai còn nguyên niêm phong, tránh đá viên và rau sống ở quán ven đường. Mang sẵn men tiêu hóa, thuốc đau bụng và nước rửa tay."),
      ],
    },
    {
      kind: "other",
      heading: "Cách đặt taxi từ Việt Nam",
      blocks: [
        ol(
          "Nhập điểm đón, điểm đến và ngày đi vào ô tìm kiếm, hoặc gửi lịch trình qua [WhatsApp](" + WA + ").",
          "Cho biết số người, số vali, có người lớn tuổi hay quý thầy, quý sư cô đi cùng không.",
          "Đọc báo giá: loại xe, số km, phụ cấp tài xế, những khoản tính riêng.",
          "Đặt cọc 15% để giữ xe. Phần còn lại trả theo xác nhận.",
          "Nhận tên tài xế, số điện thoại và biển số trước giờ đón."
        ),
        p("Bạn có thể viết bằng tiếng Anh đơn giản hoặc dùng công cụ dịch. Ví dụ: “Delhi airport pickup, 14 people, 14 suitcases, 10 days, Bodh Gaya, Sarnath, Kushinagar”. Chừng đó đã đủ để chúng tôi tính giá."),
        p("Nên đặt trước hai đến bốn tuần cho sedan và Innova. Với Tempo Traveller trong mùa hành hương từ tháng 11 đến tháng 2, hãy đặt trước hai tháng. Các dịch vụ khác nằm ở [trang dành cho du khách quốc tế](/international-cab-service)."),
      ],
    },
    {
      kind: "book",
      heading: "Nhận báo giá taxi cho chuyến đi của bạn",
      blocks: [
        p("Gửi ngày bay, danh sách nơi muốn đến và số người. Chúng tôi trả lời bằng loại xe phù hợp, số ngày nên đi và giá cả xe bằng rupee. Bạn chỉ đặt cọc khi đã đồng ý với báo giá."),
      ],
    },
  ],
  faqs: [
    { question: "Thuê taxi có tài xế ở Ấn Độ giá bao nhiêu một ngày?", answer: "Sedan ₹3.250, khoảng 900.000 đồng, cho 250 km ngoài Delhi. Ertiga ₹4.000 (1.108.000 đồng) và Innova Crysta ₹4.500 (1.247.000 đồng). Phí cầu đường, đỗ xe và thuế tính riêng." },
    { question: "Giá taxi từ Delhi đi Taj Mahal là bao nhiêu?", answer: "Sedan từ ₹4.284 (1.187.000 đồng) một chiều và ₹6.048 (1.675.000 đồng) đi về trong ngày." },
    { question: "Từ Delhi đến đền Taj Mahal mất bao lâu?", answer: "Khoảng bốn tiếng cho 230 km theo cao tốc Yamuna. Nên rời Delhi trước 6 giờ sáng." },
    { question: "Taj Mahal đóng cửa ngày nào?", answer: "Taj Mahal đóng cửa thứ Sáu hằng tuần." },
    { question: "Đi Ấn Độ có cần visa không?", answer: "Có. Người Việt mang hộ chiếu phổ thông cần visa. Khách du lịch thường xin e-Visa tại indianvisaonline.gov.in, chậm nhất bốn ngày trước khi đến." },
    { question: "Visa Ấn Độ bao nhiêu tiền?", answer: "E-Visa 30 ngày được thông báo miễn phí cho người Việt từ tháng 12/2026. Loại 1 năm là 40 USD và 5 năm là 200 USD, cộng phí ngân hàng. Kiểm tra số tiền ở bước thanh toán trên trang chính thức." },
    { question: "Bay từ Việt Nam sang Ấn Độ mất bao lâu?", answer: "Chuyến bay thẳng đến Delhi mất khoảng bốn tiếng rưỡi đến năm tiếng." },
    { question: "Giờ Ấn Độ chênh Việt Nam bao nhiêu?", answer: "Ấn Độ chậm hơn Việt Nam 1 giờ 30 phút." },
    { question: "Du lịch Ấn Độ tháng nào đẹp nhất?", answer: "Tháng 10 đến tháng 3. Tháng 2, tháng 3 và tháng 11 có nhiệt độ dễ chịu nhất ở Delhi, Agra và Jaipur." },
    { question: "Tứ động tâm gồm những nơi nào?", answer: "Lâm Tỳ Ni ở Nepal, Bồ Đề Đạo Tràng, Vườn Lộc Uyển (Sarnath) và Câu Thi Na (Kushinagar) ở Ấn Độ." },
    { question: "Bồ Đề Đạo Tràng ở đâu?", answer: "Ở thị trấn Bodh Gaya, bang Bihar, miền đông bắc Ấn Độ, cách sân bay Gaya khoảng 15 km và cách Varanasi khoảng 250 km." },
    { question: "Hành hương Ấn Độ cần bao nhiêu ngày?", answer: "Khoảng 10 ngày cho các Phật tích trong Ấn Độ khi khởi hành từ Delhi, và khoảng 12 ngày nếu đi thêm Lâm Tỳ Ni." },
    { question: "Có e-Visa Ấn Độ, tôi đi Lâm Tỳ Ni rồi quay lại bằng xe được không?", answer: "Không. E-Visa chỉ cho nhập cảnh qua sân bay và cảng biển được chỉ định. Muốn quay lại bằng đường bộ, bạn cần visa thường nhiều lần nhập cảnh." },
    { question: "Đoàn 25 người nên thuê xe gì?", answer: "Nếu có vali lớn, hãy chọn hai xe hoặc một xe buýt. Tempo Traveller 26 chỗ thoải mái cho 19 đến 24 người có hành lý." },
    { question: "Thuê xe 16 chỗ ở Ấn Độ giá bao nhiêu?", answer: "Tempo Traveller 16 chỗ có giá ₹6.750 (1.870.000 đồng) một ngày cho 250 km, đã gồm phụ cấp tài xế." },
    { question: "Công ty có bán tour hành hương trọn gói không?", answer: "Không. Chúng tôi chỉ cho thuê xe có tài xế. Khách sạn, chùa, bữa ăn và hướng dẫn viên do đoàn hoặc công ty du lịch đặt." },
    { question: "Tài xế có nói tiếng Việt không?", answer: "Không. Tài xế nói tiếng Hindi và phần lớn biết tiếng Anh cơ bản. Văn phòng hỗ trợ bằng tiếng Anh." },
    { question: "Tài xế ngủ ở đâu khi đi nhiều ngày?", answer: "Tài xế tự lo chỗ ngủ và bữa ăn bằng khoản phụ cấp ₹500 một ngày. Bạn không phải trả thêm phòng." },
    { question: "Một rupee Ấn Độ bằng bao nhiêu tiền Việt?", answer: "Khoảng 277 đồng theo tỷ giá ngày 31/12/2026. Ngân hàng và quầy đổi tiền áp dụng tỷ giá riêng." },
    { question: "Có thể trả tiền taxi bằng tiền Việt không?", answer: "Không. Giá tính và thanh toán bằng rupee. Nếu trả bằng thẻ Việt Nam, ngân hàng của bạn sẽ quy đổi." },
    { question: "Phải đặt cọc bao nhiêu?", answer: "15% để xác nhận xe. Phần còn lại trả theo hướng dẫn trong xác nhận." },
    { question: "Du lịch Ấn Độ tự túc có khó không?", answer: "Không quá khó nếu nhóm có người nói tiếng Anh cơ bản, đặt khách sạn trước và dùng xe có tài xế giữa các thành phố." },
  ],
}
