/* =========================================================
   CÁC BÀI CÒN LẠI CỦA SGK TIN HỌC 6 (Kết nối tri thức)
   Mỗi bài khai báo bằng addLesson({...}): tóm tắt, 4 chặng học, câu thử thách,
   điều thú vị, trò chơi. Câu hỏi ở đây có src "hoc" nên KHÔNG vào đề kiểm tra HKI.
   ========================================================= */
const TOPICS = [
  { id: 1, title: "Chủ đề 1. Máy tính và cộng đồng", lessons: [1, 2, 3] },
  { id: 2, title: "Chủ đề 2. Mạng máy tính và Internet", lessons: [4, 5] },
  { id: 3, title: "Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", lessons: [6, 7, 8] },
  { id: 4, title: "Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số", lessons: [9] },
  { id: 5, title: "Chủ đề 5. Ứng dụng tin học", lessons: [10, 11, 12, 13, 14] },
  { id: 6, title: "Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính", lessons: [15, 16, 17] }
];
const HKI_LESSONS = [5, 15, 16];

function addLesson(L) {
  L.sections.forEach(s => { SECTIONS[s.sec] = { lesson: L.id, title: s.title, page: s.page }; });
  LESSONS.push({ id: L.id, title: L.title, emoji: L.emoji, color: L.color, numbers: L.numbers,
    sections: L.sections.map(s => ({ sec: s.sec, points: s.points, shapes: s.shapes, flow: s.flow })), cards: L.cards });
  LESSON_PLAN[L.id] = { goals: L.goals, stages: L.stages, facts: L.facts, game: L.game };
  (L.questions || []).forEach((q, i) => QUESTIONS.push({ id: `h${L.id}_${i + 1}`, src: "hoc", part: 1, type: "mc", lv: 2, ...q }));
}
const Q = (q, opts, ex) => ({ t: "q", q, opts, ans: 0, ex });

/* ======================= BÀI 1. THÔNG TIN VÀ DỮ LIỆU ======================= */
addLesson({
  id: 1, title: "Bài 1. Thông tin và dữ liệu", emoji: "🚦", color: "#ffd59e",
  numbers: [["3", "khái niệm: thông tin, dữ liệu, vật mang tin"], ["2", "vai trò của thông tin"], ["1", "nguồn gốc: thông tin từ dữ liệu"], ["5", "giác quan thu nhận"]],
  goals: ["Phân biệt thông tin và dữ liệu", "Phân biệt thông tin và vật mang tin", "Nêu ví dụ về tầm quan trọng của thông tin"],
  sections: [
    { sec: "1.1", title: "Thông tin, dữ liệu và vật mang tin", page: "SGK tr.6–7", points: [
      "<b>Thông tin</b> là những <b>hiểu biết</b> của con người về thế giới xung quanh và về chính bản thân mình.",
      "<b>Dữ liệu</b> là những gì con người <b>tiếp nhận</b> để có được thông tin: <b>con số, văn bản, hình ảnh, âm thanh, kí hiệu</b>,…",
      "<b>Vật mang tin</b> là phương tiện dùng để <b>lưu trữ và truyền tải</b> thông tin: giấy viết, đĩa CD, thẻ nhớ,…",
      "Thông tin có nguồn gốc từ dữ liệu. Dữ liệu được xử lí để trở thành có ý nghĩa. Thông tin luôn phụ thuộc vào con người."
    ]},
    { sec: "1.2", title: "Tầm quan trọng của thông tin", page: "SGK tr.7–8", points: [
      "Thông tin đem lại <b>hiểu biết</b> cho con người. Mọi hoạt động của con người đều cần đến thông tin.",
      "Thông tin <b>đúng</b> giúp con người đưa ra <b>lựa chọn tốt</b>, giúp hoạt động đạt hiệu quả.",
      "Thông tin có khả năng làm <b>thay đổi hành động</b> của con người (nghe “trời sắp mưa” → mang áo mưa)."
    ]}
  ],
  cards: [["Thông tin là gì?", "Hiểu biết của con người về thế giới xung quanh và về bản thân."], ["Dữ liệu là gì?", "Những gì con người tiếp nhận để có thông tin: số, chữ, hình ảnh, âm thanh, kí hiệu."],
    ["Vật mang tin là gì?", "Phương tiện lưu trữ và truyền tải thông tin: giấy, đĩa CD, thẻ nhớ…"], ["Cây đèn giao thông là gì?", "Vật mang tin."],
    ["Đèn chuyển xanh, Minh biết qua đường an toàn. “Đèn xanh” là?", "Dữ liệu. Còn “qua đường an toàn” là thông tin."], ["Thông tin có nguồn gốc từ đâu?", "Từ dữ liệu."]],
  stages: [
    { id: "c1", emoji: "🚦", min: 5, title: "Thấy gì? Biết gì?", sub: "Dữ liệu và thông tin", sec: "1.1", pages: [
      { t: "read", title: "Minh qua ngã tư", fig: FIG.chain([["👀", "Minh THẤY đèn xanh, xe dừng lại"], ["🧠", "Bộ não xử lí"], ["💡", "Minh BIẾT: qua đường an toàn"]]),
        html: "<p>Trên đường đến trường, Minh phải qua nhiều ngã tư đông đúc. Khi thấy đèn có màu xanh, đợi các xe bên chiều đèn đỏ dừng lại hẳn, Minh biết có thể qua đường an toàn.</p><p>Những gì Minh <b>thấy</b> (đèn xanh, xe dừng) là <b>dữ liệu</b>. Điều Minh <b>biết</b> (qua đường an toàn) là <b>thông tin</b>.</p>",
        tip: "Mẹo: THẤY, NGHE, ĐỌC được → dữ liệu. HIỂU, BIẾT được → thông tin." },
      { t: "read", title: "Dữ liệu có nhiều dạng", fig: FIG.cards([["🔢", "Con số", "24°C, 31°C"], ["📝", "Văn bản", "dòng chữ, bài báo"], ["🖼️", "Hình ảnh", "biểu tượng mây, nắng"], ["🔊", "Âm thanh", "lời phát thanh viên"]], 4),
        html: "<p>Bạn An nghe cô phát thanh viên dự báo thời tiết trên ti vi: có con số, văn bản, hình ảnh và âm thanh. Đó là <b>dữ liệu</b>. An biết hôm nay trời nắng: đó là <b>thông tin</b>.</p><div class=\"keybox\">📌 Thông tin là hiểu biết của con người. Dữ liệu là những gì con người tiếp nhận để có thông tin.</div>",
        tip: "Những hiểu biết có được từ sự lắng nghe, quan sát và trải nghiệm. Vậy thông tin có nguồn gốc từ dữ liệu." },
      Q("Bạn Lan nhìn thấy bầu trời nhiều mây đen và đoán sắp mưa. “Bầu trời nhiều mây đen” là", ["dữ liệu.", "thông tin.", "vật mang tin.", "thiết bị ra."], "Lan thấy mây đen (dữ liệu), từ đó hiểu sắp mưa (thông tin)."),
      Q("“Hôm nay trời sẽ mưa to” mà em hiểu được sau khi nghe dự báo thời tiết là", ["thông tin.", "dữ liệu.", "vật mang tin.", "con số."], "Điều em hiểu được là thông tin.")
    ]},
    { id: "c2", emoji: "💾", min: 5, title: "Vật mang tin", sub: "Giấy, đĩa CD, thẻ nhớ…", sec: "1.1", pages: [
      { t: "read", title: "Vật mang tin ở quanh em", fig: FIG.cards([["📄", "Giấy viết", "vở, sách, tờ thông báo"], ["💿", "Đĩa CD", "lưu bài hát, phim"], ["💳", "Thẻ nhớ", "lưu ảnh trong máy ảnh"], ["🚦", "Cây đèn đường", "mang tín hiệu xanh, đỏ"]], 4),
        html: "<div class=\"keybox\">📌 <b>Vật mang tin</b> là phương tiện được dùng để <b>lưu trữ và truyền tải</b> thông tin.</div><p>Cây đèn giao thông mà Minh nhìn thấy được gọi là vật mang tin.</p>", tip: "Vật mang tin là “cái hộp”, dữ liệu là “đồ bên trong hộp”." },
      { t: "read", title: "Tấm bảng ở bến xuồng", fig: FIG.cards([["🪧", "Tấm bảng", "vật mang tin"], ["✍️", "“Đảo Cò, xuồng máy, 40 000đ, 35 phút”", "dữ liệu"], ["🧳", "Khách biết giá vé, thời gian đi", "thông tin"]], 3),
        html: "<p>Một trung tâm du lịch muốn báo cho khách: “Giá vé đi ra Đảo Cò là 40 000 đồng, hành trình mất 35 phút bằng xuồng máy”. Họ viết lên bảng “Đảo Cò, xuồng máy, 40 000đ, 35 phút”.</p><p>Những số và chữ trên bảng là <b>dữ liệu</b>. Tấm bảng là <b>vật mang tin</b>. Thông tin được ghi lên vật mang tin trở thành dữ liệu.</p>", tip: "Đây là ví dụ trong SGK trang 7, rất hay ra trong đề." },
      Q("Chiếc thẻ nhớ trong máy ảnh là", ["vật mang tin.", "thông tin.", "dữ liệu.", "bộ xử lí."], "Thẻ nhớ dùng để lưu trữ thông tin → vật mang tin."),
      Q("Mục nào sau đây KHÔNG phải là vật mang tin?", ["Niềm vui khi được điểm 10.", "Quyển vở.", "Đĩa CD.", "Tấm biển báo giao thông."], "Niềm vui là cảm xúc, không phải phương tiện lưu trữ, truyền tải.")
    ]},
    { id: "c3", emoji: "🔗", min: 5, title: "Thông tin và dữ liệu liên quan thế nào?", sub: "Thông tin phụ thuộc vào con người", sec: "1.1", pages: [
      { t: "read", title: "Cùng dữ liệu, khác thông tin", fig: FIG.versus(["🧒 Bạn lớp 6", ["Đọc bản tin dự báo thời tiết", "Hiểu: “hôm nay trời nắng”", "→ Dữ liệu đã thành thông tin"]], ["👶 Em bé 5 tuổi", ["Chưa đọc được bản tin", "Không hiểu gì từ bản tin", "→ Dữ liệu chưa thành thông tin"]]),
        html: "<p>Vì dữ liệu đem lại thông tin nên đôi khi “dữ liệu” cũng được gọi là “thông tin”. Máy tính chỉ xử lí dữ liệu, nhưng người ta vẫn hay nói “máy tính xử lí thông tin”.</p><div class=\"keybox\">📌 Thông tin là dữ liệu đã được xử lí để trở thành có ý nghĩa. <b>Thông tin luôn phụ thuộc vào con người.</b></div>", tip: "Cùng một tờ báo, người đọc được thì có thông tin, người chưa biết chữ thì không." },
      { t: "read", title: "Thông tin hay dữ liệu?", fig: FIG.trace(["Dòng chữ", "Là gì?", "Vì sao"], [["16:00", "Dữ liệu", "chỉ là con số, chưa rõ ý nghĩa"], ["0123456789", "Dữ liệu", "dãy số, chưa biết để làm gì"], ["Hãy gọi cho tôi lúc 16 giờ theo số 0123456789", "Thông tin", "người đọc hiểu được cần làm gì"]]),
        html: "<p>Đây là bài tập trong SGK trang 7. Dữ liệu riêng lẻ chưa có ý nghĩa; khi được sắp xếp, giải thích thì trở thành thông tin.</p>", tip: "Hỏi: đọc xong có HIỂU để làm gì không? Có → thông tin." },
      Q("Phát biểu nào đúng?", ["Thông tin có nguồn gốc từ dữ liệu.", "Dữ liệu có nguồn gốc từ thông tin.", "Thông tin không phụ thuộc vào con người.", "Vật mang tin chính là thông tin."], "SGK: thông tin có nguồn gốc từ dữ liệu."),
      Q("Ghép đúng: Dữ liệu là", ["các số, văn bản, hình ảnh, âm thanh,…", "hiểu biết của con người về thế giới.", "vật chứa dữ liệu.", "cảm xúc của con người."], "Thông tin – hiểu biết; Dữ liệu – số, văn bản, hình ảnh, âm thanh; Vật mang tin – vật chứa dữ liệu.")
    ]},
    { id: "c4", emoji: "⭐", min: 5, title: "Tầm quan trọng của thông tin", sub: "Thông tin giúp lựa chọn tốt", sec: "1.2", pages: [
      { t: "read", title: "Thông tin đem lại hiểu biết", fig: FIG.cards([["📜", "Bài học lịch sử Điện Biên Phủ", "biết địa điểm, thời gian, diễn biến"], ["☂️", "“Trời sắp mưa đấy”", "An quay vào nhà cầm theo chiếc ô"], ["👕", "Biết thời tiết", "chọn trang phục phù hợp"], ["🚸", "Biết đèn tín hiệu", "qua đường an toàn"]], 4),
        html: "<ul><li>Thông tin đem lại <b>hiểu biết</b> cho con người. Mọi hoạt động của con người đều cần đến thông tin.</li><li>Thông tin <b>đúng</b> giúp con người đưa ra những <b>lựa chọn tốt</b>, giúp hoạt động đạt hiệu quả.</li><li>Thông tin có khả năng làm <b>thay đổi hành động</b> của con người.</li></ul>", tip: "Thông tin SAI có thể dẫn đến lựa chọn sai. Vì vậy cần thông tin đúng!" },
      { t: "read", title: "Hỏi để có thông tin: chuẩn bị dã ngoại", fig: FIG.cards([["🎲", "Khoa", "tìm trò chơi để quyết định chơi trò nào"], ["👗", "Dung", "xem thời tiết để biết nên mặc gì"], ["🏛️", "Minh", "tìm di tích lịch sử để tham quan"], ["📸", "Bình", "tìm phong cảnh đẹp để chụp ảnh"], ["🍙", "An", "tìm món ăn nhẹ để chuẩn bị"]], 5),
        html: "<p>Lớp em tổ chức dã ngoại. Mỗi bạn hỏi và tìm thông tin để chuẩn bị tốt hơn.</p>", tip: "Em thử nghĩ: trước khi đi chơi, em cần thông tin gì?" },
      Q("Nghe mẹ nói “Trời sắp mưa đấy”, An quay vào nhà lấy ô. Ví dụ này cho thấy thông tin", ["có thể làm thay đổi hành động của con người.", "không có ích gì.", "chỉ có trong máy tính.", "là vật mang tin."], "Thông tin làm An thay đổi hành động: mang ô."),
      Q("Thông tin đúng giúp con người", ["đưa ra những lựa chọn tốt.", "không cần suy nghĩ.", "không cần học tập.", "luôn được điểm 10."], "Thông tin đúng giúp lựa chọn tốt, hoạt động hiệu quả.")
    ]}
  ],
  questions: [
    { sec: "1.1", q: "Những gì con người tiếp nhận để có được thông tin gọi là", opts: ["dữ liệu.", "vật mang tin.", "bộ nhớ.", "hiểu biết."], ans: 0, ex: "Định nghĩa dữ liệu trong SGK." },
    { sec: "1.1", q: "Thông tin là", opts: ["những hiểu biết của con người về thế giới xung quanh và về bản thân.", "các con số trên màn hình.", "chiếc đĩa CD.", "dãy chữ cái bất kì."], ans: 0, ex: "Thông tin là hiểu biết." },
    { sec: "1.1", q: "Đĩa CD, giấy viết, thẻ nhớ đều là", opts: ["vật mang tin.", "thông tin.", "thiết bị ra.", "dữ liệu."], ans: 0, ex: "Chúng lưu trữ và truyền tải thông tin." },
    { sec: "1.1", q: "Em bé 5 tuổi chưa biết đọc nhìn bản tin thời tiết nhưng không hiểu gì. Điều này cho thấy", opts: ["thông tin phụ thuộc vào con người.", "bản tin không có dữ liệu.", "bản tin không phải vật mang tin.", "thông tin không có nguồn gốc."], ans: 0, ex: "Cùng dữ liệu, người hiểu được mới có thông tin." },
    { sec: "1.1", q: "Trên bảng ghi “Đảo Cò, xuồng máy, 40 000đ, 35 phút”. Những chữ và số này là", opts: ["dữ liệu.", "vật mang tin.", "thiết bị vào.", "bộ xử lí."], ans: 0, ex: "Tấm bảng là vật mang tin, chữ và số trên bảng là dữ liệu." },
    { sec: "1.2", q: "Vì sao thông tin quan trọng?", opts: ["Vì thông tin đem lại hiểu biết và giúp lựa chọn tốt.", "Vì thông tin luôn là con số.", "Vì thông tin chỉ dùng trong máy tính.", "Vì thông tin không bao giờ sai."], ans: 0, ex: "Thông tin đem lại hiểu biết, giúp lựa chọn tốt." },
    { sec: "1.2", q: "Học bài lịch sử về chiến dịch Điện Biên Phủ giúp em biết thêm về tinh thần chiến đấu của quân và dân ta. Đây là vai trò nào của thông tin?", opts: ["Đem lại hiểu biết cho con người.", "Lưu trữ dữ liệu.", "Truyền tải âm thanh.", "Làm vật mang tin."], ans: 0, ex: "Thông tin đem lại hiểu biết." },
    { sec: "1.1", q: "Các giác quan giúp con người", opts: ["thu nhận dữ liệu từ thế giới xung quanh.", "lưu trữ dữ liệu như đĩa CD.", "làm vật mang tin.", "biến đổi dữ liệu thành con số."], ans: 0, ex: "Nhờ giác quan ta thấy, nghe… tức là tiếp nhận dữ liệu." }
  ],
  facts: [["👀", "Con người thu nhận phần lớn thông tin qua đôi mắt, rồi mới đến tai và các giác quan khác."], ["🗿", "Từ hàng nghìn năm trước, người xưa đã khắc chữ lên đá, tre, mai rùa. Đó là những vật mang tin đầu tiên."], ["💳", "Một chiếc thẻ nhớ nhỏ hơn móng tay có thể lưu hàng nghìn bức ảnh."], ["📻", "Ngày xưa, thông tin được truyền đi bằng chim bồ câu đưa thư và người đưa thư cưỡi ngựa."]],
  game: { kind: "sort", title: "Ai là ai?", emoji: "🧩", sub: "Thông tin, dữ liệu hay vật mang tin?", rounds: [
    { groups: ["💡 Thông tin", "🔢 Dữ liệu", "💾 Vật mang tin"], items: [["Tờ giấy", 2], ["Đĩa CD", 2], ["Thẻ nhớ", 2], ["Cây đèn giao thông", 2], ["Con số 31 °C trên ti vi", 1], ["Dòng chữ trên tấm bảng", 1], ["Tiếng chuông báo hết giờ", 1], ["Hình biểu tượng đám mây", 1], ["Em biết hôm nay trời nắng", 0], ["Minh biết qua đường an toàn", 0], ["Em hiểu giá vé ra đảo là 40 000 đồng", 0]] }] }
});

/* ======================= BÀI 2. XỬ LÍ THÔNG TIN ======================= */
addLesson({
  id: 2, title: "Bài 2. Xử lí thông tin", emoji: "⚽", color: "#bfe3ff",
  numbers: [["4", "bước xử lí thông tin"], ["4", "thành phần của máy tính"], ["1", "bộ não của máy tính: CPU"], ["1 tỉ+", "phép tính mỗi giây"]],
  goals: ["Nêu các bước cơ bản trong xử lí thông tin", "Giải thích máy tính là công cụ hiệu quả để xử lí thông tin"],
  sections: [
    { sec: "2.1", title: "Xử lí thông tin", page: "SGK tr.9–10", points: [
      "Xử lí thông tin gồm <b>4 bước</b>: <b>thu nhận – lưu trữ – biến đổi – truyền</b> thông tin.",
      "<b>Thu nhận</b>: nhờ giác quan, nhận thông tin như âm thanh, hình ảnh, màu sắc, mùi vị,…",
      "<b>Lưu trữ</b>: bộ não ghi nhớ lại; con người còn lưu trữ bằng cách ghi chép.",
      "<b>Biến đổi</b>: liên kết, so sánh, phân tích, suy luận,… để đưa ra kết luận, quyết định.",
      "<b>Truyền</b>: thông tin được truyền đến bộ phận cơ thể thành hành vi, hoặc chia sẻ với người khác."
    ]},
    { sec: "2.2", title: "Xử lí thông tin trong máy tính", page: "SGK tr.11–12", points: [
      "Máy tính có <b>4 thành phần</b>: <b>thiết bị vào</b> (bàn phím, chuột, máy quét), <b>bộ xử lí</b> (CPU), <b>thiết bị ra</b> (màn hình, máy in), <b>bộ nhớ</b> (đĩa quang, đĩa từ, thẻ nhớ).",
      "Thiết bị vào → thu nhận; bộ nhớ → lưu trữ; bộ xử lí → biến đổi; thiết bị ra → truyền, chia sẻ.",
      "Máy tính xử lí hiệu quả vì thu nhận <b>nhanh, đa dạng</b>; tính toán <b>nhanh, chính xác, bền bỉ</b>; lưu trữ <b>rất lớn</b>; kết nối mạng."
    ]}
  ],
  cards: [["4 bước xử lí thông tin?", "Thu nhận – Lưu trữ – Biến đổi – Truyền."], ["Bàn phím, chuột là gì?", "Thiết bị vào (thu nhận thông tin)."], ["Màn hình, máy in là gì?", "Thiết bị ra (truyền, chia sẻ thông tin)."], ["CPU là gì?", "Bộ xử lí: biến đổi thông tin."],
    ["Thẻ nhớ, đĩa cứng là gì?", "Bộ nhớ: lưu trữ thông tin."], ["Máy tính giúp nâng hiệu quả ở bước nào?", "Cả bốn bước."]],
  stages: [
    { id: "c1", emoji: "⚽", min: 5, title: "Cú sút phạt đền", sub: "Bộ não xử lí thông tin", sec: "2.1", pages: [
      { t: "read", title: "Trong chớp mắt, bộ não làm gì?", fig: FIG.chain([["👀", "Mắt theo dõi thủ môn"], ["🧠", "Não phân tích: sút góc trên bên trái"], ["🦶", "Não điều khiển chân sút"], ["🥅", "Vào!"]]),
        html: "<p>Cầu thủ thực hiện quả phạt đền: mắt liên tục xác định vị trí thủ môn, não đánh giá góc nào sơ hở nhất, rồi điều khiển chân sút bóng vào góc đó.</p><p>Não còn ghi nhớ kết quả để làm tốt hơn ở lần sau. Mọi hoạt động của con người đều có nhiệm vụ quan trọng: <b>xử lí thông tin</b>.</p>", tip: "Lần sau đá bóng, em thử để ý xem não mình đang làm 4 việc gì nhé!" },
      { t: "read", title: "4 bước xử lí thông tin", fig: FIG.cards([["👂", "1. Thu nhận", "nghe, nhìn, chạm, nếm, ngửi"], ["🗄️", "2. Lưu trữ", "não ghi nhớ, ghi chép"], ["🧠", "3. Biến đổi", "so sánh, phân tích, suy luận"], ["📢", "4. Truyền", "thành hành động, chia sẻ"]], 4),
        html: "<div class=\"keybox\">🔑 Mẹo nhớ: <b>“Nhận – Lưu – Đổi – Truyền”</b>.</div><p>Biến đổi thông tin là quá trình biến đổi thông tin ban đầu thành <b>thông tin mới</b>.</p>", tip: "Con số vàng: 4 bước." },
      Q("Cầu thủ dùng mắt theo dõi vị trí thủ môn. Đây là bước nào?", ["Thu nhận thông tin.", "Lưu trữ thông tin.", "Biến đổi thông tin.", "Truyền thông tin."], "Nhận thông tin qua giác quan → thu nhận."),
      Q("Bộ não so sánh, phân tích rồi quyết định sút vào góc trái. Đây là bước", ["biến đổi thông tin.", "thu nhận thông tin.", "lưu trữ thông tin.", "truyền thông tin."], "So sánh, phân tích, đưa ra quyết định → biến đổi.")
    ]},
    { id: "c2", emoji: "🔄", min: 5, title: "Phân tích các bước", sub: "Luyện nhận biết từng bước", sec: "2.1", pages: [
      { t: "read", title: "Ví dụ trong đời sống", fig: FIG.trace(["Hoạt động", "Bước chính"], [["Bố xem chương trình thời sự trên ti vi", "Thu nhận"], ["Em chép bài trên bảng vào vở", "Lưu trữ (ghi chép)"], ["Chuyển một bài văn xuôi thành văn vần", "Biến đổi"], ["Đài tiếng nói Việt Nam phát chương trình ca nhạc", "Truyền"], ["Thuyết trình chủ đề tình bạn trước lớp", "Truyền"], ["Quan sát đường đi của một chiếc tàu biển", "Thu nhận"]]),
        html: "<p>Các ví dụ này có trong phần câu hỏi và luyện tập của SGK.</p>", tip: "Hỏi: việc đó chủ yếu là NHẬN, LƯU, ĐỔI hay TRUYỀN?" },
      { t: "read", title: "Vật mang tin xuất hiện ở bước nào?", fig: FIG.cards([["📒", "Ghi chép vào vở", "vở là vật mang tin giúp lưu trữ"], ["📤", "Chia sẻ cho người khác", "dùng vật mang tin để truyền"]], 2),
        html: "<p>Thông tin không chỉ được nhớ trong não mà còn được lưu trữ bằng cách ghi chép lên vật mang tin. Vật mang tin xuất hiện ở bước <b>lưu trữ</b> và <b>truyền</b> thông tin.</p>", tip: "Bộ nhớ máy tính cũng là một vật mang tin đấy!" },
      Q("Em chép lại lời cô giáo dặn vào sổ tay. Đây chủ yếu là bước", ["lưu trữ thông tin.", "biến đổi thông tin.", "truyền thông tin.", "thu nhận thông tin."], "Ghi chép để nhớ → lưu trữ."),
      Q("Bạn Minh tìm hiểu một ứng dụng rồi hướng dẫn lại cho An. Việc “hướng dẫn lại cho An” là bước", ["truyền thông tin.", "thu nhận thông tin.", "lưu trữ thông tin.", "biến đổi thông tin."], "Chia sẻ với người khác → truyền.")
    ]},
    { id: "c3", emoji: "🖥️", min: 5, title: "Máy tính xử lí thông tin", sub: "4 thành phần của máy tính", sec: "2.2", pages: [
      { t: "read", title: "Bên trong một chiếc máy tính", fig: FIG.chain([["⌨️🖱️", "Thiết bị vào<br><small>thu nhận</small>"], ["🔲", "Bộ xử lí (CPU)<br><small>biến đổi</small>"], ["🖥️🖨️", "Thiết bị ra<br><small>truyền</small>"]]) + FIG.cards([["💽", "Bộ nhớ", "lưu trữ: đĩa quang, đĩa từ, thẻ nhớ"]], 1),
        html: "<ul><li><b>Thiết bị vào</b> để thu nhận thông tin: bàn phím, chuột, máy quét,…</li><li><b>Thiết bị ra</b> để truyền hoặc chia sẻ thông tin: màn hình, máy in,…</li><li><b>Bộ xử lí</b> để biến đổi thông tin bằng cách thực hiện chương trình máy tính do con người viết ra.</li><li><b>Bộ nhớ</b> để lưu trữ thông tin: đĩa quang, đĩa từ, thẻ nhớ,…</li></ul>", tip: "4 bước của con người ứng với 4 thành phần của máy tính. Thật giống nhau!" },
      Q("Máy tính gồm mấy thành phần để thực hiện các bước xử lí thông tin?", ["4", "3", "5", "6"], "Thiết bị vào, bộ xử lí, thiết bị ra, bộ nhớ."),
      Q("Chức năng của bộ nhớ máy tính là", ["lưu trữ thông tin.", "thu nhận thông tin.", "hiển thị thông tin.", "biến đổi thông tin."], "Bộ nhớ dùng để lưu trữ."),
      Q("Máy quét thuộc thành phần nào?", ["Thiết bị vào.", "Thiết bị ra.", "Bộ xử lí.", "Bộ nhớ."], "Máy quét đưa hình ảnh vào máy tính → thiết bị vào.")
    ]},
    { id: "c4", emoji: "🚀", min: 5, title: "Vì sao máy tính giỏi thế?", sub: "Nhanh, chính xác, bền bỉ", sec: "2.2", pages: [
      { t: "read", title: "Máy tính là công cụ hiệu quả", fig: FIG.cards([["📷", "Thu nhận dễ dàng, đa dạng, nhanh", "máy quét, máy ảnh số, điện thoại"], ["⚡", "Xử lí nhanh, chính xác, bền bỉ", "hàng tỉ phép tính mỗi giây, làm cả ngày đêm"], ["📚", "Lưu trữ rất lớn", "thẻ nhớ bằng đầu bút lưu hàng nghìn cuốn sách"], ["🌐", "Kết nối mạng", "trao đổi thông tin với mọi người"]], 2),
        html: "<p>Máy tính có thể thực hiện <b>hàng tỉ phép tính trong một giây</b>, biểu diễn được gần đúng số Pi với hàng nghìn tỉ chữ số ở phần thập phân và làm việc liên tục suốt ngày đêm.</p>", tip: "Máy tính giúp con người nâng cao hiệu quả ở CẢ BỐN bước xử lí thông tin." },
      Q("Máy tính giúp con người nâng cao hiệu quả trong bước nào của quá trình xử lí thông tin?", ["Tất cả bốn bước.", "Chỉ thu nhận thông tin.", "Chỉ lưu trữ thông tin.", "Chỉ truyền thông tin."], "SGK: máy tính hỗ trợ hiệu quả ở cả 4 bước."),
      Q("Điều nào KHÔNG phải lí do máy tính xử lí thông tin hiệu quả?", ["Máy tính tự nghĩ ra mọi việc mà không cần con người.", "Tính toán nhanh, chính xác.", "Lưu trữ dữ liệu dung lượng lớn.", "Hoạt động bền bỉ."], "Bộ xử lí thực hiện chương trình do con người viết ra.")
    ]}
  ],
  questions: [
    { sec: "2.1", q: "Các bước cơ bản trong xử lí thông tin là", opts: ["thu nhận, lưu trữ, biến đổi, truyền thông tin.", "nghe, nhìn, nói, viết.", "bật máy, gõ phím, in, tắt máy.", "đầu vào, xử lí, đầu ra."], ans: 0, ex: "4 bước: Nhận – Lưu – Đổi – Truyền." },
    { sec: "2.1", q: "Bộ não liên kết, so sánh, phân tích để đưa ra quyết định. Đó là", opts: ["biến đổi thông tin.", "thu nhận thông tin.", "lưu trữ thông tin.", "truyền thông tin."], ans: 0, ex: "Biến đổi thông tin ban đầu thành thông tin mới." },
    { sec: "2.1", q: "Khoa lập thời gian biểu cho các hoạt động trong ngày. Việc sắp xếp, tính toán giờ giấc chủ yếu là bước", opts: ["biến đổi thông tin.", "thu nhận thông tin.", "truyền thông tin.", "lưu trữ thông tin."], ans: 0, ex: "Sắp xếp, tính toán để tạo ra thời gian biểu mới → biến đổi." },
    { sec: "2.2", q: "Thiết bị nào là thiết bị ra?", opts: ["Máy in.", "Bàn phím.", "Chuột.", "Máy quét."], ans: 0, ex: "Máy in đưa kết quả ra giấy." },
    { sec: "2.2", q: "Bộ xử lí của máy tính biến đổi thông tin bằng cách", opts: ["thực hiện chương trình máy tính do con người viết ra.", "tự suy nghĩ như con người.", "chụp ảnh màn hình.", "in thông tin ra giấy."], ans: 0, ex: "Máy tính làm theo chương trình con người viết." },
    { sec: "2.2", q: "Đĩa quang, đĩa từ, thẻ nhớ là", opts: ["bộ nhớ.", "thiết bị vào.", "thiết bị ra.", "bộ xử lí."], ans: 0, ex: "Chúng lưu trữ thông tin." },
    { sec: "2.2", q: "Máy tính có thể thực hiện khoảng bao nhiêu phép tính trong một giây?", opts: ["Hàng tỉ phép tính.", "Khoảng 10 phép tính.", "Khoảng 100 phép tính.", "Một phép tính."], ans: 0, ex: "SGK: hàng tỉ phép tính trong một giây." },
    { sec: "2.2", q: "Thiết bị vào ứng với bước nào của xử lí thông tin?", opts: ["Thu nhận thông tin.", "Lưu trữ thông tin.", "Biến đổi thông tin.", "Truyền thông tin."], ans: 0, ex: "Thiết bị vào thu nhận thông tin." }
  ],
  facts: [["🧮", "Chiếc máy tính điện tử ENIAC (năm 1946) nặng khoảng 27 tấn và chiếm cả một căn phòng lớn."], ["📱", "Chiếc điện thoại thông minh trong túi ngày nay mạnh hơn rất nhiều lần các máy tính đã đưa con người lên Mặt Trăng."], ["🥧", "Máy tính đã tính được số Pi tới hàng nghìn tỉ chữ số sau dấu phẩy."], ["🧠", "Bộ não con người có khoảng 86 tỉ tế bào thần kinh, cùng nhau xử lí thông tin mỗi giây."]],
  game: { kind: "sort", title: "Thiết bị nào làm gì?", emoji: "🖱️", sub: "Phân loại thiết bị và các bước xử lí", rounds: [
    { groups: ["⌨️ Thiết bị vào", "🖥️ Thiết bị ra", "💽 Bộ nhớ"], items: [["Bàn phím", 0], ["Chuột", 0], ["Máy quét", 0], ["Micro", 0], ["Màn hình", 1], ["Máy in", 1], ["Loa", 1], ["Thẻ nhớ", 2], ["Đĩa cứng", 2], ["Đĩa quang (CD)", 2]] },
    { groups: ["👂 Thu nhận", "🗄️ Lưu trữ", "🧠 Biến đổi", "📢 Truyền"], items: [["Mắt nhìn thủ môn", 0], ["Bố xem thời sự", 0], ["Ghi chép chuyến tham quan", 1], ["Não ghi nhớ kết quả", 1], ["Chuyển văn xuôi thành văn vần", 2], ["So sánh, đưa ra quyết định", 2], ["Thuyết trình trước lớp", 3], ["Đài phát chương trình ca nhạc", 3]] }] }
});

