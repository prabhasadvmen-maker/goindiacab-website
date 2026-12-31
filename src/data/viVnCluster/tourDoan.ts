import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, ul, g, vnd, img, type VnPage } from "./shared"

// Fares: published per km and per day rates; 8 h / 80 km city packages and coach ranges as on the Tempo Traveller and bus pages of this site.
// Keywords: Keyword Planner, location Vietnam. xe 16 chỗ 10k to 100k, xe 29 chỗ and thuê xe du lịch 1k to 10k (general, not India); du lịch gia đình 100 to 1k;
// tour đoàn, đoàn hành hương, du lịch theo đoàn, tour ghép đoàn, tour doanh nghiệp, tour công ty, du lịch công ty, tour riêng, tour thiết kế riêng, tour incentive, tempo traveller 10 to 100.
export const tourDoan: VnPage = {
  slug: "thue-xe-tour-doan-an-do",
  navTitle: "Thuê xe tour đoàn Ấn Độ",
  navNote: "Xe 9, 12, 16, 20, 26 chỗ và xe 29 đến 50 chỗ: giá, chỗ để vali, lịch trình cho công ty và gia đình",
  metaTitle: "Thuê xe tour đoàn Ấn Độ: xe 16 chỗ, taxi có tài xế",
  metaDescription: "Thuê xe cho tour đoàn Ấn Độ: xe 9, 12, 16, 20, 26 chỗ và xe buýt đến 50 chỗ, có tài xế. Giá theo km và theo ngày bằng đồng, chỗ để vali, lịch mẫu.",
  h1: "Thuê xe tour đoàn Ấn Độ",
  h1Tagline: "từ taxi 7 chỗ đến xe 16, 29 và 50 chỗ có tài xế",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "thuê xe 16 chỗ ấn độ",
  ctaHeading: "Cho biết số người, nhận giá xe cho cả đoàn",
  intro: "Đoàn của bạn có tám người hay bốn mươi người? Go India Cab cho thuê **xe đoàn có tài xế ở Ấn Độ**: taxi Innova cho nhóm nhỏ, Tempo Traveller 9 đến 26 chỗ và xe buýt cho đoàn lớn. Trang này dành cho trưởng đoàn, công ty du lịch và phòng nhân sự cần con số cụ thể trước khi trình duyệt.",
  heroPoints: [
    `**Xe 12 chỗ:** ${g(6000)} một ngày 250 km`,
    `**Xe 16 chỗ:** ${g(6750)} một ngày 250 km`,
    `**Xe 26 chỗ:** ${g(8500)} một ngày 250 km`,
    "**Xe buýt:** 27 đến 50 chỗ, báo giá theo lịch trình",
    "**Giá đã có:** tài xế, nhiên liệu và phụ cấp của tài xế",
  ],
  quick: {
    q: "Thuê xe 16 chỗ ở Ấn Độ giá bao nhiêu một ngày?",
    a: `Xe **16 chỗ** có tài xế giá **₹25 mỗi km**, tức **${g(6750)} cho một ngày 250 km**, đã gồm ₹500 phụ cấp tài xế. Nếu chỉ đi trong Delhi 8 tiếng và 80 km, giá là **${g(6000)}**. Phí cầu đường, đỗ xe, thuế bang và GST tính thêm. Xe này ngồi thoải mái cho 11 đến 14 người có vali.`,
  },
  heroPos: "50% 60%",
  hero: img("/guest-photos/family-welcomed-with-marigold-garlands-tempo-traveller.jpg", 1600, 900, "Khách và tài xế bên xe Tempo Traveller", "Một nhóm gia đình có ba em nhỏ đeo vòng hoa vạn thọ đứng trước chiếc xe khách nhỏ màu trắng"),
  sections: [
    S("Bảng giá thuê xe đoàn: xe 9, 12, 16, 20 và 26 chỗ",
      "Mức giá dưới đây tính cho cả xe. Bạn chia cho số người là ra phần của mỗi thành viên.",
      fleetTable("vi", [3, 5, 7], "Mỗi ngày tính 250 km và ₹500 phụ cấp tài xế. ₹1 = 277 đồng, ngày 31/12/2026."),
      "Mức 250 km mỗi ngày là mức tối thiểu tính tiền cho chuyến liên tỉnh. Đi nhiều hơn thì trả theo km thật của cả hành trình. Ví dụ, ngày đầu chạy 200 km và ngày sau 300 km vẫn là 500 km cho hai ngày."
    ),
    S("Xe trong thành phố: gói 8 tiếng 80 km",
      "Hội nghị ở Gurugram, thăm đại sứ quán, ăn tối ở trung tâm: những ngày như vậy không cần giá liên tỉnh.",
      table(
        ["Xe", "Gói 8 tiếng, 80 km", "Bằng tiền Việt"],
        [
          ["Tempo Traveller 12 chỗ", "₹5.500", vnd(5500)],
          ["Tempo Traveller 16 chỗ", "₹6.000", vnd(6000)],
          ["Tempo Traveller 20 chỗ", "₹7.800", vnd(7800)],
          ["Force Urbania 12 chỗ", "₹6.500", vnd(6500)],
          ["Force Urbania 16 chỗ", "₹7.200", vnd(7200)],
          ["Force Urbania 20 chỗ", "₹8.500", vnd(8500)],
        ],
        "Áp dụng cho Delhi và vùng phụ cận. Thêm giờ hoặc thêm km sẽ tính riêng, mức cụ thể ghi trong báo giá."
      ),
      "Đồng hồ thường tính từ lúc xe rời bãi. Khách sạn càng xa bãi xe thì thời gian còn lại cho đoàn càng ít, nên hãy hỏi rõ điểm bắt đầu tính giờ."
    ),
    S("Tour đoàn bao nhiêu người thì chọn xe nào?",
      "**Số chỗ trên giấy không phải số khách nên ngồi.** Khoang hành lý của xe khách nhỏ ở Ấn Độ khá hẹp, vì vậy vài ghế cuối thường phải nhường cho vali.",
      table(
        ["Số khách có vali", "Xe nên thuê", "Lý do"],
        [
          ["2 đến 3", "Taxi sedan", "Rẻ nhất, cốp vừa hai vali"],
          ["4 đến 5", "Innova Crysta", "Ghế rộng, đi đường dài khỏe hơn"],
          ["6 đến 7", "Tempo 9 chỗ", "Mỗi người một ghế rời"],
          ["8 đến 10", "Tempo 12 chỗ", "Loại phổ biến, dễ tìm"],
          ["11 đến 14", "Tempo 16 chỗ", "Giá đầu người tốt nhất"],
          ["15 đến 18", "Tempo 20 chỗ", "Còn chỗ cho hành lý xách tay"],
          ["19 đến 24", "Tempo 26 chỗ", "Hoặc hai xe 12 chỗ"],
          ["25 đến 45", "Xe buýt 35 đến 50 chỗ", "Có hầm để vali"],
        ],
        "Đi trong ngày không mang vali thì có thể dùng gần hết số ghế."
      )
    ),
    {
      ...S("Xe 16 chỗ ở Ấn Độ khác xe 16 chỗ ở Việt Nam thế nào?",
        "Nói “xe 16 chỗ”, người Việt nghĩ ngay đến Ford Transit. Ở Ấn Độ, loại tương đương là **Force Tempo Traveller**. Xe cao hơn, trần cao để người lớn đứng gần thẳng lưng, lối đi ở giữa và ghế ngả.",
        ul(
          "**Điều hòa:** có cửa gió dọc hai bên trần, làm mát chậm khi xe vừa đỗ ngoài nắng.",
          "**Tốc độ:** nhiều xe được cài giới hạn khoảng 80 km/h, nên đường dài lâu hơn đi sedan.",
          "**Tay lái:** bên phải, cửa khách mở bên trái.",
          "**Ghế:** xếp 1 cộng 1 hoặc 2 cộng 1 tùy xe. Hãy hỏi ảnh của đúng chiếc xe sẽ đến.",
          "**Hành lý:** để ở khoang sau, trên ghế trống hoặc trên nóc có bạt che."
        ),
        "Đời xe và nội thất không giống nhau giữa các xe cùng số chỗ. Nếu ghế da hay cổng sạc là điều bắt buộc với đoàn bạn, hãy ghi vào yêu cầu báo giá. Xem thêm trang [xe Tempo Traveller 16 chỗ ở Delhi](/16-seater-tempo-traveller-in-delhi)."
      ),
      photo: img("/guest-photos/group-van-interior-tan-pushback-seats.jpg", 1200, 1600, "Ghế ngả trong một xe khách nhỏ", "Nội thất xe khách nhỏ nhìn từ phía trước, các hàng ghế da màu nâu cam có thể ngả và lối đi ở giữa"),
    },
    S("Bốn ví dụ tính tiền thuê xe du lịch Ấn Độ cho đoàn",
      "Con số chung khó hình dung, nên đây là bốn đoàn mẫu. Cách tính giống nhau: số km nhân giá mỗi km, cộng ₹500 cho mỗi ngày của tài xế.",
      table(
        ["Đoàn", "Chuyến", "Tiền xe", "Mỗi người"],
        [
          ["6 người bạn", "Innova Crysta, 4 ngày", g(18000), vnd(3000)],
          ["10 người trong họ", "Xe 12 chỗ, 2 ngày đi Agra, 540 km", g(12880), vnd(1288)],
          ["14 đồng nghiệp", "Xe 16 chỗ, 5 ngày", g(33750), vnd(2411)],
          ["22 thành viên câu lạc bộ", "Xe 26 chỗ, 6 ngày", g(51000), vnd(2318)],
        ],
        "Chưa gồm phí cầu đường, đỗ xe, thuế bang và GST."
      ),
      "Nhìn cột cuối, bạn thấy đoàn 14 người đi năm ngày trả ít hơn nhóm sáu người đi bốn ngày. Từ khoảng mười người trở lên, tiền xe không còn là khoản nặng nhất. Khi đó, hãy dồn ngân sách cho khách sạn gần trung tâm, vì mỗi buổi sáng sẽ bớt được cả tiếng kẹt xe."
    ),
    S("Tempo Traveller hay Force Urbania?",
      table(
        ["Tiêu chí", "Tempo Traveller", "Force Urbania"],
        [
          ["Hình dáng", "Thùng xe vuông, trần cao", "Mới hơn, kính lớn"],
          ["Độ êm", "Khá, hơi xóc ở hàng cuối", "Êm và ít ồn hơn"],
          ["Giá trong thành phố, 12 chỗ", vnd(5500), vnd(6500)],
          ["Dễ thuê", "Có quanh năm", "Ít xe, cần đặt sớm"],
          ["Hợp với", "Gia đình, đoàn hành hương", "Khách công ty, đối tác"],
        ]
      ),
      "Với cung đường Delhi, Agra và Jaipur trên cao tốc, Tempo là đủ. Urbania đáng tiền khi đoàn có lãnh đạo hoặc khách phải xuống xe là vào họp ngay."
    ),
    S("Thuê xe 29 chỗ, 35 chỗ và 50 chỗ",
      "Xe đúng 29 ghế như ở Việt Nam không phổ biến tại Delhi. Nhóm gần nhất là **xe buýt nhỏ 27 đến 35 chỗ**.",
      table(
        ["Loại", "Giá tham khảo một ngày", "Số khách hợp lý"],
        [
          ["Xe buýt nhỏ 27 đến 35 chỗ", `₹8.000 đến ₹10.000 (${vnd(8000)} đến ${vnd(10000)})`, "22 đến 30"],
          ["Xe buýt lớn 40 đến 50 chỗ", `₹11.000 đến ₹13.000 (${vnd(11000)} đến ${vnd(13000)})`, "32 đến 45"],
        ],
        "Khoảng giá thị trường, tùy đời xe, quãng đường và mùa. Giá cuối cùng nằm trong báo giá."
      ),
      "Xe lớn không vào được nhiều phố cổ, và ban ngày Delhi có giờ hạn chế trên một số trục đường. Khách sạn trong hẻm cũng là vấn đề: đoàn phải kéo vali ra đường lớn. Trước khi đặt phòng, hãy hỏi khách sạn xe 12 mét có vào tận cửa không. Thông tin thêm ở trang [thuê xe buýt tại Delhi](/bus-rental-in-delhi)."
    ),
    S("Một xe lớn hay hai xe nhỏ?",
      `Lấy đoàn 20 người đi năm ngày. Một xe 26 chỗ có giá ${g(42500)}. Hai xe 12 chỗ có giá ${g(60000)}. Chênh lệch là ${vnd(17500)}, tức khoảng ${vnd(875)} mỗi người cho cả chuyến.`,
      ul(
        "**Chọn một xe** khi đoàn đi chung mọi nơi, có một hướng dẫn viên và muốn tiết kiệm.",
        "**Chọn hai xe** khi có trẻ nhỏ và người già, khi nhóm muốn chia lịch, hoặc khi khách sạn nằm trong phố hẹp.",
        "**Thêm một taxi** bên cạnh xe lớn nếu có người cần về sớm hay phải nghỉ ở khách sạn."
      ),
      "Hai xe còn có lợi thế ít ai nghĩ tới: một chiếc trục trặc thì đoàn vẫn còn chiếc kia để đưa người già về nghỉ."
    ),
    S("Lịch trình tour đoàn 5 ngày: Delhi, Agra, Jaipur",
      "Lộ trình quen thuộc nhất cho đoàn lần đầu đến Ấn Độ, được chỉnh lại theo nhịp của người đi đông.",
      table(
        ["Ngày", "Chương trình", "Lưu ý cho trưởng đoàn"],
        [
          ["1", "Đón sân bay, về khách sạn, ăn tối gần chỗ ở", "Thu bản sao hộ chiếu một lần cho khách sạn"],
          ["2", "Delhi: Qutub Minar, India Gate, Lotus Temple", "Lotus Temple nghỉ thứ Hai"],
          ["3", "Đi Agra, chiều vào Taj Mahal", "Taj Mahal nghỉ thứ Sáu"],
          ["4", "Fatehpur Sikri, tối đến Jaipur", "Quãng dài nhất, cần nhiều điểm dừng"],
          ["5", "Pháo đài Amber, chiều về Delhi", "Bay sau 23 giờ mới an toàn"],
        ],
        "Vòng này khoảng 750 đến 800 km, vẫn nằm trong mức tối thiểu 1.250 km của năm ngày."
      ),
      `Theo bảng ngày, xe 16 chỗ cho năm ngày là ${g(33750)}. Đoàn 13 người thì mỗi người trả khoảng ${vnd(2596)}. Nên mua vé Taj Mahal qua mạng trước để cả đoàn không phải xếp hàng. Mẹo chọn giờ vào có ở trang [taxi Delhi đi đền Taj Mahal](${L.taj}).`
    ),
    S("Lịch trình 8 ngày: thêm Varanasi hoặc Rishikesh",
      h3("Phương án A: Varanasi"),
      "Sau Jaipur, đoàn về Delhi rồi bay đến Varanasi khoảng một tiếng rưỡi. Ở đó thuê xe riêng hai ngày cho [sông Hằng và Sarnath](/vi-vn/taxi-varanasi-song-hang). Cách này tránh hai ngày ngồi xe đường dài. Đoàn hành hương nên xem trang [taxi đi tứ động tâm](" + L.pilgrim + ") thay cho lịch này.",
      h3("Phương án B: Rishikesh"),
      "Từ Delhi đi xe đến Rishikesh khoảng 240 km. Đoàn ở hai đêm bên sông Hằng, tập yoga buổi sáng, chiều đi bộ qua cầu treo. Xe giữ nguyên từ đầu đến cuối, không phải đổi tài xế.",
      `Với xe 16 chỗ, tám ngày theo bảng là ${g(54000)}. Nếu bay ở giữa, bạn chỉ trả tiền cho những ngày dùng xe. Hãy xin báo giá cả hai cách rồi so sánh.`
    ),
    S("Tour công ty và tour incentive: xe cho đoàn doanh nghiệp",
      "Phòng nhân sự thường cần giấy tờ sớm hơn cần xe. Đây là những thứ bạn nên xin cùng lúc:",
      ol(
        "Báo giá bằng văn bản, ghi loại xe, số ngày, số km và những khoản chưa gồm.",
        "Hóa đơn có thuế GST. Hãy gửi đúng tên công ty và địa chỉ trước khi xuất.",
        "Số điện thoại một người phụ trách, để tài xế không nhận lệnh từ năm người.",
        "Bảng giờ đón chi tiết cho từng khách sạn và từng chuyến bay.",
        "Phương án dự phòng khi chuyến bay đến trễ hoặc xe gặp sự cố."
      ),
      "Đoàn vừa họp vừa đi chơi nên tách hai loại hợp đồng: gói 8 tiếng cho ngày họp trong thành phố và giá liên tỉnh cho ngày đi Agra. Gộp chung thành giá liên tỉnh sẽ khiến công ty trả thừa trong những ngày xe hầu như đứng yên.",
      "Nếu có đối tác Ấn Độ dự tiệc, hãy hỏi trước ai ăn chay. Ở nhiều công ty, quá nửa số khách sẽ chọn món chay."
    ),
    {
      ...S("Du lịch gia đình nhiều thế hệ bằng xe riêng",
        "Ông bà, bố mẹ và các cháu đi chung một xe là lý do nhiều gia đình chọn xe riêng thay cho tour ghép. Xe dừng khi cháu cần, không phải khi chương trình cho phép.",
        ul(
          "Mang theo ghế trẻ em từ nhà. Xe ở Ấn Độ thường không có sẵn, và dây an toàn ở các hàng sau của xe khách nhỏ không phải lúc nào cũng dùng được với ghế trẻ em. Hãy hỏi trước.",
          "Mỗi ngày chỉ một chặng dài. Quãng bốn tiếng nên bắt đầu sau bữa sáng, đúng giờ trẻ dễ ngủ.",
          "Ông bà ngồi hàng đầu, lên xuống ít bậc và ít xóc hơn.",
          "Đặt phòng gần thang máy, và hỏi khách sạn có phòng thông nhau không.",
          "Ghế ngồi cho mỗi em bé, kể cả em chưa đến hai tuổi."
        ),
        "Gia đình sáu hoặc bảy người có thể phân vân giữa Innova và Tempo 9 chỗ. Nếu đi quá ba ngày, hãy chọn Tempo. Chênh lệch là " + vnd(1000) + " một ngày, đổi lại không ai phải ngồi hàng ghế thứ ba với vali kề bên."
      ),
      photo: img("/tour-photos/taj-mahal-agra-family-on-the-garden-path.jpg", 1400, 1000, "Một gia đình ở Taj Mahal", "Một gia đình năm người mặc đồ sáng màu, có hai bé gái đứng phía trước, chụp ảnh trong vườn Taj Mahal"),
    },
    S("Đoàn sinh viên, câu lạc bộ và hội bạn cùng lớp",
      "Nhóm trẻ thường có ngân sách nhỏ và sức đi lớn. Xe 20 hoặc 26 chỗ kín ghế, phòng ba người và bữa trưa ở quán dọc đường làm chi phí giảm rõ rệt.",
      ul(
        "Mang thẻ sinh viên, nhưng đừng trông vào giảm giá. Phần lớn di tích chỉ giảm theo tuổi hoặc quốc tịch.",
        "Chọn hai người giữ quỹ và ghi chi tiêu mỗi tối vào nhóm chat.",
        "Câu lạc bộ nhiếp ảnh nên xin đi sớm hơn một tiếng và ngồi cạnh cửa sổ lớn. Tài xế có thể dừng ở nơi an toàn, không dừng trên cao tốc.",
        "Nhóm họp lớp trên năm mươi tuổi hợp với lịch của gia đình hơn là lịch của sinh viên."
      ),
      "Đoàn có thầy cô phụ trách trẻ dưới 18 tuổi nên mang danh sách số điện thoại phụ huynh, nhóm máu và thuốc dị ứng, in thành hai bản."
    ),
    S("Tour ghép đoàn, tour riêng hay tự thuê xe?",
      table(
        ["", "Tour ghép đoàn", "Tour thiết kế riêng", "Tự thuê xe"],
        [
          ["Đi cùng", "Người lạ", "Nhóm của bạn", "Nhóm của bạn"],
          ["Lịch trình", "Cố định", "Chỉnh trước khi đi", "Đổi được mỗi ngày"],
          ["Hướng dẫn tiếng Việt", "Thường có", "Có, theo yêu cầu", "Không có"],
          ["Người đặt phòng", "Công ty", "Công ty", "Bạn"],
          ["Rẻ nhất khi", "Đi 1 đến 3 người", "Cần người lo trọn gói", "Đi từ 6 người trở lên"],
        ]
      ),
      "Chúng tôi đứng ở cột cuối. Nhiều công ty lữ hành Việt Nam cũng thuê xe của đơn vị địa phương rồi ghép vào tour, nên nếu bạn là công ty lữ hành, hãy gửi chương trình có sẵn để nhận báo giá phần xe."
    ),
    S("Dành cho công ty lữ hành: gửi gì để có giá nhanh?",
      "Một tin nhắn đủ ý giúp bạn nhận giá sau một lần trao đổi thay vì năm lần. Sao chép mẫu sau và điền vào:",
      table(
        ["Thông tin", "Ví dụ"],
        [
          ["Số khách và trưởng đoàn", "18 + 1"],
          ["Vali lớn, vali xách tay", "19 và 19"],
          ["Chuyến bay đến", "Ngày, số hiệu, nhà ga"],
          ["Từng đêm ngủ ở đâu", "Delhi 2, Agra 1, Jaipur 2"],
          ["Điểm tham quan mỗi ngày", "Ghi theo thứ tự muốn đi"],
          ["Xe mong muốn", "26 chỗ, hoặc 2 xe 12 chỗ"],
          ["Yêu cầu thêm", "Nước uống, biển tên công ty, micro"],
        ]
      ),
      "Micro, tủ lạnh và nước uống miễn phí không có sẵn trên mọi xe. Khi khách của bạn đã được hứa điều gì trong chương trình, hãy cho chúng tôi biết để kiểm tra trước."
    ),
    S("Giá xe đoàn gồm gì, chưa gồm gì?",
      table(
        ["Khoản", "Trong giá", "Ghi chú"],
        [
          ["Nhiên liệu", "Có", "Tính trong giá mỗi km"],
          ["Lương tài xế", "Có", ""],
          ["Phụ cấp ngày của tài xế, ₹500", "Có", "Đã cộng vào giá ngày trong bảng"],
          ["Phí cầu đường, cao tốc", "Không", "Xe lớn trả cao hơn taxi"],
          ["Thuế vào bang khác", "Không", "Rajasthan, Uttar Pradesh thu riêng"],
          ["Đỗ xe", "Không", "Trả theo biên lai"],
          ["GST", "Không", "Ghi thành dòng riêng"],
          ["Vé tham quan, ăn, phòng", "Không", "Đoàn tự trả"],
        ],
        "Hãy so sánh các báo giá theo từng dòng, đừng chỉ nhìn tổng số tiền."
      ),
      "Khi một nơi báo giá thấp hơn hẳn, thường là thuế bang và phí cầu đường chưa được nhắc đến. Hỏi thẳng: “Is state tax and toll included?”"
    ),
    S("Vali và chỗ ngồi: bài toán trước khi khởi hành",
      "Quy tắc đơn giản là mỗi khách một vali tối đa 65 cm và một ba lô nhỏ. Đoàn 14 người với 14 vali lớn trong xe 16 chỗ sẽ chật, còn đoàn 11 người thì thoải mái.",
      ul(
        "Buộc dải ruy băng cùng màu vào mọi vali. Người bốc vác nhận ra ngay.",
        "Chỉ định hai người đếm vali khi lên và khi xuống.",
        "Để thuốc, áo khoác và giấy tờ trong túi mang lên ghế.",
        "Hộ chiếu do từng người tự giữ, trưởng đoàn chỉ giữ bản sao.",
        "Mua sắm ở Jaipur xong là lúc xe chật nhất. Hãy chừa một vali rỗng, hoặc gửi hàng nặng về bằng đường bưu điện."
      ),
      "Nếu đường có đoạn núi, đừng để hành lý trên nóc xe. Xe cao sẽ chao nhiều hơn ở khúc cua."
    ),
    S("Một ngày mẫu của tour đoàn trên xe riêng",
      table(
        ["Giờ", "Đoàn làm gì", "Trưởng đoàn làm gì"],
        [
          ["6:30", "Ăn sáng", "Nhắn tài xế xác nhận chỗ đỗ"],
          ["7:15", "Mang vali xuống sảnh", "Đếm vali, trả phòng"],
          ["7:30", "Xe chạy", "Đếm người, đọc lịch trong ngày"],
          ["9:30", "Nghỉ 20 phút", "Mua nước cho cả xe"],
          ["11:00", "Tham quan điểm chính", "Giữ vé, hẹn giờ và nơi gặp lại"],
          ["13:30", "Ăn trưa", "Gọi món đã đặt từ hôm trước"],
          ["15:00", "Điểm thứ hai hoặc đi tiếp", "Hỏi tài xế về kẹt xe"],
          ["18:30", "Nhận phòng", "Chốt giờ đón sáng mai"],
        ],
        "Hai điểm lớn mỗi ngày là đủ cho đoàn trên mười người."
      ),
      "Mỗi lần xuống xe, một đoàn 16 người mất khoảng mười phút để đủ mặt trở lại. Bốn điểm dừng là bốn mươi phút. Lịch trình nào không tính khoản này sẽ trễ từ buổi trưa."
    ),
    S("Khi có chuyện ngoài kế hoạch: xe hỏng, lạc người, có người ốm",
      ul(
        "**Xe hỏng:** gọi văn phòng ngay, ở lại nơi có bóng mát hoặc trong quán. Đừng tự bắt xe lạ cho cả đoàn.",
        "**Lạc người:** quay về điểm hẹn gần nhất, không đi tìm lung tung. Mỗi người nên giữ ảnh biển số xe trong điện thoại.",
        "**Có người ốm:** nhờ khách sạn gọi bác sĩ. Bệnh viện tư ở Delhi, Agra và Jaipur nhận khách nước ngoài, thường yêu cầu trả trước.",
        "**Mất hộ chiếu:** báo cảnh sát lấy giấy xác nhận, rồi liên hệ Đại sứ quán Việt Nam tại New Delhi.",
        "**Tai nạn hoặc nguy hiểm:** gọi **112**, số khẩn cấp chung ở Ấn Độ."
      ),
      "Bảo hiểm du lịch có phần đưa người bệnh về nước là khoản không nên cắt. Hãy gom số hợp đồng bảo hiểm của cả đoàn vào một trang giấy, để trong túi của trưởng đoàn và một bản trên xe."
    ),
    S("Thời gian xe được phép chạy và nghỉ",
      "**Hãy tính tối đa 8 đến 9 tiếng lái xe và khoảng 12 tiếng làm việc một ngày cho một tài xế.** Lịch trình dài hơn không phải là tiết kiệm mà là rủi ro.",
      "Đoàn Việt hay thích đi sớm về khuya. Nếu xem lễ ở Varanasi đến chín giờ tối, sáng sau đừng hẹn xe lúc bốn giờ. Hãy để tài xế ngủ đủ, hoặc xin thêm một xe cho buổi sáng đó.",
      "Mùa sương mù từ cuối tháng 12 đến giữa tháng 1, xe nên lăn bánh sau tám giờ. Tài xế từ chối chạy khi không thấy đường là người bạn nên tin."
    ),
    S("Ăn uống cho đoàn đông người trên đường",
      "Quán dọc cao tốc phục vụ xe đoàn khá nhanh nếu được báo trước. Đoàn trên mười lăm người nên chọn thực đơn từ tối hôm trước và gọi món giống nhau cho mỗi bàn.",
      ul(
        "**Gọi an toàn:** cơm trắng, dal, gà nướng tandoori, bánh naan, dưa leo, sữa chua.",
        "**Hỏi độ cay** bằng câu “no chilli, please”. Ít cay ở Ấn Độ vẫn là cay với nhiều người Việt.",
        "**Mang theo** nước mắm, tương ớt, mì gói và cà phê hòa tan.",
        "**Thịt bò** hầu như không có, thịt heo rất hiếm. Đừng để ai trong đoàn chờ món đó.",
        "**Rượu bia** không bán ở mọi quán, và một số bang có ngày cấm."
      ),
      "Ngân sách bữa trưa ở quán sạch sẽ khoảng ₹400 đến ₹700 một người. Đồ uống thường tính riêng."
    ),
    S("Tiền tip cho tài xế xe đoàn",
      "Tip không bắt buộc. Mức quen thuộc là **₹500 đến ₹1.000 mỗi ngày cho cả đoàn**, đưa vào ngày cuối. Xe lớn có thêm phụ xe thì chia một phần cho người đó, vì chính người ấy xếp mười mấy chiếc vali mỗi sáng.",
      "Trưởng đoàn nên thu quỹ chung từ đầu chuyến, ví dụ 500.000 ₫ mỗi người, đổi ra tiền ₹100 và ₹200. Quỹ này dùng cho tip, nước uống và vệ sinh dọc đường. Không ai phải lục ví ở mỗi trạm dừng."
    ),
    S("Visa cho cả đoàn: ai nộp, nộp thế nào?",
      "Mỗi người cần visa riêng, kể cả trẻ em. Với đoàn du lịch thông thường, từng thành viên nộp e-Visa trên trang chính thức. Trưởng đoàn chỉ nên giúp kiểm tra tên, số hộ chiếu và ngày sinh, vì một chữ sai cũng có thể khiến cả đoàn chờ một người ở quầy làm thủ tục.",
      "Hãy yêu cầu mọi người gửi bản in có chữ GRANTED trước ngày bay một tuần. Hồ sơ, ảnh và lệ phí được giải thích ở trang [visa Ấn Độ cho người Việt](" + L.visa + ")."
    ),
    {
      ...S("Đón đoàn ở sân bay Delhi: ai đứng ở đâu?",
        "Hẹn điểm gặp trước khi bay: cả đoàn tập trung ở băng chuyền, đếm đủ người và vali, rồi mới cùng ra ngoài. Ra lẻ tẻ là cách nhanh nhất để mất một tiếng.",
        "Tài xế cầm bảng tên ở khu đón khách. Xe lớn không được đỗ lâu trước cửa ga, nên tài xế gọi xe vào khi đoàn đã đủ. Hãy để hai người trong đoàn có số WhatsApp hoạt động.",
        "Đoàn đến bằng nhiều chuyến bay khác nhau nên chọn: chờ nhau nếu chênh dưới một tiếng rưỡi, hoặc thuê thêm taxi cho nhóm đến sau. Cách thứ hai thường làm mọi người dễ chịu hơn."
      ),
      photo: img("/guest-photos/delhi-airport-garland-welcome-tempo-traveller.jpg", 960, 1280, "Đón khách ở Delhi", "Khách đeo vòng hoa được đón tại sân bay Delhi, phía sau là xe khách nhỏ màu trắng"),
    },
    S("Kiểm tra an toàn trước khi cả đoàn lên xe",
      "Dành năm phút cho việc này vào sáng đầu tiên. Không tài xế tử tế nào thấy phiền.",
      ol(
        "Biển số nền vàng, chữ đen: đó là xe được phép chở khách.",
        "Bốn lốp còn rõ gai, có lốp dự phòng.",
        "Cửa khách đóng mở êm, cửa thoát hiểm không bị vali chặn.",
        "Dây an toàn ở ghế trước và các ghế có trẻ em ngồi.",
        "Bình chữa cháy và túi sơ cứu nằm ở nơi nhìn thấy.",
        "Điều hòa mát đến hàng ghế cuối sau mười phút."
      ),
      "Trên đường, nếu tài xế vừa lái vừa nghe điện thoại hoặc vượt ẩu, trưởng đoàn cứ nói “slow, please”. Lời nhắc từ một người, nói một lần và bình tĩnh, hiệu quả hơn mười người cùng kêu."
    ),
    S("Mùa cao điểm và ngày nên tránh trong năm 2027",
      table(
        ["Thời điểm", "Ảnh hưởng đến xe đoàn"],
        [
          ["Sau Tết, từ giữa tháng 2", "Nhiều đoàn Việt đi, [thời tiết đẹp](/vi-vn/thoi-tiet-an-do), nên đặt trước 6 tuần"],
          ["Holi, khoảng 22 tháng 3", "Phố đông, bột màu, một số nơi đóng cửa buổi sáng"],
          ["Tháng 5 và 6", "Nóng trên 40°, giá phòng thấp"],
          ["Tháng 10 đến 12", "Mùa du lịch chính, xe 12 đến 26 chỗ hết sớm"],
          ["Diwali, khoảng 29 tháng 10", "Tài xế về quê, đường ra khỏi Delhi kẹt"],
        ]
      ),
      "Muốn rẻ và ít người, hãy chọn đầu tháng 9 hoặc nửa sau tháng 3. Trời ấm nhưng đoàn vẫn đi tham quan được nếu bắt đầu sớm."
    ),
    S("Quy trình đặt xe đoàn với Go India Cab",
      ol(
        "Gửi số người, ngày và các thành phố qua [WhatsApp](" + WA + ").",
        "Nhận báo giá bằng văn bản cho một hoặc hai phương án xe.",
        "Chốt loại xe, đặt cọc **15%**.",
        "Trước ngày đi một tuần, gửi danh sách khách sạn và chuyến bay.",
        "Một ngày trước, nhận tên tài xế, số điện thoại và biển số.",
        "Kiểm tra xe lúc đón: lốp, điều hòa, dây an toàn, số ghế. Có gì không đúng, báo văn phòng ngay khi xe chưa chạy."
      ),
      "Chúng tôi trả lời bằng tiếng Anh, và đọc được tin nhắn tiếng Việt qua công cụ dịch. Khởi hành từ Delhi, Noida, Gurugram và các vùng lân cận là thuận tiện nhất. Nếu nhóm chỉ có ba đến năm người, hãy xem trang chính [taxi du lịch Ấn Độ](" + HUB + ") để chọn sedan hoặc Innova."
    ),
  ],
  faqs: [
    Q("Thuê xe 16 chỗ đi Agra trong ngày bao nhiêu tiền?", `Khoảng ${g(12250)} cho quãng đường gần 470 km đi về, đã có phụ cấp tài xế. Phí cao tốc và thuế tính thêm.`),
    Q("Xe 16 chỗ ngồi được mấy người có vali?", "11 đến 14 người là hợp lý. Đủ 16 người chỉ nên đi trong ngày, không mang vali."),
    Q("Ấn Độ có xe 29 chỗ không?", "Loại gần nhất là xe buýt nhỏ 27 đến 35 chỗ, giá khoảng ₹8.000 đến ₹10.000 một ngày."),
    Q("Đoàn 20 người nên thuê xe gì?", "Xe 26 chỗ nếu đi chung và muốn tiết kiệm, hoặc hai xe 12 chỗ nếu có nhiều người già và trẻ nhỏ."),
    Q("Giá tính theo người hay theo xe?", "Theo xe. Càng đông người, phần của mỗi người càng ít, miễn là không ngồi quá chật."),
    Q("Có tài xế nói tiếng Việt không?", "Không. Tài xế nói tiếng Hindi và tiếng Anh cơ bản. Trưởng đoàn nên biết chút tiếng Anh hoặc dùng công cụ dịch."),
    Q("Có thể thuê xe tự lái cho đoàn không?", "Chúng tôi chỉ cho thuê xe có tài xế. Giao thông Ấn Độ đi bên trái và khá hỗn loạn với người mới đến."),
    Q("Xe đoàn có ghế trẻ em không?", "Thường không có sẵn. Bạn nên mang theo và hỏi trước về dây an toàn của xe."),
    Q("Có xuất hóa đơn cho công ty không?", "Có thể yêu cầu hóa đơn GST. Hãy gửi tên và địa chỉ công ty khi đặt xe."),
    Q("Tài xế ngủ ở đâu trong chuyến nhiều ngày?", "Tài xế tự lo bằng phụ cấp ngày. Một số khách sạn có phòng cho tài xế, đoàn không phải trả thêm."),
    Q("Nên đặt xe đoàn trước bao lâu?", "Bốn đến sáu tuần cho xe 12 đến 26 chỗ từ tháng 10 đến tháng 3. Xe buýt nên đặt sớm hơn."),
    Q("Đoàn đổi lịch giữa chuyến được không?", "Được trong phạm vi hợp lý. Hãy báo văn phòng để tính lại km trước khi xe đổi hướng."),
    Q("Xe có Wi-Fi không?", "Đừng trông vào Wi-Fi trên xe. Mỗi nhóm nên có vài người mua SIM Ấn Độ hoặc eSIM."),
    Q("Có thể đưa đoàn sang Nepal không?", "Cần giấy phép riêng cho xe và visa phù hợp cho khách. Hãy hỏi trước khi chốt lịch."),
  ],
}
