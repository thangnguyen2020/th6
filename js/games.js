/* =========================================================
   TRÒ CHƠI: "Lập trình cho Bông" (robot) và "Phân loại siêu tốc"
   Dùng chung API do app.js truyền vào: { BONG, beep, rain, esc }
   ========================================================= */
const ROBOT_LEVELS = {
  /* Bài 15 – thuật toán tuần tự */
  seq: [
    { name: "Màn 1 · Đi thẳng", w: 5, h: 3, start: [0, 1], goal: [3, 1], rocks: [],
      intro: "Xếp các lệnh mũi tên để Bông đi tới ngôi sao ⭐. Mỗi lệnh đi 1 ô." },
    { name: "Màn 2 · Rẽ góc", w: 5, h: 3, start: [0, 0], goal: [2, 2], rocks: [[1, 0], [1, 1]],
      intro: "Có đá 🪨 chắn đường! Bông phải đi xuống trước rồi mới sang phải." },
    { name: "Màn 3 · Vòng qua đá", w: 5, h: 3, start: [0, 0], goal: [4, 0], rocks: [[2, 0]],
      intro: "Tảng đá nằm giữa đường. Hãy tìm đường vòng qua nó." },
    { name: "Màn 4 · Sửa lỗi thứ tự", w: 4, h: 3, start: [0, 2], goal: [2, 0], rocks: [[1, 2], [0, 0]],
      pre: [["right"], ["right"], ["up"], ["up"]],
      intro: "Chương trình có sẵn bị SAI THỨ TỰ nên Bông vấp đá. Chạm vào lệnh để bỏ, rồi xếp lại cho đúng." }
  ],
  /* Bài 16 – lặp và rẽ nhánh */
  ctrl: [
    { name: "Màn 1 · Lặp biết trước", w: 6, h: 3, start: [0, 1], goal: [5, 1], rocks: [], maxBlocks: 1,
      intro: "Chỉ được dùng 1 khối! Hãy dùng khối 🔁 Lặp để Bông đi 5 bước sang phải." },
    { name: "Màn 2 · Cầu thang", w: 4, h: 4, start: [0, 0], goal: [3, 3], rocks: [[0, 1], [1, 2], [2, 3]], maxBlocks: 1,
      intro: "Bông xuống cầu thang: sang phải, đi xuống… lặp lại 3 lần. Chỉ được dùng 1 khối lặp." },
    { name: "Màn 3 · Rẽ nhánh dạng đủ", track: "rock",
      intro: "Bông chạy trên đường có đá. Chọn việc cho từng nhánh rồi bấm Chạy. Bông sẽ thử trên 3 con đường khác nhau." },
    { name: "Màn 4 · Rẽ nhánh dạng thiếu", track: "berry",
      intro: "Trên đường có dâu 🍓. Chọn việc khi gặp dâu để Bông nhặt hết dâu và về đích." }
  ]
};