/* ======================= BÀI 3. THÔNG TIN TRONG MÁY TÍNH ======================= */
const BITS8 = (rows) => `<div class="pix">${rows.map(r => `<div class="prow">${r.split("").map(c => `<span class="${c === "1" ? "on" : ""}"></span>`).join("")}<code>${r}</code></div>`).join("")}</div>`;
addLesson({
  id: 3, title: "Bài 3. Thông tin trong máy tính", emoji: "💡", color: "#d8c8ff",
  numbers: [["2", "kí hiệu: 0 và 1"], ["8", "bit = 1 byte"], ["1024", "lần giữa hai đơn vị liền kề"], ["5", "đơn vị: B, KB, MB, GB, TB"]],
  goals: ["Giải thích việc biểu diễn thông tin chỉ với hai kí hiệu 0 và 1", "Biết bit là đơn vị nhỏ nhất", "Biết các đơn vị đo dung lượng và ước lượng dung lượng thiết bị nhớ"],
  sections: [
    { sec: "3.1", title: "Biểu diễn thông tin trong máy tính", page: "SGK tr.13–15", points: [
      "Máy tính thông dụng hiện nay chỉ hiểu <b>hai kí hiệu 0 và 1</b>.",
      "Dãy kí hiệu 0 và 1 gọi là <b>dãy bit</b> (bit = <b>Bi</b>nary dig<b>it</b>), còn gọi là chữ số nhị phân.",
      "Số, văn bản (bảng mã: A = 01000001), hình ảnh (điểm ảnh – pixel, đen 1 trắng 0), âm thanh (nốt La 440 → 110111000) đều được chuyển thành dãy bit.",
      "<b>Bit</b> là đơn vị <b>nhỏ nhất</b> trong lưu trữ thông tin."
    ]},
    { sec: "3.2", title: "Đơn vị đo thông tin", page: "SGK tr.15–16", points: [
      "<b>1 byte = 8 bit</b>.",
      "1 KB = 1024 B (≈ 1 nghìn byte) · 1 MB = 1024 KB (≈ 1 triệu byte) · 1 GB = 1024 MB (≈ 1 tỉ byte) · 1 TB = 1024 GB (≈ 1 nghìn tỉ byte).",
      "Cách đọc: Ki-lô-bai, Mê-ga-bai, Gi-ga-bai, Tê-ra-bai.",
      "Dung lượng: bộ nhớ trong máy tính cá nhân 2–16 GB; đĩa CD ≈ 700 MB; đĩa DVD 4,7–17 GB; đĩa cứng vài trăm GB đến vài TB; thẻ nhớ hàng trăm GB."
    ]}
  ],
  cards: [["Máy tính hiểu mấy kí hiệu?", "2 kí hiệu: 0 và 1."], ["Bit là viết tắt của?", "Binary digit (chữ số nhị phân)."], ["Đơn vị nhỏ nhất?", "Bit."], ["1 byte = ? bit", "8 bit."], ["1 KB = ? B", "1024 B."], ["1 GB khoảng bao nhiêu byte?", "Khoảng 1 tỉ byte."], ["Số 3 mã hoá 3 bit là?", "011."], ["Đĩa CD chứa khoảng?", "700 MB."]],
  stages: [
    { id: "c1", emoji: "🔢", min: 5, title: "Mã hoá bằng 0 và 1", sub: "Trái là 0, phải là 1", sec: "3.1", pages: [
      { t: "read", title: "Trò chơi “trái – phải”", fig: FIG.trace(["Lần", "Dãy số", "Số 3 nằm ở", "Ghi"], [["Chuẩn bị", "0 1 2 3 4 5 6 7", "", ""], ["1", "0 1 2 3 | 4 5 6 7", "nửa trái", "0"], ["2", "0 1 | 2 3", "nửa phải", "1"], ["3", "2 | 3", "nửa phải", "1"]]),
        html: "<p>Viết các số từ 0 đến 7. Chia đôi dãy, xem số 3 ở nửa <b>trái</b> hay nửa <b>phải</b>, giữ lại nửa có số 3, làm tiếp cho đến khi chỉ còn số 3.</p><p>Số 3 được ghi là “trái – phải – phải”. Đổi trái thành <b>0</b>, phải thành <b>1</b>: số 3 được mã hoá thành <b>011</b>.</p>", tip: "Em thử mã hoá số 2 và số 6 bằng cách này nhé!" },
      { t: "read", title: "Bảng mã 3 bit", fig: FIG.trace(["Số", "0", "1", "2", "3", "4", "5", "6", "7"], [["Dãy bit", "000", "001", "010", "011", "100", "101", "110", "111"]]),
        html: "<p>Mỗi dãy kí hiệu 0 và 1 gọi là <b>dãy bit</b>. Mỗi kí hiệu gọi là một <b>bit</b> (viết tắt từ <b>Bi</b>nary dig<b>IT</b>). Số lớn hơn thì cần dãy nhiều bit hơn.</p>", tip: "Bạn nhớ số giỏi: học thuộc bảng 8 dòng này là siêu nhanh!" },
      Q("Theo bảng mã 3 bit, số 5 được mã hoá là", ["101", "110", "011", "100"], "Bảng: 4 = 100, 5 = 101, 6 = 110."),
      Q("Máy tính thông dụng hiện nay chỉ hiểu", ["hai kí hiệu 0 và 1.", "mười chữ số từ 0 đến 9.", "các chữ cái tiếng Việt.", "hình ảnh và âm thanh."], "Máy tính chỉ hiểu 0 và 1.")
    ]},
    { id: "c2", emoji: "🖼️", min: 5, title: "Chữ, hình, tiếng thành bit", sub: "Văn bản, hình ảnh, âm thanh", sec: "3.1", pages: [
      { t: "read", title: "Biểu diễn văn bản", fig: FIG.trace(["Kí tự", "A", "B", "C", "D", "E", "F"], [["Dãy bit", "01000001", "01000010", "01000011", "01000100", "01000101", "01000110"]]),
        html: "<p>Văn bản gồm các kí tự (chữ, số, dấu câu, kí hiệu). Mỗi kí tự được chuyển thành dãy bit theo <b>bảng mã</b>.</p><p>Từ <b>CAFE</b> → 01000011 01000001 01000110 01000101.</p>", tip: "Mỗi chữ cái dùng 8 bit, tức là 1 byte." },
      { t: "read", title: "Biểu diễn hình ảnh: chữ A bằng điểm ảnh", fig: BITS8(["00011000", "00111100", "01100110", "01111110", "01100110", "01100110", "01100110", "00000000"]),
        html: "<p>Hình ảnh được tạo từ các <b>điểm ảnh (pixel)</b>. Kẻ lưới 8 × 8, ô <b>đen là 1</b>, ô <b>trắng là 0</b>, ta được 8 dãy bit. Ảnh màu thì mỗi pixel cần nhiều bit hơn.</p>", tip: "Ở chặng thưởng có trò “Vẽ tranh bằng bit”. Em thích vẽ thì chơi ngay nhé!" },
      { t: "read", title: "Biểu diễn âm thanh", fig: FIG.chain([["🎻", "Dây đàn rung 440 lần mỗi giây"], ["🎵", "Nốt La chuẩn"], ["🔢", "440"], ["💻", "110111000"]]),
        html: "<p>Âm thanh phát ra nhờ sự rung lên của màng loa, dây đàn,… Rung càng nhanh, âm càng cao. Tốc độ rung được ghi lại dưới dạng số rồi chuyển thành dãy bit.</p><div class=\"keybox\">📌 Trong máy tính, thông tin dưới mọi dạng đều được chuyển thành <b>dãy bit</b>. Bit là đơn vị <b>nhỏ nhất</b>.</div>", tip: "Thông tin càng lớn, số lượng bit càng nhiều." },
      Q("Trong cách biểu diễn hình ảnh đen trắng ở SGK, ô màu đen được kí hiệu là", ["1", "0", "8", "A"], "Đen là 1, trắng là 0."),
      Q("Máy tính sử dụng dãy bit để làm gì?", ["Biểu diễn số, văn bản, hình ảnh, âm thanh.", "Chỉ biểu diễn các số.", "Chỉ biểu diễn văn bản.", "Chỉ biểu diễn âm thanh."], "Mọi dạng thông tin đều chuyển thành dãy bit.")
    ]},
    { id: "c3", emoji: "📏", min: 5, title: "Đơn vị đo thông tin", sub: "Bit, byte, KB, MB, GB, TB", sec: "3.2", pages: [
      { t: "read", title: "Bậc thang đơn vị", fig: FIG.trace(["Đơn vị", "Cách đọc", "Kí hiệu", "Giá trị", "Tương đương"], [["byte", "Bai", "B", "8 bit", ""], ["kilobyte", "Ki-lô-bai", "KB", "1024 B", "≈ 1 nghìn byte"], ["megabyte", "Mê-ga-bai", "MB", "1024 KB", "≈ 1 triệu byte"], ["gigabyte", "Gi-ga-bai", "GB", "1024 MB", "≈ 1 tỉ byte"], ["terabyte", "Tê-ra-bai", "TB", "1024 GB", "≈ 1 nghìn tỉ byte"]]),
        html: "<p>Thông tin trong máy tính được tổ chức thành các <b>tệp</b> (tệp văn bản, tệp hình ảnh, tệp video,…). Người ta thường đo dung lượng bằng <b>byte</b> và các đơn vị lớn hơn.</p><div class=\"keybox\">🔑 Mẹo nhớ thứ tự: <b>B → K → M → G → T</b> (“Bé Không Mê Game Tối”). Mỗi bậc gấp <b>1024</b> lần.</div>", tip: "Con số vàng: 8 và 1024." },
      Q("1 byte bằng bao nhiêu bit?", ["8", "10", "1024", "2"], "1 byte = 8 bit."),
      Q("Một GB tương đương với khoảng bao nhiêu byte?", ["Một tỉ byte.", "Một nghìn byte.", "Một triệu byte.", "Một nghìn tỉ byte."], "1 GB ≈ 1 tỉ byte (đây là câu luyện tập trong SGK)."),
      Q("Sắp xếp từ nhỏ đến lớn:", ["bit, byte, KB, MB, GB, TB.", "byte, bit, KB, GB, MB, TB.", "KB, bit, byte, MB, TB, GB.", "TB, GB, MB, KB, byte, bit."], "Bé Không Mê Game Tối: B, K, M, G, T (bit nhỏ nhất).")
    ]},
    { id: "c4", emoji: "💽", min: 5, title: "Ước lượng dung lượng", sub: "Bao nhiêu ảnh, bài hát, bộ phim?", sec: "3.2", pages: [
      { t: "read", title: "Mỗi thiết bị nhớ chứa được bao nhiêu?", fig: FIG.cards([["🧠", "Bộ nhớ trong", "2 GB đến 16 GB"], ["💿", "Đĩa CD", "khoảng 700 MB"], ["📀", "Đĩa DVD", "4,7 GB đến 17 GB"], ["🗄️", "Đĩa cứng", "vài trăm GB đến vài TB"], ["💳", "Thẻ nhớ", "hàng trăm GB hoặc hơn"]], 5),
        html: "<p>Thẻ nhớ được ưa thích vì nhỏ gọn mà lưu được nhiều dữ liệu.</p>", tip: "Ghi nhớ: CD 700 MB, DVD từ 4,7 GB." },
      { t: "read", title: "Tính thử như nhà khoa học", fig: FIG.trace(["Bài toán", "Cách tính", "Kết quả"], [["Thẻ 16 GB, mỗi ảnh 12 MB", "16 × 1024 : 12", "≈ 1 365 ảnh"], ["Điện thoại còn 8 GB, mỗi bài hát 6 MB", "8 × 1024 : 6", "≈ 1 365 bài hát"], ["Đĩa cứng 2 TB, mỗi phim 6 GB (1,5 giờ × 4 GB)", "2 × 1024 : 6", "≈ 341 bộ phim"]]),
        html: "<p>Muốn so sánh, phải đổi về <b>cùng một đơn vị</b>. 1 GB = 1024 MB, 1 TB = 1024 GB.</p>", tip: "Nếu tính nhanh, có thể lấy 1 GB ≈ 1000 MB để ước lượng." },
      Q("Một thẻ nhớ 1 GB chứa được khoảng bao nhiêu ảnh, nếu mỗi ảnh 2 MB?", ["Khoảng 512 ảnh.", "Khoảng 2 ảnh.", "Khoảng 50 ảnh.", "Khoảng 2048 ảnh."], "1 GB = 1024 MB, 1024 : 2 = 512 ảnh."),
      Q("Thiết bị nào thường có dung lượng lớn nhất?", ["Đĩa cứng (vài TB).", "Đĩa CD (700 MB).", "Bộ nhớ trong (2–16 GB).", "Đĩa DVD (4,7 GB)."], "Đĩa cứng có thể tới vài TB.")
    ]}
  ],
  questions: [
    { sec: "3.1", q: "Dãy bit là", opts: ["dãy những kí hiệu 0 và 1.", "âm thanh phát ra từ máy tính.", "dãy chỉ gồm chữ số 2.", "dãy những chữ số từ 0 đến 9."], ans: 0, ex: "Câu hỏi trong SGK trang 15." },
    { sec: "3.1", q: "Bit là đơn vị", opts: ["nhỏ nhất trong lưu trữ thông tin.", "lớn nhất trong lưu trữ thông tin.", "đo khối lượng máy tính.", "đo tốc độ in."], ans: 0, ex: "Bit là đơn vị nhỏ nhất." },
    { sec: "3.1", q: "Theo bảng mã 3 bit, dãy 110 là số", opts: ["6", "3", "5", "7"], ans: 0, ex: "6 = 110." },
    { sec: "3.1", q: "Mỗi điểm ảnh trong hình ảnh được gọi là", opts: ["pixel.", "byte.", "bit.", "tệp."], ans: 0, ex: "Điểm ảnh = pixel." },
    { sec: "3.1", q: "Theo bảng mã trong SGK, chữ A được biểu diễn là", opts: ["01000001", "01000010", "00000001", "11111111"], ans: 0, ex: "A = 01000001, B = 01000010." },
    { sec: "3.2", q: "1 MB bằng", opts: ["1024 KB.", "1024 GB.", "8 KB.", "1000 bit."], ans: 0, ex: "1 MB = 1024 KB." },
    { sec: "3.2", q: "Đơn vị nào lớn nhất?", opts: ["TB", "GB", "MB", "KB"], ans: 0, ex: "TB = 1024 GB." },
    { sec: "3.2", q: "Đĩa CD thường có dung lượng khoảng", opts: ["700 MB.", "700 GB.", "7 KB.", "7 TB."], ans: 0, ex: "SGK: đĩa CD khoảng 700 MB." },
    { sec: "3.2", q: "“Ki-lô-bai” là cách đọc của", opts: ["KB.", "MB.", "GB.", "TB."], ans: 0, ex: "KB – Ki-lô-bai." }
  ],
  facts: [["💡", "Bên trong máy tính có hàng tỉ “công tắc” cực nhỏ. Mỗi công tắc bật là 1, tắt là 0."], ["🔢", "Số nhị phân chỉ viết bằng 0 và 1, ví dụ 101110101010 (SGK trang 15)."], ["📼", "Đĩa mềm ngày xưa chỉ chứa khoảng 1,44 MB, không đủ cho một bức ảnh chụp bằng điện thoại ngày nay."], ["🎵", "Nốt La chuẩn có dây đàn rung 440 lần mỗi giây."]],
  game: { kind: "pixel", title: "Vẽ tranh bằng bit", emoji: "🎨", sub: "Tô ô đen, xem tranh biến thành dãy bit" }
});

