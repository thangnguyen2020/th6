/* Tin học 6 cùng Bông – ứng dụng web tĩnh, lưu dữ liệu trên thiết bị (localStorage) */
(() => {
  "use strict";

  const STORE_KEY = "bong-tin6-v1";
  const HISTORY_MAX = 15;
  const AVATARS = ["🐱", "🐶", "🐼", "🦊", "🐰", "🐻", "🦄", "🐬", "🐧", "🦖", "🐝", "🌻"];
  const BONG = '<img class="bong" src="img/bong.png" alt="Bông">';
  const $app = document.getElementById("app");
  const $sheet = document.getElementById("sheet");

  /* ================== lưu trữ ================== */
  let store = load();
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY));
      if (s && Array.isArray(s.profiles)) return s;
    } catch (e) { /* bỏ qua */ }
    return { profiles: [], current: null, sound: true };
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); }
    catch (e) { toastSheet("Bộ nhớ của iPad đầy, chưa lưu được kết quả."); }
  }
  const me = () => store.profiles.find(p => p.id === store.current) || null;

  /* ================== tiện ích ================== */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const LETTERS = "ABCDEFGH";
  const fmt = n => (Math.round(n * 100) / 100).toLocaleString("vi-VN");
  const fmtTime = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  const fmtDate = t => { const d = new Date(t); return `${d.getDate()}/${d.getMonth() + 1} lúc ${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`; };
  const starsFor = score => score >= 13.5 ? 3 : score >= 10.5 ? 2 : score >= 7.5 ? 1 : 0;
  const secLabel = sec => { const s = SECTIONS[sec]; return `Bài ${s.lesson} – ${s.title} (${s.page})`; };

  /* ================== âm thanh ================== */
  let actx = null;
  function beep(kind) {
    if (!store.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = { tap: [660], ok: [660, 880], bad: [300, 220], win: [523, 659, 784, 1047] }[kind] || [600];
      notes.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = "sine"; o.frequency.value = f;
        const t = actx.currentTime + i * 0.12;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.2);
      });
    } catch (e) { /* bỏ qua */ }
  }
  function rain(emojis, n = 26) {
    const fx = document.getElementById("fx");
    for (let i = 0; i < n; i++) {
      const el = document.createElement("div");
      el.className = "fall";
      el.textContent = emojis[i % emojis.length];
      el.style.left = Math.random() * 100 + "vw";
      el.style.animationDuration = 2 + Math.random() * 2.5 + "s";
      el.style.animationDelay = Math.random() * 0.8 + "s";
      fx.appendChild(el);
      setTimeout(() => el.remove(), 5000);
    }
  }

  /* ================== khung trang ================== */
  let timerHandle = null;
  function setTop(title, right) {
    document.getElementById("topTitle").textContent = title;
    const p = me();
    document.getElementById("starCount").textContent = "⭐ " + (p ? p.stars : 0);
    document.getElementById("btnSound").textContent = store.sound ? "🔊" : "🔇";
    const tr = document.querySelector(".top-right");
    tr.querySelectorAll(".timer").forEach(e => e.remove());
    if (right) tr.insertAdjacentHTML("afterbegin", right);
  }
  function go(fn, ...args) {
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
    closeSheet();
    $app.onclick = null;
    lessonBtn(null);
    fn(...args);
    window.scrollTo(0, 0);
  }
  /* nút về trang đầu của bài đang học (hiện khi đang ở trong một chặng) */
  let curLesson = null;
  function lessonBtn(lid) {
    curLesson = lid;
    const b = document.getElementById("btnLesson");
    b.classList.toggle("hidden", !lid);
    if (lid) b.querySelector("span").textContent = "Bài " + lid;
  }
  document.getElementById("btnLesson").onclick = () => { if (curLesson) go(lesson, curLesson); };
  document.getElementById("btnHome").onclick = () => {
    if (quiz && !quiz.done) { confirmLeave(); return; }
    go(store.current ? home : profiles);
  };
  document.getElementById("btnSound").onclick = () => { store.sound = !store.sound; save(); setTop(document.getElementById("topTitle").textContent); };

  function openSheet(html, center) {
    $sheet.innerHTML = `<div class="panel ${center ? "center" : ""}">${html}</div>`;
    $sheet.classList.remove("hidden");
  }
  function closeSheet() { $sheet.classList.add("hidden"); $sheet.innerHTML = ""; }
  $sheet.addEventListener("click", e => { if (e.target === $sheet) closeSheet(); });
  function toastSheet(msg) {
    openSheet(`<div class="say"><div class="bong-wrap sm">${BONG}</div><div>${msg}</div></div><div class="row end"><button class="btn" data-close>Đồng ý</button></div>`, true);
    $sheet.querySelector("[data-close]").onclick = closeSheet;
  }
  function confirmBox(msg, okText, onOk, cancelText = "Quay lại") {
    openSheet(`<div class="say"><div class="bong-wrap sm">${BONG}</div><div>${msg}</div></div>
      <div class="row end"><button class="btn light" data-no>${cancelText}</button><button class="btn pink" data-yes>${okText}</button></div>`, true);
    $sheet.querySelector("[data-no]").onclick = closeSheet;
    $sheet.querySelector("[data-yes]").onclick = () => { closeSheet(); onOk(); };
  }

  /* ================== hồ sơ người học ================== */
  function profiles() {
    setTop("Ai đang học nhỉ?");
    const list = store.profiles.map(p => `
      <button class="tile profile-tile" data-pick="${p.id}"><div class="av">${p.avatar}</div><div class="t">${esc(p.name)}</div><div class="s">⭐ ${p.stars} · ${p.history.length} bài đã làm</div></button>`).join("");
    $app.innerHTML = `
      <div class="say"><div class="bong-wrap lg bounce">${BONG}</div>
        <div class="bubble"><span class="big">Chào bạn nhỏ! Tớ là Bông.</span>Mỗi bạn có một hồ sơ riêng để Bông nhớ điểm, sao và sticker của từng bạn. Chạm vào tên của mình nhé!</div></div>
      <div class="grid">${list}
        <button class="tile profile-tile" data-add><div class="av">➕</div><div class="t">Thêm bạn mới</div></button></div>
      ${store.profiles.length ? `<div class="row center" style="margin-top:24px"><button class="btn light small" data-manage>✏️ Sửa / xoá hồ sơ</button></div>` : ""}`;
    $app.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => { store.current = b.dataset.pick; save(); beep("tap"); go(home); });
    $app.querySelector("[data-add]").onclick = () => editProfile(null);
    const m = $app.querySelector("[data-manage]");
    if (m) m.onclick = manageProfiles;
  }
  function editProfile(p) {
    let avatar = p ? p.avatar : AVATARS[store.profiles.length % AVATARS.length];
    openSheet(`<h2>${p ? "Sửa hồ sơ" : "Bạn mới tên là gì?"}</h2>
      <input type="text" id="pname" maxlength="20" placeholder="Ví dụ: Na, Bin, Bống…" value="${p ? esc(p.name) : ""}">
      <div class="muted" style="margin-top:14px;font-weight:800">Chọn hình đại diện</div>
      <div class="avatar-pick">${AVATARS.map(a => `<button data-av="${a}" class="${a === avatar ? "on" : ""}">${a}</button>`).join("")}</div>
      <div class="row end"><button class="btn light" data-no>Huỷ</button><button class="btn pink" data-yes>Lưu</button></div>`, true);
    $sheet.querySelectorAll("[data-av]").forEach(b => b.onclick = () => {
      avatar = b.dataset.av; $sheet.querySelectorAll("[data-av]").forEach(x => x.classList.toggle("on", x === b));
    });
    $sheet.querySelector("[data-no]").onclick = closeSheet;
    $sheet.querySelector("[data-yes]").onclick = () => {
      const name = $sheet.querySelector("#pname").value.trim();
      if (!name) { $sheet.querySelector("#pname").focus(); return; }
      if (p) { p.name = name; p.avatar = avatar; }
      else {
        const np = { id: "p" + Date.now(), name, avatar, stars: 0, stickers: [], history: [], inprogress: null };
        store.profiles.push(np); store.current = np.id;
      }
      save(); closeSheet(); go(p ? profiles : home);
    };
  }
  function manageProfiles() {
    openSheet(`<h2>Sửa / xoá hồ sơ</h2>${store.profiles.map(p => `
      <div class="row" style="margin-bottom:10px"><span style="font-size:34px">${p.avatar}</span><b style="flex:1">${esc(p.name)}</b>
      <button class="btn light small" data-edit="${p.id}">Sửa</button><button class="btn light small" data-del="${p.id}">Xoá</button></div>`).join("")}
      <div class="row end"><button class="btn" data-no>Xong</button></div>`, true);
    $sheet.querySelector("[data-no]").onclick = closeSheet;
    $sheet.querySelectorAll("[data-edit]").forEach(b => b.onclick = () => editProfile(store.profiles.find(p => p.id === b.dataset.edit)));
    $sheet.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
      const p = store.profiles.find(x => x.id === b.dataset.del);
      confirmBox(`Xoá hồ sơ <b>${esc(p.name)}</b>? Toàn bộ điểm, sao và sticker của bạn ấy sẽ mất.`, "Xoá", () => {
        store.profiles = store.profiles.filter(x => x !== p);
        if (store.current === p.id) store.current = null;
        save(); go(profiles);
      });
    });
  }

  /* ================== trang chính ================== */
  function home() {
    const p = me();
    if (!p) return profiles();
    if (p.inprogress && p.inprogress.endAt <= Date.now()) { quiz = p.inprogress; submit(true); return; }
    setTop("Tin học 6 cùng Bông");
    const greet = p.history.length
      ? `Hôm nay mình ôn tiếp nhé! Bạn đã có <b>${p.stars} ngôi sao</b> và <b>${p.stickers.length} sticker</b> rồi đó.`
      : "Mỗi bài học là một chuyến bay. Làm xong mỗi chặng, bạn nhận được sao ⭐ và sticker nhé!";
    const resume = p.inprogress && p.inprogress.endAt > Date.now()
      ? `<button class="tile" data-resume style="border-color:var(--pink-d);margin-bottom:16px"><div class="emo" style="background:#fde3ef">▶️</div><div><div class="t">Làm tiếp bài đang dở</div><div class="s">${esc(MODES[p.inprogress.mode] ? MODES[p.inprogress.mode].title : "Bài kiểm tra")} · còn ${fmtTime((p.inprogress.endAt - Date.now()) / 1000)}</div></div></button>` : "";
    $app.innerHTML = `
      <div class="say"><div class="bong-wrap bounce">${BONG}</div>
        <div class="bubble"><span class="big">Chào ${esc(p.name)}! ${p.avatar}</span>${greet}</div></div>
      ${resume}
      <div class="section-title">📖 Học bài <span class="muted sm2">17 bài theo SGK · bài có nhãn 🎯 nằm trong đề cương ôn thi HKI</span></div>
      ${TOPICS.map(t => `<details class="topic" ${p.closedTopics && p.closedTopics.includes(t.id) ? "" : "open"} data-topic="${t.id}"><summary>${t.title}<span class="muted sm2"> · ⭐ ${t.lessons.reduce((a, id) => a + lessonStarTotal(id), 0)}/${t.lessons.length * 24}</span></summary>
        <div class="grid">${t.lessons.map(id => LESSONS.find(x => x.id === id)).filter(Boolean).map(l => `
        <button class="tile" data-lesson="${l.id}"><div class="emo" style="background:${l.color}">${l.emoji}</div><div><div class="t">${l.title}${HKI_LESSONS.includes(l.id) ? ' <span class="hki">🎯 Ôn thi HKI</span>' : ""}</div><div class="s">${LESSON_PLAN[l.id].stages.length + 1} chặng chính + 3 chặng thưởng · ⭐ ${lessonStarTotal(l.id)}/24</div></div></button>`).join("")}</div></details>`).join("")}
      <div class="section-title">📝 Làm bài kiểm tra</div>
      <div class="grid">${Object.entries(MODES).map(([k, m]) => `
        <button class="tile" data-mode="${k}"><div class="emo" style="background:#f4f0ff">${m.emoji}</div><div><div class="t">${m.title}</div><div class="s">${m.sub}</div></div></button>`).join("")}</div>
      <div class="section-title">🎒 Của ${esc(p.name)}</div>
      <div class="grid">
        <button class="tile" data-history><div class="emo" style="background:#e3f2ff">🗂️</div><div><div class="t">Xem lại 15 bài gần nhất</div><div class="s">${p.history.length} bài · có lời giải và hướng dẫn ôn</div></div></button>
        <button class="tile" data-album><div class="emo" style="background:#fff2d9">🎁</div><div><div class="t">Bộ sưu tập sticker</div><div class="s">${p.stickers.length}/${STICKERS.length} sticker</div></div></button>
        <button class="tile" data-switch><div class="emo" style="background:#fde3ef">${p.avatar}</div><div><div class="t">Đổi người học</div><div class="s">Chọn hoặc thêm bạn khác</div></div></button>
      </div>`;
    $app.querySelectorAll("[data-lesson]").forEach(b => b.onclick = () => go(lesson, +b.dataset.lesson));
    $app.querySelectorAll("details.topic").forEach(d => d.ontoggle = () => {
      const id = +d.dataset.topic; p.closedTopics = (p.closedTopics || []).filter(x => x !== id);
      if (!d.open) p.closedTopics.push(id); save();
    });
    $app.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => go(modeIntro, b.dataset.mode));
    $app.querySelector("[data-history]").onclick = () => go(history);
    $app.querySelector("[data-album]").onclick = () => go(album);
    $app.querySelector("[data-switch]").onclick = () => go(profiles);
    const r = $app.querySelector("[data-resume]");
    if (r) r.onclick = () => { quiz = p.inprogress; go(runQuiz); };
  }

  /* ================== học bài ================== */
  const SHAPES = [
    ["Hình elip", '<ellipse cx="70" cy="35" rx="62" ry="28" fill="#f9c6dc" stroke="#23264f" stroke-width="4"/>', "Bắt đầu hoặc kết thúc"],
    ["Hình bình hành", '<polygon points="28,8 134,8 112,62 6,62" fill="#b9ebc4" stroke="#23264f" stroke-width="4"/>', "Nhập dữ liệu hoặc in kết quả"],
    ["Hình chữ nhật", '<rect x="10" y="8" width="120" height="54" fill="#ffe9a8" stroke="#23264f" stroke-width="4"/>', "Bước xử lí, tính toán"],
    ["Hình thoi", '<polygon points="70,4 134,35 70,66 6,35" fill="#9fe3a8" stroke="#23264f" stroke-width="4"/>', "Kiểm tra điều kiện (2 hướng: Đúng, Sai)"],
    ["Mũi tên", '<line x1="10" y1="35" x2="118" y2="35" stroke="#23264f" stroke-width="5"/><polygon points="132,35 112,24 112,46" fill="#23264f"/>', "Chỉ hướng thực hiện tiếp theo"]
  ];
  const API = { BONG, beep: k => beep(k), rain: (e, n) => rain(e, n), esc, shuffle };

  /* sao của từng chặng, lưu theo hồ sơ */
  const stKey = (lid, sid) => `${lid}-${sid}`;
  function getStars(lid, sid) { const p = me(); return (p && p.lessonStars && p.lessonStars[stKey(lid, sid)]) || 0; }
  function setStars(lid, sid, n) {
    const p = me(); p.lessonStars = p.lessonStars || {};
    const old = p.lessonStars[stKey(lid, sid)] || 0;
    if (n > old) { p.lessonStars[stKey(lid, sid)] = n; p.stars += n - old; save(); }
    return Math.max(0, n - old);
  }
  /* danh sách chặng của một bài: 4 chặng chính + thử thách + 3 chặng thưởng */
  function stagesOf(lid) {
    const P = LESSON_PLAN[lid];
    const main = P.stages.map(s => ({ ...s, kind: "learn" }));
    main.push({ id: "c5", emoji: "🏆", min: 4, title: "Thử thách của Bông", sub: "10 câu hỏi, gom sao", kind: "challenge" });
    const bonus = [
      { id: "c6", emoji: "💖", min: 4, title: "Em có biết?", sub: "Những điều thú vị quanh bài học", kind: "facts" },
      { id: "c7", emoji: P.game.emoji, min: 6, title: P.game.title, sub: P.game.sub, kind: "game" },
      { id: "c8", emoji: "🃏", min: 4, title: "Thẻ ghi nhớ", sub: "Lật hết thẻ để nhớ lâu", kind: "cards" }
    ];
    return { main, bonus, all: main.concat(bonus) };
  }
  function lessonStarTotal(lid) { return stagesOf(lid).all.reduce((a, s) => a + getStars(lid, s.id), 0); }
  const starRow = n => `<div class="srow">${[1, 2, 3].map(k => `<span class="${k <= n ? "" : "off"}">★</span>`).join("")}</div>`;

  function lesson(id, focusSec, backAtt) {
    const l = LESSONS.find(x => x.id === id), P = LESSON_PLAN[id];
    setTop(l.title);
    const S = stagesOf(id);
    const nextId = (S.main.find(s => getStars(id, s.id) === 0) || {}).id;
    const tile = (s, i) => `
      <button class="stage ${s.kind === "learn" || s.kind === "challenge" ? "" : "bonus"} ${s.id === nextId ? "next" : ""}" data-stage="${s.id}">
        ${s.id === nextId ? '<span class="go">Học tiếp ➜</span>' : ""}
        <div class="se">${s.emoji}</div>
        <div class="sm">Chặng ${i + 1} · khoảng ${s.min} phút</div>
        <div class="st">${s.title}</div><div class="ss">${s.sub}</div>${starRow(getStars(id, s.id))}
      </button>`;
    const back = backAtt ? `<div class="row" style="margin-bottom:12px"><button class="btn pink small" data-backres>⬅ Quay lại bài làm</button></div>` : "";
    $app.innerHTML = back + `
      <div class="say"><div class="bong-wrap sm">${BONG}</div><div class="bubble"><b>Sau bài này em sẽ:</b><ul class="goals">${P.goals.map(g => `<li>${g}</li>`).join("")}</ul></div></div>
      <div class="numbers">${l.numbers.map(([n, t]) => `<div class="num"><div class="n">${n}</div><div class="l">${t}</div></div>`).join("")}</div>
      <div class="section-title">🚀 Bài học chính <span class="muted sm2">khoảng 20 phút · ${S.main.length} chặng</span></div>
      <div class="stages">${S.main.map(tile).join("")}</div>
      <div class="section-title">🎁 Chặng thưởng <span class="muted sm2">Chơi khi còn thời gian, hoặc để ôn vào hôm sau</span></div>
      <div class="stages">${S.bonus.map((s, i) => tile(s, S.main.length + i)).join("")}</div>
      <div class="section-title">📋 Tóm tắt bài <span class="muted sm2">ôn nhanh trước khi kiểm tra</span></div>
      ${l.sections.map(s => {
        const st = S.main.findIndex(x => x.sec === s.sec);
        return `
        <div class="card" id="sec-${s.sec.replace(".", "-")}" style="margin-top:16px">
          <h3>${SECTIONS[s.sec].title}</h3><div class="secref">📘 ${SECTIONS[s.sec].page}</div>
          <ul class="points">${s.points.map(x => `<li>${x}</li>`).join("")}</ul>
          ${s.shapes ? `<div class="shapes">${SHAPES.map((sh, i) => `<button class="shape" data-shape="${i}"><svg viewBox="0 0 140 70">${sh[1]}</svg><div><b>${sh[0]}</b></div><div class="m hide">${sh[2]}</div></button>`).join("")}</div>` : ""}
          ${s.flow === "branch" ? `<div class="fig two">${FIG.ifThen()}${FIG.ifElse()}</div>` : s.flow === "loop" ? `<div class="fig">${FIG.loop()}</div>` : ""}
          ${st >= 0 ? `<button class="btn light small" data-stage="${S.main[st].id}" style="margin-top:10px">📖 Học chi tiết: Chặng ${st + 1} · ${S.main[st].title}</button>` : ""}
        </div>`;
      }).join("")}
      <div class="row center" style="margin-top:26px">
        ${backAtt ? `<button class="btn pink" data-backres>⬅ Quay lại bài làm</button>` : ""}
        <button class="btn light" data-home>🏠 Về trang chính</button>
      </div>`;
    $app.querySelectorAll("[data-backres]").forEach(b => b.onclick = () => {
      const y = reviewScroll;
      go(result, backAtt, false);
      setTimeout(() => window.scrollTo(0, y), 60);
    });
    $app.querySelectorAll("[data-shape]").forEach(b => b.onclick = () => { b.querySelector(".m").classList.remove("hide"); beep("tap"); });
    $app.querySelectorAll("[data-stage]").forEach(b => b.onclick = () => go(openStage, id, b.dataset.stage));
    $app.querySelector("[data-home]").onclick = () => go(home);
    if (focusSec) {
      const el = document.getElementById("sec-" + focusSec.replace(".", "-"));
      if (el) setTimeout(() => { el.scrollIntoView({ behavior: "smooth", block: "start" }); el.style.boxShadow = "0 0 0 4px #f7c873"; }, 80);
    }
  }

  function openStage(lid, sid) {
    const S = stagesOf(lid), s = S.all.find(x => x.id === sid);
    const idx = S.all.indexOf(s);
    setTop(`Chặng ${idx + 1} · ${s.title}`);
    lessonBtn(lid);
    if (s.kind === "learn") return learnStage(lid, s, idx);
    if (s.kind === "challenge") return practice(lid, 10, s);
    if (s.kind === "facts") return factsStage(lid, s);
    if (s.kind === "game") return gameStage(lid, s);
    if (s.kind === "cards") return cardsStage(lid, s);
  }
  function stageEnd(lid, s, stars, line) {
    const gain = setStars(lid, s.id, stars);
    const S = stagesOf(lid), idx = S.all.findIndex(x => x.id === s.id), nxt = S.all[idx + 1];
    if (stars) { rain(["⭐", "🌟"], 10 + stars * 6); beep("win"); }
    $app.innerHTML = `<div class="card score-hero"><div class="bong-wrap lg bounce" style="margin:0 auto 12px">${BONG}</div>
      <div class="baloo" style="font-size:30px">Xong chặng ${idx + 1}: ${s.title}!</div>
      <div class="stars-big">${[1, 2, 3].map(k => `<span class="${k <= stars ? "" : "off"}">⭐</span>`).join("")}</div>
      <p class="baloo" style="font-size:21px">${line}${gain ? ` Bạn nhận thêm ${gain} ngôi sao!` : ""}</p>
      <div class="row center">${nxt ? `<button class="btn pink" data-next>Chặng ${idx + 2}: ${nxt.title} ➜</button>` : ""}
        <button class="btn light" data-again>🔁 Học lại chặng này</button><button class="btn light" data-back>📖 Về bài học</button></div></div>`;
    const n = $app.querySelector("[data-next]"); if (n) n.onclick = () => go(openStage, lid, nxt.id);
    $app.querySelector("[data-again]").onclick = () => go(openStage, lid, s.id);
    $app.querySelector("[data-back]").onclick = () => go(lesson, lid);
  }

  /* chặng học: đọc lý thuyết + câu hỏi nhỏ */
  function learnStage(lid, s, idx) {
    const pages = s.pages.map(pg => {
      if (pg.t !== "q") return pg;
      const perm = shuffle(pg.opts.map((_, i) => i));
      return { ...pg, opts: perm.map(i => pg.opts[i]), ans: perm.indexOf(pg.ans) };
    });
    let i = 0, wrong = 0;
    const answered = {};
    const show = () => {
      const pg = pages[i];
      const qn = pages.slice(0, i + 1).filter(x => x.t === "q").length;
      let html = `<div class="progress"><div style="width:${(i + 1) / pages.length * 100}%"></div></div>
        <div class="muted" style="font-weight:800;margin-bottom:8px">Chặng ${idx + 1} · ${s.title} · trang ${i + 1}/${pages.length}</div>`;
      if (pg.t === "read") {
        html += `<div class="qcard lesson-page"><h2>${pg.title}</h2>${pg.fig ? `<div class="fig">${pg.fig}</div>` : ""}<div class="lp-text">${pg.html}</div></div>
          ${pg.tip ? `<div class="say" style="margin-top:16px"><div class="bong-wrap sm">${BONG}</div><div class="bubble">${pg.tip}</div></div>` : ""}`;
      } else {
        const a = answered[i];
        html += `<div class="qcard"><div class="tag" style="margin-bottom:8px">❓ Kiểm tra nhanh ${qn}</div><div class="qtext">${esc(pg.q)}</div>
          ${pg.opts.map((o, k) => `<button class="opt ${a !== undefined ? (k === pg.ans ? "right" : k === a ? "wrong" : "") : ""}" data-k="${k}" ${a !== undefined ? "disabled" : ""}><span class="k">${LETTERS[k]}</span><span>${esc(o)}</span></button>`).join("")}
          ${a !== undefined ? `<div class="explain"><span class="verdict ${a === pg.ans ? "ok" : "bad"}">${a === pg.ans ? "Chính xác! 🎉" : "Chưa đúng, không sao 💪"}</span><p>${esc(pg.ex)}</p></div>` : ""}</div>`;
      }
      const canNext = pg.t === "read" || answered[i] !== undefined;
      html += `<div class="qnav"><button class="btn light" data-prev ${i === 0 ? "disabled" : ""}>⬅ Trang trước</button>
        <button class="btn ${i === pages.length - 1 ? "green" : ""}" data-next ${canNext ? "" : "disabled"}>${i === pages.length - 1 ? "Hoàn thành chặng ⭐" : "Tiếp theo ➜"}</button></div>`;
      $app.innerHTML = html;
      $app.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
        const k = +b.dataset.k; answered[i] = k;
        if (k !== pg.ans) wrong++;
        beep(k === pg.ans ? "ok" : "bad"); show();
      });
      $app.querySelector("[data-prev]").onclick = () => { i--; show(); window.scrollTo(0, 0); };
      $app.querySelector("[data-next]").onclick = () => {
        if (i < pages.length - 1) { i++; show(); window.scrollTo(0, 0); return; }
        const stars = wrong === 0 ? 3 : wrong === 1 ? 2 : 1;
        stageEnd(lid, s, stars, wrong === 0 ? "Trả lời đúng hết các câu kiểm tra nhanh!" : `Sai ${wrong} câu kiểm tra nhanh. Học lại để lấy đủ 3 sao nhé!`);
        window.scrollTo(0, 0);
      };
    };
    show();
  }

  function factsStage(lid, s) {
    const F = LESSON_PLAN[lid].facts;
    $app.innerHTML = `<div class="say"><div class="bong-wrap sm">${BONG}</div><div class="bubble">Chạm vào từng hộp quà để mở điều thú vị nhé!</div></div>
      <div class="gifts">${F.map((f, i) => `<button class="gift" data-f="${i}"><div class="e">🎁</div><div class="t">Điều thú vị số ${i + 1}</div></button>`).join("")}</div>
      <div class="row center" style="margin-top:20px"><button class="btn green" data-done disabled>Hoàn thành ⭐</button></div>`;
    const opened = new Set();
    $app.querySelectorAll("[data-f]").forEach(b => b.onclick = () => {
      const f = F[+b.dataset.f]; opened.add(b.dataset.f); beep("ok");
      b.classList.add("open"); b.innerHTML = `<div class="e">${f[0]}</div><div class="t">${f[1]}</div>`;
      if (opened.size === F.length) $app.querySelector("[data-done]").disabled = false;
    });
    $app.querySelector("[data-done]").onclick = () => stageEnd(lid, s, 3, "Bạn đã mở hết các hộp quà!");
  }
  function cardsStage(lid, s) {
    const l = LESSONS.find(x => x.id === lid);
    $app.innerHTML = `<div class="say"><div class="bong-wrap sm">${BONG}</div><div class="bubble">Đọc câu hỏi, tự trả lời trong đầu rồi chạm để lật thẻ. Lật hết ${l.cards.length} thẻ là xong chặng!</div></div>
      <div class="flash-grid">${l.cards.map(([f, b]) => `<div class="flash"><div class="inner"><div class="face front">${f}</div><div class="face back">${b}</div></div></div>`).join("")}</div>
      <div class="row center" style="margin-top:20px"><button class="btn green" data-done disabled>Hoàn thành ⭐</button></div>`;
    const seen = new Set();
    $app.querySelectorAll(".flash").forEach((f, i) => f.onclick = () => {
      f.classList.toggle("flip"); beep("tap"); seen.add(i);
      if (seen.size === l.cards.length) $app.querySelector("[data-done]").disabled = false;
    });
    $app.querySelector("[data-done]").onclick = () => stageEnd(lid, s, 3, "Bạn đã lật hết thẻ ghi nhớ!");
  }
  function gameStage(lid, s) {
    const G = LESSON_PLAN[lid].game;
    $app.innerHTML = `<div id="gameRoot"></div><div class="row center" style="margin-top:20px"><button class="btn light" data-back>📖 Về bài học</button></div>`;
    const root = $app.querySelector("#gameRoot");
    $app.querySelector("[data-back]").onclick = () => go(lesson, lid);
    if (G.kind === "robot") {
      BongGames.robot(root, G.levels, API, (done, total) => {
        const stars = done >= total ? 3 : done >= total - 1 ? 2 : 1;
        setStars(lid, s.id, stars);
        if (done >= total && document.body.contains(root)) setTimeout(() => stageEnd(lid, s, 3, "Bạn đã lập trình cho Bông qua hết các màn!"), 1500);
      });
    } else if (BongGames2[G.kind]) {
      BongGames2[G.kind](root, G, API, (first, total) => {
        if (!document.body.contains(root)) return;
        const stars = first >= total ? 3 : first >= total - 1 ? 2 : 1;
        stageEnd(lid, s, stars, `Bạn đã qua cả ${total} màn, ${first} màn đúng ngay lần đầu.`);
      });
    } else {
      root.innerHTML = `<div class="say"><div class="bong-wrap sm">${BONG}</div><div class="bubble"><b>${G.title}</b><br>Mỗi vòng có 40 giây. Chạm thật nhanh vào nhóm đúng!</div></div>
        <div class="row center"><button class="btn pink" data-start>🚀 Bắt đầu</button></div>`;
      root.querySelector("[data-start]").onclick = () => BongGames.sort(root, G, API, (right, all) => {
        if (!document.body.contains(root)) return;
        const r = right / all, stars = r >= 0.9 ? 3 : r >= 0.7 ? 2 : 1;
        stageEnd(lid, s, stars, `Bạn phân loại đúng ${right}/${all} mục.`);
      });
    }
  }

  /* luyện nhanh / thử thách: n câu chọn 1 đáp án, có phản hồi ngay */
  function practice(lessonId, n = 5, stageObj) {
    const extra = [];
    (LESSON_PLAN[lessonId] ? LESSON_PLAN[lessonId].stages : []).forEach(st => st.pages.forEach((pg, k) => {
      if (pg.t === "q") extra.push({ id: `st${lessonId}_${st.id}_${k}`, src: "hoc", part: 1, type: "mc", lv: 2, sec: st.sec, q: pg.q, opts: pg.opts, ans: pg.ans, ex: pg.ex });
    }));
    const own = QUESTIONS.filter(q => q.type === "mc" && SECTIONS[q.sec] && SECTIONS[q.sec].lesson === lessonId);
    const pool = shuffle(shuffle(own).concat(shuffle(extra)).slice(0, n)).map(prepare);
    let i = 0, right = 0;
    const l = LESSONS.find(x => x.id === lessonId);
    const title = stageObj ? "Thử thách của Bông" : "Luyện nhanh · " + l.title;
    const show = () => {
      setTop(title);
      const q = pool[i];
      $app.innerHTML = `
        <div class="progress"><div style="width:${i / pool.length * 100}%"></div></div>
        <div class="qcard"><div class="qtext"><span class="qn">Câu ${i + 1}/${pool.length}</span>${esc(q.q)}</div>
        ${q.opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${LETTERS[k]}</span><span>${esc(o)}</span></button>`).join("")}
        <div id="fb"></div></div>`;
      $app.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
        const k = +b.dataset.k, ok = k === q.ans;
        if (ok) right++;
        beep(ok ? "ok" : "bad");
        $app.querySelectorAll("[data-k]").forEach(x => { x.disabled = true; const kk = +x.dataset.k; if (kk === q.ans) x.classList.add("right"); else if (kk === k) x.classList.add("wrong"); });
        $app.querySelector("#fb").innerHTML = `<div class="explain"><span class="verdict ${ok ? "ok" : "bad"}">${ok ? "Giỏi quá! 🎉" : "Chưa đúng rồi 💪"}</span><p>${esc(q.ex)}</p></div>
          <div class="row end"><button class="btn" data-next>${i + 1 < pool.length ? "Câu tiếp ➜" : "Xem kết quả"}</button></div>`;
        $app.querySelector("[data-next]").onclick = () => { i++; i < pool.length ? (show(), window.scrollTo(0, 0)) : end(); };
      });
    };
    const end = () => {
      if (stageObj) {
        const stars = right >= pool.length ? 3 : right >= pool.length * 0.8 ? 2 : right >= pool.length * 0.6 ? 1 : 0;
        return stageEnd(lessonId, stageObj, stars, `Bạn trả lời đúng ${right}/${pool.length} câu.${stars < 3 ? " Đúng hết 10 câu để được 3 sao nhé!" : ""}`);
      }
    };
    show();
  }

  /* ================== tạo đề ================== */
  function prepare(src) {
    const q = { id: src.id, src: src.src, no: src.no, part: src.part, sec: src.sec, lv: src.lv, type: src.type, kind: src.kind, q: src.q, ex: src.ex };
    if (src.type === "mc" || src.type === "multi") {
      const perm = shuffle(src.opts.map((_, i) => i));
      q.opts = perm.map(i => src.opts[i]);
      q.ans = src.type === "mc" ? perm.indexOf(src.ans) : src.ans.map(a => perm.indexOf(a)).sort((a, b) => a - b);
      q.resp = src.type === "mc" ? null : [];
    } else if (src.type === "tf") {
      q.items = shuffle(src.items); q.resp = q.items.map(() => null);
    } else if (src.type === "slot") {
      q.rows = src.kind === "blank" ? src.rows.slice() : shuffle(src.rows);
      q.bank = shuffle(src.rows.map(r => r[1]).concat(src.extra || []));
      q.resp = q.rows.map(() => null);
    } else if (src.type === "classify") {
      q.groups = src.groups; q.items = shuffle(src.items); q.resp = q.items.map(() => null);
    } else if (src.type === "order") {
      q.steps = src.steps; q.shown = shuffle(src.steps.map((_, i) => i)); q.resp = [];
    }
    return q;
  }
  function pickByQuota(pool, n, quota) {
    let chosen = [];
    let rest = shuffle(pool);
    if (quota) {
      Object.entries(quota).forEach(([lv, k]) => {
        const got = rest.filter(q => q.lv === +lv).slice(0, k);
        chosen = chosen.concat(got);
        rest = rest.filter(q => !got.includes(q));
      });
    }
    // trộn đều các bài: ưu tiên bài đang ít câu
    while (chosen.length < n && rest.length) {
      const cnt = { 5: 0, 15: 0, 16: 0 };
      chosen.forEach(q => cnt[SECTIONS[q.sec].lesson]++);
      rest.sort((a, b) => cnt[SECTIONS[a.sec].lesson] - cnt[SECTIONS[b.sec].lesson]);
      chosen.push(rest.shift());
    }
    return shuffle(chosen.slice(0, n));
  }
  function buildExam(modeKey) {
    const m = MODES[modeKey];
    const pool = QUESTIONS.filter(q => m.src.includes(q.src));
    let list = [];
    [1, 2, 3, 4, 5].forEach(part => {
      const pp = pool.filter(q => q.part === part);
      const sel = m.counts === "all" ? shuffle(pp) : pickByQuota(pp, m.counts[part], m.quota && m.quota[part]);
      const each = PARTS[part].points / sel.length;
      sel.forEach(q => { const x = prepare(q); x.pts = each; list.push(x); });
    });
    return { mode: modeKey, qs: list, cur: 0, startAt: Date.now(), endAt: Date.now() + m.minutes * 60000, done: false };
  }

  /* ================== chấm điểm ================== */
  function answered(q) {
    if (q.type === "mc") return q.resp !== null;
    if (q.type === "multi") return q.resp.length > 0;
    if (q.type === "order") return q.resp.length === q.steps.length;
    return q.resp.every(r => r !== null);
  }
  function grade(q) {
    switch (q.type) {
      case "mc": return q.resp === q.ans ? 1 : 0;
      case "multi": { const r = q.resp.slice().sort((a, b) => a - b); return r.length === q.ans.length && r.every((x, i) => x === q.ans[i]) ? 1 : 0; }
      case "tf": return q.items.filter((it, i) => q.resp[i] === it[1]).length / q.items.length;
      case "slot": return q.rows.filter((r, i) => q.resp[i] === r[1]).length / q.rows.length;
      case "classify": return q.items.filter((it, i) => q.resp[i] === it[1]).length / q.items.length;
      case "order": return q.steps.filter((_, i) => q.resp[i] === i).length / q.steps.length;
    }
    return 0;
  }

  /* ================== làm bài ================== */
  let quiz = null;
  let reviewScroll = 0;
  function modeIntro(modeKey) {
    const m = MODES[modeKey];
    setTop(m.title);
    const total = m.counts === "all" ? QUESTIONS.filter(q => q.src === "dc").length : Object.values(m.counts).reduce((a, b) => a + b, 0);
    const partsInfo = [1, 2, 3, 4, 5].map(pt => {
      const n = m.counts === "all" ? QUESTIONS.filter(q => q.src === "dc" && q.part === pt).length : m.counts[pt];
      return `<li><b>${PARTS[pt].name}</b> – ${PARTS[pt].desc}: ${n} câu · ${PARTS[pt].points} điểm</li>`;
    }).join("");
    $app.innerHTML = `
      <div class="say"><div class="bong-wrap">${BONG}</div><div class="bubble"><span class="big">${m.emoji} ${m.title}</span>
        ${total} câu · làm trong <b>${m.minutes} phút</b> · thang điểm <b>15</b>. Mỗi lần làm, câu hỏi và đáp án đều được đảo chỗ.</div></div>
      <div class="card"><h3>Cấu trúc đề</h3><ul>${partsInfo}</ul>
        ${modeKey === "real35" ? `<p class="muted">Giống đề thi thật: 35 câu, 5 phần, mức độ khoảng 30% Nhận biết – 30% Thông hiểu – 20% Vận dụng – 20% Vận dụng cao. (Đề thi thật làm trong 45 phút, ở đây luyện nhanh hơn trong 35 phút.)</p>` : ""}
        <p class="muted">Phần III, IV, V chấm theo từng ý: đúng ý nào được điểm ý đó.</p></div>
      <div class="row center" style="margin-top:22px"><button class="btn pink" data-start>🚀 Bắt đầu</button><button class="btn light" data-home>Để sau</button></div>`;
    $app.querySelector("[data-start]").onclick = () => {
      const p = me();
      const start = () => { quiz = buildExam(modeKey); p.inprogress = quiz; save(); go(runQuiz); };
      if (p.inprogress && p.inprogress.endAt > Date.now()) confirmBox("Bạn đang có một bài làm dở. Bắt đầu bài mới thì bài cũ sẽ bị huỷ nhé?", "Làm bài mới", start);
      else start();
    };
    $app.querySelector("[data-home]").onclick = () => go(home);
  }
  function persist() { const p = me(); if (p && quiz && !quiz.done) { p.inprogress = quiz; save(); } }
  function confirmLeave() {
    confirmBox("Bạn đang làm bài. Bông sẽ giữ bài này để bạn <b>làm tiếp</b> sau (đồng hồ vẫn chạy). Về trang chính nhé?", "Về trang chính", () => { persist(); quiz = null; go(home); }, "Ở lại làm tiếp");
  }

  function runQuiz() {
    const m = MODES[quiz.mode];
    const tick = () => {
      const left = (quiz.endAt - Date.now()) / 1000;
      const el = document.querySelector(".timer");
      if (el) { el.textContent = "⏰ " + fmtTime(left); el.classList.toggle("warn", left <= 120); }
      if (left <= 0) { clearInterval(timerHandle); timerHandle = null; submit(true); }
    };
    setTop(m.title, '<span class="timer">⏰</span>');
    tick();
    timerHandle = setInterval(tick, 1000);
    renderQuestion();
  }
  function partHeader(q) { return `<span class="tag">${PARTS[q.part].name} · ${PARTS[q.part].desc}</span>`; }
  function renderQuestion() {
    const q = quiz.qs[quiz.cur], n = quiz.qs.length;
    const done = quiz.qs.filter(answered).length;
    $app.innerHTML = `
      <div class="qhead"><div>${partHeader(q)}</div><button class="btn light small" data-grid>🔢 ${done}/${n} câu đã làm</button></div>
      <div class="progress"><div style="width:${done / n * 100}%"></div></div>
      <div class="qcard"><div class="qtext"><span class="qn">Câu ${quiz.cur + 1}.</span>${esc(q.q)}</div>${body(q, false)}</div>
      <div class="qnav">
        <button class="btn light" data-prev ${quiz.cur === 0 ? "disabled" : ""}>⬅ Câu trước</button>
        ${quiz.cur < n - 1 ? `<button class="btn" data-next>Câu sau ➜</button>` : `<button class="btn green" data-submit>✅ Nộp bài</button>`}
      </div>
      ${quiz.cur < n - 1 ? `<div class="row center" style="margin-top:18px"><button class="btn light small" data-submit>Nộp bài sớm</button></div>` : ""}`;
    bind(q);
    $app.querySelector("[data-grid]").onclick = openGrid;
    const pv = $app.querySelector("[data-prev]"); if (pv) pv.onclick = () => { quiz.cur--; renderQuestion(); window.scrollTo(0, 0); };
    const nx = $app.querySelector("[data-next]"); if (nx) nx.onclick = () => { quiz.cur++; renderQuestion(); window.scrollTo(0, 0); };
    $app.querySelectorAll("[data-submit]").forEach(b => b.onclick = () => {
      const left = quiz.qs.filter(x => !answered(x)).length;
      confirmBox(left ? `Còn <b>${left} câu</b> chưa làm xong. Bạn vẫn muốn nộp bài chứ?` : "Bạn đã làm hết rồi! Nộp bài nhé?", "Nộp bài", () => submit(false));
    });
  }
  function openGrid() {
    let html = '<h2>Chọn câu</h2><div class="navgrid">', lastPart = 0;
    quiz.qs.forEach((q, i) => {
      if (q.part !== lastPart) { html += `<div class="partlabel">${PARTS[q.part].name} – ${PARTS[q.part].desc}</div>`; lastPart = q.part; }
      html += `<button data-go="${i}" class="${answered(q) ? "done" : ""} ${i === quiz.cur ? "cur" : ""}">${i + 1}</button>`;
    });
    openSheet(html + '</div><p class="muted">Ô màu đậm là câu đã làm xong.</p>');
    $sheet.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { quiz.cur = +b.dataset.go; closeSheet(); renderQuestion(); window.scrollTo(0, 0); });
  }

  /* --- vẽ phần trả lời của từng dạng câu. review=true: chế độ xem lại có tô đúng/sai --- */
  function body(q, review) {
    const cls = (base, on, right, wrong) => `${base}${on ? " on" : ""}${review && right ? " right" : ""}${review && wrong ? " wrong" : ""}`;
    if (q.type === "mc" || q.type === "multi") {
      const isMulti = q.type === "multi";
      return (isMulti ? `<div class="hint">👉 Chọn TẤT CẢ các đáp án đúng (có thể nhiều hơn 1).</div>` : "") +
        q.opts.map((o, k) => {
          const on = isMulti ? q.resp.includes(k) : q.resp === k;
          const correct = isMulti ? q.ans.includes(k) : q.ans === k;
          return `<button class="${cls("opt" + (isMulti ? " multi" : ""), on && !review, correct, on && !correct)}" data-opt="${k}" ${review ? "disabled" : ""}>
            <span class="k">${isMulti ? (on ? "✓" : LETTERS[k]) : LETTERS[k]}</span><span>${esc(o)}${review && on ? " <b>← bạn chọn</b>" : ""}</span></button>`;
        }).join("");
    }
    if (q.type === "tf") {
      return `<div class="hint">👉 Chọn Đúng hoặc Sai cho từng ý.</div><div class="items">` + q.items.map((it, i) => {
        const r = q.resp[i];
        const ok = r === it[1];
        return `<div class="item ${review ? (ok ? "ok" : "bad") : ""}"><div class="it"><span class="lbl">${"abcd"[i]})</span>${esc(it[0])}</div><div class="chips">
          ${[true, false].map(v => `<button class="${cls("chip", r === v && !review, review && v === it[1] && r === v, review && r === v && v !== it[1])}${review && v === it[1] && r !== v ? " should" : ""}" data-tf="${i}" data-v="${v}" ${review ? "disabled" : ""}>${v ? "Đúng" : "Sai"}</button>`).join("")}
          ${review && !ok ? `<span class="muted" style="align-self:center">→ Đáp án: <b>${it[1] ? "Đúng" : "Sai"}</b></span>` : ""}</div></div>`;
      }).join("") + "</div>";
    }
    if (q.type === "classify") {
      return `<div class="hint">👉 Chạm vào nhóm phù hợp cho từng ý.</div><div class="items">` + q.items.map((it, i) => {
        const r = q.resp[i], ok = r === it[1];
        return `<div class="item ${review ? (ok ? "ok" : "bad") : ""}"><div class="it"><span class="lbl">${"abcdef"[i]})</span>${esc(it[0])}</div><div class="chips">
          ${q.groups.map((g, gi) => `<button class="${cls("chip", r === gi && !review, review && gi === it[1] && r === gi, review && r === gi && gi !== it[1])}${review && gi === it[1] && r !== gi ? " should" : ""}" data-cl="${i}" data-g="${gi}" ${review ? "disabled" : ""}>${g}</button>`).join("")}
          ${review && !ok ? `<span class="muted" style="align-self:center">→ Đáp án: <b>${q.groups[it[1]]}</b></span>` : ""}</div></div>`;
      }).join("") + "</div>";
    }
    if (q.type === "slot") {
      const used = new Set(q.resp.filter(Boolean));
      const bank = `<div class="bank">📦 <b>Khung:</b> ${q.bank.map(b => `<span class="${used.has(b) && !review ? "used" : ""}">${esc(b)}</span>`).join("")}</div>`;
      const hint = q.kind === "blank" ? "👉 Chạm vào ô trống để chọn từ." : q.kind === "match" ? "👉 Chạm vào ô bên dưới mỗi mục để ghép." : "👉 Chạm vào ô để chọn nội dung phù hợp.";
      return `<div class="hint">${hint} Mỗi mục chỉ dùng một lần.</div>${bank}<div class="items">` + q.rows.map((row, i) => {
        const r = q.resp[i], ok = r === row[1];
        const slot = `<button class="slotbtn ${r ? "filled" : ""}" data-slot="${i}" ${review ? "disabled" : ""}>${r ? esc(r) : "Chọn…"}</button>`;
        const fix = review && !ok ? `<div class="muted" style="margin-top:6px">→ Đáp án: <b>${esc(row[1])}</b></div>` : "";
        if (q.kind === "blank") {
          const parts = esc(row[0]).split("___");
          return `<div class="item ${review ? (ok ? "ok" : "bad") : ""}"><div>${parts[0]}${slot}${parts[1] || ""}</div>${fix}</div>`;
        }
        const label = q.kind === "match" ? `<span class="lbl">${i + 1}.</span>` : "";
        return `<div class="item ${review ? (ok ? "ok" : "bad") : ""}"><div class="it">${label}${esc(row[0])}</div>${slot}${fix}</div>`;
      }).join("") + "</div>";
    }
    if (q.type === "order") {
      const labelOf = si => `(${q.shown.indexOf(si) + 1})`;
      if (review) {
        return `<div class="order-area"><div class="order-col"><h4>Thứ tự bạn xếp</h4>${q.resp.map((si, pos) => `<div class="step placed ${si === pos ? "ok" : "bad"}"><span class="k">${labelOf(si)}</span>${esc(q.steps[si])}</div>`).join("") || '<span class="muted">Chưa xếp</span>'}</div>
          <div class="order-col"><h4>Thứ tự đúng: ${q.steps.map((_, i) => labelOf(i)).join(" → ")}</h4>${q.steps.map((s, i) => `<div class="step placed"><span class="k">${labelOf(i)}</span>${esc(s)}</div>`).join("")}</div></div>`;
      }
      return `<div class="hint">👉 Chạm lần lượt các bước theo đúng thứ tự. Chạm vào bước đã xếp để bỏ ra.</div>
        <div class="order-area"><div class="order-col"><h4>Các bước</h4>${q.shown.map(si => q.resp.includes(si) ? "" : `<button class="step" data-add="${si}"><span class="k">${labelOf(si)}</span>${esc(q.steps[si])}</button>`).join("") || '<span class="muted">Đã xếp hết 👍</span>'}</div>
        <div class="order-col"><h4>Thứ tự của bạn: ${q.resp.map(labelOf).join(" → ") || "…"}</h4>${q.resp.map((si, pos) => `<button class="step placed" data-rm="${pos}"><span class="k">${pos + 1}</span>${esc(q.steps[si])}</button>`).join("")}</div></div>
