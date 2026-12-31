import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, ul, g, vnd, img, type VnPage } from "./shared"

// Published "from" fares, one way: Srinagar 14,000, Jammu 8,000, Manali 6,500 (return from 11,900 before tax). No Delhi to Leh fare is published, and tours inside Ladakh run with local cars.
// Permits: Immigration and Foreigners (Second Amendment) Order, 2026, notified 21 December 2026, read through Tusk Travel; two-person and agent rule from jtreks.co quoting District Leh. UK advice: gov.uk, read 31 December 2026.
// Vietnamese embassy warning for Jammu and Kashmir: 10 May 2025 (vietnamembassydelhi.in). Climate: means of the India Meteorological Department, rounded.
// Keywords: Keyword Planner, location Vietnam, December 2025 to November 2026. ladakh, kashmir, himalaya 1k to 10k; tour ladakh, du lịch ladakh 100 to 1k; tour kashmir 10 to 100.
export const ladakhKashmir: VnPage = {
  slug: "tour-ladakh-kashmir",
  navTitle: "Thuê taxi đi Ladakh và Kashmir",
  navNote: "Đường đi từ Delhi, giấy phép vùng biên, độ cao, tháng mở đèo và tình hình an ninh",
  metaTitle: "Tour Ladakh, Kashmir bằng taxi: đường đi, giá, giấy phép",
  metaDescription: "Du lịch Ladakh và Kashmir từ Delhi: taxi đi Manali, Srinagar, giấy phép vùng biên cho khách Việt, độ cao 3.500 m, tháng mở đèo, lịch trình 8 ngày.",
  h1: "Thuê taxi đi Ladakh và Kashmir",
  h1Tagline: "đường từ Delhi, giấy phép, độ cao và lịch trình",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "ladakh",
  ctaHeading: "Hỏi đường và giá taxi lên Himalaya",
  intro: "Hồ xanh giữa sa mạc đá, tu viện treo trên vách núi, và con đường nhựa cao hơn cả đỉnh Fansipan. **Ladakh** và **Kashmir** cùng nằm ở cực bắc Ấn Độ, nhưng là hai chuyến đi khác hẳn nhau. Trang này nói thật chặng nào **taxi từ Delhi** có ích, chặng nào nên bay, giấy tờ nào phải xin, và vì sao Kashmir cần cân nhắc kỹ về an ninh.",
  heroPoints: [
    `**Taxi Delhi đi Manali:** sedan từ ${g(6500)} một chiều`,
    `**Taxi Delhi đi Srinagar:** từ ${g(14000)} một chiều`,
    "**Mùa đi Ladakh:** tháng 6 đến tháng 9",
    "**Độ cao ở Leh:** 3.500 m, nghỉ hai ngày đầu",
    "**Pangong, Nubra:** khách Việt cần giấy phép riêng",
  ],
  quick: {
    q: "Du lịch Ladakh nên đi tháng mấy, bao nhiêu ngày và đi bằng gì?",
    a: `Đi từ **tháng 6 đến tháng 9**, dành ít nhất **7 ngày**. Cách gọn nhất là bay từ Delhi đến Leh khoảng một tiếng rưỡi, rồi dùng xe địa phương ở Ladakh. Thích đường bộ thì đi taxi Delhi đến Manali, sedan từ **${g(6500)}**, rồi đi tiếp qua các đèo. Nghỉ **hai ngày đầu** để quen độ cao. Khu Pangong và Nubra cần giấy phép vùng bảo vệ.`,
  },
  heroPos: "50% 82%",
  hero: img("/guest-photos/couple-with-go-india-cab-sedan-roof-luggage-hill-road.jpg", 1086, 1357, "Khách đi đường núi bằng taxi Go India Cab", "Hai vị khách đứng bên chiếc sedan trắng có chữ Go India Cab và giá hành lý, phía sau là vách núi Himalaya"),
  sections: [
    S("Ladakh và Kashmir khác nhau thế nào?",
      "**Ladakh là sa mạc cao nguyên theo Phật giáo Tây Tạng. Kashmir là thung lũng xanh có hồ và vườn, phần lớn người dân theo đạo Hồi.** Từ năm 2019, đây là hai vùng hành chính riêng.",
      table(
        ["", "Ladakh", "Kashmir"],
        [
          ["Thành phố chính", "Leh, 3.500 m", "Srinagar, khoảng 1.600 m"],
          ["Cảnh", "Núi trọc, hồ mặn, tu viện", "Đồng cỏ, rừng thông, hồ sen"],
          ["Mùa đẹp", "Tháng 6 đến tháng 9", "Tháng 4 đến tháng 10, tuyết từ tháng 12"],
          ["Khó nhất", "Độ cao và giấy phép", "An ninh và đường núi hay đóng"],
          ["Hợp với", "Người khỏe, thích hoang sơ", "Người thích cảnh êm đềm"],
        ]
      ),
      "Chỉ được chọn một, chúng tôi nghiêng về Ladakh cho khách Việt trong thời gian này. Lý do nằm ở phần an ninh bên dưới."
    ),
    S("Kashmir có an toàn không? Đọc trước khi mua vé",
      "Tháng 4 năm 2025, một vụ tấn công gần Pahalgam nhắm vào du khách. Ngày 10 tháng 5 năm 2025, Đại sứ quán Việt Nam tại Ấn Độ khuyên công dân không đến các khu vực có xung đột, nhất là Jammu và Kashmir. Chúng tôi chưa tìm thấy thông báo mới hơn thay thế lời khuyên đó.",
      "Đến cuối tháng 12 năm 2026, Bộ Ngoại giao Anh vẫn khuyên **không đi** Jammu và Kashmir, kể cả Srinagar, Gulmarg, Pahalgam, Sonamarg và quốc lộ Jammu đi Srinagar. Ngoại lệ là thành phố Jammu nếu đến bằng máy bay.",
      ul(
        "Xem trang của Đại sứ quán Việt Nam tại New Delhi ngay trước khi đặt vé.",
        "Hỏi công ty bảo hiểm **bằng văn bản** xem họ có chi trả ở vùng bị khuyến cáo không.",
        "Đặt phòng và vé loại hủy được.",
        "Đăng ký thông tin chuyến đi với đại sứ quán."
      ),
      "Hàng trăm nghìn người Ấn vẫn đi Kashmir mỗi năm và phần lớn trở về bình yên. Nhưng quyết định là của bạn và gia đình, và chúng tôi không thuyết phục ai đi."
    ),
    S("Giá taxi từ Delhi lên miền núi",
      table(
        ["Từ Delhi đến", "Quãng đường", "Thời gian", "Một chiều, giá từ"],
        [
          ["Manali", "530 đến 540 km", "10 đến 12 tiếng", g(6500)],
          ["Jammu", "Khoảng 590 km", "10 đến 12 tiếng", g(8000)],
          ["Srinagar", "Khoảng 800 km", "18 tiếng, chia hai ngày", g(14000)],
          ["Leh", "Khoảng 1.000 km qua Manali", "3 đến 4 ngày", "Báo giá theo yêu cầu"],
        ],
        "Giá khởi điểm cho cả xe loại nhỏ nhất. Phí cầu đường, thuế bang, đỗ xe và GST tính riêng. ₹1 = 277 đồng."
      ),
      `Manali khứ hồi bằng sedan bắt đầu khoảng ${g(11900)}, chưa thuế. Chi tiết tiếng Anh có ở trang [Delhi to Manali cab](/delhi-to-manali-cab) và [Delhi to Srinagar cab](/delhi-to-srinagar-cab-service).`,
      "Chúng tôi chưa công bố giá đi thẳng Leh, vì nó phụ thuộc vào ngày mở đèo và số đêm phải nghỉ. Hãy hỏi trước, đừng tin con số nào bạn thấy ở nơi khác gắn với tên chúng tôi."
    ),
    S("Bảng giá xe theo ngày cho chuyến Himalaya",
      "Với chuyến có nhiều điểm dừng ở Himachal hay Uttarakhand, tính theo ngày sẽ rõ hơn.",
      fleetTable("vi", [5, 8], "Mỗi ngày 250 km và ₹500 phụ cấp tài xế đã gồm. Đường núi chạy ít km hơn nhưng vẫn tính tối thiểu 250 km một ngày."),
      `Sáu người đi Innova Crysta tám ngày trả ${g(36000)}, tức khoảng ${vnd(6000)} mỗi người.`
    ),
    S("Taxi từ Delhi có chạy vòng quanh Ladakh không?",
      "Nói ngắn gọn: **chúng tôi lo phần Delhi và đường lên núi, còn trong Ladakh bạn dùng xe địa phương.** Xe từ bang khác thường bị hiệp hội taxi ở Leh phản đối khi chở khách tham quan Pangong hay Nubra.",
      table(
        ["Chặng", "Ai lo"],
        [
          ["Đón sân bay Delhi, khách sạn đêm đầu", "Go India Cab"],
          ["Delhi đến Manali hoặc Srinagar", "Go India Cab, báo giá theo ngày"],
          ["Leh đi Nubra, Pangong, Tso Moriri", "Taxi của hiệp hội Leh, theo bảng giá địa phương"],
          ["Gulmarg, Pahalgam, Sonamarg từ Srinagar", "Phần lớn là xe địa phương"],
          ["Về Delhi, đi Agra hoặc Jaipur", "Go India Cab"],
        ]
      ),
      "Có người hứa một chiếc xe duy nhất đi khắp nơi? Hãy hỏi họ đã xin phép với hiệp hội địa phương chưa, và xin câu trả lời bằng chữ."
    ),
    S("Bay đến Leh hay đi đường bộ?",
      table(
        ["Cách đi", "Ưu điểm", "Nhược điểm"],
        [
          ["Bay từ Delhi", "Khoảng 1 tiếng rưỡi, nhìn thấy cả dãy Himalaya", "Cơ thể lên 3.500 m đột ngột"],
          ["Đường Manali đi Leh", "Cảnh hùng vĩ nhất, lên cao dần", "Đèo trên 5.000 m, ngủ lều giữa đường"],
          ["Đường Srinagar đi Leh", "Lên cao từ từ nhất", "Qua vùng bị khuyến cáo an ninh"],
        ]
      ),
      "Người có một tuần nên bay cả hai chiều. Người có mười hai ngày có thể đi đường Manali lên và bay về.",
      "Chuyến bay đến Leh thường cất cánh rất sớm vì gió nổi lên vào buổi trưa, và có thể bị hủy vì thời tiết. Hãy chừa một ngày trống ở Delhi trước chuyến bay về Việt Nam. Tài xế đưa bạn ra sân bay lúc bốn giờ sáng là chuyện bình thường, xem [taxi sân bay Delhi](" + L.airport + ")."
    ),
    S("Khi nào đường lên Ladakh mở?",
      table(
        ["Tuyến", "Thường thông xe", "Đèo cao"],
        [
          ["Manali đi Leh", "Khoảng tháng 5 hoặc 6 đến tháng 10", "Baralacha La, Tanglang La"],
          ["Srinagar đi Leh", "Khoảng tháng 4 đến tháng 11", "Zoji La, Fotu La"],
          ["Leh đi Nubra", "Phần lớn quanh năm, đóng khi tuyết lớn", "Khardung La"],
          ["Leh đi Pangong", "Phần lớn quanh năm, đóng khi tuyết lớn", "Chang La"],
        ],
        "Ngày cụ thể thay đổi từng năm. Kiểm tra thông báo của cảnh sát giao thông và cơ quan làm đường BRO."
      ),
      "Tháng 12 năm 2026, đèo **Zoji La** đóng rồi mở lại nhiều lần vì tuyết. Hầm xuyên núi bên dưới đã đào thông tháng 6 năm 2026 nhưng chưa mở cho xe dân.",
      "Đừng đặt chuyến đường bộ vào đúng tuần đầu mùa. Đến khoảng 20 tháng 6, quán ăn và lều nghỉ dọc đường mới mở đủ."
    ),
    {
      ...S("Chặng Delhi đi Manali: ngày đầu tiên của chuyến Himalaya",
        "Rời Delhi lúc năm giờ sáng, bạn qua Chandigarh lúc giữa buổi, ăn trưa ở chân núi rồi theo sông Beas đi lên. **Manali** nằm ở khoảng 2.000 m, bốn bề là núi và vườn táo.",
        ol(
          "**5:00:** đón ở khách sạn, tránh giờ kẹt xe.",
          "**9:30:** nghỉ gần Chandigarh.",
          "**13:30:** ăn trưa quanh Bilaspur hoặc Sundernagar.",
          "**17:30:** qua Kullu, 40 km cuối chạy chậm.",
          "**19:00:** nhận phòng ở Manali."
        ),
        "Ở lại Manali hai đêm. Cơ thể bắt đầu quen độ cao, và bạn có một ngày cho thung lũng Solang, đền gỗ Hadimba và phố cổ. Nhiều gia đình chỉ đi đến đây rồi quay về, và đó đã là một chuyến Himalaya trọn vẹn."
      ),
      photo: img("/tour-photos/manali-snow-valley-with-visitors-and-mountains.jpg", 738, 414, "Khu chơi tuyết gần Manali", "Đông du khách trên bãi tuyết trắng gần Manali, phía sau là dãy núi phủ tuyết và rừng thông"),
    },
    S("Đường Manali đi Leh: ba ngày trên đèo",
      table(
        ["Ngày", "Chặng", "Ngủ ở", "Độ cao"],
        [
          ["1", "Manali đến Keylong hoặc Jispa, qua hầm Atal", "Jispa", "Khoảng 3.200 m"],
          ["2", "Qua Baralacha La đến Sarchu", "Lều trại", "Khoảng 4.300 m"],
          ["3", "Qua Tanglang La trên 5.000 m, xuống Leh", "Leh", "3.500 m"],
        ]
      ),
      "Đêm ở Sarchu là đêm khó nhất của cả chuyến. Lạnh, gió, và nhiều người đau đầu vì ngủ quá cao. Người khỏe có thể dậy thật sớm ở Jispa và chạy một mạch đến Leh để khỏi ngủ ở đó, nhưng là một ngày rất dài.",
      "Có một tuyến khác qua thung lũng Zanskar, đang được mở rộng. Trước khi chọn, hãy hỏi tình trạng đường trong tuần đó."
    ),
    S("Giấy phép Ladakh cho khách Việt: PAP là gì?",
      "**Người nước ngoài cần Protected Area Permit, gọi tắt là PAP, để vào các vùng gần biên giới của Ladakh.** Visa Ấn Độ chỉ cho bạn vào nước, không thay được giấy này.",
      "Quy định vừa được sửa ngày **21 tháng 12 năm 2026**. Danh sách mới gồm bốn khu: Sham, Nubra, Changthang và Kargil. Chín tu viện được nới lỏng, trong đó có Likir, Rizong, Phyang và Chemre. Điều kiện cụ thể còn cần hỏi lại.",
      table(
        ["Nơi", "Cần PAP?"],
        [
          ["Thành phố Leh", "Không, theo cách làm lâu nay"],
          ["Thung lũng Nubra", "Có"],
          ["Hồ Pangong, Tso Moriri, Tso Kar", "Có"],
          ["Hanle", "Có trong danh sách, hỏi trước xem khách nước ngoài có được vào không"],
          ["Dọc quốc lộ Kargil đi Leh", "Một số nơi, kiểm tra theo danh sách mới"],
        ]
      ),
      "Vì quy định mới chỉ có hiệu lực vài ngày, đừng dựa vào bài viết cũ. Hãy hỏi văn phòng quận Leh hoặc đại lý có đăng ký trước khi trả tiền cho chuyến đi."
    ),
    S("Xin giấy phép PAP: thủ tục và thời gian",
      ol(
        "Chọn một **đại lý du lịch có đăng ký ở Leh**. Cá nhân thường không tự nộp được.",
        "Gửi bản chụp hộ chiếu và visa, kèm ảnh thẻ.",
        "Ghi đúng các vùng định đến và ngày đi.",
        "Chờ khoảng một đến hai ngày làm việc.",
        "In nhiều bản, vì mỗi trạm kiểm soát giữ một bản."
      ),
      "Theo các nguồn hướng dẫn, giấy chỉ cấp cho **nhóm từ hai người trở lên**. Đi một mình, bạn có thể nhờ đại lý ghép hồ sơ với khách khác.",
      "Hộ chiếu Việt Nam không nằm trong danh sách các nước phải xin qua bộ ở New Delhi mà chúng tôi đọc được. Dù vậy, hãy để đại lý xác nhận. Hai ngày nghỉ để quen độ cao cũng chính là hai ngày chờ giấy, nên bạn không mất thêm thời gian. Còn visa thì làm từ nhà, theo trang [visa Ấn Độ cho người Việt](" + L.visa + ")."
    ),
    S("Say độ cao ở Leh: dấu hiệu và cách phòng",
      "Leh cao hơn đỉnh Fansipan khoảng 350 mét, và bạn sẽ ngủ ở đó. Tuổi trẻ hay thể lực tốt không bảo vệ được ai.",
      table(
        ["Dấu hiệu", "Nên làm"],
        [
          ["Đau đầu nhẹ, khó ngủ, chán ăn", "Nghỉ, uống nước, không lên cao hơn"],
          ["Nôn, chóng mặt, đau đầu không giảm", "Gặp bác sĩ, chuẩn bị xuống thấp"],
          ["Khó thở khi ngồi yên, ho, lú lẫn, đi loạng choạng", "Cấp cứu, xuống thấp ngay, gọi 112"],
        ]
      ),
      ul(
        "Hai ngày đầu chỉ đi dạo quanh phố, không leo dốc.",
        "Không rượu bia, không thuốc ngủ trong những đêm đầu.",
        "Ngày thứ ba mới qua đèo Khardung La, và không dừng trên đèo quá hai mươi phút.",
        "Hỏi bác sĩ ở Việt Nam về thuốc phòng ngừa ít nhất hai tuần trước chuyến đi."
      ),
      "Người có bệnh tim, bệnh phổi, phụ nữ mang thai và trẻ nhỏ cần ý kiến bác sĩ trước khi mua vé. Đây là thông tin chung, không thay cho lời khuyên y tế."
    ),
    S("Lịch trình du lịch Ladakh 8 ngày từ Delhi",
      table(
        ["Ngày", "Hành trình", "Ghi chú"],
        [
          ["1", "Đến Delhi, taxi về khách sạn gần sân bay", "Ngủ sớm"],
          ["2", "Bay sáng đến Leh, nghỉ cả ngày", "Nộp hồ sơ PAP"],
          ["3", "Dạo Leh, tháp Shanti lúc chiều", "Vẫn nghỉ"],
          ["4", "Tu viện Thiksey, Hemis, cung điện Shey", "Dưới 3.700 m"],
          ["5", "Qua Khardung La đến Nubra", "Cồn cát, lạc đà hai bướu"],
          ["6", "Nubra về Leh, hoặc đi thẳng Pangong", "Tùy tình trạng đường"],
          ["7", "Pangong rồi về Leh", "Xuất phát lúc sáu giờ"],
          ["8", "Bay về Delhi", "Chừa thêm một ngày nếu được"],
        ]
      ),
      "Thêm hai ngày, bạn sẽ ngủ được một đêm bên Pangong thay vì đi về trong ngày. Bớt một ngày thì bỏ Nubra hoặc Pangong, đừng bỏ ngày nghỉ đầu tiên."
    ),
    S("Tu viện Phật giáo ở Ladakh: nơi người Việt thấy gần gũi",
      "Người Ladakh theo Phật giáo Tây Tạng. Cờ cầu nguyện bay trên từng cây cầu, và buổi sáng ở tu viện bắt đầu bằng tiếng tù và dài.",
      ul(
        "**Thiksey:** mười hai tầng trên sườn đồi, có tượng Di Lặc cao khoảng mười lăm mét. Lễ sáng khoảng sáu, bảy giờ.",
        "**Hemis:** tu viện giàu có nhất vùng, có lễ hội mặt nạ vào mùa hè.",
        "**Likir:** tượng Di Lặc ngoài trời, nằm trong danh sách được nới lỏng.",
        "**Alchi:** tranh tường gần một nghìn năm tuổi. Không chụp ảnh bên trong."
      ),
      "Đi theo chiều kim đồng hồ quanh tháp và bánh xe cầu nguyện, bỏ mũ và giày, không quay lưng vào tượng khi chụp ảnh. Muốn thăm những nơi Đức Phật từng sống thì đó là một chuyến khác, ở vùng đồng bằng: xem [taxi hành hương tứ động tâm](" + L.pilgrim + ")."
    ),
    S("Hồ Pangong, thung lũng Nubra và những con đèo",
      h3("Hồ Pangong"),
      "Hồ nước lợ ở khoảng 4.200 m, dài hơn một trăm cây số, phần lớn nằm bên kia đường biên. Màu nước đổi từ xanh ngọc sang xanh đen trong một buổi. Từ Leh đi mất năm đến sáu tiếng.",
      h3("Thung lũng Nubra"),
      "Thấp hơn Leh một chút, nên ngủ dễ hơn. Có cồn cát ở Hunder, tu viện Diskit với tượng Di Lặc nhìn xuống sông Shyok.",
      h3("Khardung La"),
      "Con đèo từng được quảng cáo là đường xe chạy cao nhất thế giới. Các phép đo sau này cho kết quả khoảng 5.360 m, và nhiều con đường khác đã cao hơn. Vẫn đáng một tấm ảnh, nhưng chỉ nhanh thôi."
    ),
    {
      ...S("Đường đi Kashmir: Delhi, Jammu rồi Srinagar",
        "Ai vẫn quyết định đi đường bộ nên biết rõ từng chặng:",
        table(
          ["Chặng", "Quãng đường", "Kiểu đường"],
          [
            ["Delhi đến Ambala", "200 km", "Cao tốc bằng phẳng"],
            ["Ambala đến Jalandhar", "180 km", "Quốc lộ, nhiều quán dhaba"],
            ["Jalandhar đến Jammu", "210 km", "Đồng bằng, chân núi"],
            ["Jammu đến Ramban", "150 km", "Đèo, hầm, dễ có đá lở"],
            ["Ramban đến Srinagar", "120 km", "Hầm Banihal, vào thung lũng"],
          ]
        ),
        "Ngủ đêm ở Jammu hoặc Udhampur, qua đoạn núi vào ban ngày. Mưa lớn hoặc đá lở có thể đóng đường cả ngày.",
        "Tàu Vande Bharat chạy Jammu đi Srinagar từ ngày 30 tháng 4 năm 2026, chưa đến năm tiếng. Vì vậy nhiều người đi [taxi đến Jammu](/delhi-to-jammu-cab-service) rồi lên tàu, hoặc bay thẳng từ Delhi khoảng một tiếng rưỡi."
      ),
      photo: img("/guest-photos/friends-with-snack-basket-innova-crysta-hill-trip.jpg", 1400, 1050, "Nhóm bạn trước chuyến đi vùng núi", "Sáu người mặc áo khoác ấm đứng trước chiếc Innova Crysta, một người cầm giỏ đồ ăn, phía sau là sườn đồi"),
    },
    S("Tour Kashmir gồm những nơi nào?",
      table(
        ["Nơi", "Từ Srinagar", "Có gì"],
        [
          ["Hồ Dal", "Trong thành phố", "Thuyền shikara, nhà thuyền, chợ rau nổi buổi sớm"],
          ["Vườn Mughal", "Quanh hồ", "Vườn bậc thang từ thế kỷ 17"],
          ["Gulmarg", "Khoảng 50 km", "Cáp treo hai chặng, tuyết và trượt tuyết"],
          ["Pahalgam", "Khoảng 90 km", "Thung lũng sông, đồng cỏ"],
          ["Sonamarg", "Khoảng 80 km", "Sông băng, cửa ngõ đi Ladakh"],
        ]
      ),
      "Ba nơi cuối thường phải đi xe địa phương theo giá niêm yết, kể cả khi bạn đến bằng taxi của mình. Cộng khoản đó vào ngân sách ngay từ đầu.",
      "Tất cả những nơi trong bảng hiện đều nằm trong vùng Anh khuyên không đến. Đọc lại phần an ninh ở trên trước khi đặt."
    ),
    S("Thời tiết Leh và Srinagar theo tháng",
      table(
        ["Tháng", "Leh, ngày / đêm", "Srinagar, ngày / đêm"],
        [
          ["Tháng 1", "2° / -13°", "8° / -2°"],
          ["Tháng 4", "15° / 2°", "21° / 8°"],
          ["Tháng 6", "24° / 11°", "29° / 15°"],
          ["Tháng 7", "29° / 16°", "30° / 18°"],
          ["Tháng 9", "23° / 9°", "28° / 13°"],
          ["Tháng 11", "11° / -7°", "16° / 1°"],
        ],
        "Trung bình nhiều năm của Cục Khí tượng Ấn Độ, đã làm tròn."
      ),
      "Leh gần như không mưa, cả năm chỉ hơn 100 mm. Trong khi đồng bằng ngập nước vào tháng 7, Ladakh vẫn nắng. Nhưng đường **từ** Manali lên lại nằm trong vùng mưa và có thể sạt lở.",
      "Hoa tulip ở Srinagar nở khoảng cuối tháng 3 đến giữa tháng 4, cây chinar đỏ lá vào cuối tháng 10. So sánh với Delhi và Jaipur ở trang [thời tiết Ấn Độ](" + L.weather + ")."
    ),
    S("Nên chọn xe nào cho đường núi?",
      table(
        ["Xe", "Đường Manali, Shimla", "Đường lên đèo cao"],
        [
          ["Sedan", "Được, tối đa 3 khách", "Không nên, gầm thấp"],
          ["Ertiga", "Tốt cho gia đình 4 người", "Tạm được khi đường khô"],
          ["Innova Crysta", "Thoải mái nhất", "Lựa chọn hợp lý nhất"],
          ["Tempo Traveller", "Được, đi chậm hơn", "Tùy tình trạng đường, hỏi trước"],
        ]
      ),
      "Người hay say xe nên ngồi ghế trước, ăn nhẹ, dừng mỗi chín mươi phút. Gừng và kẹo chua của mẹ mang theo có ích hơn bạn tưởng.",
      "Tài xế quen núi thường bấm còi trước khúc cua và tắt máy lạnh khi leo dốc. Đó là thói quen tốt, không phải keo kiệt xăng."
    ),
    {
      ...S("Muốn thấy Himalaya mà không lên quá cao?",
        "Không phải ai cũng nên đến Leh. Với ông bà, trẻ nhỏ và người ít ngày phép, ba nơi sau dễ hơn nhiều, và **taxi từ Delhi** đưa bạn đến tận khách sạn:",
        table(
          ["Nơi", "Độ cao", "Từ Delhi", "Số ngày"],
          [
            ["Rishikesh", "Khoảng 370 m", "240 km, 5 đến 6 tiếng", "3"],
            ["Shimla", "2.200 m", "350 km, 7 đến 8 tiếng", "3 đến 4"],
            ["Manali", "Khoảng 2.000 m", "540 km, 10 đến 12 tiếng", "5"],
          ]
        ),
        `Bốn ngày Shimla bằng Ertiga có giá ${g(16000)} cho cả xe. Mùa đông, tuyết thường rơi từ cuối tháng 12 đến tháng 2, nhưng không ai hẹn trước được ngày nào.`
      ),
      photo: img("/tour-photos/shimla-snow-covered-hillside-houses-among-deodars.jpg", 1200, 628, "Shimla sau một trận tuyết", "Những ngôi nhà phủ tuyết trên sườn đồi giữa rừng tuyết tùng ở Shimla, bầu trời xám nhạt"),
    },
    S("Mang gì cho chuyến Ladakh?",
      ul(
        "Áo phao mỏng, áo gió, mũ len, găng tay, kể cả tháng 7.",
        "Kính râm và kem chống nắng SPF 50, vì tia cực tím rất mạnh.",
        "Son dưỡng môi, nước muối nhỏ mũi, không khí khô đến chảy máu cam.",
        "Bình nước, viên điện giải, bánh gạo hoặc mì gói quen miệng.",
        "Tiền mặt: ATM ở Leh hay hết tiền, ngoài Leh gần như không có.",
        "Bản in giấy phép, hộ chiếu, visa.",
        "Pin dự phòng để trong túi ngủ, vì lạnh làm pin tụt nhanh."
      ),
      "**Điện thoại:** SIM trả trước mua ở bang khác thường không hoạt động ở Ladakh, Jammu và Kashmir. eSIM du lịch cũng có thể mất sóng. Hãy báo trước cho gia đình rằng im lặng vài ngày là bình thường, và dùng Wi-Fi khách sạn."
    ),
    S("Dự trù chi phí: khoản nào biết trước, khoản nào phải hỏi?",
      table(
        ["Khoản", "Biết trước được không?"],
        [
          ["Taxi Delhi đi Manali, sedan", `Có, từ ${g(6500)}`],
          ["Đón sân bay Delhi", "Có, báo giá theo địa chỉ khách sạn"],
          ["Vé máy bay Delhi đi Leh", "Thay đổi theo ngày, mua sớm hai, ba tháng"],
          ["Taxi địa phương ở Leh", "Theo bảng giá của hiệp hội từng mùa"],
          ["Giấy phép và phí đại lý", "Hỏi đại lý, xin biên lai"],
          ["Khách sạn mùa hè", "Tăng mạnh từ tháng 6 đến tháng 8"],
        ]
      ),
      "Nhóm bốn người chia tiền xe địa phương là hợp lý nhất. Đi hai người, bạn có thể hỏi khách sạn ở Leh ghép xe với khách khác.",
      "Bảo hiểm phải ghi rõ độ cao tối đa và **vận chuyển cấp cứu bằng trực thăng**. Đây là khoản không nên cắt."
    ),
    S("Tour Ladakh trọn gói từ Việt Nam hay tự ghép?",
      "Tour đoàn từ Hà Nội và TP. Hồ Chí Minh thường kéo dài tám đến mười ngày, có trưởng đoàn nói tiếng Việt và lo giấy phép. Người lần đầu lên cao, không rành tiếng Anh, sẽ thấy yên tâm.",
      "Tự ghép rẻ hơn khi có từ bốn người, và quan trọng nhất là bạn được nghỉ thêm một ngày nếu thấy mệt. Đoàn đông không chờ được một người đau đầu.",
      ul(
        "Hỏi tour: có mấy đêm ở Leh trước khi lên Pangong? Ít hơn hai đêm thì nên bỏ qua.",
        "Hỏi: có bình oxy trên xe không, ai biết dùng?",
        "Hỏi: chuyến bay bị hủy thì ai trả đêm khách sạn thêm?"
      ),
      "Đoàn riêng từ mười người cần nhiều xe ở Delhi thì xem trang [thuê xe tour đoàn](" + L.group + ")."
    ),
    S("Ghép Ladakh với Taj Mahal hay Jaipur",
      "Cùng một mùa, hai nơi có thời tiết trái ngược. Tháng 7, Leh 29 độ và khô, còn Agra 35 độ, ẩm và mưa. Vì thế hãy để phần đồng bằng thật ngắn: một ngày Agra bằng taxi là vừa, xem [taxi Delhi đi đền Taj Mahal](" + L.taj + ").",
      "Tháng 9 là lúc ghép dễ nhất: Ladakh còn mở, đồng bằng đã bớt mưa. Khi đó bạn có thể thêm cả [Tam giác vàng Delhi, Agra, Jaipur](" + L.triangle + ") trong năm ngày, tổng cộng khoảng hai tuần.",
      "Luôn đi Ladakh **trước**. Chuyến bay bị hủy thì bạn còn ngày để xoay, thay vì lỡ chuyến về Việt Nam."
    ),
    S("Hỏi giá taxi lên Himalaya",
      ol(
        "Cho biết tháng đi, số ngày, số người và tuổi người lớn nhất, nhỏ nhất.",
        "Chọn hướng: Manali, Shimla, Rishikesh, Srinagar, hay chỉ cần xe ở Delhi trước và sau chuyến bay.",
        "Nói rõ bạn đã từng lên trên 3.000 m chưa.",
        "Nhận lịch và giá bằng văn bản, đặt cọc 15%."
      ),
      "Nhắn cho chúng tôi qua [WhatsApp](" + WA + "). Chúng tôi trả lời cả khi câu trả lời là “tháng đó đừng đi đường bộ”. Các dịch vụ khác nằm ở trang chính [taxi du lịch Ấn Độ có tài xế](" + HUB + "), và những chuyến xe từ sân bay lên núi luôn nên bắt đầu sau một đêm ngủ ngon ở Delhi."
    ),
  ],
  faqs: [
    Q("Ladakh thuộc nước nào?", "Ladakh là một lãnh thổ liên bang ở cực bắc Ấn Độ, thủ phủ là Leh. Đường biên ở đây có tranh chấp nên nhiều vùng cần giấy phép."),
    Q("Tháng nào đẹp nhất để du lịch Ladakh?", "Tháng 6 đến tháng 9. Đầu tháng 9 trời trong, bớt khách và các đèo vẫn mở."),
    Q("Người Việt đi Ladakh có cần xin phép không?", "Cần visa Ấn Độ, và thêm giấy PAP cho Nubra, Pangong, Tso Moriri. Quy định vừa sửa ngày 21/12/2026, nên hỏi lại trước khi đi."),
    Q("Đi Ladakh một mình được không?", "Đến Leh thì được. Giấy phép vùng biên theo các nguồn hướng dẫn cần nhóm từ hai người, đại lý có thể ghép hồ sơ."),
    Q("Taxi Delhi đi Manali giá bao nhiêu?", `Sedan một chiều từ ${g(6500)}, khứ hồi từ khoảng ${g(11900)} chưa thuế.`),
    Q("Taxi Delhi đi Srinagar mất bao lâu?", `Khoảng 800 km, 18 tiếng lái xe, chia hai ngày. Giá một chiều từ ${g(14000)}.`),
    Q("Kashmir hiện có nên đi không?", "Đại sứ quán Việt Nam từng khuyên không đến Jammu và Kashmir hồi tháng 5/2025, và Anh vẫn khuyên không đi. Kiểm tra khuyến cáo mới nhất và bảo hiểm trước khi quyết định."),
    Q("Leh cao bao nhiêu mét?", "Khoảng 3.500 m. Hãy nghỉ hai ngày đầu trước khi lên cao hơn."),
    Q("Trẻ em đi Ladakh được không?", "Hãy hỏi bác sĩ nhi trước. Với trẻ nhỏ, Rishikesh, Shimla hoặc Manali dễ hơn nhiều."),
    Q("Hồ Pangong có đi về trong ngày được không?", "Được nhưng mất mười đến mười hai tiếng trên xe. Ngủ lại một đêm sẽ đẹp hơn nếu bạn đã quen độ cao."),
    Q("Ở Ladakh có mạng điện thoại không?", "Leh có mạng. SIM trả trước mua ở nơi khác thường không dùng được, và ở Pangong hoặc Nubra sóng rất yếu."),
    Q("Tháng 12 có đi Ladakh được không?", "Có thể bay đến Leh, nhưng ban đêm xuống dưới âm 10 độ, nhiều khách sạn đóng cửa và đường bộ thường bị tuyết chặn."),
    Q("Xe của Go India Cab có đi Pangong không?", "Không. Trong Ladakh bạn dùng taxi địa phương. Chúng tôi lo phần Delhi và đường lên núi."),
    Q("Nên mang bao nhiêu tiền mặt đến Leh?", "Đủ cho xe địa phương, ăn uống và phí giấy phép của cả chuyến, vì ATM hay hết tiền và ngoài Leh hầu như không có."),
  ],
}