/* ======================= BÀI 4. MẠNG MÁY TÍNH ======================= */
addLesson({
  id: 4, title: "Bài 4. Mạng máy tính", emoji: "🕸️", color: "#b8ecd0",
  numbers: [["2+", "máy tính nối với nhau là có mạng"], ["3", "thành phần chính của mạng"], ["3", "lợi ích: trao đổi, chia sẻ, dùng chung"], ["2", "kiểu kết nối: có dây, không dây"]],
  goals: ["Biết mạng máy tính là gì và lợi ích của nó", "Kể tên các thành phần chính của mạng máy tính", "Nêu ví dụ mạng không dây tiện dụng hơn mạng có dây"],
  sections: [
    { sec: "4.1", title: "Mạng máy tính là gì?", page: "SGK tr.18–19", points: [
      "Đặc điểm chung của các mạng lưới (giao thông, điện, nước, điện thoại…): <b>kết nối</b> và <b>chia sẻ</b>.",
      "<b>Hai hay nhiều máy tính</b> và các thiết bị được kết nối để truyền thông tin cho nhau tạo thành <b>mạng máy tính</b>.",
      "Lợi ích: người dùng <b>liên lạc, trao đổi thông tin, chia sẻ dữ liệu</b> và <b>dùng chung thiết bị</b> trên mạng (ví dụ dùng chung một máy in)."
    ]},
    { sec: "4.2", title: "Các thành phần của mạng máy tính", page: "SGK tr.20–21", points: [
      "<b>Thiết bị đầu cuối</b>: máy tính để bàn, máy tính xách tay, điện thoại thông minh, máy ảnh, máy in, máy quét,…",
      "<b>Thiết bị kết nối</b>: đường truyền (có dây và không dây), bộ chia (Hub), bộ chuyển mạch (Switch), bộ định tuyến (Router), bộ định tuyến không dây (Access Point, Wifi Router),…",
      "<b>Phần mềm mạng</b>: ứng dụng truyền thông và phần mềm điều khiển truyền dữ liệu – như hệ thống luật lệ giao thông.",
      "Kết nối <b>không dây</b> (wifi, bluetooth…) tiện cho thiết bị di động: dễ di chuyển, lắp đặt dễ, không cần đi dây, dùng ở nhà ga, sân bay, trường học…"
    ]}
  ],
  cards: [["Mạng máy tính là gì?", "Hai hay nhiều máy tính và thiết bị kết nối để truyền thông tin cho nhau."], ["3 thành phần chính của mạng?", "Thiết bị đầu cuối – Thiết bị kết nối – Phần mềm mạng."], ["Máy in trong mạng là?", "Thiết bị đầu cuối."], ["Bộ định tuyến (Router) là?", "Thiết bị kết nối."], ["Kết nối không dây gồm?", "Wifi, bluetooth,…"], ["Lợi ích của mạng?", "Trao đổi thông tin, chia sẻ dữ liệu, dùng chung thiết bị."]],
  stages: [
    { id: "c1", emoji: "🛣️", min: 5, title: "Mạng lưới quanh ta", sub: "Kết nối và chia sẻ", sec: "4.1", pages: [
      { t: "read", title: "An và Khoa nói chuyện về con đường", fig: FIG.cards([["🛣️", "Mạng giao thông", "vận chuyển người, hàng hoá"], ["⚡", "Mạng điện", "chuyển điện tới mọi nhà"], ["🚰", "Mạng ống nước", "đưa nước sạch"], ["📞", "Mạng điện thoại", "truyền tiếng nói"]], 4),
        html: "<p><b>Khoa:</b> Đường nối các ngôi nhà, làng mạc, thành phố với nhau, làm xa trở nên gần. Các con đường đan với nhau thành mạng lưới.</p><p>Đặc điểm chung của các mạng lưới:</p><ul><li><b>Kết nối</b>: một đoạn đường bị sạt lở thì giao thông bị ngưng trệ. Mạng chỉ hoạt động nếu được kết nối.</li><li><b>Chia sẻ</b>: con đường giúp em đến trường cũng giúp các bạn khác đến trường.</li></ul>", tip: "Mạng = nhiều thành viên + kết nối + chia sẻ." },
      Q("Điểm chung của các mạng lưới (giao thông, điện, nước) là", ["kết nối các thành viên và chia sẻ tài nguyên.", "đều chạy bằng xăng.", "đều chỉ có hai thành viên.", "đều không cần kết nối."], "SGK: kết nối và chia sẻ."),
      { t: "read", title: "Mạng máy tính", fig: FIG.chain([["💻", "Máy tính của Minh"], ["🔌", "Kết nối"], ["💻", "Máy tính của An"]]) + FIG.cards([["📤", "Trao đổi dữ liệu", "Minh gửi tệp ảnh cho An"], ["🖨️", "Dùng chung thiết bị", "cả phòng dùng một máy in"]], 2),
        html: "<div class=\"keybox\">📌 <b>Hai hay nhiều máy tính</b> và các thiết bị được kết nối để truyền thông tin cho nhau tạo thành một <b>mạng máy tính</b>.</div><p>Chỉ cần hai máy tính kết nối với nhau là có một mạng máy tính.</p>", tip: "Lợi ích: liên lạc, trao đổi thông tin, chia sẻ dữ liệu và dùng chung thiết bị." },
      Q("Máy tính kết nối với nhau để", ["chia sẻ thiết bị và trao đổi dữ liệu.", "tiết kiệm điện.", "thuận lợi cho việc sửa chữa.", "máy chạy nhanh hơn khi tắt."], "Câu luyện tập SGK trang 21: đáp án A và C.")
    ]},
    { id: "c2", emoji: "🖨️", min: 5, title: "Thiết bị đầu cuối", sub: "Điểm xuất phát và đích đến", sec: "4.2", pages: [
      { t: "read", title: "Ba thành phần của mạng", fig: FIG.cards([["💻", "Thiết bị đầu cuối", "giống điểm xuất phát, đích đến"], ["🔀", "Thiết bị kết nối", "giống con đường, nhà ga, sân bay"], ["📜", "Phần mềm mạng", "giống luật lệ giao thông"]], 3),
        html: "<p>Mạng máy tính giống như mạng giao thông, gồm <b>3 thành phần chính</b>.</p>", tip: "Con số vàng: 3 thành phần." },
      { t: "read", title: "Thiết bị đầu cuối", fig: FIG.cards([["🖥️", "Máy tính để bàn", ""], ["💻", "Máy tính xách tay", ""], ["📱", "Điện thoại thông minh", ""], ["📷", "Máy ảnh", ""], ["🖨️", "Máy in", ""], ["🖨️", "Máy quét", ""]], 3),
        html: "<p><b>Thiết bị đầu cuối</b> giống như điểm xuất phát hoặc đích đến trong mạng giao thông. Đó là nơi thông tin được gửi đi hoặc nhận về.</p><p>SGK nhắc: máy tính được nói tới trong mạng bao gồm cả những thiết bị có thể xử lí thông tin như máy tính bảng, điện thoại thông minh, máy ảnh,…</p>", tip: "Máy in cũng là thiết bị đầu cuối, vì nó nhận thông tin để in ra." },
      Q("Thiết bị nào là thiết bị đầu cuối?", ["Điện thoại thông minh.", "Bộ chuyển mạch (Switch).", "Bộ định tuyến (Router).", "Dây cáp mạng."], "Điện thoại là nơi gửi, nhận thông tin → đầu cuối.")
    ]},
    { id: "c3", emoji: "🔀", min: 5, title: "Thiết bị kết nối và phần mềm mạng", sub: "Đường truyền, Hub, Switch, Router", sec: "4.2", pages: [
      { t: "read", title: "Thiết bị kết nối", fig: FIG.cards([["〰️", "Đường truyền", "có dây và không dây"], ["🔌", "Bộ chia (Hub)", ""], ["🔀", "Bộ chuyển mạch (Switch)", ""], ["📡", "Bộ định tuyến (Router)", ""], ["📶", "Bộ định tuyến không dây", "Access Point, Wifi Router"]], 5),
        html: "<p><b>Thiết bị kết nối</b> dùng để nối các thiết bị đầu cuối lại với nhau, giống như con đường, nhà ga, sân bay.</p>", tip: "Có tên tiếng Anh Hub, Switch, Router trong SGK đấy!" },
      { t: "read", title: "Phần mềm mạng", fig: FIG.cards([["💬", "Ứng dụng truyền thông", "trên thiết bị đầu cuối"], ["🚦", "Phần mềm điều khiển", "quá trình truyền dữ liệu trên thiết bị kết nối"]], 2),
        html: "<p><b>Phần mềm mạng</b> có vai trò như hệ thống duy trì luật lệ giao thông để các phương tiện đi đến nơi cần đến.</p>", tip: "Không có luật giao thông thì đường sẽ tắc. Không có phần mềm mạng thì dữ liệu không đến đúng nơi." },
      Q("Bộ định tuyến (Router) thuộc thành phần nào của mạng?", ["Thiết bị kết nối.", "Thiết bị đầu cuối.", "Phần mềm mạng.", "Vật mang tin."], "Router dùng để kết nối các thiết bị."),
      Q("Phần mềm mạng có vai trò giống với", ["hệ thống luật lệ giao thông.", "chiếc ô tô.", "ngôi nhà.", "người lái xe."], "SGK so sánh như vậy.")
    ]},
    { id: "c4", emoji: "📶", min: 5, title: "Có dây và không dây", sub: "Wifi, bluetooth tiện lợi", sec: "4.2", pages: [
      { t: "read", title: "Đường truyền nhìn thấy và không nhìn thấy", fig: FIG.versus(["🔌 Có dây", ["Dùng dây dẫn mạng", "Ổn định", "Phải đi dây, khoan tường", "Dây đứt, chuột cắn là mất mạng"]], ["📶 Không dây", ["Dùng sóng: wifi, bluetooth", "Thiết bị di chuyển vẫn kết nối", "Lắp đặt dễ dàng", "Có ở nhà ga, sân bay, trường học…"]]),
        html: "<p>Kết nối không dây thường dùng cho các thiết bị di động như máy tính xách tay, điện thoại thông minh, tai nghe không dây,… Ví dụ: hành khách trên xe khách vẫn dùng điện thoại truy cập Internet mà không cần dây.</p>", tip: "Wifi và bluetooth đều là kết nối không dây." },
      Q("Ví dụ nào cho thấy kết nối không dây thuận tiện hơn có dây?", ["Dùng điện thoại truy cập mạng khi đang đi trên xe khách.", "Nối máy tính để bàn với máy in bằng cáp.", "Cắm dây mạng vào máy tính trong phòng máy.", "Khoan tường để đi dây mạng."], "Thiết bị di chuyển vẫn kết nối được → không dây tiện hơn."),
      Q("Mạng gồm điện thoại của bố, của mẹ và máy tính xách tay cùng nối vào Wi-Fi nhà An. Thiết bị kết nối là", ["bộ định tuyến không dây (Wifi Router).", "điện thoại của bố.", "máy tính xách tay.", "điện thoại của mẹ."], "Câu Vận dụng SGK trang 21: điện thoại, máy tính là đầu cuối; Wifi Router là thiết bị kết nối.")
    ]}
  ],
  questions: [
    { sec: "4.1", q: "Cần ít nhất bao nhiêu máy tính kết nối với nhau để có một mạng máy tính?", opts: ["2", "1", "5", "10"], ans: 0, ex: "Chỉ cần hai máy tính kết nối với nhau là có mạng." },
    { sec: "4.1", q: "Cả phòng học dùng chung một máy in qua mạng. Đây là lợi ích", opts: ["dùng chung thiết bị.", "tiết kiệm điện.", "làm máy chạy nhanh hơn.", "bảo vệ mắt."], ans: 0, ex: "Thiết bị trên mạng có thể được chia sẻ." },
    { sec: "4.2", q: "Mạng máy tính gồm những thành phần chính nào?", opts: ["Thiết bị đầu cuối, thiết bị kết nối, phần mềm mạng.", "Bàn phím, chuột, màn hình.", "CPU, bộ nhớ, máy in.", "Wifi, bluetooth, dây cáp."], ans: 0, ex: "3 thành phần chính." },
    { sec: "4.2", q: "Bộ chuyển mạch (Switch) là", opts: ["thiết bị kết nối.", "thiết bị đầu cuối.", "phần mềm mạng.", "thiết bị ra."], ans: 0, ex: "Switch nối các thiết bị đầu cuối." },
    { sec: "4.2", q: "Máy in được nối vào mạng là", opts: ["thiết bị đầu cuối.", "thiết bị kết nối.", "phần mềm mạng.", "đường truyền."], ans: 0, ex: "Máy in là nơi nhận thông tin → đầu cuối." },
    { sec: "4.2", q: "Kết nối nào sau đây là không dây?", opts: ["Bluetooth.", "Cáp mạng.", "Dây điện thoại.", "Cáp USB."], ans: 0, ex: "Bluetooth, wifi dùng sóng." },
    { sec: "4.2", q: "Ưu điểm của mạng không dây là", opts: ["thiết bị có thể di chuyển mà vẫn duy trì kết nối.", "luôn nhanh hơn mạng có dây.", "không cần thiết bị kết nối.", "không cần điện."], ans: 0, ex: "Thiết bị di động linh hoạt đổi vị trí." }
  ],
  facts: [["🌐", "Mạng máy tính lớn nhất thế giới là Internet: mạng của các mạng (Bài 5)."], ["🦷", "Bluetooth được đặt theo tên một vị vua Đan Mạch có biệt danh “Răng Xanh”."], ["🏫", "Phòng máy ở trường em là một mạng máy tính nhỏ."], ["📡", "Sóng wifi không nhìn thấy được nhưng xuyên qua được tường mỏng."]],
  game: { kind: "sort", title: "Lắp mạng cho phòng máy", emoji: "🔌", sub: "Thiết bị đầu cuối hay thiết bị kết nối?", rounds: [
    { groups: ["💻 Thiết bị đầu cuối", "🔀 Thiết bị kết nối"], items: [["Máy tính để bàn", 0], ["Máy tính xách tay", 0], ["Điện thoại thông minh", 0], ["Máy in", 0], ["Máy quét", 0], ["Máy ảnh", 0], ["Bộ chia (Hub)", 1], ["Bộ chuyển mạch (Switch)", 1], ["Bộ định tuyến (Router)", 1], ["Wifi Router", 1], ["Dây cáp mạng", 1]] },
    { groups: ["🔌 Có dây", "📶 Không dây"], items: [["Cáp mạng", 0], ["Wifi", 1], ["Bluetooth", 1], ["Tai nghe không dây", 1], ["Dây nối máy in", 0], ["Điện thoại truy cập mạng trên xe khách", 1]] }] }
});

/* ======================= BÀI 6. MẠNG THÔNG TIN TOÀN CẦU ======================= */
addLesson({
  id: 6, title: "Bài 6. Mạng thông tin toàn cầu", emoji: "🕷️", color: "#ffc9c9",
  numbers: [["3", "W: World Wide Web"], ["1", "địa chỉ riêng cho mỗi trang web"], ["5", "trình duyệt hay dùng"], ["1", "trang chủ của mỗi website"]],
  goals: ["Trình bày khái niệm WWW, website, địa chỉ website, trình duyệt", "Xem và nêu thông tin chính trên trang web", "Khai thác một số trang web: từ điển, thời tiết, thời sự"],
  sections: [
    { sec: "6.1", title: "Tổ chức thông tin trên Internet", page: "SGK tr.27–28", points: [
      "Thông tin trên Internet được tạo nên từ nhiều <b>trang web</b> kết nối với nhau bởi các <b>liên kết</b>. Mỗi trang web có <b>địa chỉ</b> truy cập riêng.",
      "<b>Trang siêu văn bản</b>: trang văn bản đặc biệt, tích hợp nhiều dạng dữ liệu (văn bản, hình ảnh, âm thanh, video…) và các liên kết.",
      "<b>Website</b> là tập hợp các trang web liên quan được truy cập thông qua một địa chỉ. Địa chỉ của <b>trang chủ</b> (homepage) là địa chỉ của website.",
      "<b>World Wide Web (WWW)</b> là mạng thông tin toàn cầu, liên kết các website trên Internet."
    ]},
    { sec: "6.2", title: "Trình duyệt và khai thác trang web", page: "SGK tr.28–31", points: [
      "<b>Trình duyệt</b> (web browser) là phần mềm giúp truy cập các trang web: Mozilla Firefox, Google Chrome, Safari, Cốc Cốc, Microsoft Edge,…",
      "Để truy cập một trang web: nhập <b>địa chỉ</b> vào thanh địa chỉ rồi nhấn <b>Enter</b>.",
      "Nháy chuột vào <b>liên kết</b> để chuyển tới trang web khác. Di chuyển theo các liên kết gọi là <b>duyệt web</b>. Con trỏ chuột chuyển thành hình bàn tay khi trỏ vào liên kết.",
      "Có thể lưu địa chỉ trang web vào thanh <b>Bookmark</b> để truy cập lại."
    ]}
  ],
  cards: [["WWW là gì?", "World Wide Web – mạng thông tin toàn cầu."], ["Website là gì?", "Tập hợp các trang web liên quan, truy cập qua một địa chỉ."], ["Trang chủ là gì?", "Trang mở ra đầu tiên khi truy cập website."], ["Trình duyệt là gì?", "Phần mềm giúp truy cập các trang web."], ["Kể tên 3 trình duyệt", "Chrome, Firefox, Safari (Cốc Cốc, Edge…)."], ["Duyệt web là gì?", "Di chuyển theo các liên kết để xem trang web."]],
  stages: [
    { id: "c1", emoji: "🕸️", min: 5, title: "Mạng nhện khổng lồ", sub: "Trang web và liên kết", sec: "6.1", pages: [
      { t: "read", title: "Thông tin trên Internet được tổ chức thế nào?", fig: FIG.cards([["📄", "Trang web", "một trang siêu văn bản có địa chỉ riêng"], ["🔗", "Liên kết", "trỏ đến trang khác hoặc vị trí khác"], ["🏠", "Trang chủ", "trang mở ra đầu tiên của website"], ["🌐", "Website", "tập hợp các trang web liên quan"]], 4),
        html: "<p>Các trang thông tin được nối với nhau tạo thành một mạng giống như <b>mạng nhện</b> khổng lồ bao trùm cả thế giới. Vì thế nó được gọi là <b>World Wide Web</b> hay <b>mạng thông tin toàn cầu</b>.</p><p>Sách được tổ chức theo trang, chương, mục lục. Còn trên Internet, các trang <b>siêu văn bản</b> kết nối với nhau bởi các <b>liên kết</b>.</p>", tip: "Em có biết? “web” có nguồn gốc từ spider-web, nghĩa là mạng nhện trong tiếng Anh." },
      Q("Trang siêu văn bản là", ["trang văn bản đặc biệt tích hợp nhiều dạng dữ liệu và chứa các liên kết.", "trang văn bản thông thường không chứa liên kết.", "trang có nhiều dạng dữ liệu nhưng không chứa liên kết.", "trang giấy trong sách giáo khoa."], "Câu hỏi SGK trang 28, đáp án B."),
      Q("Thông tin trên Internet được tổ chức", ["thành các siêu văn bản kết nối với nhau bởi các liên kết.", "tương tự như thông tin trong cuốn sách.", "thành từng văn bản rời rạc.", "một cách tuỳ ý."], "Câu luyện tập SGK trang 31.")
    ]},
    { id: "c2", emoji: "🏠", min: 5, title: "Website và địa chỉ", sub: "Trang chủ, địa chỉ website", sec: "6.1", pages: [
      { t: "read", title: "Mỗi website có một địa chỉ", fig: FIG.trace(["Địa chỉ", "Là gì"], [["http://thieunien.vn", "website báo Thiếu niên Tiền phong"], ["https://vi.wikipedia.org", "trang chủ Bách khoa toàn thư mở tiếng Việt"], ["https://vi.wikipedia.org/wiki/Internet", "trang web về Internet trong website đó"]]),
        html: "<ul><li>Mỗi website do một người hoặc một tổ chức quản lí.</li><li><b>Trang chủ</b> (homepage) là trang được mở ra đầu tiên khi truy cập website. Địa chỉ của trang chủ chính là <b>địa chỉ của website</b>.</li><li>Hệ thống các website trên Internet tạo thành <b>mạng thông tin toàn cầu</b> (WWW).</li></ul>", tip: "Địa chỉ trang web giống như địa chỉ nhà em: mỗi nhà một địa chỉ riêng." },
      Q("Website là", ["tập hợp các trang web liên quan được truy cập qua một địa chỉ.", "một trình duyệt web.", "một máy tìm kiếm.", "một chiếc máy tính."], "Định nghĩa website."),
      Q("Địa chỉ của website chính là địa chỉ của", ["trang chủ.", "trang cuối cùng.", "trình duyệt.", "người quản lí."], "SGK: địa chỉ của trang chủ là địa chỉ của website.")
    ]},
    { id: "c3", emoji: "🧭", min: 5, title: "Trình duyệt web", sub: "Chrome, Firefox, Safari…", sec: "6.2", pages: [
      { t: "read", title: "Phần mềm để vào web", fig: FIG.cards([["🟡", "Google Chrome", ""], ["🦊", "Mozilla Firefox", ""], ["🧭", "Safari", "có trên iPad của em"], ["🐸", "Cốc Cốc", "trình duyệt của Việt Nam"], ["🌀", "Microsoft Edge", ""]], 5),
        html: "<ul><li>Muốn truy cập website phải dùng phần mềm ứng dụng gọi là <b>trình duyệt</b> (web browser).</li><li>Các trình duyệt có chức năng chính và cách sử dụng tương tự nhau. Một máy tính có thể cài nhiều trình duyệt.</li><li>Để truy cập một trang web, nhập địa chỉ trang đó vào <b>thanh địa chỉ</b> của trình duyệt.</li></ul>", tip: "Em đang dùng app này trong Safari trên iPad đấy!" },
      { t: "read", title: "Duyệt web", fig: FIG.chain([["⌨️", "Nhập địa chỉ, nhấn Enter"], ["📄", "Trang web hiện ra"], ["👆", "Nháy vào liên kết (con trỏ thành bàn tay)"], ["📄", "Chuyển tới trang khác"]]),
        html: "<p>Nháy chuột vào liên kết để chuyển tới trang web khác. Hoạt động di chuyển theo các liên kết gọi là <b>duyệt web</b>.</p><div class=\"keybox\">📌 Trình duyệt là phần mềm giúp truy cập các trang web. Người dùng theo các liên kết để khai thác thông tin.</div>", tip: "Các nút trên trình duyệt: Quay về trang trước, Đến trang tiếp theo, Quay về trang chủ." },
      Q("Phần mềm nào sau đây là trình duyệt web?", ["Mozilla Firefox.", "Microsoft Word.", "Paint.", "Máy in."], "Firefox là trình duyệt."),
      Q("Để truy cập một trang web, em cần", ["nhập địa chỉ trang web vào thanh địa chỉ của trình duyệt.", "bật máy in.", "mở phần mềm soạn thảo văn bản.", "tắt kết nối Internet."], "Nhập địa chỉ rồi nhấn Enter.")
    ]},
    { id: "c4", emoji: "🔎", min: 5, title: "Thực hành khai thác trang web", sub: "Bách khoa, thời tiết, thời sự", sec: "6.2", pages: [
      { t: "read", title: "Các trang web hay dùng", fig: FIG.cards([["📖", "vi.wikipedia.org", "tra cứu kiến thức"], ["⛅", "khituongvietnam.gov.vn", "xem tin thời tiết"], ["📺", "vtvgo.vn", "xem bản tin thời sự"], ["📰", "hoahoctro.tienphong.vn", "báo dành cho học trò"]], 4),
        html: "<p>Hướng dẫn: nháy đúp biểu tượng trình duyệt → nhập địa chỉ → nhấn <b>Enter</b>. Trên trang, tìm tên và biểu tượng của trang, các mục chính, ô tìm kiếm,…</p><p>Lưu ý: em có thể lưu địa chỉ trang vào thanh <b>Bookmark</b> (nút ngôi sao ☆) để lần sau mở lại nhanh.</p>", tip: "Nhờ bố mẹ cùng mở thử một trang trên iPad nhé." },
      Q("Muốn lưu địa chỉ trang web để lần sau mở lại nhanh, em dùng", ["thanh Bookmark (dấu trang).", "nút Quay về trang trước.", "phím Delete.", "máy in."], "Lưu vào Bookmark."),
      Q("Ghép đúng: “Để truy cập các trang web ta cần…”", ["sử dụng trình duyệt web.", "các trang web liên quan.", "liên kết trỏ đến đó.", "website trên Internet."], "Câu ghép đôi SGK trang 31.")
    ]}
  ],
  questions: [
    { sec: "6.1", q: "WWW là viết tắt của", opts: ["World Wide Web.", "World Wide Wifi.", "Web Wide World.", "Window Web Word."], ans: 0, ex: "World Wide Web – mạng thông tin toàn cầu." },
    { sec: "6.1", q: "“Web” có nguồn gốc từ spider-web, nghĩa là", opts: ["mạng nhện.", "con nhện.", "trang giấy.", "máy tính."], ans: 0, ex: "Em có biết? SGK trang 28." },
    { sec: "6.1", q: "Trang web được mở ra đầu tiên khi truy cập một website gọi là", opts: ["trang chủ.", "trang siêu văn bản cuối.", "liên kết.", "trình duyệt."], ans: 0, ex: "Trang chủ (homepage)." },
    { sec: "6.2", q: "Khi di chuyển con trỏ chuột vào liên kết, con trỏ thường chuyển thành hình", opts: ["bàn tay.", "đồng hồ cát.", "mũi tên hai chiều.", "dấu cộng."], ans: 0, ex: "SGK: hình bàn tay." },
    { sec: "6.2", q: "Hoạt động di chuyển theo các liên kết để xem trang web gọi là", opts: ["duyệt web.", "gửi thư.", "tải phần mềm.", "lưu trữ."], ans: 0, ex: "Duyệt web." },
    { sec: "6.2", q: "Một máy tính có thể cài bao nhiêu trình duyệt?", opts: ["Nhiều trình duyệt.", "Chỉ một trình duyệt.", "Không cài được trình duyệt nào.", "Đúng hai trình duyệt."], ans: 0, ex: "Có thể cài và dùng nhiều trình duyệt." },
    { sec: "6.1", q: "WWW là hệ thống các", opts: ["website trên Internet.", "máy in.", "trình duyệt.", "bàn phím."], ans: 0, ex: "Câu ghép đôi SGK trang 31." }
  ],
  facts: [["👨‍🔬", "World Wide Web được nhà khoa học Tim Berners-Lee phát minh năm 1989."], ["🐸", "Cốc Cốc là trình duyệt do người Việt Nam làm ra."], ["📚", "Wikipedia tiếng Việt có hơn một triệu bài viết, do rất nhiều người cùng viết."], ["🏠", "Trang web đầu tiên trên thế giới vẫn còn xem được đến ngày nay."]],
  game: { kind: "sort", title: "Trình duyệt hay địa chỉ web?", emoji: "🧭", sub: "Phân loại nhanh tên phần mềm và địa chỉ", rounds: [
    { groups: ["🧭 Trình duyệt web", "🌐 Địa chỉ trang web"], items: [["Google Chrome", 0], ["Mozilla Firefox", 0], ["Safari", 0], ["Microsoft Edge", 0], ["Cốc Cốc", 0], ["https://vi.wikipedia.org", 1], ["http://thieunien.vn", 1], ["vtvgo.vn", 1], ["khituongvietnam.gov.vn", 1], ["hoahoctro.tienphong.vn", 1]] },
    { groups: ["📄 Trang web", "🌐 Website", "🔗 Liên kết"], items: [["Một trang siêu văn bản có địa chỉ riêng", 0], ["Tập hợp các trang web liên quan", 1], ["Chữ trỏ đến trang web khác", 2], ["Trang Bách khoa về Internet", 0], ["Toàn bộ trang báo Thiếu niên Tiền phong", 1], ["Nháy vào thì chuyển trang", 2]] }] }
});

