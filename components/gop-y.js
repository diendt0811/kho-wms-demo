window.GOPY = {"ma": "kho-wms-demo", "ban": "30/12/2026", "noi_nhan": "https://script.google.com/macros/s/AKfycbwg45IMNrWtVKisAsEtQryTs9e-pg58lvkfsFBckrd6XQZYGs7FqCrB4Wn9FmgbA-KuPg/exec", "xu_ly": {}};
/* anchor.js — neo comment vào màn hình kiểu Figma, chịu được việc agent sửa screen giữa 2 vòng.
   3 tầng, giải lần lượt:
     1. sel   — selector semantic: o-field[label="Nhận từ"] (hoặc [name=…] với mockup cũ)
     2. hint  — {tag, text, i}: khớp theo chữ hiển thị, sống sót khi đổi thứ tự
     3. rel   — {x,y} theo % của <o-screen>: chốt chặn cuối, đánh dấu mồ côi
   Toạ độ pin = vị trí phần tử + offset % trong ô đó (off), nên pin nằm đúng chỗ đã bấm. */
(function () {
  const MAXTEXT = 60;

  // tag được phép làm neo semantic, xếp theo độ ổn định giảm dần
  function semantic(el) {
    const f = el.closest("o-field[name]");
    if (f) return `o-field[name="${f.getAttribute("name")}"]`;
    const l = el.closest("o-field[label]");
    if (l) return `o-field[label="${l.getAttribute("label").replace(/["\\]/g, "\\$&")}"]`;
    const named = el.closest("[data-name]");
    if (named) return `[data-name="${named.getAttribute("data-name")}"]`;
    const host = el.closest("o-statusbar,o-control-panel,o-navbar,o-title,o-smart,o-chatter,o-notebook,o-dialog,o-settings,o-kanban,o-list,o-lines");
    return host ? host.tagName.toLowerCase() : "";
  }

  function textOf(el) {
    return (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, MAXTEXT);
  }

  // phần tử "bấm trúng" gần nhất mà còn mang nghĩa (nút, ô, dòng, card...)
  function target(el) {
    return el.closest("button,a,td,th,.o-kanban-card,.o-setting-row,.o-smart-btn,.o-field-row,.o-step,h1") || el;
  }

  const A = window.OANCHOR = {
    screenEl() { return document.querySelector("o-screen"); },

    // dựng neo từ 1 cú click
    build(ev) {
      const scr = A.screenEl();
      const box = scr ? scr.getBoundingClientRect() : document.body.getBoundingClientRect();
      const el = target(ev.target);
      const r = el.getBoundingClientRect();
      const inEl = r.width > 0 && r.height > 0;
      const tag = el.tagName.toLowerCase();
      const text = textOf(el);
      const same = Array.from(document.querySelectorAll(tag)).filter(x => textOf(x) === text);
      return {
        screen: scr ? scr.getAttribute("id") : "",
        sel: semantic(el),
        hint: { tag, text, i: Math.max(same.indexOf(el), 0) },
        off: inEl ? { x: (ev.clientX - r.left) / r.width, y: (ev.clientY - r.top) / r.height } : { x: 0.5, y: 0.5 },
        rel: { x: (ev.clientX - box.left) / (box.width || 1), y: (ev.clientY - box.top) / (box.height || 1) },
      };
    },

    // neo -> toạ độ tuyệt đối trong document + cờ mồ côi
    resolve(a) {
      const sx = window.scrollX, sy = window.scrollY;
      const at = (r, off) => ({
        x: r.left + sx + r.width * (off ? off.x : 0.5),
        y: r.top + sy + r.height * (off ? off.y : 0.5),
      });

      if (a.sel) {
        let el = null;
        try { el = document.querySelector(a.sel); } catch (e) { el = null; }
        if (el) return Object.assign(at(el.getBoundingClientRect(), a.off), { orphan: false });
      }

      if (a.hint && a.hint.tag) {
        const cands = Array.from(document.querySelectorAll(a.hint.tag))
          .filter(x => textOf(x) === a.hint.text);
        const el = cands[a.hint.i] || cands[0];
        if (el) return Object.assign(at(el.getBoundingClientRect(), a.off), { orphan: false });
      }

      const scr = A.screenEl();
      const box = scr ? scr.getBoundingClientRect() : document.body.getBoundingClientRect();
      const rel = a.rel || { x: 0.5, y: 0.5 };
      return { x: box.left + sx + box.width * rel.x, y: box.top + sy + box.height * rel.y, orphan: true };
    },
  };
})();
/* gop-y.js — khách góp ý ngay trên bản demo. Script xuất site ghép sau window.GOPY và anchor.js, không sửa trong site/.
   GOPY = {ma, ban, noi_nhan, xu_ly:{id:{xong,tl}}}.
   noi_nhan trống: góp ý nằm trên máy người xem, họ tải file gửi lại. Có noi_nhan: gửi thẳng về Google Sheet.
   Chữ người dùng nhập luôn hiện bằng textContent. */
