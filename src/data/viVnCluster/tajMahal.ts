import { ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, ul, g, vnd, img, type VnPage } from "./shared"

// Fares: published Delhi to Agra prices (same as svSeCluster/tajMahal.ts); tickets, hours and night viewing from the Taj Mahal and ASI pages read for that guide, December 2026.
// Keywords: Keyword Planner, location Vietnam. taj mahal 1k to 10k; đền taj mahal (ấn độ), taj mahal ấn độ, taj mahal ở đâu, lăng taj mahal, lăng mộ taj mahal, shah jahan, mumtaz mahal, agra 100 to 1k;
// đền taj mahal ở đâu, tour taj mahal, vé taj mahal, fatehpur sikri, delhi agra 10 to 100.
export const tajMahal: VnPage = {
  slug: "taxi-delhi-taj-mahal-agra",
  navTitle: "Taxi Delhi đi đền Taj Mahal",
  navNote: "Giá xe đi trong ngày và hai ngày, giờ mở cửa, vé, lịch trình từng giờ ở Agra",
  metaTitle: "Taxi Delhi đi đền Taj Mahal Agra: giá xe, vé, giờ",
  metaDescription: "Taxi từ Delhi đi đền Taj Mahal ở Agra: giá xe khứ hồi trong ngày bằng đồng, vé vào cửa, giờ mở cửa, lịch trình từng giờ và chuyện vua Shah Jahan.",
  h1: "Taxi Delhi đi đền Taj Mahal",
  h1Tagline: "xe riêng đến Agra, về trong ngày hoặc ở lại đêm",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "đền taj mahal",
  ctaHeading: "Chọn ngày, chúng tôi gửi giá taxi đi Agra",
  intro: "Từ khách sạn ở Delhi đến **đền Taj Mahal** mất khoảng bốn tiếng đi taxi. Bạn khởi hành khi trời còn tối, xem lăng lúc nắng sớm, ăn trưa ở Agra và về lại Delhi trong buổi tối. Go India Cab đưa đón tận nơi bằng xe riêng có tài xế, giá cho cả xe và được ghi rõ trước chuyến đi.",
  heroPoints: [
    `**Sedan khứ hồi trong ngày:** ${g(6048)}`,
    `**Innova Crysta khứ hồi:** ${g(9576)}`,
    "**Quãng đường:** khoảng 230 km mỗi chiều, 4 tiếng",
    `**Vé có vào lăng chính:** ${g(1300)} một người lớn`,
    "**Nghỉ:** thứ Sáu hằng tuần",
  ],
  quick: {
    q: "Đi taxi từ Delhi đến Taj Mahal hết bao nhiêu tiền và mất bao lâu?",
    a: `Taxi sedan khứ hồi trong ngày giá **${g(6048)} cho cả xe**, tối đa bốn người, còn đi một chiều là **${g(4284)}**. Từ trung tâm Delhi đến Agra khoảng **230 km, 4 tiếng** theo cao tốc Yamuna. Vé vào Taj Mahal cho khách nước ngoài là ₹1.100, thêm ₹200 nếu vào lăng chính. **Taj Mahal đóng cửa thứ Sáu.**`,
  },
  heroPos: "50% 45%",
  hero: img("/tour-photos/taj-mahal-agra-reflection-across-the-yamuna.jpg", 1400, 1000, "Taj Mahal nhìn từ bờ bên kia sông Yamuna", "Taj Mahal cùng các tòa nhà đỏ hai bên soi bóng xuống mặt sông Yamuna phẳng lặng dưới bầu trời hoàng hôn"),
  sections: [
    S("Giá taxi Delhi Agra: một chiều, trong ngày, hai ngày",
      "Giá tính cho cả xe, đã gồm nhiên liệu và tài xế.",
      table(
        ["Chuyến", "Sedan, 4 khách", "Ertiga, 6 khách", "Innova Crysta, 6 đến 7 khách"],
        [
          ["Đi về trong ngày", g(6048), g(7371), g(9576)],
          ["Hai ngày một đêm, kèm Fatehpur Sikri", g(6940), g(8560), g(9640)],
        ],
        "Chuyến hai ngày tính 540 km và hai ngày phụ cấp tài xế. Phí cao tốc, đỗ xe, thuế bang và GST tính riêng."
      ),
      `Đi một chiều bằng sedan là ${g(4284)}, hợp với người sẽ lên tàu hoặc đi tiếp từ Agra. Đoàn 9 đến 14 người nên xem xe khách nhỏ: xe 16 chỗ đi về trong ngày khoảng ${g(12250)}.`,
      `Bốn người đi sedan trong ngày thì mỗi người trả ${vnd(1512)}. So với vé tour ghép, xe riêng thường có lợi từ ba người trở lên.`
    ),
    S("Giá cả dàn xe nếu bạn đi tiếp sau Agra",
      "Agra ít khi là điểm dừng duy nhất. Nếu bạn đi thêm Jaipur hoặc Varanasi, giá theo ngày thường tiện hơn giá từng chặng:",
      fleetTable("vi", [2, 4], "250 km một ngày, đã có ₹500 phụ cấp tài xế mỗi ngày. ₹1 = 277 đồng (31/12/2026)."),
      "Cách tính và các tuyến khác nằm ở trang chính [taxi du lịch Ấn Độ có tài xế riêng](" + HUB + ")."
    ),
    S("Trọn ngày đi Taj Mahal hết bao nhiêu? Tính cho 2 và 4 người",
      table(
        ["Khoản", "2 người", "4 người"],
        [
          ["Taxi sedan khứ hồi", "₹6.048", "₹6.048"],
          ["Vé Taj Mahal, có lăng chính", "₹2.600", "₹5.200"],
          ["Vé Pháo đài Agra", "₹1.300", "₹2.600"],
          ["Bữa trưa, khoảng ₹700 mỗi người", "₹1.400", "₹2.800"],
          ["**Cộng**", "**" + g(11348) + "**", "**" + g(16648) + "**"],
          ["**Mỗi người**", "**" + vnd(5674) + "**", "**" + vnd(4162) + "**"],
        ],
        "Phí cao tốc, đỗ xe, thuế, tiền tip và hướng dẫn viên chưa nằm trong bảng."
      ),
      "Hai người đi cùng nhau trả thêm khoảng " + vnd(1512) + " mỗi người so với nhóm bốn người. Nếu gặp được một cặp khác ở khách sạn, chia xe là cách tiết kiệm đơn giản nhất. Hãy báo trước để chúng tôi biết số khách và số điểm đón."
    ),
    S("Đền Taj Mahal ở đâu?",
      "**Đền Taj Mahal ở thành phố Agra, bang Uttar Pradesh, miền Bắc Ấn Độ, bên bờ nam sông Yamuna.** Từ trung tâm Delhi đi về phía đông nam khoảng 230 km.",
      table(
        ["Điểm đón", "Đến Taj Mahal", "Thời gian lái xe"],
        [
          ["Noida", "200 km", "3 tiếng rưỡi"],
          ["Nam Delhi", "225 km", "Gần 4 tiếng"],
          ["Connaught Place", "230 km", "4 tiếng"],
          ["Sân bay Delhi", "235 km", "4 tiếng"],
          ["Gurugram", "240 km", "4 đến 4 tiếng rưỡi"],
          ["Jaipur", "240 km", "4 tiếng rưỡi"],
        ],
        "Thời gian khi đường thông, chưa tính nghỉ giữa đường."
      ),
      "Người Việt quen gọi là đền, nhưng đây là một **lăng mộ**. Bên trong không có thờ cúng như ở đền chùa. Trong khuôn viên có một nhà thờ Hồi giáo vẫn được dùng, vì vậy thứ Sáu nơi này đóng cửa với khách tham quan."
    ),
    S("Cao tốc Yamuna: bốn tiếng trên taxi trông ra sao?",
      "Tiếng đầu tiên là đường phố Delhi và Noida. Sau trạm thu phí, xe vào **cao tốc Yamuna**, con đường thẳng dài khoảng 165 km giữa ruộng lúa mì và mía. Hai bên có vài khu nghỉ với nhà vệ sinh, quán cà phê và đồ ăn nhanh.",
      ul(
        "**Dừng một lần** ở giữa đường là đủ. Dừng hai lần thì trễ giờ vắng khách ở Agra.",
        "**Nên ngồi bên trái** lúc đi buổi sáng để thấy mặt trời lên.",
        "**Tốc độ có camera.** Đừng giục tài xế chạy nhanh hơn mức cho phép.",
        "**Đoạn cuối trong Agra** hẹp và đông, mất khoảng 30 đến 40 phút dù chỉ vài cây số.",
        "**Mùa sương mù** xe chạy chậm, và cao tốc có lúc giảm tốc độ tối đa."
      ),
      "Chiều về, giờ tan tầm ở Noida thường làm bạn mất thêm nửa tiếng. Đừng đặt vé xem biểu diễn hay chuyến bay sát tối hôm đó. Ai cần ra sân bay sau khi thăm Taj Mahal nên chọn chuyến bay từ 23 giờ trở đi."
    ),
    S("4:30 sáng ở Delhi, 9 giờ sáng trước Taj Mahal: lịch đi trong ngày",
      table(
        ["Giờ", "Bạn ở đâu"],
        [
          ["4:30", "Taxi đón ở khách sạn, mang gối cổ và nước"],
          ["6:30", "Trạm nghỉ trên cao tốc, cà phê và nhà vệ sinh"],
          ["8:30", "Đến bãi xe cổng Đông, đi xe điện vào"],
          ["9:00", "Trong khuôn viên Taj Mahal, khoảng hai tiếng rưỡi"],
          ["12:00", "Ăn trưa"],
          ["13:15", "Pháo đài Agra, khoảng một tiếng rưỡi"],
          ["15:00", "Lăng Itimad-ud-Daulah, hoặc lên đường về luôn"],
          ["16:00", "Rời Agra"],
          ["20:30", "Về đến khách sạn ở Delhi"],
        ],
        "Mùa đông nên dời giờ đi thêm một tiếng vì sương mù."
      ),
      "Muốn nhìn mặt trời mọc tại Taj Mahal, bạn phải rời Delhi lúc hai giờ sáng. Chúng tôi không khuyên cách đó: bạn mệt, tài xế cũng mệt. Hãy ngủ lại Agra một đêm."
    ),
    S("Hai ngày một đêm ở Agra: chậm hơn và đẹp hơn",
      `Chỉ thêm khoảng ${vnd(892)} tiền xe sedan so với chuyến trong ngày, chưa kể tiền phòng, bạn có cả hoàng hôn lẫn bình minh.`,
      ol(
        "**Ngày 1, 8:00:** rời Delhi sau bữa sáng.",
        "**13:30:** Pháo đài Agra, khi phần lớn đoàn đã đi ăn trưa.",
        "**16:30:** vườn Mehtab Bagh bên kia sông, ngắm Taj Mahal đổi màu.",
        "**Ngày 2, 6:00:** đứng ở cổng Đông, vào Taj Mahal với nhóm khách đầu tiên.",
        "**9:30:** về khách sạn ăn sáng, trả phòng.",
        "**11:00:** Fatehpur Sikri, cách Agra 40 km.",
        "**14:00:** lên đường về Delhi, hoặc đi tiếp đến Jaipur."
      ),
      "Tài xế có phụ cấp ngày để tự lo chỗ ngủ. Bạn không phải thuê phòng cho họ."
    ),
    S("Vé Taj Mahal cho người Việt Nam",
      "Khách Việt trả mức dành cho khách nước ngoài.",
      table(
        ["Nơi", "Vé người lớn", "Bằng tiền Việt"],
        [
          ["Taj Mahal, khuôn viên", "₹1.100", vnd(1100)],
          ["Thêm lăng chính", "₹200", vnd(200)],
          ["Pháo đài Agra", "₹650", vnd(650)],
          ["Fatehpur Sikri", "₹610", vnd(610)],
          ["Itimad-ud-Daulah", "₹310", vnd(310)],
          ["Mehtab Bagh", "₹300", vnd(300)],
        ],
        "Mua cùng ngày với Taj Mahal, vài nơi giảm một ít. Trẻ dưới 15 tuổi vào miễn phí."
      ),
      "Mua trên trang của Cơ quan Khảo cổ Ấn Độ thì được bớt ₹50 và khỏi xếp hàng. Vé khách nước ngoài kèm một chai nước, bọc giày và xe điện từ bãi xe. Hãy mang hộ chiếu, vì số hộ chiếu có thể được đối chiếu ở cổng.",
      "Đừng mua lại vé của người lạ trước cổng. Vé thật chỉ bán ở quầy hoặc trên mạng."
    ),
    S("Giờ mở cửa đền Taj Mahal và ngày không nên đi",
      "**Taj Mahal mở từ 30 phút trước khi mặt trời mọc đến 30 phút trước khi mặt trời lặn, mọi ngày trừ thứ Sáu.** Quầy vé mở sớm hơn khoảng một tiếng.",
      table(
        ["Lúc", "Ánh sáng", "Lượng khách"],
        [
          ["Mở cửa đến 8:00", "Hồng nhạt rồi vàng", "Ít nhất trong ngày"],
          ["9:00 đến 11:00", "Trắng sáng, rõ nét", "Đông dần"],
          ["11:00 đến 15:00", "Gắt, bóng ngắn", "Đông nhất, sàn đá nóng"],
          ["15:30 đến lúc đóng cửa", "Vàng ấm", "Đông, nhưng thoáng dần"],
        ]
      ),
      "Nên tránh cuối tuần, ngày lễ của Ấn Độ và hai tuần cuối tháng 12. Thứ Bảy đặc biệt đông vì gom cả khách của ngày thứ Sáu. Nếu chỉ có một ngày trống và đó là thứ Sáu, hãy ở lại Delhi."
    ),
    S("Vé xem Taj Mahal ban đêm",
      "Mỗi tháng có năm đêm mở cửa quanh ngày trăng tròn: đêm rằm, hai đêm trước và hai đêm sau. Khách vào theo từng nhóm, mỗi nhóm khoảng 30 phút, từ 20:00 đến 0:00.",
      ul(
        `Vé người lớn ${g(750)}, trẻ 3 đến 15 tuổi ${g(500)}.`,
        "Không có buổi tối vào thứ Sáu và trong tháng Ramadan, năm 2027 khoảng từ 8 tháng 2 đến 9 tháng 3.",
        "Điện thoại không được mang vào. Bạn ngắm từ xa, không vào lăng.",
        "Tập trung ở Shilpgram để kiểm tra an ninh và đi xe điện."
      ),
      "Nếu chưa từng đến, hãy chọn ban ngày. Ban đêm rất yên và đẹp, nhưng không thay được chuyến thăm lúc sáng sớm."
    ),
    {
      ...S("Shah Jahan và Mumtaz Mahal: câu chuyện sau lăng mộ",
        "**Vua Shah Jahan** cho xây lăng Taj Mahal để tưởng nhớ hoàng hậu **Mumtaz Mahal**, người qua đời năm 1631 khi sinh con. Công trình bắt đầu khoảng năm 1632 và hoàn tất khoảng năm 1653.",
        "Lăng chính cao khoảng 73 mét, ốp đá cẩm thạch trắng lấy từ Makrana ở Rajasthan. Thợ khảm từng mảnh đá quý mỏng vào cẩm thạch thành cành hoa. Hãy đến gần một bông và nhìn kỹ: một cánh nhỏ có thể ghép từ hàng chục mảnh.",
        "Về già, nhà vua bị con trai Aurangzeb giam trong Pháo đài Agra. Từ một ban công ở đó, ông nhìn về phía lăng vợ qua khúc quanh của dòng sông. Khi mất, ông được chôn cạnh bà. Ngôi mộ của ông là thứ duy nhất lệch khỏi trục đối xứng của cả công trình.",
        "Chuyện vua chặt tay thợ xây được kể rất nhiều, nhưng các nhà sử học không tìm thấy bằng chứng. Chuyện về một Taj Mahal màu đen bên kia sông cũng vậy.",
        "UNESCO ghi danh Taj Mahal là di sản thế giới năm 1983. Năm 2007, nơi này được bình chọn vào danh sách bảy kỳ quan thế giới mới."
      ),
      photo: img("/my/visitor-touching-marble-flowers-taj-mahal.webp", 1400, 788, "Hoa chạm nổi trên tường cẩm thạch của Taj Mahal", "Một vị khách đứng sau lan can nhìn bức tường cẩm thạch trắng chạm nổi những cành hoa lớn"),
    },
    S("Đi trong đền Taj Mahal theo thứ tự nào?",
      ol(
        "**Cổng lớn bằng đá đỏ.** Dừng lại trong bóng tối của vòm cửa. Từ đây, lăng hiện ra trọn vẹn trong khung, và lùi vài bước thì nó như to lên.",
        "**Hồ nước giữa vườn.** Bốn khu vườn vuông tượng trưng cho vườn thiên đường. Mặt nước phẳng nhất vào sáng sớm.",
        "**Lối bên trái hoặc bên phải.** Đa số người đi thẳng ở giữa. Rẽ sang bên, bạn có bóng cây và góc chụp không vướng ai.",
        "**Nền cẩm thạch.** Bọc giày rồi lên bậc. Bốn tháp hơi nghiêng ra ngoài, để nếu đổ vì động đất thì không đè vào lăng.",
        "**Trong lăng.** Hai quan tài ở giữa là bản tượng trưng, mộ thật nằm ở tầng dưới. Người ta đi vòng quanh, không dừng lâu.",
        "**Mặt sau.** Nhìn ra sông Yamuna và Pháo đài Agra phía xa. Nhiều đoàn bỏ qua chỗ này.",
        "**Nhà thờ Hồi giáo phía tây và tòa nhà đối xứng phía đông.** Hai khung cửa đỏ là nơi chụp ảnh đẹp nhất trước khi ra."
      ),
      "Chữ viết quanh vòm cửa là kinh Koran. Các chữ ở trên cao được khắc to hơn, nên đứng dưới nhìn lên thấy đều nhau. Đó là chi tiết nhỏ mà hướng dẫn viên giỏi luôn chỉ cho khách."
    ),
    S("Đền Taj Mahal Ấn Độ qua những con số",
      table(
        ["Điều cần nhớ", "Con số"],
        [
          ["Người xây", "Vua Shah Jahan, triều Mughal"],
          ["Người được tưởng nhớ", "Hoàng hậu Mumtaz Mahal, mất năm 1631"],
          ["Thời gian xây", "Khoảng 1632 đến 1653"],
          ["Chiều cao", "Khoảng 73 mét"],
          ["Vật liệu chính", "Cẩm thạch trắng Makrana, đá sa thạch đỏ"],
          ["Di sản UNESCO", "Từ năm 1983"],
          ["Khoảng cách từ Delhi", "Khoảng 230 km"],
        ],
        "Các năm xây dựng khác nhau đôi chút giữa các nguồn."
      ),
      "Học sinh làm bài về **lăng Taj Mahal** có thể dùng bảng này. Khi trích dẫn, hãy đối chiếu thêm với trang của UNESCO."
    ),
    S("Cổng Đông, cổng Tây, cổng Nam: taxi thả ở đâu?",
      "Xe chạy xăng dầu không được đến sát lăng, phải dừng cách khoảng 500 mét. Từ bãi xe, bạn đi xe điện hoặc đi bộ.",
      table(
        ["Cổng", "Bãi xe", "Nên chọn khi"],
        [
          ["Đông", "Shilpgram", "Đến từ Delhi bằng cao tốc, hàng thường ngắn hơn"],
          ["Tây", "Amrood ka Teela", "Đến từ Pháo đài Agra hoặc trung tâm"],
          ["Nam", "Không có bãi lớn", "Chỉ dùng để ra"],
        ]
      ),
      "Chụp ảnh bãi xe và biển số taxi trước khi đi vào. Hẹn tài xế một giờ và một điểm cụ thể, vì điện thoại có lúc mất sóng giữa đám đông. Người mời chào ở bãi xe có thể nói cổng đang đóng. Cứ đi tiếp đến cổng và tự nhìn."
    ),
    S("Mang gì vào Taj Mahal, để gì lại trên xe?",
      table(
        ["Được mang", "Để lại trong taxi hoặc tủ gửi"],
        [
          ["Điện thoại, máy ảnh nhỏ", "Chân máy, gậy chụp ảnh dài, drone"],
          ["Ví, hộ chiếu, vé", "Sạc dự phòng, tai nghe, dây sạc"],
          ["Chai nước trong suốt", "Đồ ăn, kẹo, kẹo cao su"],
          ["Túi nhỏ đeo chéo", "Ba lô lớn, vali"],
          ["Thuốc cần dùng ngay", "Thuốc lá, bật lửa, dao"],
        ],
        "Danh sách có thể thay đổi. Túi càng nhỏ, qua cửa an ninh càng nhanh."
      ),
      "Hàng nam và hàng nữ kiểm tra riêng. Nếu đi cặp, hãy chia đồ trước để mỗi người tự cầm vé và hộ chiếu của mình. Bên trong lăng chính không được chụp ảnh."
    ),
    {
      ...S("Mặc áo dài chụp ảnh ở Taj Mahal",
        "Nhiều khách Việt muốn có một tấm hình áo dài trước đá trắng. Hoàn toàn được. Chỉ cần tính trước vài điều:",
        ul(
          "**Màu:** đỏ, vàng nghệ hoặc xanh ngọc nổi trên nền trắng. Áo trắng dễ chìm vào nền.",
          "**Thay đồ:** mặc sẵn từ khách sạn. Quanh cổng không có chỗ thay sạch sẽ.",
          "**Giày:** loại dễ cởi, vì lên nền lăng phải bọc giày hoặc đi chân trần.",
          "**Vị trí:** ghế đá giữa hồ, hai lối vườn bên hông, và vòm cửa nhà đỏ phía tây lúc sáng.",
          "**Thời gian:** nửa tiếng đầu tiên sau khi mở cửa. Sau tám giờ, ghế đá luôn có hàng chờ."
        ),
        "Quay quảng cáo hay dùng đạo cụ cần xin phép. Thợ ảnh tại chỗ có thẻ, hãy chốt số ảnh và giá trước khi bấm máy."
      ),
      photo: img("/guest-photos/agra-taj-mahal-guest-by-reflecting-pool.webp", 1920, 1440, "Chụp ảnh bên hồ nước trước Taj Mahal", "Nữ du khách đeo kính râm, khoác áo trắng ngồi trên thành đá bên hồ nước, phía sau là Taj Mahal và các tháp"),
    },
    S("Sau Taj Mahal: Pháo đài Agra và Itimad-ud-Daulah",
      "**Pháo đài Agra** là cung điện và doanh trại của các vua Mughal, tường đá đỏ dài hơn hai cây số. Bạn mất khoảng một tiếng rưỡi. Hãy tìm ban công Musamman Burj, nơi Shah Jahan sống những năm cuối đời.",
      "**Itimad-ud-Daulah** thường được gọi là “Taj nhỏ”. Lăng này có trước Taj Mahal, nhỏ hơn nhiều nhưng kín hoa văn khảm. Thường chỉ có vài chục khách, và bạn được yên tĩnh đúng nghĩa.",
      "Còn sức, hãy ghé **Mehtab Bagh** lúc bốn giờ chiều. Khu vườn này nằm thẳng trục với Taj Mahal qua dòng sông. Từ đây chụp ảnh không cần chen, vé cũng rẻ."
    ),
    {
      ...S("Fatehpur Sikri: thêm 40 km cho một thành phố bỏ hoang",
        "Hoàng đế Akbar xây **Fatehpur Sikri** làm kinh đô rồi rời đi chỉ sau khoảng mười lăm năm. Ngày nay, các sân đá đỏ, hồ nước và tòa Panch Mahal năm tầng vẫn đứng gần như nguyên vẹn.",
        "Chỗ này hợp với chuyến hai ngày, hoặc khi bạn từ Agra đi tiếp Jaipur vì nằm đúng trên đường. Đi trong ngày từ Delhi mà ghé thêm thì về đến khách sạn sau mười giờ đêm.",
        "Hãy cẩn thận với người tự xưng là hướng dẫn viên ở bãi xe. Người có giấy phép luôn đeo thẻ. Nếu ai mời bạn mua khăn để dâng trong đền rồi đòi thêm tiền cầu nguyện, bạn có thể từ chối."
      ),
      photo: img("/guest-photos/fatehpur-sikri-buland-darwaza-tour-group.jpg", 768, 1024, "Cổng Buland Darwaza ở Fatehpur Sikri", "Một nhóm khách đứng thành hàng trên bậc thềm trước cổng đá đỏ khổng lồ Buland Darwaza"),
    },
    S("Taxi, tàu hỏa hay tour ghép đi Taj Mahal?",
      table(
        ["", "Taxi riêng", "Tàu hỏa", "Tour ghép xe buýt"],
        [
          ["Thời gian một chiều", "Khoảng 4 tiếng", "Khoảng 2 tiếng, cộng đường ra ga", "5 tiếng, đón nhiều nơi"],
          ["Giờ đi", "Bạn chọn", "Theo tàu", "Cố định"],
          ["Đi lại ở Agra", "Vẫn xe đó", "Phải thuê thêm xe", "Theo đoàn"],
          ["Hành lý", "Để trên xe", "Mang theo", "Hạn chế"],
          ["Có lợi khi", "Từ 3 người, có trẻ em", "Đi một mình, thích tàu", "Ngân sách thấp nhất"],
        ]
      ),
      "Tàu nhanh buổi sáng là lựa chọn tốt cho người đi một mình, và chúng tôi không ngại nói vậy. Vé cần mua sớm, còn mùa sương mù tàu trễ nhiều. Đi bốn người có hành lý thì taxi gần như luôn thuận tiện hơn."
    ),
    S("Hạ cánh ở Delhi rồi đi thẳng đến Agra được không?",
      "Được, nếu máy bay hạ cánh trước khoảng hai giờ chiều. Taxi đón ở sân bay, bạn đến Agra buổi tối, ngủ một đêm và vào Taj Mahal lúc bình minh. Cách này bớt được một lần đi về.",
      "Hạ cánh buổi tối thì nên ngủ ở Delhi. Chạy bốn tiếng trong đêm sau chuyến bay dài không phải là ý hay. Cách gặp tài xế ở Terminal 3 có ở trang [taxi sân bay Delhi](/vi-vn/taxi-san-bay-delhi), giá chặng này ở [taxi sân bay Delhi đi Agra](/delhi-airport-to-agra-taxi). Trước đó, hãy chắc chắn giấy tờ đã xong: xem trang [visa Ấn Độ cho người Việt](" + L.visa + ")."
    ),
    S("Đi tháng nào thì thấy Taj Mahal rõ nhất?",
      ul(
        "**Tháng 10 và 11:** trời trong dần, ấm, đông khách.",
        "**Tháng 12 đến giữa tháng 1:** sương mù có thể che kín lăng đến 10 giờ sáng. Hãy vào muộn hơn.",
        "**Tháng 2 và đầu tháng 3:** đẹp nhất, vườn có hoa, ngày khoảng 24 đến 28°.",
        "**Tháng 4 đến tháng 6:** 37 đến trên 40°. Vào lúc mở cửa, ra trước chín giờ.",
        "**Tháng 7 đến tháng 9:** mưa từng cơn, cỏ xanh, ít người, trời nhiều mây."
      ),
      "Khách bay sau Tết 2027 đến đúng quãng thời gian đẹp nhất. Khi đó phòng ở Agra đắt hơn vào cuối tuần, nên chọn thứ Hai đến thứ Tư."
    ),
    S("Ăn trưa ở Agra và món petha",
      "Nhà hàng cho khách du lịch gần cổng Đông sạch sẽ, có món Ấn dịu cay và món Hoa. Tính khoảng ₹500 đến ₹900 một người. Muốn ăn kiểu địa phương, hãy hỏi tài xế quán gia đình, và nói rõ bạn không muốn đến nơi trả hoa hồng.",
      "**Petha** là mứt bí đao, đặc sản của Agra. Vị giống mứt bí ngày Tết ở nhà mình, nhưng mềm và nhiều nước hơn. Có loại hương hoa hồng, loại nghệ tây. Hộp kín để được vài tuần, hợp làm quà.",
      "Ăn no quá trước khi về dễ say xe trên cao tốc. Hãy mang gừng hoặc thuốc nếu bạn hay bị."
    ),
    S("Cửa hàng đá cẩm thạch và chuyện hoa hồng",
      "Sau bữa trưa, có người sẽ mời bạn ghé “xưởng của hậu duệ thợ xây Taj Mahal”. Xem thợ khảm đá làm việc khá thú vị, nhưng giá chào có thể cao gấp nhiều lần giá bán.",
      ul(
        "Nói với tài xế từ sáng: “No shopping stops, please.”",
        "Cẩm thạch thật lạnh tay, cho ánh đèn xuyên qua và không bị móng tay cào xước.",
        "Tự mang món đồ nhỏ về, đừng trả tiền trước cho hàng gửi tàu.",
        "Trả thẻ thì nhìn kỹ số tiền và loại tiền trước khi bấm mã."
      ),
      "Với chúng tôi, bạn không bị buộc phải dừng ở bất kỳ cửa hàng nào. Nếu tài xế nài ép, hãy nhắn văn phòng."
    ),
    S("Đưa ông bà và trẻ nhỏ đi Taj Mahal",
      "Từ cổng đến lăng khoảng 300 mét trên lối bằng phẳng. Xe lăn vào được khu vườn, và có thể mượn tại chỗ khi còn xe. Lên nền lăng thì có bậc thang.",
      ul(
        "Trẻ em dưới 15 tuổi vào miễn phí, mang hộ chiếu để chứng minh tuổi.",
        "Xe đẩy em bé có khi phải gửi lại. Địu em bé tiện hơn.",
        "Nhà vệ sinh sạch nhất nằm gần quầy vé, hãy đi trước khi vào.",
        "Mùa nóng, mang mũ và khăn ướt. Trong vườn ít bóng cây dọc lối chính.",
        "Người say xe ngồi ghế trước. Cao tốc thẳng, ít xóc."
      ),
      "Gia đình từ tám người trở lên nên thuê xe khách nhỏ thay cho hai taxi. Bảng số khách và vali ở trang [thuê xe tour đoàn](" + L.group + ") giúp bạn chọn."
    ),
    S("Bảy lỗi làm hỏng một chuyến đi Taj Mahal",
      ul(
        "Đặt chuyến vào **thứ Sáu**. Lỗi này xảy ra thường xuyên hơn bạn nghĩ.",
        "Rời Delhi lúc tám giờ và đến nơi đúng lúc nắng gắt, đông nhất.",
        "Mang ba lô to có sạc dự phòng rồi phải quay lại xe gửi đồ.",
        "Chỉ mua vé khuôn viên, đến chân lăng mới biết thiếu vé vào lăng chính.",
        "Không hẹn giờ và chỗ gặp với tài xế.",
        "Cố nhét Fatehpur Sikri, hai pháo đài và mua sắm vào cùng một ngày.",
        "Tin chắc rằng tháng 1 sẽ có nắng buổi sáng. Sương mù ở Agra không theo lịch của ai."
      ),
      "Tránh được bảy điều trên, phần còn lại rất nhẹ nhàng: ngồi xuống ghế đá, cất điện thoại đi mười phút và nhìn màu đá thay đổi."
    ),
    S("Từ Agra đi tiếp: Jaipur, Varanasi hoặc các Phật tích",
      table(
        ["Đi tiếp", "Quãng đường", "Gợi ý"],
        [
          ["Jaipur", "240 km", "Ghé Fatehpur Sikri, tạo thành vòng [Tam giác vàng bằng taxi](/vi-vn/tour-an-do-tam-giac-vang)"],
          ["Lucknow", "Khoảng 330 km", "Cao tốc tốt, mở đầu cho cụm Phật tích phía bắc"],
          ["Varanasi", "Khoảng 600 km", "Dài, nên bay từ Delhi hoặc nghỉ đêm ở Lucknow. Xem [taxi Varanasi và sông Hằng](/vi-vn/taxi-varanasi-song-hang)"],
        ],
        "Đi một chiều, taxi vẫn phải quay về, nên hãy hỏi giá cả vòng."
      ),
      "Phật tử có thể ghé Tăng Ca Thi trên đường từ Agra lên Lucknow. Cả lịch trình nằm ở trang [taxi hành hương Ấn Độ](" + L.pilgrim + ")."
    ),
    S("Đặt taxi đi Taj Mahal với Go India Cab",
      ol(
        "Gửi ngày đi, địa chỉ khách sạn và số người qua [WhatsApp](" + WA + ").",
        "Cho biết bạn đi trong ngày hay ngủ lại, có ghé Fatehpur Sikri không.",
        "Nhận báo giá bằng văn bản, có ghi khoản nào tính riêng.",
        "Đặt cọc 15%. Tối trước ngày đi, bạn nhận tên tài xế và biển số xe."
      ),
      "Tài xế chờ bạn trong suốt thời gian tham quan, và hành lý để được trên xe có khóa. Đồ giá trị nên mang theo người. Tài xế không vào cùng và không thuyết minh. Muốn nghe kể chuyện, bạn thuê hướng dẫn viên có thẻ ngay tại cổng hoặc nhờ chúng tôi hỏi trước."
    ),
  ],
  faqs: [
    Q("Đền Taj Mahal thuộc nước nào?", "Ấn Độ. Taj Mahal ở thành phố Agra, bang Uttar Pradesh, cách Delhi khoảng 230 km."),
    Q("Taj Mahal là đền hay lăng mộ?", "Lăng mộ. Vua Shah Jahan xây cho hoàng hậu Mumtaz Mahal, và cả hai được chôn ở đây."),
    Q("Đi Taj Mahal từ Delhi trong một ngày có kịp không?", "Kịp. Rời Delhi khoảng 4:30, bạn có hai tiếng rưỡi ở Taj Mahal, thêm Pháo đài Agra và về lúc khoảng 20:30."),
    Q("Vé vào đền Taj Mahal bao nhiêu tiền?", `Khách Việt trả ${g(1100)}, thêm ${g(200)} nếu vào lăng chính. Trẻ dưới 15 tuổi miễn phí.`),
    Q("Taj Mahal đóng cửa ngày nào?", "Thứ Sáu hằng tuần, vì nhà thờ Hồi giáo trong khuôn viên có lễ."),
    Q("Nên dành bao lâu trong Taj Mahal?", "Hai đến ba tiếng, kể cả qua an ninh và vào lăng chính."),
    Q("Có được chụp ảnh ở Taj Mahal không?", "Được ở bên ngoài và trong vườn. Bên trong lăng chính bị cấm. Chân máy và drone không được mang vào."),
    Q("Giá taxi có gồm vé Taj Mahal không?", "Không. Vé, phí cao tốc, đỗ xe, thuế và bữa ăn tính riêng."),
    Q("Tài xế có chờ khi tôi tham quan không?", "Có. Xe chờ ở bãi xe cổng Đông hoặc cổng Tây cho đến khi bạn ra."),
    Q("Taj Mahal xây trong bao nhiêu năm?", "Khoảng 20 năm, từ khoảng 1632 đến khoảng 1653."),
    Q("Mặc gì khi đến Taj Mahal?", "Không có quy định riêng, nhưng nên kín vai và gối. Chọn giày dễ cởi. Áo dài hoàn toàn phù hợp."),
    Q("Có tour Taj Mahal nói tiếng Việt không?", "Hướng dẫn viên tại cổng chủ yếu nói tiếng Anh. Muốn thuyết minh tiếng Việt, hãy hỏi công ty du lịch ở Việt Nam."),
    Q("Đi Agra bằng taxi có an toàn không?", "Cao tốc Yamuna rộng và có thu phí. Hãy thắt dây an toàn, tránh chạy đêm và tránh sáng sớm khi có sương mù dày."),
    Q("Taxi có thể đón ở Noida hoặc Gurugram không?", "Có. Từ Noida gần hơn khoảng 30 km, từ Gurugram xa hơn khoảng 10 km so với trung tâm Delhi."),
  ],
}
