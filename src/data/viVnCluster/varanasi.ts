import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, L, HUB, WA, ul, g, vnd, img, type VnPage } from "./shared"

// Delhi to Varanasi fares are the published prices per car, GST included (same as thThCluster/varanasi.ts). Boat prices are not published officially, so the text gives no figure.
// Dev Deepavali: full moon of Kartik, fifteen days after Diwali (29 October 2027).
// Keywords: Keyword Planner, location Vietnam, December 2025 to November 2026. varanasi, sông hằng 1k to 10k; vườn lộc uyển, sarnath, văn hóa ấn độ 100 to 1k; du lịch tâm linh ấn độ 10 to 100.
export const varanasi: VnPage = {
  slug: "taxi-varanasi-song-hang",
  navTitle: "Taxi Varanasi và sông Hằng",
  navNote: "Giá xe từ Delhi, đi thuyền bình minh, lễ Ganga Aarti, Vườn Lộc Uyển và lịch 2 đến 3 ngày",
  metaTitle: "Taxi Varanasi: sông Hằng, Ganga Aarti, Vườn Lộc Uyển",
  metaDescription: "Thuê taxi đi Varanasi bên sông Hằng: giá xe từ Delhi, thuyền lúc bình minh, lễ Ganga Aarti, bến hỏa táng, Vườn Lộc Uyển Sarnath, lịch 2 và 3 ngày.",
  h1: "Taxi Varanasi và sông Hằng",
  h1Tagline: "bình minh trên thuyền, Ganga Aarti và Vườn Lộc Uyển",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "varanasi",
  ctaHeading: "Hỏi giá taxi đi Varanasi",
  intro: "Có người đến **Varanasi** vì đức tin, có người vì tò mò, và gần như ai cũng nhớ mãi buổi sáng đầu tiên trên **sông Hằng**. Go India Cab đưa bạn đến đây bằng **taxi có tài xế** từ Delhi, qua Lucknow hoặc Ayodhya, rồi đi tiếp Vườn Lộc Uyển và Bồ Đề Đạo Tràng. Trang này có giá xe, lịch từng giờ và những điều nên biết trước khi xuống bến.",
  heroPoints: [
    `**Sedan từ Delhi, một chiều:** ${g(15605)}, đã có GST`,
    `**Khứ hồi 3 ngày, sedan:** ${g(23031)}, đã có GST`,
    "**Quãng đường:** khoảng 810 km, nên chia hai ngày",
    "**Nên ở:** hai đêm trong thành phố",
    "**Vườn Lộc Uyển:** cách trung tâm khoảng 10 km",
  ],
  quick: {
    q: "Đi Varanasi mấy ngày và đi bằng gì từ Delhi?",
    a: `**Hai đêm** là đủ để đi thuyền lúc bình minh, xem lễ Ganga Aarti và thăm Vườn Lộc Uyển. Từ Delhi, **máy bay mất khoảng 1 tiếng 30 phút**. Đi taxi khoảng 810 km, nên nghỉ một đêm ở Lucknow; sedan một chiều giá **${g(15605)} cho cả xe**, đã có GST. Taxi có lợi khi đi từ bốn người, có nhiều hành lý hoặc muốn ghé Ayodhya.`,
  },
  heroPos: "50% 60%",
  hero: img("/tour-photos/varanasi-ghats-at-sunset-from-the-ganga.jpg", 1310, 874, "Bến sông ở Varanasi trong nắng chiều", "Thuyền gỗ đậu bên các bậc đá trên sông Hằng, những ngọn tháp đền in bóng trên nền trời màu cam"),
  sections: [
    S("Varanasi ở đâu và vì sao người Ấn gọi là thành phố thiêng?",
      "**Varanasi nằm ở bang Uttar Pradesh, bên bờ tây sông Hằng, cách Delhi khoảng 810 km về phía đông nam.** Đây là một trong những thành phố có người ở liên tục lâu đời nhất thế giới.",
      "Một thành phố, ba cái tên: **Varanasi** trên vé máy bay, **Banaras** trong lời người dân, và **Kashi** trong kinh sách. Phật tử Việt quen với tên Ba La Nại trong kinh. Người Hindu tin rằng ai qua đời ở đây sẽ thoát khỏi vòng luân hồi, nên nhiều cụ già đến sống những ngày cuối bên sông.",
      "Nói thật: Varanasi không sạch và không yên tĩnh. Bò đứng giữa ngõ, còi xe suốt ngày, mùi hương trộn với mùi khói. Nếu đây là ngày đầu tiên ở Ấn Độ, bạn dễ bị choáng. Vì vậy chúng tôi hay xếp thành phố này sau Delhi hoặc Agra một hai ngày."
    ),
    S("Giá taxi Delhi đi Varanasi",
      table(
        ["Xe từ Delhi", "Khứ hồi 3 ngày", "Một chiều"],
        [
          ["Sedan", g(23031), g(15605)],
          ["Maruti Ertiga", g(28127), "Hỏi theo ngày đi"],
          ["Toyota Innova Crysta", g(36622), "Hỏi theo ngày đi"],
        ],
        "Giá cho cả xe, đã gồm GST và phụ cấp tài xế. Chưa gồm phí cao tốc, đỗ xe và thuế vào bang. ₹1 = 277 đồng."
      ),
      `Bốn người đi Ertiga khứ hồi thì mỗi người trả khoảng ${vnd(7032)}, và có sẵn xe để dùng khi đến nơi. Hai người chỉ muốn thăm mình Varanasi thì nên bay, vừa nhanh vừa đỡ mệt. Chúng tôi thà nói trước điều đó.`,
      "Bản tiếng Anh của tuyến này nằm ở trang [Delhi to Varanasi cab](/delhi-to-varanasi-cab-service)."
    ),
    S("Thuê xe theo ngày khi đi nhiều thành phố",
      "Đi tiếp Bồ Đề Đạo Tràng hay Lucknow thì tính theo ngày dễ hiểu hơn tính từng chặng.",
      fleetTable("vi", [4, 6], "Mỗi ngày 250 km, đã có ₹500 phụ cấp tài xế. Phí đường, đỗ xe, thuế bang và GST cộng riêng."),
      "Xe của chúng tôi có gốc ở Delhi. Nếu bạn bay đến Varanasi và chỉ cần xe trong thành phố, hãy gửi ngày trước. Chúng tôi trả lời thật là sắp được hay không."
    ),
    S("Đường từ Delhi: Lucknow, Ayodhya rồi đến Varanasi",
      table(
        ["Chặng", "Quãng đường", "Thời gian"],
        [
          ["Delhi đến Lucknow", "Khoảng 550 km", "8 đến 9 tiếng"],
          ["Lucknow đến Ayodhya", "Khoảng 135 km", "2 tiếng rưỡi đến 3 tiếng"],
          ["Ayodhya đến Varanasi", "Khoảng 220 km", "4 đến 5 tiếng"],
          ["Lucknow thẳng đến Varanasi", "Khoảng 320 km", "5 đến 6 tiếng"],
        ]
      ),
      "Ngày đầu rời Delhi lúc sáu giờ sáng, đến Lucknow trước khi tối, ăn món kebab hoặc cơm biryani nổi tiếng ở đó. Ngày thứ hai ghé **Ayodhya**, thành phố của thần Rama với ngôi đền mới rất lớn, rồi vào Varanasi buổi chiều.",
      "Một tài xế không nên lái liền mười bốn tiếng. Nơi nào chào giá “đi một mạch trong ngày”, hãy hỏi có tài xế thứ hai không."
    ),
    S("Máy bay, tàu hỏa hay taxi: chọn cách nào?",
      table(
        ["Cách đi", "Thời gian", "Hợp với"],
        [
          ["Máy bay", "Khoảng 1 tiếng 30 phút bay", "Cặp đôi, người ít ngày phép"],
          ["Tàu nhanh ban ngày", "Khoảng 8 tiếng", "Người thích ngắm cảnh, đi nhẹ"],
          ["Tàu đêm", "Qua đêm", "Ngân sách thấp, đã quen Ấn Độ"],
          ["Taxi", "Hai ngày, nghỉ Lucknow", "Gia đình, đoàn hành hương, nhiều hành lý"],
        ]
      ),
      "Sân bay Varanasi, mã VNS, cách khu bến sông khoảng 25 km. Đi taxi mất 45 phút đến hơn một tiếng. Mùa sương mù, từ cuối tháng 12 đến giữa tháng 1, chuyến bay sáng hay trễ, nên chọn chuyến buổi trưa."
    ),
    S("Taxi vào được gần bến sông đến đâu?",
      "Các ngõ gần sông chỉ rộng bằng hai người tránh nhau. Mọi taxi đều dừng ở đường lớn, đoạn cuối bạn đi bộ hoặc đi xe ba bánh.",
      ul(
        "Hỏi khách sạn **điểm đón có tên rõ ràng** và nhờ người ra xách vali.",
        "Từ khoảng 16 giờ, cảnh sát chặn đường quanh bến Dashashwamedh để chuẩn bị lễ. Xe phải dừng xa hơn.",
        "Người đi lại khó nên ở gần **bến Assi** hoặc khu Cantonment, xe vào tận cửa.",
        "Mang ba lô cho đêm đầu, gửi vali lớn ở lễ tân khu Cantonment nếu bạn chỉ ngủ một đêm bên sông."
      ),
      "Ban ngày, xe có ích nhất cho Vườn Lộc Uyển, pháo đài Ramnagar và trường đại học BHU. Xếp ba nơi này vào cùng một ngày thì đáng tiền xe."
    ),
    {
      ...S("5 giờ sáng: đi thuyền trên sông Hằng",
        "Đây là lý do chính để đến Varanasi. Rời khách sạn trước lúc trời sáng khoảng bốn mươi phút, xuống bến và để thuyền trôi dọc thành phố.",
        ol(
          "**Bến Assi** ở cuối phía nam, có tụng kinh và yoga lúc rạng đông. Lên thuyền ở đây ít chen.",
          "**Bến Dashashwamedh**, trung tâm của thành phố, nơi người tắm đông nhất.",
          "**Bến Man Mandir**, cung điện cũ có đài thiên văn trên mái.",
          "**Bến Manikarnika**, bến hỏa táng chính. Cất máy ảnh khi thuyền đến gần.",
          "**Bến Panchganga**, yên tĩnh, thấy được khúc cong của dòng sông."
        ),
        "Trước khi bước xuống, chốt bốn điều: giá cho cả thuyền hay mỗi người, đi bao lâu, đến bến nào, có đủ áo phao không. Không có bảng giá chính thức, nên hãy hỏi khách sạn mức thường gặp để làm mốc.",
        "Từ tháng 7 đến tháng 9, nước dâng cao, nhiều bậc bến chìm dưới nước và thuyền có thể bị cấm."
      ),
      photo: img("/guest-photos/varanasi-ganga-boat-ride-group-of-travellers.jpg", 1600, 1068, "Đoàn khách trên thuyền gỗ, sông Hằng", "Một đoàn khách trẻ ngồi kín thuyền gỗ trên sông Hằng, phía xa là dãy nhà cổ và bậc đá của Varanasi"),
    },
    S("Vì sao người ta tắm ở sông Hằng? Nước có sạch không?",
      "Với người Hindu, sông Hằng là nữ thần **Ganga** từ trời xuống. Tắm trong dòng nước ấy là rửa đi lỗi lầm, và nhiều gia đình đi hàng nghìn cây số chỉ để nhúng mình ba lần.",
      "Còn về mặt y tế thì phải nói rõ: **nước sông ở Varanasi không an toàn để uống hoặc tắm đối với du khách.** Nước thải của nhiều thành phố chảy vào sông. Đừng để nước vào mắt, miệng hay vết thương. Muốn tham gia theo cách của mình, bạn có thể thả một chiếc đèn hoa nhỏ.",
      "Người muốn chạm tay vào nước sông Hằng trong hơn nên đến **Rishikesh**, ở thượng nguồn, cách Delhi khoảng 240 km. Trang [taxi Delhi đi Rishikesh](/delhi-to-rishikesh-cab) có giá xe."
    ),
    {
      ...S("18 giờ: lễ Ganga Aarti ở bến Dashashwamedh",
        "Mỗi tối sau khi mặt trời lặn, các tu sĩ trẻ đứng thành hàng trên bục, thổi ốc tù và rồi xoay những cây đèn đồng nặng theo cùng một nhịp. **Ganga Aarti** kéo dài khoảng 45 phút và không thu vé.",
        table(
          ["Chỗ xem", "Ưu điểm", "Nhược điểm"],
          [
            ["Bậc đá trước bục", "Gần, cảm nhận rõ nhất", "Phải đến trước một tiếng"],
            ["Trên thuyền", "Thấy toàn cảnh", "Thuyền đậu sát nhau, loa to"],
            ["Ban công quán ăn", "Có ghế, thoải mái cho người già", "Thường phải gọi món tối thiểu"],
            ["Bến Assi", "Lễ nhỏ hơn, ít chen", "Không hoành tráng bằng"],
          ]
        ),
        "Mùa đông lễ bắt đầu khoảng 18 giờ, mùa hè gần 19 giờ. Hỏi lại khách sạn trong ngày. Người chấm bột đỏ lên trán bạn hoặc dúi hoa vào tay sẽ xin tiền. Lắc đầu nhẹ là được."
      ),
      photo: img("/tour-photos/ganga-aarti-priests-with-brass-lamps.jpg", 1100, 800, "Tu sĩ dâng đèn trong lễ Ganga Aarti", "Hàng tu sĩ trẻ nâng cao những cây đèn đồng nhiều tầng đang cháy trước đám đông buổi tối"),
    },
    S("Bến hỏa táng Manikarnika: xem thế nào cho phải phép?",
      "Nhiều người Việt hỏi trước về chuyện này vì sợ mình không chịu được. Tại **Manikarnika**, lửa cháy ngày đêm. Thi thể quấn vải được khiêng qua ngõ, đặt lên giàn củi, và gia đình đứng lặng lẽ chung quanh. Không ai khóc to, vì họ tin rằng nước mắt giữ người đi ở lại.",
      "Hãy xem như bạn đang ở một đám tang của người mình không quen:",
      ul(
        "**Không chụp ảnh, không quay phim**, kể cả từ xa.",
        "Đứng ngoài lối đi, nói nhỏ, không chỉ trỏ.",
        "Từ chối người tự nhận là tình nguyện viên nhà dưỡng lão, mời lên ban công rồi xin tiền củi.",
        "Có trẻ nhỏ hoặc người vừa mất người thân thì nhờ lái thuyền quay lại trước bến này."
      ),
      "Nhiều khách nói rằng họ rời đi nhẹ lòng hơn lúc đến. Cũng có người thấy khó chịu cả ngày. Cả hai đều bình thường."
    ),
    S("Vườn Lộc Uyển: nửa ngày bằng taxi",
      "**Vườn Lộc Uyển, tức Sarnath, cách trung tâm Varanasi khoảng 10 km**, đi taxi 30 đến 40 phút. Đây là nơi Đức Phật giảng bài pháp đầu tiên.",
      table(
        ["Giờ", "Điểm dừng"],
        [
          ["9:00", "Tháp Chaukhandi bên đường, dừng 10 phút"],
          ["9:20", "Khu khảo cổ và tháp Dhamek, đi chậm một tiếng"],
          ["10:30", "Bảo tàng có đầu trụ bốn sư tử, nghỉ thứ Sáu"],
          ["11:15", "Chùa Mulagandha Kuti với tranh tường kể đời Đức Phật"],
          ["12:00", "Một ngôi chùa quốc tế, rồi về ăn trưa"],
        ],
        "Lịch cho người lấy Varanasi làm chính."
      ),
      "Nếu Vườn Lộc Uyển là mục đích chính của chuyến đi, cùng với Bồ Đề Đạo Tràng và Câu Thi Na, hãy dùng lịch ở trang [taxi hành hương tứ động tâm](" + L.pilgrim + "). Trang ấy viết cho người đi lễ, có giờ tụng kinh và chuyện ăn chay."
    ),
    S("Lịch 2 ngày 1 đêm ở Varanasi",
      ol(
        "**Ngày 1, chiều:** nhận phòng, nghỉ tránh nắng, 16 giờ đi bộ qua các ngõ đến bến sông.",
        "**Ngày 1, tối:** Ganga Aarti, ăn tối trên sân thượng.",
        "**Ngày 2, rạng đông:** đi thuyền hai tiếng, về tắm và ăn sáng.",
        "**Ngày 2, 9 giờ:** taxi đi Vườn Lộc Uyển.",
        "**Ngày 2, 14 giờ:** ra sân bay hoặc lên đường đi Bồ Đề Đạo Tràng."
      ),
      "Lịch này gọn và chạy được, với điều kiện chuyến bay đến trước hai giờ chiều. Đến muộn hơn, bạn sẽ mất buổi lễ tối, và đó là một nửa lý do để đến đây."
    ),
    S("Lịch 3 ngày 2 đêm: thêm phố lụa và pháo đài Ramnagar",
      table(
        ["Ngày", "Sáng", "Chiều", "Tối"],
        [
          ["1", "Bay hoặc đi xe đến", "Dạo từ bến Assi về phía bắc", "Ganga Aarti"],
          ["2", "Thuyền bình minh, ngủ bù", "Vườn Lộc Uyển", "Nghe nhạc cổ điển"],
          ["3", "Ngõ Vishwanath, đền Vàng", "Pháo đài Ramnagar, đại học BHU", "Đi tiếp hoặc bay về"],
        ]
      ),
      h3("Đền Kashi Vishwanath"),
      "Ngôi đền thần Shiva có tháp mạ vàng. Cấm mang điện thoại, có chỗ gửi đồ. Người ngoài đạo có vào được không tùy cổng và nhân viên trong ngày, nên mang hộ chiếu và mặc kín đáo.",
      h3("Pháo đài Ramnagar"),
      "Cung điện của dòng vua cũ ở bờ bên kia, hơi xuống cấp nhưng rất có không khí, với bảo tàng xe cổ và vũ khí. Đi taxi vòng qua cầu, dành hai tiếng."
    ),
    {
      ...S("Văn hóa Ấn Độ trên phố Varanasi: tu sĩ, lụa và âm nhạc",
        "Những người đàn ông áo cam, tóc bện, mặt phủ tro là **sadhu**, tu sĩ đã rời bỏ gia đình. Một số là người tu thật, một số mặc như vậy để chụp ảnh kiếm tiền. Muốn chụp, hãy hỏi trước và đưa một khoản nhỏ.",
        "**Lụa Banaras** dệt bằng sợi kim tuyến, là món cô dâu Ấn nào cũng mơ có. Khu Madanpura vẫn còn khung cửi tay. Một chiếc khăn dệt tay mất nhiều ngày, nên giá quá rẻ nghĩa là hàng dệt máy.",
        "Varanasi cũng là quê của đàn sitar và trống tabla. Nhiều quán nhỏ có buổi diễn khoảng một tiếng vào buổi tối. Hỏi giá vé trước khi ngồi xuống."
      ),
      photo: img("/fr/voyageuse-sadhus-varanasi.webp", 1400, 1000, "Du khách ngồi cùng các sadhu ở Varanasi", "Nữ du khách chắp tay chào giữa ba tu sĩ đội khăn cam, ngồi trước bức tường đá ở Varanasi"),
    },
    S("Ăn gì ở Varanasi? Chay là chính",
      "Gần các đền, phần lớn quán không bán thịt và rượu. Với người Việt ăn chay, đây là nơi dễ thở nhất miền Bắc.",
      ul(
        "**Kachori sabzi:** bánh phồng nhân đậu ăn với cà ri khoai, món sáng của cả thành phố.",
        "**Tamatar chaat:** cà chua nghiền cay ngọt, chỉ ngon ở Varanasi.",
        "**Lassi:** sữa chua đánh trong cốc đất, phủ kem dày.",
        "**Malaiyo:** bọt sữa thơm nghệ tây, chỉ có vào sáng mùa đông.",
        "**Banarasi paan:** lá trầu cuốn, vị thơm và ngọt. Người lớn ở quê mình sẽ thấy quen."
      ),
      "Có loại lassi trộn **bhang**, tức cần sa, bán gần bến. Hãy tránh, nhất là khi còn đi thuyền hoặc đi xe. Uống nước đóng chai còn niêm phong và ăn ở quán đông khách."
    ),
    S("Ngủ ở đâu: bên sông, bến Assi hay khu Cantonment?",
      table(
        ["Khu", "Ưu điểm", "Nên biết"],
        [
          ["Ngay bến sông", "Mở cửa sổ thấy sông Hằng", "Nhiều bậc thang, ít nơi có thang máy, xe không vào"],
          ["Bến Assi", "Quán cà phê, không khí trẻ, taxi đến gần", "Cách bến lễ khoảng 2 km"],
          ["Cantonment", "Khách sạn lớn, phòng rộng, chỗ đỗ xe", "Cách sông 20 đến 30 phút"],
          ["Sarnath", "Yên tĩnh, gần chùa", "Xa các buổi lễ bên sông"],
        ]
      ),
      "Lời khuyên cho gia đình ba thế hệ: ngủ ở Cantonment, đặt taxi theo ngày, và chỉ đi bộ đoạn cuối đến bến. Cặp đôi trẻ thì ở bên sông một đêm cho biết."
    ),
    S("Từ Varanasi đi tiếp bằng taxi",
      table(
        ["Đến", "Quãng đường", "Thời gian", "Để làm gì"],
        [
          ["Bồ Đề Đạo Tràng", "Khoảng 250 km", "5 đến 7 tiếng", "Tháp Đại Giác, cội Bồ Đề"],
          ["Câu Thi Na", "Khoảng 230 km", "6 tiếng", "Nơi Đức Phật nhập Niết Bàn"],
          ["Ayodhya", "Khoảng 220 km", "4 đến 5 tiếng", "Đền Rama"],
          ["Lucknow", "Khoảng 320 km", "5 đến 6 tiếng", "Ẩm thực, chuyến bay về Delhi"],
          ["Agra", "Khoảng 600 km", "Trọn ngày", "Nên nghỉ đêm ở Lucknow"],
        ]
      ),
      "Muốn ghép Taj Mahal với sông Hằng, cách nhanh nhất là đi [Tam giác vàng bằng taxi](" + L.triangle + ") trước, về Delhi rồi bay đến Varanasi. Trang [Golden Triangle with Varanasi](/golden-triangle-with-varanasi-cab) có thêm lịch bằng tiếng Anh."
    ),
    S("Tháng nào nên đến sông Hằng?",
      table(
        ["Thời gian", "Trên sông", "Trong phố"],
        [
          ["Tháng 10 và 11", "Nước lắng, trời trong", "Dễ chịu, đông lễ hội"],
          ["Tháng 12 và 1", "Sương mù che bình minh, đẹp theo kiểu khác", "Lạnh, đêm dưới 10 độ"],
          ["Tháng 2 và 3", "Ấm, ánh sáng đẹp nhất", "Rất hợp cho người Việt sau Tết"],
          ["Tháng 4 đến 6", "Chỉ đi thuyền sớm", "Trên 40 độ, bậc đá nóng bỏng"],
          ["Tháng 7 đến 9", "Nước dâng, thuyền có thể ngừng", "Ẩm, ngõ trơn"],
        ]
      ),
      "**Dev Deepavali**, lễ hội đèn của Varanasi, đúng vào đêm trăng tròn khoảng mười lăm ngày sau Diwali. Năm 2027 là khoảng giữa tháng 11. Hàng trăm nghìn ngọn đèn dầu xếp kín các bậc bến. Phòng hết từ nhiều tháng trước và giá tăng mạnh.",
      "Xem nhiệt độ các vùng khác ở trang [thời tiết Ấn Độ](" + L.weather + ")."
    ),
    S("Mặc gì và cư xử ra sao bên bến sông?",
      ul(
        "Quần dài, áo có tay. Khăn choàng nhẹ dùng được cả ở đền lẫn trên thuyền lạnh.",
        "Dép dễ tháo, đế có gai. Bậc đá gần nước rất trơn.",
        "Không chụp người đang tắm ở cự ly gần, nhất là phụ nữ.",
        "Bò được đi trước. Đứng nép vào tường và chờ.",
        "Tay phải để đưa đồ và ăn uống.",
        "Khẩu trang cho người nhạy với khói và bụi."
      ),
      "Buổi tối, các ngõ nhỏ khó tìm đường và bản đồ điện thoại hay lệch. Đi dọc bờ sông rồi rẽ vào đúng bến gần khách sạn là cách dễ nhớ nhất."
    ),
    S("Bến nào là bến nào? Bản đồ bằng chữ của Varanasi",
      "Thành phố có hơn 80 bến, gọi là **ghat**, nối nhau dọc bờ sông khoảng sáu, bảy cây số. Bạn chỉ cần nhớ sáu cái tên, đi từ nam lên bắc:",
      table(
        ["Bến", "Để làm gì", "Taxi dừng gần đến đâu"],
        [
          ["Assi", "Lễ rạng đông, quán cà phê", "Cách vài trăm mét"],
          ["Tulsi", "Yên tĩnh, ngắm sông", "Đi bộ từ Assi"],
          ["Harishchandra", "Bến hỏa táng nhỏ hơn", "Khoảng 300 m"],
          ["Dashashwamedh", "Ganga Aarti buổi tối", "Khoảng 1 km khi chặn đường"],
          ["Manikarnika", "Bến hỏa táng chính", "Chỉ đi bộ hoặc đi thuyền"],
          ["Namo", "Bến mới, rộng, có đường dốc", "Xe đến gần, dễ cho người già"],
        ],
        "Khoảng cách ước chừng, thay đổi theo lệnh chặn đường."
      ),
      "Đi bộ từ Assi đến Dashashwamedh mất khoảng 45 phút nếu bạn hay dừng lại chụp ảnh. Chiều muộn là lúc đẹp nhất: nắng ở sau lưng, trẻ con thả diều, và các cụ già ngồi nói chuyện trên bậc đá."
    ),
    S("Đưa ông bà đến sông Hằng: đi thế nào cho đỡ mệt?",
      "Nhiều gia đình Việt đi Varanasi vì cha mẹ mong một lần thấy sông Hằng. Khó nhất là bậc thang: từ ngõ xuống mép nước có nơi hơn bốn mươi bậc, cao thấp không đều.",
      ol(
        "Chọn khách sạn có thang máy ở Cantonment hoặc gần bến Assi.",
        "Cho xe đến bến có đường dốc, rồi lên thuyền từ đó.",
        "Xem Ganga Aarti từ thuyền hoặc ban công, không ngồi trên bậc đá hai tiếng.",
        "Đi Vườn Lộc Uyển vào buổi sáng, nơi đất bằng và có ghế nghỉ dưới bóng cây.",
        "Để trống buổi trưa cho một giấc ngủ."
      ),
      "Mang gậy gấp, đệm ngồi mỏng, thuốc huyết áp và áo ấm cho giờ trên sông. Tài xế có thể chờ ở điểm gần nhất được phép và đón lại khi bạn gọi."
    ),
    S("Hỏi giá thuyền và xe ba bánh: con số nào là hợp lý?",
      "Chúng tôi không in giá thuyền ở đây, vì nó thay đổi theo mùa, theo giờ và theo mặt khách. Điều có ích hơn là **cách hỏi**:",
      ul(
        "Hỏi hai người lái thuyền khác nhau trước khi trả lời ai.",
        "Nói rõ “whole boat, not per person”, tức giá cho cả thuyền.",
        "Thuyền chèo tay yên tĩnh hơn thuyền máy, hợp với bình minh.",
        "Dịp lễ lớn, giá có thể gấp nhiều lần ngày thường.",
        "Xe ba bánh điện trong phố: hỏi khách sạn mức thường gặp, chuẩn bị tiền lẻ."
      ),
      "Trả thêm chút cho người chèo thuyền già và tử tế là điều nên làm. Trả gấp năm vì ngại nói không thì không cần."
    ),
    S("Varanasi cho người đi lần đầu: có hợp với bạn không?",
      table(
        ["Bạn là", "Varanasi hợp không?"],
        [
          ["Phật tử, người thích tìm hiểu tôn giáo", "Rất hợp, nên ở hai đến ba đêm"],
          ["Người mê chụp ảnh", "Rất hợp, bình minh và chiều muộn"],
          ["Gia đình có trẻ dưới sáu tuổi", "Tạm, một đêm là đủ"],
          ["Người nhạy với mùi, bụi và tiếng ồn", "Cân nhắc, chọn Rishikesh thay thế"],
          ["Người chỉ có năm ngày ở Ấn Độ", "Không, hãy dành cho Tam giác vàng"],
        ]
      ),
      "Thà bỏ Varanasi ở chuyến đầu còn hơn chạy qua trong mười hai tiếng. Thành phố này cần ít nhất một buổi tối và một buổi sáng, và cần bạn đã ngủ đủ."
    ),
    S("Ngày thứ Hai, ngày rằm và những ngày đông nhất",
      "Thứ Hai là ngày của thần Shiva, nên đền Kashi Vishwanath có hàng người dài từ nửa đêm. Tháng **Shravan**, rơi vào khoảng tháng 7 và 8, lại càng đông vì người hành hương mang nước sông Hằng đến đền.",
      "Ngày rằm và ngày nhật thực, nguyệt thực, người ta đổ về tắm sông. Đường quanh trung tâm chặn từ sáng sớm. **Maha Shivaratri**, đêm lớn của thần Shiva, thường vào tháng 2 hoặc tháng 3, có đoàn rước kéo dài đến khuya.",
      "Thích không khí lễ hội thì chọn đúng những ngày ấy và chấp nhận đi bộ nhiều. Còn muốn yên, hãy đến giữa tuần, tránh rằm. Gửi ngày cho chúng tôi, tài xế sẽ hỏi trước đường nào còn mở."
    ),
    S("Chiêu trò quanh bến và cách giữ ngày vui",
      table(
        ["Tình huống", "Cách xử lý"],
        [
          ["Chèo thuyền ra giữa sông rồi đòi thêm tiền", "Chụp ảnh thuyền, chốt giá trước, trả khi lên bờ"],
          ["Bắt tay rồi mát xa và đòi tiền", "Không bắt tay người lạ trên bến"],
          ["“Hôm nay đền đóng, đi xem xưởng lụa”", "Tự hỏi khách sạn"],
          ["Hướng dẫn viên không thẻ", "Chọn người có thẻ, chốt số giờ"],
          ["Xe ba bánh chở đến sai khách sạn", "Đưa tên và số điện thoại khách sạn, không nghe “chỗ đó hết phòng”"],
        ]
      ),
      "Đa số người Varanasi thân thiện và tò mò về bạn. Mấy câu trên chỉ để bạn khỏi mất vui vì vài người."
    ),
    S("Đoàn hành hương và nhóm đông đến Varanasi",
      "Đoàn từ tám người nên dùng Tempo Traveller. Xe đỗ ở bãi lớn, rồi cả đoàn đi xe ba bánh điện vào gần bến. Trưởng đoàn hẹn giờ và chỗ gặp lại thật cụ thể, vì trong đám đông buổi lễ rất dễ lạc.",
      "Thuê riêng một thuyền cho cả đoàn để ngồi gần nhau và tụng kinh trên sông. Các cụ khó xuống bậc thì ngồi ở ban công quán ăn, cùng lúc với nhóm dưới bến, và mọi người vẫn xem chung một buổi lễ.",
      "Số chỗ, giá và cách xếp vali của từng loại xe có ở trang [thuê xe tour đoàn Ấn Độ](" + L.group + ")."
    ),
    S("Đặt taxi đi Varanasi: gửi cho chúng tôi năm điều",
      ol(
        "Ngày đi và ngày phải có mặt lại ở Delhi, hoặc nơi bạn bay về.",
        "Số người, tuổi các cụ và các bé.",
        "Muốn ghé Lucknow, Ayodhya, hay đi thẳng.",
        "Khu khách sạn ở Varanasi: bên sông, Assi hay Cantonment.",
        "Có đi tiếp Vườn Lộc Uyển, Bồ Đề Đạo Tràng hay không."
      ),
      "Nhắn qua [WhatsApp](" + WA + "). Báo giá bằng văn bản cho biết từng khoản đã gồm và chưa gồm, đặt cọc 15%. Chưa có [visa Ấn Độ](" + L.visa + ") thì làm trước. Các tuyến khác từ Delhi nằm ở trang chính [taxi du lịch Ấn Độ cho khách Việt](" + HUB + ")."
    ),
  ],
  faqs: [
    Q("Sông Hằng chảy qua thành phố nào nổi tiếng nhất?", "Varanasi là nơi nổi tiếng nhất. Rishikesh và Haridwar ở thượng nguồn cũng là những thành phố thiêng bên sông Hằng."),
    Q("Varanasi cách Delhi bao xa?", "Khoảng 810 km đường bộ. Bay mất khoảng 1 tiếng 30 phút, đi taxi nên chia hai ngày."),
    Q("Taxi Delhi đi Varanasi giá bao nhiêu?", `Sedan một chiều ${g(15605)}, khứ hồi ba ngày ${g(23031)}, đã có GST. Phí cao tốc và thuế bang tính thêm.`),
    Q("Có nên tắm ở sông Hằng tại Varanasi không?", "Không nên. Nước bị ô nhiễm. Bạn có thể thả đèn hoa hoặc đến Rishikesh, nơi nước trong hơn."),
    Q("Lễ Ganga Aarti mấy giờ?", "Mỗi tối sau hoàng hôn: khoảng 18 giờ vào mùa đông và gần 19 giờ vào mùa hè."),
    Q("Xem Ganga Aarti có mất tiền không?", "Ngồi trên bậc đá thì không. Chỗ trên thuyền hoặc ban công quán ăn thì phải trả."),
    Q("Có được chụp ảnh ở bến hỏa táng không?", "Không. Hãy cất máy và điện thoại khi đến gần Manikarnika và Harishchandra."),
    Q("Vườn Lộc Uyển cách Varanasi bao nhiêu km?", "Khoảng 10 km, đi taxi 30 đến 40 phút."),
    Q("Varanasi có an toàn cho phụ nữ đi một mình không?", "Ban ngày khá ổn ở nơi đông người. Buổi tối nên đi trên đường lớn, tránh ngõ vắng và nhờ khách sạn gọi xe."),
    Q("Từ Varanasi đi Bồ Đề Đạo Tràng mất bao lâu?", "Khoảng 250 km, thường mất 5 đến 7 tiếng tùy đường và số lần nghỉ."),
    Q("Đi thuyền lúc nào đẹp nhất?", "Lúc bình minh, trong một tiếng rưỡi đầu tiên. Hoàng hôn cũng đẹp nhưng đông thuyền hơn."),
    Q("Mùa mưa có đi thuyền được không?", "Từ tháng 7 đến tháng 9, nước cao và chính quyền có thể cấm thuyền. Hãy hỏi khách sạn từng ngày."),
    Q("Varanasi và Ba La Nại có phải là một không?", "Phải. Ba La Nại là tên trong kinh Phật của vùng Varanasi ngày nay."),
    Q("Người ăn chay có dễ tìm quán không?", "Rất dễ. Quanh các đền gần như toàn quán chay. Người kiêng hành tỏi hãy hỏi món “Jain”."),
  ],
}