/* ======================= BÀI 7. TÌM KIẾM THÔNG TIN TRÊN INTERNET ======================= */
addLesson({
  id: 7, title: "Bài 7. Tìm kiếm thông tin trên Internet", emoji: "🔍", color: "#c9f0ff",
  numbers: [["1", "từ khoá đúng là chìa khoá"], ["2", "dấu ngoặc kép “ ” thu hẹp kết quả"], ["3", "dạng kết quả: văn bản, hình ảnh, video"], ["4", "máy tìm kiếm trong SGK"]],
  goals: ["Nêu công dụng của máy tìm kiếm", "Xác định từ khoá ứng với mục đích tìm kiếm", "Tìm kiếm và khai thác thông tin trên Internet"],
  sections: [
    { sec: "7.1", title: "Máy tìm kiếm và từ khoá", page: "SGK tr.32–33", points: [
      "<b>Máy tìm kiếm</b> (search engine) là website đặc biệt giúp tìm thông tin nhanh chóng, hiệu quả qua các <b>từ khoá</b>: google.com, bing.com, yahoo.com, coccoc.com,…",
      "Kết quả tìm kiếm là <b>danh sách các liên kết</b>. Liên kết có thể là văn bản, hình ảnh hoặc video.",
      "<b>Từ khoá</b> là từ hoặc cụm từ liên quan đến nội dung cần tìm. Chọn từ khoá phù hợp giúp tìm nhanh, chính xác.",
      "Đặt từ khoá trong <b>dấu ngoặc kép</b> “ ” để thu hẹp phạm vi tìm kiếm (ít kết quả hơn, sát hơn). Có thể dùng dấu cộng (+), dấu trừ (–) để thêm hoặc bớt từ khoá."
    ]},
    { sec: "7.2", title: "Thực hành tìm kiếm và khai thác", page: "SGK tr.34–35", points: [
      "Các bước: mở máy tìm kiếm → nhập từ khoá → nhấn <b>Enter</b> → chọn liên kết phù hợp.",
      "Có thể <b>lọc</b> kết quả theo Hình ảnh, Tin tức, Video.",
      "Sao chép văn bản: chọn nội dung, nhấn <b>Ctrl + C</b>, mở tệp văn bản, nhấn <b>Ctrl + V</b>. Lưu ảnh: nháy nút phải chuột vào ảnh → <b>Lưu hình ảnh thành…</b>",
      "Internet như xa lộ: cần tuân thủ pháp luật; hỏi ý kiến bố mẹ trước khi truy cập; không cung cấp thông tin cá nhân."
    ]}
  ],
  cards: [["Máy tìm kiếm là gì?", "Website đặc biệt giúp tìm thông tin qua từ khoá."], ["Kể tên 3 máy tìm kiếm", "google.com, bing.com, coccoc.com (yahoo.com)."], ["Kết quả tìm kiếm là gì?", "Danh sách các liên kết."], ["Từ khoá là gì?", "Từ, cụm từ liên quan đến nội dung cần tìm."], ["Muốn thu hẹp kết quả?", "Đặt từ khoá trong dấu ngoặc kép “ ”."], ["Sao chép, dán?", "Ctrl + C rồi Ctrl + V."]],
  stages: [
    { id: "c1", emoji: "🔍", min: 5, title: "Máy tìm kiếm", sub: "Tìm nhanh trong kho thông tin khổng lồ", sec: "7.1", pages: [
      { t: "read", title: "Nhớ vài câu hát, tìm được cả bài", fig: FIG.cards([["G", "google.com", ""], ["b", "bing.com", ""], ["y!", "yahoo.com", ""], ["🐸", "coccoc.com", ""]], 4),
        html: "<p>WWW là kho thông tin khổng lồ nhưng tìm kiếm trên đó lại rất nhanh. Chỉ cần nhớ vài câu trong bài hát, em sẽ tìm được cả bài hát và nhiều video.</p><div class=\"keybox\">📌 <b>Máy tìm kiếm</b> là một website đặc biệt, giúp người dùng tìm kiếm thông tin trên Internet nhanh chóng, hiệu quả thông qua các <b>từ khoá</b>.</div>", tip: "Cách dùng các máy tìm kiếm tương tự nhau." },
      Q("Máy tìm kiếm là", ["một website đặc biệt giúp tìm thông tin qua từ khoá.", "một chiếc máy tính rất to.", "một trình duyệt web.", "một hộp thư điện tử."], "Định nghĩa trong SGK."),
      { t: "read", title: "Kết quả tìm kiếm", fig: FIG.cards([["📝", "Văn bản", ""], ["🖼️", "Hình ảnh", ""], ["🎬", "Video", ""]], 3),
        html: "<p>Kết quả tìm kiếm là <b>danh sách các liên kết</b> trỏ đến các trang web có chứa từ khoá. Các liên kết có thể là văn bản, hình ảnh hoặc video.</p><p>Các trang liên quan nhất thường ở <b>đầu danh sách</b>. Em cần chọn lọc thông tin chính xác, phù hợp.</p>", tip: "Đọc kĩ vài kết quả đầu tiên trước khi nháy vào." },
      Q("Sử dụng máy tìm kiếm, em sẽ nhận được kết quả là", ["danh sách liên kết trỏ đến các trang web có chứa từ khoá.", "nội dung thông tin cần tìm trên một trang web.", "danh sách địa chỉ nhà.", "chỉ một bức ảnh."], "Câu hỏi SGK trang 33, đáp án A.")
    ]},
    { id: "c2", emoji: "🗝️", min: 5, title: "Chọn từ khoá", sub: "Từ khoá tốt, tìm nhanh", sec: "7.1", pages: [
      { t: "read", title: "Từ khoá là chìa khoá", fig: FIG.versus(["✅ Từ khoá tốt", ["cụ thể, đúng nội dung", "“cách trồng cây đậu”", "“lớp vỏ Trái Đất”"]], ["❌ Từ khoá chưa tốt", ["quá chung chung", "“cây”", "“Trái Đất”"]]),
        html: "<p><b>Từ khoá</b> là một từ hoặc cụm từ liên quan đến nội dung cần tìm kiếm do người sử dụng cung cấp. Chọn từ khoá phù hợp giúp tìm kiếm đạt hiệu quả.</p>", tip: "Hỏi: mình muốn tìm CÁI GÌ, VỀ VIỆC GÌ? Ghép lại thành từ khoá." },
      { t: "read", title: "Phép thuật dấu ngoặc kép", fig: FIG.trace(["Từ khoá", "Số kết quả (ví dụ SGK)"], [["vai trò của tầng ozon", "khoảng 52 900 kết quả"], ["“vai trò của tầng ozon”", "khoảng 1 510 kết quả"]]),
        html: "<p>Đặt từ khoá trong <b>dấu ngoặc kép</b> “ ” để thu hẹp phạm vi tìm kiếm: chỉ tìm các trang có đúng cả cụm từ đó.</p><p>Có thể dùng dấu cộng (+) hoặc trừ (–) để thêm hoặc bớt từ khoá.</p>", tip: "Ít kết quả hơn nhưng sát ý hơn!" },
      Q("Để tìm thông tin về lớp vỏ Trái Đất, từ khoá nào thu hẹp phạm vi tìm kiếm tốt nhất?", ["“lớp vỏ Trái Đất”", "Trái Đất", "Lớp vỏ Trái Đất", "“lớp vỏ” + “Trái Đất”"], "Câu luyện tập SGK trang 35."),
      Q("Điền vào chỗ trống: “Cần chọn … phù hợp.”", ["từ khoá", "liên kết", "trình duyệt", "máy in"], "Câu hỏi SGK trang 33.")
    ]},
    { id: "c3", emoji: "🧪", min: 5, title: "Thực hành tìm kiếm", sub: "Tầng ozon, lọc kết quả", sec: "7.2", pages: [
      { t: "read", title: "4 bước tìm kiếm", fig: FIG.chain([["🌐", "Mở google.com"], ["⌨️", "Nhập từ khoá"], ["⏎", "Nhấn Enter"], ["👆", "Chọn liên kết phù hợp"]]),
        html: "<p>Nhiệm vụ trong SGK: tìm thông tin và hình minh hoạ về vai trò của tầng ozon. Thử lần lượt từ khoá có và không có dấu ngoặc kép rồi so sánh.</p>", tip: "Nhờ bố mẹ cùng thử trên iPad nhé." },
      { t: "read", title: "Lọc kết quả", fig: FIG.cards([["📋", "Tất cả", ""], ["🖼️", "Hình ảnh", "lọc kết quả dạng hình ảnh"], ["📰", "Tin tức", "lọc kết quả là tin tức"], ["🎬", "Video", "lọc kết quả dạng video"]], 4),
        html: "<p>Dưới ô tìm kiếm có các nút để <b>lọc</b> kết quả. Muốn tìm ảnh minh hoạ thì nháy <b>Hình ảnh</b>.</p>", tip: "Đẹp nhất là kết hợp từ khoá tốt và bộ lọc phù hợp." },
      Q("Khi tìm kiếm bằng máy tìm kiếm, kết quả là danh sách liên kết dưới dạng", ["văn bản, hình ảnh, video.", "chỉ văn bản.", "chỉ hình ảnh.", "chỉ video."], "Câu luyện tập SGK trang 35, đáp án D.")
    ]},
    { id: "c4", emoji: "📋", min: 5, title: "Sao chép và an toàn", sub: "Ctrl + C, Ctrl + V và lưu ý khi tìm", sec: "7.2", pages: [
      { t: "read", title: "Lưu thông tin tìm được", fig: FIG.cards([["✂️", "Ctrl + C", "sao chép nội dung đã chọn"], ["📋", "Ctrl + V", "dán vào tệp văn bản"], ["🖱️", "Nháy phải vào ảnh", "chọn Lưu hình ảnh thành…"]], 3),
        html: "<p>Nháy vào liên kết dạng tin tức để xem nội dung, chọn phần cần sao chép, nhấn <b>Ctrl + C</b>, mở tệp văn bản và nhấn <b>Ctrl + V</b>.</p>", tip: "Trên iPad: chạm giữ để chọn, rồi chọn Sao chép / Dán." },
      { t: "read", title: "Internet là xa lộ thông tin", fig: FIG.versus(["✅ Nên", ["Tuân thủ quy định pháp luật", "Hỏi ý kiến bố mẹ trước khi truy cập", "Chọn lọc thông tin chính xác"]], ["❌ Không nên", ["Cung cấp thông tin cá nhân", "Mở trang có nội dung độc hại", "Tin ngay mọi điều đọc được"]]),
        html: "<p>Internet giống như đường cao tốc: dùng cần tuân thủ quy định. Trên Internet có thông tin bổ ích và cả thông tin độc hại.</p>", tip: "Gặp nội dung lạ, đáng sợ: dừng lại và báo bố mẹ ngay." },
      Q("Tổ hợp phím để dán nội dung đã sao chép là", ["Ctrl + V", "Ctrl + C", "Ctrl + P", "Ctrl + Z"], "Ctrl + C sao chép, Ctrl + V dán."),
      Q("Khi truy cập Internet, em KHÔNG nên", ["cung cấp thông tin cá nhân cho người lạ.", "hỏi ý kiến bố mẹ.", "chọn lọc thông tin chính xác.", "dùng từ khoá phù hợp."], "Không cung cấp thông tin cá nhân.")
    ]}
  ],
  questions: [
    { sec: "7.1", q: "Website nào sau đây là máy tìm kiếm?", opts: ["www.google.com", "vi.wikipedia.org", "thieunien.vn", "vtvgo.vn"], ans: 0, ex: "google.com là máy tìm kiếm." },
    { sec: "7.1", q: "Từ khoá là", opts: ["từ hoặc cụm từ liên quan đến nội dung cần tìm.", "mật khẩu của hộp thư.", "địa chỉ trang web.", "tên trình duyệt."], ans: 0, ex: "Định nghĩa từ khoá." },
    { sec: "7.1", q: "Dùng dấu ngoặc kép cho từ khoá thì số kết quả tìm kiếm thường", opts: ["ít hơn, sát nội dung hơn.", "nhiều hơn rất nhiều.", "không thay đổi.", "luôn bằng 0."], ans: 0, ex: "Ví dụ SGK: 52 900 → 1 510 kết quả." },
    { sec: "7.1", q: "Máy tìm kiếm giúp tìm thông tin dựa vào", opts: ["các từ khoá.", "màu sắc màn hình.", "tên máy tính.", "độ sáng màn hình."], ans: 0, ex: "Tìm kiếm dựa vào từ khoá." },
    { sec: "7.2", q: "Muốn xem kết quả tìm kiếm chỉ là hình ảnh, em nháy vào", opts: ["Hình ảnh.", "Tin tức.", "Video.", "Tất cả."], ans: 0, ex: "Lọc kết quả theo Hình ảnh." },
    { sec: "7.2", q: "Tổ hợp phím Ctrl + C dùng để", opts: ["sao chép nội dung đã chọn.", "dán nội dung.", "in trang web.", "đóng trình duyệt."], ans: 0, ex: "Ctrl + C: sao chép." },
    { sec: "7.2", q: "Để lưu một bức ảnh trên trang web về máy tính, em", opts: ["nháy nút phải chuột vào ảnh, chọn Lưu hình ảnh thành…", "nhấn Ctrl + V.", "nhấn phím Enter.", "tắt trình duyệt."], ans: 0, ex: "SGK trang 35." }
  ],
  facts: [["🔢", "Tên Google bắt nguồn từ “googol”: số 1 theo sau là 100 chữ số 0."], ["⚡", "Máy tìm kiếm trả lời hàng tỉ lượt tìm kiếm mỗi ngày, mỗi lượt chưa tới 1 giây."], ["🐸", "Cốc Cốc là máy tìm kiếm và trình duyệt do người Việt Nam phát triển."], ["🎤", "Em có thể tìm kiếm bằng giọng nói: nhấn biểu tượng micro trên ô tìm kiếm."]],
  game: { kind: "sort", title: "Thám tử tìm kiếm", emoji: "🕵️", sub: "Máy tìm kiếm nào? Nên hay không nên?", rounds: [
    { groups: ["🔍 Máy tìm kiếm", "🚫 Không phải"], items: [["google.com", 0], ["bing.com", 0], ["yahoo.com", 0], ["coccoc.com", 0], ["Microsoft Word", 1], ["Paint", 1], ["Máy in", 1], ["vi.wikipedia.org", 1]] },
    { groups: ["✅ Nên làm khi tìm kiếm", "❌ Không nên"], items: [["Dùng dấu ngoặc kép để thu hẹp", 0], ["Chọn từ khoá cụ thể", 0], ["Hỏi bố mẹ trước khi truy cập", 0], ["Chọn lọc thông tin chính xác", 0], ["Cho người lạ biết địa chỉ nhà", 1], ["Mở trang có nội dung độc hại", 1], ["Tin ngay mọi thứ đọc được", 1], ["Gõ từ khoá thật chung chung như “cây”", 1]] }] }
});

/* ======================= BÀI 8. THƯ ĐIỆN TỬ ======================= */
addLesson({
  id: 8, title: "Bài 8. Thư điện tử", emoji: "✉️", color: "#ffe0f0",
  numbers: [["1", "kí tự bắt buộc @"], ["3", "thành phần của địa chỉ thư"], ["5", "ưu điểm chính"], ["4", "nhược điểm cần cảnh giác"]],
  goals: ["Biết thư điện tử là gì, ưu điểm và nhược điểm", "Biết tài khoản, hộp thư, thành phần địa chỉ thư điện tử", "Biết cách đăng kí, đăng nhập, soạn, gửi, đăng xuất"],
  sections: [
    { sec: "8.1", title: "Thư điện tử, tài khoản thư điện tử", page: "SGK tr.36–37", points: [
      "<b>Thư điện tử</b> (email, e-mail) là thư được gửi và nhận bằng phương tiện điện tử trên mạng máy tính.",
      "<b>Dịch vụ thư điện tử</b> cung cấp các chức năng soạn, gửi, nhận, chuyển tiếp, lưu trữ và quản lí thư. Nhà cung cấp miễn phí: Google, Yahoo, Microsoft,…",
      "Đăng kí <b>tài khoản</b> → được cấp <b>hộp thư</b> với tên đăng nhập và mật khẩu, gắn với một địa chỉ thư.",
      "Địa chỉ có dạng: <b>&lt;tên đăng nhập&gt;@&lt;địa chỉ máy chủ thư điện tử&gt;</b>. Mỗi địa chỉ là <b>duy nhất</b> trên toàn cầu."
    ]},
    { sec: "8.2", title: "Ưu, nhược điểm và thực hành", page: "SGK tr.37–40", points: [
      "<b>Ưu điểm</b>: gửi nhận nhanh; gửi cùng lúc cho nhiều người; gửi kèm tệp; lưu trữ, tìm kiếm dễ; chi phí thấp, nhiều dịch vụ miễn phí.",
      "<b>Nhược điểm</b>: phải có kết nối mạng; có thể kèm virus; bị làm phiền bởi thư rác; bị lừa đảo bởi thư giả mạo.",
      "Thực hành: tạo tài khoản, đăng nhập, mở thư trong Hộp thư đến, <b>Soạn thư</b> (người nhận, chủ đề, nội dung, đính kèm) → <b>Gửi</b>, <b>Đăng xuất</b> khi dùng xong.",
      "Trẻ vị thành niên cần sự đồng ý, trợ giúp của phụ huynh khi đăng kí tài khoản."
    ]}
  ],
  cards: [["Thư điện tử là gì?", "Thư gửi, nhận bằng phương tiện điện tử trên mạng máy tính."], ["Dạng địa chỉ thư?", "<tên đăng nhập>@<địa chỉ máy chủ thư>."], ["Kí tự bắt buộc?", "@ (a còng)."], ["Mỗi địa chỉ thư có trùng không?", "Không, là duy nhất trên toàn cầu."], ["Vì sao phải đăng xuất?", "Tránh người khác sử dụng hộp thư."], ["Nhược điểm thư điện tử?", "Cần mạng, có thể có virus, thư rác, thư giả mạo."]],
  stages: [
    { id: "c1", emoji: "🕊️", min: 5, title: "Từ chim bồ câu đến email", sub: "Thư điện tử là gì?", sec: "8.1", pages: [
      { t: "read", title: "Ba cách gửi thư", fig: FIG.chain([["🕊️", "Chim bồ câu đưa thư"], ["📮", "Thư qua bưu điện"], ["📧", "Thư điện tử"]]),
        html: "<p>Để gửi thư qua bưu điện cần: giấy, phong bì, tem, địa chỉ người nhận, rồi bỏ vào hòm thư và chờ nhiều ngày.</p><div class=\"keybox\">📌 <b>Thư điện tử</b> (email hay e-mail) là thư được gửi và nhận bằng phương tiện điện tử trên mạng máy tính.</div><p><b>Dịch vụ thư điện tử</b> cung cấp chức năng soạn thảo, gửi, nhận, chuyển tiếp, lưu trữ và quản lí thư.</p>", tip: "Email là một dịch vụ trên Internet (Bài 5)." },
      Q("Thư điện tử là", ["thư được gửi và nhận bằng phương tiện điện tử trên mạng máy tính.", "thư viết tay gửi qua bưu điện.", "thư do chim bồ câu mang đi.", "một trang web tin tức."], "Định nghĩa trong SGK."),
      { t: "read", title: "Tài khoản và hộp thư", fig: FIG.cards([["🏢", "Nhà cung cấp", "Google, Yahoo, Microsoft…"], ["🪪", "Tài khoản", "tên đăng nhập + mật khẩu"], ["📥", "Hộp thư", "gắn với một địa chỉ thư"]], 3),
        html: "<p>Người dùng đăng kí với nhà cung cấp để mở <b>tài khoản thư điện tử</b>. Khi có tài khoản, người dùng được cấp một <b>hộp thư</b> trên máy chủ thư điện tử cùng tên đăng nhập và mật khẩu.</p>", tip: "Mật khẩu là bí mật, không cho người lạ biết." },
      Q("Để có hộp thư điện tử, người dùng cần", ["đăng kí tài khoản với nhà cung cấp dịch vụ thư điện tử.", "mua một chiếc máy in.", "cài thêm trình duyệt.", "ra bưu điện mua tem."], "Đăng kí tài khoản.")
    ]},
    { id: "c2", emoji: "📧", min: 5, title: "Địa chỉ thư điện tử", sub: "Tên đăng nhập @ máy chủ", sec: "8.1", pages: [
      { t: "read", title: "Mổ xẻ một địa chỉ thư", fig: FIG.cards([["👤", "haiha1704200", "tên đăng nhập – do người dùng chọn"], ["@", "@", "kí tự bắt buộc, đọc là “a còng”"], ["🖥️", "gmail.com", "địa chỉ máy chủ – do nhà cung cấp quy định"]], 3),
        html: "<div class=\"keybox\">📌 Địa chỉ thư điện tử có dạng: <b>&lt;tên đăng nhập&gt;@&lt;địa chỉ máy chủ thư điện tử&gt;</b></div><p>Mỗi địa chỉ thư điện tử là <b>duy nhất</b> trên toàn cầu. Mật khẩu do người dùng tự chọn khi đăng kí.</p>", tip: "Không có @ thì không phải địa chỉ thư!" },
      Q("Địa chỉ thư điện tử nào KHÔNG đúng?", ["minhtuan.gmail.com", "khoa123@gmail.com", "nmha@hnmu.edu.vn", "thuyk39@yahoo.com"], "Thiếu kí tự @ (câu hỏi SGK trang 37)."),
      Q("Trong địa chỉ an123@gmail.com, phần “an123” là", ["tên đăng nhập.", "địa chỉ máy chủ.", "mật khẩu.", "nhà cung cấp."], "Phần trước @ là tên đăng nhập.")
    ]},
    { id: "c3", emoji: "⚖️", min: 5, title: "Ưu điểm và nhược điểm", sub: "Nhanh, rẻ nhưng cẩn thận thư rác", sec: "8.2", pages: [
      { t: "read", title: "So với thư bưu điện", fig: FIG.versus(["✅ Ưu điểm", ["Gửi và nhận nhanh, kịp thời", "Gửi cùng lúc cho nhiều người", "Gửi kèm tệp: văn bản, âm thanh, hình ảnh", "Lưu trữ, tìm kiếm thư dễ dàng", "Chi phí thấp, nhiều dịch vụ miễn phí"]], ["⚠️ Nhược điểm", ["Phải kết nối mạng mới dùng được", "Có thể kèm theo virus máy tính", "Có thể bị làm phiền bởi thư rác", "Có thể bị lừa đảo bởi thư giả mạo"]]),
        html: "<p>Ưu điểm: chi phí thấp, tiết kiệm thời gian, thuận tiện,… Nhược điểm: phải sử dụng phương tiện có kết nối mạng, có thể gặp một số nguy cơ, phiền toái.</p>", tip: "Thư lạ hứa “trúng thưởng”, “quà miễn phí” → rất có thể là thư rác, thư lừa đảo!" },
      Q("Thư điện tử có hạn chế nào so với các hình thức gửi thư khác?", ["Phải phòng tránh virus, thư rác.", "Không đồng thời gửi được cho nhiều người.", "Thời gian gửi thư lâu.", "Chi phí thấp."], "Câu luyện tập SGK trang 40, đáp án C."),
      Q("Thư nào có thể là thư rác?", ["Quà tặng miễn phí, hãy nháy chuột nhanh.", "Danh sách học sinh thi học sinh giỏi môn Tin học.", "Ảnh tập thể lớp 6A ngày khai trường.", "Lịch học tuần sau của lớp."], "Câu vận dụng SGK trang 40.")
    ]},
    { id: "c4", emoji: "📮", min: 5, title: "Thực hành gửi thư", sub: "Đăng nhập, soạn, gửi, đăng xuất", sec: "8.2", pages: [
      { t: "read", title: "Tạo tài khoản và đăng nhập", fig: FIG.chain([["🌐", "Vào mail.google.com"], ["🆕", "Nháy Tạo tài khoản, điền thông tin"], ["🔑", "Đăng nhập: tên + mật khẩu"], ["📥", "Hộp thư đến hiện ra"]]),
        html: "<p>Theo quy định của Google, trẻ vị thành niên cần sự đồng ý, trợ giúp và quản lí của phụ huynh nếu muốn đăng kí tài khoản. Bạn cần ghi nhớ <b>tên đăng nhập</b> và <b>mật khẩu</b>.</p>", tip: "Nhờ bố mẹ giúp khi tạo tài khoản nhé." },
      { t: "read", title: "Soạn và gửi thư", fig: FIG.flow([["rect", "1. Nháy Soạn thư"], ["rect", "2. Nhập địa chỉ người nhận"], ["rect", "3. Nhập chủ đề (tiêu đề)"], ["rect", "4. Nhập nội dung, đính kèm tệp 📎"], ["rect", "5. Nháy Gửi"]]),
        html: "<p>Mở thư: nháy vào tên người gửi hoặc tiêu đề thư. Khi dùng xong, nháy <b>Đăng xuất</b> để tránh bị người khác sử dụng hộp thư.</p>", tip: "Đây cũng là một thuật toán (Bài 15) đó!" },
      Q("Vì sao cần đăng xuất khi không dùng hộp thư nữa?", ["Để tránh người khác sử dụng hộp thư của mình.", "Để thư gửi nhanh hơn.", "Để xoá hết thư.", "Để máy tính tắt."], "Lời nhắc trong SGK trang 39."),
      Q("Muốn gửi kèm một bức ảnh trong thư, em nháy nút", ["Đính kèm (hình kẹp giấy 📎).", "Đăng xuất.", "Xoá thư.", "Hộp thư đến."], "Nút đính kèm có hình kẹp giấy.")
    ]}
  ],
  questions: [
    { sec: "8.1", q: "Kí tự bắt buộc phải có trong địa chỉ thư điện tử là", opts: ["@", "#", "&", "%"], ans: 0, ex: "@ (a còng)." },
    { sec: "8.1", q: "Phần sau kí tự @ trong địa chỉ thư điện tử là", opts: ["địa chỉ máy chủ thư điện tử.", "tên đăng nhập.", "mật khẩu.", "tên người nhận."], ans: 0, ex: "<tên đăng nhập>@<địa chỉ máy chủ>." },
    { sec: "8.1", q: "Một người có thể mở được nhiều tài khoản thư điện tử không?", opts: ["Có thể.", "Không bao giờ.", "Chỉ khi ra bưu điện.", "Chỉ một tài khoản trên toàn thế giới."], ans: 0, ex: "Một người có thể có nhiều tài khoản (câu luyện tập SGK)." },
    { sec: "8.2", q: "Ưu điểm của thư điện tử là", opts: ["gửi và nhận nhanh, gửi cho nhiều người cùng lúc.", "không cần kết nối mạng.", "không bao giờ có virus.", "không có thư rác."], ans: 0, ex: "Nhanh, kịp thời, gửi nhiều người." },
    { sec: "8.2", q: "Khi tạo tài khoản thư điện tử, em KHÔNG cần khai báo", opts: ["địa chỉ nhà.", "họ và tên.", "ngày sinh.", "mật khẩu."], ans: 0, ex: "Câu luyện tập SGK trang 40." },
    { sec: "8.2", q: "Thư có tiêu đề “Bạn đã trúng một chuyến đi miễn phí đến Mĩ” có thể là", opts: ["thư rác hoặc thư lừa đảo.", "thư của cô giáo.", "thư chúc mừng sinh nhật.", "thư từ bố mẹ."], ans: 0, ex: "Hứa hẹn quà, trúng thưởng thường là thư rác." },
    { sec: "8.1", q: "Nhà cung cấp dịch vụ thư điện tử miễn phí là", opts: ["Google, Yahoo, Microsoft.", "VNPT, Viettel, FPT.", "Chrome, Firefox, Safari.", "Word, Paint, Scratch."], ans: 0, ex: "Google (Gmail), Yahoo, Microsoft (Outlook)." }
  ],
  facts: [["📨", "Bức thư điện tử đầu tiên được gửi năm 1971 bởi kĩ sư Ray Tomlinson. Ông cũng là người chọn kí tự @."], ["🌍", "Mỗi ngày trên thế giới có hơn 300 tỉ thư điện tử được gửi đi."], ["🗑️", "Rất nhiều thư trên thế giới là thư rác. Hộp thư có bộ lọc tự động chuyển chúng vào mục Thư rác."], ["🐌", "Thư qua bưu điện đôi khi được gọi đùa là “thư ốc sên” vì đi chậm hơn email rất nhiều."]],
  game: { kind: "sort", title: "Người đưa thư thông thái", emoji: "📬", sub: "Địa chỉ đúng hay sai? Thư rác hay thư thật?", rounds: [
    { groups: ["✅ Địa chỉ đúng", "❌ Địa chỉ sai"], items: [["khoa123@gmail.com", 0], ["nmha@hnmu.edu.vn", 0], ["thuyk39@yahoo.com", 0], ["bongxinh@outlook.com", 0], ["minhtuan.gmail.com", 1], ["an@@gmail.com", 1], ["binh gmail.com", 1], ["@yahoo.com", 1]] },
    { groups: ["📩 Thư bình thường", "🗑️ Thư rác"], items: [["Danh sách học sinh thi HSG Tin học", 0], ["Ảnh tập thể lớp 6A ngày khai trường", 0], ["Thư hỏi thăm của bạn cũ", 0], ["Cơ hội đầu tư kiếm nhiều tiền", 1], ["Quà tặng miễn phí, hãy nháy chuột nhanh", 1], ["Bạn đã trúng chuyến đi miễn phí đến Mĩ", 1], ["Khuyến mãi, ưu đãi giá rẻ cho bạn", 1]] }] }
});

