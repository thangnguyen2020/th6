/* =========================================================
   BÀI HỌC THEO CHẶNG – bám SGK Tin học 6 (Kết nối tri thức)
   Mỗi bài: 4 chặng chính (~20 phút) + Thử thách của Bông + chặng thưởng.
   Mỗi chặng là một dãy "trang":
     { t: "read", title, html, fig, tip }   – đọc lý thuyết, có hình minh hoạ
     { t: "q", q, opts, ans, ex }            – câu hỏi nhỏ, phản hồi ngay
   ========================================================= */

/* ---------- các hàm vẽ hình minh hoạ ---------- */
const FIG = {
  /* chuỗi các khối nối bằng mũi tên: [["💻","Máy tính"], ...] */
  chain(items, vertical) {
    return `<div class="fig-chain ${vertical ? "v" : ""}">${items.map((it, i) =>
      `${i ? '<div class="arr">➜</div>' : ""}<div class="node"><div class="e">${it[0]}</div><div>${it[1]}</div></div>`).join("")}</div>`;
  },
  /* lưới thẻ: [["🌐","Tiêu đề","mô tả"], ...] */
  cards(items, cols) {
    return `<div class="fig-cards" style="--cols:${cols || 3}">${items.map(it =>
      `<div class="fc"><div class="e">${it[0]}</div><div class="h">${it[1]}</div>${it[2] ? `<div class="d">${it[2]}</div>` : ""}</div>`).join("")}</div>`;
  },
  /* hai cột so sánh */
  versus(a, b) {
    const col = (c, cls) => `<div class="vs-col ${cls}"><div class="h">${c[0]}</div><ul>${c[1].map(x => `<li>${x}</li>`).join("")}</ul></div>`;
    return `<div class="fig-vs">${col(a, "good")}${col(b, "bad")}</div>`;
  },
  /* máy biến đầu vào thành đầu ra */
  machine(inp, proc, out) {
    return `<div class="fig-machine">
      <div class="io in"><div class="lab">ĐẦU VÀO</div>${inp}</div><div class="arr">➜</div>
      <div class="io proc"><div class="lab">XỬ LÍ</div>${proc}</div><div class="arr">➜</div>
      <div class="io out"><div class="lab">ĐẦU RA</div>${out}</div></div>`;
  },
  /* bảng theo dõi giá trị qua từng vòng lặp */
  trace(head, rows) {
    return `<table class="fig-trace"><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  },
  /* sơ đồ khối dạng dọc. nodes: [["elip"|"para"|"rect","nội dung"], ...] */
  flow(nodes) {
    const W = 360, H = 46, gap = 30;
    const fills = { elip: "#f9c6dc", para: "#b9ebc4", rect: "#ffe9a8" };
    let y = 10, out = "";
    nodes.forEach(([s, t], i) => {
      const x = (W - 260) / 2;
      if (s === "elip") out += `<ellipse cx="${W / 2}" cy="${y + H / 2}" rx="110" ry="${H / 2}" fill="${fills.elip}" stroke="#23264f" stroke-width="2"/>`;
      if (s === "para") out += `<polygon points="${x + 22},${y} ${x + 260},${y} ${x + 238},${y + H} ${x},${y + H}" fill="${fills.para}" stroke="#23264f" stroke-width="2"/>`;
      if (s === "rect") out += `<rect x="${x}" y="${y}" width="260" height="${H}" fill="${fills.rect}" stroke="#23264f" stroke-width="2"/>`;
      out += `<text x="${W / 2}" y="${y + H / 2 + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="#23264f">${t}</text>`;
      if (i < nodes.length - 1) out += `<line x1="${W / 2}" y1="${y + H}" x2="${W / 2}" y2="${y + H + gap - 4}" stroke="#23264f" stroke-width="2.5" marker-end="url(#fa)"/>`;
      y += H + gap;
    });
    return `<svg class="fig-svg narrow" viewBox="0 0 ${W} ${y - gap + 20}"><defs><marker id="fa" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto"><path d="M0,0 L12,6 L0,12 z" fill="#23264f"/></marker><marker id="fax" markerWidth="1" markerHeight="1"><path d="M0,0 L10,5 L0,10 z" fill="#23264f"/></marker></defs>${out}</svg>`;
  },
  /* chú giải các hình khối */
  shapes() {
    const S = [
      ['<ellipse cx="60" cy="25" rx="52" ry="20" fill="#f9c6dc" stroke="#23264f" stroke-width="3"/>', "Hình elip", "Bắt đầu hoặc Kết thúc"],
      ['<polygon points="24,6 114,6 96,44 6,44" fill="#b9ebc4" stroke="#23264f" stroke-width="3"/>', "Hình bình hành", "Đầu vào hoặc Đầu ra (nhập, in)"],
      ['<rect x="8" y="6" width="104" height="38" fill="#ffe9a8" stroke="#23264f" stroke-width="3"/>', "Hình chữ nhật", "Bước xử lí, tính toán"],
      ['<polygon points="60,2 116,25 60,48 4,25" fill="#9fe3a8" stroke="#23264f" stroke-width="3"/>', "Hình thoi", "Kiểm tra điều kiện (2 hướng Đúng/Sai)"],
      ['<line x1="8" y1="25" x2="98" y2="25" stroke="#23264f" stroke-width="4"/><polygon points="114,25 96,15 96,35" fill="#23264f"/>', "Mũi tên", "Trình tự (hướng) thực hiện"]
    ];
    return `<div class="fig-cards" style="--cols:5">${S.map(s => `<div class="fc"><svg viewBox="0 0 120 50" style="width:110px;height:46px">${s[0]}</svg><div class="h">${s[1]}</div><div class="d">${s[2]}</div></div>`).join("")}</div>`;
  },
  defs: '<defs><marker id="fb" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto"><path d="M0,0 L12,6 L0,12 z" fill="#23264f"/></marker><marker id="fbx" markerWidth="1" markerHeight="1"><path d="M0,0 L10,5 L0,10 z" fill="#23264f"/></marker></defs>',
  dia(cx, cy, t, w = 92) { return `<polygon points="${cx},${cy - 32} ${cx + w},${cy} ${cx},${cy + 32} ${cx - w},${cy}" fill="#9fe3a8" stroke="#23264f" stroke-width="2.5"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="15" font-weight="800" fill="#23264f">${t}</text>`; },
  box(x, y, w, t) { return `<rect x="${x}" y="${y}" width="${w}" height="40" fill="#ffe9a8" stroke="#23264f" stroke-width="2.5"/><text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" font-size="15" font-weight="800" fill="#23264f">${t}</text>`; },
  ln(pts, arrow) { return `<polyline points="${pts}" fill="none" stroke="#23264f" stroke-width="2.5" ${arrow ? 'marker-end="url(#fb)"' : ""}/>`; },
  lb(x, y, t, c) { return `<text x="${x}" y="${y}" font-size="14" font-weight="800" fill="${c || "#23264f"}">${t}</text>`; },
  /* Hình 6.6 – tuần tự */
  seq(a = ["Lệnh 1", "Lệnh 2", "Lệnh 3"]) {
    return `<svg class="fig-svg narrow" viewBox="0 0 260 230">${this.defs}${this.ln("130,0 130,18", 1)}${this.box(50, 20, 160, a[0])}${this.ln("130,60 130,88", 1)}${this.box(50, 90, 160, a[1])}${this.ln("130,130 130,158", 1)}${this.box(50, 160, 160, a[2])}${this.ln("130,200 130,226", 1)}</svg>`;
  },
  /* Hình 6.7 – rẽ nhánh dạng thiếu */
  ifThen(cond = "Điều kiện?", act = "Lệnh") {
    return `<svg class="fig-svg narrow" viewBox="0 0 340 260">${this.defs}${this.ln("190,0 190,22", 1)}${this.dia(190, 56, cond)}
      ${this.ln("98,56 60,56 60,128", 1)}${this.lb(66, 48, "Đúng", "#2f7a2f")}${this.box(0, 130, 130, act)}
      ${this.ln("190,88 190,212")}${this.lb(198, 120, "Sai: bỏ qua", "#b33437")}
      ${this.ln("65,170 65,200 186,200")}${this.ln("190,212 190,256", 1)}</svg>`;
  },
  /* Hình 6.8 – rẽ nhánh dạng đủ */
  ifElse(cond = "Điều kiện?", a = "Lệnh 1", b = "Lệnh 2") {
    return `<svg class="fig-svg narrow" viewBox="0 0 380 250">${this.defs}${this.ln("190,0 190,22", 1)}${this.dia(190, 56, cond)}
      ${this.ln("98,56 70,56 70,118", 1)}${this.lb(66, 46, "Đúng", "#2f7a2f")}${this.ln("282,56 310,56 310,118", 1)}${this.lb(296, 46, "Sai", "#b33437")}
      ${this.box(5, 120, 130, a)}${this.box(245, 120, 130, b)}
      ${this.ln("70,160 70,200 310,200 310,160")}${this.ln("190,200 190,246", 1)}</svg>`;
  },
  /* Hình 6.9 – lặp */
  loop(cond = "Điều kiện?", act = "Lệnh") {
    return `<svg class="fig-svg narrow" viewBox="0 0 360 270">${this.defs}${this.ln("170,0 170,38", 1)}${this.dia(170, 72, cond)}
      ${this.ln("170,104 170,148", 1)}${this.lb(178, 132, "Đúng", "#2f7a2f")}${this.box(85, 150, 170, act)}
      ${this.ln("170,190 170,215 30,215 30,40 166,40", 1)}${this.lb(34, 120, "lặp lại", "#d9789f")}
      ${this.ln("262,72 320,72 320,262", 1)}${this.lb(290, 64, "Sai", "#b33437")}${this.lb(210, 250, "kết thúc lặp", "#b33437")}</svg>`;
  },
  /* sơ đồ khối thuật toán tính trung bình cộng (Hình 6.3) */
  avgFlow() {
    return this.flow([["elip", "Bắt đầu"], ["para", "Nhập a, b"], ["rect", "Tổng = a + b"], ["rect", "TBC = Tổng : 2"], ["para", "In TBC"], ["elip", "Kết thúc"]]);
  }
};