`;
    }
    return "";
  }
  function bind(q) {
    const rerender = () => { persist(); const y = window.scrollY; renderQuestion(); window.scrollTo(0, y); };
    $app.querySelectorAll("[data-opt]").forEach(b => b.onclick = () => {
      const k = +b.dataset.opt; beep("tap");
      if (q.type === "mc") q.resp = k;
      else q.resp = q.resp.includes(k) ? q.resp.filter(x => x !== k) : q.resp.concat(k);
      rerender();
    });
    $app.querySelectorAll("[data-tf]").forEach(b => b.onclick = () => { q.resp[+b.dataset.tf] = b.dataset.v === "true"; beep("tap"); rerender(); });
    $app.querySelectorAll("[data-cl]").forEach(b => b.onclick = () => { q.resp[+b.dataset.cl] = +b.dataset.g; beep("tap"); rerender(); });
    $app.querySelectorAll("[data-add]").forEach(b => b.onclick = () => { q.resp.push(+b.dataset.add); beep("tap"); rerender(); });
    $app.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => { q.resp.splice(+b.dataset.rm); beep("tap"); rerender(); });
    $app.querySelectorAll("[data-slot]").forEach(b => b.onclick = () => {
      const i = +b.dataset.slot;
      openSheet(`<h3>Chọn cho ô này</h3>${q.bank.map((x, k) => {
        const at = q.resp.indexOf(x);
        return `<button class="choice ${q.resp[i] === x ? "cur" : ""}" data-pick="${k}">${esc(x)}${at >= 0 && at !== i ? `<div class="u">Đang dùng ở ô khác – chọn sẽ chuyển sang đây</div>` : ""}</button>`;
      }).join("")}${q.resp[i] ? `<button class="choice" data-clear>✖ Bỏ chọn</button>` : ""}`);
      $sheet.querySelectorAll("[data-pick]").forEach(c => c.onclick = () => {
        const x = q.bank[+c.dataset.pick];
        const at = q.resp.indexOf(x); if (at >= 0) q.resp[at] = null;
        q.resp[i] = x; beep("tap"); closeSheet(); rerender();
      });
      const cl = $sheet.querySelector("[data-clear]"); if (cl) cl.onclick = () => { q.resp[i] = null; closeSheet(); rerender(); };
    });
  }

  function submit(timeUp) {
    if (!quiz || quiz.done) return;
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
    quiz.done = true;
    let score = 0;
    quiz.qs.forEach(q => { q.frac = grade(q); q.got = q.frac * q.pts; score += q.got; });
    score = Math.round(score * 100) / 100;
    const p = me();
    const stars = starsFor(score);
    let sticker = null;
    if (stars > 0) {
      const left = STICKERS.filter(s => !p.stickers.includes(s));
      if (left.length) { sticker = left[Math.floor(Math.random() * left.length)]; p.stickers.push(sticker); }
    }
    const att = {
      id: "a" + Date.now(), mode: quiz.mode, date: Date.now(),
      dur: Math.min(Date.now(), quiz.endAt) - quiz.startAt, timeUp, score, stars, sticker, qs: quiz.qs
    };
    p.stars += stars;
    p.history.unshift(att);
    p.history = p.history.slice(0, HISTORY_MAX);
    p.inprogress = null;
    save();
    quiz = null;
    go(result, att, true);
  }

  /* ================== kết quả & xem lại ================== */
  function verdictOf(q) { return q.frac >= 0.999 ? "ok" : q.frac > 0 ? "part" : "bad"; }
  function bongSays(score) {
    if (score >= 13.5) return "Xuất sắc! Bạn là phi hành gia Tin học rồi! 🚀";
    if (score >= 10.5) return "Giỏi lắm! Ôn lại vài chỗ nhỏ là đạt điểm tối đa đó!";
    if (score >= 7.5) return "Khá rồi! Mình cùng ôn lại những phần bên dưới nhé.";
    return "Không sao đâu! Bông cùng bạn ôn lại từng phần rồi làm lại nhé. 💪";
  }
  function result(att, fresh) {
    const m = MODES[att.mode];
    setTop("Kết quả · " + m.title);
    const parts = [1, 2, 3, 4, 5].map(pt => {
      const qs = att.qs.filter(q => q.part === pt);
      const got = qs.reduce((a, q) => a + q.got, 0);
      return `<div class="bar"><span>${PARTS[pt].name}</span><div class="track"><div class="fill" style="width:${got / PARTS[pt].points * 100}%"></div></div><span>${fmt(got)}/${PARTS[pt].points}</span></div>`;
    }).join("");
    // hướng dẫn ôn tập theo mục SGK
    const bySec = {};
    att.qs.forEach(q => { if (q.frac < 0.999) { (bySec[q.sec] = bySec[q.sec] || []).push(att.qs.indexOf(q) + 1); } });
    const secs = Object.keys(bySec).sort((a, b) => bySec[b].length - bySec[a].length);
    const guide = secs.length
      ? `<div class="card guide" style="margin-top:16px"><h3>🧭 Bông gợi ý ôn tập</h3><ol>${secs.map(s => `
          <li><b>${secLabel(s)}</b><br><span class="muted">Chưa đúng hết ở câu ${bySec[s].join(", ")}</span><br>
          <button class="btn light small" data-study="${s}" style="margin-top:6px">📖 Học lại phần này</button></li>`).join("")}</ol>
          <p class="muted">Mẹo: đọc phần “con số vàng” và lật thẻ của bài đó, rồi bấm <b>Làm lại</b> để thử với câu hỏi đã đảo chỗ.</p></div>`
      : `<div class="card guide" style="margin-top:16px"><h3>🏅 Không sai câu nào!</h3><p>Bạn thử <b>Đề ôn thêm</b> hoặc <b>Thi thử như thật</b> để thử thách hơn nhé.</p></div>`;
    const wrong = att.qs.map((q, i) => ({ q, i })).filter(x => x.q.frac < 0.999);
    const okCount = att.qs.length - wrong.length;
    $app.innerHTML = `
      <div class="card score-hero">
        <div class="bong-wrap ${fresh ? "bounce" : ""}" style="margin:0 auto 10px">${BONG}</div>
        <div class="score">${fmt(att.score)}<small>/15</small></div>
        <div class="stars-big">${[1, 2, 3].map(k => `<span class="${k <= att.stars ? "" : "off"}">⭐</span>`).join("")}</div>
        <p class="baloo" style="font-size:24px;margin:6px 0">${bongSays(att.score)}</p>
        <p class="muted">${att.timeUp ? "⏰ Hết giờ, Bông đã tự nộp bài. " : ""}Đúng hoàn toàn ${okCount}/${att.qs.length} câu · làm trong ${fmtTime(att.dur / 1000)} · ${fmtDate(att.date)}</p>
        ${att.sticker ? `<div>Sticker mới: <span class="sticker-new">${att.sticker}</span></div>` : ""}
      </div>
      <div class="card" style="margin-top:16px"><h3>Điểm từng phần</h3><div class="bars">${parts}</div></div>
      ${guide}
      <div class="row center" style="margin:22px 0">
        <button class="btn pink" data-retry>🔁 Làm lại (đảo câu)</button>
        <button class="btn light" data-home>🏠 Trang chính</button>
      </div>
      <div class="section-title">${wrong.length ? `❌ Các câu chưa đúng (${wrong.length})` : "Bài làm"}</div>
      <div id="reviewList"></div>
      <div class="row center" style="margin:18px 0"><button class="btn light" data-all>👀 Xem cả các câu đã đúng</button></div>`;
    const list = $app.querySelector("#reviewList");
    const renderList = all => {
      list.innerHTML = (all ? att.qs.map((q, i) => ({ q, i })) : wrong).map(({ q, i }) => reviewCard(q, i)).join("") || `<p class="muted">Bạn làm đúng hết! 🎉</p>`;
    };
    renderList(false);
    $app.querySelector("[data-all]").onclick = e => { renderList(true); e.target.remove(); };
    $app.querySelector("[data-retry]").onclick = () => go(modeIntro, att.mode);
    $app.querySelector("[data-home]").onclick = () => go(home);
    $app.onclick = e => {
      const b = e.target.closest("[data-study]");
      if (!b) return;
      reviewScroll = window.scrollY;
      go(lesson, SECTIONS[b.dataset.study].lesson, b.dataset.study, att);
    };
    if (fresh) {
      beep(att.stars ? "win" : "tap");
      if (att.stars) rain(att.sticker ? ["⭐", "🌟", att.sticker] : ["⭐", "🌟"], 18 + att.stars * 8);
    }
  }
  function reviewCard(q, i) {
    const v = verdictOf(q);
    const txt = { ok: "Đúng", part: "Đúng một phần", bad: "Chưa đúng" }[v];
    return `<div class="qcard review-item ${v}" style="margin-bottom:14px">
      <div class="row" style="justify-content:space-between"><div>${partHeader(q)}<span class="tag lv${q.lv}">${LEVEL_NAMES[q.lv]}</span>${q.src === "dc" ? `<span class="tag">Đề cương câu ${q.no}</span>` : ""}</div>
      <span class="verdict ${v}">${txt} · ${fmt(q.got)}/${fmt(q.pts)} đ</span></div>
      <div class="qtext"><span class="qn">Câu ${i + 1}.</span>${esc(q.q)}</div>
      ${body(q, true)}
      <div class="explain"><div class="h">💡 Giải thích</div><div>${esc(q.ex)}</div><div class="secref" style="margin-top:6px">📘 Ôn lại: ${secLabel(q.sec)}</div>
      <button class="btn light small" data-study="${q.sec}" style="margin-top:10px">📖 Mở bài học: Bài ${SECTIONS[q.sec].lesson} – ${SECTIONS[q.sec].title}</button></div>
    </div>`;
  }

  function history() {
    const p = me();
    setTop("Lịch sử làm bài");
    $app.innerHTML = `
      <div class="say"><div class="bong-wrap sm">${BONG}</div><div class="bubble">Đây là <b>${p.history.length}</b> bài gần nhất của ${esc(p.name)} (Bông giữ tối đa 15 bài). Chạm vào một bài để xem lại lời giải.</div></div>
      ${p.history.length ? p.history.map((a, i) => `
        <button class="tile hist-row" data-a="${i}" style="margin-bottom:12px">
          <div class="sc">${fmt(a.score)}<span class="muted" style="font-size:18px">/15</span></div>
          <div style="flex:1"><div class="t">${MODES[a.mode].emoji} ${MODES[a.mode].title}</div><div class="s">${fmtDate(a.date)} · ${"⭐".repeat(a.stars) || "chưa có sao"} ${a.sticker || ""}</div></div>
          <div style="font-size:28px">›</div></button>`).join("") : `<div class="card">Chưa có bài nào. Làm bài kiểm tra đầu tiên nhé! 🚀</div>`}
      ${p.history.length >= 2 ? trend(p.history) : ""}
      <div class="row center" style="margin-top:20px"><button class="btn light" data-home>🏠 Trang chính</button></div>`;
    $app.querySelectorAll("[data-a]").forEach(b => b.onclick = () => go(result, p.history[+b.dataset.a], false));
    $app.querySelector("[data-home]").onclick = () => go(home);
  }
  function trend(h) {
    const pts = h.slice().reverse();
    const w = 600, hgt = 160, step = pts.length > 1 ? (w - 40) / (pts.length - 1) : 0;
    const xy = pts.map((a, i) => [20 + i * step, hgt - 20 - a.score / 15 * (hgt - 40)]);
    return `<div class="card" style="margin-top:8px"><h3>📈 Điểm qua các lần làm</h3>
      <svg viewBox="0 0 ${w} ${hgt}" style="width:100%;height:auto">
        <line x1="20" y1="${hgt - 20}" x2="${w - 20}" y2="${hgt - 20}" stroke="#e7e3f2" stroke-width="2"/>
        <polyline points="${xy.map(p => p.join(",")).join(" ")}" fill="none" stroke="#d9789f" stroke-width="4" stroke-linejoin="round"/>
        ${xy.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#fff" stroke="#23264f" stroke-width="3"/><text x="${p[0]}" y="${p[1] - 12}" text-anchor="middle" font-size="15" font-weight="800" fill="#23264f">${fmt(pts[i].score)}</text>`).join("")}
      </svg><p class="muted">Từ trái sang phải: bài cũ → bài mới.</p></div>`;
  }

  function album() {
    const p = me();
    setTop("Bộ sưu tập sticker");
    $app.innerHTML = `
      <div class="say"><div class="bong-wrap sm">${BONG}</div><div class="bubble">Mỗi bài kiểm tra được từ <b>1 sao</b> trở lên (từ 7,5 điểm), Bông tặng bạn <b>1 sticker mới</b>. Sưu tập đủ ${STICKERS.length} sticker nhé!</div></div>
      <div class="card"><div class="album">${STICKERS.map(s => p.stickers.includes(s) ? `<div>${s}</div>` : `<div class="locked">?</div>`).join("")}</div></div>
      <div class="card" style="margin-top:16px"><b>Cách nhận sao:</b> 7,5 điểm → ⭐ · 10,5 điểm → ⭐⭐ · 13,5 điểm → ⭐⭐⭐ · Luyện nhanh đúng 4/5 câu → ⭐</div>
      <div class="row center" style="margin-top:20px"><button class="btn light" data-home>🏠 Trang chính</button></div>`;
    $app.querySelector("[data-home]").onclick = () => go(home);
  }

  /* ================== khởi động ================== */
  window.addEventListener("pagehide", persist);
  document.addEventListener("visibilitychange", () => { if (document.hidden) persist(); });
  go(store.current && me() ? home : profiles);
})();