/* ======================= BÀI 9. AN TOÀN THÔNG TIN TRÊN INTERNET ======================= */
addLesson({
  id: 9, title: "Bài 9. An toàn thông tin trên Internet", emoji: "🛡️", color: "#e0f0ff",
  numbers: [["5", "tác hại, nguy cơ khi dùng Internet"], ["5", "quy tắc an toàn"], ["6", "biện pháp bảo vệ thông tin"], ["4", "loại kí tự trong mật khẩu mạnh"]],
  goals: ["Biết tác hại, nguy cơ khi dùng Internet và cách phòng tránh", "Thuộc 5 quy tắc an toàn khi dùng Internet", "Biết bảo vệ thông tin, tài khoản cá nhân và nhận diện lừa đảo"],
  sections: [
    { sec: "9.1", title: "Tác hại và nguy cơ khi sử dụng Internet", page: "SGK tr.42–43", points: [
      "<b>Thông tin cá nhân bị lộ hoặc bị đánh cắp</b>: kẻ xấu dùng để bôi nhọ, dụ dỗ, lừa đảo, tống tiền.",
      "<b>Máy tính bị nhiễm virus hay mã độc</b>: dữ liệu bị mất hoặc sai lệch.",
      "<b>Bị lừa đảo, dụ dỗ, đe doạ, bắt nạt trên mạng</b>.",
      "<b>Tiếp nhận thông tin không chính xác</b>: nhiều thông tin chưa được kiểm duyệt.",
      "<b>Nghiện Internet, nghiện trò chơi trên mạng</b>: ảnh hưởng tâm lí, sức khoẻ, học tập."
    ]},
    { sec: "9.2", title: "Quy tắc an toàn và bảo vệ thông tin", page: "SGK tr.44–46", points: [
      "5 quy tắc: <b>Giữ an toàn – Không gặp gỡ – Đừng chấp nhận – Kiểm tra độ tin cậy – Hãy nói ra</b>.",
      "Cài và cập nhật phần mềm chống virus; đặt <b>mật khẩu mạnh</b> (dài, chữ hoa, chữ thường, chữ số, kí tự đặc biệt) và bảo vệ mật khẩu.",
      "<b>Đăng xuất</b> tài khoản khi dùng xong; tránh dùng mạng công cộng.",
      "Không mở liên kết lạ, thư và tệp đính kèm từ người không quen; không kết bạn, nhắn tin với người lạ.",
      "Chỉ chia sẻ thông tin cá nhân cho người mình biết rõ và tin tưởng; không lan truyền tin giả làm tổn thương người khác."
    ]}
  ],
  cards: [["Kể 5 tác hại, nguy cơ?", "Lộ thông tin; virus, mã độc; lừa đảo, bắt nạt; thông tin sai; nghiện Internet."], ["5 quy tắc an toàn?", "Giữ an toàn, Không gặp gỡ, Đừng chấp nhận, Kiểm tra độ tin cậy, Hãy nói ra."], ["Mật khẩu mạnh gồm?", "Đủ dài, có chữ hoa, chữ thường, chữ số, kí tự đặc biệt."], ["Bị bắt nạt trên mạng thì?", "Hãy nói ra với thầy cô, bố mẹ, người lớn tin cậy."], ["Thư lạ có tệp đính kèm?", "Không mở, xoá đi hoặc báo người lớn."], ["Người quen trên mạng xin địa chỉ nhà?", "Không cho, báo bố mẹ hoặc thầy cô."]],
  stages: [
    { id: "c1", emoji: "🦠", min: 5, title: "Chuyện của bạn Minh", sub: "Tác hại và nguy cơ", sec: "9.1", pages: [
      { t: "read", title: "Máy tính của Minh bị “ốm”", fig: FIG.chain([["🎮", "Tải trò chơi lạ trên mạng"], ["⚠️", "Bỏ qua cảnh báo khi cài"], ["🦠", "Máy nhiễm virus, mã độc"], ["😢", "Mất hết ảnh dã ngoại"]]),
        html: "<p>Minh tải một trò chơi trên mạng, vì háo hức nên bỏ qua cảnh báo của phần mềm chống virus. Máy khởi động lại rồi bị treo, các tệp ảnh bị mất.</p><div class=\"keybox\">📌 Internet là công cụ tuyệt vời nếu biết cách dùng, nhưng cũng có <b>tác hại và nguy cơ</b>.</div>", tip: "Đừng bỏ qua cảnh báo của phần mềm chống virus!" },
      { t: "read", title: "5 tác hại, nguy cơ", fig: FIG.cards([["🕵️", "Lộ thông tin cá nhân", "bị kẻ xấu đánh cắp, lợi dụng"], ["🦠", "Virus, mã độc", "dữ liệu mất, sai lệch"], ["😠", "Lừa đảo, bắt nạt", "dụ dỗ, đe doạ trên mạng"], ["📰", "Thông tin sai", "chưa được kiểm duyệt"], ["🎮", "Nghiện Internet", "hại sức khoẻ, học tập"]], 3),
        html: "<p>Kẻ xấu có thể dùng thông tin bị lộ để bôi nhọ danh dự, dụ dỗ, lừa đảo, tống tiền. Nhiều bạn trẻ chơi trò chơi trên mạng quá nhiều dẫn đến căng thẳng, lo lắng, sa sút học tập.</p>", tip: "Mẹo nhớ: “Lộ – Độc – Lừa – Sai – Nghiện”." },
      Q("Khi dùng Internet, điều nào KHÔNG phải là nguy cơ?", ["Tìm được tư liệu làm bài tập về nhà.", "Máy tính bị nhiễm virus.", "Thông tin cá nhân bị đánh cắp.", "Bị lừa đảo trên mạng."], "Tìm tư liệu học tập là việc có ích."),
      Q("Việc làm nào được khuyến khích khi dùng Internet?", ["Vào trang web tìm kiếm để tìm tư liệu làm bài tập.", "Mở thư điện tử do người lạ gửi.", "Tải phần mềm miễn phí không có kiểm duyệt.", "Liên tục vào mạng xã hội để cập nhật."], "Câu hỏi SGK trang 43, đáp án D.")
    ]},
    { id: "c2", emoji: "✋", min: 5, title: "5 quy tắc an toàn", sub: "Giữ – Không – Đừng – Kiểm – Nói", sec: "9.2", pages: [
      { t: "read", title: "Năm ngón tay an toàn", fig: FIG.cards([["🔒", "GIỮ AN TOÀN", "không tiết lộ thông tin cá nhân cho người lạ"], ["🚷", "KHÔNG GẶP GỠ", "người chỉ quen qua mạng"], ["🙅", "ĐỪNG CHẤP NHẬN", "thư, lời mời của người không biết"], ["🔎", "KIỂM TRA ĐỘ TIN CẬY", "nguồn tin có uy tín, hỏi người lớn"], ["🗣️", "HÃY NÓI RA", "khi bị bắt nạt, đe doạ, lừa đảo"]], 3),
        html: "<div class=\"keybox\">🎵 Thông tin phải giữ <b>AN TOÀN</b><br>Chớ nên <b>GẶP GỠ</b> bạn vừa mới quen<br>Không <b>CHẤP NHẬN</b>, chớ có quên<br>Tăng độ <b>TIN CẬY</b>, điều nên giữ gìn<br><b>NÓI RA</b> với người bạn tin<br>Năm quy tắc đó nhớ in vào lòng.</div>", tip: "Mỗi ngón tay trên bàn tay là một quy tắc." },
      Q("Khi bị bắt nạt trên mạng, em nên", ["nói ra với thầy cô, bố mẹ hoặc người lớn tin cậy.", "giữ kín, không cho ai biết.", "bắt nạt lại người đó.", "gửi thêm thông tin cá nhân cho họ."], "Quy tắc HÃY NÓI RA."),
      Q("Một bạn quen trên mạng hẹn gặp riêng em. Em nên", ["không đi; nếu cần gặp phải có người lớn trong gia đình đi cùng.", "đi ngay một mình.", "gửi địa chỉ nhà cho bạn.", "giấu bố mẹ."], "Quy tắc KHÔNG GẶP GỠ.")
    ]},
    { id: "c3", emoji: "🔐", min: 5, title: "Bảo vệ tài khoản", sub: "Mật khẩu mạnh, nhớ đăng xuất", sec: "9.2", pages: [
      { t: "read", title: "Mật khẩu mạnh hay yếu?", fig: FIG.versus(["😟 Mật khẩu yếu", ["123456", "matkhau", "Tên mình: minh2012", "Ngày sinh: 17042012"]], ["💪 Mật khẩu mạnh", ["Đủ dài (từ 8 kí tự)", "Có CHỮ HOA và chữ thường", "Có chữ số 0–9", "Có kí tự đặc biệt: ! @ # $", "Ví dụ: B0ng#Meo!2024"]]),
        html: "<p>Mật khẩu mạnh khó bị phát hiện bởi các chương trình máy tính hay bị người khác đoán biết. Bảo vệ mật khẩu khi nhập, tránh bị người khác nhìn thấy.</p>", tip: "Không đưa mật khẩu cho bạn bè, kể cả bạn thân." },
      { t: "read", title: "Bạn Minh quên đăng xuất", fig: FIG.chain([["🏫", "Minh dùng máy ở phòng máy"], ["🚪", "Quên đăng xuất thư điện tử"], ["😈", "Người khác dùng tài khoản gửi thư xấu"], ["😱", "Minh bị hiểu lầm"]]),
        html: "<p>Thông tin cá nhân, tập thể có thể bị lợi dụng hoặc gặp nguy hiểm nếu thông tin bị rơi vào tay kẻ xấu. Em cần biết bảo vệ thông tin, nếu cần thiết em có thể yêu cầu pháp luật can thiệp.</p><p>Nhờ người lớn cài chương trình diệt virus. Tránh dùng mạng công cộng vì thường bảo mật không tốt.</p>", tip: "Dùng xong là ĐĂNG XUẤT!" },
      Q("Mật khẩu nào mạnh nhất?", ["Tr@ng#Xanh2024", "123456", "matkhau", "minh"], "Dài, có chữ hoa, chữ thường, số và kí tự đặc biệt."),
      Q("Lời khuyên nào SAI khi muốn bảo vệ máy tính?", ["Chẳng cần làm gì vì máy đã có sẵn thiết bị bảo vệ.", "Đừng mở thư và tệp đính kèm từ người không quen.", "Luôn nhớ đăng xuất khi dùng xong.", "Cài phần mềm diệt virus và cập nhật thường xuyên."], "Câu hỏi SGK trang 46, đáp án C.")
    ]},
    { id: "c4", emoji: "🎣", min: 5, title: "Nhận diện lừa đảo", sub: "Chia sẻ thông tin an toàn", sec: "9.2", pages: [
      { t: "read", title: "Kẻ lừa đảo “câu cá” thế nào?", fig: FIG.cards([["📧", "Thư điện tử giả mạo", "“Bạn trúng thưởng, nhấn vào đây!”"], ["💬", "Tin nhắn lạ", "“Gửi mình mật khẩu để nhận quà”"], ["🤝", "Lời mời kết bạn", "người lạ làm quen, xin số điện thoại"], ["🎁", "Câu lạc bộ lạ", "mời tham gia, xin thông tin cá nhân"]], 2),
        html: "<p>Kẻ lừa đảo thường dùng thư điện tử, tin nhắn giả mạo, yêu cầu kết bạn hoặc mời tham gia câu lạc bộ để dụ dỗ em chia sẻ thông tin cá nhân, đánh cắp tài khoản và mật khẩu.</p><div class=\"keybox\">📌 Thông tin cá nhân <b>chỉ nên chia sẻ cho người mình biết rõ và tin tưởng</b>, trong các trường hợp cần thiết.</div>", tip: "Internet có tính ẩn danh: không biết chắc ai đứng sau tài khoản." },
      { t: "read", title: "Chia sẻ thông tin có trách nhiệm", fig: FIG.versus(["✅ Nên", ["Kiểm tra nguồn tin từ cơ quan, tổ chức chính thống", "Gọi điện hoặc gặp trực tiếp để xác minh", "Chặn tài khoản kẻ xấu, báo người lớn"]], ["❌ Không nên", ["Chia sẻ tin từ nguồn không tin tưởng", "Lan truyền tin giả, tin làm tổn thương người khác", "Đăng thông tin xấu về bạn lên mạng"]]),
        html: "<p>Thông tin trên mạng đến từ nhiều nguồn khác nhau, không có ai kiểm chứng. Em cần tiếp nhận thông tin có chọn lọc.</p>", tip: "Trước khi bấm “Chia sẻ”: Tin này đúng không? Có làm ai buồn không?" },
      Q("Bạn quen trên mạng xin số điện thoại và địa chỉ nhà để gặp nói chuyện. Em nên", ["không cho, và kể với bố mẹ hoặc thầy cô.", "cho ngay vì đã quen.", "cho số điện thoại nhưng không cho địa chỉ.", "hẹn gặp một mình."], "Hoạt động 4 SGK trang 45."),
      Q("Một bạn gửi em thông tin không tốt về bạn cùng lớp. Em nên", ["không đăng lên mạng, không lan truyền.", "đăng lên để mọi người cùng biết.", "gửi cho cả lớp.", "thêm bình luận chê bai."], "Không lan truyền tin làm tổn thương người khác.")
    ]}
  ],
  questions: [
    { sec: "9.1", q: "Tình huống nào là rủi ro khi sử dụng Internet?", opts: ["Thông tin cá nhân hoặc tập thể bị đánh cắp.", "Hoàn thành khoá học ngoại ngữ trực tuyến.", "Tìm được bài hát yêu thích.", "Gọi video cho ông bà."], ans: 0, ex: "Luyện tập SGK trang 46." },
    { sec: "9.1", q: "Việc làm nào có thể khiến em gặp nguy cơ bị hại?", opts: ["Mở liên kết trong thư không rõ nguồn gốc.", "Định kì thay đổi mật khẩu.", "Kể với thầy cô khi bị đe doạ.", "Cài phần mềm diệt virus."], ans: 0, ex: "Liên kết lạ có thể chứa mã độc, lừa đảo." },
    { sec: "9.1", q: "Chơi trò chơi trên mạng quá nhiều có thể dẫn đến", opts: ["nghiện, ảnh hưởng sức khoẻ và học tập.", "học giỏi hơn.", "máy tính chạy nhanh hơn.", "không có tác hại gì."], ans: 0, ex: "Nghiện Internet, nghiện trò chơi trên mạng." },
    { sec: "9.2", q: "Quy tắc “Kiểm tra độ tin cậy” nghĩa là", opts: ["chỉ tin thông tin từ nguồn có kiểm duyệt, uy tín, hỏi người lớn khi cần.", "tin mọi thông tin trên mạng.", "kiểm tra máy tính có bật không.", "đếm số người thích bài viết."], ans: 0, ex: "Một trong 5 quy tắc an toàn." },
    { sec: "9.2", q: "Vì sao nên tránh dùng mạng công cộng?", opts: ["Vì các mạng này thường bảo mật không tốt.", "Vì mạng công cộng luôn chậm.", "Vì mạng công cộng phải trả tiền.", "Vì mạng công cộng không có trang web."], ans: 0, ex: "SGK trang 45." },
    { sec: "9.2", q: "Nhận được thư lạ có tệp đính kèm, em nên", opts: ["không mở tệp, báo người lớn hoặc xoá thư.", "mở ngay xem có gì.", "chuyển tiếp cho bạn bè.", "trả lời kèm mật khẩu."], ans: 0, ex: "Tệp lạ có thể chứa virus." },
    { sec: "9.2", q: "Mật khẩu mạnh KHÔNG cần có đặc điểm nào?", opts: ["Là tên của mình để dễ nhớ.", "Đủ dài.", "Có chữ hoa và chữ thường.", "Có chữ số và kí tự đặc biệt."], ans: 0, ex: "Tên mình rất dễ bị đoán." }
  ],
  facts: [["🗓️", "Ngày Internet An toàn (Safer Internet Day) được tổ chức hằng năm vào tháng 2 trên khắp thế giới."], ["🔑", "“123456” nhiều năm liền là mật khẩu phổ biến nhất thế giới, và cũng là mật khẩu bị đoán ra nhanh nhất!"], ["🎣", "Lừa đảo qua thư giả mạo tiếng Anh gọi là “phishing”, đọc giống “fishing” (câu cá)."], ["🦠", "Virus máy tính được gọi như vậy vì nó tự sao chép và lây lan giống virus gây bệnh."]],
  game: { kind: "sort", title: "Siêu anh hùng an toàn mạng", emoji: "🦸", sub: "Nên hay không nên? Mật khẩu mạnh hay yếu?", rounds: [
    { groups: ["✅ Nên làm", "❌ Không nên"], items: [["Đăng xuất khi dùng xong", 0], ["Kể với bố mẹ khi bị đe doạ", 0], ["Cập nhật phần mềm diệt virus", 0], ["Kiểm tra nguồn tin trước khi chia sẻ", 0], ["Mở tệp đính kèm của người lạ", 1], ["Hẹn gặp người chỉ quen qua mạng", 1], ["Cho bạn mới quen mật khẩu", 1], ["Lan truyền tin đồn về bạn cùng lớp", 1]] },
    { groups: ["💪 Mật khẩu mạnh", "😟 Mật khẩu yếu"], items: [["B0ng#Meo!2024", 0], ["Tr@ng_Xanh99", 0], ["Ca$Heo7Bien", 0], ["123456", 1], ["matkhau", 1], ["minh2012", 1], ["aaaaaa", 1]] },
    { groups: ["🎣 Lừa đảo", "📩 Bình thường"], items: [["Bạn trúng iPhone, nhấn vào đây!", 0], ["Gửi mật khẩu để nhận quà", 0], ["Nạp thẻ để nhận vật phẩm miễn phí", 0], ["Cô giáo gửi lịch kiểm tra", 1], ["Mẹ nhắn: chiều mẹ đón con", 1], ["Thông báo họp lớp của nhà trường", 1]] }] }
});

/* ---------- hình minh hoạ thêm cho Chủ đề 5, 6 ---------- */
const FIG2 = {
  /* sơ đồ tư duy: center, [[nhánh, màu, [ý con]], ...] – nửa đầu bên trái, nửa sau bên phải */
  mind(center, branches) {
    const half = Math.ceil(branches.length / 2);
    const br = b => `<div class="mb" style="--c:${b[1]}"><div class="mh">${b[0]}</div>${b[2] && b[2].length ? `<ul>${b[2].map(x => `<li>${x}</li>`).join("")}</ul>` : ""}</div>`;
    return `<div class="fig-mind"><div class="mside L">${branches.slice(0, half).map(br).join("")}</div><div class="mcenter"><span>${center}</span></div><div class="mside R">${branches.slice(half).map(br).join("")}</div></div>`;
  },
  /* trang văn bản thu nhỏ */
  page(o) {
    const al = a => `text-align:${a || "left"}`;
    return `<div class="fig-page ${o.land ? "land" : ""}">${o.title ? `<div class="pt" style="${al(o.ta)}">${o.title}</div>` : ""}${o.img ? `<div style="${al(o.ia || "center")};font-size:34px">${o.img}</div>` : ""}${(o.body || []).map(p => `<p style="${al(o.ba)}">${p}</p>`).join("")}${o.sign ? `<div class="ps" style="${al(o.sa)}">${o.sign}</div>` : ""}${o.note ? `<div class="pn">${o.note}</div>` : ""}</div>`;
  },
  /* khối lệnh kiểu Scratch: [[loại, nội dung, thụt lề], ...] */
  scratch(blocks) {
    return `<div class="fig-scratch">${blocks.map(b => `<div class="sb ${b[0]}" style="margin-left:${(b[2] || 0) * 22}px">${b[1]}</div>`).join("")}</div>`;
  },
  /* thanh công cụ: [["biểu tượng","tên","ghi chú"], ...] */
  ribbon(tab, items) {
    return `<div class="fig-ribbon"><div class="rt">${tab}</div><div class="ri">${items.map(i => `<div class="rb"><div class="e">${i[0]}</div><div class="h">${i[1]}</div>${i[2] ? `<div class="d">${i[2]}</div>` : ""}</div>`).join("")}</div></div>`;
  }
};

