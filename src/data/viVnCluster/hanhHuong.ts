import { ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, ul, g, vnd, img, type VnPage } from "./shared"

// Read 31 December 2026: e-Visa entry points (indianvisaonline.gov.in, 33 airports incl. Gaya, Varanasi, Lucknow, Kolkata), Mahabodhi gadget ban (tourism.bihar.gov.in).
// Loop fares: 2,700 km at the published rate + ₹500 a day for 10 days. Distances as on enLkCluster/dambadiva.ts and enNpCluster.
// Keywords: Keyword Planner, location Vietnam. cây bồ đề, lễ phật đản, gaya 1k to 10k; tour hành hương, tứ động tâm, bồ đề đạo tràng, bodh gaya, cội bồ đề, trúc lâm tịnh xá, lâm tỳ ni,
// lumbini, kushinagar, sarnath, vườn lộc uyển, núi linh thứu, nalanda 100 to 1k; tour hành hương ấn độ (nepal), tour tứ động tâm, tháp đại giác, kỳ viên tịnh xá, sông ni liên thiền, chùa việt nam ở ấn độ 10 to 100.
export const hanhHuong: VnPage = {
  slug: "taxi-hanh-huong-an-do-tu-dong-tam",
  navTitle: "Tour hành hương Ấn Độ bằng taxi",
  navNote: "Tứ động tâm, Bồ Đề Đạo Tràng, lịch trình 7, 10 và 12 ngày, giá xe và lưu ý khi qua Lâm Tỳ Ni",
  metaTitle: "Tour hành hương Ấn Độ 2027 bằng taxi: tứ động tâm",
  metaDescription: "Tour hành hương Ấn Độ bằng taxi riêng: tứ động tâm, Bồ Đề Đạo Tràng, Vườn Lộc Uyển, Câu Thi Na. Lịch trình 7 đến 12 ngày, giá xe 2027 theo đồng.",
  h1: "Tour hành hương Ấn Độ bằng taxi riêng",
  h1Tagline: "tứ động tâm và Bồ Đề Đạo Tràng",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "tour hành hương ấn độ",
  ctaHeading: "Gửi lịch trình hành hương của đoàn bạn",
  intro: "Bạn muốn tự tổ chức một chuyến **hành hương Ấn Độ** cho gia đình hoặc đạo tràng, đi chậm và ở lại lâu tại từng thánh tích? Go India Cab cho thuê **taxi và xe khách nhỏ có tài xế** từ Delhi đến Bồ Đề Đạo Tràng, Vườn Lộc Uyển, Câu Thi Na và Xá Vệ. Đoàn tự chọn giờ tụng kinh, xe đi theo đoàn.",
  heroPoints: [
    `**Giá xe:** vòng 10 ngày từ ${g(34700)} cho cả chiếc sedan`,
    "**Cho đoàn:** xe 9, 12, 16, 20 và 26 chỗ",
    "**Thời gian:** 7 ngày cho cụm phía nam, 10 đến 12 ngày cho đủ các nơi",
    "**Mùa đẹp:** tháng 11, tháng 2 và đầu tháng 3",
    "**Cần nhớ:** e-Visa không cho quay lại Ấn Độ bằng đường bộ từ Lâm Tỳ Ni",
  ],
  quick: {
    q: "Hành hương Ấn Độ cần bao nhiêu ngày và tiền xe hết bao nhiêu?",
    a: `Cần **7 ngày** cho Varanasi, Vườn Lộc Uyển, Bồ Đề Đạo Tràng, Vương Xá và Nalanda, **10 ngày** cho vòng Phật tích trong Ấn Độ từ Delhi, và **12 ngày** nếu thêm Lâm Tỳ Ni. Vòng 10 ngày dài khoảng 2.700 km có giá **${g(34700)} với sedan** và **${g(72500)} với xe 16 chỗ**. Phí cầu đường, thuế, phòng và ăn uống tính riêng.`,
  },
  heroPos: "50% 55%",
  hero: img("/my/travellers-boat-ganges-varanasi.webp", 1400, 935, "Thuyền trên sông Hằng ở Varanasi, gần Vườn Lộc Uyển", "Một đoàn khách trẻ ngồi kín chiếc thuyền gỗ trên sông Hằng, phía sau là các bậc đá và nhà cổ của Varanasi"),
  sections: [
    S("Tứ động tâm là gì? Bốn thánh tích trong lời Phật dạy",
      "**Tứ động tâm là bốn nơi khiến người con Phật xúc động khi được chiêm bái: nơi Đức Phật đản sinh, thành đạo, chuyển pháp luân và nhập Niết Bàn.** Kinh Đại Bát Niết Bàn kể rằng trước khi viên tịch, Ngài đã nhắc Tôn giả A Nan về bốn nơi này. Nhiều người còn gọi là tứ thánh tích.",
      table(
        ["Thánh tích", "Tên trên biển đường", "Sự kiện", "Thuộc"],
        [
          ["Lâm Tỳ Ni", "Lumbini", "Đản sinh", "Nepal"],
          ["Bồ Đề Đạo Tràng", "Bodh Gaya", "Thành đạo", "Bang Bihar"],
          ["Vườn Lộc Uyển", "Sarnath", "Chuyển pháp luân", "Bang Uttar Pradesh"],
          ["Câu Thi Na", "Kushinagar", "Nhập Niết Bàn", "Bang Uttar Pradesh"],
        ],
        "Tài xế quen với tên ở cột thứ hai. Hãy lưu sẵn trong điện thoại."
      ),
      "Truyền thống thêm bốn nơi nữa để thành bát đại thánh tích: thành Xá Vệ, thành Vương Xá, Tỳ Xá Ly và Tăng Ca Thi. Không ai mất phước vì đi thiếu một nơi. Ngồi yên hai tiếng dưới cội Bồ Đề thường để lại nhiều hơn là chạy qua tám cánh cổng."
    ),
    S("Giá thuê taxi hành hương 2027 từ Delhi",
      "Giá dưới đây dành cho cả xe, đã có tài xế và nhiên liệu. Gia đình bốn người hợp với Innova Crysta, đạo tràng mười người trở lên hợp với xe 16 chỗ.",
      fleetTable("vi", [8, 12], "Tính 250 km một ngày và ₹500 phụ cấp tài xế một ngày. Tỷ giá ₹1 = 277 đồng (31/12/2026). Chưa gồm phí cầu đường, đỗ xe, thuế bang và GST."),
      "Vòng Phật tích thực tế chạy khoảng 270 km mỗi ngày, nhỉnh hơn mức trong bảng một chút. Vì vậy giá của lịch trình 10 ngày ở phần dưới được tính theo 2.700 km thật, không lấy từ bảng ngày. Các tuyến khác xem ở trang [taxi du lịch Ấn Độ có tài xế](" + HUB + ")."
    ),
    S("Bản đồ Phật tích Ấn Độ: hai cụm và một điểm lẻ",
      "Nhiều người hình dung các Phật tích nằm trên một đường thẳng. Thật ra chúng chia thành hai cụm, và hiểu điều này giúp bạn bớt hẳn một ngày đường.",
      ul(
        "**Cụm phía nam:** Varanasi, Vườn Lộc Uyển, Bồ Đề Đạo Tràng, Vương Xá, Nalanda. Tất cả nằm trong khoảng 350 km.",
        "**Cụm phía bắc:** Câu Thi Na, Lâm Tỳ Ni và Xá Vệ, chạy dọc chân núi Himalaya.",
        "**Ở giữa:** Tỳ Xá Ly nằm phía bắc Patna, tiện ghé khi đi từ cụm nam lên cụm bắc.",
        "**Điểm lẻ:** Tăng Ca Thi ở tận phía tây, gần Agra, nên ghép với [đền Taj Mahal](" + L.taj + ")."
      ),
      table(
        ["Chặng", "Quãng đường", "Nên tính"],
        [
          ["Varanasi đến Bồ Đề Đạo Tràng", "Khoảng 250 km", "5 đến 7 tiếng"],
          ["Bồ Đề Đạo Tràng, Vương Xá, Nalanda và về", "Khoảng 160 km", "Trọn ngày"],
          ["Câu Thi Na đến Varanasi", "Khoảng 230 km", "6 tiếng"],
          ["Câu Thi Na đến Gorakhpur", "Khoảng 53 km", "1 tiếng rưỡi"],
          ["Lucknow đến Xá Vệ", "Khoảng 170 km", "4 tiếng"],
          ["Delhi đến Lucknow", "Khoảng 550 km", "8 đến 9 tiếng"],
        ],
        "Đường tỉnh ở Bihar và Uttar Pradesh đông xe thô sơ, nên đừng tính theo tốc độ cao tốc."
      )
    ),
    S("Lịch trình 7 ngày: Bồ Đề Đạo Tràng, Vườn Lộc Uyển, Nalanda",
      "Đây là lựa chọn cho người ít ngày phép. Bạn bay đến Varanasi, thường nối chuyến qua Delhi hoặc Kolkata, và không phải ngồi xe quá lâu.",
      ol(
        "**Ngày 1:** Đến Varanasi, nghỉ ngơi, tối xem lễ dâng đèn bên sông Hằng.",
        "**Ngày 2:** Vườn Lộc Uyển từ lúc mở cửa. Buổi chiều đọc kinh Chuyển Pháp Luân trong vườn.",
        "**Ngày 3:** Đi Bồ Đề Đạo Tràng, đến nơi kịp thời kinh tối.",
        "**Ngày 4:** Ở trọn dưới cội Bồ Đề, chiều sang bờ sông Ni Liên Thiền.",
        "**Ngày 5:** Núi Linh Thứu, Trúc Lâm tịnh xá và Nalanda.",
        "**Ngày 6:** Trở lại Varanasi, hoặc nghỉ thêm một ngày ở Bồ Đề Đạo Tràng nếu bay về từ Gaya.",
        "**Ngày 7:** Thuyền lúc bình minh rồi ra sân bay."
      ),
      "Xe của chúng tôi có gốc ở Delhi. Nếu đoàn bắt đầu từ Varanasi, quãng xe chạy không từ Delhi sang cũng nằm trong giá. Hãy hỏi cả hai phương án: bắt đầu ở Delhi hoặc bắt đầu ở Varanasi."
    ),
    S("Lịch trình 10 ngày từ Delhi: vòng Phật tích trên đất Ấn",
      table(
        ["Ngày", "Đi đâu", "Ngủ ở"],
        [
          ["1", "Đến Delhi, nghỉ sau chuyến bay", "Delhi"],
          ["2", "Agra, thăm Taj Mahal", "Agra"],
          ["3", "Tăng Ca Thi, rồi về Lucknow", "Lucknow"],
          ["4", "Xá Vệ, tụng kinh chiều ở Kỳ Viên", "Xá Vệ"],
          ["5", "Câu Thi Na", "Câu Thi Na"],
          ["6", "Tỳ Xá Ly, tối đến Patna", "Patna"],
          ["7", "Nalanda, Vương Xá", "Bồ Đề Đạo Tràng"],
          ["8", "Trọn ngày ở Bồ Đề Đạo Tràng", "Bồ Đề Đạo Tràng"],
          ["9", "Vườn Lộc Uyển", "Varanasi"],
          ["10", "Sông Hằng lúc rạng đông, bay về qua Delhi", "Trên máy bay"],
        ],
        "Xe chạy không về Delhi sau ngày 10, nên quãng này được tính trong tổng 2.700 km."
      ),
      `Giá xe cho cả vòng: sedan ${g(34700)}, Innova Crysta ${g(48200)}, xe 12 chỗ ${g(64400)}, xe 16 chỗ ${g(72500)} và xe 26 chỗ ${g(91400)}. Mười bốn người đi xe 16 chỗ thì mỗi người trả khoảng ${vnd(5179)} tiền xe.`,
      "Nếu không tha thiết với Taj Mahal và Tăng Ca Thi, bạn bay thẳng từ Delhi đến Lucknow và bắt đầu từ Xá Vệ. Đoàn tiết kiệm được hai ngày, thêm vào Bồ Đề Đạo Tràng thì rất quý."
    ),
    S("Lịch trình 12 ngày: hành hương Ấn Độ Nepal đủ tứ động tâm",
      "Muốn đủ cả Lâm Tỳ Ni, bạn chèn hai ngày vào giữa Xá Vệ và Câu Thi Na:",
      ul(
        "**Ngày 5:** từ Xá Vệ đến cửa khẩu Sunauli, làm thủ tục hai bên, ngủ ở Lâm Tỳ Ni.",
        "**Ngày 6:** trọn ngày trong vườn Lâm Tỳ Ni, thăm các chùa quốc tế.",
        "**Ngày 7:** qua lại biên giới, đi khoảng 170 km đến Câu Thi Na."
      ),
      "Đừng xếp thêm việc gì vào hai ngày qua biên giới. Có đoàn mất một tiếng, có đoàn mất cả buổi sáng, tùy số người xếp hàng và giấy tờ. Đoàn có nhiều người trên bảy mươi tuổi nên kéo dài thành 14 ngày."
    ),
    S("Tour hành hương Ấn Độ Nepal: chọn visa nào để đi Lâm Tỳ Ni?",
      "**E-Visa chỉ cho nhập cảnh Ấn Độ qua sân bay và cảng biển được chỉ định, không qua cửa khẩu đường bộ.** Bạn được rời Ấn Độ sang Nepal bằng đường bộ, nhưng không thể ngồi xe quay lại. Đây là lỗi làm gãy lịch trình của nhiều đoàn tự tổ chức.",
      table(
        ["Cách đi", "Giấy tờ phù hợp"],
        [
          ["Không qua Lâm Tỳ Ni", "E-Visa 30 ngày là đủ"],
          ["Lâm Tỳ Ni ở cuối, bay về từ Nepal", "E-Visa, không quay lại Ấn Độ"],
          ["Lâm Tỳ Ni ở giữa, về lại bằng xe", "Visa thường nhiều lần, xin ở Hà Nội hoặc TP. Hồ Chí Minh"],
        ]
      ),
      "Phí, hồ sơ và địa chỉ nộp visa thường nằm ở trang [visa Ấn Độ cho người Việt](" + L.visa + "). Nepal có visa riêng. Người Việt thường xin tại cửa khẩu, loại 15 ngày được các nguồn du lịch ghi là 30 USD, nhưng bạn nên hỏi lại cơ quan đại diện của Nepal trước ngày đi.",
      "Về xe, cách ít rủi ro nhất là đổi xe ở biên giới. Taxi Ấn Độ đưa đoàn đến cửa khẩu, đoàn đi bộ qua và dùng xe Nepal ở phía bên kia. Muốn cùng một xe đi suốt thì cần giấy phép, và phải hỏi trước khi đặt."
    ),
    S("Bồ Đề Đạo Tràng: tháp Đại Giác và cội Bồ Đề",
      "**Bồ Đề Đạo Tràng nằm ở thị trấn Bodh Gaya, bang Bihar, cách sân bay Gaya khoảng 15 km.** Giữa khu thánh tích là tháp Đại Giác. Phía sau tháp là cội Bồ Đề và tòa Kim Cang, nơi Đức Phật ngồi thiền đến khi giác ngộ.",
      "Cây hiện nay là hậu duệ của cây xưa. Một nhánh của cây cổ đã được đưa sang Sri Lanka từ thời vua A Dục, rồi con cháu của nhánh ấy lại được trồng ở nhiều nước. Nếu có chiếc lá rơi trước mặt bạn, đó là món quà. Xin đừng bẻ lá trên cành.",
      ul(
        "**Điện thoại, máy ảnh và thiết bị điện tử không được mang vào.** Trang du lịch chính thức của Bihar ghi rõ điều này. Hãy để lại trong xe hoặc ở tủ gửi đồ.",
        "**Giờ yên nhất:** ngay khi mở cửa, khoảng 5 giờ sáng, và sau thời kinh tối.",
        "**Đi kinh hành** theo chiều kim đồng hồ quanh tháp, giữ im lặng khi qua chỗ người ngồi thiền.",
        "**Mang theo** tất dày, khăn choàng và một tấm lót ngồi mỏng."
      ),
      "Quanh tháp có những bảng nhỏ kể về bảy tuần sau ngày thành đạo. Hãy đọc từng bảng cho cả đoàn nghe trước khi tụng kinh. Buổi chiều, đi thêm vài cây số sang làng Sujata bên kia sông Ni Liên Thiền, nơi nàng mục nữ dâng bát cháo sữa."
    ),
    S("Chùa Việt Nam ở Ấn Độ và Lâm Tỳ Ni",
      "Nghe tiếng Việt giữa Bihar là niềm vui khó tả. Ở Bồ Đề Đạo Tràng có **Việt Nam Phật Quốc Tự** và Trung tâm **Viên Giác**. Lâm Tỳ Ni cũng có một ngôi Việt Nam Phật Quốc Tự trong khu các chùa quốc tế.",
      "Một số chùa nhận khách hành hương ở lại, nhưng số phòng ít và mùa đông thường kín. Hãy liên hệ trực tiếp với chùa trước hai đến ba tháng, nói rõ số tăng ni, số cư sĩ và số đêm. Chúng tôi không giữ phòng thay cho chùa.",
      "Khi ở chùa, đoàn nên hỏi giờ đóng cổng và báo lại cho tài xế. Có nơi đóng cổng lúc chín giờ tối, trong khi xe từ Varanasi đến trễ là chuyện thường gặp. Phần cúng dường tùy tâm, để trong phong bì và ghi tên đoàn."
    ),
    {
      ...S("Vườn Lộc Uyển: taxi từ Varanasi đi Sarnath",
        "**Vườn Lộc Uyển cách trung tâm Varanasi khoảng 10 km, đi taxi mất 30 đến 40 phút.** Tại đây, năm anh em Kiều Trần Như nghe bài pháp đầu tiên về Tứ Diệu Đế, và Tăng đoàn ra đời.",
        "Tháp Dhamek là khối gạch đá hình trụ cao hơn 40 mét, dễ thấy từ xa. Phật tử thường đi nhiễu ba vòng rồi ngồi tụng kinh trên bãi cỏ phía đông. Gần đó là nền các tịnh xá cũ và phần còn lại của trụ đá vua A Dục. Đầu trụ bốn sư tử, quốc huy của Ấn Độ, được giữ trong bảo tàng. Bảo tàng nghỉ thứ Sáu.",
        "Nên dành trọn buổi sáng cho Sarnath rồi về Varanasi nghỉ trưa. Chiều muộn, đoàn có thể ngồi thuyền xem người Hindu dâng lửa bên sông. Đó là nghi lễ của một tôn giáo khác, nhưng rất đáng quan sát với lòng tôn trọng. Giờ lễ và bến thuyền có ở trang [taxi Varanasi và sông Hằng](/vi-vn/taxi-varanasi-song-hang)."
      ),
      photo: img("/guest-photos/varanasi-ganga-aarti-priests-with-brass-lamps.jpg", 1100, 800, "Lễ dâng đèn buổi tối ở Varanasi", "Các tu sĩ Hindu mặc áo hồng nhạt nâng những cây đèn đồng nhiều tầng đang cháy trong lễ tối bên sông Hằng"),
    },
    S("Câu Thi Na: nơi Đức Phật nhập Niết Bàn",
      "Sau những thành phố ồn ào, **Câu Thi Na** khiến người ta tự nhiên nói nhỏ lại. Trong ngôi chùa trắng giản dị là tượng Phật nằm nghiêng dài khoảng sáu mét. Người hành hương đi quanh tượng bằng chân trần, rất chậm.",
      "Đoàn muốn dâng y nên hỏi người trông chùa về cách làm và giờ phù hợp. Cách đó khoảng một cây số rưỡi là tháp Ramabhar, nơi trà tỳ kim thân. Buổi chiều ở đây rất vắng.",
      "Thị trấn nhỏ, khách sạn không nhiều. Nếu hết phòng, bạn ở Gorakhpur rồi sáng đi sớm. Thành phố ấy có sân bay và ga tàu lớn, tiện cho người phải về trước."
    ),
    S("Thành Xá Vệ và Kỳ Viên tịnh xá",
      "Ai tụng kinh Kim Cang hay kinh A Di Đà đều quen câu mở đầu nhắc đến nước Xá Vệ, vườn Kỳ Thọ Cấp Cô Độc. **Xá Vệ chính là Sravasti ngày nay**, và khu vườn ấy vẫn còn, với nền gạch của các tịnh xá, giếng nước và cây Bồ Đề mang tên A Nan.",
      "Đức Phật đã an cư ở đây nhiều mùa mưa hơn bất cứ nơi nào khác. Hãy đọc trọn một thời kinh ngay trong vườn, thay vì chỉ chụp ảnh rồi lên xe. Ngoài cổng có hai gò gạch lớn, một gò gắn với ông Cấp Cô Độc, gò kia gắn với Angulimala.",
      "Từ Lucknow đến Xá Vệ khoảng 170 km. Nơi này ít phòng nhất trong cả tuyến, nên đặt trước cả vé máy bay nếu bạn đi từ tháng 11 đến tháng 2. Đoạn đầu của chặng có ở trang [taxi Delhi đi Lucknow](/delhi-to-lucknow-cab-service)."
    ),
    S("Thành Vương Xá, núi Linh Thứu, Trúc Lâm tịnh xá và Nalanda",
      "Thành Vương Xá nay là Rajgir, một thung lũng có núi thấp bao quanh. Đường lên **núi Linh Thứu** lát đá, có bậc, đi bộ mất khoảng 30 đến 40 phút. Trên đỉnh là nền hương thất, nơi nhiều bộ kinh Đại thừa được cho là đã giảng.",
      "**Trúc Lâm tịnh xá** ở dưới chân núi, là khu rừng tre vua Tần Bà Sa La cúng dường. Người lớn tuổi không leo núi có thể ngồi nghỉ ở đây trong lúc chờ đoàn.",
      "Cách đó khoảng 12 km là **đại học Nalanda**, nơi ngài Huyền Trang từng học. Những dãy phòng tăng bằng gạch đỏ trải dài, và nếu không có người giải thích thì rất khó hình dung. Hãy thuê hướng dẫn viên có thẻ, thỏa thuận giá trước khi vào.",
      table(
        ["Giờ", "Kế hoạch một ngày từ Bồ Đề Đạo Tràng"],
        [
          ["5:30", "Lên xe, mang theo bữa sáng"],
          ["8:00", "Leo núi Linh Thứu khi trời còn mát"],
          ["10:15", "Trúc Lâm tịnh xá, thọ trai lúc 11 giờ"],
          ["13:00", "Nalanda, khoảng hai tiếng"],
          ["15:30", "Lên đường về, đến nơi trước tối"],
        ],
        "Giờ ước chừng, tùy mùa và sức đi của đoàn."
      )
    ),
    S("Tỳ Xá Ly và Tăng Ca Thi: có nên ghé không?",
      "**Tỳ Xá Ly** là vùng quê yên tĩnh có một trụ đá vua A Dục còn nguyên con sư tử trên đỉnh. Nơi đây gắn với việc thành lập Ni đoàn và với lần Đức Phật báo trước ngày nhập diệt. Đoàn có nhiều sư cô nên giữ lại điểm này.",
      "**Tăng Ca Thi** chỉ còn một gò đất, đầu trụ hình voi và vài ngôi chùa mới. Người ta đến đây vì niềm tin chứ không vì cảnh đẹp. Nếu chuyến đi dưới mười ngày, bạn có thể bỏ qua cả hai mà không áy náy."
    ),
    {
      ...S("Đoàn có quý thầy và người cao tuổi: sắp xếp trên xe",
        "Một chuyến hành hương êm hay mệt được quyết định bởi những việc nhỏ. Từ kinh nghiệm chở khách lớn tuổi, chúng tôi gợi ý:",
        ul(
          "Quý thầy, quý sư cô ngồi hàng đầu, tăng ni ngồi riêng theo ý trưởng đoàn.",
          "Người đau lưng ngồi giữa hai trục bánh xe, tránh hàng ghế cuối.",
          "Dừng xe sau mỗi hai tiếng. Hỏi tài xế chỗ có nhà vệ sinh sạch, đừng chờ đến lúc cần gấp.",
          "Mỗi cụ có một người đi kèm, tự đếm nhau ở từng điểm dừng.",
          "Mang ghế xếp nhỏ. Nhiều thánh tích có sân rộng nhưng ít chỗ ngồi."
        ),
        "Muốn giữ giờ ngọ, hãy đặt cơm từ tối hôm trước và nói với quán rằng món phải lên bàn lúc 11 giờ. Bữa sáng gói sẵn trên xe giúp đoàn đi sớm mà không ai bị đói. Chọn loại xe theo số người ở trang [thuê xe cho tour đoàn](" + L.group + ")."
      ),
      photo: img("/guest-photos/senior-guests-garlands-bouquet-from-driver-innova.jpg", 1600, 1200, "Khách lớn tuổi được tài xế đón", "Tài xế áo trắng trao bó hoa cho một nhóm khách lớn tuổi đeo vòng hoa bên chiếc Toyota Innova trắng"),
    },
    S("Ăn chay ở Ấn Độ: dễ hay khó?",
      "Ở Ấn Độ, ăn chay là chuyện bình thường. Biển **Pure Veg** nghĩa là cả quán không có thịt, cá và trứng. Tuy vậy, món chay Ấn dùng nhiều sữa, bơ và phô mai. Người ăn thuần chay nên nói thêm “no milk, no ghee”.",
      ul(
        "**Dễ ăn với người Việt:** cơm trắng, dal vàng, khoai xào súp lơ, bánh roti nướng, sữa chua.",
        "**Ngũ vị tân:** hành và tỏi có trong hầu hết món. Hãy tìm món “Jain”, loại nấu không hành tỏi.",
        "**Mang từ nhà:** muối mè, chao, rong biển, mì chay, trà gừng.",
        "**Nước uống:** chỉ dùng chai còn niêm phong."
      ),
      "Đoàn trên mười người nên gọi điện cho quán trước. Một đĩa rau xào ít cay và nồi cơm lớn thường làm mọi người vui hơn bất cứ thực đơn cầu kỳ nào."
    ),
    S("Tháng nào nên đi? Thời tiết và Lễ Phật Đản",
      table(
        ["Thời gian", "Thời tiết", "Với đoàn hành hương"],
        [
          ["Cuối tháng 10 đến tháng 11", "[Khô, dễ chịu](/vi-vn/thoi-tiet-an-do)", "Rất tốt, phòng bắt đầu đông"],
          ["Tháng 12 đến giữa tháng 1", "Đêm 5 đến 8°, sương mù dày", "Nhiều pháp hội lớn ở Bồ Đề Đạo Tràng, xe chạy chậm"],
          ["Cuối tháng 1 đến đầu tháng 3", "Mát, nhiều hoa", "Đẹp nhất, trùng dịp sau Tết"],
          ["Giữa tháng 3 đến tháng 6", "Nóng, có ngày trên 40°", "Vắng, phòng rẻ, cần nghỉ trưa dài"],
          ["Tháng 7 đến tháng 9", "Mưa, ẩm", "Đường ngập từng đoạn"],
        ],
        "Thời tiết thường gặp ở Bihar và đông Uttar Pradesh."
      ),
      "**Lễ Phật Đản** năm 2027 vào khoảng 20 tháng 5. Bồ Đề Đạo Tràng rực rỡ hoa đèn nhưng trời nóng gay gắt. Nếu chọn dịp này, hãy lễ Phật lúc rạng đông và buổi tối, còn buổi trưa ở trong phòng mát.",
      "Đi sau Tết Nguyên đán, tức từ giữa tháng 2 năm 2027, là lựa chọn được lòng nhiều người nhất: trời đẹp, công việc đầu năm chưa dồn, và người lớn tuổi không bị lạnh."
    ),
    S("Mua tour hành hương Ấn Độ trọn gói hay tự thuê taxi?",
      table(
        ["Câu hỏi", "Tour trọn gói", "Đoàn tự tổ chức, thuê xe"],
        [
          ["Ai lo vé, phòng, ăn?", "Công ty du lịch", "Trưởng đoàn"],
          ["Có thuyết minh tiếng Việt?", "Thường có", "Nhờ quý thầy trong đoàn"],
          ["Ở lại lâu tại một nơi?", "Theo chương trình", "Tùy đoàn quyết định"],
          ["Đi cùng ai?", "Có thể ghép với người lạ", "Chỉ người quen"],
          ["Hợp với", "Người đi lần đầu, đi một mình", "Chùa, đạo tràng, gia đình có người biết tiếng Anh"],
        ]
      ),
      "Chúng tôi nói thẳng: **Go India Cab không bán tour hành hương trọn gói.** Phần chúng tôi làm là xe, tài xế và báo giá. Nếu bạn cần người lo từ vé máy bay đến bữa ăn, một công ty lữ hành ở Việt Nam sẽ phù hợp hơn.",
      "Khi so sánh **tour tứ động tâm** của các công ty, hãy hỏi ba điều. Lâm Tỳ Ni có nằm trong giá không? Đoàn ở Bồ Đề Đạo Tràng mấy đêm? Mỗi ngày ngồi xe bao nhiêu tiếng? Tour rẻ nhất thường là tour có nhiều giờ trên xe nhất."
    ),
    S("Dự trù chi phí cho một người trong đoàn 14 người",
      table(
        ["Khoản", "Ước tính cho 10 ngày", "Ghi chú"],
        [
          ["Xe 16 chỗ có tài xế", vnd(5179), "Giá công bố, chia 14"],
          ["Cầu đường, thuế bang, đỗ xe", "300.000 đến 500.000 ₫", "Tùy tuyến, ghi riêng trong báo giá"],
          ["Vé Taj Mahal", vnd(1300), "Có vào lăng chính"],
          ["Phòng đôi, 9 đêm", "Tùy mùa", "Hỏi khách sạn hoặc chùa"],
          ["Vé máy bay, visa, bảo hiểm", "Tùy ngày", "Mỗi người tự lo hoặc mua theo đoàn"],
        ],
        "Hai dòng cuối thay đổi nhiều nên chúng tôi không đưa con số."
      ),
      "Tiền xe là một phần nhỏ trong tổng chi phí. Đừng cố nhét 16 người có vali vào xe 16 chỗ để bớt vài chục nghìn mỗi ngày. Hai ghế trống để túi kinh sách và áo ấm sẽ đáng giá hơn nhiều sau ngày thứ ba."
    ),
    S("Cúng dường, mua quà và tránh bị làm phiền",
      "Trước cổng các thánh tích luôn có người bán tràng hạt, lá Bồ Đề ép và tượng nhỏ. Đa số hiền lành, một số bám rất dai.",
      ul(
        "Cúng dường vào thùng chính thức hoặc trao tận tay chùa bạn biết, và xin biên nhận.",
        "Cẩn thận với người nói được vài câu tiếng Việt rồi mời về thăm “trường học cho trẻ nghèo”.",
        "Xá lợi và cổ vật bán ngoài đường không phải đồ thật. Cổ vật thật thì bị cấm mang ra khỏi Ấn Độ.",
        "Đừng phát tiền giữa đám đông. Bạn sẽ bị vây quanh chỉ sau vài giây.",
        "Giữ hộ chiếu trên người, đừng đưa cho người lạ “đăng ký giúp”."
      ),
      "Một câu “nahi, dhanyavaad”, nghĩa là không, cảm ơn, nói nhẹ nhàng rồi đi tiếp là đủ. Có việc cần cảnh sát, gọi **112**."
    ),
    {
      ...S("Hành trang hành hương cho mười ngày",
        ol(
          "Áo tràng gọn, một bộ dự phòng, khăn choàng ấm nếu đi từ tháng 11 đến tháng 2.",
          "Giày dễ tháo và nhiều đôi tất, vì mỗi ngày bạn cởi giày năm sáu lần.",
          "Kinh sách khổ nhỏ, bản in để dùng ở nơi cấm điện thoại.",
          "Thuốc cá nhân kèm đơn, men tiêu hóa, dầu gió, khẩu trang chống bụi.",
          "Đèn pin nhỏ, pin dự phòng, đầu chuyển ổ cắm.",
          "Phong bì đựng tiền lẻ rupee cho cúng dường và người giữ giày.",
          "Bản in visa, vé, danh sách đoàn, số điện thoại tài xế."
        ),
        "Vali nên là loại mềm, tối đa một chiếc mỗi người. Xe khách nhỏ có ít chỗ để hành lý hơn người ta nghĩ, và túi mềm dễ xếp hơn vỏ cứng."
      ),
      photo: img("/de/reisegruppe-mit-gepaeck-bewoelkter-himmel-indien.webp", 1168, 860, "Một đoàn vừa tập trung với hành lý", "Một đoàn khoảng mười hai người gồm nhiều khách lớn tuổi đeo vòng hoa, đứng cạnh các xe đẩy chất vali"),
    },
    S("Trước ngày đi: trưởng đoàn chuẩn bị theo tuần",
      table(
        ["Còn lại", "Việc cần làm"],
        [
          ["12 tuần", "Chốt số người, hỏi phòng ở Xá Vệ, Câu Thi Na và chùa Việt"],
          ["10 tuần", "Mua vé máy bay, đặt xe"],
          ["6 tuần", "Quyết định có đi Lâm Tỳ Ni hay không, rồi nộp đúng loại visa"],
          ["3 tuần", "Buổi gặp mặt, đọc chung một phẩm kinh, nhắc chuyện ăn uống và thuốc"],
          ["1 tuần", "Gửi chúng tôi danh sách, số vali, tên khách sạn từng đêm"],
          ["1 ngày", "Nhận tên tài xế và biển số xe"],
        ]
      ),
      "Nên lập một nhóm chat riêng cho chuyến đi và cử một người duy nhất nói chuyện với tài xế. Khi ba người cùng đưa ra ba giờ xuất phát, người chờ lâu nhất luôn là các cụ."
    ),
    S("Đặt taxi hành hương với Go India Cab",
      "Nhắn cho chúng tôi trên [WhatsApp](" + WA + ") bằng tiếng Anh đơn giản: số người, ngày đến, các nơi muốn chiêm bái và có tăng ni đi cùng hay không. Bạn cứ dùng công cụ dịch, chúng tôi hiểu được.",
      "Văn phòng gửi lại lịch trình với số giờ xe chạy từng ngày, loại xe và giá bằng văn bản. Đặt cọc 15% để giữ xe. Tài xế nói tiếng Hindi và tiếng Anh cơ bản, không nói tiếng Việt, và không thay được người thuyết minh.",
      "Muốn xem giá theo ngày, taxi trong Delhi hay đón sân bay, mời bạn đọc trang chính [taxi du lịch Ấn Độ cho khách Việt](" + HUB + "). Chúc đoàn một chuyến đi an lành."
    ),
  ],
  faqs: [
    Q("Tứ động tâm nằm ở những nước nào?", "Lâm Tỳ Ni ở Nepal. Bồ Đề Đạo Tràng, Vườn Lộc Uyển và Câu Thi Na đều ở Ấn Độ."),
    Q("Tour hành hương Ấn Độ tự tổ chức hết bao nhiêu tiền?", `Riêng tiền xe 10 ngày, mỗi người trong đoàn 14 người trả khoảng ${vnd(5179)}. Vé máy bay, phòng, ăn uống và phí đường tính thêm.`),
    Q("Đi hành hương 7 ngày có đủ không?", "Đủ cho Varanasi, Vườn Lộc Uyển, Bồ Đề Đạo Tràng, Vương Xá và Nalanda. Muốn thêm Câu Thi Na và Xá Vệ, bạn cần khoảng 10 ngày."),
    Q("Bồ Đề Đạo Tràng gần sân bay nào?", "Sân bay Gaya, cách khoảng 15 km. Sân bay này nằm trong danh sách nhập cảnh bằng e-Visa."),
    Q("Có được mang điện thoại vào tháp Đại Giác không?", "Không. Điện thoại, máy ảnh và thiết bị điện tử bị cấm. Hãy để trên xe hoặc gửi ở tủ ngoài cổng."),
    Q("Vườn Lộc Uyển cách Varanasi bao xa?", "Khoảng 10 km, đi taxi mất 30 đến 40 phút."),
    Q("Từ Bồ Đề Đạo Tràng đến núi Linh Thứu mất bao lâu?", "Khoảng hai tiếng rưỡi lái xe. Thêm Nalanda thì nên dành trọn ngày."),
    Q("Câu Thi Na cách Lâm Tỳ Ni bao xa?", "Khoảng 170 km. Thời gian chờ ở biên giới khó đoán, nên để trống cả ngày."),
    Q("Có e-Visa thì đi Lâm Tỳ Ni được không?", "Đi sang thì được, nhưng không quay lại Ấn Độ bằng đường bộ được. Bạn cần visa thường nhiều lần, hoặc bay về từ Nepal."),
    Q("Taxi Ấn Độ có chạy sang Nepal không?", "Cần giấy phép riêng cho xe. Thông thường đoàn đổi xe ở cửa khẩu Sunauli."),
    Q("Đoàn 12 người nên thuê xe mấy chỗ?", "Xe 16 chỗ. Bốn ghế trống dùng để vali, áo ấm và đồ cúng dường."),
    Q("Có chùa Việt Nam ở Bồ Đề Đạo Tràng không?", "Có, trong đó có Việt Nam Phật Quốc Tự và Trung tâm Viên Giác. Muốn nghỉ lại, hãy liên hệ chùa trước."),
    Q("Tài xế có thuyết minh về Phật tích không?", "Không. Tài xế lo việc lái xe và đường đi. Phần thuyết minh nên nhờ quý thầy hoặc hướng dẫn viên có thẻ."),
    Q("Người trên 70 tuổi đi được không?", "Được, nếu mỗi ngày ngồi xe không quá năm tiếng và mỗi nơi chính ở hai đêm. Hãy hỏi ý kiến bác sĩ trước chuyến đi."),
    Q("Mặc gì khi vào thánh tích?", "Áo tràng hoặc quần áo kín vai, kín gối, màu nhạt. Bạn sẽ phải cởi giày ở hầu hết các nơi."),
    Q("Nên đặt xe trước bao lâu?", "Hai đến ba tháng cho xe từ 12 chỗ trở lên nếu đi từ tháng 11 đến tháng 2. Sedan và Innova thường cần hai đến bốn tuần."),
  ],
}
