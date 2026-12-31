import { ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, ul, g, vnd, img, type VnPage } from "./shared"

// One-way fares and the 8 h / 80 km Delhi packages are the published ones also used on svSeCluster/flygplats.ts. Transfers inside the city are quoted per address (no public price).
// Terminal facts (free shuttle at pillar 10 every 20 minutes, tunnel to T2 at pillar 18, metro about 20 minutes, arrivals on the lower level): newdelhiairport.in, read 31 December 2026. Metro fare and hours: travel guides.
// Keywords: Keyword Planner, location Vietnam, December 2025 to November 2026. new delhi 1k to 10k; sân bay new delhi, múi giờ ấn độ, đổi tiền ấn độ, vé máy bay đi ấn độ 100 to 1k;
// sân bay delhi, sân bay indira gandhi, taxi delhi, sim ấn độ, vé máy bay đi delhi 10 to 100.
export const sanBay: VnPage = {
  slug: "taxi-san-bay-delhi",
  navTitle: "Taxi sân bay Delhi",
  navNote: "Đón ở Terminal 3, thời gian về khách sạn, đi Agra và Jaipur, đổi tiền, SIM, metro",
  metaTitle: "Taxi sân bay Delhi: đón ở Terminal 3, giá và giờ đi",
  metaDescription: "Đặt taxi sân bay Delhi (Indira Gandhi) cho khách Việt: đón ở Terminal 3 cả ngày đêm, thời gian về khách sạn, giá đi Agra, Jaipur, đổi tiền, SIM.",
  h1: "Taxi sân bay Delhi",
  h1Tagline: "đón ở Terminal 3, về khách sạn hoặc đi thẳng Agra",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "taxi sân bay delhi",
  ctaHeading: "Gửi số hiệu chuyến bay để đặt taxi",
  intro: "Máy bay từ Việt Nam thường đến Delhi khi trời đã tối, và cả nhà chỉ muốn một chiếc giường. Đặt trước **taxi sân bay Delhi**, bạn đi thẳng từ băng chuyền hành lý đến người tài xế đã có tên bạn trong tay. Trang này chỉ rõ đường đi trong **sân bay New Delhi**, chỗ gặp xe, thời gian về từng khu và giá đi các thành phố gần đó.",
  heroPoints: [
    "**Đón:** cả ngày lẫn đêm ở Terminal 3, có thể đón ở T1 và T2",
    "**Về trung tâm:** khoảng 17 km, 35 đến 70 phút",
    `**Đi thẳng Agra:** sedan ${g(4284)} một chiều`,
    `**Thuê xe 8 giờ ở Delhi:** sedan ${g(2000)}`,
    "**Trước khi bay:** bạn nhận tên, số điện thoại tài xế và biển số",
  ],
  quick: {
    q: "Đặt taxi từ sân bay Delhi về khách sạn như thế nào?",
    a: `Gửi **số hiệu chuyến bay, ngày đến, địa chỉ khách sạn, số người và số vali** qua WhatsApp. Bạn nhận giá bằng văn bản và đặt cọc **15%**. Tài xế chờ theo giờ hạ cánh thật ở **Terminal 3**. Chuyến trong nội thành được báo giá theo địa chỉ. Đi thẳng đến Agra bằng sedan có giá **${g(4284)}**.`,
  },
  heroPos: "50% 55%",
  hero: img("/de/familie-mit-koffern-ankunft-flughafen-delhi.webp", 1280, 960, "Một gia đình ở sảnh đến quốc tế, Delhi", "Nhân viên đón một gia đình đẩy xe chất vali lớn dưới biển International Arrivals ở sân bay Delhi"),
  sections: [
    S("Giá taxi từ sân bay Delhi đi các thành phố",
      "Trong vùng thủ đô, chúng tôi báo giá theo địa chỉ, vì khách sạn ở Aerocity chỉ cách nhà ga vài phút còn Noida có khi mất hơn một tiếng. Đi xa hơn thì có mức giá khởi điểm:",
      table(
        ["Từ sân bay đến", "Quãng đường", "Sedan, một chiều"],
        [
          ["Agra", "Khoảng 235 km", "Từ " + g(4284)],
          ["Jaipur", "Khoảng 270 km", `₹3.500 đến ₹5.000 (${vnd(3500)} đến ${vnd(5000)})`],
          ["Chandigarh", "Khoảng 250 km", "Từ " + g(3000)],
          ["Rishikesh", "Khoảng 250 km", `₹5.000 đến ₹6.500 (${vnd(5000)} đến ${vnd(6500)})`],
          ["Amritsar", "Khoảng 455 km", g(8896)],
        ],
        "Giá cho cả xe. Phí cao tốc, đỗ xe ở sân bay, thuế bang và GST tính riêng. ₹1 = 277 đồng (31/12/2026)."
      ),
      "Hãy yêu cầu ghi phí đỗ xe thành một dòng riêng trong báo giá. Như thế, nửa đêm bạn không phải bàn chuyện tiền lẻ với ai."
    ),
    S("Bước 1: từ cửa máy bay đến quầy nhập cảnh",
      "**Sân bay New Delhi có tên chính thức là Indira Gandhi International Airport, mã DEL.** Các chuyến bay quốc tế dùng **Terminal 3**, khu đến nằm ở tầng dưới.",
      ol(
        "Đi theo biển **Arrivals** qua một hành lang dài, có băng chuyền cho người đi bộ. Ghé nhà vệ sinh ở đây, vì phía trước không tiện nữa.",
        "Tìm quầy dành cho e-Visa. Đưa hộ chiếu, giấy ETA và mã e-Arrival Card.",
        "Lấy dấu vân tay, chụp ảnh. Xem lại con dấu trước khi rời quầy.",
        "Xuống khu băng chuyền. Màn hình ghi số chuyến bay, đừng nhìn tên thành phố vì có nhiều chuyến từ cùng một nơi."
      ),
      "Chưa làm visa? Đọc trang [visa Ấn Độ cho người Việt](" + L.visa + ") trước. Không có ETA, hãng bay sẽ không cho bạn lên máy bay từ Việt Nam."
    ),
    S("Bước 2: lấy vali, qua hải quan, ra sảnh đến",
      "Xe đẩy hành lý miễn phí nằm cạnh băng chuyền. Trước khi đi tiếp, đếm vali và xem khóa. Nếu thiếu một chiếc, hãy báo quầy của hãng **ngay trong khu này** và xin mã hồ sơ, vì ra ngoài rồi quay vào rất khó.",
      "Không có gì phải khai thì đi lối xanh. Mang nhiều hơn 5.000 USD tiền mặt, hoặc tổng tiền và séc du lịch trên 10.000 USD, bạn phải khai báo. Thực phẩm đóng gói cho cá nhân thường không sao, còn thịt tươi, trái cây và cây giống nên để ở nhà.",
      "Qua hải quan là sảnh đến với quầy đổi tiền, cây ATM và quầy SIM. Hãy làm xong những việc này ở trong nhà, vì sau cửa kính bạn khó quay lại."
    ),
    {
      ...S("Bước 3: gặp tài xế taxi ở đâu?",
        ol(
          "Bật điện thoại, kết nối Wi-Fi của sân bay hoặc eSIM.",
          "Nhắn tài xế theo số trong tin xác nhận: “I am at arrivals.”",
          "Ra cửa, đứng cạnh một **cột có đánh số** và gửi số cột đó.",
          "So biển số xe với tin nhắn, rồi mới để người khác chạm vào vali.",
          "Lên xe, cài dây an toàn, nhắn cho người nhà."
        ),
        "Muốn có người cầm bảng tên, hãy ghi vào lúc đặt xe. Đoàn đông nên chọn bảng tên, còn khách đi một mình tìm nhau qua số cột nhanh hơn.",
        "Mười phút mà chưa thấy nhau thì gọi văn phòng, có người trực suốt ngày đêm. Đừng đổi sang xe khác chỉ vì có người nói “tài xế của bạn nhờ tôi đến”."
      ),
      photo: img("/guest-photos/delhi-airport-welcome-sign-guests-with-driver.jpg", 960, 1280, "Đón khách với hoa và bảng tên", "Tài xế áo xanh trao bó hoa hồng cho hai vị khách, xe đẩy phía trước chất vali đỏ có dán bảng chào mừng"),
    },
    S("Từ lúc hạ cánh đến lúc lên taxi mất bao lâu?",
      "**Hãy tính một tiếng đến một tiếng rưỡi.** Buổi chiều vắng, có người ra ngoài sau bốn mươi phút. Từ 22 giờ đến 3 giờ sáng, nhiều máy bay lớn đến cùng lúc và có thể mất hai tiếng.",
      ul(
        "**Khai e-Arrival Card ở nhà**, trong vòng 72 giờ trước khi đến.",
        "**Buộc ruy băng màu** vào vali để nhận ra từ xa.",
        "**Để hàng miễn thuế** cho chiều về.",
        "**Chọn ghế phía trước** trong máy bay nếu được, bạn sẽ đứng đầu hàng nhập cảnh."
      ),
      "Tài xế tính giờ theo lúc máy bay chạm đất, không theo giờ in trên vé. Chuyến bay trễ ba tiếng thì xe cũng đến trễ ba tiếng. Chỉ khi bạn đổi sang chuyến khác, hãy báo lại số hiệu mới."
    ),
    S("Từ sân bay Delhi về từng khu: bao xa, bao lâu?",
      table(
        ["Khu", "Quãng đường từ T3", "Ban đêm", "Giờ cao điểm"],
        [
          ["Aerocity", "5 km", "10 phút", "20 phút"],
          ["Vasant Kunj, Hauz Khas", "10 đến 14 km", "25 phút", "50 phút"],
          ["Connaught Place", "17 km", "35 phút", "70 phút"],
          ["Paharganj, Karol Bagh", "17 km", "35 phút", "75 phút"],
          ["Gurugram", "15 đến 20 km", "30 phút", "60 phút"],
          ["Phố cổ Old Delhi", "22 km", "45 phút", "90 phút"],
          ["Noida", "30 km", "50 phút", "90 phút"],
        ],
        "Con số ước chừng. Sương mù, mưa lớn và ngày lễ làm lâu hơn."
      ),
      "Đường kẹt nhất từ 8:30 đến 11:00 và từ 17:00 đến 21:00. Chuyến đêm có một điểm hay: cùng một quãng đường, bạn đi chỉ mất nửa thời gian."
    ),
    S("Đến Delhi lúc nửa đêm có an toàn không?",
      "Bên trong nhà ga sáng đèn, có bảo vệ và đông người suốt 24 giờ. Chỗ yếu là vỉa hè bên ngoài, nơi khách mệt mỏi đứng tìm xe giữa những lời mời chào. Xe đặt trước giúp bạn bỏ qua đúng đoạn đó.",
      "Báo khách sạn rằng bạn đến khuya và xin số lễ tân gửi cho chúng tôi. Nhiều khách sạn nhỏ khóa cổng sau 23 giờ, và tài xế gọi trước thì cửa mở sẵn.",
      "**Phụ nữ đi một mình:** ngồi ghế sau, chia sẻ vị trí với người nhà, gửi ảnh biển số trước khi xe chạy. Số khẩn cấp ở Ấn Độ là **112**. Muốn văn phòng nhắn hỏi cho đến khi bạn nhận phòng, chỉ cần nói một câu lúc đặt xe."
    ),
    S("Taxi đặt trước, taxi trả trước, taxi công nghệ hay metro?",
      table(
        ["Cách đi", "Hợp khi", "Bất tiện khi"],
        [
          ["Taxi đặt trước", "Đến khuya, có trẻ em, nhiều vali", "Bạn thích tự quyết lúc đến nơi"],
          ["Quầy prepaid taxi", "Địa chỉ rõ ràng, một hai người", "Xe cũ, ít chỗ để vali lớn"],
          ["Uber, Ola", "Điện thoại có mạng, quen dùng", "Chưa có SIM, giờ cao điểm giá tăng"],
          ["Metro Airport Express", "Ban ngày, chỉ có ba lô", "Khách sạn xa ga, mang nhiều đồ"],
        ]
      ),
      "Với **prepaid taxi**, bạn trả tiền ở quầy và nhận một tờ phiếu. Chỉ đưa phiếu cho tài xế khi đã đến nơi, vì người ta dùng nó để lấy tiền công.",
      "Khác biệt lớn nhất của xe đặt trước là bạn biết giá từ khi còn ở Việt Nam, và loại xe được chọn theo số vali của bạn."
    ),
    S("Metro từ sân bay Delhi về trung tâm",
      "Tuyến màu cam **Airport Express** nối Terminal 3 với ga New Delhi trong khoảng 20 phút. Các sách hướng dẫn ghi giá vé 50 đến 80 rupee, tức chưa đến 25.000 đồng, và tàu chạy từ khoảng 5 giờ sáng đến 23 giờ.",
      "Tàu sạch, mát và đúng giờ. Phần khó là ra khỏi ga New Delhi: cầu thang cao, người đông, và nhiều người đề nghị giúp để lấy tiền. Phần lớn khách cuối cùng vẫn gọi taxi từ đó.",
      "Quy tắc của chúng tôi: đến trong khoảng 8 giờ đến 18 giờ, chỉ có một ba lô, ở gần ga metro thì đi metro. Còn lại, đi xe."
    ),
    S("Những chiêu lừa ở sân bay Delhi và cách trả lời",
      "Phần lớn khách không gặp chuyện gì. Nhưng các chiêu giống nhau đến mức học thuộc được:",
      table(
        ["Họ nói", "Ý thật", "Bạn làm"],
        [
          ["“Khách sạn của bạn đóng cửa rồi”", "Muốn đưa bạn đến nơi trả hoa hồng", "Tự gọi khách sạn"],
          ["“Đường bị chặn, phải ghé văn phòng du lịch”", "Muốn bán tour", "Nói không và đi tiếp"],
          ["“Tài xế của bạn về rồi”", "Muốn giành khách", "Gọi số trong tin xác nhận"],
          ["“Đưa tôi xách vali cho”", "Sẽ đòi tiền", "Giữ tay trên xe đẩy"],
          ["“Văn phòng chính phủ ở ngay đây”", "Văn phòng tư nhân", "Không vào"],
        ]
      ),
      "Một tiếng “No, thank you” là đủ. Bạn không cần giải thích và không cần đứng lại. Tin nhắn có giá, tên tài xế và biển số là câu trả lời tốt nhất cho mọi lời mời."
    ),
    {
      ...S("Xe nào chở vừa số vali của gia đình bạn?",
        "Đếm vali trước, đếm người sau. Bốn người lớn ngồi vừa một chiếc sedan, nhưng bốn vali lớn thì không.",
        table(
          ["Số người", "Vali lớn", "Xe hợp lý"],
          [
            ["1 đến 2", "2", "Sedan"],
            ["2 đến 3", "3", "Ertiga"],
            ["4 đến 5", "4 đến 5", "Innova Crysta"],
            ["6 đến 10", "8 đến 10", "Tempo Traveller 12 chỗ"],
            ["11 đến 14", "Trên 10", "Tempo Traveller 16 chỗ"],
          ]
        ),
        "Có thùng xốp đựng đồ khô, xe đẩy em bé hay xe lăn gấp, hãy ghi kích thước vào tin nhắn. Đoàn trên mười người xem thêm trang [thuê xe tour đoàn](" + L.group + ")."
      ),
      photo: img("/jp/delhi-airport-innova-luggage.webp", 960, 1200, "Bốn khách và vali bên xe Innova", "Bốn vị khách đứng cùng nhiều vali cao phía sau chiếc Toyota Innova trắng mở cốp dưới trời xanh"),
    },
    S("Hạ cánh rồi đi thẳng đến Agra hoặc Jaipur",
      table(
        ["Giờ hạ cánh", "Đi Agra", "Đi Jaipur"],
        [
          ["Trước 5 giờ sáng", "Đi luôn, ngủ thêm ở Agra", "Đi luôn, nghỉ giữa đường"],
          ["5 đến 13 giờ", "Đi luôn, tối dạo Agra", "Đi luôn, đến trước tối"],
          ["13 đến 17 giờ", "Được, đến khuya", "Nên ngủ lại Delhi"],
          ["Sau 17 giờ", "Ngủ ở Aerocity, sáng đi sớm", "Ngủ ở Aerocity, sáng đi sớm"],
        ]
      ),
      "Đường đến Agra mất hơn bốn tiếng kể cả nghỉ, đến Jaipur mất năm đến sáu tiếng. Vì an toàn, chúng tôi không khuyến khích chạy đường dài sau 21 giờ.",
      "Agra vắng khách vào thứ Sáu vì Taj Mahal đóng cửa. Chi tiết nằm ở trang [taxi Delhi đi đền Taj Mahal](" + L.taj + "). Muốn nối cả hai thành phố, xem [tour Tam giác vàng bằng taxi](" + L.triangle + ")."
    ),
    S("Giữ xe luôn cho những ngày sau",
      "Nhiều khách đặt riêng lượt đón rồi mới hỏi phần còn lại. Nếu bạn đã biết mình sẽ đi Agra hoặc Jaipur, để một tài xế theo từ đầu sẽ tiện hơn và dễ tính tiền hơn.",
      fleetTable("vi", [3, 4], "Giá ngày cho cả xe, có tài xế, nhiên liệu và 250 km mỗi ngày. Phí đường, đỗ xe, thuế tính riêng."),
      "Cách hoạt động của dịch vụ, từ báo giá đến ngày trả khách, được mô tả ở trang chính [taxi du lịch Ấn Độ có tài xế](" + HUB + ")."
    ),
    S("Đến sớm, chưa được nhận phòng: thuê taxi nửa ngày",
      "Phòng thường sẵn sàng lúc 14 giờ, còn bạn đã đứng ngoài đường lúc 8 giờ. Gói **8 giờ, 80 km** giải quyết việc này, vali nằm trong cốp xe.",
      table(
        ["Xe", "8 giờ, 80 km", "10 giờ, 100 km"],
        [
          ["Sedan", g(2000), g(2400)],
          ["Ertiga", g(2500), g(3000)],
          ["Innova Crysta", g(3500), g(4000)],
          ["Tempo Traveller 12 chỗ", g(5500), g(6000)],
        ],
        "Trong vùng Delhi. Phí đỗ xe, phụ phí đêm và GST tính riêng."
      ),
      ol(
        "**8:30:** ăn sáng ở nam Delhi, bánh paratha nóng và trà sữa.",
        "**10:00:** Qutub Minar, gần sân bay nhất trong các di tích lớn.",
        "**11:45:** lăng Humayun.",
        "**13:15:** chạy ngang India Gate, ăn trưa.",
        "**14:30:** nhận phòng và ngủ."
      )
    ),
    S("Đổi tiền Ấn Độ ở sân bay: bao nhiêu là đủ?",
      "Đồng Việt Nam hầu như không đổi được ở Delhi. Hãy mang **đô la Mỹ** tờ mới, hoặc dùng thẻ rút tiền quốc tế.",
      ul(
        "**Ở sân bay:** đổi khoảng 20 đến 30 USD, đủ cho nước uống, tiền tip và bữa đầu. Tỷ giá trong phố tốt hơn.",
        "**ATM:** chọn trả bằng rupee, từ chối khi máy đề nghị quy đổi sang tiền Việt.",
        "**Tiền lẻ:** xin tờ ₹10, ₹50, ₹100. Ít ai có tiền thối cho tờ ₹500.",
        "**Đếm lại** trước mặt nhân viên và giữ biên lai, bạn cần nó nếu muốn đổi ngược lại."
      ),
      "Để dễ nhẩm: ₹100 là khoảng 28.000 đồng, ₹500 là khoảng 139.000 đồng. Người Ấn trả tiền bằng mã QR khắp nơi, nhưng hệ thống ấy cần số điện thoại hoặc tài khoản trong nước, nên khách ngắn ngày vẫn dùng tiền mặt."
    ),
    S("SIM Ấn Độ và eSIM: mua ở đâu cho kịp gọi tài xế?",
      "Cách nhàn nhất là cài **eSIM Ấn Độ** từ nhà, bật lên khi máy bay chạm đất. Phần lớn gói eSIM chỉ có dữ liệu, không có số để gọi, nhưng WhatsApp vẫn chạy tốt.",
      "Mua **SIM Ấn Độ** tại sân bay thì cần hộ chiếu, visa và địa chỉ khách sạn. Kích hoạt có thể mất vài tiếng, nên SIM này thường chưa dùng được để gọi tài xế ngay lúc ấy.",
      "Wi-Fi sân bay yêu cầu nhập số điện thoại để nhận mã. SIM Việt Nam bật chuyển vùng sẽ nhận được tin nhắn. Trước chuyến bay, hãy chụp màn hình tin xác nhận xe, vì ảnh chụp không cần mạng."
    ),
    S("Múi giờ Ấn Độ và giờ hẹn với tài xế",
      "**Ấn Độ chậm hơn Việt Nam 1 giờ 30 phút, quanh năm.** Khi Hà Nội là 21 giờ thì Delhi là 19 giờ 30.",
      "Giờ đến in trên vé luôn là giờ địa phương, tức giờ Delhi. Chỉ cần gửi nguyên ảnh chụp vé, bạn không phải tính gì. Người hay nhầm nhất là khách hạ cánh sau nửa đêm: ngày đón đã sang hôm sau.",
      table(
        ["Hà Nội, TP. Hồ Chí Minh", "Delhi"],
        [
          ["06:00", "04:30"],
          ["12:00", "10:30"],
          ["18:00", "16:30"],
          ["01:00 ngày 6", "23:30 ngày 5"],
        ]
      )
    ),
    S("Vé máy bay đi Delhi từ Việt Nam: chọn chuyến nào cho tiện xe?",
      "Có chuyến bay thẳng giữa Việt Nam và Delhi, bay khoảng bốn tiếng rưỡi đến năm tiếng. Vietnam Airlines, Vietjet, Air India và IndiGo đều được ghi nhận có khai thác. Lịch và số chuyến đổi theo mùa, nên hãy xem trang của hãng.",
      ul(
        "**Đến ban ngày:** có thể đi Agra ngay, tiết kiệm một đêm ở Delhi.",
        "**Đến khuya:** vé hay rẻ hơn. Đặt phòng ở Aerocity và taxi đón trước.",
        "**Nối chuyến ở Bangkok hoặc Singapore:** kiểm tra vali có đi thẳng đến Delhi không.",
        "**Giá vé:** mùa cao điểm từ tháng 11 đến tháng 2 và dịp Tết đắt hơn, nên mua sớm."
      ),
      "Đi hành hương thì so thêm vé đến Varanasi hoặc Gaya. Trang [taxi hành hương Ấn Độ](" + L.pilgrim + ") giải thích nên bắt đầu ở đâu."
    ),
    S("Đổi nhà ga: T3 sang T1 hoặc T2 để bay nội địa",
      "Vé nội địa đi Varanasi, Srinagar hay Leh có thể xuất phát từ nhà ga khác. Xem chữ T1, T2, T3 trên vé.",
      table(
        ["Từ T3 đến", "Xe buýt miễn phí", "Cách khác"],
        [
          ["Terminal 2", "Cột số 10, khoảng 20 phút một chuyến", "Hầm đi bộ gần cột số 18"],
          ["Terminal 1", "Cột số 10, khoảng 20 phút một chuyến", "Taxi từ khu đến"],
        ],
        "Theo trang của sân bay, xem ngày 31/12/2026. Cần thẻ lên máy bay hoặc vé của chuyến tiếp theo."
      ),
      "Hai vé rời nhau thì chừa **ít nhất bốn tiếng**, mùa cao điểm nên là năm tiếng. Bạn phải qua nhập cảnh, lấy vali, đổi nhà ga và làm thủ tục lại từ đầu."
    ),
    S("Quá cảnh ở Delhi: đủ giờ ra phố không?",
      "Muốn rời nhà ga, bạn phải có visa, kể cả khi chỉ ra vài tiếng.",
      table(
        ["Thời gian giữa hai chuyến", "Có thể làm"],
        [
          ["Dưới 7 tiếng", "Ở lại trong sân bay"],
          ["7 đến 9 tiếng", "Ăn uống, đi bộ ở Aerocity"],
          ["9 đến 12 tiếng", "Qutub Minar và một khu vườn ở nam Delhi"],
          ["Trên 14 tiếng", "Một vòng Delhi bằng taxi theo giờ"],
        ],
        "Đã tính ba tiếng có mặt trước giờ bay."
      ),
      "Cho chúng tôi biết giờ phải có mặt lại ở nhà ga, lịch sẽ được tính ngược từ đó. Rủi ro nằm ở kẹt xe buổi chiều, không phải ở quãng đường."
    ),
    {
      ...S("Đón ông bà và trẻ nhỏ tại sân bay",
        "Người lớn tuổi có thể xin **xe lăn miễn phí** của hãng bay. Đăng ký trước chuyến bay ít nhất 48 giờ. Nhân viên đẩy xe qua lối riêng ở quầy nhập cảnh, và cả gia đình thường được đi cùng.",
        ul(
          "Ghế trẻ em không có sẵn trên taxi Ấn Độ. Mang ghế nâng loại nhẹ và báo trước để tài xế lắp.",
          "Để sữa, bánh, khăn ướt trong túi xách tay, vì hàng nhập cảnh không có quầy bán đồ.",
          "Áo khoác mỏng cho cả nhà: trong nhà ga lạnh, ngoài trời tháng 12 còn lạnh hơn.",
          "Người đau gối nên đi Innova Crysta, bước lên xuống dễ hơn sedan."
        ),
        "Hãy ghi tuổi của các cụ và các bé trong tin đặt xe. Tài xế sẽ đỗ ở chỗ gần cửa ra nhất có thể."
      ),
      photo: img("/guest-photos/family-with-rose-bouquet-airport-taxi-pickup.jpg", 1064, 1330, "Ba người trong một gia đình ở bãi đón taxi", "Người mẹ cầm bó hoa đứng giữa hai người trẻ đeo ba lô ở khu đón khách có mái che của sân bay"),
    },
    S("Khách sạn gần sân bay Delhi hay ở trung tâm?",
      "**Aerocity** cách Terminal 3 khoảng 5 km, có nhà hàng, ATM và ga metro riêng. Giá cao hơn trong phố, bù lại bạn vào giường sớm hơn một tiếng. Đây là lựa chọn tốt nếu đến khuya hoặc sáng sớm hôm sau đi tiếp.",
      ul(
        "**Nam Delhi:** yên tĩnh, nhiều cây, hợp ở hai đêm.",
        "**Connaught Place:** giữa thành phố, đi đâu cũng tiện.",
        "**Karol Bagh, Paharganj:** rẻ, nhộn nhịp, đường hẹp và ồn. Hỏi phòng quay vào trong.",
        "**Gurugram:** hợp khách công tác."
      ),
      "Đến lúc 2 giờ sáng, bạn phải đặt phòng từ đêm hôm trước. Nhiều người quên điều này và phải ngồi ở sảnh đến trưa."
    ),
    S("Đón khách công tác: Gurugram, Noida và hội chợ",
      "Nhiều người Việt đến Delhi không phải để du lịch mà để gặp nhà cung cấp dược, dệt may hay máy móc. Với lịch họp dày, một chiếc xe đi suốt ngày tiện hơn gọi từng cuốc.",
      table(
        ["Điểm đến", "Từ Terminal 3", "Nên biết"],
        [
          ["Gurugram", "15 đến 20 km", "Kẹt nặng từ 17 giờ, họp xong sớm thì về sớm"],
          ["Noida, Greater Noida", "30 đến 50 km", "Nơi có nhiều nhà máy và trung tâm hội chợ"],
          ["Yashobhoomi, Dwarka", "Khoảng 10 km", "Trung tâm hội nghị gần sân bay nhất"],
          ["Bharat Mandapam", "Khoảng 20 km", "Ngày khai mạc nên xuống xe cách cổng một đoạn"],
        ]
      ),
      "Báo giá ghi được tên công ty nếu bạn gửi thông tin trước. Phí chờ, giờ phụ trội và phí đỗ xe nên thống nhất bằng văn bản, để khi về không phải giải thích với kế toán."
    ),
    S("Câu tiếng Anh ngắn để nhắn tài xế ở sân bay",
      table(
        ["Muốn nói", "Nhắn thế này"],
        [
          ["Tôi vừa hạ cánh", "I have landed."],
          ["Tôi đang chờ hành lý", "Waiting for my bags, 20 minutes."],
          ["Tôi ở cột số 12", "I am at pillar 12."],
          ["Gửi cho tôi biển số xe", "Please send the car number."],
          ["Ghé cây ATM giúp tôi", "Please stop at an ATM."],
          ["Bật máy lạnh nhỏ lại", "AC low, please."],
          ["Đây là khách sạn của tôi", "This is my hotel. Please call them."]
        ]
      ),
      "Lưu bảng này thành ảnh trong điện thoại. Tài xế đọc tin nhắn ngắn tốt hơn nghe điện thoại giữa tiếng còi xe, và bạn có sẵn bằng chứng về những gì đã thỏa thuận."
    ),
    S("Kiểm tra trước khi rời Việt Nam: danh sách cho ngày bay",
      ul(
        "Bản in ETA và hộ chiếu còn hạn trên sáu tháng.",
        "Mã e-Arrival Card, khai trong vòng 72 giờ trước khi đến.",
        "Tin xác nhận taxi sân bay Delhi, chụp màn hình.",
        "Địa chỉ khách sạn bằng tiếng Anh, có số điện thoại.",
        "Khoảng 100 USD tờ mới và một thẻ đã mở thanh toán quốc tế.",
        "Áo khoác trong hành lý xách tay nếu đi từ tháng 11 đến tháng 2.",
        "Sạc dự phòng để trong túi xách tay, không gửi theo vali."
      ),
      "Đưa cho người ở nhà một bản sao của tất cả. Nếu điện thoại hết pin hoặc bị mất, chỉ một cuộc gọi là bạn có lại mọi số cần thiết."
    ),
    S("Chiều về: taxi ra sân bay Delhi lúc mấy giờ?",
      "Có mặt ở nhà ga **ba tiếng** trước chuyến bay quốc tế. Cộng thêm thời gian trên đường:",
      table(
        ["Máy bay cất cánh", "Rời khách sạn ở trung tâm"],
        [
          ["06:00", "02:15"],
          ["12:00", "07:45"],
          ["19:00", "14:30"],
          ["23:30", "18:30"],
        ],
        "Đã tính giờ kẹt xe. Từ Aerocity thì đi muộn hơn khoảng 45 phút."
      ),
      "Phải có vé in hoặc vé trong điện thoại cùng hộ chiếu mới qua được cửa nhà ga. Người tiễn không vào được, nên hãy tạm biệt ở ngoài. Tiêu hết rupee trước quầy an ninh, vì mang tiền Ấn về nhà bạn khó đổi lại."
    ),
    S("Đặt taxi sân bay Delhi: cần gửi những gì?",
      ol(
        "Ảnh chụp vé có số hiệu chuyến bay.",
        "Tên khách sạn, địa chỉ và số điện thoại.",
        "Số người, số vali, có trẻ em hoặc xe lăn không.",
        "Muốn có bảng tên hay chỉ nhắn tin.",
        "Có đi tiếp Agra, Jaipur hay thuê xe theo ngày không."
      ),
      "Gửi tất cả qua [WhatsApp](" + WA + ") bằng tiếng Anh đơn giản, hoặc bằng tiếng Việt để chúng tôi dịch. Bạn nhận giá bằng văn bản, đặt cọc 15% và không phải tìm xe trong lúc mệt nhất của cả chuyến đi."
    ),
  ],
  faqs: [
    Q("Sân bay New Delhi tên là gì?", "Indira Gandhi International Airport, mã DEL. Chuyến bay quốc tế dùng Terminal 3."),
    Q("Sân bay Delhi cách trung tâm bao xa?", "Khoảng 17 km đến Connaught Place. Ban đêm mất chừng 35 phút, giờ cao điểm khoảng 70 phút."),
    Q("Taxi từ sân bay Delhi về khách sạn giá bao nhiêu?", "Giá tính theo địa chỉ và loại xe, nên hãy gửi tên khách sạn để nhận con số chính xác trước khi bay."),
    Q("Máy bay trễ thì tài xế có chờ không?", "Có. Giờ đón tính theo lúc hạ cánh thật. Nếu bạn đổi chuyến, hãy gửi số hiệu mới."),
    Q("Tài xế có cầm bảng tên không?", "Có, nếu bạn yêu cầu khi đặt xe. Nếu không, bạn và tài xế tìm nhau qua số cột và biển số."),
    Q("Từ sân bay Delhi đi Taj Mahal mất bao lâu?", `Hơn bốn tiếng kể cả một lần nghỉ. Sedan một chiều đến Agra giá ${g(4284)}.`),
    Q("Có taxi lúc 2 giờ sáng không?", "Có. Xe đón cả ngày lẫn đêm, miễn là bạn đặt trước."),
    Q("Đổi tiền Việt ở sân bay Delhi được không?", "Hầu như không. Mang đô la Mỹ hoặc dùng thẻ ở ATM."),
    Q("Ấn Độ chậm hơn Việt Nam mấy tiếng?", "Một tiếng rưỡi, quanh năm."),
    Q("Có Wi-Fi miễn phí ở sân bay Delhi không?", "Có, nhưng cần số điện thoại nhận mã. Bật chuyển vùng SIM Việt Nam để nhận tin nhắn."),
    Q("Metro sân bay chạy đến mấy giờ?", "Các nguồn du lịch ghi từ khoảng 5 giờ đến 23 giờ. Hạ cánh sau 22 giờ thì khó kịp."),
    Q("Uber có hoạt động ở sân bay Delhi không?", "Có, tại khu đón riêng. Bạn cần mạng và ứng dụng đã đăng nhập sẵn."),
    Q("Có thể gửi vali trên xe khi đi tham quan không?", "Được với gói thuê theo giờ. Xe khóa cửa và tài xế ở gần, nhưng giấy tờ và tiền nên mang theo người."),
    Q("Có cần tip cho tài xế đón sân bay không?", "Không bắt buộc. Nhiều khách đưa ₹100 đến ₹200 nếu tài xế giúp khuân vali."),
  ],
}