/* ======================= BÀI 10. SƠ ĐỒ TƯ DUY ======================= */
addLesson({
  id: 10, title: "Bài 10. Sơ đồ tư duy", emoji: "🧠", color: "#ffe9d6",
  numbers: [["1", "chủ đề chính ở giữa"], ["3", "thành phần: từ khoá, hình ảnh, đường nối"], ["1942", "năm sinh Tony Buzan"], ["4", "bước tạo sơ đồ tư duy"]],
  goals: ["Biết sơ đồ tư duy là gì, gồm những thành phần nào", "Nêu được lợi ích của sơ đồ tư duy", "Biết các bước tạo sơ đồ tư duy trên giấy và bằng phần mềm"],
  sections: [
    { sec: "10.1", title: "Sơ đồ tư duy và lợi ích", page: "SGK tr.48–49", points: [
      "<b>Sơ đồ tư duy</b> là phương pháp trình bày thông tin một cách trực quan bằng cách sử dụng <b>văn bản, hình ảnh và các đường nối</b>.",
      "Thông tin được chia thành <b>chủ đề chính</b>, <b>chủ đề nhánh</b> có mối quan hệ, liên kết với nhau.",
      "Người sáng tạo: <b>Tony Buzan</b> (sinh năm 1942, Luân Đôn, Anh).",
      "Lợi ích: nhìn thấy bức tranh tổng thể, dễ ghi nhớ, thúc đẩy tư duy, tăng khả năng sáng tạo, đơn giản dễ hiểu, tiết kiệm thời gian."
    ]},
    { sec: "10.2", title: "Cách tạo sơ đồ tư duy", page: "SGK tr.50–53", points: [
      "Bước 1: Viết <b>chủ đề chính</b> ở giữa tờ giấy, bao quanh bằng hình chữ nhật, elip…",
      "Bước 2: Từ chủ đề chính, vẽ các <b>chủ đề nhánh</b>.",
      "Bước 3: Phát triển thông tin chi tiết cho mỗi nhánh, dùng <b>từ khoá</b> hoặc <b>hình ảnh</b>.",
      "Bước 4: Thêm nhánh con khi cần, sơ đồ có thể mở rộng về mọi phía. Nên dùng <b>màu sắc</b> để kích thích não bộ.",
      "Phần mềm: MindMaple Lite, FreeMind, iMindMap, Mindmaple, Mind Manager… Giúp sửa chữa dễ, sắp xếp nhanh, chia sẻ qua Internet."
    ]}
  ],
  cards: [["Sơ đồ tư duy là gì?", "Cách trình bày thông tin trực quan bằng văn bản, hình ảnh, đường nối."], ["Ai sáng tạo ra sơ đồ tư duy?", "Tony Buzan (sinh 1942, Anh)."], ["Chủ đề chính đặt ở đâu?", "Ở giữa tờ giấy."], ["Chủ đề nhánh là gì?", "Chủ đề được triển khai từ chủ đề chính."], ["Vì sao nên dùng màu sắc?", "Màu sắc kích thích não bộ, dễ nhớ."], ["Ưu điểm của phần mềm sơ đồ tư duy?", "Dễ sửa, sắp xếp, thêm bớt; đẹp; chia sẻ nhanh qua mạng."]],
  stages: [
    { id: "c1", emoji: "🗺️", min: 5, title: "Bản đồ của bộ não", sub: "Sơ đồ tư duy là gì?", sec: "10.1", pages: [
      { t: "read", title: "Văn bản dài hay sơ đồ?", fig: FIG2.mind("Sơ đồ tư duy", [["Người sáng tạo", "#4aa3df", ["Tony Buzan", "Quốc tịch Anh", "Sinh năm 1942"]], ["Thành phần", "#e04f5f", ["Từ khoá", "Hình ảnh", "Đường nối"]], ["Lợi ích", "#f39c12", ["Nhìn thấy bức tranh tổng thể", "Dễ dàng ghi nhớ", "Thúc đẩy tư duy, sáng tạo", "Tiết kiệm thời gian"]], ["Làm gì?", "#27ae60", ["Ghi nhớ thông tin", "Tổ chức thông tin"]]]),
        html: "<p>Để ghi lại thông tin về một chủ đề, ta có thể liệt kê bằng văn bản, dùng bảng biểu, dùng sơ đồ,… Đoạn văn dài trong SGK được vẽ lại thành sơ đồ như trên: chỉ cần nhìn là thấy hết!</p><div class=\"keybox\">📌 <b>Sơ đồ tư duy</b> là phương pháp trình bày thông tin một cách trực quan bằng cách sử dụng <b>văn bản, hình ảnh và các đường nối</b>.</div>", tip: "Sơ đồ tư duy tận dụng tối đa khả năng ghi nhận hình ảnh của bộ não." },
      Q("Sơ đồ tư duy trình bày thông tin bằng", ["văn bản, hình ảnh và các đường nối.", "chỉ các con số.", "chỉ một đoạn văn dài.", "âm thanh."], "Ba thành phần của sơ đồ tư duy."),
      { t: "read", title: "Chủ đề chính và chủ đề nhánh", fig: FIG.cards([["🎯", "Chủ đề chính", "ở giữa, bao quát mọi nội dung"], ["🌿", "Chủ đề nhánh", "triển khai từ chủ đề chính"], ["🍃", "Ý chi tiết", "từ khoá, hình ảnh ở nhánh con"]], 3),
        html: "<p>Trong sơ đồ ở trang trước: chủ đề chính là <b>“Sơ đồ tư duy”</b>; các chủ đề nhánh là <b>Người sáng tạo, Thành phần, Lợi ích, Làm gì?</b>. Các ý chi tiết của nhánh “Thành phần” là: từ khoá, hình ảnh, đường nối.</p>", tip: "Giống cái cây: thân ở giữa, cành toả ra, lá ở đầu cành." },
      Q("Trong sơ đồ tư duy, chủ đề chính thường được đặt ở", ["giữa tờ giấy.", "góc dưới bên phải.", "cuối trang.", "ngoài tờ giấy."], "Viết chủ đề chính ở giữa tờ giấy.")
    ]},
    { id: "c2", emoji: "💡", min: 5, title: "Lợi ích của sơ đồ tư duy", sub: "Nhớ nhanh, nghĩ hay", sec: "10.1", pages: [
      { t: "read", title: "Vì sao học bằng sơ đồ tư duy?", fig: FIG.cards([["🖼️", "Bức tranh tổng thể", "nhìn một lần thấy hết"], ["🧠", "Dễ ghi nhớ", "nhớ bằng hình và màu"], ["💭", "Thúc đẩy tư duy", "nảy sinh ý tưởng mới"], ["🎨", "Tăng sáng tạo", "mỗi người vẽ một kiểu"], ["⏱️", "Tiết kiệm thời gian", "ôn bài nhanh"], ["😊", "Đơn giản, dễ hiểu", "ít chữ, nhiều ý"]], 3),
        html: "<p>Nhờ sơ đồ tư duy, người xem có được cái nhìn tổng thể về vấn đề, nhanh chóng và dễ dàng nắm bắt thông tin, do đó dễ dàng ghi nhớ và tiết kiệm thời gian.</p>", tip: "Em có thể vẽ sơ đồ tư duy cho bài Toán, Văn, Lịch sử, cả kế hoạch đi du lịch nữa!" },
      Q("Sơ đồ tư duy KHÔNG giúp chúng ta", ["giải các bài toán thay cho mình.", "ghi nhớ tốt hơn.", "sáng tạo hơn.", "nhìn thấy bức tranh tổng thể."], "Câu hỏi SGK trang 49, đáp án B là sai."),
      Q("Sơ đồ tư duy là", ["một công cụ tổ chức thông tin phù hợp với quá trình tư duy.", "một công cụ soạn thảo văn bản.", "một trò chơi điện tử.", "một loại máy tính."], "Câu hỏi SGK trang 49.")
    ]},
    { id: "c3", emoji: "✏️", min: 5, title: "Vẽ sơ đồ trên giấy", sub: "4 bước tạo sơ đồ tư duy", sec: "10.2", pages: [
      { t: "read", title: "4 bước vẽ sơ đồ tư duy", fig: FIG.chain([["🎯", "1. Viết chủ đề chính ở giữa"], ["🌿", "2. Vẽ các chủ đề nhánh"], ["🔑", "3. Thêm ý chi tiết bằng từ khoá, hình"], ["➕", "4. Thêm nhánh con khi cần"]]),
        html: "<p>Dù vẽ trên giấy hay dùng phần mềm, cách tạo sơ đồ tư duy đều theo các bước trên. Sơ đồ có thể <b>mở rộng về mọi phía</b>.</p>", tip: "Nên dùng màu sắc khi tạo sơ đồ tư duy vì màu sắc kích thích não bộ." },
      { t: "read", title: "Sơ đồ “Sổ lưu niệm lớp 6A”", fig: FIG2.mind("📒 Sổ lưu niệm lớp 6A", [["Các bài viết cảm nghĩ", "#f39c12", ["Về bạn", "Về trường lớp"]], ["Hoạt động, sự kiện", "#e67e22", ["Cắm trại", "Văn nghệ"]], ["Giới thiệu thành viên", "#c0399f", ["Họ tên", "Ngày sinh", "Ảnh", "Sở thích"]], ["Giáo viên", "#2aa7c9", ["Giáo viên chủ nhiệm"]]]),
        html: "<p>Đây là sơ đồ ba bạn An, Minh, Khoa vẽ để lên kế hoạch cho cuốn sổ lưu niệm của lớp. Vẽ thủ công trên giấy thì <b>có thể làm ở bất cứ đâu</b>, chỉ cần giấy và bút, thể hiện phong cách riêng; nhưng <b>khó sửa, khó thêm bớt</b>.</p>", tip: "Sổ lưu niệm sẽ được làm tiếp ở Bài 11, 12, 13, 14." },
      Q("Ưu điểm của vẽ sơ đồ tư duy thủ công trên giấy là", ["có thể làm ở bất cứ đâu, chỉ cần giấy và bút, thể hiện phong cách riêng.", "dễ sắp xếp, thay đổi, thêm bớt nội dung.", "gửi cho bạn qua thư điện tử ngay.", "chia sẻ nhanh cho nhiều người ở xa."], "Câu hỏi SGK trang 51, đáp án D."),
      Q("Bước đầu tiên khi vẽ sơ đồ tư duy là", ["viết chủ đề chính ở giữa tờ giấy.", "tô màu các nhánh.", "vẽ các nhánh con.", "in sơ đồ ra giấy."], "Bắt đầu từ chủ đề chính.")
    ]},
    { id: "c4", emoji: "🖱️", min: 5, title: "Dùng phần mềm", sub: "Tạo sơ đồ tư duy trên máy tính", sec: "10.2", pages: [
      { t: "read", title: "Phần mềm MindMaple Lite", fig: FIG.chain([["📂", "File → New"], ["🎨", "Chọn một mẫu, nháy Create"], ["🎯", "Nhập chủ đề chính vào Central Topic"], ["🌿", "Insert/Subtopic để thêm nhánh"], ["💾", "File/Save: SoLuuNiem.emm"]]),
        html: "<p>Có nhiều phần mềm chuyên dùng cho việc tạo sơ đồ tư duy như: <b>MindMaple Lite, FreeMind, iMindMap, Mindmaple, Mind Manager</b>,… Muốn tạo nhánh cho chủ đề nào thì nháy chuột chọn chủ đề đó trước khi tạo.</p>", tip: "Trên iPad cũng có nhiều ứng dụng vẽ sơ đồ tư duy." },
      { t: "read", title: "Giấy hay phần mềm?", fig: FIG.versus(["🖱️ Phần mềm", ["Dễ sắp xếp, bố trí, thay đổi, thêm bớt", "Sản phẩm đẹp, dùng cho bài trình chiếu", "Chia sẻ nhanh qua Internet cho nhiều người", "Có thể in ra giấy"]], ["✏️ Giấy và bút", ["Làm ở bất cứ đâu", "Thể hiện phong cách riêng", "Khó sửa, khó thêm bớt", "Khó chia sẻ cho người ở xa"]]),
        html: "<p>Phần mềm máy tính giúp em tạo sơ đồ tư duy dễ dàng, nhanh chóng; dễ sửa chữa và điều chỉnh; nhanh chóng chia sẻ và trao đổi.</p>", tip: "Thử vẽ sơ đồ tư duy tóm tắt Bài 9 nhé!" },
      Q("Phần mềm nào dùng để tạo sơ đồ tư duy?", ["MindMaple Lite.", "Paint.", "Google Chrome.", "Gmail."], "MindMaple Lite, FreeMind, iMindMap…"),
      Q("Khi dùng phần mềm, muốn tạo nhánh con cho một chủ đề, em cần", ["nháy chuột chọn chủ đề đó trước, rồi chọn Insert/Subtopic.", "tắt phần mềm.", "chọn File/Save.", "vẽ lại từ đầu."], "Lưu ý trong SGK trang 52.")
    ]}
  ],
  questions: [
    { sec: "10.1", q: "Các thành phần của sơ đồ tư duy gồm", opts: ["từ khoá, hình ảnh, đường nối.", "bàn phím, chuột, màn hình.", "bảng, cột, hàng.", "tiêu đề, chân trang, số trang."], ans: 0, ex: "Văn bản (từ khoá), hình ảnh, đường nối." },
    { sec: "10.1", q: "Người sáng tạo ra sơ đồ tư duy là", opts: ["Tony Buzan.", "Bill Gates.", "Ray Tomlinson.", "Tim Berners-Lee."], ans: 0, ex: "Tony Buzan, sinh năm 1942 tại Luân Đôn." },
    { sec: "10.1", q: "Chủ đề nhánh là", opts: ["chủ đề được triển khai từ chủ đề chính.", "chủ đề bao quát toàn bộ sơ đồ.", "tên của phần mềm.", "màu của đường nối."], ans: 0, ex: "Bảng thuật ngữ SGK trang 82." },
    { sec: "10.2", q: "Vì sao nên dùng màu sắc khi vẽ sơ đồ tư duy?", opts: ["Màu sắc có tác dụng kích thích não bộ.", "Để sơ đồ nặng hơn.", "Vì không được dùng chữ.", "Để máy in chạy nhanh."], ans: 0, ex: "Lưu ý SGK trang 50." },
    { sec: "10.2", q: "Hạn chế của vẽ sơ đồ tư duy thủ công trên giấy là", opts: ["khó sửa chữa, thêm bớt và chia sẻ.", "không cần bút.", "quá dễ sửa.", "tự động gửi cho cả lớp."], ans: 0, ex: "So với phần mềm máy tính." },
    { sec: "10.2", q: "Sơ đồ tư duy có thể mở rộng", opts: ["về mọi phía.", "chỉ sang phải.", "chỉ xuống dưới.", "không mở rộng được."], ans: 0, ex: "SGK trang 50." }
  ],
  facts: [["🌳", "Tony Buzan lấy cảm hứng từ hình dạng tế bào thần kinh và cành cây để vẽ sơ đồ tư duy."], ["🎨", "Bộ não nhớ hình ảnh và màu sắc tốt hơn nhiều so với một dòng chữ đen trắng."], ["🌍", "Sơ đồ tư duy được hàng trăm triệu người trên thế giới dùng để học tập và làm việc."], ["🏆", "Có cả cuộc thi “Vô địch Trí nhớ Thế giới”, nơi các thí sinh dùng hình ảnh để nhớ hàng nghìn con số."]],
  game: { kind: "sort", title: "Xây sơ đồ tư duy", emoji: "🌳", sub: "Đặt mỗi ý vào đúng nhánh", rounds: [
    { groups: ["👤 Người sáng tạo", "🧩 Thành phần", "💡 Lợi ích"], items: [["Tony Buzan", 0], ["Sinh năm 1942", 0], ["Quốc tịch Anh", 0], ["Từ khoá", 1], ["Hình ảnh", 1], ["Đường nối", 1], ["Dễ dàng ghi nhớ", 2], ["Thúc đẩy tư duy", 2], ["Tiết kiệm thời gian", 2]] },
    { groups: ["✏️ Vẽ trên giấy", "🖱️ Dùng phần mềm"], items: [["Làm ở bất cứ đâu, chỉ cần giấy bút", 0], ["Thể hiện phong cách riêng", 0], ["Khó sửa, khó thêm bớt", 0], ["Dễ sắp xếp, thay đổi, thêm bớt", 1], ["Chia sẻ nhanh qua Internet", 1], ["Dùng MindMaple Lite, FreeMind", 1], ["Lưu tệp SoLuuNiem.emm", 1]] }] }
});

/* ======================= BÀI 11. ĐỊNH DẠNG VĂN BẢN ======================= */
const AN_TEXT = ["Minh và Khoa là hai bạn đầu tiên tớ gặp và làm quen trong ngày đầu đến nhận lớp ở trường Tiểu học.", "Cả ba bọn tớ cùng làm quen và chơi thân với nhau ngay từ ngày đầu đi học."];
addLesson({
  id: 11, title: "Bài 11. Định dạng văn bản", emoji: "📝", color: "#e6f6e6",
  numbers: [["4", "chức năng cơ bản của phần mềm soạn thảo"], ["4", "kiểu căn lề đoạn"], ["2", "hướng trang: đứng, ngang"], ["4", "lề trang: trái, phải, trên, dưới"]],
  goals: ["Nêu được chức năng của phần mềm soạn thảo văn bản", "Biết định dạng đoạn văn bản và căn lề", "Biết định dạng trang (hướng trang, lề trang, khổ giấy) và in văn bản"],
  sections: [
    { sec: "11.1", title: "Phần mềm soạn thảo văn bản", page: "SGK tr.54–55", points: [
      "Chức năng cơ bản: <b>tạo và định dạng</b> văn bản; <b>biên tập, chỉnh sửa</b> nội dung; <b>lưu trữ</b> văn bản; <b>in</b> văn bản.",
      "Chức năng nâng cao: xem lại và theo dõi sự thay đổi; lưu trữ trên đám mây; làm việc cộng tác với người khác trên cùng một tài liệu.",
      "Dùng để tạo sách, bài viết, báo cáo, bản tin, tờ rơi,… Ví dụ: Microsoft Word."
    ]},
    { sec: "11.2", title: "Định dạng đoạn, trang và in", page: "SGK tr.55–58", points: [
      "<b>Đoạn</b> được phân cách bởi dấu ngắt đoạn (nhấn phím <b>Enter</b>). Lệnh định dạng đoạn ở thẻ <b>Home</b>, nhóm lệnh <b>Paragraph</b>.",
      "Căn lề: <b>căn thẳng lề trái, căn giữa, căn thẳng lề phải, căn thẳng hai lề</b>; tăng/giảm mức thụt lề; khoảng cách giữa các dòng, các đoạn.",
      "Định dạng trang ở thẻ <b>Page Layout</b>, nhóm <b>Page Setup</b>: hướng trang <b>đứng (Portrait)</b> hay <b>ngang (Landscape)</b>; lề trang <b>Margins</b> (Left, Right, Top, Bottom); khổ giấy <b>Size</b> (phổ biến là A4).",
      "In: thẻ <b>File</b> → <b>Print</b> (chọn máy in, nhập trang cần in, xem trước khi in). Lưu tệp: <b>File/Save</b>."
    ]}
  ],
  cards: [["4 chức năng cơ bản của phần mềm soạn thảo?", "Tạo và định dạng; biên tập, chỉnh sửa; lưu trữ; in."], ["Phím tạo đoạn mới?", "Enter."], ["Lệnh định dạng đoạn ở đâu?", "Thẻ Home, nhóm Paragraph."], ["Lệnh định dạng trang ở đâu?", "Thẻ Page Layout, nhóm Page Setup."], ["Portrait, Landscape là gì?", "Hướng trang đứng, hướng trang ngang."], ["Muốn in văn bản?", "File → Print."]],
  stages: [
    { id: "c1", emoji: "⌨️", min: 5, title: "Phần mềm soạn thảo", sub: "Word làm được những gì?", sec: "11.1", pages: [
      { t: "read", title: "Làm sổ lưu niệm trên máy tính", fig: FIG.cards([["✍️", "Tạo, định dạng", "gõ chữ, tô đậm, đổi màu"], ["✂️", "Biên tập, chỉnh sửa", "thêm, xoá, sửa nội dung"], ["💾", "Lưu trữ", "cất vào tệp, dùng lại sau"], ["🖨️", "In văn bản", "ra giấy cho mỗi bạn"]], 4),
        html: "<p>Khoa nói: làm trên máy tính thì gửi cho thầy cô và các bạn xem trước để góp ý, sửa lại cũng thuận tiện; ngoài cuốn in ra vẫn còn bản lưu trữ phòng khi bị hỏng, thất lạc.</p><div class=\"keybox\">📌 Phần mềm soạn thảo văn bản có <b>4 chức năng cơ bản</b>: tạo và định dạng; biên tập, chỉnh sửa; lưu trữ; in văn bản.</div>", tip: "Phần mềm soạn thảo có thể cài trên máy hoặc chạy trực tuyến trên Internet." },
      { t: "read", title: "Chức năng nâng cao", fig: FIG.cards([["🕑", "Theo dõi thay đổi", "xem lại ai đã sửa gì"], ["☁️", "Lưu trên đám mây", "mở trên máy tính, điện thoại, máy tính bảng"], ["👥", "Cộng tác", "nhiều người cùng làm một tài liệu"]], 3),
        html: "<p>Với các chức năng này, chúng ta có thể dùng phần mềm soạn thảo để tạo sách, bài viết, báo cáo, bản tin, tờ rơi,…</p>", tip: "Cả lớp có thể cùng viết một cuốn sổ lưu niệm!" },
      Q("Chức năng nào KHÔNG phải chức năng cơ bản của phần mềm soạn thảo văn bản?", ["Vẽ sơ đồ khối tự động.", "Tạo và định dạng văn bản.", "Lưu trữ văn bản.", "In văn bản."], "4 chức năng cơ bản: tạo, định dạng; chỉnh sửa; lưu; in."),
      Q("Lưu tài liệu trên đám mây giúp", ["đồng bộ và lấy tài liệu từ máy tính, điện thoại, máy tính bảng.", "tài liệu không bao giờ mở được.", "máy tính chạy nhanh gấp đôi.", "xoá tài liệu tự động."], "Chức năng nâng cao.")
    ]},
    { id: "c2", emoji: "↔️", min: 5, title: "Định dạng đoạn văn", sub: "Căn lề cho đẹp", sec: "11.2", pages: [
      { t: "read", title: "Đoạn văn bản là gì?", fig: FIG2.page({ title: "CẢM NGHĨ VỀ NHÓM BẠN THÂN LỚP 6A", ta: "center", img: "👧", body: AN_TEXT, ba: "justify", note: "↵ Mỗi lần nhấn Enter là kết thúc một đoạn" }),
        html: "<p>Đoạn là phần văn bản thường được phân cách bởi dấu ngắt đoạn. Dấu ngắt đoạn xuất hiện khi nhấn phím <b>Enter</b>. Định dạng đoạn giúp thay đổi cách trình bày: tăng, giảm lề; căn chỉnh lề; khoảng cách giữa các dòng, các đoạn.</p>", tip: "Bài viết của An: tiêu đề, hình, tên căn giữa; nội dung căn thẳng hai lề." },
      { t: "read", title: "Nhóm lệnh Paragraph (thẻ Home)", fig: FIG2.ribbon("Home › Paragraph", [["⬅️", "Căn thẳng lề trái", "Align Left"], ["↔️", "Căn giữa", "Center"], ["➡️", "Căn thẳng lề phải", "Align Right"], ["▤", "Căn thẳng hai lề", "Justify"], ["⇤ ⇥", "Giảm / tăng thụt lề", ""], ["↕️", "Khoảng cách dòng, đoạn", "Line Spacing"]]),
        html: "<p>Muốn căn giữa tiêu đề: chọn dòng tiêu đề → nháy thẻ <b>Home</b> → chọn nút <b>căn giữa</b>. Thơ lục bát thường được căn giữa; bài văn thường căn thẳng hai lề cho gọn gàng.</p>", tip: "Nhớ CHỌN đoạn văn trước, rồi mới bấm nút." },
      Q("Lệnh định dạng đoạn văn bản nằm trong", ["thẻ Home, nhóm lệnh Paragraph.", "thẻ File, lệnh Print.", "thẻ Page Layout, nhóm Page Setup.", "thẻ Insert, lệnh Table."], "SGK trang 55."),
      Q("Phím tạo dấu ngắt đoạn là", ["Enter.", "Shift.", "Ctrl.", "Delete."], "Nhấn Enter để kết thúc đoạn.")
    ]},
    { id: "c3", emoji: "📄", min: 5, title: "Định dạng trang", sub: "Hướng trang, lề trang, khổ giấy", sec: "11.2", pages: [
      { t: "read", title: "Trang đứng hay trang ngang?", fig: `<div class="row center" style="gap:24px;align-items:flex-end">${FIG2.page({ title: "Đơn xin nghỉ học", ta: "center", body: ["Kính gửi cô giáo chủ nhiệm…", "Em xin phép nghỉ học…"], sign: "Học sinh", sa: "right", note: "Portrait – đứng" })}${FIG2.page({ land: true, title: "GIẤY KHEN", ta: "center", img: "🏅", body: ["Tặng bạn Bông"], ba: "center", note: "Landscape – ngang" })}</div>`,
        html: "<p>Lệnh định dạng trang nằm ở thẻ <b>Page Layout</b>, nhóm lệnh <b>Page Setup</b>:</p><ul><li><b>Orientation</b> – hướng trang: đứng (Portrait) hay ngang (Landscape).</li><li><b>Margins</b> – lề trang: lề trái (Left), lề phải (Right), lề trên (Top), lề dưới (Bottom).</li><li><b>Size</b> – khổ giấy: phổ biến là khổ <b>A4</b>.</li></ul>", tip: "Sổ lưu niệm, đơn từ: trang đứng. Ảnh phong cảnh, giấy khen: thường trang ngang." },
      { t: "read", title: "Bốn lề của trang", fig: `<div class="fig-margins"><div class="m t">Lề trên (Top)</div><div class="m l">Lề trái<br>(Left)</div><div class="inner">Vùng chứa<br>nội dung</div><div class="m r">Lề phải<br>(Right)</div><div class="m b">Lề dưới (Bottom)</div></div>`,
        html: "<p>Chọn lề trang: thẻ <b>Page Layout</b> → <b>Margins</b> → chọn mẫu đặt lề, ví dụ <b>Normal</b>. Chọn hướng trang: <b>Page Layout</b> → <b>Orientation</b> → <b>Portrait</b>.</p>", tip: "Lề là khoảng trắng quanh trang giấy, giúp trang không bị chật." },
      Q("Hướng trang ngang trong phần mềm soạn thảo gọi là", ["Landscape.", "Portrait.", "Margins.", "Size."], "Portrait: đứng; Landscape: ngang."),
      Q("Khổ giấy phổ biến khi in văn bản là", ["A4.", "A0.", "B12.", "Z1."], "SGK trang 55.")
    ]},
    { id: "c4", emoji: "🖨️", min: 5, title: "In và lưu văn bản", sub: "File → Print, File → Save", sec: "11.2", pages: [
      { t: "read", title: "In văn bản", fig: FIG.chain([["📁", "Thẻ File"], ["🖨️", "Chọn Print"], ["🔢", "Chọn máy in, nhập trang cần in"], ["👀", "Xem trước khi in"], ["✅", "Nháy nút Print"]]),
        html: "<p>Sau khi hoàn thành, em có thể in văn bản ra giấy: trong thẻ <b>File</b>, chọn lệnh <b>Print</b>. Màn hình bên phải cho em <b>xem trước khi in</b> để kiểm tra bố cục.</p><p>Lưu tệp: <b>File/Save</b>, ví dụ đặt tên <b>CamNghiVeBan.docx</b>.</p>", tip: "Xem trước khi in giúp tiết kiệm giấy và mực." },
      Q("Để in văn bản, em chọn", ["thẻ File, lệnh Print.", "thẻ Home, nhóm Paragraph.", "thẻ Insert, lệnh Picture.", "phím Enter."], "SGK trang 56."),
      Q("Văn bản nào nên chọn hướng trang ngang?", ["Sách ảnh chứa ảnh phong cảnh.", "Đơn xin nghỉ học.", "Báo cáo tổng kết năm học.", "Sổ lưu niệm của lớp."], "Luyện tập SGK trang 58: ảnh phong cảnh rộng ngang."),
      Q("Bài thơ lục bát nên căn lề kiểu nào cho đẹp?", ["Căn giữa.", "Căn thẳng lề phải.", "Không căn lề.", "Thụt lề thật sâu."], "Thơ thường được căn giữa trang.")
    ]}
  ],
  questions: [
    { sec: "11.1", q: "Phần mềm nào là phần mềm soạn thảo văn bản?", opts: ["Microsoft Word.", "MindMaple Lite.", "Google Chrome.", "Scratch."], ans: 0, ex: "Word dùng để soạn thảo văn bản." },
    { sec: "11.1", q: "Chức năng giúp nhiều người cùng làm trên một tài liệu là", opts: ["làm việc cộng tác.", "in văn bản.", "căn lề.", "chọn khổ giấy."], ans: 0, ex: "Chức năng nâng cao." },
    { sec: "11.2", q: "Lệnh định dạng trang nằm ở", opts: ["thẻ Page Layout, nhóm Page Setup.", "thẻ Home, nhóm Paragraph.", "thẻ File, lệnh Save.", "thẻ Insert, lệnh Table."], ans: 0, ex: "SGK trang 55." },
    { sec: "11.2", q: "Margins dùng để", opts: ["đặt lề trang.", "chọn hướng trang.", "chọn khổ giấy.", "in văn bản."], ans: 0, ex: "Margins: lề trái, phải, trên, dưới." },
    { sec: "11.2", q: "Muốn căn giữa dòng tiêu đề, em chọn dòng đó rồi", opts: ["nháy thẻ Home và chọn nút căn giữa.", "nhấn Enter.", "chọn File/Print.", "chọn Page Layout/Size."], ans: 0, ex: "SGK trang 57." },
    { sec: "11.2", q: "Hướng trang Portrait là", opts: ["hướng trang đứng.", "hướng trang ngang.", "lề trang.", "khổ giấy A4."], ans: 0, ex: "Portrait: đứng." }
  ],
  facts: [["📏", "Khổ giấy A4 rộng 210 mm, cao 297 mm. Gấp đôi tờ A4 được tờ A5!"], ["🖼️", "Tên Portrait (chân dung) và Landscape (phong cảnh) bắt nguồn từ hội hoạ: tranh chân dung thường đứng, tranh phong cảnh thường nằm ngang."], ["⌨️", "Bàn phím QWERTY được sắp xếp từ thời máy đánh chữ, hơn 150 năm trước."], ["☁️", "Với phần mềm soạn thảo trực tuyến, cả lớp có thể cùng gõ vào một tài liệu cùng lúc."]],
  game: { kind: "format", title: "Thợ trang trí văn bản", emoji: "🎀", sub: "Căn lề, chọn hướng trang giống mẫu" }
});

