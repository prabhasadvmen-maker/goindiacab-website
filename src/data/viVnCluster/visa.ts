import { ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, ul, g, img, type VnPage } from "./shared"

// Read 31 December 2026: indianvisaonline.gov.in (fee list, entry points, photo rules, helpline), indembassyhanoi.gov.in/page/visa-services-and-fees (fee from 1 April 2026),
// cgihcmc.gov.in visa information page and fee PDF. Free 30-day e-Visa: VnExpress, 3 December 2026; the official fee list still showed 10/25 USD.
// Keywords: Keyword Planner, location Vietnam. india e visa 1k to 10k; visa ấn độ, xin visa ấn độ, evisa ấn độ, đi ấn độ có cần visa không, đại sứ quán ấn độ (tại hà nội), lãnh sự quán ấn độ,
// tổng lãnh sự quán ấn độ 100 to 1k; visa ấn độ online, visa du lịch ấn độ, lệ phí visa ấn độ, visa ấn độ bao nhiêu tiền, visa ấn độ 5 năm, visa công tác ấn độ, thủ tục, hồ sơ xin visa ấn độ 10 to 100.
export const visa: VnPage = {
  slug: "visa-an-do-cho-nguoi-viet",
  navTitle: "Visa Ấn Độ cho người Việt",
  navNote: "E-Visa, visa 5 năm, lệ phí, hồ sơ, nơi nộp ở Hà Nội và TP. Hồ Chí Minh, taxi khi đến Delhi",
  metaTitle: "Visa Ấn Độ 2027 cho người Việt: e-Visa và lệ phí",
  metaDescription: "Xin visa Ấn Độ cho người Việt: e-Visa 30 ngày, 1 năm, 5 năm, lệ phí, hồ sơ, ảnh, nơi nộp ở Hà Nội và TP. Hồ Chí Minh, taxi đón ở sân bay Delhi.",
  h1: "Visa Ấn Độ cho người Việt 2027",
  h1Tagline: "e-Visa, lệ phí và taxi đón ở sân bay Delhi",
  h1Stacked: true,
  h1Plain: true,
  guide: true,
  primaryKeyword: "visa ấn độ",
  ctaHeading: "Đã có visa? Đặt taxi đón ở Delhi",
  intro: "Người Việt mang hộ chiếu phổ thông **cần visa để vào Ấn Độ**. Phần lớn khách du lịch xin được qua mạng, không phải đến đại sứ quán. Bài này giải thích từng loại visa, lệ phí và lỗi hay gặp, theo các trang chính thức xem ngày 31/12/2026. Go India Cab là hãng taxi, không làm dịch vụ visa.",
  heroPoints: [
    "**Trang chính thức:** indianvisaonline.gov.in",
    "**Nộp trước:** ít nhất 4 ngày, tốt nhất 2 đến 3 tuần",
    "**E-Visa du lịch:** 30 ngày, 1 năm hoặc 5 năm",
    "**Hộ chiếu:** còn hạn 6 tháng và 2 trang trống",
    "**Nhập cảnh:** chỉ qua sân bay và cảng biển được chỉ định",
  ],
  quick: {
    q: "Đi Ấn Độ có cần visa không và xin mất bao lâu?",
    a: "**Có, công dân Việt Nam cần visa.** Khách du lịch nộp đơn **e-Visa** tại indianvisaonline.gov.in, chậm nhất **4 ngày** trước ngày đến. Khi trạng thái là **GRANTED**, bạn in giấy ETA và mang theo cùng hộ chiếu. Visa thường xin tại Hà Nội hoặc TP. Hồ Chí Minh; Tổng Lãnh sự quán ghi thời gian xử lý tối thiểu cho người Việt thường là 3 ngày làm việc.",
  },
  heroPos: "50% 40%",
  hero: img("/guest-photos/india-gate-delhi-tour-group.jpg", 1200, 900, "Nhóm khách ở India Gate, New Delhi", "Bảy vị khách quốc tế đứng trên lối đi rộng trước Cổng Ấn Độ ở New Delhi"),
  sections: [
    S("Nên xin e-Visa hay visa dán ở đại sứ quán?",
      "Câu trả lời phụ thuộc vào cách bạn vào Ấn Độ, không phải vào số ngày bạn ở.",
      table(
        ["Trường hợp của bạn", "Loại nên xin"],
        [
          ["Bay đến Delhi, đi chơi một hai tuần rồi bay về", "E-Visa du lịch 30 ngày"],
          ["Sẽ quay lại trong năm", "E-Visa 1 năm"],
          ["Đi Ấn Độ thường xuyên", "E-Visa 5 năm hoặc visa dán 5 năm"],
          ["Qua Nepal rồi quay lại bằng đường bộ", "Visa dán nhiều lần"],
          ["Gặp đối tác, dự hội chợ", "E-Business"],
          ["Hộ chiếu ngoại giao hoặc công vụ", "Hỏi đại sứ quán, không dùng e-Visa"],
        ]
      ),
      "Nếu chuyến đi gồm Lâm Tỳ Ni, hãy đọc thêm trang [taxi hành hương tứ động tâm](" + L.pilgrim + ") trước khi nộp đơn. Chọn sai loại visa ở bước này là lỗi khó sửa nhất."
    ),
    S("Lệ phí visa Ấn Độ: bao nhiêu tiền?",
      "**Lệ phí e-Visa du lịch trong bảng chính thức là 10 hoặc 25 USD cho 30 ngày, 40 USD cho 1 năm và 200 USD cho 5 năm.** Visa dán đắt hơn và trả bằng tiền Việt.",
      table(
        ["Loại", "Lệ phí", "Trả bằng"],
        [
          ["E-Visa 30 ngày, tháng 4 đến tháng 6", "10 USD", "Thẻ hoặc ví trực tuyến"],
          ["E-Visa 30 ngày, tháng 7 đến tháng 3", "25 USD", "Thẻ hoặc ví trực tuyến"],
          ["E-Visa 1 năm", "40 USD", "Thẻ hoặc ví trực tuyến"],
          ["E-Visa 5 năm", "200 USD", "Thẻ hoặc ví trực tuyến"],
          ["Visa dán du lịch đến 1 năm", "2.721.000 ₫", "Ở TP. Hồ Chí Minh: tiền mặt"],
          ["Visa dán du lịch trên 1 năm đến 5 năm", "5.363.000 ₫", "Ở TP. Hồ Chí Minh: tiền mặt"],
        ],
        "Nguồn: bảng phí e-Visa trên indianvisaonline.gov.in; bảng phí của Đại sứ quán ở Hà Nội áp dụng từ 1/4/2026. Phí ngân hàng khoảng 3% với thẻ và 4% với PayPal."
      ),
      "Có một điểm chưa rõ ràng. Ngày 3/12/2026, báo VnExpress đưa tin Ấn Độ miễn phí e-Visa 30 ngày cho người Việt. Bảng phí mà chúng tôi mở được ngày 31/12 vẫn ghi 10 và 25 USD. **Hãy tin số tiền hiện ra ở bước thanh toán của chính bạn.** Dù được miễn phí, bạn vẫn phải nộp đơn và chờ duyệt."
    ),
    S("Hồ sơ xin visa Ấn Độ gồm những gì?",
      "Ít hơn nhiều người tưởng. Với visa du lịch, bạn thường chỉ tải lên hai tệp:",
      table(
        ["Tệp", "Yêu cầu", "Lỗi hay gặp"],
        [
          ["Ảnh chân dung", "JPEG vuông, 10 KB đến 1 MB, nền sáng, không đeo kính", "Dùng ảnh 4x6 bị cắt mất trán hoặc cằm"],
          ["Trang thông tin hộ chiếu", "PDF, 10 KB đến 300 KB", "Tệp quá nặng, lóa đèn, mất dòng mã ở cuối trang"],
        ],
        "Theo hướng dẫn trên trang e-Visa."
      ),
      "Ngoài ra, hãy để sẵn trên bàn những thông tin sau, vì đơn sẽ hỏi:",
      ul(
        "Họ tên, nơi sinh và quốc tịch của cha mẹ, cả khi cha mẹ đã mất.",
        "Tên và số điện thoại một người ở Việt Nam.",
        "Tên, địa chỉ và số điện thoại một nơi ở Ấn Độ. Khách sạn đêm đầu tiên là đủ.",
        "Danh sách các nước đã đến trong 10 năm gần đây.",
        "Nghề nghiệp, tên và địa chỉ cơ quan."
      )
    ),
    S("Cách xin visa Ấn Độ online (e-Visa), từng bước",
      ol(
        "Vào **indianvisaonline.gov.in** và chọn mục e-Visa. Tự gõ địa chỉ, đừng bấm vào quảng cáo.",
        "Chọn quốc tịch Vietnam, loại hộ chiếu Ordinary, sân bay đến và ngày đến.",
        "Ghi lại **mã đơn tạm thời** ngay khi nó hiện ra. Mã này giúp bạn quay lại đơn đang làm dở.",
        "Điền thông tin cá nhân đúng như trên hộ chiếu, viết không dấu.",
        "Tải ảnh và trang hộ chiếu, xem lại bản xem trước.",
        "Kiểm tra lần cuối. Sau khi thanh toán, bạn không sửa được nữa.",
        "Thanh toán. Nếu bị trừ tiền mà đơn chưa cập nhật, hãy chờ hai tiếng trước khi trả lại lần nữa.",
        "Theo dõi mục “Check your Visa Status” cho đến khi thấy **GRANTED**.",
        "In giấy ETA. Mang bản giấy, đừng chỉ để trong điện thoại."
      ),
      "Người quen dùng máy tính làm xong trong khoảng 30 đến 45 phút. Trang web có lúc chậm, nên thử vào buổi sáng sớm giờ Việt Nam."
    ),
    S("Đơn xin visa Ấn Độ online hỏi gì? Bảng dịch những câu khó",
      "Đơn chỉ có tiếng Anh. Những dòng sau khiến người Việt dừng lại lâu nhất khi **xin visa Ấn Độ online**:",
      table(
        ["Câu trong đơn", "Nghĩa", "Nên điền"],
        [
          ["Visible identification marks", "Đặc điểm nhận dạng", "Nốt ruồi, sẹo; không có thì ghi NONE"],
          ["Citizenship/National ID No.", "Số căn cước", "Số căn cước công dân, hoặc NA"],
          ["Religion", "Tôn giáo", "Chọn trong danh sách, không theo đạo thì chọn Others"],
          ["Did you acquire Nationality by birth", "Quốc tịch do sinh ra?", "By Birth với hầu hết người Việt"],
          ["Lived for at least two years in the country", "Đã sống từ hai năm ở nước đang nộp đơn?", "Yes nếu đang ở Việt Nam"],
          ["Any other valid passport", "Hộ chiếu khác còn hạn?", "No nếu chỉ có một"],
          ["Places to be visited", "Nơi sẽ đến", "Delhi, Agra, Jaipur"],
          ["Reference name in India", "Người liên hệ ở Ấn Độ", "Tên và số điện thoại khách sạn"],
        ],
        "Thứ tự và cách viết các câu có thể thay đổi theo từng đợt cập nhật trang."
      ),
      "Cuối đơn có nhiều câu hỏi về tiền án, trục xuất và an ninh. Hãy đọc từng câu rồi mới đánh dấu. Bấm nhầm một ô Yes là đủ để hồ sơ bị xem xét lâu hơn."
    ),
    S("Tên người Việt điền vào đơn thế nào cho đúng?",
      "Đây là chỗ hồ sơ của người Việt hay sai nhất, vì tên ta có họ, tên đệm và tên gọi.",
      table(
        ["Ô trong đơn", "Ví dụ: NGUYỄN THỊ MAI ANH"],
        [
          ["Surname", "NGUYEN"],
          ["Given Name", "THI MAI ANH"],
          ["Tên khác", "Chỉ khai nếu từng đổi tên chính thức"],
        ],
        "Nhìn hai dòng mã ở cuối trang hộ chiếu để tách họ và tên cho đúng."
      ),
      ul(
        "Ngày sinh theo thứ tự ngày, tháng, năm.",
        "Chữ Đ viết thành D, bỏ mọi dấu.",
        "Số hộ chiếu có chữ cái ở đầu. Đừng nhầm số 0 với chữ O.",
        "Nơi sinh ghi như trong hộ chiếu, kể cả khi tỉnh đã đổi tên hay sáp nhập.",
        "Có thẻ căn cước thì điền vào ô National ID. Không có thì ghi NA."
      )
    ),
    S("Khi nào nộp đơn? Tính ngược từ ngày bay",
      "Đơn e-Visa du lịch 30 ngày được nộp sớm nhất **120 ngày** và muộn nhất **4 ngày** trước ngày đến. Đừng đợi đến hạn chót.",
      table(
        ["Trước ngày bay", "Việc nên làm"],
        [
          ["6 tuần", "Xem hạn hộ chiếu, đổi nếu còn dưới 7 tháng"],
          ["3 tuần", "Nộp đơn e-Visa"],
          ["2 tuần", "Kiểm tra trạng thái, sửa ảnh nếu được yêu cầu"],
          ["1 tuần", "In ETA, so từng chữ với hộ chiếu, đặt taxi đón"],
          ["3 ngày", "Khai e-Arrival Card trên mạng"],
        ]
      ),
      "**Không có dịch vụ khẩn chính thức cho e-Visa.** Nơi nào hứa “lấy trong ba tiếng” đang bán một điều họ không quyết định được. Trường hợp gấp, hãy hỏi đại sứ quán: Hà Nội công bố mức phụ thu 2.553.000 ₫ cho visa cấp ngay trong ngày hoặc ngày làm việc kế tiếp."
    ),
    S("Ba ví dụ chọn visa du lịch Ấn Độ",
      "**Chị Hà, Đà Nẵng, đi Delhi, Agra và Jaipur bảy ngày.** Chị bay vào và bay ra ở Delhi. E-Visa 30 ngày là đủ, nộp trước ba tuần, không cần đến Hà Nội hay TP. Hồ Chí Minh.",
      "**Nhóm mười bốn Phật tử, muốn đủ tứ động tâm bằng xe.** Cả nhóm sang Nepal rồi trở lại Ấn Độ bằng đường bộ, nên e-Visa không dùng được cho lượt vào thứ hai. Nhóm cần visa dán nhiều lần, và phải tính cả thời gian đi lấy vân tay.",
      "**Anh Long, chủ xưởng gỗ, gặp nhà cung cấp ba lần trong năm.** Visa du lịch không đúng mục đích. E-Business 365 ngày cho phép vào ra nhiều lần và bao gồm việc gặp đối tác.",
      "Ba người này là ví dụ chúng tôi đặt ra, không phải khách thật. Nếu hoàn cảnh của bạn nằm giữa hai ví dụ, hãy gửi email hỏi đại sứ quán và giữ lại câu trả lời."
    ),
    S("Visa Ấn Độ có thời hạn bao lâu, ở được mấy ngày?",
      "**Visa 30 ngày** tính từ ngày bạn nhập cảnh lần đầu, vào ra được nhiều lần. Ngày trên giấy ETA có thể khiến bạn lo: dòng “ETA expiry” là hạn cuối để nhập cảnh, không phải ngày phải rời Ấn Độ.",
      "**Visa 1 năm và 5 năm** tính từ ngày cấp, nên xin quá sớm là phí mất một phần thời gian. Tổng thời gian ở trong một năm dương lịch không quá 180 ngày. Trang của Tổng Lãnh sự quán còn nhắc giới hạn 90 ngày cho mỗi lần ở liên tục, vì thế ai định ở lâu nên hỏi trước.",
      "E-Visa không gia hạn và không đổi sang loại khác được. Ở quá hạn có thể bị phạt tiền và khó xin visa lần sau. Nếu bị ốm nặng hoặc hủy chuyến, hãy liên hệ cơ quan đăng ký người nước ngoài **FRRO** trước khi visa hết hạn."
    ),
    S("Sân bay nào nhận e-Visa Ấn Độ?",
      "E-Visa dùng được để **nhập cảnh** tại 33 sân bay và 19 cảng biển. Với khách Việt, những sân bay đáng nhớ là:",
      table(
        ["Sân bay", "Tiện cho"],
        [
          ["Delhi", "Taj Mahal, Jaipur, Himalaya"],
          ["Mumbai", "Miền Tây và Goa"],
          ["Kolkata", "Miền Đông, nối chuyến đi Bihar"],
          ["Gaya", "Bồ Đề Đạo Tràng"],
          ["Varanasi", "[Sông Hằng, Vườn Lộc Uyển](/vi-vn/taxi-varanasi-song-hang)"],
          ["Lucknow", "Xá Vệ, Câu Thi Na"],
          ["Jaipur, Amritsar", "Rajasthan, Đền Vàng"],
        ],
        "Danh sách đầy đủ nằm trên trang e-Visa. Có tên sân bay trong danh sách không có nghĩa là có chuyến bay quốc tế đến đó."
      ),
      "Bạn được **xuất cảnh** qua bất kỳ cửa khẩu nào có kiểm soát nhập cư, kể cả đường bộ. Chỉ chiều vào là bị giới hạn. Bay đến Delhi rồi về từ Mumbai cũng không sao."
    ),
    S("Đại sứ quán Ấn Độ tại Hà Nội và Tổng Lãnh sự quán ở TP. Hồ Chí Minh",
      table(
        ["", "Hà Nội", "TP. Hồ Chí Minh"],
        [
          ["Cơ quan", "Đại sứ quán Ấn Độ", "Tổng Lãnh sự quán Ấn Độ"],
          ["Địa chỉ", "58-60 Trần Hưng Đạo", "09 Đặng Hữu Phổ, phường An Khánh"],
          ["Điện thoại", "024 3824 4989", "+84 28 3744 2400"],
          ["Trang web", "indembassyhanoi.gov.in", "cgihcmc.gov.in"],
        ],
        "Thông tin TP. Hồ Chí Minh lấy từ trang chính thức. Địa chỉ và số điện thoại Hà Nội lấy từ các trang dịch vụ, nên gọi kiểm tra trước khi đến."
      ),
      "Người ở miền Bắc thường nộp tại Hà Nội, người ở miền Nam nộp tại TP. Hồ Chí Minh. Nếu bạn ở miền Trung, hãy gọi hỏi nơi nào nhận hồ sơ của tỉnh mình. Cả hai nơi nghỉ thứ Bảy, Chủ nhật và những ngày lễ của Ấn Độ lẫn Việt Nam."
    ),
    S("Thủ tục xin visa dán tại TP. Hồ Chí Minh",
      "Trang của Tổng Lãnh sự quán mô tả khá rõ. Tóm tắt lại như sau:",
      ol(
        "Điền đơn trên indianvisaonline.gov.in, chọn nơi nộp là Vietnam-Ho Chi Minh City, rồi in ra và ký.",
        "Đặt lịch hẹn trên trang của Tổng Lãnh sự quán, trước ít nhất một ngày.",
        "Mang hai ảnh **5 x 5 cm**, nền trắng trơn, mặt chiếm 60 đến 70% khung hình. Đừng mặc áo trắng.",
        "Đến nộp trong khoảng **9 giờ đến 12 giờ** ngày làm việc. Bạn phải có mặt để lấy vân tay và chụp ảnh khuôn mặt, trừ khi đơn ghi là được miễn.",
        "Trả lệ phí bằng **tiền mặt, đúng số tiền**, và giữ biên nhận.",
        "Nhận hộ chiếu từ **15:30 đến 16:30** vào ngày ghi trên biên nhận."
      ),
      "Thời gian xử lý tối thiểu cho người Việt thường là ba ngày làm việc, tính từ ngày nộp tại quầy. Người khác có thể nhận hộ nếu có giấy ủy quyền và biên nhận gốc. Lệ phí không được hoàn lại, dù visa bị từ chối.",
      "Hà Nội có quy trình riêng. Hãy đọc mục Visa Services and Fees trên trang của Đại sứ quán trước ngày đi nộp."
    ),
    S("Visa Ấn Độ 5 năm: có đáng tiền không?",
      "Tổng Lãnh sự quán cho biết visa dán du lịch được cấp **mặc định 5 năm, nhiều lần nhập cảnh**, trừ khi có lý do cấp ngắn hơn. Với e-Visa, bạn tự chọn loại 5 năm khi điền đơn.",
      ul(
        "**Đi một lần rồi thôi:** chọn 30 ngày.",
        "**Đi hai lần trong 12 tháng:** loại 1 năm giá 40 USD là hợp lý nhất.",
        "**Đi mỗi năm, hoặc cần nhập cảnh bằng đường bộ:** visa dán 5 năm.",
        "**Hộ chiếu sắp hết hạn:** đổi hộ chiếu trước rồi mới xin loại dài hạn."
      ),
      "Nếu bạn đổi hộ chiếu khi visa vẫn còn hạn, hãy mang theo cả hộ chiếu cũ có visa hoặc hộ chiếu đã khai trong ETA."
    ),
    S("Visa công tác Ấn Độ cho người Việt",
      "Đi họp, tìm nhà cung cấp hay dự hội chợ thì dùng **e-Business**, có hạn 365 ngày và nhiều lần nhập cảnh. Bạn cần thêm danh thiếp cùng thông tin của công ty Ấn Độ sẽ gặp: tên, địa chỉ, điện thoại và trang web.",
      "Dự hội nghị do cơ quan nhà nước hoặc tổ chức được công nhận tổ chức thì có loại **e-Conference** 30 ngày, kèm thư mời và giấy phép của ban tổ chức. Đi chữa bệnh có **e-Medical** 60 ngày, kèm thư của bệnh viện.",
      "Làm việc hưởng lương cho công ty Ấn Độ là visa lao động, phải xin tại đại sứ quán. Đừng dùng visa du lịch để đi làm. Đoàn công ty cần xe cho cả nhóm có thể xem trang [thuê xe tour đoàn](" + L.group + ")."
    ),
    S("Trẻ em, người già và đoàn đông người xin visa ra sao?",
      "**Mỗi em bé cần một visa riêng**, kể cả trẻ sơ sinh, và phải có hộ chiếu riêng. Ảnh của bé cũng phải nền sáng, mắt mở, không có tay người lớn trong khung hình.",
      ul(
        "Trẻ đi với một người, bố hoặc mẹ: mang bản dịch giấy khai sinh và giấy đồng ý của người còn lại.",
        "Người cao tuổi không dùng email: con cháu có thể dùng email của mình, nhưng phải kiểm tra hộp thư mỗi ngày.",
        "Người từng có quốc tịch khác hoặc gốc Pakistan: xin visa tại đại sứ quán.",
        "Đoàn đông: giao một người soát đơn của mọi người theo cùng một danh sách kiểm tra."
      ),
      "Nộp đơn cho mười người trong một buổi tối dễ nhầm ảnh người này với hộ chiếu người kia. Đặt tên tệp theo mẫu “ho-ten-anh” và “ho-ten-hochieu” sẽ tránh được phần lớn rắc rối."
    ),
    S("Vì sao đơn e-Visa bị từ chối hoặc bị chậm?",
      table(
        ["Lý do", "Cách tránh"],
        [
          ["Ảnh mờ, có bóng, nền tối", "Đứng cách tường một mét, chụp ban ngày"],
          ["Trang hộ chiếu bị cắt hoặc lóa", "Quét bằng máy, không chụp nghiêng"],
          ["Họ và tên không khớp", "Nhìn dòng mã ở cuối trang hộ chiếu"],
          ["Có hai đơn cùng lúc", "Hủy hoặc chờ đơn đầu có kết quả"],
          ["Không khai visa cũ", "Tìm số visa Ấn Độ trước đây và khai đủ"],
          ["Bỏ qua email yêu cầu bổ sung", "Xem cả thư mục Spam mỗi ngày"],
        ]
      ),
      "Nếu bị từ chối, bạn không được trả lại tiền. Hãy tìm nguyên nhân rồi nộp đơn mới, hoặc xin visa dán. Kể rõ lần từ chối trước nếu đơn có hỏi. Đường dây hỗ trợ e-Visa của Ấn Độ là **+91-11-24300666** và **+91-1800-419-0073**."
    ),
    S("Trang giả và dịch vụ làm visa: phân biệt thế nào?",
      "Tổng Lãnh sự quán cảnh báo thẳng: chính phủ Ấn Độ **không ủy quyền cho công ty nào** cung cấp dịch vụ e-Visa. Có những trang giả lấy tiền và dữ liệu cá nhân.",
      ul(
        "Địa chỉ thật kết thúc bằng **.gov.in**. Tên miền .com, .org hay .in đơn thuần không phải trang của chính phủ.",
        "Trang tìm kiếm thường đặt quảng cáo lên trên kết quả thật.",
        "Nơi đòi 80 đến 150 USD cho visa 30 ngày đang cộng thêm phí của họ.",
        "Không gửi ảnh hộ chiếu qua mạng xã hội cho người lạ.",
        "Nếu nhờ người quen làm hộ, hãy yêu cầu đưa mã đơn để tự kiểm tra trạng thái."
      ),
      "Go India Cab không nộp hộ đơn, không nhận phí visa và không có quyền tác động đến kết quả."
    ),
    S("E-Arrival Card: tờ khai bắt buộc trước khi đến",
      "Ngoài visa, khách nước ngoài khai thêm **e-Arrival Card** trên mạng trong vòng 72 giờ trước khi đến. Tờ khai này không phải visa và không thay được visa.",
      "Bạn khai trên trang boi.gov.in, indianvisaonline.gov.in hoặc ứng dụng Su-Swagatam. Thông tin gồm số chuyến bay, nơi ở và mục đích chuyến đi. Lưu lại mã xác nhận. Sau quầy nhập cảnh, đường ra xe được chỉ từng bước ở trang [taxi sân bay Delhi](/vi-vn/taxi-san-bay-delhi). Ai chưa khai có thể phải điền tại sân bay, trong lúc hàng người vẫn dài thêm.",
    ),
    {
      ...S("Đến sân bay Delhi với e-Visa: làm gì trước, làm gì sau?",
        ol(
          "Đi theo biển Immigration, tìm quầy dành cho e-Visa.",
          "Đưa hộ chiếu và bản in ETA, chụp ảnh và lấy vân tay.",
          "Xem con dấu: ngày nhập cảnh phải đúng và đọc được.",
          "Lấy vali, qua hải quan theo lối xanh nếu không có gì phải khai.",
          "Bật điện thoại, báo cho tài xế biết bạn đang ra."
        ),
        "Vào giờ đông, bước đầu tiên có thể mất hơn một tiếng. Vì vậy, đừng đặt chuyến bay nội địa sát giờ. Tài xế của chúng tôi chờ với bảng tên ở khu đón khách. Trước khi bay, bạn đã có tên và số điện thoại của người lái.",
        "Tài xế taxi chỉ cần tên và địa chỉ khách sạn, không cần giữ hộ chiếu. Ai đòi giữ hộ chiếu của bạn, hãy từ chối."
      ),
      photo: img("/my/couple-red-roses-delhi-arrivals-hall.webp", 1086, 1448, "Khách được đón ở sảnh đến Delhi", "Bốn người đứng ở sảnh đến sân bay Delhi, một phụ nữ áo trắng cầm bó hoa đỏ, trước mặt là xe đẩy với túi hành lý xanh"),
    },
    S("Nhân viên nhập cảnh có thể hỏi gì?",
      "Phần lớn khách chỉ nghe một hai câu, và câu trả lời ngắn là tốt nhất:",
      table(
        ["Câu hỏi", "Trả lời mẫu"],
        [
          ["Purpose of visit?", "Tourism."],
          ["How many days?", "Eight days."],
          ["Where will you stay?", "Đưa tờ giấy có tên và địa chỉ khách sạn"],
          ["Which cities?", "Delhi, Agra, Jaipur."],
          ["Return ticket?", "Đưa bản in vé"],
        ]
      ),
      "Gia đình nên đứng cùng nhau và đưa hộ chiếu một lượt. Nếu máy không nhận vân tay của người lớn tuổi, hãy lau khô tay rồi thử lại, đừng lo lắng. Ai không nói được tiếng Anh thì để sẵn câu trả lời trên một tờ giấy."
    ),
    S("Mất hộ chiếu hoặc visa khi đang ở Ấn Độ thì làm gì?",
      ol(
        "Báo đồn cảnh sát gần nhất và xin giấy xác nhận trình báo. Ở vài thành phố có thể khai mất đồ trên mạng.",
        "Liên hệ **Đại sứ quán Việt Nam tại New Delhi** để xin giấy tờ về nước. Lấy địa chỉ và số điện thoại từ trang chính thức trước khi đi.",
        "Nộp đơn xin giấy phép xuất cảnh với FRRO, kèm giấy của cảnh sát và giấy tờ mới.",
        "Báo hãng bay và công ty bảo hiểm."
      ),
      "Việc này có thể mất vài ngày làm việc, nên bản chụp hộ chiếu, ETA và trang có dấu nhập cảnh là thứ quý nhất bạn mang theo. Chụp lại con dấu ngay khi vừa qua quầy. Nếu cần đi lại giữa đồn cảnh sát, đại sứ quán và FRRO, thuê taxi theo ngày sẽ đỡ vất vả hơn gọi từng cuốc."
    ),
    S("Taxi sau khi nhập cảnh: giá xe có tài xế",
      "Có visa rồi, việc kế tiếp là đi lại. Bảng dưới tính cho chuyến ba ngày và năm ngày từ Delhi:",
      fleetTable("vi", [3, 5], "Giá cho cả xe, 250 km một ngày, đã có tài xế và nhiên liệu. ₹1 = 277 đồng (31/12/2026). Phí cầu đường, thuế bang và GST tính riêng."),
      `Đi [đền Taj Mahal trong ngày bằng taxi](${L.taj}) hết ${g(6048)} với xe sedan. Trang chính [taxi du lịch Ấn Độ cho khách Việt](${HUB}) có đủ tuyến đường và cách đặt xe.`
    ),
    S("Có cần đặt vé máy bay, khách sạn trước khi xin visa?",
      "Với e-Visa du lịch, đơn hỏi ngày đến, sân bay đến và một địa chỉ ở Ấn Độ. Bạn không phải tải vé máy bay lên trong đa số trường hợp. Tuy vậy, nhân viên nhập cảnh có quyền hỏi vé khứ hồi và tiền dự trù, nên hãy mang bản in.",
      "Cách an toàn là đặt khách sạn có thể hủy miễn phí, nộp đơn, chờ GRANTED rồi mới trả tiền những khoản không hoàn lại. Taxi cũng nên đặt sau khi có visa, trừ mùa cao điểm từ tháng 11 đến tháng 2.",
      "Đổi ngày bay sau khi có e-Visa 30 ngày thì sao? Bạn không phải xin lại, miễn là nhập cảnh trước ngày ETA expiry."
    ),
    S("Visa Nepal, Bhutan và Sri Lanka cho người nối chuyến",
      "Nhiều người Việt ghép Ấn Độ với nước láng giềng. Visa Ấn Độ không dùng được ở các nước này.",
      table(
        ["Nước", "Điều cần biết"],
        [
          ["Nepal", "Có visa tại cửa khẩu, các nguồn du lịch ghi 30 USD cho 15 ngày. Hỏi lại trước khi đi đường bộ"],
          ["Bhutan", "Xin trước, có phí phát triển bền vững tính theo đêm"],
          ["Sri Lanka", "Khai giấy phép điện tử trước chuyến bay"],
        ],
        "Quy định có thể thay đổi. Hãy xem trang chính thức của từng nước."
      ),
      "Quay lại Ấn Độ sau khi sang nước khác thì cần visa cho phép nhiều lần nhập cảnh. E-Visa du lịch hiện đáp ứng điều này, với điều kiện bạn bay về một sân bay trong danh sách."
    ),
    S("Danh sách kiểm tra trước khi ra sân bay",
      ul(
        "Hộ chiếu còn hạn ít nhất sáu tháng, hai trang trống.",
        "ETA in giấy, trạng thái GRANTED, tên và số hộ chiếu khớp.",
        "E-Arrival Card đã khai.",
        "Vé khứ hồi, địa chỉ khách sạn đêm đầu.",
        "Bảo hiểm du lịch, đơn thuốc bằng tiếng Anh.",
        "Bản sao hộ chiếu để riêng, thêm một bản trong email.",
        "Số điện thoại tài xế và văn phòng taxi, lưu cả khi không có mạng."
      ),
      "Không mang điện thoại vệ tinh vào Ấn Độ, vì thiết bị này bị hạn chế nghiêm ngặt. Thuốc lá điện tử cũng bị cấm bán và nhập."
    ),
    S("Hỏi giá taxi sau khi có visa",
      "Gửi ngày đến, số chuyến bay và số người qua [WhatsApp](" + WA + "). Chúng tôi báo giá bằng văn bản và nhận đặt cọc 15%. Nếu visa của bạn đến trễ, hãy báo sớm để dời ngày đón. Điều kiện đổi và hủy có trong phần điều khoản.",
      "Có câu hỏi về hồ sơ visa, xin hỏi thẳng Đại sứ quán hoặc đường dây e-Visa. Thông tin từ họ mới là thông tin quyết định."
    ),
  ],
  faqs: [
    Q("Người Việt có được miễn visa Ấn Độ không?", "Không. Hộ chiếu phổ thông Việt Nam cần visa. Tin tức về miễn phí chỉ nói đến lệ phí e-Visa 30 ngày, không phải miễn visa."),
    Q("Xin visa Ấn Độ mất bao lâu?", "E-Visa thường có kết quả sau vài ngày, và phải nộp trước ít nhất 4 ngày. Visa dán ở TP. Hồ Chí Minh thường mất tối thiểu 3 ngày làm việc."),
    Q("Lệ phí visa Ấn Độ cho người Việt là bao nhiêu?", "E-Visa: 10 hoặc 25 USD cho 30 ngày, 40 USD cho 1 năm, 200 USD cho 5 năm theo bảng chính thức. Visa dán đến 1 năm: 2.721.000 ₫."),
    Q("E-Visa Ấn Độ nhập cảnh được mấy lần?", "E-Visa du lịch cho nhập cảnh nhiều lần trong thời hạn, nhưng chỉ qua các sân bay và cảng biển được chỉ định."),
    Q("Có gia hạn e-Visa được không?", "Không. Bạn phải rời Ấn Độ trước khi hết hạn. Trường hợp khẩn cấp thì liên hệ FRRO."),
    Q("Có thể xin visa khi đến sân bay Delhi không?", "Không. Người Việt phải có visa hoặc ETA trước khi bay. Hãng bay có thể từ chối cho lên máy bay."),
    Q("Tôi điền sai một chữ trong đơn thì sao?", "Trước khi trả tiền, bạn sửa được. Sau khi trả, nên nộp đơn mới nếu sai tên, ngày sinh hoặc số hộ chiếu."),
    Q("Ảnh xin visa có được đeo kính không?", "Không. Bỏ kính, nhìn thẳng, nền sáng, thấy rõ cả khuôn mặt."),
    Q("Trẻ sơ sinh có cần visa Ấn Độ không?", "Có. Mỗi em bé cần hộ chiếu và visa riêng."),
    Q("Quá cảnh ở Ấn Độ có cần visa không?", "Nếu chỉ ở khu quốc tế và không qua nhập cảnh, thường không cần. Nếu phải lấy lại hành lý hoặc đổi nhà ga, hãy hỏi hãng bay."),
    Q("E-Visa đi được Kashmir và Ladakh không?", "Visa cho phép đến hai vùng này, nhưng một số khu gần biên giới cần thêm giấy phép riêng cho người nước ngoài."),
    Q("Hộ chiếu mới, visa trong hộ chiếu cũ có dùng được không?", "Được, nếu visa còn hạn và bạn mang theo cả hai hộ chiếu."),
    Q("Go India Cab có làm visa hộ không?", "Không. Chúng tôi chỉ cho thuê xe có tài xế. Bạn tự nộp đơn trên trang chính thức."),
    Q("Tài xế có cần xem visa của tôi không?", "Không. Chỉ khách sạn và cơ quan chức năng kiểm tra hộ chiếu và visa."),
  ],
}