(function () {
  if (window.OCAPTURE || location.protocol === "file:") return;
  const G = window.GOPY, KHO = "gop-y:" + G.ma, LOAI = { change: "Cần sửa", question: "Hỏi", approve: "Đồng ý" };
  let ds = [], nho = true, lop, bang, hop, loc = "man";
  const doc = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const cat = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { nho = false; } };
  const goc = () => { const m = location.pathname.match(/\/screens\/(.+)$/); return m ? "../".repeat(m[1].split("/").length) : ""; };
  const man = () => { const s = document.querySelector("o-screen"); return s ? s.id : /huongdansudung/.test(location.pathname) ? "huong-dan" : "tong-quan"; };
  const file = () => { const m = location.pathname.match(/\/(screens\/.+)$/); return m ? m[1] : man() === "huong-dan" ? "huongdansudung.html" : "index.html"; };
  const tenMan = () => document.title.replace(/^MU-\S+\s*[—–-]?\s*/, "") || document.title;
  const el = (t, c, chu) => { const n = document.createElement(t); if (c) n.className = c; if (chu != null) n.textContent = chu; return n; };
  const nut = (c, chu, f) => { const b = el("button", c, chu); b.type = "button"; b.onclick = f; return b; };
  const gio = s => { const d = new Date(s), h = x => String(x).padStart(2, "0"); return `${h(d.getDate())}/${h(d.getMonth() + 1)} ${h(d.getHours())}:${h(d.getMinutes())}`; };
  const xl = c => (G.xu_ly || {})[c.id] || {};
  const luu = () => { cat(KHO, ds); ve(); };
  const cua = e => e.target.closest && e.target.closest(".gy");

  function bao(t) { let b = document.querySelector(".gy-bao"); if (!b) { b = el("div", "gy gy-bao"); b.setAttribute("role", "status"); document.body.append(b); } b.textContent = t; b.classList.add("on"); clearTimeout(bao.t); bao.t = setTimeout(() => b.classList.remove("on"), 3500); }

  // ----- gửi về Google Sheet -----
  let dang = false;
  async function gui() {
    if (!G.noi_nhan || dang) return;
    dang = true;
    for (const c of ds.filter(x => !x.gui)) {
      try {
        const r = await (await fetch(G.noi_nhan, { method: "POST", body: JSON.stringify(sach(c)) })).json();   // text/plain: không cần preflight
        if (!r.ok) throw 0;
        const moi = doc(KHO, ds), x = moi.find(y => y.id === c.id); if (x) x.gui = true; ds = moi; luu();
      } catch (e) { bao("Chưa gửi được, góp ý vẫn lưu trên máy này. Mở Danh sách rồi bấm Gửi lại"); break; }
    }
    dang = false; ve();
  }
  const sach = c => { const { gui, ...x } = c; return x; };

  // ----- tên người xem: hỏi một lần khi mở link, ghi kèm mọi góp ý -----
  let ten = "";
  function hoiTen(xong) {
    const h = el("dialog", "gy gy-ten"), f = el("form"), i = el("input"), n = el("label", null, "Họ tên và bộ phận"), t = el("p", "gy-thieu"), d = el("div", "gy-hang"), v = el("button", "gy-chinh", ten ? "Lưu" : "Vào xem demo");
    h.setAttribute("aria-label", "Tên người góp ý"); i.id = "gy-o-ten"; n.htmlFor = i.id; i.placeholder = "Ví dụ: Nguyễn Văn A, kho"; i.maxLength = 60; i.value = ten; v.type = "submit";
    if (ten) d.append(nut("gy-phu", "Hủy", () => h.close()));
    d.append(v); f.append(el("b", null, ten ? "Đổi tên" : "Bạn là ai?"), el("p", "gy-nho", "Tên này được ghi kèm mỗi góp ý bạn gửi."), n, i, t, d); h.append(f);
    f.onsubmit = e => { e.preventDefault(); const s = i.value.trim().replace(/\s+/g, " "); if (s.length < 2) { t.textContent = "Nhập họ tên của bạn"; return i.focus(); } ten = s; cat("gop-y:ten", s); h.close(); if (xong) xong(); };
    h.onclose = () => { h.remove(); if (!ten) hoiTen(xong); };   // Esc khi chưa có tên thì hỏi lại
    document.body.append(h); h.showModal(); i.focus();
  }

  // ----- ô nhập -----
  function dong() { if (hop) hop.remove(); hop = null; }
  function mo(x, y, xay) {
    dong(); hop = el("div", "gy gy-hop"); xay(hop); document.body.append(hop);
    const w = hop.offsetWidth, h = hop.offsetHeight;
    hop.style.left = Math.max(8, Math.min(x + 12, innerWidth - w - 8)) + "px"; hop.style.top = Math.max(8, Math.min(y, innerHeight - h - 8)) + "px";
    const t = hop.querySelector("textarea"); if (t) t.focus({ preventScroll: true });
  }
  function nhap(h, cu, xong) {
    const ta = el("textarea"), ai = el("p", "gy-nho"), k = el("select"), thieu = el("p", "gy-thieu");
    ta.placeholder = "Góp ý về chỗ này…"; ta.maxLength = 2000; ta.value = cu ? cu.body : ""; ta.setAttribute("aria-label", "Nội dung góp ý");
    const ghiTen = () => { ai.textContent = "Người góp ý: " + (cu ? cu.author : ten) + " "; if (!cu) ai.append(nut("gy-doi", "Đổi tên", () => hoiTen(ghiTen))); }; ghiTen();
    Object.entries(LOAI).forEach(([v, t]) => { const o = el("option", null, t); o.value = v; k.append(o); }); k.value = cu ? cu.kind : "change"; k.setAttribute("aria-label", "Loại góp ý");
    const ok = () => {
      const b = ta.value.trim(); if (!b) { thieu.textContent = "Nhập nội dung góp ý"; return ta.focus(); }
      xong({ body: b, author: cu ? cu.author : ten, kind: k.value }); dong();
    };
    const d = el("div", "gy-hang"); d.append(k, nut("gy-phu", "Hủy", dong), nut("gy-chinh", cu ? "Lưu" : "Gửi", ok));
    ta.onkeydown = e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) ok(); };
    h.append(ta, ai, thieu, d);
  }
  function xem(c, x, y) {
    mo(x, y, h => {
      h.append(...the(c));
      const d = el("div", "gy-hang");
      if (!c.gui && !xl(c).xong) d.append(nut("gy-phu", "Xóa", () => { ds = ds.filter(z => z.id !== c.id); dong(); luu(); }), nut("gy-phu", "Sửa", () => mo(x, y, g => nhap(g, c, v => { Object.assign(c, v); luu(); gui(); }))));
      d.append(nut("gy-chinh", "Đóng", dong)); h.append(d);
    });
  }
  function the(c) {
    const a = el("div", "gy-ai"), r = xl(c);
    a.append(el("b", null, c.author), el("span", null, gio(c.at)), el("i", "gy-" + c.kind, LOAI[c.kind]));
    if (r.xong) a.append(el("i", "gy-xong", "Đã xử lý")); else if (G.noi_nhan) a.append(el("i", c.gui ? "" : "gy-cho", c.gui ? "Đã gửi" : "Chưa gửi"));
    const o = [a, el("p", "gy-nd", c.body)]; if (r.tl) o.push(el("p", "gy-tl", "Trả lời: " + r.tl)); return o;
  }

  // ----- ghim: khớp đúng chữ đã bấm trước, rồi mới tới thẻ bao ngoài; phần chưa hiện ở bước này thì chỉ nằm trong danh sách -----
  function cho(c) {
    const a = c.anchor, goi = [...document.querySelectorAll(a.hint.tag)].filter(x => !x.closest(".gy") && x.getClientRects().length && (x.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60) === a.hint.text);
    let e = goi[a.hint.i] || goi[0];
    if (!e && /^o-field/.test(a.sel)) { try { e = document.querySelector(a.sel); } catch (x) { /* bỏ qua */ } if (e && !e.getClientRects().length) e = null; }
    if (!e) return null;
    const r = e.getBoundingClientRect(); return { x: r.left + scrollX + r.width * a.off.x, y: r.top + scrollY + r.height * a.off.y };
  }
  function ghim() {
    lop.replaceChildren();
    ds.filter(c => c.anchor.screen === man()).forEach((c, i) => {
      const p = cho(c); if (!p) return;
      const g = nut("gy-ghim" + (xl(c).xong ? " xong" : ""), String(i + 1), () => { const r = g.getBoundingClientRect(); xem(c, r.right, r.top); });
      g.style.left = p.x + "px"; g.style.top = p.y + "px"; g.title = c.author + ": " + c.body; g.setAttribute("aria-label", `Góp ý ${i + 1}`); lop.append(g);
    });
  }
  function ve() {
    ghim();
    const n = ds.filter(c => !xl(c).xong).length, d = document.querySelector(".gy-so"); d.textContent = n; d.hidden = !n;
    if (bang) danhSach();
  }

  // ----- danh sách -----
  function danhSach() {
    const mo_ = !bang; if (mo_) { bang = el("aside", "gy gy-bang"); bang.setAttribute("aria-label", "Danh sách góp ý"); document.body.append(bang); }
    const cuon = bang.querySelector(".gy-ds"), tren = cuon ? cuon.scrollTop : 0;
    const dau = el("div", "gy-dau"), l = el("div", "gy-loc"), o = el("div", "gy-ds"), chan = el("div", "gy-chan");
    dau.append(el("b", null, "Góp ý của bạn"), nut("gy-phu", "Đóng", () => { bang.remove(); bang = null; }));
    const cm = ds.filter(c => c.anchor.screen === man());
    [["man", `Màn này (${cm.length})`], ["het", `Tất cả (${ds.length})`]].forEach(([k, t]) => { const b = nut(loc === k ? "on" : "", t, () => { loc = k; danhSach(); }); b.setAttribute("aria-pressed", loc === k); l.append(b); });
    const hien = loc === "man" ? cm : ds; let truoc = "";
    if (!hien.length) o.append(el("p", "gy-nho", "Chưa có góp ý. Bấm nút Góp ý rồi bấm vào chỗ cần sửa trên màn hình."));
    [...hien].sort((a, b) => a.anchor.screen < b.anchor.screen ? -1 : a.anchor.screen > b.anchor.screen ? 1 : 0).forEach(c => {
      if (loc === "het" && c.anchor.screen !== truoc) { truoc = c.anchor.screen; const a = el("a", "gy-man", c.trang.ten + (truoc.startsWith("MU-") ? ` (${truoc})` : "")); a.href = goc() + c.trang.file; o.append(a); }
      const b = el("div", "gy-muc"); b.append(...the(c));
      if (c.trang.cho) b.append(el("p", "gy-nho", "Tại: " + c.trang.cho));
      const h = el("div", "gy-hang"); if (c.anchor.screen === man()) { if (cho(c)) h.append(nut("gy-phu", "Xem chỗ này", () => { const p = cho(c); if (!p) return; scrollTo({ top: p.y - innerHeight / 3 }); xem(c, p.x - scrollX, p.y - scrollY); })); else b.append(el("p", "gy-nho", "Chỗ này nằm ở bước khác của màn" + (c.trang.buoc ? ": " + c.trang.buoc : ""))); }
      if (!c.gui && !xl(c).xong) h.append(nut("gy-phu", "Xóa", () => { ds = ds.filter(z => z.id !== c.id); luu(); }));
      b.append(h); o.append(b);
    });
    if (ds.length && G.noi_nhan) { const k = ds.filter(c => !c.gui).length; chan.append(el("p", "gy-nho", k ? `Còn ${k} góp ý chưa gửi.` : "Tất cả góp ý đã gửi.")); if (k) chan.append(nut("gy-chinh", "Gửi lại", gui)); }
    else if (ds.length) chan.append(el("p", "gy-nho", "Góp ý mới lưu trên máy này. Khi góp ý xong, tải file rồi gửi lại cho người gửi link demo."), nut("gy-chinh", "Tải file góp ý", tai), nut("gy-phu", "Sao chép nội dung", chep));
    if (!nho) chan.append(el("p", "gy-thieu", "Trình duyệt không cho lưu. Tải file trước khi đóng trang."));
    bang.replaceChildren(dau, l, o, chan); o.scrollTop = tren;
  }
  function tai() {
    const n = new Date(), h = x => String(x).padStart(2, "0"), a = el("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ gop_y: G.ma, comments: ds.map(sach) }, null, 1)], { type: "application/json" }));
    a.download = `gop-y_${G.ma}_${n.getFullYear()}${h(n.getMonth() + 1)}${h(n.getDate())}-${h(n.getHours())}${h(n.getMinutes())}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000); bao("Đã tải " + a.download);
  }
  async function chep() {
    const t = ds.map((c, i) => `${i + 1}. [${c.anchor.screen}] ${c.trang.ten}\n   Tại: ${c.trang.cho || "-"}\n   ${LOAI[c.kind]}: ${c.body} (${c.author}, ${gio(c.at)})`).join("\n");
    try { await navigator.clipboard.writeText(t); bao("Đã sao chép, dán vào Zalo hoặc email để gửi"); } catch (e) { bao("Trình duyệt không cho sao chép. Bấm Tải file góp ý"); }
  }

  // Chỗ đã bấm, viết cho người đọc: ô trong bảng ghi thêm cột và dòng
  const gon = e => (e.innerText || e.textContent || "").trim().replace(/\s*\n\s*/g, " / ").replace(/\s+/g, " ").slice(0, 120);
  function moTa(x) {
    const o = x.closest("td"); if (!o) return gon(x.closest("button,a,th,h1,h2,h3,label,li,o-field,.o-field-row") || x);
    const d = o.parentElement, b = o.closest("table"), dau = b && b.querySelector("tr"), c = dau && dau !== d && dau.children[o.cellIndex], ten = c ? gon(c) : "";
    const dong_ = [...d.children].map(gon).find(s => /[^\d\s.,/]/.test(s)) || "";
    return [ten && "cột " + ten, dong_ && "dòng " + dong_, gon(o) !== dong_ && gon(o)].filter(Boolean).join(", ");
  }

  // ----- chế độ góp ý -----
  const dangGop = () => document.documentElement.classList.contains("gy-dang");
  function bat(t) { document.documentElement.classList.toggle("gy-dang", t); const b = document.querySelector(".gy-bat"); b.lastChild.textContent = t ? "Xong góp ý" : "Góp ý"; b.setAttribute("aria-pressed", t); if (t) bao("Bấm vào chỗ cần góp ý. Nút trên màn hình tạm không chạy"); else dong(); }
  // window + capture: chạy trước mọi nút của màn demo. mousedown chặn để ô chọn không xổ ra, ô quét không giành con trỏ
  ["pointerdown", "mousedown"].forEach(k => addEventListener(k, e => { if (dangGop() && !cua(e)) { e.preventDefault(); e.stopPropagation(); } }, true));
  addEventListener("click", e => {
    if (cua(e)) return; if (!dangGop()) return dong();
    e.preventDefault(); e.stopPropagation();
    const a = OANCHOR.build(e), s = document.querySelector("o-may-quet .mq-may") || document.querySelector("o-screen"), b = document.querySelector(".mq-buoc .on"); a.screen = man();
    mo(e.clientX, e.clientY, h => nhap(h, null, v => {
      ds = doc(KHO, ds); ds.push({ id: "GY-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ...v, at: new Date().toISOString(), status: "open", anchor: a,
        trang: { cho: moTa(e.target), ten: tenMan(), file: file(), buoc: b ? b.textContent : "", rong: innerWidth, ban: G.ban, dang_hien: s ? s.innerText.replace(/\s+/g, " ").slice(0, 600) : "" } });
      luu(); G.noi_nhan ? gui() : bao("Đã lưu. Góp ý xong thì mở Danh sách để tải file gửi lại");
    }));
  }, true);
  addEventListener("keydown", e => { if (e.key === "Escape" && (hop || dangGop())) { hop ? dong() : bat(false); } if (cua(e)) e.stopPropagation(); }, true);
  addEventListener("storage", e => { if (e.key === KHO) { ds = doc(KHO, []); ve(); } });

  function dau() {
    ds = doc(KHO, []); ten = doc("gop-y:ten", ""); lop = el("div", "gy gy-lop");
    const t = el("div", "gy gy-thanh"), b = nut("gy-bat", "", () => bat(!dangGop())), l = nut("gy-mo", "Danh sách", () => { if (bang) { bang.remove(); bang = null; } else danhSach(); }), so = el("span", "gy-so");
    b.append(document.createTextNode("Góp ý")); b.setAttribute("aria-pressed", "false"); l.append(so); t.append(b, l); document.body.append(lop, t); ve(); gui(); if (!ten) hoiTen();
    let h; const lai = () => { clearTimeout(h); h = setTimeout(ghim, 120); };
    new MutationObserver(m => { if (m.some(x => !(x.target.closest && x.target.closest(".gy")) && [...x.addedNodes, ...x.removedNodes].some(n => !(n.classList && n.classList.contains("gy"))))) lai(); }).observe(document.body, { childList: true, subtree: true });
    addEventListener("resize", lai); addEventListener("load", lai); document.addEventListener("click", lai);
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", dau) : dau();
})();