/* ======================= BÀI 12. TRÌNH BÀY THÔNG TIN Ở DẠNG BẢNG ======================= */
const SURVEY = [["STT", "Tên trò chơi", "Số bạn nam thích", "Số bạn nữ thích"], ["1", "Kéo co", "19", "16"], ["2", "Ném bóng trúng đích", "12", "15"], ["3", "Trao tín gậy", "16", "18"], ["4", "Trốn tìm", "8", "10"]];
addLesson({
  id: 12, title: "Bài 12. Trình bày thông tin ở dạng bảng", emoji: "📋", color: "#e3f2ff",
  numbers: [["10", "cột tối đa khi tạo nhanh"], ["8", "hàng tối đa khi tạo nhanh"], ["3", "bước tạo bảng"], ["4", "nhóm lệnh chỉnh sửa bảng"]],
  goals: ["Biết ưu điểm của trình bày thông tin ở dạng bảng", "Biết tạo bảng, nhập dữ liệu vào bảng", "Biết chỉnh sửa bảng: chèn, xoá hàng cột, gộp ô, đổi kích thước"],
  sections: [
    { sec: "12.1", title: "Trình bày thông tin ở dạng bảng", page: "SGK tr.59–60", points: [
      "Bảng giúp trình bày thông tin một cách <b>cô đọng</b>; thường dùng để ghi lại dữ liệu của công việc thống kê, điều tra, khảo sát,…",
      "Từ bảng dữ liệu, em có thể dễ dàng <b>tìm kiếm, so sánh, tổng hợp</b> thông tin.",
      "Bảng gồm các <b>hàng</b> (rows) và <b>cột</b> (columns); chỗ giao nhau là <b>ô</b>."
    ]},
    { sec: "12.2", title: "Tạo bảng và chỉnh sửa bảng", page: "SGK tr.60–63", points: [
      "Tạo bảng: thẻ <b>Insert</b> → nút tam giác dưới <b>Table</b> → kéo chuột chọn số cột, số hàng. Cách này tạo tối đa <b>10 cột, 8 hàng</b>.",
      "Bảng lớn hơn: <b>Insert/Table/Insert Table</b>, nhập <b>Number of columns</b> (số cột) và <b>Number of rows</b> (số hàng).",
      "Ô có thể chứa mọi loại dữ liệu: văn bản, hình ảnh,… Di chuyển con trỏ bằng phím mũi tên hoặc chuột.",
      "Chỉnh sửa: thẻ <b>Table Tools/Layout</b>: xoá bảng, hàng, cột (Delete); chèn hàng, cột (Insert Above/Below/Left/Right); gộp ô (<b>Merge Cells</b>), tách ô, tách bảng; điều chỉnh kích thước ô; căn lề trong ô."
    ]}
  ],
  cards: [["Ưu điểm của bảng?", "Cô đọng, dễ tìm kiếm, so sánh, tổng hợp."], ["Lệnh tạo bảng ở thẻ nào?", "Thẻ Insert, lệnh Table."], ["Tạo nhanh tối đa bao nhiêu?", "10 cột, 8 hàng."], ["Number of columns / rows?", "Số cột / số hàng."], ["Gộp nhiều ô thành một?", "Merge Cells."], ["Xoá hàng đã chọn?", "Delete Rows."]],
  stages: [
    { id: "c1", emoji: "📊", min: 5, title: "Vì sao dùng bảng?", sub: "Cô đọng, dễ so sánh", sec: "12.1", pages: [
      { t: "read", title: "Phiếu khảo sát trò chơi tập thể", fig: FIG.trace(SURVEY[0], SURVEY.slice(1)),
        html: "<p>Một phiếu khảo sát về sở thích trò chơi tập thể được phát cho học sinh trong lớp. Kết quả được thống kê trong bảng trên.</p><p>Nhìn bảng em trả lời ngay: trò chơi được nam thích nhất là <b>Kéo co (19)</b>, được nữ thích nhất là <b>Trao tín gậy (18)</b>, cả lớp thích nhất là <b>Trao tín gậy (16 + 18 = 34)</b>.</p>", tip: "Nếu viết thành đoạn văn thì tìm và so sánh mất nhiều thời gian hơn!" },
      { t: "read", title: "Hàng, cột và ô", fig: `<div class="fig-tbl-demo"><table><tr><td></td><td class="c">cột</td><td class="c">cột</td><td class="c">cột</td></tr><tr><td class="r">hàng</td><td></td><td class="cell">ô</td><td></td></tr><tr><td class="r">hàng</td><td></td><td></td><td></td></tr></table></div>`,
        html: "<div class=\"keybox\">📌 Chúng ta có thể sử dụng bảng để trình bày thông tin một cách <b>cô đọng</b>. Bảng thường dùng để ghi lại dữ liệu của công việc thống kê, điều tra, khảo sát,… Từ bảng dữ liệu, em dễ dàng <b>tìm kiếm, so sánh, tổng hợp</b> thông tin.</div><p>Bảng khảo sát ở trang trước có <b>4 cột</b> và <b>5 hàng</b> (1 hàng tiêu đề + 4 trò chơi).</p>", tip: "Cột đứng như cái cột nhà; hàng nằm ngang như hàng ghế." },
      Q("Bảng khảo sát trò chơi có bao nhiêu cột, bao nhiêu hàng?", ["4 cột, 5 hàng.", "5 cột, 4 hàng.", "4 cột, 4 hàng.", "2 cột, 5 hàng."], "4 cột: STT, Tên, Nam, Nữ; 5 hàng gồm cả hàng tiêu đề."),
      Q("Trình bày thông tin ở dạng bảng giúp", ["dễ tìm kiếm, so sánh, tổng hợp thông tin.", "văn bản dài hơn.", "không cần nhập dữ liệu.", "máy tính tự in."], "Ưu điểm của bảng.")
    ]},
    { id: "c2", emoji: "➕", min: 5, title: "Tạo bảng", sub: "Insert → Table", sec: "12.2", pages: [
      { t: "read", title: "Ba bước tạo bảng", fig: FIG.chain([["1️⃣", "Chọn thẻ Insert"], ["2️⃣", "Nháy tam giác nhỏ dưới Table"], ["3️⃣", "Kéo chuột chọn số cột, số hàng"]]),
        html: "<p>Di chuyển chuột bắt đầu từ góc trên, bên trái của cửa sổ <b>Insert Table</b> vừa mở ra để chọn số cột, số hàng. Sau khi nháy chuột, bảng được chèn vào vị trí con trỏ soạn thảo.</p><p>⚠️ Cách này chỉ tạo được bảng có tối đa <b>10 cột, 8 hàng</b>. Muốn bảng lớn hơn: <b>Insert/Table/Insert Table</b>, nhập số cột (<b>Number of columns</b>), số hàng (<b>Number of rows</b>).</p>", tip: "Thứ tự đúng: c) Insert → a) mũi tên dưới Table → b) chọn số hàng, cột." },
      { t: "read", title: "Nhập dữ liệu vào bảng", fig: FIG.cards([["🖱️", "Đặt con trỏ vào ô", "rồi gõ dữ liệu"], ["⬆️⬇️⬅️➡️", "Phím mũi tên", "di chuyển giữa các ô"], ["🖼️", "Mọi loại dữ liệu", "chữ, số, hình ảnh"], ["↔️", "Căn lề trong ô", "giống căn lề văn bản"]], 4),
        html: "<p>Ô của bảng có thể chứa tất cả các loại dữ liệu như: văn bản, hình ảnh,… Căn chỉnh lề cho dữ liệu trong ô tương tự như căn lề cho văn bản.</p>", tip: "Danh sách lớp có ảnh, họ tên, ngày sinh: rất hợp để làm bảng!" },
      Q("Bạn An nhập Number of columns: 4, Number of rows: 35. Bảng được tạo có", ["4 cột, 35 hàng.", "35 cột, 35 hàng.", "35 cột, 4 hàng.", "4 cột, 4 hàng."], "Câu hỏi SGK trang 61, đáp án A."),
      Q("Tạo bảng bằng cách kéo chuột trong Insert → Table được tối đa", ["10 cột, 8 hàng.", "8 cột, 10 hàng.", "100 cột, 100 hàng.", "2 cột, 2 hàng."], "Lưu ý SGK trang 61.")
    ]},
    { id: "c3", emoji: "🛠️", min: 5, title: "Chỉnh sửa bảng", sub: "Chèn, xoá, gộp, tách", sec: "12.2", pages: [
      { t: "read", title: "Thẻ Table Tools/Layout", fig: FIG2.ribbon("Table Tools › Layout", [["🗑️", "Delete", "xoá bảng, hàng, cột"], ["➕", "Insert Above/Below/Left/Right", "chèn hàng, cột"], ["🔗", "Merge Cells", "gộp nhiều ô thành một"], ["✂️", "Split Cells / Split Table", "tách ô, tách bảng"], ["📐", "Height, Width", "kích thước ô"], ["↔️", "Alignment", "căn lề, hướng chữ trong ô"]]),
        html: "<p>Khi đặt con trỏ trong bảng, nhóm thẻ <b>Table Tools</b> xuất hiện. Chọn thẻ <b>Layout</b> để chỉnh sửa bảng. Muốn xoá các hàng đã chọn: <b>Delete → Delete Rows</b>.</p>", tip: "Delete Cells: xoá ô · Delete Columns: xoá cột · Delete Rows: xoá hàng · Delete Table: xoá bảng." },
      { t: "read", title: "Gộp ô cho ảnh thầy giáo", fig: `<div class="row center" style="gap:14px;align-items:center"><div class="fig-tbl-demo"><table><tr><td class="sel"></td><td class="sel"></td><td></td><td></td></tr><tr><td class="sel"></td><td class="sel"></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td></tr></table></div><div class="arr" style="font-size:28px">➜ Merge Cells ➜</div><div class="fig-tbl-demo"><table><tr><td colspan="2" rowspan="2" class="cell">👨‍🏫</td><td></td><td></td></tr><tr><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td></tr></table></div></div>`,
        html: "<p>Trong danh sách lớp, ảnh thầy chủ nhiệm cần một ô to: kéo thả chuột chọn 4 ô → <b>Table Tools/Layout</b> → nhóm <b>Merge</b> → <b>Merge Cells</b>.</p><p>Đổi độ rộng cột, độ cao hàng: đưa con trỏ chuột vào đường biên đến khi thành mũi tên hai chiều rồi <b>kéo thả</b>.</p>", tip: "Merge = gộp, Split = tách." },
      Q("Muốn xoá một số hàng trong bảng, sau khi chọn các hàng cần xoá, em chọn", ["Delete Rows.", "Delete Cells.", "Delete Columns.", "Delete Table."], "Câu hỏi SGK trang 61, đáp án C."),
      Q("Lệnh gộp nhiều ô thành một ô là", ["Merge Cells.", "Split Cells.", "Insert Left.", "Delete Table."], "Merge Cells.")
    ]},
    { id: "c4", emoji: "📒", min: 5, title: "Thực hành: danh sách lớp", sub: "Bảng cho sổ lưu niệm", sec: "12.2", pages: [
      { t: "read", title: "Ước tính số cột, số hàng", fig: FIG.trace(["Ảnh", "Họ tên", "Ngày sinh", "Sở thích"], [["👧", "Thu An", "18/03", "Vẽ tranh"], ["👦", "Lê Bình", "22/04", "Đá bóng"], ["👦", "Lê Khoa", "22/06", "Đọc sách"]]),
        html: "<p>Xác định số cột, số hàng dựa trên số thành viên của lớp. Có thể tạo hai bảng: bảng giáo viên và bảng học sinh. Em có thể chèn thêm hàng, cột để có đủ thành viên, bổ sung địa chỉ, sở thích,…</p>", tip: "Thiếu hàng? Insert Below. Thừa cột? Delete Columns." },
      { t: "read", title: "Thêm cột Tổng số", fig: FIG.trace(["STT", "Tên trò chơi", "Nam", "Nữ", "Tổng số"], [["1", "Kéo co", "19", "16", "35"], ["2", "Ném bóng trúng đích", "12", "15", "27"], ["3", "Trao tín gậy", "16", "18", "34"], ["4", "Trốn tìm", "8", "10", "18"]]),
        html: "<p>Muốn thêm cột <b>Tổng số</b> ở cuối: đặt con trỏ vào cột cuối → <b>Insert Right</b>. Tổng số = số bạn nam + số bạn nữ.</p>", tip: "Trao tín gậy có tổng 34, được cả lớp thích nhất!" },
      Q("Muốn chèn thêm một cột vào bên phải cột đang chọn, em dùng", ["Insert Right.", "Insert Above.", "Merge Cells.", "Delete Columns."], "Insert Right: chèn cột bên phải."),
      Q("Thời khoá biểu từ Thứ Hai đến Thứ Sáu, mỗi ngày 5 tiết, có thêm 1 cột “Tiết” và 1 hàng tiêu đề. Bảng cần", ["6 cột, 6 hàng.", "5 cột, 5 hàng.", "6 cột, 5 hàng.", "5 cột, 6 hàng."], "Cột: Tiết + 5 ngày = 6; Hàng: tiêu đề + 5 tiết = 6.")
    ]}
  ],
  questions: [
    { sec: "12.1", q: "Bảng thường được dùng để ghi lại dữ liệu của công việc", opts: ["thống kê, điều tra, khảo sát.", "vẽ tranh.", "nghe nhạc.", "gửi thư."], ans: 0, ex: "SGK trang 60." },
    { sec: "12.1", q: "Dựa vào bảng khảo sát, trò chơi được các bạn nam thích nhất là", opts: ["Kéo co.", "Trốn tìm.", "Ném bóng trúng đích.", "Trao tín gậy."], ans: 0, ex: "Kéo co: 19 bạn nam." },
    { sec: "12.2", q: "Thứ tự đúng các bước tạo bảng là", opts: ["Chọn Insert → nháy mũi tên dưới Table → chọn số hàng, số cột.", "Chọn số hàng, cột → Insert → Table.", "Table → Insert → chọn số hàng.", "File → Print → Table."], ans: 0, ex: "Câu hỏi SGK trang 61: c, a, b." },
    { sec: "12.2", q: "Trong hộp Insert Table, Number of rows là", opts: ["số hàng.", "số cột.", "số ô.", "số trang."], ans: 0, ex: "Rows: hàng; Columns: cột." },
    { sec: "12.2", q: "Lệnh chỉnh sửa bảng nằm ở", opts: ["thẻ Table Tools/Layout.", "thẻ File.", "thẻ Page Layout.", "thẻ Home, nhóm Font."], ans: 0, ex: "SGK trang 61." },
    { sec: "12.2", q: "Để di chuyển con trỏ soạn thảo giữa các ô, em dùng", opts: ["các phím mũi tên hoặc chuột.", "phím Delete.", "phím Esc.", "lệnh Print."], ans: 0, ex: "SGK trang 60." }
  ],
  facts: [["🗿", "Người Babylon cổ đại đã kẻ bảng trên đất sét để ghi chép từ gần 4000 năm trước."], ["📅", "Thời khoá biểu, lịch, bảng cửu chương, bảng tuần hoàn,… đều là bảng!"], ["🧮", "Phần mềm bảng tính (như Excel) có thể tự cộng, trừ, vẽ biểu đồ từ bảng dữ liệu. Em sẽ học ở lớp trên."], ["⚽", "Bảng xếp hạng bóng đá cho biết ngay đội nào nhiều điểm nhất mà không cần đọc hết các trận."]],
  game: { kind: "table", title: "Kiến trúc sư bảng", emoji: "🏗️", sub: "Chọn đúng số cột, số hàng" }
});

/* ======================= BÀI 13. TÌM KIẾM VÀ THAY THẾ ======================= */
const KEM = "Kem sữa chua dưa hấu|Nguyên liệu: dưa hấu 250 g, sữa chua 100 g, mật ong 1 thìa cà phê.|1. Cho dưa hấu vào tô.|2. Dùng nĩa dằm nát dưa hấu.|3. Cho sữa chua và mật ong vào tô, trộn đều.|4. Cho hỗn hợp vào khuôn, để ngăn đá ít nhất 4 tiếng.";
addLesson({
  id: 13, title: "Bài 13. Tìm kiếm và thay thế", emoji: "🔎", color: "#fff2d9",
  numbers: [["3", "bước tìm kiếm"], ["4", "bước thay thế"], ["2", "nút: Replace và Replace All"], ["4", "lần “dưa hấu” trong công thức"]],
  goals: ["Biết tác dụng của công cụ tìm kiếm, thay thế trong phần mềm soạn thảo", "Sử dụng được công cụ tìm kiếm (Find)", "Sử dụng được công cụ thay thế (Replace)"],
  sections: [
    { sec: "13.1", title: "Tại sao phải tìm kiếm và thay thế?", page: "SGK tr.64–65", points: [
      "Khi soạn thảo, nhu cầu <b>tìm kiếm</b> một từ, cụm từ hay <b>thay thế</b> bằng từ khác thường xảy ra.",
      "Với văn bản dài hàng trăm trang, làm bằng tay không dễ dàng và nhanh chóng.",
      "Công cụ <b>Tìm kiếm và Thay thế (Find and Replace)</b> giúp tìm kiếm, thay thế từ hoặc cụm từ theo yêu cầu một cách <b>nhanh chóng và chính xác</b>, không bỏ sót."
    ]},
    { sec: "13.2", title: "Sử dụng công cụ tìm kiếm và thay thế", page: "SGK tr.65–66", points: [
      "<b>Tìm kiếm</b>: ① Nháy thẻ <b>Home</b> → ② nhóm <b>Editing</b>, chọn <b>Find</b> → ③ gõ từ cần tìm vào ô của Navigation rồi nhấn <b>Enter</b>. Kết quả được đánh dấu.",
      "<b>Thay thế</b>: ① nhóm <b>Editing</b>, chọn <b>Replace</b> → ② gõ từ cần tìm (<b>Find what</b>) → ③ gõ từ thay thế (<b>Replace with</b>) → ④ nháy <b>Replace</b> (thay lần lượt từng từ) hoặc <b>Replace All</b> (thay tất cả).",
      "Dùng để rà soát lỗi chính tả, thay các từ viết tắt trong văn bản."
    ]}
  ],
  cards: [["Find and Replace là gì?", "Công cụ Tìm kiếm và Thay thế."], ["Find nằm ở đâu?", "Thẻ Home, nhóm Editing."], ["Find what?", "Ô gõ từ cần tìm."], ["Replace with?", "Ô gõ từ thay thế."], ["Replace khác Replace All?", "Replace: thay lần lượt từng từ. Replace All: thay tất cả."], ["Ích lợi lớn nhất?", "Nhanh, chính xác, không bỏ sót."]],
  stages: [
    { id: "c1", emoji: "🍉", min: 5, title: "Đổi công thức làm kem", sub: "Vì sao cần tìm và thay?", sec: "13.1", pages: [
      { t: "read", title: "Kem dưa hấu thành kem xoài", fig: FIG2.page({ title: "Kem sữa chua <mark>dưa hấu</mark>", ta: "center", body: ["Nguyên liệu: <mark>dưa hấu</mark> 250 g, sữa chua 100 g, mật ong 1 thìa cà phê.", "1. Cho <mark>dưa hấu</mark> vào tô.", "2. Dùng nĩa dằm nát <mark>dưa hấu</mark>.", "3. Cho sữa chua và mật ong vào tô, trộn đều."] }),
        html: "<p>An có công thức kem sữa chua dưa hấu. Minh muốn đổi thành kem sữa chua xoài. Cách làm: thay <b>mọi</b> chữ “dưa hấu” bằng “xoài”. Văn bản ngắn thì sửa tay được, nhưng văn bản dài hàng trăm trang thì sao?</p><div class=\"keybox\">📌 Công cụ <b>Tìm kiếm</b> và <b>Thay thế</b> (Find and Replace) giúp tìm kiếm, thay thế từ hoặc cụm từ theo yêu cầu một cách <b>nhanh chóng và chính xác</b>.</div>", tip: "Sửa tay rất dễ bỏ sót một chữ!" },
      Q("Công cụ Tìm kiếm và Thay thế giúp", ["tìm, thay từ hoặc cụm từ nhanh chóng và chính xác.", "vẽ hình trong văn bản.", "in văn bản ra giấy.", "tạo bảng."], "Ghi nhớ SGK trang 65."),
      Q("Vì sao nên dùng công cụ Thay thế với văn bản dài?", ["Tiết kiệm thời gian và không bỏ sót.", "Vì máy tính bắt buộc.", "Để văn bản dài thêm.", "Để xoá văn bản."], "Nhanh chóng, chính xác, không bỏ sót.")
    ]},
    { id: "c2", emoji: "🔍", min: 5, title: "Tìm kiếm (Find)", sub: "3 bước tìm một từ", sec: "13.2", pages: [
      { t: "read", title: "3 bước tìm kiếm", fig: FIG.chain([["🏠", "1. Nháy thẻ Home"], ["🔍", "2. Nhóm Editing, chọn Find"], ["⌨️", "3. Gõ từ cần tìm rồi nhấn Enter"]]),
        html: "<p>Cửa sổ <b>Navigation</b> hiện ra bên trái. Các từ, cụm từ tìm thấy được <b>đánh dấu</b> trong văn bản; bên trái hiện các liên kết đến từng vị trí tìm thấy, ví dụ “4 matches” (4 kết quả).</p>", tip: "Nháy vào từng liên kết trong Navigation để nhảy tới chỗ đó." },
      Q("Công cụ Find nằm trong nhóm lệnh nào?", ["Editing (thẻ Home).", "Paragraph.", "Page Setup.", "Table."], "Thẻ Home, nhóm Editing."),
      Q("An muốn xem lần lượt những chỗ có cụm từ “nhóm bạn thân” trong bài viết dài. An dùng", ["Find: gõ “nhóm bạn thân”, nhấn Enter, nháy từng kết quả.", "Replace All.", "File/Print.", "Delete Table."], "Luyện tập 1 SGK trang 66.")
    ]},
    { id: "c3", emoji: "🔁", min: 5, title: "Thay thế (Replace)", sub: "Find what, Replace with", sec: "13.2", pages: [
      { t: "read", title: "Hộp thoại Find and Replace", fig: `<div class="fig-fr"><div class="ft">Find and Replace</div><div class="fl"><b>Find what:</b><span>dưa hấu</span></div><div class="fl"><b>Replace with:</b><span>xoài</span></div><div class="fb"><span>Replace</span><span class="hl">Replace All</span><span>Find Next</span><span>Cancel</span></div></div>`,
        html: "<ol><li>Trong nhóm lệnh <b>Editing</b>, chọn <b>Replace</b>.</li><li>Gõ từ cần tìm vào ô <b>Find what</b>.</li><li>Gõ từ thay thế vào ô <b>Replace with</b>.</li><li>Nháy <b>Replace</b> để thay lần lượt từng từ, hoặc <b>Replace All</b> để thay tất cả trong toàn bộ văn bản.</li></ol>", tip: "Replace All = thay hết một lần. Cẩn thận kiểm tra lại sau khi thay!" },
      Q("Nút nào thay thế TẤT CẢ các từ tìm được trong văn bản?", ["Replace All.", "Replace.", "Find Next.", "Cancel."], "Replace All: thay tất cả."),
      Q("Trong hộp thoại Find and Replace, ô Replace with dùng để", ["gõ từ, cụm từ thay thế.", "gõ từ cần tìm.", "chọn máy in.", "đặt tên tệp."], "Find what: cần tìm; Replace with: thay bằng.")
    ]},
    { id: "c4", emoji: "✅", min: 5, title: "Sắp xếp các bước", sub: "Thực hành sửa lỗi chính tả", sec: "13.2", pages: [
      { t: "read", title: "Thứ tự thay thế một từ", fig: FIG.flow([["rect", "b) Nháy thẻ Home"], ["rect", "c) Editing, chọn Replace"], ["rect", "d) Gõ từ cần tìm"], ["rect", "a) Gõ từ thay thế"], ["rect", "e) Nháy Replace"]]),
        html: "<p>Đây là đáp án câu Luyện tập 2 SGK trang 66: <b>b → c → d → a → e</b>.</p><p>Em có thể dùng Tìm kiếm và Thay thế để rà soát lỗi chính tả, thay từ viết tắt trong sổ lưu niệm, ví dụ thay “ko” bằng “không”.</p>", tip: "Đây lại là một thuật toán tuần tự!" },
      Q("Thứ tự đúng để thay thế một từ là", ["Home → Replace → gõ từ cần tìm → gõ từ thay thế → nháy Replace.", "Gõ từ thay thế → Home → Replace → gõ từ cần tìm.", "Replace → Home → nháy Replace → gõ từ.", "Gõ từ cần tìm → File → Print."], "b, c, d, a, e."),
      Q("Em nên dùng công cụ thay thế để", ["sửa một lỗi chính tả lặp lại nhiều lần trong văn bản.", "chèn hình ảnh.", "đổi hướng trang.", "tạo bảng."], "Vận dụng SGK trang 66.")
    ]}
  ],
  questions: [
    { sec: "13.1", q: "Tên tiếng Anh của công cụ Tìm kiếm và Thay thế là", opts: ["Find and Replace.", "Copy and Paste.", "Cut and Delete.", "Print and Save."], ans: 0, ex: "Find: tìm; Replace: thay thế." },
    { sec: "13.2", q: "Công cụ Replace nằm trong nhóm lệnh", opts: ["Editing.", "Paragraph.", "Font.", "Page Setup."], ans: 0, ex: "Thẻ Home, nhóm Editing." },
    { sec: "13.2", q: "Nút Replace dùng để", opts: ["thay lần lượt từng từ hoặc cụm từ.", "thay tất cả trong một lần.", "đóng hộp thoại.", "tìm từ tiếp theo mà không thay."], ans: 0, ex: "Replace All mới thay tất cả." },
    { sec: "13.2", q: "Sau khi gõ từ cần tìm vào ô Navigation, em nhấn phím", opts: ["Enter.", "Esc.", "Delete.", "Space."], ans: 0, ex: "Bước 3 của tìm kiếm." },
    { sec: "13.2", q: "Ô Find what dùng để", opts: ["gõ từ, cụm từ cần tìm.", "gõ từ thay thế.", "gõ mật khẩu.", "gõ tên tệp."], ans: 0, ex: "Find what: tìm gì." },
    { sec: "13.1", q: "Công thức kem có 4 chữ “dưa hấu”. Dùng Replace All thay bằng “xoài” thì còn lại bao nhiêu chữ “dưa hấu”?", opts: ["0.", "1.", "3.", "4."], ans: 0, ex: "Replace All thay tất cả." }
  ],
  facts: [["⚡", "Máy tính có thể tìm một từ trong cuốn sách 1000 trang chỉ trong chớp mắt."], ["✍️", "Nhiều phần mềm soạn thảo còn tự gạch chân đỏ những từ viết sai chính tả."], ["🔤", "Phím tắt Ctrl + F (Find) dùng được để tìm chữ cả trong trình duyệt web!"], ["📚", "Thư viện số dùng công cụ tìm kiếm để tìm sách trong hàng triệu cuốn."]],
  game: { kind: "replace", title: "Phù thuỷ thay chữ", emoji: "🪄", sub: "Dùng Tìm và Thay thế để sửa văn bản" }
});

