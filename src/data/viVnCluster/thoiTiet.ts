import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, ul, g, vnd, img, type VnPage } from "./shared"

// Climate figures: India Meteorological Department means, rounded (Delhi Safdarjung 1991 to 2020; the other stations as on chCluster/wetter.ts).
// Dates: Holi 22 March 2027 (some calendars 23), Diwali 29 October 2027, Vietnamese New Year 6 February 2027. Fares: 250 km x published day rate + ₹500.
// Keywords: Keyword Planner, location Vietnam, December 2025 to November 2026. thời tiết ấn độ, thời tiết delhi, trang phục ấn độ, lễ hội holi, lễ hội diwali 100 to 1k; thời tiết ấn độ tháng 11 10 to 100.
export const thoiTiet: VnPage = {
  slug: "thoi-tiet-an-do",
  navTitle: "Thời tiết Ấn Độ và lịch đi taxi",
  navNote: "Nhiệt độ, mưa, sương mù từng tháng và tuyến taxi hợp với mỗi mùa trong năm 2027",
  metaTitle: "Thời tiết Ấn Độ 2027 theo tháng: nên đi taxi khi nào?",
  metaDescription: "Thời tiết Ấn Độ 2027 theo từng tháng: nhiệt độ Delhi, Jaipur, Agra, mùa mưa, sương mù, nên mặc gì, tháng nào đi đâu và giá taxi có tài xế.",
  h1: "Thời tiết Ấn Độ 2027 theo tháng",
  h1Tagline: "nên đi taxi tháng nào, tuyến nào?",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "thời tiết ấn độ",
  ctaHeading: "Gửi tháng đi, nhận tuyến taxi và giá",
  intro: "Cùng một ngày tháng 1, bạn có thể tắm biển ở Goa, mặc áo khoác ở Delhi và đi trên tuyết ở Manali. Vì vậy câu hỏi đúng không phải là trời Ấn Độ thế nào, mà là **tháng đó nên đi hướng nào**. Trang này có bảng **thời tiết Ấn Độ** từng tháng, kèm tuyến **taxi có tài xế** từ Delhi hợp với mỗi mùa và giá cho cả xe.",
  heroPoints: [
    "**Đẹp nhất cho miền Bắc:** tháng 10 đến tháng 3",
    "**Dịp Tết 2027:** Delhi ban ngày 24 độ, gần như không mưa",
    "**Nóng nhất:** tháng 5, trung bình 40 độ",
    "**Mưa nhiều nhất ở Delhi:** tháng 7 và tháng 8",
    "**Sương mù:** cuối tháng 12 đến giữa tháng 1",
  ],
  quick: {
    q: "Nên đi du lịch Ấn Độ tháng nào đẹp nhất?",
    a: "**Tháng 10 đến tháng 3** là mùa đẹp nhất cho Delhi, Agra, Jaipur và Varanasi: ban ngày khoảng 20 đến 33 độ và rất ít mưa. **Tháng 2, tháng 3 và tháng 11** dễ chịu nhất. Tháng 4 đến tháng 6 nóng trên 37 độ, nên lên Shimla hoặc Manali. Tháng 7 đến tháng 9 là mùa mưa ở miền Bắc, nhưng lại là lúc Ladakh đẹp nhất.",
  },
  heroPos: "50% 45%",
  hero: img("/jp/visitor-pool-taj-mahal.webp", 1400, 933, "Trời xanh trong ở Taj Mahal, Agra", "Nữ du khách đeo kính râm tựa vào bệ đá trắng bên hồ nước, phía sau là Taj Mahal dưới trời xanh"),
  sections: [
    S("Bảng thời tiết Delhi 12 tháng",
      table(
        ["Tháng", "Ngày / đêm", "Mưa", "Ngày mưa", "Nhận xét"],
        [
          ["1", "20° / 8°", "19 mm", "2", "Lạnh, sương mù sáng"],
          ["2", "24° / 11°", "21 mm", "2", "Rất đẹp"],
          ["3", "30° / 16°", "17 mm", "2", "Ấm, nắng"],
          ["4", "37° / 21°", "16 mm", "1", "Nóng, khô"],
          ["5", "40° / 26°", "31 mm", "3", "Nóng gắt"],
          ["6", "39° / 28°", "74 mm", "5", "Nóng, chờ mưa"],
          ["7", "36° / 28°", "210 mm", "10", "Mưa, ẩm"],
          ["8", "34° / 27°", "233 mm", "10", "Mưa nhiều nhất"],
          ["9", "34° / 25°", "124 mm", "6", "Mưa thưa dần"],
          ["10", "33° / 20°", "15 mm", "1", "Khô, dễ chịu"],
          ["11", "28° / 13°", "6 mm", "0", "Đẹp, không khí bẩn"],
          ["12", "23° / 8°", "8 mm", "1", "Mát, tối lạnh"],
        ],
        "Trung bình nhiều năm của Cục Khí tượng Ấn Độ, đã làm tròn. Agra gần giống Delhi."
      ),
      "So với quê nhà: tháng 1 ở Delhi giống những ngày rét khô ở Hà Nội, còn tháng 5 thì nóng hơn bất cứ ngày bình thường nào ở TP. Hồ Chí Minh, nhưng không khí khô chứ không dính."
    ),
    S("Tháng nào đi taxi tuyến nào? Bảng chọn nhanh năm 2027",
      table(
        ["Tháng", "Tuyến từ Delhi", "Số ngày", "Sedan"],
        [
          ["1", "Jaipur, Pushkar, Udaipur, tránh sương mù", "7", g(22750)],
          ["2", "Agra, Ranthambore, Jaipur", "6", g(19500)],
          ["3", "Agra, Jaipur, dịp Holi", "5", g(16250)],
          ["4 đến 6", "Shimla và Manali", "7", g(22750)],
          ["7 và 8", "Jaipur, Udaipur mùa đồi xanh", "8", g(26000)],
          ["9", "Udaipur trước, Agra sau", "8", g(26000)],
          ["10", "Rishikesh rồi Agra", "6", g(19500)],
          ["11", "Trọn vòng Rajasthan", "12", g(39000)],
          ["12", "Jodhpur và Jaisalmer", "10", g(32500)],
        ],
        "Giá cho cả xe: tài xế, nhiên liệu, 250 km mỗi ngày. Phí đường, đỗ xe, thuế bang, GST tính riêng. ₹1 = 277 đồng (31/12/2026)."
      ),
      "Giá theo ngày của chúng tôi không đổi theo mùa. Thứ thay đổi là giá khách sạn và số xe còn trống."
    ),
    S("Ấn Độ có mấy mùa?",
      "Người Ấn chia lịch của mình thành sáu mùa, nhưng khách du lịch chỉ cần nhớ **bốn**:",
      table(
        ["Mùa", "Tháng", "Ở đồng bằng miền Bắc"],
        [
          ["Mùa đông", "12, 1, 2", "Ngày mát, đêm lạnh, sương mù"],
          ["Mùa nóng", "3, 4, 5, 6", "Nóng dần đến trên 40 độ"],
          ["Mùa mưa", "7, 8, 9", "Mưa rào, ẩm, cây cối xanh"],
          ["Sau mưa", "10, 11", "Trời quang, khô, dễ chịu"],
        ]
      ),
      "Miền Nam lệch hẳn, vì đón hai đợt mưa. Dãy Himalaya cũng có nhịp riêng. Đừng dùng dự báo của Mumbai để xếp đồ cho Delhi, hai thành phố cách nhau bằng cả chiều dài Việt Nam."
    ),
    S("Đi Ấn Độ dịp Tết 2027 thời tiết thế nào?",
      "Mùng Một Tết Đinh Mùi rơi vào **ngày 6 tháng 2 năm 2027**. Đây là một trong những tuần đẹp nhất của miền Bắc Ấn Độ: ngày khoảng 24 độ, đêm 11 độ, cả tháng chỉ chừng hai ngày mưa.",
      ul(
        "Sương mù đã tan gần hết, taxi rời Delhi lúc sáu giờ sáng không thành vấn đề.",
        "Vườn hoa ở Delhi nở rộ, đồng cải vàng dọc đường đi Agra.",
        "Vé máy bay từ Việt Nam đắt vì mọi người cùng nghỉ. Mua sớm nhất có thể.",
        "Khách sạn ở Agra và Jaipur vẫn trong mùa cao điểm."
      ),
      `Năm ngày nghỉ vừa đủ cho [tour Tam giác vàng bằng taxi](${L.triangle}), sedan ${g(16250)}. Gia đình muốn đi lễ đầu năm thì xem [tuyến hành hương tứ động tâm](${L.pilgrim}).`
    ),
    S("Thời tiết Ấn Độ tháng 11 và tháng 12",
      h3("Tháng 11"),
      "Trời khô, ngày 28 độ, đêm 13 độ. Rajasthan ở thời điểm đẹp nhất. Mặt trái là không khí Delhi: khói đốt rơm, khói xe và gió lặng làm bầu trời xám nhiều ngày. Hãy ngủ một đêm ở Delhi rồi đi ngay.",
      h3("Tháng 12"),
      "Ngày 23 độ, đêm 8 độ. Nửa đầu tháng còn nắng đẹp. Từ khoảng ngày 20, sương mù bắt đầu và khách sạn đắt vì Giáng sinh, Năm mới.",
      "Cả hai tháng đều hợp với sa mạc quanh **Jaisalmer**: ngày 26 độ, đêm khoảng 11 độ, trong lều lạnh hơn. Hãy đặt xe cho giai đoạn này trước khoảng ba tháng."
    ),
    S("Tháng 1: sương mù ảnh hưởng đến taxi và máy bay ra sao?",
      "Từ cuối tháng 12 đến giữa tháng 1, sương mù dày phủ đồng bằng từ Delhi đến Varanasi, có hôm đến gần trưa mới tan. Máy bay sáng hay trễ, tàu chậm nhiều tiếng.",
      table(
        ["Việc", "Nên làm trong tuần sương mù"],
        [
          ["Đi Agra", "Rời Delhi lúc 10 giờ thay vì 6 giờ, ngủ lại Agra"],
          ["Ngắm Taj Mahal", "Đến buổi trưa hoặc chiều, đừng chọn bình minh"],
          ["Bay nội địa", "Chọn chuyến sau 12 giờ trưa"],
          ["Bay về Việt Nam", "Đừng để chuyến nối ngắn dưới năm tiếng"],
          ["Đi đường cao tốc", "Tài xế chạy chậm, có khi dừng chờ. Đừng giục"],
        ]
      ),
      "Muốn tránh hẳn, hãy đi về phía tây nam. Udaipur tháng 1 có 25 độ và nắng, còn Jaipur 23 độ."
    ),
    {
      ...S("Mùa nóng tháng 4 đến tháng 6: còn đi được không?",
        "Được, nếu bạn sống theo giờ của người bản địa. Họ ra đường từ sáu giờ, ở trong nhà từ mười một giờ đến bốn giờ chiều, và ăn tối lúc chín giờ.",
        ol(
          "**6:00 đến 10:00:** tham quan ngoài trời.",
          "**10:00 đến 12:00:** bảo tàng hoặc di chuyển trong taxi có máy lạnh.",
          "**12:00 đến 16:30:** ăn trưa, ngủ, hồ bơi.",
          "**17:00 đến 20:00:** chợ, vườn, sân thượng."
        ),
        "Tháng 5 ở Jaipur trung bình 41 độ, Jaisalmer 42 độ, và có ngày vượt 45 độ. Gió nóng tên **loo** thổi qua đồng bằng vào buổi chiều. Người cao tuổi và trẻ dưới sáu tuổi nên chọn miền núi.",
        "Điều được lại: vé Taj Mahal không phải xếp hàng lâu, khách sạn năm sao giảm giá sâu, và đây là mùa **xoài**."
      ),
      photo: img("/tour-photos/india-gate-delhi-at-sunset.jpg", 1400, 875, "India Gate lúc hoàng hôn, giờ dễ chịu nhất mùa nóng", "Cổng India Gate ở Delhi dưới bầu trời cam lúc hoàng hôn, người dân đi dạo trên đại lộ phía trước"),
    },
    S("Mùa mưa: tháng 7, 8, 9 đi du lịch Ấn Độ có sao không?",
      "Mưa miền Bắc không giống mưa dầm miền Trung nước mình. Thường là một trận lớn một hai tiếng rồi nắng lại. Ở Delhi, tháng 8 cũng chỉ có khoảng mười ngày mưa.",
      table(
        ["Nơi", "Mưa bắt đầu", "Mưa dứt"],
        [
          ["Kerala", "Khoảng 1 tháng 6", "Có thêm đợt hai vào tháng 10, 11"],
          ["Goa, Mumbai", "Nửa đầu tháng 6", "Đầu tháng 10"],
          ["Delhi, Agra", "Cuối tháng 6", "Cuối tháng 9"],
          ["Jaipur, Udaipur", "Cuối tháng 6", "Nửa sau tháng 9"],
          ["Shimla, Manali, Rishikesh", "Cuối tháng 6", "Cuối tháng 9, dễ sạt lở"],
        ],
        "Mốc trung bình, mỗi năm lệch một hai tuần."
      ),
      "**Nên đi:** Rajasthan, vì ít mưa hơn, hồ đầy nước và đồi xanh. **Không nên:** đường núi Himachal và Uttarakhand, vì đá lở có thể giữ bạn lại hai ngày. Khu chính của vườn hổ Ranthambore cũng đóng cửa."
    ),
    {
      ...S("Thời tiết Jaipur, Udaipur và sa mạc Rajasthan",
        "Rajasthan khô hơn Delhi, nắng quanh năm và chênh lệch ngày đêm lớn.",
        table(
          ["Tháng", "Jaipur", "Udaipur", "Jaisalmer"],
          [
            ["1", "23° / 8°", "25° / 8°", "23° / 9°"],
            ["3", "32° / 17°", "34° / 16°", "33° / 18°"],
            ["5", "41° / 27°", "40° / 26°", "42° / 27°"],
            ["7", "35° / 26°", "32° / 25°", "38° / 27°"],
            ["10", "34° / 20°", "33° / 18°", "36° / 22°"],
            ["12", "25° / 10°", "26° / 9°", "26° / 11°"],
          ],
          "Nhiệt độ ngày / đêm, trung bình nhiều năm, đã làm tròn."
        ),
        "**Udaipur** dễ chịu nhất vào mùa mưa nhờ hồ và đồi. **Jodhpur** và **Jaisalmer** chỉ nên đi từ tháng 11 đến tháng 2. Từ Delhi đến Jaisalmer là hai ngày đường, nên đừng xếp vào chuyến dưới chín ngày."
      ),
      photo: img("/tour-photos/udaipur-lakeside-palace-pool-and-domes.jpg", 1100, 800, "Khách sạn kiểu cung điện bên hồ, Udaipur", "Dãy mái vòm vàng, hoa giấy và hồ bơi của một khách sạn kiểu cung điện bên hồ ở Udaipur, trời xanh"),
    },
    S("Thời tiết Varanasi và các đất Phật",
      "Bodh Gaya, Varanasi, Câu Thi Na nằm ở phía đông đồng bằng sông Hằng, ẩm hơn Delhi một chút. Mùa hành hương từ **tháng 11 đến tháng 2** cũng là mùa đông các chùa đông khách quốc tế nhất.",
      ul(
        "**Tháng 11 và tháng 2:** mát, ít sương, hợp với các cụ.",
        "**Cuối tháng 12, đầu tháng 1:** lạnh hơn nhiều người nghĩ. Sàn đá ở chùa rất buốt, nhớ mang tất dày.",
        "**Tháng 4 đến tháng 6:** trên 40 độ, đi chân trần trên sân tháp dễ bỏng.",
        "**Tháng 7 đến tháng 9:** sông Hằng dâng, thuyền ở Varanasi có thể ngừng."
      ),
      "Xem giờ lễ, thuyền và bến sông theo mùa ở trang [taxi Varanasi và sông Hằng](" + L.varanasi + ")."
    ),
    {
      ...S("Himalaya: tuyết ở Shimla, Manali và mùa đẹp của Ladakh",
        "Muốn thấy **tuyết**, hãy đi từ cuối tháng 12 đến tháng 2. Shimla tháng 1 chỉ 9 độ vào ban ngày. Tuyết rơi theo đợt, không theo lịch nghỉ, nên hãy coi đó là quà chứ đừng coi là lời hứa.",
        table(
          ["Nơi", "Mùa đẹp", "Đi taxi được không?"],
          [
            ["Rishikesh", "Tháng 10 đến tháng 3", "Quanh năm, cẩn thận mùa mưa"],
            ["Shimla", "Tháng 4 đến 6, tháng 10", "Được, đoạn cuối có thể đổi xe khi tuyết dày"],
            ["Manali", "Tháng 4 đến 6, tháng 10, tuyết tháng 1", "Được, chừa một ngày dự phòng"],
            ["Ladakh", "Tháng 6 đến tháng 9", "Đường đèo chỉ mở theo mùa"],
          ]
        ),
        "Leh nằm sau dãy núi nên gần như không mưa. Khi Delhi ẩm ướt giữa tháng 7, nơi đó nắng 29 độ. Độ cao, giấy phép và tình hình đường sá có ở trang [thuê taxi đi Ladakh và Kashmir](" + L.ladakh + ")."
      ),
      photo: img("/tour-photos/shimla-mall-road-corner-building-in-snow.jpg", 547, 365, "Phố Mall Road ở Shimla ngày tuyết rơi", "Người đi bộ che ô trên con phố phủ tuyết ở Shimla, bên cạnh một tòa nhà cổ mái tròn"),
    },
    S("Miền Nam: Goa và Kerala theo tháng",
      table(
        ["Tháng", "Goa", "Kochi, Kerala"],
        [
          ["1", "32° / 20°, không mưa", "34°, 2 mm"],
          ["Giữa mùa mưa", "Tháng 7: 29°, 995 mm", "Tháng 6: 31°, 596 mm"],
          ["10", "32°, 125 mm", "32°, 343 mm"],
          ["12", "32° / 21°, 17 mm", "33°, 53 mm"],
        ],
        "Trung bình nhiều năm, đã làm tròn."
      ),
      "Biển Goa đẹp từ tháng 11 đến tháng 3, nhà thuyền Kerala từ tháng 12 đến tháng 3. Bay từ Delhi khoảng hai tiếng rưỡi đến ba tiếng.",
      "Nói thật với bạn: nếu chỉ có một tuần, miền Bắc đáng hơn. Biển đẹp thì Việt Nam có sẵn, còn Taj Mahal thì không."
    ),
    S("Nên mặc gì? Đồ mang theo mùa nào thức nấy",
      table(
        ["Đi vào", "Cho vào vali", "Để ở nhà"],
        [
          ["Tháng 12 đến 2", "Áo phao mỏng, len mỏng, tất dày, khăn", "Quần đùi, dép lê làm giày chính"],
          ["Tháng 3, 10, 11", "Áo dài tay mỏng, một áo khoác nhẹ, kính râm", "Áo len dày"],
          ["Tháng 4 đến 6", "Vải lanh, cotton, mũ rộng vành, bù điện giải", "Quần jean"],
          ["Tháng 7 đến 9", "Áo mưa mỏng, sandal, túi chống nước cho điện thoại", "Giày da, đồ trắng"],
        ]
      ),
      "Quanh năm: quần qua gối và áo có tay cho đền chùa, dép dễ tháo, một chiếc khăn mỏng. Phòng khách sạn ở miền Bắc thường **không có sưởi trung tâm**, nên đồ ngủ dài tay đáng mang hơn áo khoác thứ hai."
    ),
    {
      ...S("Trang phục Ấn Độ để chụp ảnh: sari, kurta và áo dài",
        "Nhiều khách nữ thích thuê hoặc mua **sari** để chụp ở Taj Mahal. Trời quyết định chất vải hơn cả màu sắc:",
        ul(
          "**Mùa đông:** sari lụa, mặc thêm áo giữ nhiệt bên trong.",
          "**Tháng 3, 10, 11:** voan hoặc cotton in hoa, thoải mái nhất.",
          "**Mùa nóng:** kurta cotton rộng, dễ thở hơn sari.",
          "**Mùa mưa:** vải mau khô, tránh gấu váy quét đất."
        ),
        "Áo dài cũng rất đẹp trước nền đá trắng, và người Ấn hay xin chụp chung. Thay đồ ở khách sạn rồi lên taxi, vì gần cổng không có phòng thay tử tế. Gợi ý góc chụp nằm ở trang [taxi Delhi đi đền Taj Mahal](" + L.taj + ")."
      ),
      photo: img("/jp/visitors-saris-taj-mahal.webp", 1080, 720, "Nhóm nữ du khách mặc sari ở Taj Mahal", "Nhóm phụ nữ mặc sari nhiều màu đứng trước Taj Mahal dưới bầu trời trắng nhạt"),
    },
    S("Lễ hội Holi và Diwali 2027: ngày nào, trời thế nào?",
      table(
        ["Dịp", "Ngày năm 2027", "Thời tiết", "Taxi và phòng"],
        [
          ["Lễ thả diều ở Jaipur", "14 tháng 1", "Lạnh sáng, nắng trưa", "Còn dễ đặt"],
          ["Ngày Cộng hòa", "26 tháng 1", "Lạnh", "Trung tâm Delhi chặn đường"],
          ["Tết Việt Nam", "6 tháng 2", "Đẹp", "Đặt trước hai tháng"],
          ["Holi", "22 tháng 3, có nơi 23", "30 độ, nắng", "Sáng Holi xe chạy hạn chế"],
          ["Diwali", "29 tháng 10", "Dễ chịu, sau đó có khói", "Đặt trước ba tháng"],
          ["Giáng sinh, Năm mới", "25/12 đến 1/1", "Mát, có sương", "Đắt nhất năm"],
        ]
      ),
      "**Lễ hội Holi** là ngày ném bột màu. Mặc đồ cũ, bôi dầu lên tóc và da, chơi trong sân khách sạn thay vì ngoài phố đông. Taxi thường chỉ chạy lại từ đầu giờ chiều, vì cả tài xế cũng nghỉ.",
      "**Lễ hội Diwali** là đêm của đèn dầu và pháo. Đẹp nhất ở Jaipur và Udaipur. Vài ngày sau, không khí Delhi rất kém."
    ),
    S("Không khí Delhi: tháng nào nên đeo khẩu trang?",
      "Bụi mịn tăng cao từ **cuối tháng 10 đến tháng 1**, tệ nhất quanh Diwali và trong tháng 11. Người khỏe mạnh có thể cay mắt, rát họng. Người bị hen nên tránh Delhi trong những tuần này.",
      ul(
        "Mang khẩu trang N95 hoặc KF94. Khẩu trang vải không đủ.",
        "Xem chỉ số AQI trên điện thoại mỗi sáng. Trên 300 thì đổi sang việc trong nhà.",
        "Đóng cửa kính taxi và để máy lạnh lấy gió trong.",
        "Rút ngắn Delhi còn một đêm, thêm đêm ở Jaipur hoặc Udaipur."
      ),
      "Không khí sạch nhất ở Delhi là trong mùa mưa, tháng 7 đến tháng 9, vì mưa rửa bụi."
    ),
    S("Mùa cao điểm và mùa thấp điểm: tiền khác nhau chỗ nào?",
      table(
        ["Khoản", "Tháng 11 đến 2", "Tháng 4 đến 9"],
        [
          ["Taxi theo ngày", "Không đổi", "Không đổi"],
          ["Khách sạn", "Cao, kín phòng dịp lễ", "Thường giảm rõ"],
          ["Vé tham quan", "Không đổi", "Không đổi"],
          ["Vé máy bay từ Việt Nam", "Cao, nhất là dịp Tết", "Mềm hơn, trừ dịp hè"],
          ["Thời gian xếp hàng", "Lâu", "Ngắn"],
        ]
      ),
      "Tháng 3 và nửa đầu tháng 10 là điểm cân bằng: trời đẹp mà giá chưa lên đỉnh. Ai được chọn ngày nghỉ, chúng tôi khuyên hai khoảng ấy."
    ),
    S("Giá thuê taxi theo ngày cho mọi mùa",
      fleetTable("vi", [5, 7], "Cùng một giá trong cả năm. Đã gồm máy lạnh, tài xế, nhiên liệu và 250 km mỗi ngày."),
      `Bốn người đi bảy ngày bằng Ertiga trả ${g(28000)}, tức khoảng ${vnd(7000)} mỗi người. Mùa nóng và mùa mưa, đây là khoản đáng tiền nhất của chuyến đi, vì chiếc xe là chỗ mát và khô duy nhất giữa hai điểm.`,
      "Đi đông người, xem các xe 12 đến 26 chỗ ở trang [thuê xe tour đoàn Ấn Độ](" + L.group + ")."
    ),
    S("Thời tiết Ấn Độ so với Việt Nam: đổi tháng ra cảm giác",
      "Con số không nói hết. Bảng này đổi thời tiết miền Bắc Ấn Độ sang những ngày bạn đã từng sống qua:",
      table(
        ["Tháng ở Delhi", "Giống như", "Khác ở chỗ"],
        [
          ["Tháng 1", "Hà Nội những ngày rét khô", "Nắng trưa ấm hơn, sương dày hơn"],
          ["Tháng 2 và 11", "Đà Lạt mùa khô", "Bụi hơn"],
          ["Tháng 3", "Nha Trang tháng 2", "Không có gió biển"],
          ["Tháng 5", "Miền Trung mùa gió Lào", "Nóng hơn, kéo dài hơn"],
          ["Tháng 8", "TP. Hồ Chí Minh mùa mưa", "Mưa ít ngày hơn, oi hơn"],
        ],
        "So sánh theo cảm giác, không phải số đo."
      ),
      "Người miền Nam thường thấy tháng 12 và tháng 1 lạnh hơn dự tính, vì trong nhà không có sưởi. Người miền Bắc thì lại bất ngờ với nắng trưa tháng 3."
    ),
    S("Giờ mặt trời mọc và lặn: xếp giờ taxi cho khớp",
      table(
        ["Tháng", "Mặt trời mọc ở Delhi", "Mặt trời lặn", "Nên rời khách sạn"],
        [
          ["Tháng 1", "Khoảng 7:15", "Khoảng 17:45", "9:00"],
          ["Tháng 3", "Khoảng 6:30", "Khoảng 18:30", "7:00"],
          ["Tháng 6", "Khoảng 5:25", "Khoảng 19:20", "5:30"],
          ["Tháng 10", "Khoảng 6:20", "Khoảng 17:55", "7:00"],
        ],
        "Giờ địa phương, giữa tháng, làm tròn."
      ),
      "Mùa đông, ngày ngắn hơn gần ba tiếng so với mùa hè. Một lịch chạy tốt vào tháng 6 có thể khiến bạn đến Jaipur trong bóng tối vào tháng 1. Vì vậy cùng một tuyến, chúng tôi gửi giờ đi khác nhau theo tháng."
    ),
    S("Chọn sai tháng rồi, vé không đổi được: cứu thế nào?",
      ol(
        "**Lỡ mua vé tháng 5:** bỏ Jaipur, đi Agra một ngày rồi lên Shimla hoặc Manali năm ngày.",
        "**Lỡ mua vé tháng 8:** đi Jaipur và Udaipur, để mỗi ngày một khoảng trống hai tiếng cho mưa.",
        "**Lỡ mua vé cuối tháng 12:** đặt Delhi và Agra vào cuối chuyến, đi Rajasthan trước.",
        "**Lỡ mua vé đầu tháng 11, sau Diwali:** ngủ gần sân bay, rời Delhi ngay sáng hôm sau.",
        "**Gặp ngày mưa lớn:** đổi thứ tự thành phố thay vì hủy. Có xe riêng, việc này chỉ cần một tin nhắn."
      ),
      "Không có tháng nào là hỏng hoàn toàn. Thời tiết Ấn Độ chỉ khó chịu khi lịch trình không chừa chỗ cho nó."
    ),
    S("Tài xế xử lý thời tiết xấu như thế nào?",
      table(
        ["Tình huống", "Tài xế làm gì", "Bạn nên"],
        [
          ["Sương mù dày", "Chạy chậm, dừng khi không thấy đường", "Không hẹn gì trước buổi trưa"],
          ["Nóng trên 42 độ", "Đi sớm và đi muộn, tìm chỗ râm", "Hai lít nước mỗi người trên xe"],
          ["Mưa ngập phố", "Tránh hầm chui", "Tính gấp đôi thời gian trong thành phố"],
          ["Mưa ở vùng núi", "Chỉ chạy ban ngày, hỏi xe chạy ngược chiều", "Chừa một đêm dự phòng"],
          ["Tuyết", "Dừng ở nơi cần xích bánh", "Đi xe địa phương đoạn cuối"],
        ]
      ),
      "Đổi giờ khởi hành vì thời tiết không mất phí. Kéo dài thêm một ngày thì tính theo giá ngày, và chúng tôi báo con số trước khi bạn quyết định."
    ),
    S("Sức khỏe theo mùa: nắng, muỗi và nước uống",
      ul(
        "**Mùa nóng:** uống trước khi khát, pha gói điện giải mỗi ngày một lần. Chóng mặt và hết mồ hôi là dấu hiệu nguy hiểm.",
        "**Mùa mưa và tháng 10:** muỗi truyền sốt xuất huyết. Bôi thuốc chống muỗi cả ban ngày, mặc áo dài tay buổi chiều.",
        "**Mùa đông:** không khí khô, dễ ho. Mang nước muối và thuốc ho quen dùng.",
        "**Quanh năm:** nước đóng chai còn niêm phong, bỏ đá viên ở quán vỉa hè, ăn đồ nóng."
      ),
      "Hỏi bác sĩ về vắc xin và thuốc khoảng sáu tuần trước chuyến đi. Cầm theo đơn thuốc bằng tiếng Anh nếu bạn dùng thuốc hằng ngày."
    ),
    S("Hạ cánh ở Delhi: mặc gì trên máy bay?",
      "Chuyến bay từ Việt Nam hay đến vào buổi tối, và đó là lúc chênh lệch lớn nhất. Rời TP. Hồ Chí Minh 31 độ, bước ra sân bay Delhi tháng 1 có thể chỉ còn 9 độ.",
      ul(
        "**Tháng 12 đến 2:** áo khoác và tất trong hành lý xách tay, không gửi theo vali.",
        "**Tháng 5, 6:** nửa đêm vẫn khoảng 30 độ, mặc áo cotton.",
        "**Tháng 7, 8:** áo mưa mỏng ở ngăn ngoài."
      ),
      "Có xe chờ sẵn thì bạn chỉ đứng ngoài trời vài phút. Cách gặp tài xế ở Terminal 3 được chỉ từng bước ở trang [taxi sân bay Delhi](" + L.airport + ")."
    ),
    S("Chuẩn bị theo lịch: trước chuyến đi bao lâu làm gì?",
      table(
        ["Trước chuyến đi", "Việc"],
        [
          ["3 tháng", "Chọn tháng, mua vé, giữ taxi nếu đi tháng 11 đến 1"],
          ["6 tuần", "Hỏi bác sĩ, đặt khách sạn ở Agra và Jaipur"],
          ["3 tuần", "Làm visa điện tử, đặt taxi cho mùa thường"],
          ["1 tuần", "Xem dự báo 7 ngày, chỉnh đồ trong vali"],
          ["3 ngày", "Khai e-Arrival Card"],
          ["1 ngày", "Nhận tên tài xế và biển số"],
        ]
      ),
      "Dự báo quá mười ngày không đáng tin, nên hãy dựa vào bảng trung bình khi chọn tháng. Phần giấy tờ xem ở [visa Ấn Độ cho người Việt](" + L.visa + ")."
    ),
    {
      ...S("Ba lịch mẫu bằng taxi: Tết, hè và cuối năm",
        ol(
          `**Tết, 5 ngày:** Delhi, Agra, Jaipur. Trời 24 độ. Sedan ${g(16250)}, Innova Crysta ${g(22500)}.`,
          `**Nghỉ hè tháng 6, 7 ngày:** Delhi, Shimla, Manali, tránh cái nóng 39 độ. Ertiga ${g(28000)}. Về trước cuối tháng 6 để tránh mưa.`,
          `**Cuối năm, 10 ngày:** Jaipur, Jodhpur, Jaisalmer, đêm sa mạc. Innova Crysta ${g(45000)}.`
        ),
        "Trong cả ba lịch, chúng tôi để ngày dài nhất rơi vào ngày thứ hai hoặc thứ ba, khi bạn đã quen giờ và chưa mệt.",
        "Muốn một lịch khác? Chỉ cần gửi tháng, số ngày và một nơi bạn nhất định muốn đến."
      ),
      photo: img("/tour-photos/jaisalmer-sandstone-rooftops-and-guests.jpg", 1230, 820, "Nắng mùa đông trên sân thượng Jaisalmer", "Hai người ngồi cười trên sân thượng giữa những ngôi nhà đá sa thạch vàng ở Jaisalmer"),
    },
    S("Hỏi tuyến taxi theo tháng của bạn",
      "Gửi qua [WhatsApp](" + WA + ") bốn thông tin: **tháng đi, số ngày, số người, ai chịu lạnh hoặc chịu nóng kém**. Chúng tôi trả lời bằng một tuyến hợp mùa, thời gian lái xe mỗi ngày và giá bằng văn bản. Đặt cọc 15% là giữ được xe.",
      "Nếu tháng bạn chọn không hợp với nơi bạn muốn, chúng tôi sẽ nói thẳng và đề nghị nơi khác. Toàn bộ dịch vụ, từ đón sân bay đến tour nhiều ngày, nằm ở trang chính [taxi du lịch Ấn Độ có tài xế](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Tháng nào thời tiết Ấn Độ đẹp nhất?", "Với Delhi, Agra và Jaipur là tháng 2, tháng 3 và tháng 11. Cả mùa từ tháng 10 đến tháng 3 đều tốt."),
    Q("Thời tiết Ấn Độ tháng 11 thế nào?", "Ở Delhi ngày 28 độ, đêm 13 độ, gần như không mưa. Không khí có thể ô nhiễm, nên đi nhanh sang Rajasthan."),
    Q("Ấn Độ có lạnh không?", "Có. Miền Bắc tháng 12 và tháng 1 đêm khoảng 8 độ, vùng núi xuống dưới 0 độ và có tuyết."),
    Q("Delhi nóng nhất tháng mấy?", "Tháng 5, trung bình ban ngày 40 độ. Có ngày vượt 45 độ."),
    Q("Mùa mưa ở Ấn Độ từ tháng mấy đến tháng mấy?", "Ở Delhi từ cuối tháng 6 đến cuối tháng 9. Kerala bắt đầu sớm hơn, khoảng ngày 1 tháng 6."),
    Q("Đi Ấn Độ tháng 7 nên đến đâu?", "Ladakh nếu bạn khỏe và quen độ cao, hoặc Jaipur và Udaipur nếu thích đi taxi thong thả qua đồi xanh."),
    Q("Muốn thấy tuyết ở Ấn Độ thì đi khi nào?", "Từ cuối tháng 12 đến tháng 2 ở Shimla và Manali. Tuyết không chắc chắn, nên để dư một hai ngày."),
    Q("Sương mù có làm hủy chuyến taxi không?", "Hiếm khi hủy, nhưng giờ đi phải lùi lại và xe chạy chậm hơn. Đổi giờ vì thời tiết không mất phí."),
    Q("Lễ hội Holi 2027 vào ngày nào?", "Ngày 22 tháng 3 năm 2027, một số lịch địa phương ghi ngày 23."),
    Q("Lễ hội Diwali 2027 vào ngày nào?", "Ngày 29 tháng 10 năm 2027. Khách sạn và xe nên đặt trước khoảng ba tháng."),
    Q("Đi Ấn Độ tháng 12 cần mang áo gì?", "Áo phao mỏng, áo len, tất dày và khăn. Buổi trưa ấm nên mặc nhiều lớp."),
    Q("Giá taxi có tăng vào mùa cao điểm không?", "Giá theo ngày của chúng tôi giữ nguyên. Nhưng xe lớn hết sớm vào tháng 11, 12 và dịp Tết."),
    Q("Tháng 4 đi Taj Mahal có nóng quá không?", "Ban ngày khoảng 37 độ. Vào lúc mở cửa và rời đi trước 9 giờ thì vẫn dễ chịu."),
    Q("Trẻ em nên đi Ấn Độ tháng nào?", "Tháng 2, tháng 3, tháng 10 và nửa đầu tháng 11: không quá nóng, không quá lạnh, ít muỗi hơn mùa mưa."),
  ],
}
