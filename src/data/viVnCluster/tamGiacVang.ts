import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, ul, g, vnd, img, type VnPage } from "./shared"

// Day rates: 250 km x published rate + ₹500 (3,250 / 4,000 / 4,500). Tickets: Delhi ₹600 cash / ₹550 online (asi.nic.in), Agra (tajmahal.gov.in), Jaipur Amber 1,000 and others 600 (The PinkCity Post, 29 December 2025).
// Keywords: Keyword Planner, location Vietnam, December 2025 to November 2026. jaipur 1k to 10k; tour ấn độ, du lịch ấn độ, tour du lịch ấn độ, rajasthan 100 to 1k;
// tam giác vàng ấn độ, tour ấn độ 7 ngày, tour ấn độ 6 ngày 5 đêm, tour ấn độ giá rẻ, tour ấn độ từ hà nội 10 to 100.
export const tamGiacVang: VnPage = {
  slug: "tour-an-do-tam-giac-vang",
  navTitle: "Tour Tam giác vàng Ấn Độ bằng taxi",
  navNote: "Delhi, Agra, Jaipur trong 4 đến 7 ngày: giá xe, lịch trình, vé và thời gian lái xe",
  metaTitle: "Tour Ấn Độ Tam giác vàng: taxi Delhi, Agra, Jaipur",
  metaDescription: "Tour Ấn Độ Tam giác vàng bằng taxi riêng: Delhi, Agra, Jaipur trong 4 đến 7 ngày. Giá xe theo đồng, lịch trình 5 ngày, vé tham quan, quãng đường.",
  h1: "Tour Tam giác vàng Ấn Độ bằng taxi",
  h1Tagline: "Delhi, Agra, Jaipur với tài xế riêng",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "tam giác vàng ấn độ",
  ctaHeading: "Nhận giá taxi cho tour Delhi, Agra, Jaipur",
  intro: "Một vòng xe, ba thành phố, và bạn thấy được cả thủ đô, Taj Mahal lẫn những pháo đài của các vị vua Rajput. **Tour Tam giác vàng Ấn Độ** là chuyến đầu tiên hợp lý nhất cho khách Việt. Go India Cab cho bạn một chiếc **taxi có tài xế đi suốt hành trình**: vali để trên xe, giờ đi do bạn chọn, giá tính cho cả xe.",
  heroPoints: [
    `**5 ngày bằng sedan:** ${g(16250)} cho cả xe`,
    `**5 ngày bằng Innova Crysta:** ${g(22500)}`,
    "**Quãng đường:** khoảng 750 km theo vòng khép kín",
    "**Thời gian:** 5 ngày là vừa, 4 ngày là tối thiểu",
    "**Tránh:** đến Agra vào thứ Sáu, ngày Taj Mahal đóng cửa",
  ],
  quick: {
    q: "Tour Tam giác vàng Ấn Độ đi mấy ngày và tiền taxi hết bao nhiêu?",
    a: `**Năm ngày** là vừa cho Delhi, Agra và Jaipur. Taxi sedan có tài xế giá **${g(16250)} cho cả xe**, Ertiga ${g(20000)}, Innova Crysta ${g(22500)}, đã gồm nhiên liệu, 250 km mỗi ngày và phụ cấp tài xế. Hai người đi sedan thì mỗi người trả khoảng ${vnd(8125)}. Khách sạn, vé tham quan, phí cầu đường, đỗ xe, thuế bang và GST tính riêng.`,
  },
  heroPos: "50% 60%",
  hero: img("/my/two-friends-amber-fort-maota-lake-jaipur.webp", 1400, 788, "Hai du khách trước pháo đài Amber ở Jaipur", "Hai phụ nữ đeo kính râm đứng bên lan can đá hồng, phía sau là hồ nước và pháo đài Amber trên đồi"),
  sections: [
    S("Tam giác vàng Ấn Độ gồm những nơi nào?",
      "**Tam giác vàng Ấn Độ là cung đường nối Delhi, Agra và Jaipur.** Trên bản đồ, ba thành phố tạo thành một hình tam giác có các cạnh gần bằng nhau. Đừng nhầm với vùng Tam giác vàng giữa Thái Lan, Lào và Myanmar.",
      table(
        ["Thành phố", "Từng là", "Nhớ nhất"],
        [
          ["Delhi", "Kinh đô của nhiều triều đại, nay là thủ đô", "Phố cổ, lăng Humayun, Qutub Minar"],
          ["Agra", "Kinh đô triều Mughal", "Taj Mahal, Pháo đài Agra"],
          ["Jaipur", "Kinh đô của vương triều Rajput", "Pháo đài Amber, Hawa Mahal, chợ vải"],
        ]
      ),
      "Đi một vòng này, bạn gặp ba kiểu Ấn Độ khác hẳn nhau: thành phố khổng lồ, thành phố của lăng mộ, và thành phố của sa mạc. Vì thế người đi lần đầu ít khi thất vọng."
    ),
    S("Bảng giá taxi Tam giác vàng: 4, 5, 6 và 7 ngày",
      table(
        ["Số ngày", "Sedan, 2 đến 4 khách", "Ertiga, 4 đến 5 khách", "Innova Crysta, 5 đến 6 khách"],
        [
          ["4 ngày", g(13000), g(16000), g(18000)],
          ["5 ngày", g(16250), g(20000), g(22500)],
          ["6 ngày", g(19500), g(24000), g(27000)],
          ["7 ngày", g(22750), g(28000), g(31500)],
        ],
        "Giá cho cả xe, không phải mỗi người. Mỗi ngày gồm 250 km và ₹500 phụ cấp tài xế. ₹1 = 277 đồng (31/12/2026)."
      ),
      "Năm ngày cho bạn 1.250 km, trong khi cả vòng chỉ khoảng 750 km. Phần còn lại đủ cho việc đi lại trong từng thành phố, nên hiếm khi phải trả thêm km."
    ),
    S("Giá cả dàn xe cho gia đình và nhóm bạn",
      "Nhóm từ sáu người trở lên nên nhìn vào xe khách nhỏ. Chia đầu người, xe 12 chỗ thường không đắt hơn hai chiếc sedan.",
      fleetTable("vi", [5, 6], "Giá theo ngày, đã có tài xế và nhiên liệu. Phí cầu đường, thuế bang, đỗ xe và GST ghi riêng trong báo giá."),
      "Cách chia chỗ, chỗ để vali và lịch cho đoàn đông có ở trang [thuê xe tour đoàn Ấn Độ](" + L.group + ")."
    ),
    S("Quãng đường và thời gian lái xe từng cạnh",
      table(
        ["Chặng", "Quãng đường", "Thời gian", "Đường đi"],
        [
          ["Delhi đến Agra", "230 km", "Khoảng 4 tiếng", "Cao tốc Yamuna, phẳng và thẳng"],
          ["Agra đến Jaipur", "240 km", "4 tiếng rưỡi đến 5 tiếng", "Quốc lộ, có Fatehpur Sikri và giếng Chand Baori"],
          ["Jaipur đến Delhi", "270 đến 280 km", "5 đến 6 tiếng", "Đông xe tải, nhiều trạm nghỉ lớn"],
        ],
        "Thời gian lái xe khi đường bình thường, chưa tính dừng tham quan."
      ),
      "Đi theo chiều nào cũng được, giá không đổi. Chúng tôi hay khuyên đi Agra trước nếu ngày thứ ba không phải thứ Sáu, còn nếu lịch rơi vào thứ Sáu thì đảo lại và đến Jaipur trước.",
      "Ghi nhớ một điều: 240 km ở Ấn Độ không giống 240 km trên cao tốc ở nhà. Xe tải, máy kéo, đôi khi cả lạc đà cùng dùng một con đường."
    ),
    S("Lịch trình 5 ngày Delhi, Agra, Jaipur",
      table(
        ["Ngày", "Buổi sáng", "Buổi chiều", "Ngủ ở"],
        [
          ["1", "Đến Delhi, nhận phòng", "India Gate, ăn tối ở Connaught Place", "Delhi"],
          ["2", "Lăng Humayun, Qutub Minar", "Đi Agra, đến nơi buổi tối", "Agra"],
          ["3", "Taj Mahal lúc mở cửa, Pháo đài Agra", "Fatehpur Sikri, tiếp tục đến Jaipur", "Jaipur"],
          ["4", "Pháo đài Amber", "Cung điện thành phố, Jantar Mantar, chợ", "Jaipur"],
          ["5", "Hawa Mahal lúc nắng sớm", "Về Delhi, ra sân bay", "Trên máy bay"],
        ]
      ),
      "Lịch này để mỗi buổi sáng cho một nơi lớn và buổi chiều cho việc nhẹ hơn. Hai đêm liền ở Jaipur giúp bạn khỏi xếp vali mỗi ngày.",
      "Ngày thứ ba dài nhất. Rời Agra trước 11 giờ thì bạn vào Jaipur khi trời còn sáng. Tham khảo bản tiếng Anh của lịch này ở trang [Golden Triangle 5 days](/golden-triangle-5-days)."
    ),
    S("Chỉ có 4 ngày thì bỏ gì?",
      ol(
        "**Ngày 1:** đến Delhi buổi sáng, xem một nơi duy nhất, ngủ sớm.",
        "**Ngày 2:** đi Agra, chiều vào Pháo đài Agra.",
        "**Ngày 3:** Taj Mahal lúc bình minh, rồi chạy thẳng đến Jaipur.",
        "**Ngày 4:** Pháo đài Amber lúc tám giờ, chụp ảnh Hawa Mahal từ ngoài phố, hai giờ chiều rời Jaipur."
      ),
      `Làm được, nhưng không có chỗ cho chuyến bay trễ hay một cái bụng khó chịu. Thêm ngày thứ năm chỉ tốn ${g(3250)} tiền sedan. Đổi lại, bạn được dạo phố cổ Delhi và một buổi tối thong thả ở Jaipur.`,
      "Ba ngày thì chúng tôi khuyên đừng đi cả vòng. Hãy chọn Delhi và Agra, xem trang [taxi Delhi đi đền Taj Mahal](" + L.taj + ")."
    ),
    {
      ...S("Delhi trong một ngày: chọn ba nơi thôi",
        "Delhi quá rộng để xem hết. Ba nơi sau nằm thuận đường và không nơi nào giống nơi nào:",
        ul(
          "**Lăng Humayun:** khu vườn yên tĩnh có tòa lăng đá đỏ từ thế kỷ 16, được coi là nguồn cảm hứng cho Taj Mahal.",
          "**Qutub Minar:** ngọn tháp đá cao 73 mét, bắt đầu xây từ khoảng năm 1200.",
          "**India Gate:** cổng tưởng niệm binh sĩ, buổi tối cả thành phố ra đây ăn kem."
        ),
        `Vé hai nơi đầu là ₹600 mỗi nơi nếu trả tiền mặt, ₹550 nếu mua trên mạng, tức khoảng ${vnd(550)} đến ${vnd(600)}.`,
        "Còn thời gian, ghé Lotus Temple, ngôi nhà cầu nguyện hình hoa sen. Nơi này nghỉ thứ Hai và không thu vé."
      ),
      photo: img("/tour-photos/humayuns-tomb-delhi-friends-by-the-fountain.jpg", 1400, 788, "Nhóm bạn trước lăng Humayun, Delhi", "Sáu người bạn đứng khoác vai nhau bên đài phun nước, phía sau là lăng Humayun có mái vòm trắng"),
    },
    {
      ...S("Phố cổ Old Delhi: Jama Masjid và chợ Chandni Chowk",
        "Nếu thích nơi đông đúc, hãy dành hai tiếng cho phố cổ. Taxi thả bạn ở rìa khu phố, vì ban ngày ô tô khó vào sâu. Từ đó bạn đi xe ba bánh đạp qua những ngõ bán gia vị, giấy gói quà và dây đèn.",
        "**Jama Masjid** là thánh đường Hồi giáo lớn, sân rộng chứa được hàng nghìn người. Khách phải cởi giày, che vai và chân, và không vào trong giờ cầu nguyện.",
        "Chốt giá xe ba bánh cho cả vòng trước khi lên. Đeo túi phía trước ngực. Ai ngại đám đông thì bỏ qua khu này mà không tiếc, vì Jaipur cũng có chợ, dễ đi hơn nhiều."
      ),
      photo: img("/tour-photos/jama-masjid-delhi-lit-up-at-dusk.jpg", 1400, 697, "Thánh đường Jama Masjid lúc chạng vạng", "Thánh đường Jama Masjid ở Delhi lên đèn vàng dưới nền trời xanh thẫm, sân trước đông kín người"),
    },
    S("Agra: một buổi sáng cho Taj Mahal",
      "Chìa khóa của Agra là ngủ lại một đêm. Bạn có mặt ở cổng khi trời vừa sáng, trước khi các đoàn đi trong ngày từ Delhi đến nơi.",
      table(
        ["Giờ", "Làm gì"],
        [
          ["5:45", "Taxi đưa đến bãi xe cổng Đông"],
          ["6:30", "Vào Taj Mahal, giờ mở cửa thay đổi theo mặt trời mọc"],
          ["9:00", "Về khách sạn ăn sáng, trả phòng"],
          ["10:00", "Pháo đài Agra"],
          ["11:30", "Lên đường đi Jaipur"],
        ]
      ),
      `Vé Taj Mahal có vào lăng chính là ${g(1300)}. Chọn cổng nào, mang gì, chụp ảnh áo dài ở đâu: tất cả nằm trong trang [taxi Delhi đi đền Taj Mahal](${L.taj}), nên ở đây chúng tôi không lặp lại.`
    ),
    S("Trên đường Agra đi Jaipur: Fatehpur Sikri và Chand Baori",
      "Đây là lý do nên đi vòng này bằng taxi. Tàu hỏa chạy thẳng, còn xe riêng có thể dừng ở hai nơi rất lạ.",
      h3("Fatehpur Sikri"),
      "Kinh đô bằng đá đỏ của hoàng đế Akbar, bị bỏ lại chỉ sau khoảng mười lăm năm. Bạn cần một tiếng đến một tiếng rưỡi. Vé ₹610, từ bãi xe đi xe buýt nhỏ lên khu cung điện.",
      h3("Giếng bậc thang Chand Baori"),
      "Một cái giếng sâu có khoảng 3.500 bậc đá hẹp xếp chéo nhau, xây từ khoảng thế kỷ 9. Khách đứng nhìn từ phía trên, không được đi xuống. Đường vòng thêm khoảng 40 phút.",
      "Chỉ đủ giờ cho một nơi? Thích kiến trúc thì chọn Fatehpur Sikri, thích chụp ảnh hình khối thì chọn Chand Baori. Đi cả hai thì phải rời Agra trước mười giờ. Giá chặng lẻ xem ở trang [taxi Agra đi Jaipur](/agra-to-jaipur-taxi)."
    ),
    {
      ...S("Jaipur: vì sao gọi là Thành phố Hồng?",
        "Năm 1876, các dãy nhà trong phố cổ được sơn màu hồng đất để đón một hoàng tử Anh. Màu ấy được giữ đến nay, và **Jaipur** có thêm tên Thành phố Hồng. Nhìn gần, nó giống màu gạch nung hơn là màu hồng.",
        "Jaipur là thủ phủ bang **Rajasthan** và có khoảng ba triệu dân. Phố cổ chia thành từng ô vuông, mỗi con phố chuyên một nghề: đá quý, vải, giày, đồ đồng.",
        "**Hawa Mahal**, cung điện gió, có 953 ô cửa sổ nhỏ để các bà trong cung nhìn ra phố mà không bị ai thấy. Mặt tiền quay về hướng đông, nên ánh sáng đẹp nhất là trước chín giờ sáng. Quán cà phê đối diện là chỗ chụp ảnh quen thuộc."
      ),
      photo: img("/tour-photos/hawa-mahal-jaipur-pink-facade.jpg", 1400, 1000, "Mặt tiền Hawa Mahal, Jaipur", "Mặt tiền màu hồng nhiều tầng của Hawa Mahal với hàng trăm ô cửa sổ nhỏ, nhìn từ dưới lên"),
    },
    S("Pháo đài Amber: đến lúc tám giờ sáng",
      "**Pháo đài Amber** nằm trên đồi cách phố cổ khoảng nửa tiếng đi taxi. Bên ngoài là tường thành, bên trong là bốn sân cung điện, và phòng gương lấp lánh chỉ với một ngọn nến.",
      ul(
        `**Vé:** ₹1.000 cho khách nước ngoài, khoảng ${vnd(1000)}.`,
        "**Lên bằng gì:** đi bộ 15 phút hoặc xe jeep. Chúng tôi không khuyên cưỡi voi, vì con vật phải leo dốc cả buổi.",
        "**Thời gian:** một tiếng rưỡi đến hai tiếng.",
        "**Đông nhất:** từ 10 giờ, khi xe buýt đoàn đến.",
        "**Trên đường về:** dừng năm phút ở **Jal Mahal**, cung điện giữa hồ. Chỉ ngắm từ bờ."
      ),
      "Người còn sức có thể đi một đoạn trên bức tường chạy dọc sống núi phía sau. Vài trăm bậc thang, bù lại là khung cảnh gần như của riêng bạn."
    ),
    {
      ...S("Cung điện thành phố và đài thiên văn Jantar Mantar",
        "Gia đình hoàng tộc cũ vẫn sống trong một phần của **City Palace**. Khách vào được các sân và bảo tàng áo giáp, vải dệt. Tìm sân có bốn cánh cửa vẽ, mỗi cửa một mùa. Cửa con công là nơi ai cũng muốn chụp ảnh.",
        "Sát bên là **Jantar Mantar**, đài thiên văn đá từ thế kỷ 18. Chiếc đồng hồ mặt trời lớn nhất ở đây chỉ giờ chính xác đến khoảng hai giây. Nên thuê hướng dẫn viên nửa tiếng, nếu không bạn chỉ thấy những khối đá có vạch.",
        "Hai nơi này nằm cạnh nhau, taxi thả một lần là đủ. Trời nóng thì vào Jantar Mantar trước, vì trong đó không có bóng cây."
      ),
      photo: img("/my/couple-peacock-gate-jaipur-city-palace.webp", 1290, 860, "Cửa con công trong City Palace, Jaipur", "Người đàn ông áo vàng nghệ và phụ nữ váy xanh đứng ở khung cửa vẽ hình chim công trong cung điện thành phố"),
    },
    S("Buổi tối ở Jaipur: ngắm phố từ đồi và ăn món Rajasthan",
      "Trước hoàng hôn một tiếng, nhờ tài xế chạy lên **pháo đài Nahargarh**. Cả thành phố nằm dưới chân, đèn lên dần từng khu. Đường lên ngoằn ngoèo, nên ăn tối sau khi xuống núi.",
      ul(
        "**Dal baati churma:** đậu lăng, bánh nướng tròn và vụn bánh ngọt, món nhà của người Rajasthan.",
        "**Laal maas:** cừu hầm ớt đỏ, rất cay. Muốn dịu, hãy nói trước.",
        "**Pyaaz kachori:** bánh chiên nhân hành, ăn sáng cùng trà sữa.",
        "**Lassi trong cốc đất:** sữa chua đánh đặc, uống xong bỏ cốc."
      ),
      "Người ăn chay ở Jaipur rất sướng, vì phần lớn món truyền thống không có thịt."
    ),
    S("Mua gì ở Jaipur và trả giá thế nào?",
      "Jaipur bán vải in khuôn gỗ, chăn bông mỏng, giày thêu, gốm xanh và đá quý. Giá chào ở chợ thường cao gấp đôi hoặc gấp ba giá người ta chịu bán.",
      table(
        ["Món", "Nên biết"],
        [
          ["Vải in khuôn gỗ", "In tay có những chỗ lệch nhỏ. Đều tăm tắp là in máy"],
          ["Chăn Jaipur", "Nhẹ, gấp gọn được, hỏi rõ ruột bông hay sợi tổng hợp"],
          ["Đá quý", "Chỉ mua thứ bạn thích đeo, đừng mua để bán lại"],
          ["Gốm xanh", "Dễ vỡ, gói trong quần áo"],
          ["Trà và gia vị", "Mua ở tiệm có giá niêm yết"],
        ]
      ),
      "Có một chiêu lừa cũ: người bán nhờ bạn mang đá quý về nước rồi hứa trả tiền công. Hãy từ chối ngay, dù lời mời lịch sự đến đâu. Và nhắc tài xế từ sáng rằng bạn không muốn ghé cửa hàng nào ngoài kế hoạch."
    ),
    S("Tour Ấn Độ 7 ngày: thêm hổ Ranthambore",
      "Có một tuần, bạn chen được vườn quốc gia **Ranthambore** vào giữa Agra và Jaipur.",
      table(
        ["Ngày", "Hành trình"],
        [
          ["1", "Đến Delhi"],
          ["2", "Delhi, chiều đi Agra"],
          ["3", "Taj Mahal, đi Ranthambore khoảng 270 km"],
          ["4", "Hai lượt safari, sáng và chiều"],
          ["5", "Đi Jaipur khoảng 180 km"],
          ["6", "Amber, City Palace, chợ"],
          ["7", "Về Delhi, bay đêm"],
        ]
      ),
      "Hổ sống tự do, không ai hứa được bạn sẽ thấy. Hai lượt đi cho cơ hội khá hơn một lượt. Safari dùng xe của vườn, taxi chờ ở khách sạn. Các khu chính đóng cửa mùa mưa, từ tháng 7 đến tháng 9. Xem thêm [Tam giác vàng kèm Ranthambore](/golden-triangle-with-ranthambore-cab)."
    ),
    S("Có 8 đến 12 ngày: nối thêm nơi nào?",
      table(
        ["Tổng số ngày", "Thêm", "Đi bằng"],
        [
          ["7 đến 8", "Varanasi và sông Hằng", "Máy bay từ Delhi"],
          ["7 đến 8", "Pushkar, thị trấn bên hồ thiêng", "Cùng chiếc taxi từ Jaipur"],
          ["8", "Rishikesh, yoga bên sông", "Cùng chiếc taxi, qua Delhi"],
          ["9 đến 10", "Udaipur, thành phố hồ", "Cùng chiếc taxi"],
          ["10 đến 12", "Jodhpur, Jaisalmer và sa mạc Thar", "Cùng chiếc taxi"],
          ["12", "Bồ Đề Đạo Tràng và các Phật tích", "Bay đến Varanasi hoặc Gaya"],
        ]
      ),
      "Chỉ thêm **một** nơi, đừng thêm ba. Mỗi lần đổi khách sạn mất gần nửa ngày. Người muốn chiêm bái nên đọc trang [taxi Varanasi và sông Hằng](" + L.varanasi + ") cùng trang [hành hương tứ động tâm](" + L.pilgrim + ")."
    ),
    S("Mua tour Ấn Độ từ Hà Nội, TP. Hồ Chí Minh hay tự đi bằng taxi?",
      "Các công ty ở Việt Nam bán **tour Ấn Độ 6 ngày 5 đêm** hoặc 7 ngày, phần lớn cũng đi Delhi, Agra và Jaipur. Hai cách phục vụ hai kiểu người khác nhau.",
      table(
        ["", "Tour đoàn từ Việt Nam", "Tự đi với taxi riêng"],
        [
          ["Hướng dẫn viên tiếng Việt", "Thường có", "Không"],
          ["Vé máy bay, visa", "Thường lo giúp", "Bạn tự lo"],
          ["Giờ dậy", "Theo đoàn", "Theo bạn"],
          ["Ghé cửa hàng", "Có thể bắt buộc", "Không, nếu bạn nói trước"],
          ["Đổi lịch giữa chừng", "Khó", "Dễ"],
          ["Hợp với", "Ngại tiếng Anh, đi một mình", "Cặp đôi, gia đình, nhóm bạn"],
        ]
      ),
      "Gặp **tour Ấn Độ giá rẻ**, hãy đọc phần “không bao gồm”. Tiền tip bắt buộc, visa, bữa ăn và vé Taj Mahal cộng lại có thể thay đổi hẳn phép so sánh."
    ),
    S("Dự trù chi phí 5 ngày cho hai người",
      table(
        ["Khoản", "Hai người", "Ghi chú"],
        [
          ["Taxi sedan 5 ngày", g(16250), "Giá công bố"],
          ["Vé Taj Mahal, có lăng chính", g(2600), "2 người"],
          ["Pháo đài Agra và Fatehpur Sikri", g(2520), "2 người, giá thường"],
          ["Lăng Humayun và Qutub Minar", g(2200), "2 người, mua trên mạng"],
          ["Pháo đài Amber", g(2000), "2 người"],
          ["Hawa Mahal và Jantar Mantar", g(2400), "₹600 mỗi nơi, mỗi người"],
          ["**Cộng**", "**" + g(27970) + "**", "Khoảng " + vnd(13985) + " mỗi người"],
        ],
        "Chưa có khách sạn, ăn uống, phí cầu đường, thuế, tiền tip và vé máy bay. Giá vé có thể thay đổi."
      ),
      "Vé tham quan chiếm nhiều hơn người ta tưởng. Muốn tiết kiệm, hãy bỏ bớt nơi chứ đừng bỏ bớt ngày. Hawa Mahal, chẳng hạn, đẹp nhất khi nhìn từ ngoài phố, và nhìn thì không mất tiền."
    ),
    S("Đi Tam giác vàng cùng ông bà và trẻ nhỏ",
      "Cung này hợp với gia đình ba thế hệ hơn nhiều người nghĩ, vì đường phẳng và khách sạn tốt. Cái mệt nằm ở nắng và ở việc đi bộ trong di tích.",
      table(
        ["Nơi", "Phải đi bộ", "Mẹo cho người đau chân"],
        [
          ["Taj Mahal", "Khoảng 2 km", "Xe điện từ bãi xe, mượn xe lăn ở cổng"],
          ["Pháo đài Agra", "Dốc thoải, khoảng 1 km", "Chỉ xem dãy sân phía sông"],
          ["Pháo đài Amber", "Nhiều bậc và dốc", "Đi xe jeep lên, bỏ khu hầm phía sau"],
          ["Lăng Humayun", "Bằng phẳng, có bậc cao", "Ngồi trong vườn chờ cả nhà"],
          ["City Palace, Jaipur", "Ít bậc", "Dễ nhất trong ngày"],
        ]
      ),
      "Với trẻ nhỏ, đừng xếp hai pháo đài vào cùng một ngày. Một buổi hồ bơi ở khách sạn Jaipur thường được các bé nhớ lâu hơn cả cung điện. Trẻ dưới 15 tuổi được miễn vé ở Taj Mahal và nhiều di tích do nhà nước quản lý, nhớ mang hộ chiếu."
    ),
    S("Ăn uống dọc đường: dhaba, đồ chay và món quen miệng",
      "Trên cả ba chặng đều có **dhaba**, quán ăn ven đường mà tài xế và gia đình Ấn hay ghé. Bánh roti nướng tại chỗ, đậu lăng vàng, phô mai paneer và trà sữa gừng. Một bữa no cho hai người thường khoảng ₹500 đến ₹800.",
      ul(
        "Nói “less spicy” trước khi gọi món. Mức cay nhẹ của họ vẫn ngang mức cay vừa của mình.",
        "Người nhớ cơm nên gọi **jeera rice** hoặc **veg pulao**, hạt cơm dài và rời.",
        "Delhi có vài quán Việt và nhiều quán Hoa, Agra và Jaipur gần như không có.",
        "Mì gói, ruốc và gói phở khô rất đáng chỗ trong vali. Khách sạn nào cũng có ấm đun nước.",
        "Nhà vệ sinh sạch nhất nằm ở các trạm lớn trên cao tốc, tài xế biết chỗ."
      ),
      "Nếu tài xế dừng ở một quán vắng và đắt, bạn có quyền xin đi tiếp. Nói từ sáng là bạn thích quán đông người địa phương."
    ),
    S("Năm lỗi hay gặp khi tự xếp tour Tam giác vàng Ấn Độ",
      ol(
        "**Đến Agra đúng thứ Sáu.** Taj Mahal đóng cửa cả ngày.",
        "**Đi Delhi, Agra rồi về Delhi, sau đó mới đi Jaipur.** Bạn chạy thừa 200 km. Agra có đường thẳng sang Jaipur.",
        "**Chỉ để một đêm ở Jaipur.** Buổi sáng ở pháo đài Amber cần một đêm trước và một đêm sau.",
        "**Đặt chuyến bay về lúc 19 giờ từ Delhi trong ngày rời Jaipur.** Một tai nạn trên quốc lộ là lỡ chuyến.",
        "**So giá mà không hỏi số km.** Giá rẻ với 150 km mỗi ngày sẽ đắt lên ở ngày thứ ba."
      )
    ),
    S("Tháng nào hợp để đi Tam giác vàng?",
      ul(
        "**Tháng 10 đến tháng 3:** mùa chính, ngày 20 đến 33 độ.",
        "**Tháng 2:** cân bằng nhất. Tết 2027 rơi vào ngày 6 tháng 2, rất tiện xin nghỉ.",
        "**Cuối tháng 12 đến giữa tháng 1:** sương mù sớm trên đường Delhi đi Agra, xe chạy muộn hơn.",
        "**Tháng 4 đến tháng 6:** Jaipur có ngày trên 41 độ. Tham quan trước 10 giờ, chiều nghỉ ở hồ bơi.",
        "**Tháng 7 đến tháng 9:** mưa từng cơn, đồi quanh Amber xanh mướt, giá phòng giảm."
      ),
      "Nhiệt độ và lượng mưa từng tháng nằm ở trang [thời tiết Ấn Độ theo tháng](" + L.weather + "). Muốn trùng **Holi**, chọn khoảng 22 tháng 3 năm 2027; muốn trùng **Diwali**, chọn khoảng 29 tháng 10."
    ),
    S("Ở khu nào để taxi đón tận cửa?",
      table(
        ["Thành phố", "Khu nên chọn", "Lý do"],
        [
          ["Delhi", "Nam Delhi, Connaught Place, Aerocity", "Đường rộng, xe vào tận cửa"],
          ["Agra", "Dọc đường Fatehabad, gần cổng Đông", "Cách Taj Mahal 5 đến 10 phút"],
          ["Jaipur", "Bani Park, C-Scheme", "Yên tĩnh, có chỗ đỗ, gần phố cổ"],
        ]
      ),
      "Khách sạn trong ngõ phố cổ có thể rất duyên, nhưng bạn phải kéo vali đoạn cuối. Ở Jaipur, những biệt thự cũ gọi là **haveli** được sửa thành khách sạn, giá dễ chịu hơn vẻ ngoài của chúng.",
      "Mùa đông, hỏi khách sạn có máy sưởi không. Mùa hè, hỏi máy lạnh có chạy cả ngày không."
    ),
    S("Ngày cuối: từ Jaipur ra thẳng sân bay Delhi",
      "Sân bay Delhi nằm ở phía tây nam thành phố, đúng hướng từ Jaipur về, nên taxi đưa bạn đến nhà ga mà không phải xuyên trung tâm.",
      "Tính lùi thế này: máy bay cất cánh 23 giờ, có mặt ở sân bay lúc 20 giờ, đường đi sáu tiếng cộng một bữa trưa. Vậy hãy rời Jaipur **trước 13 giờ**. Khu Gurugram kẹt nặng từ 17 giờ, đi sớm hơn luôn tốt hơn.",
      "Bay về từ Jaipur cũng được, nhưng thường phải nối chuyến, và xe chạy không về Delhi sẽ tính vào giá. Giá chặng này xem ở [taxi Delhi đi Jaipur](/delhi-to-jaipur-cab)."
    ),
    S("Đặt taxi Tam giác vàng với Go India Cab",
      ol(
        "Nhắn [WhatsApp](" + WA + "): ngày đến, ngày về, số người, số vali.",
        "Nói rõ bạn thích lịch 4, 5, 6 hay 7 ngày. Chưa biết cũng không sao.",
        "Nhận báo giá bằng văn bản với từng khoản tính riêng.",
        "Đặt cọc 15% để giữ xe. Tên tài xế và biển số được gửi trước chuyến đi."
      ),
      "Khách sạn do bạn tự đặt, ở bất cứ đâu bạn thích. Lần đầu sang Ấn Độ, hãy làm [visa Ấn Độ](" + L.visa + ") trước, rồi đọc trang [taxi sân bay Delhi](" + L.airport + ") để biết gặp tài xế ở đâu. Toàn bộ dịch vụ và giá có ở trang chính [taxi du lịch Ấn Độ](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Tour Tam giác vàng Ấn Độ nên đi mấy ngày?", "Năm ngày là vừa. Bốn ngày là tối thiểu, bảy ngày cho phép thêm safari hổ ở Ranthambore."),
    Q("Tam giác vàng Ấn Độ dài bao nhiêu km?", "Khoảng 750 km theo vòng Delhi, Agra, Jaipur, Delhi, chưa tính đi lại trong thành phố."),
    Q("Taxi Tam giác vàng 5 ngày giá bao nhiêu?", `Sedan ${g(16250)}, Ertiga ${g(20000)}, Innova Crysta ${g(22500)} cho cả xe.`),
    Q("Có một tài xế cho cả chuyến không?", "Thường là có. Cùng một tài xế và một xe theo bạn từ ngày đầu đến ngày cuối."),
    Q("Tài xế có nói tiếng Việt không?", "Không. Tài xế nói tiếng Hindi và tiếng Anh cơ bản. Ứng dụng dịch trên điện thoại giúp được nhiều."),
    Q("Nên đi Agra hay Jaipur trước?", "Tùy ngày trong tuần. Tránh có mặt ở Agra vào thứ Sáu vì Taj Mahal đóng cửa."),
    Q("Jaipur có gì đặc biệt?", "Pháo đài Amber trên đồi, Hawa Mahal, City Palace, đài thiên văn Jantar Mantar và các chợ vải, đá quý."),
    Q("Đi Delhi, Agra, Jaipur bằng tàu được không?", "Được, tàu nhanh và rẻ cho một hai người. Bạn sẽ không dừng được ở Fatehpur Sikri hay Chand Baori và phải thuê xe ở mỗi thành phố."),
    Q("Hai người đi có đắt không?", `Tiền taxi khoảng ${vnd(8125)} mỗi người cho năm ngày. Đi bốn người thì chỉ còn một nửa.`),
    Q("Có thể đi Tam giác vàng dịp Tết không?", "Rất hợp. Đầu tháng 2 trời mát và khô. Nên đặt xe và phòng trước hai tháng."),
    Q("Xe có chờ khi tôi tham quan không?", "Có. Tài xế chờ ở bãi đỗ, hành lý để trong xe khóa cửa. Giấy tờ và tiền nên mang theo người."),
    Q("Trẻ em đi cung này có mệt không?", "Mỗi ngày có tối đa một chặng 4 đến 6 tiếng. Chia làm hai lần nghỉ thì trẻ từ bốn tuổi đi khá thoải mái."),
    Q("Giá taxi có gồm khách sạn không?", "Không. Giá chỉ gồm xe, nhiên liệu, tài xế và phụ cấp của tài xế."),
    Q("Có thể bắt đầu ngay từ sân bay không?", "Có. Tài xế đón bạn ở sảnh đến, và lịch trình chạy từ đó."),
  ],
}