/* ======================= BÀI 14. THỰC HÀNH TỔNG HỢP ======================= */
addLesson({
  id: 14, title: "Bài 14. Thực hành tổng hợp: Hoàn thiện sổ lưu niệm", emoji: "📔", color: "#f4e6ff",
  numbers: [["4", "bước hoàn thiện sổ lưu niệm"], ["3–5", "bạn trong một nhóm"], ["50", "năm sau gặp lại"], ["5", "bài đã học trong Chủ đề 5"]],
  goals: ["Tập hợp các nội dung đã làm vào một tệp", "Bổ sung nội dung, định dạng cho đẹp", "Tạo trang bìa và xem lại cuốn sổ lưu niệm"],
  sections: [
    { sec: "14.1", title: "Tập hợp và bổ sung nội dung", page: "SGK tr.67", points: [
      "Các nhóm (3–5 em) tập hợp, bổ sung nội dung để hoàn thiện cuốn sổ lưu niệm của lớp.",
      "<b>Bước 1</b>: tập hợp nội dung đã có vào tệp <b>Soluuniem.docx</b>: thẻ <b>Insert</b> → nhóm Text, chọn <b>Object</b> → <b>Text from File…</b>",
      "<b>Bước 2</b>: xem lại sơ đồ tư duy (Bài 10) để bổ sung nội dung; định dạng chữ, căn lề, hướng trang, lề trang, hình ảnh, bảng, dùng <b>Tìm kiếm và Thay thế</b> để chỉnh sửa."
    ]},
    { sec: "14.2", title: "Tạo trang bìa và xem lại", page: "SGK tr.68", points: [
      "<b>Bước 3</b>: tạo trang bìa: thẻ <b>Insert</b> → nhóm Pages, chọn <b>Cover Page</b> → chọn một mẫu → sửa nội dung, thay hình trang bìa.",
      "<b>Bước 4</b>: xem lại nội dung: tưởng tượng 50 năm sau gặp lại, tự hỏi “Tại sao chúng ta lại đưa nội dung này vào sổ?”.",
      "Các nhóm chia sẻ sản phẩm, cả lớp thảo luận để có cuốn sổ đầy đủ và đẹp nhất."
    ]}
  ],
  cards: [["Chèn nội dung tệp khác vào?", "Insert → Object → Text from File…"], ["Tạo trang bìa?", "Insert → Cover Page → chọn mẫu."], ["Lên kế hoạch nội dung bằng?", "Sơ đồ tư duy (Bài 10)."], ["Danh sách thành viên nên trình bày?", "Dạng bảng (Bài 12)."], ["Sửa lỗi lặp lại nhiều lần?", "Tìm kiếm và Thay thế (Bài 13)."], ["Căn lề, hướng trang?", "Định dạng văn bản (Bài 11)."]],
  stages: [
    { id: "c1", emoji: "🧩", min: 5, title: "Ghép các mảnh lại", sub: "Bước 1: tập hợp nội dung", sec: "14.1", pages: [
      { t: "read", title: "Mỗi bài học là một mảnh ghép", fig: FIG.chain([["🧠", "Bài 10: sơ đồ tư duy lên kế hoạch"], ["📝", "Bài 11: bài viết cảm nghĩ"], ["📋", "Bài 12: bảng danh sách lớp"], ["🔎", "Bài 13: sửa lỗi chính tả"], ["📔", "Bài 14: sổ lưu niệm hoàn chỉnh"]]),
        html: "<p>Từ kết quả thực hành trong chủ đề này, các nhóm (từ 3 đến 5 em) tập hợp và bổ sung thêm nội dung để hoàn thiện cuốn sổ lưu niệm của lớp.</p>", tip: "Chủ đề 5 giống một dự án: mỗi bài làm một phần." },
      { t: "read", title: "Chèn nội dung từ tệp khác", fig: FIG.chain([["➕", "1. Nháy thẻ Insert"], ["📦", "2. Nhóm Text, chọn Object"], ["📄", "3. Chọn Text from File…"]]),
        html: "<p>Khởi động tệp văn bản mới, rồi lần lượt chèn các tệp đã có (bài viết cảm nghĩ, danh sách thành viên,…) vào một tệp tên <b>Soluuniem.docx</b>.</p>", tip: "Không cần gõ lại: chèn cả tệp vào là xong!" },
      Q("Để chèn nội dung của một tệp văn bản khác vào tệp đang soạn, em chọn", ["Insert → Object → Text from File…", "File → Print.", "Home → Replace.", "Page Layout → Margins."], "Hình 5.25 SGK trang 67."),
      Q("Sổ lưu niệm được làm theo nhóm khoảng", ["3 đến 5 em.", "1 em.", "cả trường.", "20 em."], "Nhiệm vụ SGK trang 67.")
    ]},
    { id: "c2", emoji: "🎨", min: 5, title: "Bổ sung và làm đẹp", sub: "Bước 2: dùng mọi kĩ năng đã học", sec: "14.1", pages: [
      { t: "read", title: "Hộp đồ nghề của em", fig: FIG.cards([["🔤", "Định dạng chữ", "màu sắc, cỡ chữ"], ["↔️", "Căn lề đoạn", "Home › Paragraph"], ["📄", "Hướng trang, lề trang", "Page Layout › Page Setup"], ["🖼️", "Thêm hình ảnh", "Insert › Picture"], ["📋", "Chèn bảng", "Insert › Table"], ["🔁", "Tìm kiếm, thay thế", "Home › Editing"]], 3),
        html: "<p>Xem lại sơ đồ tư duy ở Bài 10 để rà soát nội dung đã đủ chưa. Phân công các bạn thu thập thông tin, hình ảnh về thầy cô, các hoạt động thể thao, văn hoá, văn nghệ, tham quan,… Soạn thảo nội dung bổ sung, trình bày cô đọng với bố cục hợp lí và đẹp mắt.</p>", tip: "Đẹp nhưng không rối mắt: đừng dùng quá nhiều màu, nhiều kiểu chữ." },
      Q("Muốn trình bày danh sách thành viên với ảnh, họ tên, ngày sinh gọn gàng, em nên dùng", ["bảng.", "một đoạn văn dài.", "trang bìa.", "lệnh Print."], "Bài 12."),
      Q("Muốn biết sổ lưu niệm còn thiếu nội dung gì, em xem lại", ["sơ đồ tư duy đã tạo ở Bài 10.", "lịch sử trình duyệt.", "hộp thư rác.", "thùng rác máy tính."], "Bước 2 SGK trang 67.")
    ]},
    { id: "c3", emoji: "📕", min: 5, title: "Tạo trang bìa", sub: "Bước 3: Cover Page", sec: "14.2", pages: [
      { t: "read", title: "Trang bìa từ mẫu có sẵn", fig: `<div class="row center" style="gap:18px;align-items:center">${FIG.chain([["➕", "1. Thẻ Insert"], ["📑", "2. Nhóm Pages, chọn Cover Page"], ["🎨", "3. Chọn một mẫu"], ["✏️", "4. Sửa nội dung, thay hình"]])}</div>`,
        html: "<p>Phần mềm có nhiều mẫu trang bìa đẹp như <i>Cubicles, Exposure, Grid, Mod, Motion, Newsprint</i>,… Chọn một mẫu rồi sửa lại tiêu đề, năm học và thay hình trang bìa cho phù hợp với lớp em.</p>", tip: "Trang bìa đẹp làm mọi người muốn mở sổ ra xem!" },
      { t: "read", title: "Bìa “Sổ lưu niệm lớp 6A”", fig: FIG2.page({ title: "SỔ LƯU NIỆM<br>LỚP 6A", ta: "center", img: "👧👦🧒👩‍🏫", body: ["Năm học 2026 – 2027"], ba: "center" }),
        html: "<p>Một trang bìa thường có: tên cuốn sổ, tên lớp, năm học và một hình ảnh đẹp của lớp.</p>", tip: "Hãy tưởng tượng mở cuốn sổ này sau 50 năm!" },
      Q("Lệnh tạo trang bìa là", ["Insert → Cover Page.", "Home → Find.", "Page Layout → Size.", "File → Save."], "Hình 5.26 SGK trang 68."),
      Q("Sau khi chọn mẫu trang bìa, em cần", ["sửa lại nội dung và thay hình trang bìa.", "xoá hết văn bản.", "in ngay mà không sửa.", "đóng phần mềm."], "Bước ④ Hình 5.26.")
    ]},
    { id: "c4", emoji: "⏳", min: 5, title: "50 năm sau", sub: "Bước 4: xem lại nội dung", sec: "14.2", pages: [
      { t: "read", title: "Hãy tưởng tượng…", fig: FIG.chain([["👧", "Lớp 6A hôm nay"], ["⏳", "50 năm trôi qua"], ["👵", "Họp lớp, mở sổ lưu niệm"], ["😊", "Kỉ niệm ùa về"]]),
        html: "<p>Hãy tưởng tượng các em đã là người lớn. Cả lớp gặp lại nhau trong một lần họp lớp ở tương lai 50 năm sau. Hãy cùng xem lại cuốn sổ lưu niệm và nghĩ về câu hỏi <b>“Tại sao chúng ta lại đưa nội dung này vào sổ?”</b>.</p><p>Các nhóm chia sẻ sản phẩm, cả lớp thảo luận để cuốn sổ chung có nội dung đầy đủ và trình bày đẹp nhất.</p>", tip: "Một cuốn sổ hay là cuốn sổ có nhiều kỉ niệm thật." },
      Q("Lưu cuốn sổ lưu niệm trên máy tính có lợi gì so với chỉ in ra giấy?", ["Có bản lưu trữ phòng khi cuốn in bị hỏng, thất lạc; dễ sửa, dễ gửi.", "Không cần máy tính.", "Không ai xem được.", "Giấy in đẹp hơn."], "Lời bạn Khoa ở Bài 11."),
      Q("Kĩ năng nào KHÔNG cần dùng khi hoàn thiện sổ lưu niệm?", ["Gửi thư rác cho người lạ.", "Định dạng văn bản.", "Tạo bảng.", "Tìm kiếm và thay thế."], "Thư rác không liên quan, lại không an toàn.")
    ]}
  ],
  questions: [
    { sec: "14.1", q: "Lệnh Text from File… nằm trong", opts: ["thẻ Insert, nhóm Text, mục Object.", "thẻ Home, nhóm Editing.", "thẻ File, lệnh Print.", "thẻ Page Layout, nhóm Page Setup."], ans: 0, ex: "Hình 5.25." },
    { sec: "14.1", q: "Tên tệp tập hợp nội dung sổ lưu niệm trong SGK là", opts: ["Soluuniem.docx", "CamNghiVeBan.docx", "kemsuachua-xoai.docx", "SoLuuNiem.emm"], ans: 0, ex: "SoLuuNiem.emm là tệp sơ đồ tư duy." },
    { sec: "14.2", q: "Cover Page dùng để", opts: ["tạo trang bìa.", "chèn bảng.", "tìm kiếm.", "in văn bản."], ans: 0, ex: "Cover: bìa; Page: trang." },
    { sec: "14.1", q: "Thay mọi chữ “6a” viết sai thành “6A” trong sổ, em dùng", opts: ["Replace All.", "Merge Cells.", "Cover Page.", "Orientation."], ans: 0, ex: "Tìm kiếm và Thay thế." },
    { sec: "14.1", q: "Muốn tiêu đề bài viết nằm giữa dòng, em dùng", opts: ["căn giữa.", "căn thẳng lề phải.", "Delete Rows.", "Cover Page."], ans: 0, ex: "Bài 11." },
    { sec: "14.2", q: "Ở bước 4, câu hỏi cả lớp cùng suy nghĩ là", opts: ["Tại sao chúng ta lại đưa nội dung này vào sổ?", "Máy in nào rẻ nhất?", "Ai gõ phím nhanh nhất?", "Trang web nào nhiều quảng cáo nhất?"], ans: 0, ex: "SGK trang 68." }
  ],
  facts: [["📸", "Những cuốn kỉ yếu đầu tiên ở trường học xuất hiện từ thế kỉ 19, khi còn phải dán ảnh bằng tay."], ["💾", "Tệp .docx thật ra là một thư mục nén chứa chữ, hình và cách định dạng."], ["🌏", "Một cuốn sổ lưu niệm số có thể gửi cho bạn ở bất kì đâu trên thế giới qua thư điện tử."], ["🧠", "Làm việc nhóm giúp mỗi bạn học thêm kĩ năng của bạn khác."]],
  game: { kind: "sort", title: "Xưởng làm sổ lưu niệm", emoji: "🏭", sub: "Việc này dùng công cụ nào?", rounds: [
    { groups: ["🧠 Sơ đồ tư duy", "📝 Định dạng", "📋 Bảng", "🔎 Tìm, thay"], items: [["Lên kế hoạch nội dung sổ", 0], ["Ghi ý tưởng theo nhánh", 0], ["Căn giữa tiêu đề", 1], ["Chọn hướng trang đứng", 1], ["Đặt lề trang Normal", 1], ["Danh sách ảnh, họ tên, ngày sinh", 2], ["Gộp ô cho ảnh thầy giáo", 2], ["Sửa “ko” thành “không”", 3], ["Đổi “dưa hấu” thành “xoài”", 3]] },
    { groups: ["➕ Thẻ Insert", "🏠 Thẻ Home", "📄 Thẻ Page Layout"], items: [["Cover Page", 0], ["Table", 0], ["Picture", 0], ["Text from File", 0], ["Căn lề đoạn (Paragraph)", 1], ["Find, Replace (Editing)", 1], ["Orientation", 2], ["Margins", 2], ["Size", 2]] }] }
});

/* ======================= BÀI 17. CHƯƠNG TRÌNH MÁY TÍNH ======================= */
const SC_SUM = [["ev", "khi nhấn vào 🏁"], ["looks", "nói <i>Cùng làm toán nhé!</i> trong 2 giây"], ["sense", "hỏi <i>Nhập số a:</i> và đợi"], ["var", "đặt <b>a</b> là <span class=\"pill\">trả lời</span>"], ["sense", "hỏi <i>Nhập số b:</i> và đợi"], ["var", "đặt <b>b</b> là <span class=\"pill\">trả lời</span>"], ["var", "đặt <b>tong</b> là <span class=\"pill g\">a + b</span>"], ["looks", "nói <i>Tổng a và b là:</i> <b>tong</b> trong 2 giây"]];
addLesson({
  id: 17, title: "Bài 17. Chương trình máy tính", emoji: "🐱", color: "#fff0e0",
  numbers: [["1", "ngôn ngữ trực quan đã học: Scratch"], ["3", "phần: đầu vào, xử lí, đầu ra"], ["8", "khối lệnh tính tổng hai số"], ["3", "cấu trúc: tuần tự, rẽ nhánh, lặp"]],
  goals: ["Biết chương trình là mô tả thuật toán để máy tính “hiểu” và thực hiện được", "Biết ngôn ngữ lập trình và chương trình Scratch đơn giản", "Chuyển sơ đồ khối thành chương trình Scratch"],
  sections: [
    { sec: "17.1", title: "Chương trình máy tính", page: "SGK tr.78–79", points: [
      "Máy tính không hiểu chỉ dẫn bằng ngôn ngữ tự nhiên hay sơ đồ khối. Cần dùng <b>ngôn ngữ lập trình</b>: ngôn ngữ để tạo chương trình chỉ dẫn cho máy tính.",
      "<b>Chương trình</b> là tập hợp các lệnh viết bằng ngôn ngữ lập trình, chỉ dẫn từng bước của thuật toán để máy tính thực hiện.",
      "Chương trình là mô tả thuật toán để máy tính <b>“hiểu”</b> và thực hiện được. Máy tính thực hiện công việc theo chương trình.",
      "Chương trình dựa trên dữ liệu <b>đầu vào</b>, tiến hành các bước <b>xử lí</b> để trả lại kết quả <b>đầu ra</b>."
    ]},
    { sec: "17.2", title: "Thực hành với Scratch", page: "SGK tr.79–81", points: [
      "<b>Scratch</b> là ngôn ngữ lập trình trực quan: ghép các khối lệnh như ghép hình.",
      "Ví dụ tính tổng: khi nhấn 🏁 → hỏi, đặt a → hỏi, đặt b → đặt tong = a + b → nói tổng.",
      "Bán thiệp: đầu vào tiền bán a, tiền vật liệu b. Nếu a ≥ b thì tiền lãi = a − b, ngược lại tiền lỗ = b − a (khối <b>nếu… thì… còn không thì</b>).",
      "Khối <b>lặp lại … lần</b> thể hiện cấu trúc lặp; các khối xếp từ trên xuống thể hiện cấu trúc tuần tự."
    ]}
  ],
  cards: [["Chương trình là gì?", "Tập hợp lệnh viết bằng ngôn ngữ lập trình, mô tả thuật toán cho máy tính."], ["Ngôn ngữ lập trình?", "Ngôn ngữ dùng để tạo chương trình chỉ dẫn máy tính."], ["Scratch là gì?", "Ngôn ngữ lập trình trực quan."], ["Máy tính có hiểu sơ đồ khối không?", "Không, cần viết thành chương trình."], ["Khối nếu… thì… còn không thì?", "Cấu trúc rẽ nhánh dạng đủ."], ["Khối lặp lại 10 lần?", "Cấu trúc lặp biết trước số lần."]],
  stages: [
    { id: "c1", emoji: "🗣️", min: 5, title: "Làm theo chỉ dẫn", sub: "Máy tính hiểu ngôn ngữ nào?", sec: "17.1", pages: [
      { t: "read", title: "Trò chơi “Làm theo chỉ dẫn”", fig: FIG.chain([["👧", "An có bức tranh, đưa chỉ dẫn"], ["📜", "Chỉ dẫn rõ ràng, dễ hiểu"], ["👦", "Khoa vẽ theo, không nhìn tranh"], ["🖼️", "So sánh hai bức tranh"]]),
        html: "<p>Khoa cần hiểu và thực hiện được chỉ dẫn của An. Đó là ví dụ về việc thực hiện thuật toán theo các bước liệt kê bằng <b>ngôn ngữ tự nhiên</b>.</p><p>Nhưng nếu giao thuật toán cho <b>máy tính</b> thì sao? Máy tính <b>không hiểu</b> chỉ dẫn bằng ngôn ngữ tự nhiên hay sơ đồ khối!</p>", tip: "Người hiểu tiếng Việt, máy tính hiểu ngôn ngữ lập trình." },
      { t: "read", title: "Ngôn ngữ lập trình", fig: FIG.versus(["🧑 Con người hiểu", ["Ngôn ngữ tự nhiên: “Nhập hai số a và b…”", "Sơ đồ khối"]], ["💻 Máy tính hiểu", ["Ngôn ngữ lập trình", "Ví dụ: Scratch, Python, C++…"]]),
        html: "<div class=\"keybox\">📌 <b>Ngôn ngữ lập trình</b> chính là ngôn ngữ được dùng để tạo ra chương trình chỉ dẫn cho máy tính hiểu cách thực hiện công việc.</div><p><b>Chương trình</b> là tập hợp các lệnh viết bằng ngôn ngữ lập trình nào đó, chỉ dẫn theo từng bước của thuật toán để máy tính thực hiện.</p>", tip: "Chương trình = thuật toán viết cho máy tính." },
      Q("Chương trình máy tính là", ["tập hợp các lệnh viết bằng ngôn ngữ lập trình, mô tả thuật toán để máy tính thực hiện.", "một bức tranh do máy vẽ.", "một đoạn văn bằng tiếng Việt.", "một sơ đồ khối trên giấy."], "Định nghĩa SGK trang 78."),
      Q("Câu nào SAI?", ["Máy tính thực hiện các lệnh trong chương trình theo trình tự tuỳ ý.", "Chương trình là một dãy lệnh máy tính hiểu và thực hiện được.", "Chương trình được viết bằng ngôn ngữ lập trình.", "Máy tính thực hiện công việc theo chương trình."], "Luyện tập 1 SGK trang 81: câu c sai, máy thực hiện đúng thứ tự.")
    ]},
    { id: "c2", emoji: "🧱", min: 5, title: "Chương trình Scratch đầu tiên", sub: "Tính tổng hai số", sec: "17.1", pages: [
      { t: "read", title: "Từ thuật toán đến Scratch", fig: `<div class="row center" style="gap:16px;align-items:flex-start;flex-wrap:wrap"><div class="keybox" style="max-width:260px"><b>Tính tổng hai số a, b</b><br>Đầu vào: hai số a, b<br>Đầu ra: tổng của a và b<br>1. Nhập hai số a và b<br>2. tong = a + b<br>3. Thông báo giá trị của tong</div>${FIG2.scratch(SC_SUM)}</div>`,
        html: "<p>Các khối <b>hỏi… và đợi</b>, <b>đặt… là trả lời</b> nhập dữ liệu đầu vào; khối <b>đặt tong là a + b</b> xử lí; khối <b>nói</b> thông báo đầu ra.</p>", tip: "Màu khối cho biết nhóm lệnh: vàng là sự kiện, cam là biến, xanh lá là phép toán…" },
      { t: "read", title: "Đầu vào – Xử lí – Đầu ra", fig: FIG.machine("Hỏi a, hỏi b<br><small>khối ③④⑤⑥</small>", "tong = a + b<br><small>khối ⑦</small>", "Nói tổng<br><small>khối ⑧</small>"),
        html: "<div class=\"keybox\">📌 Máy tính thực hiện công việc theo chương trình. Chương trình là mô tả thuật toán để máy tính “hiểu” và thực hiện được. Chương trình dựa trên dữ liệu <b>đầu vào</b>, tiến hành các bước <b>xử lí</b> để trả lại kết quả <b>đầu ra</b>.</div><p>Nhập a = 3, b = 5 → mèo nói: <b>Tổng a và b là: 8</b>.</p>", tip: "Giống “cỗ máy” ở Bài 15!" },
      Q("Trong chương trình tính tổng, khối “đặt tong là a + b” thuộc phần", ["xử lí.", "nhập dữ liệu đầu vào.", "thông báo đầu ra.", "sự kiện bắt đầu."], "Bước 2 của thuật toán: xử lí."),
      Q("Khối lệnh dùng để bắt đầu chương trình Scratch khi nhấn lá cờ xanh là", ["khi nhấn vào 🏁.", "nói… trong 2 giây.", "hỏi… và đợi.", "đặt… là…"], "Khối sự kiện màu vàng.")
    ]},
    { id: "c3", emoji: "💌", min: 5, title: "Bán thiệp lãi hay lỗ?", sub: "Rẽ nhánh trong Scratch", sec: "17.2", pages: [
      { t: "read", title: "Sơ đồ khối tính lãi, lỗ", fig: FIG.flow([["elip", "Bắt đầu"], ["para", "Nhập tiền bán a, vật liệu b"]]) + FIG.ifElse("a ≥ b ?", "Lãi = a − b", "Lỗ = b − a") + FIG.flow([["para", "Thông báo lãi hoặc lỗ"], ["elip", "Kết thúc"]]),
        html: "<p>An, Minh, Khoa làm thiệp chúc mừng ngày Nhà giáo Việt Nam để bán lấy tiền mua sách tặng các bạn vùng khó khăn. Gọi số tiền bán được là <b>a</b>, tiền mua vật liệu là <b>b</b>. Nếu a ≥ b thì <b>tiền lãi = a − b</b>, ngược lại <b>tiền lỗ = b − a</b>.</p>", tip: "Đầu vào: a, b. Đầu ra: tiền lãi hoặc lỗ." },
      { t: "read", title: "Chương trình Scratch", fig: FIG2.scratch([["ev", "khi nhấn vào 🏁"], ["sense", "hỏi <i>Nhập số tiền bán:</i> và đợi"], ["var", "đặt <b>a</b> là <span class=\"pill\">trả lời</span>"], ["sense", "hỏi <i>Nhập số tiền mua vật liệu:</i> và đợi"], ["var", "đặt <b>b</b> là <span class=\"pill\">trả lời</span>"], ["ctrl", "nếu <span class=\"pill g\">a &gt; b</span> hoặc <span class=\"pill g\">a = b</span> thì"], ["looks", "nói <i>Số tiền lãi là:</i> <span class=\"pill g\">a − b</span>", 1], ["ctrl", "còn không thì"], ["looks", "nói <i>Số tiền lỗ là:</i> <span class=\"pill g\">b − a</span>", 1]]),
        html: "<p>Hình thoi trong sơ đồ khối tương ứng với khối <b>nếu… thì… còn không thì</b> – cấu trúc rẽ nhánh dạng đủ (Bài 16). Scratch không có sẵn phép ≥ nên dùng “a &gt; b <b>hoặc</b> a = b”.</p><p>Ví dụ: a = 150 000, b = 100 000 → mèo nói <b>Số tiền lãi là: 50 000</b>.</p>", tip: "Mỗi hình trong sơ đồ khối ↔ một nhóm khối lệnh Scratch." },
      Q("Bán được 80 000 đồng, mua vật liệu hết 100 000 đồng. Chương trình thông báo", ["Số tiền lỗ là: 20 000.", "Số tiền lãi là: 20 000.", "Số tiền lãi là: 180 000.", "Số tiền lỗ là: 180 000."], "a < b nên lỗ = b − a = 20 000."),
      Q("Khối “nếu… thì… còn không thì” thể hiện cấu trúc", ["rẽ nhánh dạng đủ.", "tuần tự.", "lặp.", "rẽ nhánh dạng thiếu."], "Có hai nhánh: thì và còn không thì.")
    ]},
    { id: "c4", emoji: "🔁", min: 5, title: "Đọc hiểu chương trình", sub: "Điểm trung bình, mèo đi dạo", sec: "17.2", pages: [
      { t: "read", title: "Chương trình tính điểm trung bình", fig: FIG2.scratch([["ev", "khi nhấn vào 🏁"], ["looks", "nói <i>Tính điểm trung bình</i> trong 2 giây"], ["sense", "hỏi <i>Nhập điểm toán:</i> và đợi"], ["var", "đặt <b>a</b> là <span class=\"pill\">trả lời</span>"], ["sense", "hỏi <i>Nhập điểm văn:</i> và đợi"], ["var", "đặt <b>b</b> là <span class=\"pill\">trả lời</span>"], ["sense", "hỏi <i>Nhập điểm tiếng anh:</i> và đợi"], ["var", "đặt <b>c</b> là <span class=\"pill\">trả lời</span>"], ["var", "đặt <b>DTB</b> là <span class=\"pill g\">(a + b + c) / 3</span>"], ["ctrl", "nếu <span class=\"pill g\">DTB &gt; 8.0</span> thì"], ["looks", "nói <i>Bạn được thưởng ngôi sao</i>", 1], ["ctrl", "còn không thì"], ["looks", "nói <i>Bạn cố gắng lên nhé</i>", 1]]),
        html: "<p>Đầu vào: điểm toán a, điểm văn b, điểm tiếng Anh c. Xử lí: DTB = (a + b + c) / 3. Đầu ra: lời khen hoặc lời động viên.</p><p>Ví dụ: a = 9, b = 8, c = 10 → DTB = 27 / 3 = <b>9</b> &gt; 8.0 → <b>Bạn được thưởng ngôi sao</b>.</p>", tip: "Chương trình có cả tuần tự và rẽ nhánh." },
      { t: "read", title: "Mèo đi dạo", fig: FIG2.scratch([["ev", "khi nhấn vào 🏁"], ["looks", "nói <i>Xin chào!</i> trong 2 giây"], ["ctrl", "lặp lại <b>10</b> lần"], ["motion", "di chuyển 10 bước", 1], ["sound", "chơi trống 1 trong 0.25 nhịp", 1], ["motion", "chỉnh kiểu quay thành trái-phải", 1], ["motion", "nếu chạm biên, bật lại", 1]]),
        html: "<p>Mèo chào, rồi <b>lặp lại 10 lần</b>: đi 10 bước, gõ trống, chạm biên thì quay lại. Chương trình dùng cấu trúc <b>tuần tự</b> (các khối xếp nối nhau) và cấu trúc <b>lặp</b> (khối lặp lại 10 lần).</p>", tip: "Mèo đi tổng cộng 10 × 10 = 100 bước." },
      Q("Chương trình tính điểm trung bình với a = 6, b = 7, c = 8 sẽ nói", ["Bạn cố gắng lên nhé.", "Bạn được thưởng ngôi sao.", "Xin chào!", "Số tiền lãi là: 21."], "DTB = 21 / 3 = 7, không lớn hơn 8.0."),
      Q("Trong chương trình mèo đi dạo, khối “lặp lại 10 lần” thể hiện cấu trúc", ["lặp.", "rẽ nhánh.", "tuần tự.", "không cấu trúc nào."], "Luyện tập 3 SGK trang 81.")
    ]}
  ],
  questions: [
    { sec: "17.1", q: "Ngôn ngữ lập trình là", opts: ["ngôn ngữ dùng để tạo chương trình chỉ dẫn cho máy tính.", "tiếng Việt.", "ngôn ngữ kí hiệu tay.", "sơ đồ khối."], ans: 0, ex: "SGK trang 78." },
    { sec: "17.1", q: "Máy tính có thể hiểu trực tiếp chỉ dẫn viết bằng", opts: ["ngôn ngữ lập trình.", "ngôn ngữ tự nhiên.", "sơ đồ khối vẽ trên giấy.", "lời nói thông thường."], ans: 0, ex: "Máy tính cần chương trình." },
    { sec: "17.2", q: "Scratch là", opts: ["ngôn ngữ lập trình trực quan.", "phần mềm soạn thảo văn bản.", "máy tìm kiếm.", "trình duyệt web."], ans: 0, ex: "SGK trang 79." },
    { sec: "17.1", q: "Chương trình dựa trên … tiến hành các bước xử lí để trả lại kết quả đầu ra.", opts: ["dữ liệu đầu vào", "màn hình", "máy in", "bàn phím"], ans: 0, ex: "Ghi nhớ SGK trang 79." },
    { sec: "17.2", q: "Trong Scratch, khối “hỏi … và đợi” dùng để", opts: ["nhận dữ liệu đầu vào từ người dùng.", "thông báo kết quả.", "lặp lại lệnh.", "kết thúc chương trình."], ans: 0, ex: "Câu trả lời được lưu trong “trả lời”." },
    { sec: "17.2", q: "Chương trình tính tổng: nhập a = 12, b = 30. Mèo nói", opts: ["Tổng a và b là: 42", "Tổng a và b là: 1230", "Tổng a và b là: 18", "Tổng a và b là: 360"], ans: 0, ex: "12 + 30 = 42." }
  ],
  facts: [["🐱", "Scratch do Viện Công nghệ Massachusetts (MIT, Mỹ) tạo ra năm 2007, chú mèo cam là linh vật của Scratch."], ["👩‍💻", "Ada Lovelace được coi là người viết chương trình máy tính đầu tiên, từ năm 1843!"], ["🐍", "Python, ngôn ngữ lập trình rất phổ biến, được đặt tên theo một chương trình hài của Anh chứ không phải con trăn."], ["🌍", "Hàng chục triệu bạn nhỏ trên thế giới đã chia sẻ dự án Scratch của mình lên mạng."]],
  game: { kind: "scratch", title: "Xếp khối Scratch", emoji: "🧱", sub: "Ghép khối lệnh rồi bấm cờ xanh" }
});
