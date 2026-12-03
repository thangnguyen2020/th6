/* =========================================================
   TRÒ CHƠI MỚI cho các bài còn lại:
   pixel (Bài 3) · format (Bài 11) · table (Bài 12) · replace (Bài 13) · scratch (Bài 17)
   Mỗi trò có nhiều màn. onDone(soMànĐúngNgayLầnĐầu, tổngSốMàn) khi qua hết các màn.
   ========================================================= */
const BongGames2 = (() => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  /* khung chung: tab màn, lời dẫn của Bông, thông báo thắng */
  function levels(root, api, list, render, onDone) {
    let li = 0, ended = false;
    const tries = list.map(() => 0), solved = list.map(() => false);
    root.innerHTML = `<div class="lvl-tabs">${list.map((l, i) => `<button class="chip" data-lv="${i}">${i + 1}</button>`).join("")}</div><div class="game-area"></div>`;
    const area = root.querySelector(".game-area");
    const tabs = [...root.querySelectorAll("[data-lv]")];
    tabs.forEach(b => b.onclick = () => { li = +b.dataset.lv; show(); });
    const show = () => {
      tabs.forEach((b, i) => { b.classList.toggle("on", i === li); b.classList.toggle("right", solved[i] && i !== li); });
      const L = list[li];
      area.innerHTML = `<div class="say"><div class="bong-wrap sm">${api.BONG}</div><div class="bubble"><b>Màn ${li + 1} · ${L.name}</b><br>${L.intro}</div></div><div class="g-body"></div><div class="g-msg"></div>`;
      render(area.querySelector(".g-body"), L, ctl);
    };
    const msg = (html, cls) => { const m = area.querySelector(".g-msg"); if (m) m.innerHTML = html ? `<div class="g-note ${cls || ""}">${html}</div>` : ""; };
    const ctl = {
      fail(text) { tries[li]++; api.beep("bad"); msg("🤔 " + text, "bad"); },
      hint(text) { msg(text); },
      win(text) {
        if (!solved[li]) solved[li] = true;
        api.beep("win"); api.rain(["⭐", "🌟", "✨"], 14);
        const last = solved.every(Boolean);
        const nxt = solved.findIndex((s, i) => !s && i > li);
        const nextIdx = nxt >= 0 ? nxt : solved.findIndex(s => !s);
        msg(`🎉 <b>Giỏi quá!</b> ${text || ""}${!last ? `<div class="row center" style="margin-top:10px"><button class="btn pink" data-nextlv>Màn ${nextIdx + 1} ➜</button></div>` : ""}`, "ok");
        const b = area.querySelector("[data-nextlv]");
        if (b) b.onclick = () => { li = nextIdx; show(); };
        tabs[li].classList.add("right");
        if (last && !ended) { ended = true; const first = tries.filter(t => t === 0).length; setTimeout(() => onDone(first, list.length), 2200); }
      }
    };
    show();
  }

  /* ---------------- Bài 3: vẽ tranh bằng bit ---------------- */
  const PIXEL_LEVELS = [
    { name: "Giải mã trái tim", intro: "Mỗi hàng là một dãy 8 bit. Bit <b>1</b> = ô tô màu, bit <b>0</b> = ô trắng. Chạm vào ô để tô theo dãy mã (cột chữ số mờ).",
      target: ["01100110", "11111111", "11111111", "11111111", "01111110", "00111100", "00011000", "00000000"], color: "#e2575b" },
    { name: "Chữ A", intro: "Đây là chữ A trong SGK được mã hoá bằng dãy bit. Hãy tô lại chữ A nhé!",
      target: ["00011000", "00111100", "01100110", "01111110", "01100110", "01100110", "01100110", "00000000"], color: "#4a6cf7" },
    { name: "Mặt cười", intro: "Tô theo mã để xem hình gì hiện ra nhé!",
      target: ["00111100", "01000010", "10100101", "10000001", "10100101", "10011001", "01000010", "00111100"], color: "#f0a020" },
    { name: "Hoạ sĩ tự do", intro: "Giờ em là hoạ sĩ! Vẽ bất cứ hình gì em thích, máy tính sẽ “viết” bức tranh thành dãy bit. Tô ít nhất 10 ô rồi bấm <b>Lưu tranh</b>.", free: true, color: "#9b59b6" }
  ];
  function pixel(root, game, api, onDone) {
    levels(root, api, PIXEL_LEVELS, (body, L, ctl) => {
      const g = Array.from({ length: 8 }, () => Array(8).fill(0));
      let done = false;
      const rowStr = r => g[r].join("");
      const draw = () => {
        body.innerHTML = `<div class="px-wrap" style="--pc:${L.color}">
          <div class="px-grid">${g.map((row, r) => row.map((v, c) => `<button class="px ${v ? "on" : ""}" data-r="${r}" data-c="${c}" aria-label="ô ${r + 1}-${c + 1}"></button>`).join("")).join("")}</div>
          <div class="px-codes">${g.map((_, r) => {
            const ok = L.target && rowStr(r) === L.target[r];
            return `<div class="px-line ${ok ? "ok" : ""}">${L.target ? `<span class="tg">${L.target[r]}</span>` : ""}<span class="cur">${rowStr(r)}</span>${L.target ? (ok ? "✅" : "") : ""}</div>`;
          }).join("")}<div class="muted small" style="margin-top:6px">${L.target ? "Cột trái: mã cần tô · cột phải: tranh của em" : `Tranh của em = 64 bit = 8 byte`}</div></div></div>
          ${L.free ? `<div class="row center" style="margin-top:12px"><button class="btn light" data-clear>🧽 Xoá hết</button><button class="btn pink" data-save>💾 Lưu tranh</button></div>` : `<div class="row center" style="margin-top:12px"><button class="btn light" data-clear>🧽 Xoá hết</button></div>`}`;
        body.querySelectorAll(".px").forEach(b => b.onclick = () => {
          if (done) return;
          const r = +b.dataset.r, c = +b.dataset.c; g[r][c] ^= 1; api.beep("tap");
          draw();
          if (L.target && g.every((_, i) => rowStr(i) === L.target[i])) { done = true; ctl.win("Em đã giải mã đúng cả 8 hàng = 64 bit."); }
        });
        body.querySelector("[data-clear]").onclick = () => { g.forEach(r => r.fill(0)); done = false; draw(); };
        const sv = body.querySelector("[data-save]");
        if (sv) sv.onclick = () => {
          const n = g.flat().filter(Boolean).length;
          if (n < 10) return ctl.hint(`Mới tô ${n} ô. Tô thêm ít nhất ${10 - n} ô nữa nhé!`);
          done = true; ctl.win(`Bức tranh có ${n} bit 1 và ${64 - n} bit 0. Máy tính lưu nó bằng 8 byte!`);
        };
      };
      draw();
    }, onDone);
  }

  /* ---------------- Bài 11: thợ trang trí văn bản ---------------- */
  const AL = { left: ["⬅️", "Căn trái"], center: ["↔️", "Căn giữa"], right: ["➡️", "Căn phải"], justify: ["▤", "Căn đều hai lề"] };
  const FORMAT_LEVELS = [
    { name: "Bài viết của An", intro: "Làm trang của em giống <b>Mẫu</b>: tiêu đề căn giữa, đoạn văn căn thẳng hai lề, chữ kí căn phải. Chọn phần cần sửa, rồi chọn kiểu căn lề.",
      text: { title: "CẢM NGHĨ VỀ NHÓM BẠN THÂN", body: "Minh và Khoa là hai bạn đầu tiên tớ gặp và làm quen trong ngày đầu đến nhận lớp ở trường Tiểu học. Cả ba bọn tớ chơi thân với nhau từ đó.", sign: "Tớ là An" },
      goal: { title: "center", body: "justify", sign: "right", orient: "p" } },
    { name: "Bài thơ lục bát", intro: "Thơ lục bát trình bày đẹp nhất khi <b>căn giữa</b>. Tên tác giả để bên phải.",
      text: { title: "Thông tin phải giữ an toàn", body: "Chớ nên gặp gỡ bạn vừa mới quen<br>Không chấp nhận, chớ có quên<br>Tăng độ tin cậy, điều nên giữ gìn", sign: "(SGK Tin học 6)" },
      goal: { title: "center", body: "center", sign: "right", orient: "p" } },
    { name: "Giấy khen", intro: "Giấy khen thường dùng <b>hướng trang ngang</b> (Landscape) và căn giữa mọi dòng.",
      text: { title: "GIẤY KHEN", body: "Tặng bạn Bông<br>Đã hoàn thành xuất sắc các bài học Tin học 6", sign: "Cô giáo chủ nhiệm" },
      goal: { title: "center", body: "center", sign: "center", orient: "l" } },
    { name: "Đơn xin nghỉ học", intro: "Đơn từ dùng <b>trang đứng</b> (Portrait). Tiêu đề căn giữa, nội dung căn trái, chữ kí căn phải.",
      text: { title: "ĐƠN XIN NGHỈ HỌC", body: "Kính gửi: Cô giáo chủ nhiệm lớp 6A.<br>Em xin phép nghỉ học một buổi vì bị ốm.", sign: "Học sinh kí tên" },
      goal: { title: "center", body: "left", sign: "right", orient: "p" } }
  ];
  const PARTS = { title: "Tiêu đề", body: "Đoạn văn", sign: "Chữ kí" };
  function format(root, game, api, onDone) {
    levels(root, api, FORMAT_LEVELS, (body, L, ctl) => {
      const st = { title: "left", body: "left", sign: "left", orient: "p" };
      let sel = "title";
      const page = (s, lab) => `<div class="fmt-col"><div class="fmt-lab">${lab}</div><div class="fmt-page ${s.orient === "l" ? "land" : ""}">
          <div class="pt ${lab !== "Mẫu" && sel === "title" ? "sel" : ""}" style="text-align:${s.title}">${L.text.title}</div>
          <p class="${lab !== "Mẫu" && sel === "body" ? "sel" : ""}" style="text-align:${s.body}">${L.text.body}</p>
          <div class="ps ${lab !== "Mẫu" && sel === "sign" ? "sel" : ""}" style="text-align:${s.sign}">${L.text.sign}</div></div>
          <div class="muted small">${s.orient === "l" ? "Landscape – ngang" : "Portrait – đứng"}</div></div>`;
      const draw = () => {
        body.innerHTML = `<div class="fmt-wrap">${page(L.goal, "Mẫu")}${page(st, "Trang của em")}</div>
          <div class="fmt-tools">
            <div class="fmt-group"><div class="fmt-gl">1. Chọn phần</div>${Object.keys(PARTS).map(k => `<button class="chip ${sel === k ? "on" : ""}" data-part="${k}">${PARTS[k]}</button>`).join("")}</div>
            <div class="fmt-group"><div class="fmt-gl">2. Home › Paragraph</div>${Object.keys(AL).map(k => `<button class="tbtn ${st[sel] === k ? "on" : ""}" data-al="${k}" title="${AL[k][1]}"><span>${AL[k][0]}</span><small>${AL[k][1]}</small></button>`).join("")}</div>
            <div class="fmt-group"><div class="fmt-gl">3. Page Layout › Orientation</div><button class="tbtn ${st.orient === "p" ? "on" : ""}" data-or="p"><span>📄</span><small>Portrait</small></button><button class="tbtn ${st.orient === "l" ? "on" : ""}" data-or="l"><span>📃</span><small>Landscape</small></button></div>
          </div>
          <div class="row center" style="margin-top:12px"><button class="btn pink" data-check>✅ Kiểm tra</button></div>`;
        body.querySelectorAll("[data-part]").forEach(b => b.onclick = () => { sel = b.dataset.part; api.beep("tap"); draw(); });
        body.querySelectorAll("[data-al]").forEach(b => b.onclick = () => { st[sel] = b.dataset.al; api.beep("tap"); draw(); });
        body.querySelectorAll("[data-or]").forEach(b => b.onclick = () => { st.orient = b.dataset.or; api.beep("tap"); draw(); });
        body.querySelector("[data-check]").onclick = () => {
          const bad = Object.keys(L.goal).filter(k => st[k] !== L.goal[k]);
          if (!bad.length) return ctl.win("Trang của em giống hệt mẫu.");
          ctl.fail("Chưa giống mẫu ở: " + bad.map(k => k === "orient" ? "hướng trang" : PARTS[k]).join(", ") + ". Nhìn kĩ Mẫu nhé!");
        };
      };
      draw();
    }, onDone);
  }

  /* ---------------- Bài 12: kiến trúc sư bảng ---------------- */
  const TABLE_LEVELS = [
    { name: "Khảo sát trò chơi", intro: "Cần bảng ghi: <b>STT, Tên trò chơi, Số bạn nam thích, Số bạn nữ thích</b> cho <b>4 trò chơi</b>, có 1 hàng tiêu đề. Chạm vào lưới để chọn số cột, số hàng (giống Insert → Table).",
      cols: 4, rows: 5, data: [["STT", "Tên trò chơi", "Nam", "Nữ"], ["1", "Kéo co", "19", "16"], ["2", "Ném bóng trúng đích", "12", "15"], ["3", "Trao tín gậy", "16", "18"], ["4", "Trốn tìm", "8", "10"]] },
    { name: "Bản tin đọc sách", intro: "Bản tin: năm 2016 có 175 em yêu thích đọc sách (45%), 2017: 230 em (52%), 2018: 256 em (64%), 2019: 345 em (78%). Bảng cần các cột <b>Năm, Số học sinh, Tỉ lệ</b> và 1 hàng tiêu đề.",
      cols: 3, rows: 5, data: [["Năm", "Số học sinh", "Tỉ lệ"], ["2016", "175", "45%"], ["2017", "230", "52%"], ["2018", "256", "64%"], ["2019", "345", "78%"]] },
    { name: "Thời khoá biểu", intro: "Thời khoá biểu từ <b>Thứ Hai đến Thứ Sáu</b>, mỗi buổi <b>5 tiết</b>. Có 1 cột ghi “Tiết” và 1 hàng tiêu đề ghi các thứ.",
      cols: 6, rows: 6, data: [["Tiết", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu"], ["1", "Chào cờ", "Toán", "Văn", "Tin học", "Anh"], ["2", "Toán", "Văn", "Anh", "Toán", "KHTN"], ["3", "Văn", "KHTN", "Toán", "Sử Địa", "Văn"], ["4", "Anh", "Thể dục", "Mĩ thuật", "Văn", "Toán"], ["5", "KHTN", "Âm nhạc", "Sử Địa", "Công nghệ", "Sinh hoạt"]] },
    { name: "Danh sách cả lớp", intro: "Lớp có <b>35 bạn</b>. Bảng cần các cột <b>STT, Họ tên, Ngày sinh, Sở thích</b> và 1 hàng tiêu đề. Lưới chỉ tạo tối đa 10 cột, 8 hàng nên phải dùng hộp <b>Insert Table</b>: nhập số cột, số hàng.",
      cols: 4, rows: 36, dialog: true, data: [["STT", "Họ tên", "Ngày sinh", "Sở thích"], ["1", "Thu An", "18/03", "Vẽ tranh"], ["2", "Lê Bình", "22/04", "Đá bóng"], ["…", "…", "…", "…"], ["35", "Nguyễn Vũ", "22/04", "Cờ vua"]] }
  ];
  function table(root, game, api, onDone) {
    levels(root, api, TABLE_LEVELS, (body, L, ctl) => {
      let c = 0, r = 0;
      const result = () => `<div class="tbl-out"><table>${L.data.map((row, i) => `<tr>${row.map(x => i ? `<td>${x}</td>` : `<th>${x}</th>`).join("")}</tr>`).join("")}</table></div>`;
      const check = () => {
        if (!c || !r) return ctl.hint("Hãy chọn số cột và số hàng trước.");
        if (c === L.cols && r === L.rows) { body.querySelector(".tbl-res").innerHTML = result(); return ctl.win(`Bảng ${L.cols} cột × ${L.rows} hàng vừa khít dữ liệu.`); }
        const tip = c !== L.cols ? (c > L.cols ? "Thừa cột rồi." : "Thiếu cột rồi.") : (r > L.rows ? "Thừa hàng rồi." : "Thiếu hàng rồi.");
        ctl.fail(`${c} cột × ${r} hàng chưa đúng. ${tip} Nhớ đếm cả hàng tiêu đề.`);
      };
      const draw = () => {
        if (L.dialog) {
          body.innerHTML = `<div class="tbl-dialog"><div class="ft">Insert Table · Table size</div>
            <div class="stp"><span>Number of columns:</span><button class="btn light small" data-d="c,-1">−</button><b>${c}</b><button class="btn light small" data-d="c,1">+</button></div>
            <div class="stp"><span>Number of rows:</span><button class="btn light small" data-d="r,-1">−</button><b>${r}</b><button class="btn light small" data-d="r,10">+10</button><button class="btn light small" data-d="r,1">+</button></div></div>
            <div class="row center" style="margin-top:12px"><button class="btn pink" data-ok>✅ OK</button></div><div class="tbl-res"></div>`;
          body.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { const [k, d] = b.dataset.d.split(","); if (k === "c") c = Math.max(0, Math.min(63, c + +d)); else r = Math.max(0, Math.min(99, r + +d)); api.beep("tap"); draw(); });
        } else {
          body.innerHTML = `<div class="tbl-pick"><div class="tbl-lab">${c && r ? `${c} cột × ${r} hàng <span class="muted">(${c}x${r} Table)</span>` : "Insert Table"}</div>
            <div class="tbl-grid">${Array.from({ length: 8 }, (_, i) => Array.from({ length: 10 }, (_, j) => `<button class="tc ${j < c && i < r ? "on" : ""}" data-c="${j + 1}" data-r="${i + 1}"></button>`).join("")).join("")}</div></div>
            <div class="row center" style="margin-top:12px"><button class="btn pink" data-ok>✅ Chèn bảng</button></div><div class="tbl-res"></div>`;
          body.querySelectorAll(".tc").forEach(b => b.onclick = () => { c = +b.dataset.c; r = +b.dataset.r; api.beep("tap"); draw(); });
        }
        body.querySelector("[data-ok]").onclick = check;
      };
      draw();
    }, onDone);
  }

  /* ---------------- Bài 13: phù thuỷ thay chữ ---------------- */
  const REPLACE_LEVELS = [
    { name: "Kem dưa hấu → kem xoài", intro: "Giúp An đổi công thức: thay <b>mọi</b> chữ “dưa hấu” bằng “xoài”. Gõ hoặc chạm chữ gợi ý vào ô <b>Find what</b> và <b>Replace with</b>.",
      text: "Kem sữa chua dưa hấu\nNguyên liệu: dưa hấu 250 g, sữa chua 100 g, mật ong 1 thìa cà phê.\n1. Cho dưa hấu vào tô.\n2. Dùng nĩa dằm nát dưa hấu.\n3. Cho sữa chua và mật ong vào tô, trộn đều.",
      find: "dưa hấu", rep: "xoài", chipsF: ["dưa hấu", "sữa chua", "mật ong"], chipsR: ["xoài", "dâu tây", "chuối"] },
    { name: "Sửa chữ viết tắt", intro: "Lời nhắn của Minh dùng chữ viết tắt “ko”. Hãy thay tất cả “ko” bằng “không” cho đúng chính tả.",
      text: "Chiều nay tớ ko đi đá bóng được.\nTớ phải học bài Tin học, ko thì mai bị kiểm tra ko thuộc.\nCác bạn đừng giận tớ nhé!",
      find: "ko", rep: "không", chipsF: ["ko", "tớ", "bài"], chipsR: ["không", "có", "chưa"] },
    { name: "Sổ lưu niệm lớp 6A", intro: "Khoa gõ nhầm tên lớp thành “6a”. Thay tất cả “6a” bằng “6A”.",
      text: "Sổ lưu niệm lớp 6a\nLớp 6a có 35 bạn, ai cũng vui vẻ.\nThầy chủ nhiệm lớp 6a là thầy Trần Anh Vĩnh.\nMãi nhớ lớp 6a thân yêu!",
      find: "6a", rep: "6A", chipsF: ["6a", "lớp", "bạn"], chipsR: ["6A", "6B", "7A"] }
  ];
  const nfc = s => (s || "").normalize("NFC").trim();
  function replace(root, game, api, onDone) {
    levels(root, api, REPLACE_LEVELS, (body, L, ctl) => {
      let text = L.text, f = "", w = "", hl = false, won = false;
      const target = L.text.split(L.find).join(L.rep);
      const count = () => f ? text.split(f).length - 1 : 0;
      const view = () => {
        let t = api.esc(text);
        if (hl && f) t = t.split(api.esc(f)).join(`<mark>${api.esc(f)}</mark>`);
        return t.replace(/\n/g, "<br>");
      };
      const draw = () => {
        body.innerHTML = `<div class="rep-doc">${view()}</div>
          <div class="fig-fr rep-box"><div class="ft">Find and Replace</div>
            <div class="fl"><b>Find what:</b><input data-f value="${api.esc(f)}" autocomplete="off" autocapitalize="off"></div>
            <div class="chips">${L.chipsF.map(x => `<button class="chip" data-cf="${api.esc(x)}">${api.esc(x)}</button>`).join("")}</div>
            <div class="fl"><b>Replace with:</b><input data-w value="${api.esc(w)}" autocomplete="off" autocapitalize="off"></div>
            <div class="chips">${L.chipsR.map(x => `<button class="chip" data-cw="${api.esc(x)}">${api.esc(x)}</button>`).join("")}</div>
            <div class="fb"><button class="btn light small" data-find>🔍 Find</button><button class="btn light small" data-one>Replace</button><button class="btn pink small" data-all>Replace All</button><button class="btn light small" data-reset>↺ Làm lại</button></div>
            <div class="muted small">${hl && f ? `Tìm thấy <b>${count()}</b> kết quả cho “${api.esc(f)}”.` : ""}</div></div>`;
        const fi = body.querySelector("[data-f]"), wi = body.querySelector("[data-w]");
        fi.oninput = () => { f = nfc(fi.value); hl = false; };
        wi.oninput = () => { w = nfc(wi.value); };
        body.querySelectorAll("[data-cf]").forEach(b => b.onclick = () => { f = b.dataset.cf; hl = false; draw(); });
        body.querySelectorAll("[data-cw]").forEach(b => b.onclick = () => { w = b.dataset.cw; draw(); });
        body.querySelector("[data-find]").onclick = () => { if (!f) return ctl.hint("Gõ từ cần tìm vào ô Find what."); hl = true; api.beep("tap"); draw(); };
        const doRep = all => {
          if (won) return;
          if (!f) return ctl.hint("Gõ từ cần tìm vào ô Find what.");
          if (!count()) return ctl.hint(`Không tìm thấy “${f}” trong văn bản.`);
          if (f !== L.find || w !== L.rep) { ctl.fail(`Thay “${f}” bằng “${w || "(trống)"}” làm hỏng văn bản rồi! Đề bài cần thay “${L.find}” bằng “${L.rep}”. Văn bản đã được đặt lại.`); text = L.text; hl = false; return draw(); }
          text = all ? text.split(f).join(w) : text.replace(f, w);
          hl = false; api.beep("ok"); draw();
          if (text === target) { won = true; ctl.win(all ? "Replace All thay hết trong một lần bấm!" : "Em đã thay lần lượt từng chỗ. Lần sau thử Replace All cho nhanh nhé!"); }
          else ctl.hint(`Đã thay 1 chỗ, còn ${count()} chỗ nữa.`);
        };
        body.querySelector("[data-one]").onclick = () => doRep(false);
        body.querySelector("[data-all]").onclick = () => doRep(true);
        body.querySelector("[data-reset]").onclick = () => { text = L.text; f = w = ""; hl = won = false; ctl.hint(""); draw(); };
      };
      draw();
    }, onDone);
  }

  /* ---------------- Bài 17: xếp khối Scratch ---------------- */
  const pill = (t, g) => `<span class="pill ${g ? "g" : ""}">${t}</span>`;
  const SCRATCH_LEVELS = [
    { name: "Tính tổng hai số", intro: "Xếp các khối theo thuật toán: bắt đầu → chào → <b>nhập a</b> → <b>nhập b</b> → tính tổng → nói kết quả. Chạm khối ở <b>Kho khối</b> để thêm, chạm khối trong <b>Chương trình</b> để bỏ ra.",
      blocks: [["ev", "khi nhấn vào 🏁"], ["looks", "nói <i>Cùng làm toán nhé!</i>"], ["sense", "hỏi <i>Nhập số a:</i> và đợi"], ["var", "đặt <b>a</b> là " + pill("trả lời")], ["sense", "hỏi <i>Nhập số b:</i> và đợi"], ["var", "đặt <b>b</b> là " + pill("trả lời")], ["var", "đặt <b>tong</b> là " + pill("a + b", 1)], ["looks", "nói <i>Tổng a và b là:</i> <b>tong</b>"]],
      run: [["say", "Cùng làm toán nhé!"], ["ask", "Nhập số a:", "3"], ["ask", "Nhập số b:", "5"], ["say", "Tổng a và b là: 8"]] },
    { name: "Mèo đi dạo", intro: "Mèo chào rồi <b>lặp lại 10 lần</b>: đi 10 bước, chạm biên thì bật lại. Hai khối thụt vào nằm <b>bên trong</b> khối lặp.",
      blocks: [["ev", "khi nhấn vào 🏁"], ["looks", "nói <i>Xin chào!</i>"], ["ctrl", "lặp lại <b>10</b> lần"], ["motion", "di chuyển 10 bước", 1], ["motion", "nếu chạm biên, bật lại", 1]],
      run: [["say", "Xin chào!"], ["walk", ""], ["say", "Mình đã đi 10 × 10 = 100 bước!"]] },
    { name: "Bán thiệp lãi hay lỗ", intro: "Nhập tiền bán <b>a</b> trước, tiền vật liệu <b>b</b> sau. Nếu a ≥ b thì nói tiền lãi, còn không thì nói tiền lỗ.",
      blocks: [["ev", "khi nhấn vào 🏁"], ["sense", "hỏi <i>Nhập số tiền bán:</i> và đợi"], ["var", "đặt <b>a</b> là " + pill("trả lời")], ["sense", "hỏi <i>Nhập tiền vật liệu:</i> và đợi"], ["var", "đặt <b>b</b> là " + pill("trả lời")], ["ctrl", "nếu " + pill("a ≥ b", 1) + " thì"], ["looks", "nói <i>Số tiền lãi là:</i> " + pill("a − b", 1), 1], ["ctrl", "còn không thì"], ["looks", "nói <i>Số tiền lỗ là:</i> " + pill("b − a", 1), 1]],
      run: [["ask", "Nhập số tiền bán:", "150 000"], ["ask", "Nhập tiền vật liệu:", "100 000"], ["say", "Số tiền lãi là: 50 000"]] },
    { name: "Điểm trung bình", intro: "Màn khó! Nhập điểm toán (a), văn (b), tiếng Anh (c) theo đúng thứ tự, tính DTB, nếu DTB > 8.0 thì khen, còn không thì động viên.",
      blocks: [["ev", "khi nhấn vào 🏁"], ["sense", "hỏi <i>Nhập điểm toán:</i> và đợi"], ["var", "đặt <b>a</b> là " + pill("trả lời")], ["sense", "hỏi <i>Nhập điểm văn:</i> và đợi"], ["var", "đặt <b>b</b> là " + pill("trả lời")], ["sense", "hỏi <i>Nhập điểm tiếng Anh:</i> và đợi"], ["var", "đặt <b>c</b> là " + pill("trả lời")], ["var", "đặt <b>DTB</b> là " + pill("(a + b + c) / 3", 1)], ["ctrl", "nếu " + pill("DTB > 8.0", 1) + " thì"], ["looks", "nói <i>Bạn được thưởng ngôi sao</i>", 1], ["ctrl", "còn không thì"], ["looks", "nói <i>Bạn cố gắng lên nhé</i>", 1]],
      run: [["ask", "Nhập điểm toán:", "9"], ["ask", "Nhập điểm văn:", "8"], ["ask", "Nhập điểm tiếng Anh:", "10"], ["say", "DTB = 27 / 3 = 9"], ["say", "Bạn được thưởng ngôi sao ⭐"]] }
  ];
  function scratch(root, game, api, onDone) {
    levels(root, api, SCRATCH_LEVELS, (body, L, ctl) => {
      let pool = api.shuffle(L.blocks.map((_, i) => i)), prog = [], busy = false, wrongAt = -1;
      const blk = (i, attr, extra) => { const b = L.blocks[i]; return `<button class="sb ${b[0]} ${extra || ""}" ${attr}="${i}" style="margin-left:${(b[2] || 0) * 22}px">${b[1]}</button>`; };
      const draw = () => {
        body.innerHTML = `<div class="scr-wrap">
          <div class="scr-col"><div class="scr-h">🧰 Kho khối</div><div class="scr-list">${pool.map(i => blk(i, "data-add")).join("") || '<div class="muted">Đã lấy hết khối</div>'}</div></div>
          <div class="scr-col prog"><div class="scr-h">📜 Chương trình</div><div class="scr-list">${prog.map((i, k) => blk(i, "data-del", k === wrongAt ? "wrong" : "")).join("") || '<div class="muted">Chạm khối bên trái để thêm vào đây</div>'}</div></div>
          <div class="scr-col stage"><div class="scr-h">🎬 Sân khấu</div><div class="scr-stage"><div class="cat">🐱</div><div class="bub"></div></div>
            <button class="btn pink" data-run style="width:100%;margin-top:10px">🏁 Chạy</button></div></div>`;
        body.querySelectorAll("[data-add]").forEach(b => b.onclick = () => { if (busy) return; const i = +b.dataset.add; pool = pool.filter(x => x !== i); prog.push(i); wrongAt = -1; api.beep("tap"); draw(); });
        body.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { if (busy) return; const i = +b.dataset.del; prog = prog.filter(x => x !== i); pool.push(i); wrongAt = -1; draw(); });
        body.querySelector("[data-run]").onclick = run;
      };
      const run = async () => {
        if (busy) return;
        if (prog.length < L.blocks.length) return ctl.hint(`Chương trình mới có ${prog.length}/${L.blocks.length} khối. Lấy hết khối trong kho nhé!`);
        const k = prog.findIndex((x, i) => x !== i);
        if (k >= 0) { wrongAt = k; draw(); return ctl.fail(`Khối thứ ${k + 1} chưa đúng chỗ (tô đỏ). Máy tính làm đúng theo thứ tự lệnh, nên thứ tự sai thì kết quả sai!`); }
        busy = true; ctl.hint("▶ Chương trình đang chạy…");
        const stage = body.querySelector(".scr-stage"), cat = stage.querySelector(".cat"), bub = stage.querySelector(".bub");
        for (const [t, a, ans] of L.run) {
          if (!document.body.contains(stage)) return;
          if (t === "walk") { for (let s = 0; s < 4; s++) { cat.style.transform = `translateX(${s % 2 ? -60 : 60}px) scaleX(${s % 2 ? -1 : 1})`; await sleep(450); } cat.style.transform = ""; continue; }
          bub.innerHTML = t === "ask" ? `${a}<div class="ans">⌨️ ${ans}</div>` : a; bub.classList.add("show"); api.beep("tap");
          await sleep(t === "ask" ? 1500 : 1300);
        }
        busy = false; ctl.win("Chương trình chạy đúng: đầu vào → xử lí → đầu ra.");
      };
      draw();
    }, onDone);
  }

  return { pixel, format, table, replace, scratch };
})();