const BongGames = (() => {
  const DIRS = { up: ["⬆️", 0, -1, "Đi lên"], down: ["⬇️", 0, 1, "Đi xuống"], left: ["⬅️", -1, 0, "Sang trái"], right: ["➡️", 1, 0, "Sang phải"] };
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  /* ---------------- robot ---------------- */
  function robot(root, levelsKey, api, onLevel) {
    const levels = ROBOT_LEVELS[levelsKey];
    let li = 0;
    const show = () => {
      const L = levels[li];
      tabs.querySelectorAll("[data-lv]").forEach(b => b.classList.toggle("on", +b.dataset.lv === li));
      if (L.track) return track(root, L, api, done);
      grid(root, L, api, done, levelsKey === "ctrl");
    };
    const done = ok => {
      if (!ok) return;
      onLevel(li + 1, levels.length);
      li++;
      if (li < levels.length) show();
    };
    root.innerHTML = `<div class="lvl-tabs">${levels.map((l, i) => `<button class="chip" data-lv="${i}">${i + 1}</button>`).join("")}</div><div class="game-area"></div>`;
    root.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => { li = +b.dataset.lv; show(); });
    const area = root.querySelector(".game-area");
    const tabs = root.querySelector(".lvl-tabs");
    root = area;
    show();
    return () => {};
  }

  function grid(root, L, api, done, allowLoop) {
    let prog = (L.pre || []).map(c => ({ cmds: c.slice(), times: 1 }));
    let openLoop = null; // khối lặp đang thêm lệnh vào
    let running = false;
    const cell = 64;
    const render = () => {
      const count = prog.length;
      root.innerHTML = `
        <div class="say"><div class="bong-wrap sm">${api.BONG}</div><div class="bubble"><b>${L.name}</b><br>${L.intro}</div></div>
        <div class="board" style="grid-template-columns:repeat(${L.w},${cell}px);width:${L.w * cell + (L.w - 1) * 4}px">
          ${Array.from({ length: L.w * L.h }, (_, k) => {
            const x = k % L.w, y = Math.floor(k / L.w);
            const rock = L.rocks.some(r => r[0] === x && r[1] === y);
            const goal = L.goal[0] === x && L.goal[1] === y;
            return `<div class="cell">${rock ? "🪨" : goal ? "⭐" : ""}</div>`;
          }).join("")}
          <div class="sprite" style="width:${cell}px;height:${cell}px">${api.BONG}</div>
        </div>
        <div class="palette">
          ${Object.entries(DIRS).map(([k, d]) => `<button class="pbtn" data-dir="${k}">${d[0]}<small>${d[3]}</small></button>`).join("")}
          ${allowLoop ? `<button class="pbtn loop ${openLoop ? "on" : ""}" data-loop>🔁<small>${openLoop ? "Xong khối lặp" : "Khối lặp"}</small></button>` : ""}
        </div>
        <div class="program">
          <div class="ph">🧾 Chương trình của Bông ${L.maxBlocks ? `<span class="muted">(tối đa ${L.maxBlocks} khối, đang dùng ${count})</span>` : ""}</div>
          <div class="blocks">${prog.length ? prog.map((b, i) => b.loop ? `
              <div class="lblock ${openLoop === b ? "open" : ""}">
                <div class="lh">🔁 Lặp lại <button class="mini" data-minus="${i}">−</button><b>${b.times}</b><button class="mini" data-plus="${i}">+</button> lần:</div>
                <div class="inner">${b.cmds.map((c, j) => `<button class="cmd" data-rmin="${i}:${j}">${DIRS[c][0]}</button>`).join("") || '<span class="muted">chạm mũi tên để thêm lệnh vào đây</span>'}</div>
                <button class="mini del" data-rm="${i}">✖</button>
              </div>` : `<button class="cmd" data-rm="${i}">${DIRS[b.cmds[0]][0]}</button>`).join("") : '<span class="muted">Chạm vào các mũi tên ở trên để thêm lệnh.</span>'}</div>
        </div>
        <div class="row center" style="margin-top:12px">
          <button class="btn green" data-run>▶️ Chạy</button>
          <button class="btn light" data-clear>🗑️ Xoá hết</button>
        </div>
        <div class="gmsg"></div>`;
      place(L.start, false);
      root.querySelectorAll("[data-dir]").forEach(b => b.onclick = () => {
        if (running) return;
        const d = b.dataset.dir;
        if (openLoop) openLoop.cmds.push(d);
        else {
          if (L.maxBlocks && prog.length >= L.maxBlocks) return msg(`Màn này chỉ được dùng ${L.maxBlocks} khối thôi. Hãy dùng khối 🔁 Lặp nhé!`, "bad");
          prog.push({ cmds: [d], times: 1 });
        }
        api.beep("tap"); render();
      });
      const lb = root.querySelector("[data-loop]");
      if (lb) lb.onclick = () => {
        if (running) return;
        if (openLoop) { openLoop = null; render(); return; }
        if (L.maxBlocks && prog.length >= L.maxBlocks) return msg(`Màn này chỉ được dùng ${L.maxBlocks} khối. Hãy xoá bớt khối cũ.`, "bad");
        openLoop = { loop: true, cmds: [], times: 2 }; prog.push(openLoop); api.beep("tap"); render();
      };
      root.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => { if (running) return; const x = prog[+b.dataset.rm]; if (x === openLoop) openLoop = null; prog.splice(+b.dataset.rm, 1); render(); });
      root.querySelectorAll("[data-rmin]").forEach(b => b.onclick = () => { if (running) return; const [i, j] = b.dataset.rmin.split(":").map(Number); prog[i].cmds.splice(j, 1); render(); });
      root.querySelectorAll("[data-plus]").forEach(b => b.onclick = () => { const x = prog[+b.dataset.plus]; x.times = Math.min(9, x.times + 1); render(); });
      root.querySelectorAll("[data-minus]").forEach(b => b.onclick = () => { const x = prog[+b.dataset.minus]; x.times = Math.max(2, x.times - 1); render(); });
      root.querySelector("[data-clear]").onclick = () => { if (running) return; prog = []; openLoop = null; render(); };
      root.querySelector("[data-run]").onclick = run;
    };
    const sprite = () => root.querySelector(".sprite");
    const place = (p, anim) => {
      const s = sprite(); if (!s) return;
      s.style.transition = anim ? "transform .35s ease" : "none";
      s.style.transform = `translate(${p[0] * (cell + 4)}px, ${p[1] * (cell + 4)}px)`;
    };
    const msg = (t, cls) => { const m = root.querySelector(".gmsg"); if (m) m.innerHTML = `<div class="verdict ${cls}" style="margin-top:12px">${t}</div>`; };
    async function run() {
      if (running) return;
      openLoop = null;
      const steps = [];
      prog.forEach(b => { for (let t = 0; t < b.times; t++) steps.push(...b.cmds); });
      if (!steps.length) return msg("Chương trình chưa có lệnh nào!", "bad");
      render(); running = true;
      let p = L.start.slice();
      for (const d of steps) {
        const n = [p[0] + DIRS[d][1], p[1] + DIRS[d][2]];
        if (n[0] < 0 || n[1] < 0 || n[0] >= L.w || n[1] >= L.h) { running = false; api.beep("bad"); return msg("Ối! Bông đi ra ngoài bản đồ rồi. Sửa chương trình nhé!", "bad"); }
        if (L.rocks.some(r => r[0] === n[0] && r[1] === n[1])) {
          sprite().classList.add("shake"); running = false; api.beep("bad");
          return msg("Bông vấp phải đá 🪨! Kiểm tra lại thứ tự các lệnh.", "bad");
        }
        p = n; place(p, true); api.beep("tap"); await sleep(420);
        if (p[0] === L.goal[0] && p[1] === L.goal[1]) {
          running = false; api.beep("win"); api.rain(["⭐", "🌟"], 16);
          msg("Tuyệt vời! Bông đã tới ngôi sao. 🎉", "ok");
          setTimeout(() => done(true), 1400);
          return;
        }
      }
      running = false; api.beep("bad");
      msg("Bông đã làm hết lệnh nhưng chưa tới ⭐. Thêm lệnh nữa nhé!", "part");
    }
    render();
  }

  /* đường chạy dùng rẽ nhánh */
  function track(root, L, api, done) {
    const isRock = L.track === "rock";
    const acts = isRock ? [["jump", "🦘 Nhảy qua"], ["walk", "👣 Đi 1 bước"], ["stay", "✋ Đứng yên"]]
      : [["pick", "🧺 Nhặt dâu"], ["jump", "🦘 Nhảy 2 ô"], ["stay", "✋ Đứng yên"]];
    let choice = { a: null, b: null };
    const roads = isRock ? [[2, 4], [3, 5], [1, 4]] : [[1, 3, 4], [2, 5], [1, 2, 6]];
    const N = 8;
    const render = () => {
      root.innerHTML = `
        <div class="say"><div class="bong-wrap sm">${api.BONG}</div><div class="bubble"><b>${L.name}</b><br>${L.intro}</div></div>
        <div class="program">
          <div class="ph">🧾 Chương trình của Bông</div>
          <div class="code">
            <div>🔁 <b>Lặp lại cho đến khi</b> tới ⭐:</div>
            ${isRock ? `
              <div class="ind">❓ <b>Nếu</b> phía trước có 🪨 <b>thì</b> ${slot("a")}</div>
              <div class="ind"><b>nếu không thì</b> ${slot("b")}</div>` : `
              <div class="ind">👣 Đi 1 bước</div>
              <div class="ind">❓ <b>Nếu</b> ô này có 🍓 <b>thì</b> ${slot("a")}</div>`}
          </div>
        </div>
        <div id="tracks"></div>
        <div class="row center" style="margin-top:12px"><button class="btn green" data-run>▶️ Chạy</button></div>
        <div class="gmsg"></div>`;
      root.querySelectorAll("[data-slot]").forEach(b => b.onclick = () => {
        const k = b.dataset.slot;
        const i = acts.findIndex(a => a[0] === choice[k]);
        choice[k] = acts[(i + 1) % acts.length][0]; api.beep("tap"); render();
      });
      drawTracks(-1);
      root.querySelector("[data-run]").onclick = run;
    };
    const slot = k => `<button class="slotbtn ${choice[k] ? "filled" : ""}" data-slot="${k}">${choice[k] ? acts.find(a => a[0] === choice[k])[1] : "Chạm để chọn…"}</button>`;
    const drawTracks = () => {
      root.querySelector("#tracks").innerHTML = roads.map((r, ri) => `
        <div class="track" id="tr${ri}">${Array.from({ length: N }, (_, x) => `<div class="cell">${x === N - 1 ? "⭐" : r.includes(x) ? (isRock ? "🪨" : "🍓") : ""}</div>`).join("")}
        <div class="sprite">${api.BONG}</div></div>`).join("");
    };
    const msg = (t, cls) => { root.querySelector(".gmsg").innerHTML = `<div class="verdict ${cls}" style="margin-top:12px">${t}</div>`; };
    async function run() {
      if (!choice.a || (isRock && !choice.b)) return msg("Hãy chọn việc cho các ô trống trước đã!", "bad");
      drawTracks();
      for (let ri = 0; ri < roads.length; ri++) {
        const r = roads[ri].slice(), tr = root.querySelector("#tr" + ri), sp = tr.querySelector(".sprite"), cells = tr.querySelectorAll(".cell");
        const w = cells[0].getBoundingClientRect().width + 4;
        let p = 0, guard = 0;
        const mv = () => { sp.style.transform = `translateX(${p * w}px)`; };
        while (p < N - 1) {
          if (++guard > 14) { api.beep("bad"); return msg("Bông đứng mãi một chỗ, vòng lặp không bao giờ dừng! Đổi lựa chọn nhé.", "bad"); }
          let act;
          if (isRock) act = r.includes(p + 1) ? choice.a : choice.b;
          else { p++; mv(); await sleep(300); if (p >= N - 1) break; act = r.includes(p) ? choice.a : null; }
          if (act === "walk") { p++; }
          else if (act === "jump") { p += 2; }
          else if (act === "pick") { const k = r.indexOf(p); r.splice(k, 1); cells[p].textContent = "🧺"; api.beep("ok"); }
          else if (act === "stay" && isRock) { await sleep(150); continue; }
          if (p > N - 1) p = N - 1;
          mv(); await sleep(380);
          if (isRock && roads[ri].includes(p)) { sp.classList.add("shake"); api.beep("bad"); return msg(`Đường ${ri + 1}: Bông vấp phải đá 🪨! Nghĩ lại xem khi nào thì nhảy, khi nào thì đi nhé.`, "bad"); }
        }
        if (!isRock && r.length) { api.beep("bad"); return msg(`Đường ${ri + 1}: Bông về đích nhưng còn ${r.length} quả dâu chưa nhặt 🍓.`, "bad"); }
        api.beep("ok");
      }
      api.beep("win"); api.rain(["⭐", isRock ? "🦘" : "🍓"], 16);
      msg(isRock ? "Giỏi quá! Nếu có đá thì nhảy, nếu không thì đi: đó là rẽ nhánh DẠNG ĐỦ nằm trong vòng LẶP. 🎉"
        : "Tuyệt! Nếu có dâu thì nhặt, không có thì bỏ qua: đó là rẽ nhánh DẠNG THIẾU. 🎉", "ok");
      setTimeout(() => done(true), 1800);
    }
    render();
  }

  /* ---------------- phân loại siêu tốc ---------------- */
  function sort(root, game, api, onDone) {
    let ri = 0, right = 0, total = 0;
    const round = () => {
      const R = game.rounds[ri];
      const items = api.shuffle(R.items);
      let k = 0, left = 40, alive = true;
      const timer = setInterval(() => { left--; const t = root.querySelector(".gt"); if (t) t.textContent = "⏰ " + left + " giây"; if (left <= 0) { clearInterval(timer); next(); } }, 1000);
      const next = () => { if (!alive) return; alive = false; clearInterval(timer); ri++; ri < game.rounds.length ? round() : end(); };
      const show = () => {
        if (!alive) return;
        if (k >= items.length) return next();
        root.innerHTML = `
          <div class="row" style="justify-content:space-between"><b>Vòng ${ri + 1}/${game.rounds.length}</b><span class="timer gt">⏰ ${left} giây</span></div>
          <div class="sort-card">${api.esc(items[k][0])}</div>
          <div class="sort-btns">${R.groups.map((g, gi) => `<button class="btn ${gi ? "pink" : ""}" data-g="${gi}">${g}</button>`).join("")}</div>
          <div class="muted" style="text-align:center;margin-top:10px">Đúng ${right} · Câu ${k + 1}/${items.length}</div>`;
        root.querySelectorAll("[data-g]").forEach(b => b.onclick = () => {
          const ok = +b.dataset.g === items[k][1]; total++;
          if (ok) { right++; api.beep("ok"); } else api.beep("bad");
          const c = root.querySelector(".sort-card");
          c.classList.add(ok ? "ok" : "bad");
          if (!ok) c.innerHTML += `<div class="small">→ ${R.groups[items[k][1]]}</div>`;
          root.querySelectorAll("[data-g]").forEach(x => x.disabled = true);
          setTimeout(() => { k++; show(); }, ok ? 350 : 1300);
        });
      };
      show();
    };
    const end = () => {
      const all = game.rounds.reduce((a, r) => a + r.items.length, 0);
      onDone(right, all);
    };
    round();
  }

  return { robot, sort };
})();