const LESSON_PLAN = {
  /* ======================= BÀI 5. INTERNET ======================= */
  5: {
    goals: ["Biết Internet là gì", "Biết 4 đặc điểm chính và 4 đặc điểm khác của Internet", "Biết 5 lợi ích chính của Internet và cách dùng an toàn"],
    stages: [
      { id: "c1", emoji: "🌐", min: 5, title: "Internet là gì?", sub: "Mạng của các mạng máy tính", sec: "5.1", pages: [
        { t: "read", title: "Câu chuyện mở đầu", fig: FIG.chain([["🧑‍💼", "Mẹ An cần đi công tác gấp"], ["🏢", "Không kịp ra phòng vé"], ["💻", "Đặt vé, thanh toán trên Internet"], ["✈️", "Có vé ngay!"]]),
          html: "<p><b>An:</b> Mẹ tớ có việc gấp cần đi công tác ngay nhưng bận quá, chưa đến phòng vé máy bay được.</p><p><b>Minh:</b> Quá đơn giản! Mẹ bạn có thể đặt vé trên <b>Internet</b> mà không cần đến phòng vé. Các hãng hàng không đăng tin về chuyến bay, giờ bay, giá vé trên Internet.</p><p>Vậy Internet là gì mà “thần kì” vậy? Mình cùng tìm hiểu nhé!</p>",
          tip: "Bài 5 nằm ở SGK trang 22–25. Mở sách ra học cùng Bông nhé!" },
        { t: "read", title: "Internet là “mạng của các mạng”", fig: FIG.cards([["🏠", "Mạng ở nhà", "điện thoại, máy tính, ti vi"], ["🏫", "Mạng ở trường", "phòng máy, thư viện"], ["🏢", "Mạng công ty", "ngân hàng, bệnh viện"], ["🌏", "Nối tất cả lại", "trên khắp thế giới"]], 4),
          html: "<p>Ở Bài 4 em đã biết: nhiều máy tính nối với nhau thành một <b>mạng máy tính</b>.</p><p>Các tổ chức và cá nhân trên khắp thế giới nối các mạng máy tính của họ lại thành một mạng khổng lồ. Đó là <b>Internet</b>.</p><div class=\"keybox\">📌 <b>Internet là mạng liên kết các mạng máy tính trên khắp thế giới.</b></div>",
          tip: "Mẹo nhớ: Inter (giữa, liên kết) + net (mạng) = mạng liên kết các mạng." },
        { t: "read", title: "Làm sao để vào được Internet?", fig: FIG.chain([["💻", "Máy tính, điện thoại"], ["📶", "Bộ phát Wi-Fi, dây cáp"], ["🏢", "Nhà cung cấp dịch vụ Internet<br><small>VNPT, Viettel, FPT…</small>"], ["🌐", "Internet"]]),
          html: "<p>Máy tính muốn vào Internet phải được kết nối qua một <b>nhà cung cấp dịch vụ Internet</b> (tiếng Anh: <i>Internet Service Provider</i>, viết tắt là <b>ISP</b>).</p><p>Gia đình em <b>đăng kí</b> với nhà cung cấp → nhà cung cấp <b>lắp đặt</b> đường truyền và <b>cấp quyền</b> truy cập → cả nhà kết nối và dùng Internet.</p>",
          tip: "Viettel, VNPT, FPT không phải là Internet. Họ là người “mở cửa” cho nhà em đi vào Internet." },
        { t: "q", q: "Gia đình Bin đăng kí gói cước với FPT để được lắp mạng và truy cập Internet. FPT lúc này là", opts: ["nhà cung cấp dịch vụ Internet.", "một dịch vụ thông tin trên Internet.", "chủ sở hữu của Internet.", "một trang web."], ans: 0, ex: "FPT, VNPT, Viettel là các nhà cung cấp dịch vụ Internet (ISP)." },
        { t: "read", title: "Vào Internet để làm gì?", fig: FIG.cards([["🔍", "Tìm kiếm", "tìm tài liệu học tập"], ["📤", "Chia sẻ", "chia sẻ ảnh, video"], ["🗄️", "Lưu trữ", "cất bài tập lên mạng"], ["💬", "Trao đổi", "nhắn tin, gửi thư"]], 4),
          html: "<p>Người sử dụng truy cập Internet để <b>tìm kiếm, chia sẻ, lưu trữ và trao đổi</b> thông tin.</p>",
          tip: "4 việc: Tìm – Chia – Lưu – Trao. Đọc to 3 lần là nhớ!" },
        { t: "q", q: "Việc nào sau đây CẦN có Internet, không thể làm chỉ với mạng trong phòng máy của trường?", opts: ["Gọi video cho ông bà ở tỉnh khác.", "In bài bằng máy in của phòng máy.", "Gửi tệp sang máy bạn ngồi cạnh.", "Mở thư mục dùng chung của phòng máy."], ans: 0, ex: "Ông bà ở tỉnh khác, ngoài mạng phòng máy, nên phải đi qua Internet." }
      ]},
      { id: "c2", emoji: "🧰", min: 5, title: "Các dịch vụ trên Internet", sub: "WWW, thư điện tử, mạng xã hội…", sec: "5.1", pages: [
        { t: "read", title: "6 dịch vụ hay dùng", fig: FIG.cards([
            ["🌐", "Mạng thông tin toàn cầu (WWW)", "Xem trang web của trường, đọc tin tức"],
            ["🔍", "Tìm kiếm thông tin", "Gõ từ khoá “cách trồng cây đậu”"],
            ["✉️", "Thư điện tử", "Gửi bài cho cô kèm tệp đính kèm"],
            ["👥", "Mạng xã hội", "Đăng ảnh, bạn bè bình luận"],
            ["☁️", "Lưu trữ trực tuyến", "Cất ảnh lên Google Drive, OneDrive"],
            ["🛒", "Thương mại điện tử", "Mua sách, thanh toán trên mạng"]], 3),
          html: "<p><b>Dịch vụ</b> là những “việc” Internet làm giúp em. Ngoài 6 dịch vụ trên, SGK còn kể: điện thoại, phát thanh, truyền hình, trao đổi dữ liệu, kinh doanh,…</p>",
          tip: "6 dịch vụ ứng với 6 câu ghép đôi trong đề cương (câu 8). Nhớ kĩ ví dụ đi kèm nhé!" },
        { t: "read", title: "⚠️ Bẫy hay gặp: WWW không phải là Internet", fig: FIG.cards([["🛣️", "Internet", "giống hệ thống đường sá"], ["🚗", "WWW", "một loại xe chạy trên đường"], ["🚌", "Thư điện tử", "một loại xe khác"], ["🚚", "Mạng xã hội", "thêm một loại xe nữa"]], 4),
          html: "<p><b>WWW</b> (World Wide Web, mạng thông tin toàn cầu) chỉ là <b>một dịch vụ</b> chạy trên Internet, giống như ô tô chạy trên đường. Đường không phải là ô tô!</p><p>Còn <b>bộ định tuyến Wi-Fi</b>, <b>dây cáp mạng</b> là <b>thiết bị</b>, không phải dịch vụ.</p>",
          tip: "Thấy “WWW chính là Internet” → chọn SAI ngay nhé!" },
        { t: "q", q: "Em cất ảnh gia đình lên OneDrive để không bị mất khi hỏng máy. Em đang dùng dịch vụ", opts: ["lưu trữ trực tuyến.", "thư điện tử.", "thương mại điện tử.", "mạng xã hội."], ans: 0, ex: "OneDrive, Google Drive là dịch vụ lưu trữ trực tuyến." },
        { t: "q", q: "Bố đặt mua bút màu cho em và thanh toán ngay trên trang bán hàng. Bố đang dùng dịch vụ", opts: ["thương mại điện tử.", "tìm kiếm thông tin.", "lưu trữ trực tuyến.", "thư điện tử."], ans: 0, ex: "Mua bán, thanh toán trên mạng là thương mại điện tử." },
        { t: "q", q: "Mục nào sau đây KHÔNG phải là dịch vụ trên Internet?", opts: ["Bộ định tuyến Wi-Fi.", "Mạng xã hội.", "Thư điện tử.", "Tìm kiếm thông tin."], ans: 0, ex: "Bộ định tuyến Wi-Fi là thiết bị mạng, không phải dịch vụ." }
      ]},
      { id: "c3", emoji: "🌟", min: 5, title: "8 đặc điểm của Internet", sub: "4 đặc điểm chính + 4 đặc điểm khác", sec: "5.2", pages: [
        { t: "read", title: "4 đặc điểm CHÍNH", fig: FIG.cards([
            ["🌍", "Tính toàn cầu", "Hơn 1/3 dân số thế giới, ở hầu hết các quốc gia, dùng Internet."],
            ["⚡", "Tính tương tác", "Nhận và gửi thông tin ngay tức thì. Sách báo, ti vi chỉ truyền một chiều."],
            ["🚪", "Tính dễ tiếp cận", "Tìm, lưu, trao đổi thông tin thuận lợi, nhanh, mọi lúc, mọi nơi."],
            ["🙅", "Tính không chủ sở hữu", "Không thuộc sở hữu hay do một tổ chức, cá nhân nào điều hành."]], 2),
          html: "<div class=\"keybox\">🔑 Mẹo nhớ 4 đặc điểm chính: <b>“Toàn – Tương – Dễ – Không”</b></div>",
          tip: "Bạn ở Hà Nội và bạn ở Pháp cùng xem một video → toàn cầu. Bình luận, có trả lời sau vài giây → tương tác." },
        { t: "q", q: "Em đăng tranh vẽ lên mạng và vài giây sau đã có bạn bình luận khen. Đây là đặc điểm nào?", opts: ["Tính tương tác.", "Tính lưu trữ.", "Tính không chủ sở hữu.", "Tính ẩn danh."], ans: 0, ex: "Gửi và nhận phản hồi gần như ngay lập tức → tương tác." },
        { t: "read", title: "4 đặc điểm KHÁC", fig: FIG.cards([
            ["🔄", "Tính cập nhật", "Thông tin được cập nhật thường xuyên (tỉ số bóng đá đổi ngay)."],
            ["🗄️", "Tính lưu trữ", "Thông tin lưu thường trực, sao chép nhanh và dễ dàng."],
            ["🎨", "Tính đa dạng", "Văn bản, âm thanh, hình ảnh, video,…"],
            ["🎭", "Tính ẩn danh", "Có thể dùng bí danh thay cho tên thật (tên “SieuNhanXanh”)."]], 2),
          html: "<div class=\"keybox\">🔑 Mẹo nhớ 4 đặc điểm khác: <b>“Cập – Lưu – Đa – Ẩn”</b></div><p>Tổng cộng: <b>4 + 4 = 8</b> đặc điểm. Đề hay hỏi: “Đặc điểm nào KHÔNG thuộc 4 đặc điểm chính?” → chọn một trong “Cập – Lưu – Đa – Ẩn”.</p>",
          tip: "Tính ẩn danh cho phép dùng bí danh, nhưng KHÔNG được dùng để nói xấu, xúc phạm người khác." },
        { t: "q", q: "Ảnh chụp từ năm lớp 1 vẫn còn trên mạng, em sao chép sang máy mới chỉ trong vài giây. Đây là", opts: ["tính lưu trữ.", "tính tương tác.", "tính toàn cầu.", "tính cập nhật."], ans: 0, ex: "Lưu thường trực, sao chép nhanh → tính lưu trữ." },
        { t: "q", q: "Đặc điểm nào KHÔNG thuộc bốn đặc điểm chính của Internet?", opts: ["Tính đa dạng.", "Tính toàn cầu.", "Tính dễ tiếp cận.", "Tính không chủ sở hữu."], ans: 0, ex: "Đa dạng thuộc nhóm đặc điểm khác (Cập – Lưu – Đa – Ẩn)." }
      ]},
      { id: "c4", emoji: "💡", min: 5, title: "Lợi ích và dùng Internet an toàn", sub: "5 lợi ích, nên và không nên", sec: "5.3", pages: [
        { t: "read", title: "5 lợi ích của Internet", fig: FIG.cards([
            ["⚡", "Trao đổi thông tin", "nhanh chóng, hiệu quả"], ["🎓", "Học tập, làm việc", "trực tuyến"], ["📚", "Nguồn tài liệu", "phong phú"],
            ["🏪", "Tiện ích", "phục vụ đời sống"], ["🎮", "Vui chơi", "giải trí"]], 5),
          html: "<p>Trong SGK, các bạn kể: “Tớ sẽ học tiếng Anh trực tuyến”, “Tớ có thể xem phim, nghe nhạc, chơi trò chơi”, “Tớ sẽ tìm tư liệu cho bài tập nhóm”, “Tớ dùng thư điện tử gửi thư cho bạn bè ở khắp nơi”.</p><p>Nhờ những lợi ích đó, Internet góp phần thúc đẩy xã hội phát triển.</p>",
          tip: "5 lợi ích như 5 ngón tay trên bàn tay. Đếm từng ngón để nhớ nhé! ✋" },
        { t: "q", q: "Bạn Mai học tiếng Anh trực tuyến với cô giáo ở nước ngoài. Đây là lợi ích nào của Internet?", opts: ["Học tập và làm việc trực tuyến.", "Là phương tiện vui chơi, giải trí.", "Tính không chủ sở hữu.", "Tính ẩn danh."], ans: 0, ex: "Học qua mạng → học tập và làm việc trực tuyến. (Tính… là đặc điểm, không phải lợi ích.)" },
        { t: "read", title: "Dùng Internet thông minh", fig: FIG.versus(
            ["✅ NÊN LÀM", ["Cứ 30 – 45 phút thì nghỉ mắt, vận động", "Tìm tài liệu học tập", "Tắt thiết bị trước giờ đi ngủ", "Gặp điều lạ, đáng sợ thì báo bố mẹ, thầy cô"]],
            ["❌ KHÔNG NÊN", ["Dùng Internet liên tục nhiều giờ, đến nửa đêm", "Bỏ bữa để chơi trò chơi trực tuyến", "Dùng bí danh để nói xấu, xúc phạm người khác", "Mở tệp, tin nhắn từ người lạ"]]),
          html: "<p>SGK nhắc: <b>Không nên truy cập Internet liên tục trong nhiều giờ.</b></p>", tip: "Con số cần nhớ: 30 – 45 phút thì nghỉ một lần." },
        { t: "q", q: "Việc nào sau đây NÊN làm khi dùng Internet?", opts: ["Đặt giờ, cứ 30 – 45 phút thì nghỉ mắt.", "Dùng Internet đến nửa đêm.", "Dùng tên giả để chê bai bạn.", "Bỏ bữa cơm để chơi trò chơi."], ans: 0, ex: "Nghỉ mắt và vận động sau 30 – 45 phút là thói quen tốt." }
      ]}
    ],
    facts: [
      ["🕰️", "Internet ra đời từ mạng ARPANET của Mĩ năm 1969, lúc đầu chỉ nối vài máy tính ở các trường đại học."],
      ["🇻🇳", "Việt Nam chính thức kết nối Internet ngày 19/11/1997."],
      ["🌍", "Ngày nay có hơn 5 tỉ người dùng Internet, cứ 3 người trên thế giới thì hơn 2 người dùng. (SGK ghi “hơn một phần ba dân số” vì dùng số liệu lúc viết sách; đi thi em cứ trả lời theo SGK nhé.)"],
      ["🐙", "Internet đi qua các sợi cáp quang nằm dưới đáy biển, tổng chiều dài hơn 1 triệu ki-lô-mét."],
      ["📧", "Kí hiệu @ trong địa chỉ thư điện tử đọc là “a còng”."]
    ],
    game: { kind: "sort", title: "Phân loại siêu tốc", emoji: "⚡", sub: "Dịch vụ hay thiết bị? Đặc điểm chính hay khác?",
      rounds: [
        { groups: ["🌐 Dịch vụ trên Internet", "🔌 Không phải dịch vụ"],
          items: [["Thư điện tử", 0], ["Bộ định tuyến Wi-Fi", 1], ["Mạng xã hội", 0], ["Dây cáp mạng", 1], ["Lưu trữ trực tuyến", 0], ["Bàn phím", 1], ["Thương mại điện tử", 0], ["Máy in", 1], ["Tìm kiếm thông tin", 0], ["Chuột máy tính", 1], ["WWW", 0], ["USB", 1]] },
        { groups: ["⭐ Đặc điểm chính", "✨ Đặc điểm khác"],
          items: [["Tính toàn cầu", 0], ["Tính cập nhật", 1], ["Tính tương tác", 0], ["Tính lưu trữ", 1], ["Tính dễ tiếp cận", 0], ["Tính đa dạng", 1], ["Tính không chủ sở hữu", 0], ["Tính ẩn danh", 1]] }
      ] }
  },

  /* ======================= BÀI 15. THUẬT TOÁN ======================= */
  15: {
    goals: ["Hiểu thuật toán là gì, nêu được ví dụ", "Xác định được đầu vào, đầu ra", "Mô tả thuật toán bằng cách liệt kê và bằng sơ đồ khối"],
    stages: [
      { id: "c1", emoji: "🦢", min: 5, title: "Gấp hình Đông-Tây-Nam-Bắc", sub: "Thuật toán là gì?", sec: "15.1", pages: [
        { t: "read", title: "Cùng gấp giấy nào!", fig: FIG.flow([["rect", "1. Gấp 2 đường chéo, mở giấy ra"], ["rect", "2. Gấp 4 góc vào tâm"], ["rect", "3. Lật mặt bên kia"], ["rect", "4. Tiếp tục gấp 4 góc vào tâm"], ["rect", "5. Luồn ngón tay vào 4 góc"], ["rect", "6. Chỉnh sửa các nếp gấp"]]),
          html: "<p>SGK trang 70 hướng dẫn gấp hình trò chơi <b>Đông-Tây-Nam-Bắc</b> từ một tờ giấy hình vuông qua <b>6 bước</b>.</p><p>Bạn nào làm đúng lần lượt 6 bước đều gấp được hình giống nhau. Nếu <b>bỏ qua một bước</b> hoặc <b>đổi thứ tự</b> các bước thì kết quả sẽ khác.</p>",
          tip: "Lấy một tờ giấy vuông gấp thử theo 6 bước nhé! Học Tin mà như chơi thủ công vậy." },
        { t: "read", title: "Đó chính là một thuật toán!", fig: FIG.machine("🟪<br>Tờ giấy hình vuông", "📝<br>6 bước gấp theo thứ tự", "🦢<br>Hình trò chơi Đông-Tây-Nam-Bắc"),
          html: "<div class=\"keybox\">📌 <b>Thuật toán</b> là một dãy các chỉ dẫn <b>rõ ràng</b>, có <b>trình tự</b> sao cho khi thực hiện những chỉ dẫn này người ta giải quyết được vấn đề hoặc nhiệm vụ đã cho.</div><p>Tờ giấy hình vuông là <b>đầu vào</b> (Input). Hình gấp được là <b>đầu ra</b> (Output).</p>",
          tip: "Input = đầu vào, Output = đầu ra. Hai từ tiếng Anh này có trong SGK đó!" },
        { t: "q", q: "Thuật toán là", opts: ["một dãy các chỉ dẫn rõ ràng, có trình tự để giải quyết một nhiệm vụ.", "một dãy các kết quả nhận được khi giải một nhiệm vụ.", "một dãy các dữ liệu vào để giải một nhiệm vụ.", "một chiếc máy tính rất mạnh."], ans: 0, ex: "Hai chữ khoá: RÕ RÀNG và CÓ TRÌNH TỰ." },
        { t: "read", title: "Thuật toán ở khắp nơi", fig: FIG.cards([["🍳", "Chế biến món ăn", "công thức nấu ăn"], ["🧮", "Giải bài toán", "các bước giải"], ["👕", "Gấp áo", "quy trình gấp"], ["🪥", "Đánh răng", "lấy kem → chải → súc miệng"]], 4),
          html: "<p>Trong cuộc sống hằng ngày, thuật toán có ở khắp nơi. Một quy trình chế biến món ăn, cách giải một bài toán, quy trình gấp một chiếc áo đều là thuật toán.</p><p>Thuật toán <b>không chỉ có trong máy tính</b> đâu nhé!</p>",
          tip: "Thử nghĩ xem: việc em đi từ nhà đến trường có phải là một thuật toán không?" },
        { t: "q", q: "Thuật toán đánh răng: (1) Lấy kem ra bàn chải; (2) Chải răng; (3) Súc miệng. Nếu làm bước (2) trước bước (1) thì", opts: ["lúc chải răng không có kem.", "kết quả vẫn y hệt như cũ.", "thuật toán có thêm bước mới.", "đầu vào thay đổi."], ans: 0, ex: "Thứ tự các bước rất quan trọng. Đổi chỗ có thể làm sai kết quả." }
      ]},
      { id: "c2", emoji: "⚙️", min: 5, title: "Đầu vào – Xử lí – Đầu ra", sub: "Bài toán và chỉ dẫn rõ ràng", sec: "15.1", pages: [
        { t: "read", title: "Bài toán: biết gì, cần tìm gì?", fig: FIG.machine("📏 Chiều dài<br>📐 Chiều rộng", "S = dài × rộng", "🟩 Diện tích S"),
          html: "<p><b>Bài toán</b> là một vấn đề cần giải quyết, được phát biểu rõ <b>đầu vào</b> là gì, <b>đầu ra</b> là gì.</p><p>Mỗi thuật toán gồm <b>3 phần</b>: <b>đầu vào → xử lí → đầu ra</b>.</p><div class=\"keybox\">🔑 Cái <b>có sẵn, được nhập vào</b> → đầu vào. Cái <b>cần tìm, được in ra</b> → đầu ra.</div>",
          tip: "Con số vàng: thuật toán có 3 phần." },
        { t: "read", title: "Luyện mắt: tìm đầu vào, đầu ra", fig: FIG.trace(["Bài toán", "Đầu vào", "Đầu ra"], [
            ["Tính tiền mua n quyển vở, giá g đồng", "n và g", "Số tiền T"], ["Kiểm tra n chẵn hay lẻ", "Số nguyên n", "Kết luận chẵn/lẻ"],
            ["Tìm số lớn nhất trong 3 số", "Ba số x, y, z", "Số lớn nhất"], ["Tính chu vi hình tròn", "Bán kính", "Chu vi"]]),
          html: "<p>Bảng này giống câu 21, 22 trong đề cương. Đọc kĩ từng dòng nhé!</p>", tip: "Đầu ra thường là thứ đứng sau chữ “tính”, “tìm”, “kiểm tra”." },
        { t: "q", q: "Bài toán “Tìm số lớn hơn trong hai số a và b” có đầu ra là", opts: ["số lớn hơn trong hai số.", "hai số a và b.", "phép so sánh a > b.", "số bước của thuật toán."], ans: 0, ex: "a, b là đầu vào. Kết quả cần tìm là số lớn hơn → đầu ra." },
        { t: "read", title: "Chỉ dẫn phải rõ ràng", fig: FIG.versus(["✅ Rõ ràng", ["Cho 2 thìa đường", "Đun trong 3 phút", "Rót 200 ml nước", "Đi thẳng 10 bước"]], ["❌ Mơ hồ", ["Cho một ít đường", "Đun một lúc", "Rót nước cho vừa", "Đi thêm một đoạn"]]),
          html: "<p>Chỉ dẫn mơ hồ như “một ít”, “một lúc” thì mỗi người làm một kiểu → <b>chưa</b> phải chỉ dẫn của thuật toán.</p><p>Một bài toán có thể có <b>nhiều</b> thuật toán khác nhau, giống như từ nhà đến trường có thể đi nhiều đường.</p>",
          tip: "Bí quyết: chỉ dẫn có con số cụ thể thường là rõ ràng." },
        { t: "q", q: "Chỉ dẫn nào đủ rõ ràng để đưa vào thuật toán?", opts: ["Cho 2 thìa đường vào cốc.", "Cho một ít đường vào cốc.", "Khuấy một lúc.", "Pha cho vừa uống."], ans: 0, ex: "Có con số cụ thể (2 thìa) → ai làm cũng như nhau." }
      ]},
      { id: "c3", emoji: "📝", min: 5, title: "Mô tả bằng cách liệt kê", sub: "Ngôn ngữ tự nhiên", sec: "15.2", pages: [
        { t: "read", title: "Hai cách mô tả thuật toán", fig: FIG.cards([["🗣️", "Cách 1: Ngôn ngữ tự nhiên", "Liệt kê các bước bằng lời, như hướng dẫn gấp giấy"], ["🔷", "Cách 2: Sơ đồ khối", "Dùng các hình khối nối với nhau bằng mũi tên"]], 2),
          html: "<p>Có <b>2 cách</b> mô tả thuật toán: <b>liệt kê các bước bằng ngôn ngữ tự nhiên</b> và <b>sử dụng sơ đồ khối</b>.</p>", tip: "Con số vàng: 2 cách mô tả." },
        { t: "read", title: "Ví dụ: Kem sữa chua xoài (SGK trang 73)", fig: FIG.machine("🥭 Xoài 250 g<br>🥛 Sữa chua 100 g<br>🍯 Mật ong 1 thìa", "7 bước làm kem", "🍦 Kem sữa chua xoài"),
          html: "<ol><li>Cho xoài vào tô.</li><li>Nghiền nát xoài.</li><li>Cho sữa chua và mật ong vào tô.</li><li>Trộn đều hỗn hợp.</li><li>Cho hỗn hợp vào khuôn làm kem.</li><li>Đặt khuôn kem vào ngăn đá tủ lạnh ít nhất 4 tiếng.</li><li>Lấy kem ra thưởng thức.</li></ol><p>Đây là thuật toán mô tả bằng cách <b>liệt kê</b> (ngôn ngữ tự nhiên).</p>",
          tip: "Nguyên liệu là đầu vào, món kem là đầu ra. Ngon quá! 🍦" },
        { t: "q", q: "Trong thuật toán làm kem sữa chua xoài, đâu là đầu ra?", opts: ["Kem sữa chua xoài.", "Xoài, sữa chua và mật ong.", "Chiếc tủ lạnh.", "Bước trộn đều hỗn hợp."], ans: 0, ex: "Đầu ra là kết quả nhận được sau khi thực hiện các bước." },
        { t: "read", title: "Ví dụ có số: trung bình cộng hai số", fig: FIG.trace(["Bước", "Việc làm", "Với a = 4, b = 6"], [["1", "Nhập a, b", "a = 4, b = 6"], ["2", "Tổng = a + b", "Tổng = 10"], ["3", "TBC = Tổng : 2", "TBC = 5"], ["4", "In TBC", "In ra 5"]]),
          html: "<p>Thuật toán tính trung bình cộng của hai số a và b, mô tả bằng cách liệt kê. Cột bên phải là khi em “chạy thử” thuật toán với a = 4, b = 6.</p>", tip: "Chạy thử bằng số cụ thể là cách kiểm tra thuật toán đúng hay sai." },
        { t: "q", q: "Chạy thử thuật toán trên với a = 8, b = 12. Kết quả in ra là", opts: ["10", "20", "4", "96"], ans: 0, ex: "Tổng = 8 + 12 = 20, TBC = 20 : 2 = 10." }
      ]},
      { id: "c4", emoji: "🔷", min: 5, title: "Sơ đồ khối", sub: "Elip, bình hành, chữ nhật, thoi, mũi tên", sec: "15.2", pages: [
        { t: "read", title: "Quy ước vẽ sơ đồ khối", fig: FIG.shapes(),
          html: "<p>Sơ đồ khối của thuật toán gồm một số hình mô tả các bước và đường có mũi tên để chỉ trình tự thực hiện các bước.</p><div class=\"keybox\">🔑 Mẹo: <b>Elip</b> mở đầu và kết thúc như hai cái bánh mì kẹp. <b>Bình hành</b> nghiêng như cánh cửa cho dữ liệu đi vào, đi ra. <b>Chữ nhật</b> là bàn làm việc. <b>Thoi</b> là ngã ba hỏi đường.</div>",
          tip: "4 loại hình khối + mũi tên. Hình thoi sẽ dùng nhiều ở Bài 16." },
        { t: "read", title: "Ví dụ: sơ đồ khối tính trung bình cộng", fig: FIG.avgFlow(),
          html: "<p>Cùng thuật toán ở chặng trước, giờ vẽ bằng sơ đồ khối: bắt đầu và kết thúc dùng <b>elip</b>, nhập a, b và in TBC dùng <b>bình hành</b>, hai bước tính dùng <b>chữ nhật</b>.</p>", tip: "Đọc sơ đồ từ trên xuống theo mũi tên nhé." },
        { t: "q", q: "Trong sơ đồ khối, bước “Tổng = a + b” được vẽ bằng hình nào?", opts: ["Hình chữ nhật.", "Hình bình hành.", "Hình elip.", "Hình thoi."], ans: 0, ex: "Tính toán, xử lí → hình chữ nhật." },
        { t: "q", q: "Bước “Nhập a, b” và “In TBC” được vẽ bằng hình nào?", opts: ["Hình bình hành.", "Hình chữ nhật.", "Hình thoi.", "Hình elip."], ans: 0, ex: "Đầu vào hoặc đầu ra (nhập, in) → hình bình hành." },
        { t: "q", q: "Câu nào SAI khi nói về mũi tên trong sơ đồ khối?", opts: ["Mũi tên chỉ để nối các hình cho đẹp, không cho biết thứ tự.", "Hướng mũi tên cho biết hướng đi trong sơ đồ.", "Mũi tên biểu diễn trình tự thực hiện.", "Mũi tên chỉ bước tiếp theo cần làm."], ans: 0, ex: "Mũi tên chỉ trình tự (hướng) thực hiện các bước." }
      ]}
    ],
    facts: [
      ["📜", "Từ “thuật toán” trong tiếng Anh là algorithm, bắt nguồn từ tên nhà toán học al-Khwarizmi sống cách đây hơn 1 000 năm."],
      ["🤖", "Máy tính chỉ làm được việc khi có người viết sẵn thuật toán cho nó. Máy tính rất nhanh nhưng không tự nghĩ ra cách làm."],
      ["🗺️", "Ứng dụng bản đồ dùng thuật toán để tìm đường đi ngắn nhất từ nhà em đến trường."],
      ["🧊", "Khối Rubik có thể giải bằng thuật toán: làm đúng các bước theo thứ tự là xếp xong."]
    ],
    game: { kind: "robot", title: "Lập trình cho Bông", emoji: "🤖", sub: "Xếp lệnh theo đúng trình tự để Bông về đích", levels: "seq" }
  },

  /* ======================= BÀI 16. CẤU TRÚC ĐIỀU KHIỂN ======================= */
  16: {
    goals: ["Biết 3 cấu trúc: tuần tự, rẽ nhánh và lặp", "Phân biệt rẽ nhánh dạng thiếu và dạng đủ", "Phân biệt lặp biết trước và chưa biết trước số lần"],
    stages: [
      { id: "c1", emoji: "➡️", min: 4, title: "Cấu trúc tuần tự", sub: "Làm lần lượt từng bước", sec: "16.1", pages: [
        { t: "read", title: "Trò chơi: Đúng hay Sai?", fig: FIG.cards([["🃏", "Bạn thứ nhất", "đọc câu trong phiếu: “Voi thuộc loài ăn thịt”"], ["🙆", "Bạn thứ hai", "gật đầu (đúng) hoặc lắc đầu (sai)"], ["⭐", "Trả lời đúng", "được cộng 1 điểm"], ["⏱️", "Còn thời gian", "thì bốc phiếu tiếp"]], 4),
          html: "<p>SGK mở đầu Bài 16 bằng trò chơi này. Trong trò chơi có đủ <b>3 cấu trúc điều khiển</b>: làm lần lượt (tuần tự), chọn việc theo điều kiện (rẽ nhánh), làm đi làm lại (lặp).</p><div class=\"keybox\">📌 3 cấu trúc điều khiển: <b>tuần tự – rẽ nhánh – lặp</b>.</div>",
          tip: "Con số vàng: 3 cấu trúc." },
        { t: "read", title: "Tuần tự: từ trên xuống dưới", fig: FIG.seq(["Mặc áo", "Đi giày", "Ra cửa"]),
          html: "<p><b>Cấu trúc tuần tự</b>: các bước được thực hiện <b>lần lượt</b> theo thứ tự từ bắt đầu đến kết thúc. Không kiểm tra điều kiện, không lặp lại.</p><p>Ví dụ: 6 bước gấp hình Đông-Tây-Nam-Bắc ở Bài 15 là cấu trúc tuần tự.</p>",
          tip: "Thấy “rồi… rồi…”, “sau đó” → nghĩ ngay đến tuần tự." },
        { t: "q", q: "Mỗi sáng em: thức dậy → đánh răng → ăn sáng → đi học. Đây là cấu trúc", opts: ["tuần tự.", "rẽ nhánh dạng thiếu.", "rẽ nhánh dạng đủ.", "lặp."], ans: 0, ex: "Các bước làm lần lượt, không có điều kiện → tuần tự." }
      ]},
      { id: "c2", emoji: "🔀", min: 5, title: "Rẽ nhánh dạng thiếu", sub: "Nếu … thì …", sec: "16.1", pages: [
        { t: "read", title: "Nếu trả lời đúng thì cộng 1 điểm", fig: FIG.ifThen("Trả lời đúng?", "Cộng 1 điểm"),
          html: "<p>Tuỳ kết quả kiểm tra <b>đúng hay sai</b> mà bước tiếp theo sẽ “rẽ” theo nhánh tương ứng. Đó là <b>cấu trúc rẽ nhánh</b> (cấu trúc lựa chọn).</p><p>Ở đây chỉ có <b>một việc</b> (cộng 1 điểm) khi điều kiện đúng. Nếu sai thì <b>bỏ qua</b>. Đó là <b>rẽ nhánh dạng thiếu</b>: <b>“Nếu … thì …”</b>.</p><p>Hình <b>thoi</b> dùng để mô tả điều kiện, có 2 hướng đi ra: Đúng và Sai.</p>",
          tip: "Dạng thiếu chỉ có nửa câu “Nếu… thì…”, thiếu phần “nếu không thì”." },
        { t: "read", title: "Ví dụ rẽ nhánh dạng thiếu", fig: FIG.cards([["🌧️", "Nếu trời mưa", "thì em mang áo mưa"], ["🖊️", "Nếu bút hết mực", "thì em thay ruột bút"], ["🤖", "Nếu robot gặp vật cản", "thì quay sang trái"], ["🌱", "Nếu cây bị héo", "thì em tưới thêm nước"]], 4),
          html: "<p>Điều kiện là phần nằm giữa “Nếu” và “thì”. Ví dụ: “trời mưa”, “bút hết mực”.</p>", tip: "Hỏi: điều kiện SAI thì làm gì? Dạng thiếu → không làm gì cả, đi tiếp." },
        { t: "q", q: "“Nếu đến lớp sớm thì em trực nhật.” Câu này là", opts: ["rẽ nhánh dạng thiếu.", "rẽ nhánh dạng đủ.", "lặp với số lần biết trước.", "tuần tự."], ans: 0, ex: "Chỉ có “Nếu … thì …” → dạng thiếu." },
        { t: "q", q: "Thuật toán: nhập a = 4; nếu a > 5 thì in “Lớn”; in “Xong”. Kết quả in ra là", opts: ["chỉ chữ “Xong”.", "chữ “Lớn” rồi chữ “Xong”.", "chỉ chữ “Lớn”.", "không in gì."], ans: 0, ex: "4 > 5 sai → bỏ qua “in Lớn”, rồi vẫn làm bước tiếp theo: in “Xong”." }
      ]},
      { id: "c3", emoji: "🚦", min: 5, title: "Rẽ nhánh dạng đủ", sub: "Nếu … thì …, nếu không thì …", sec: "16.1", pages: [
        { t: "read", title: "Gật đầu hay lắc đầu?", fig: FIG.ifElse("Câu khẳng định đúng?", "Gật đầu", "Lắc đầu"),
          html: "<p>Bạn thứ hai: nếu câu khẳng định đúng thì <b>gật đầu</b>, nếu không thì <b>lắc đầu</b>. Cả hai trường hợp đúng hay sai đều có việc để làm.</p><div class=\"keybox\">📌 <b>Rẽ nhánh dạng đủ</b>: “Nếu … thì …, <b>nếu không thì</b> …”. Điều kiện đúng làm Lệnh 1, sai làm Lệnh 2.</div>",
          tip: "Rẽ nhánh chỉ đi MỘT nhánh. Không bao giờ làm cả hai việc!" },
        { t: "read", title: "So sánh hai dạng rẽ nhánh", fig: FIG.trace(["", "Dạng thiếu", "Dạng đủ"], [["Câu", "Nếu … thì …", "Nếu … thì …, nếu không thì …"], ["Số việc", "1 việc", "2 việc"], ["Điều kiện sai", "Bỏ qua", "Làm việc thứ hai"], ["Ví dụ", "Nếu trời mưa thì mang áo mưa", "Nếu đèn xanh thì sang đường, nếu không thì đứng chờ"]]),
          html: "<p>Đề cương có câu 35 phân loại dạng thiếu và dạng đủ. Bí quyết: tìm cụm <b>“nếu không thì”</b>.</p>", tip: "Có “nếu không thì” → dạng ĐỦ. Không có → dạng THIẾU." },
        { t: "q", q: "Bạn An: “Nếu đèn cho người đi bộ màu xanh thì sang đường, nếu không thì đứng chờ.” Đèn đang màu đỏ. An sẽ", opts: ["đứng chờ ở lề đường.", "sang đường ngay.", "sang đường khi hết xe.", "chạy nhanh qua đường."], ans: 0, ex: "Điều kiện “đèn xanh” sai → làm việc ở nhánh “nếu không thì”: đứng chờ." },
        { t: "q", q: "Thuật toán: nhập n; nếu n chia hết cho 2 thì in “Chẵn”, nếu không thì in “Lẻ”. Với n = 9, in ra", opts: ["“Lẻ”.", "“Chẵn”.", "cả “Chẵn” và “Lẻ”.", "không in gì."], ans: 0, ex: "9 không chia hết cho 2 → điều kiện sai → in “Lẻ”." }
      ]},
      { id: "c4", emoji: "🔁", min: 6, title: "Cấu trúc lặp", sub: "Biết trước và chưa biết trước số lần", sec: "16.2", pages: [
        { t: "read", title: "Còn thời gian thì chơi tiếp", fig: FIG.loop("Còn thời gian?", "Đọc phiếu và trả lời"),
          html: "<p>Trong trò chơi, việc đọc phiếu và trả lời được <b>lặp lại</b> cho đến khi hết thời gian. Việc này được mô tả bằng <b>cấu trúc lặp</b>.</p><p>Mỗi vòng, thuật toán <b>kiểm tra điều kiện</b> “còn thời gian?”: Đúng thì chơi tiếp, Sai thì kết thúc.</p><div class=\"keybox\">📌 Trong cấu trúc lặp, bao giờ cũng có bước <b>kiểm tra điều kiện kết thúc</b> quá trình lặp.</div>",
          tip: "Rẽ nhánh và lặp đều có hình thoi kiểm tra điều kiện." },
        { t: "read", title: "Hai kiểu lặp", fig: FIG.versus(["🔢 Biết trước số lần", ["Chạy 5 vòng sân", "Nhảy dây 50 cái", "Đọc bài thơ 3 lần", "Vẽ 8 ngôi sao"]], ["❓ Chưa biết trước số lần", ["Lau bàn cho đến khi sạch", "Gõ cửa cho đến khi có người mở", "Bơm bóng cho đến khi căng", "Câu cá cho đến khi được một con"]]),
          html: "<p>Có <b>con số cụ thể</b> → lặp với số lần <b>biết trước</b>. Có cụm <b>“cho đến khi”</b> → lặp với số lần <b>chưa biết trước</b>, dừng khi điều kiện được thoả mãn.</p>", tip: "Bông nhắc: số → biết trước; “cho đến khi” → chưa biết trước." },
        { t: "q", q: "Em vẽ 8 ngôi sao giống nhau lên trang vở. Đây là", opts: ["lặp với số lần biết trước.", "lặp với số lần chưa biết trước.", "rẽ nhánh dạng đủ.", "tuần tự."], ans: 0, ex: "Có con số 8 → biết trước." },
        { t: "read", title: "Chạy thử vòng lặp với con số", fig: FIG.trace(["Vòng", "Việc làm", "S"], [["Bắt đầu", "Gán S = 0", "0"], ["1", "Cộng thêm 2 vào S", "2"], ["2", "Cộng thêm 2 vào S", "4"], ["3", "Cộng thêm 2 vào S", "6"], ["Hết 3 lần", "In S", "In ra 6"]]),
          html: "<p>Thuật toán: <b>Gán S = 0; lặp lại 3 lần: cộng thêm 2 vào S; in S.</b> Ghi giá trị S sau mỗi vòng vào bảng là không bao giờ nhầm.</p><p>SGK kết luận: <b>Ba cấu trúc tuần tự, rẽ nhánh và lặp là đủ để mô tả mọi thuật toán.</b></p>",
          tip: "Bạn nhớ số giỏi. Hãy viết bảng như thế này ra giấy nháp khi làm bài!" },
        { t: "q", q: "Gán S = 0; lặp lại 4 lần: cộng thêm 5 vào S; in S. Kết quả là", opts: ["20", "9", "5", "25"], ans: 0, ex: "S: 0 → 5 → 10 → 15 → 20." },
        { t: "q", q: "Gõ cửa cho đến khi có người mở là", opts: ["lặp với số lần chưa biết trước.", "lặp với số lần biết trước.", "rẽ nhánh dạng thiếu.", "tuần tự."], ans: 0, ex: "“Cho đến khi” → chưa biết trước số lần." }
      ]}
    ],
    facts: [
      ["🚦", "Đèn giao thông lặp đi lặp lại xanh → vàng → đỏ suốt cả ngày. Đó là một vòng lặp!"],
      ["🤖", "Robot hút bụi dùng rẽ nhánh: nếu gặp vật cản thì quay hướng khác."],
      ["🎮", "Trong trò chơi điện tử, vòng lặp chạy hàng chục lần mỗi giây để vẽ lại màn hình."],
      ["🐱", "Ở Bài 17, em sẽ học Scratch: có khối “lặp lại” và khối “nếu … thì …” giống hệt các cấu trúc ở bài này."]
    ],
    game: { kind: "robot", title: "Bông vượt chướng ngại", emoji: "🧗", sub: "Dùng khối lặp và rẽ nhánh để Bông về đích", levels: "ctrl" }
  }
};
