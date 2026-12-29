window.OMockupNav = {"scopes": [{"code": "PUR", "name": "Tồn kho", "menus": [{"id": "pur-orders", "label": "Đơn mua hàng", "entry": "MU-PUR-013", "children": []}]}, {"code": "INV", "name": "Tồn kho", "menus": [{"id": "inv-operations", "label": "Hoạt động", "entry": "MU-INV-038", "children": [{"label": "Phiếu nhập kho", "go": "MU-INV-038"}, {"label": "Mã vạch > Nhận hàng", "go": "MU-INV-039"}, {"label": "Mã vạch > Xếp pallet", "go": "MU-INV-040"}, {"label": "Mã vạch > Cất hàng", "go": "MU-INV-043"}, {"label": "Phiếu kiểm tra QC", "go": "MU-INV-042"}, {"label": "Phiếu nhập thành phẩm", "go": "MU-INV-047"}, {"label": "Mã vạch > Xếp pallet thành phẩm", "go": "MU-INV-048"}, {"label": "Mã vạch > Serial vỏ keg vào pallet", "go": "MU-INV-049"}, {"label": "Mã vạch > Gửi mẫu Kho QC", "go": "MU-INV-050"}]}, {"id": "inv-products", "label": "Sản phẩm", "entry": "MU-INV-046", "children": [{"label": "Kiện hàng", "go": "MU-INV-046"}]}, {"id": "inv-reporting", "label": "Báo cáo", "entry": "MU-INV-045", "children": [{"label": "Tồn theo vị trí", "go": "MU-INV-045"}]}]}], "screen_features": {"MU-PUR-013": "pur-orders", "MU-INV-038": "inv-operations", "MU-INV-098": "inv-operations", "MU-INV-039": "inv-operations", "MU-INV-040": "inv-operations", "MU-INV-041": "inv-operations", "MU-INV-046": "inv-products", "MU-INV-042": "inv-operations", "MU-INV-043": "inv-operations", "MU-INV-044": "inv-operations", "MU-INV-045": "inv-reporting", "MU-INV-047": "inv-operations", "MU-INV-099": "inv-operations", "MU-INV-048": "inv-operations", "MU-INV-049": "inv-operations", "MU-INV-096": "inv-operations", "MU-INV-097": "inv-operations", "MU-INV-050": "inv-operations"}};
/* _util.js — helper dùng chung (classic script, gắn vào window.OU) */
(function () {
  window.OU = {
    esc(s) {
      return String(s == null ? "" : s)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    },
    attr(el, n, d = "") { const v = el.getAttribute(n); return v == null ? d : v; },
    has(el, n) { return el.hasAttribute(n); },
    // chạy fn sau khi DOM parse xong (đọc textContent/child mới an toàn)
    ready(fn) {
      if (document.readyState === "loading")
        document.addEventListener("DOMContentLoaded", fn, { once: true });
      else fn();
    },
    // chống render 2 lần khi node bị move (o-form dời sheet/chatter)
    once(el) {
      if (el.dataset.oRendered) return false;
      el.dataset.oRendered = "1";
      return true;
    },
    // "Xác nhận|primary|go=MU-MF-003" -> {text, flag, go}   (flag và go đều tuỳ chọn, đảo thứ tự được)
    tok(s) {
      const p = String(s).split("|").map(x => x.trim());
      const o = { text: p[0], flag: "", go: "" };
      p.slice(1).forEach(f => {
        if (f.indexOf("go=") === 0) o.go = f.slice(3);
        else if (f) o.flag = f;
      });
      return o;
    },
    // "a,b|active,c|go=MU-X-001" -> [{text,flag,go}]
    toks(s) { return String(s || "").split(",").filter(Boolean).map(OU.tok); },
    // đích điều hướng -> attribute nhúng vào HTML template ("" nếu không có)
    goAttr(go) { return go ? ` data-go="${OU.esc(go)}"` : ""; }
  };
})();
/* o-chatter — khung trao đổi bên phải form.
   <o-chatter>{ "followers":3, "activity":"...", "messages":[{avatar,who,when,body,log}] }</o-chatter> */
customElements.define("o-chatter", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._render()); }
  _render() {
    if (!OU.once(this)) return;
    let d; try { d = JSON.parse(this.textContent.trim()); } catch (e) { d = {}; }
    const msgs = (d.messages || []).map(m =>
      `<div class="o-msg"><div class="o-avatar sm"${m.log ? ' style="background:#64748b"' : ""}>` +
      `${OU.esc(m.avatar)}</div><div><span class="who">${OU.esc(m.who)}</span>` +
      `<span class="when">${OU.esc(m.when)}</span><div class="body">` +
      `${m.log ? `<span class="log">${OU.esc(m.body)}</span>` : OU.esc(m.body)}</div></div></div>`).join("");
    const act = d.activity
      ? `<div class="o-activity"><span class="o-icon">📞</span> ${OU.esc(d.activity)}</div>` : "";
    this.classList.add("o-chatter");
    this.innerHTML =
      `<div class="o-chatter-box"><div class="o-chatter-top">` +
      `<button class="o-btn o-btn-secondary">Gửi tin nhắn</button>` +
      `<button class="o-btn o-btn-link">Ghi chú</button>` +
      `<button class="o-btn o-btn-link">Hoạt động</button>` +
      `<div class="right"><span class="o-icon">👁 ${OU.esc(d.followers || 0)}</span></div></div>` +
      `<div class="o-chatter-body">${act}${msgs}</div></div>`;
  }
});
/* o-control-panel — breadcrumb + (search) + pager + (view switcher) + nút.
   Form:  <o-control-panel breadcrumb="Nhập kho,WH/IN/00042" pager="3 / 48" primary="Mới">
   List:  <o-control-panel breadcrumb="Nhập kho" primary="Mới"
            search="Nhóm theo: Kho" pager="1-12 / 48" views="list|active,kanban"> */
customElements.define("o-control-panel", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._render()); }
  _render() {
    if (!OU.once(this)) return;
    const bc = OU.toks(OU.attr(this, "breadcrumb"));
    const bcHtml = bc.length ? `<div class="o-breadcrumb">` + bc.map((x, i) => i < bc.length - 1
      ? `<a${OU.goAttr(x.go)}>${OU.esc(x.text)}</a><span class="sep">/</span>`
      : `<span class="current">${OU.esc(x.text)}</span>`).join("") + `</div>` : "";

    let search = "";
    if (this.hasAttribute("search")) {
      const facets = OU.attr(this, "search").split(",").filter(Boolean)
        .map(f => `<span class="o-facet">${OU.esc(f.trim())}<span class="x">✕</span></span>`).join("");
      search = `<div class="o-searchview"><span class="o-icon">🔍</span>${facets}` +
               `<input placeholder="Tìm kiếm..."></div>`;
    }

    const pager = OU.attr(this, "pager");
    const pagerHtml = pager
      ? `<span class="o-pager"><b>${OU.esc(pager.split("/")[0].trim())}</b> / ` +
        `${OU.esc(pager.split("/")[1].trim())} <span class="nav">‹ ›</span></span>` : "";

    let vs = "";
    if (this.hasAttribute("views")) {
      const icons = { kanban: "▦", list: "☰", form: "▤", calendar: "📅", pivot: "⊞", graph: "📈" };
      vs = `<div class="o-view-switcher">` + OU.toks(OU.attr(this, "views")).map(v =>
        `<span class="${v.flag === "active" ? "active" : ""}"${OU.goAttr(v.go)}>${icons[v.text] || v.text}</span>`).join("") + `</div>`;
    }

    const primary = OU.tok(OU.attr(this, "primary"));
    this.classList.add("o-control-panel");
    this.innerHTML =
      `<div class="o-cp-row">${bcHtml}${search}<div class="o-cp-right">${pagerHtml}${vs}</div></div>` +
      (primary.text ? `<div class="o-cp-row"><button class="o-btn o-btn-primary"${OU.goAttr(primary.go)}>${OU.esc(primary.text)}</button>` +
        `<span class="o-icon" style="color:var(--o-muted)">⚙</span></div>` : "");
  }
});
/* o-dialog — wizard / hộp thoại. Bọc các <o-field>/<o-lines> con vào card + nền mờ.
   Dùng <o-field> con nên coding agent + fs-writer đọc field wizard (TransientModel) như form.
   <o-dialog title="Trả hàng nhà cung cấp" model="Phiếu trả hàng" width="720px"
             annot="1" radios-label="Lý do trả" radios="Hàng lỗi|checked,Giao dư,Sai quy cách"
             note="Phiếu trả tạo ở trạng thái Nháp." footer="Tạo phiếu trả|primary,Hủy">
     <o-field .../> <o-lines>...</o-lines>
   </o-dialog> */
customElements.define("o-dialog", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._build()); }
  _build() {
    if (!OU.once(this)) return;
    const g = n => OU.attr(this, n);
    const annot = g("annot");
    const dot = annot ? `<span class="o-annot">${OU.esc(annot)}</span>` : "";

    const dialog = document.createElement("div");
    dialog.className = "o-dialog"; dialog.style.width = g("width") || "640px";
    dialog.innerHTML =
      `<div class="o-dialog-header"><h2>${OU.esc(g("title"))}${dot}</h2><span class="x">✕</span></div>` +
      `<div class="o-dialog-body"></div>` +
      `<div class="o-dialog-footer"></div>`;
    const body = dialog.querySelector(".o-dialog-body");

    if (this.hasAttribute("radios")) {
      const opts = OU.toks(g("radios")).map(o =>
        `<label style="display:block;margin:4px 0"><input type="radio" name="o-r"${o.flag === "checked" ? " checked" : ""}> <b>${OU.esc(o.text)}</b></label>`).join("");
      body.insertAdjacentHTML("beforeend",
        `<div class="o-field-row"><span class="o-field-label">${OU.esc(g("radios-label"))}</span><span style="flex:1">${opts}</span></div>`);
    }
    // dời các thẻ con (o-field, o-lines...) vào body
    Array.from(this.children).forEach(ch => body.appendChild(ch));
    if (g("note")) body.insertAdjacentHTML("beforeend",
      `<p style="color:var(--o-muted);font-size:12px;margin:10px 2px 0">${OU.esc(g("note"))}</p>`);

    const foot = dialog.querySelector(".o-dialog-footer");
    foot.innerHTML = OU.toks(g("footer")).map(b => {
      const cls = b.flag === "primary" ? "o-btn-primary" : b.flag === "link" ? "o-btn-link" : "o-btn-secondary";
      return `<button class="o-btn ${cls}"${OU.goAttr(b.go)}>${OU.esc(b.text)}</button>`;
    }).join("");

    if (g("model")) this.dataset.model = g("model");
    const wrap = document.createElement("div"); wrap.className = "o-dialog-wrap";
    wrap.appendChild(dialog); this.appendChild(wrap);
  }
});
/* o-du-lieu — dữ liệu demo đi theo người xem giữa các màn của INV.01, INV.09 (nhớ trong tab trình duyệt).
   Chưa quét gì thì trả về bộ dữ liệu mẫu. DL.n01(), DL.n09() đọc; DL.ghi(khóa, phần đổi) ghi; DL.tem(kiện) vẽ tem; DL.in([kiện]) in tem A6. */
(function () {
  const so = n => n.toLocaleString("vi-VN"), e = t => OU.esc(t);
  const SP = [{ ma: "33100000901", mv: "1101020901", ten: "Malt Pilsner bao 25 kg", dat: 3000, dv: "kg" }, { ma: "33200000902", mv: "1101030902", ten: "Hoa bia viên Cascade 5 kg", dat: 200, dv: "kg" }];
  const L9 = "11100000901-291226-270627", BIA = "Bia lager mẫu keg 30L";
  const doc = k => { try { return JSON.parse(sessionStorage.getItem("demo-" + k)) || {}; } catch (x) { return {}; } };
  const ghi = (k, v) => { try { sessionStorage.setItem("demo-" + k, JSON.stringify({ ...doc(k), ...v })); } catch (x) { /* trình duyệt chặn bộ nhớ */ } };
  const DL = window.DL = {
    SP, so, ghi, L9, dat: () => doc("inv01").qc !== 0, /* kết quả QC áp cho cả phiếu nhập */ o: n => `A07-${51 + n}-2`, kien: n => "P0" + (4149 + n),
    xoa(k) { try { sessionStorage.removeItem("demo-" + k); } catch (x) { /* bỏ qua */ } },
    // Barcode vị trí. co: {mã vị trí: các pallet đang nằm ở đó}; goi: mã hệ thống gợi ý
    vt01(co = {}, goi = "") { return [...[0, 1, 2, 3].map(i => [DL.o(i), "Ô kệ", "Trống"]), ["G02", "Mặt sàn", "Trống"], ["KHY04", "Khu hàng lỗi", "Phiếu QC không đạt"]].map(([ma, ten, mo]) =>
      ({ ma, ten, mo: co[ma] ? "Đang có " + co[ma].join(", ") : ma === goi ? "Hệ thống gợi ý" : mo })); },
    vt09(goi = "") { return ["KSX-G01", "KSX-G02", "KSX-H01"].map(o => ({ ma: o, ten: "Mặt sàn", mo: o === goi ? "Pallet đang ở đây" : "Kho sản xuất" })); },
    dong(n) { return { ten: SP[n.sp].ten, sp: SP[n.sp].ma, lo: n.lo, hsd: n.hsd, dv: "kg" }; },
    n01() {
      const s = doc("inv01"), nhan = s.nhan || [{ sp: 0, lo: "ML2611A", hsd: "30/11/2027", sl: 2000 }, { sp: 0, lo: "ML2611B", hsd: "15/12/2027", sl: 1000 }, { sp: 1, lo: "HB2610C", hsd: "31/10/2028", sl: 180 }];
      const tu = []; nhan.forEach(n => { for (let c = n.sl; c > 0; c -= 1000) if (c <= 200 && tu.length) tu[tu.length - 1].h.push({ ...DL.dong(n), sl: c }); else tu.push({ ma: DL.kien(tu.length), phieu: "KHY/IN/00012", h: [{ ...DL.dong(n), sl: Math.min(1000, c) }] }); });
      const kien = s.du ? s.kien : tu, cat = s.cat || {}; let k = 0;
      if (!s.cat) kien.forEach(p => { cat[p.ma] = DL.dat() ? DL.o(Math.floor(k++ / 2)) : "KHY04"; });
      const thieu = SP.map((p, i) => ({ ...p, thieu: p.dat - nhan.filter(n => n.sp === i).reduce((a, n) => a + n.sl, 0) })).filter(p => p.thieu > 0);
      return { nhan, kien, cat, thieu, moi: s.moi !== false, tem: s.kien || kien, tuXep: !!s.kien, xem: s.xem };
    },
    n09() {
      const s = doc("inv09"); return { tuXep: !!s.kien, kien: s.kien || [{ ma: "P04153", vt: "KSX-G02", h: [{ ten: BIA, lo: L9 + "-SX", hsd: "27/06/2027", sl: 8, dv: "keg" }] },
        { ma: "P04148", vt: "KSX-G01", h: [{ ten: "Bia đen mẫu keg 30L", lo: "11100000903-281226-260627-SX", hsd: "26/06/2027", sl: 4, dv: "keg" }, { ten: BIA, lo: L9 + "-SX", hsd: "27/06/2027", sl: 4, dv: "keg" }] }] };
    },
    cua(p) { return p.h.filter(x => x.lo === L9 + "-SX").reduce((a, x) => a + x.sl, 0); },
    tem: p => `<section><div class="ma">${maVach(p.ma, 74)}</div><div class="so">${e(p.ma)}</div><table><tr><th>Sản phẩm</th><th>Lô</th><th>HSD</th><th class="n">SL</th></tr>${
      p.h.map(x => `<tr><td>${e(x.ten)}</td><td class="lo">${e(x.lo)}</td><td>${e(x.hsd)}</td><td class="n">${so(x.sl)} ${e(x.dv)}</td></tr>`).join("")}</table><p><span>Phiếu nhập ${e(p.phieu || "KHY/IN/00012")}</span><span>Ngày 29/12/2026</span></p></section>`,
    in(ds) {
      document.querySelector(".chi-in")?.remove();
      const d = document.createElement("div"); d.className = "tem-in chi-in";
      d.innerHTML = `<style>@page{size:148mm 105mm;margin:0}</style>` + ds.map(DL.tem).join(""); document.body.append(d); document.body.classList.add("dang-in-tem");
      addEventListener("afterprint", () => { d.remove(); document.body.classList.remove("dang-in-tem"); }, { once: true }); window.print();
    },
    bang(the, cot, dong, cuoi) { const x = document.querySelector(the), j = JSON.parse(x.textContent); if (cot) j.columns = cot; j.rows = dong; if (cuoi) j.footer = cuoi; x.textContent = JSON.stringify(j); },
    dem(nhan, n) { const x = document.querySelector("o-smart"), j = JSON.parse(x.textContent); j.forEach(b => { if (b.label === nhan) b.count = String(n); }); x.textContent = JSON.stringify(j); },
    kyLuc(i, chu) { const x = document.querySelector("o-chatter"), j = JSON.parse(x.textContent); j.messages[i].body = chu; x.textContent = JSON.stringify(j); }
  };
  document.addEventListener("click", x => { const g = x.target.closest('[data-go="MU-INV-046"]'), m = g && g.textContent.match(/P0\d{4}/); if (m) ghi("inv01", { xem: m[0] }); }, true);
})();
/* o-field — 1 field trên form. Đây là component MANG DỮ LIỆU cho coding agent + fs-writer.
   <o-field label="Nhận từ" widget="many2one" required
            origin="standard|custom-field|custom-model|custom-widget"
            ref="REQ-WH-003" annot="1" badge="warning">Giá trị</o-field>
   Attribute giữ nguyên trên host -> parse tĩnh được; render ra .o-field-row của kit. */
customElements.define("o-field", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._render()); }
  _render() {
    if (!OU.once(this)) return;
    const label  = OU.attr(this, "label");
    const widget = OU.attr(this, "widget", "char");
    const origin = OU.attr(this, "origin", "standard");
    const req    = OU.has(this, "required");
    const annot  = OU.attr(this, "annot");
    const badge  = OU.attr(this, "badge", "info");
    const ph     = OU.attr(this, "placeholder", "Nhập giá trị...");
    const val    = (this.getAttribute("value") != null
                     ? this.getAttribute("value") : this.textContent).trim();
    let inner;
    switch (widget) {
      case "many2one":
        inner = `<a>${OU.esc(val)}</a><span class="caret">▾</span>`; break;
      case "badge":
        inner = `<span class="o-badge ${OU.esc(badge)}">${OU.esc(val)}</span>`; break;
      case "tags":
        inner = val.split(",").map((t, i) =>
          `<span class="o-tag ${["", "t2", "t3"][i % 3]}">${OU.esc(t.trim())}</span>`).join(""); break;
      case "check": case "boolean":
        inner = `<span class="o-check">${/^(1|true|x|✓)$/i.test(val) ? "☑" : "☐"}</span>`; break;
      case "toggle":
        inner = `<span class="o-toggle${/^(1|true|on)$/i.test(val) ? " on" : ""}"></span>`; break;
      case "stars": case "priority": {
        const n = parseInt(val || "0", 10) || 0;
        inner = `<span class="o-stars">${"★".repeat(n)}<span class="off">${"☆".repeat(Math.max(3 - n, 0))}</span></span>`; break;
      }
      case "progress": case "percentage": {
        const n = parseInt(val || "0", 10) || 0;
        inner = `<div class="o-progress" style="width:120px;display:inline-block;vertical-align:middle"><div style="width:${n}%"></div></div> ${n}%`; break;
      }
      default: // char/text/monetary/date/datetime/selection/integer/float... = text
        inner = val ? OU.esc(val) : `<span class="ph">${OU.esc(ph)}</span>`;
    }
    const custom = origin.indexOf("custom") === 0;
    const dot = annot
      ? `<span class="o-annot${origin === "note" ? " note" : ""}">${OU.esc(annot)}</span>` : "";
    this.classList.add("o-field-row");
    if (req) this.classList.add("o-required");
    const emptyCls = (!val && widget === "char") ? " o-empty" : "";
    this.innerHTML =
      `<span class="o-field-label">${OU.esc(label)}</span>` +
      `<span class="o-field-value${custom ? " o-custom-outline" : ""}${emptyCls}">${inner}</span>${dot}`;
  }
});
/* o-form — bọc statusbar + sheet + chatter. Dời sheet/chatter vào khung bg/layout
   của kit để có bố cục "sheet trái, chatter phải" giống Odoo mà screen HTML không phải
   viết div lồng nhau. */
customElements.define("o-form", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._build()); }
  _build() {
    if (!OU.once(this)) return;
    const sheet   = this.querySelector(":scope > o-sheet");
    const chatter = this.querySelector(":scope > o-chatter");
    const bg = document.createElement("div"); bg.className = "o-form-bg";
    const layout = document.createElement("div"); layout.className = "o-form-layout";
    const main = document.createElement("div"); main.className = "o-form-main";
    if (sheet) main.appendChild(sheet);          // appendChild = dời node, giữ nguyên trạng thái
    layout.appendChild(main);
    if (chatter) layout.appendChild(chatter);
    bg.appendChild(layout);
    this.appendChild(bg);                         // statusbar vẫn đứng trước bg
  }
});
/* o-ghi-chu — ghi chú cho người xem, đặt ngay sau </o-screen>. Khác o-annotations (chú giải nội bộ, không đưa lên bản demo).
   <o-ghi-chu>{"buoc":[["INV.01.03","Tên bước"]],"cn":[["CN-02","Phiếu nhập kho","Đường dẫn VI","Path EN"]],"ai":"Bộ phận kho","tb":"Máy quét",
     "lam":["Bước 1"],"luu_y":["..."],"loi":[["Máy báo gì","Làm gì"]]}</o-ghi-chu> */
customElements.define("o-ghi-chu", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._render()); }
  _render() {
    if (!OU.once(this)) return;
    const d = JSON.parse(this.textContent), e = OU.esc, ds = (a, t) => a && a.length ? `<${t}>${a.map(x => `<li>${e(x)}</li>`).join("")}</${t}>` : "";
    this.innerHTML = `<section><h3>Màn này nằm ở đâu trong quy trình</h3><dl>
      <dt>Bước quy trình</dt><dd>${d.buoc.map(b => `<b>${e(b[0])}</b> ${e(b[1])}`).join("<br>")}</dd>
      <dt>Chức năng</dt><dd>${d.cn.map(c => `<b>${e(c[0])}</b> ${e(c[1])}<small>${e(c[2])}${c[3] ? `<br>${e(c[3])}` : ""}</small>`).join("")}</dd>
      <dt>Người thực hiện</dt><dd>${e(d.ai)}</dd><dt>Thiết bị</dt><dd>${e(d.tb)}</dd></dl></section>
      <section><h3>Cách làm</h3>${ds(d.lam, "ol")}${d.luu_y && d.luu_y.length ? `<h3>Lưu ý</h3>${ds(d.luu_y, "ul")}` : ""}</section>
      ${d.loi && d.loi.length ? `<section class="rong"><h3>Khi máy báo lỗi</h3><table><tr><th>Máy báo</th><th>Cách xử lý</th></tr>${d.loi.map(l => `<tr><td>${e(l[0])}</td><td>${e(l[1])}</td></tr>`).join("")}</table></section>` : ""}`;
  }
});
/* o-kanban — kanban view.
   <o-kanban model="Phiếu kho">{ "columns":[
     {"name":"Nhận hàng","count":"5","amount":"...","progress":{"s":3,"w":1,"d":1},
      "cards":[{"title":"WH/IN/00042","meta":"...","tags":["Gấp"],"stars":2,"avatar":"TH",
                "badge":"Sẵn sàng","badge_type":"info","custom":true,"annot":1}]}
   ]}</o-kanban> */
customElements.define("o-kanban", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._render()); }
  _render() {
    if (!OU.once(this)) return;
    let spec; try { spec = JSON.parse(this.textContent.trim()); } catch (e) { spec = { columns: [] }; }
    const cols = (spec.columns || []).map(c => {
      let prog = "";
      if (c.progress) {
        const tot = Object.values(c.progress).reduce((a, b) => a + b, 0) || 1;
        prog = `<div class="o-kanban-progress">` + Object.entries(c.progress)
          .map(([k, v]) => `<span class="${k}" style="width:${v * 100 / tot}%"></span>`).join("") + `</div>`;
      }
      const cards = (c.cards || []).map(card => {
        const tags = (card.tags || []).map((x, i) => `<span class="o-tag ${["", "t2", "t3"][i % 3]}">${OU.esc(x)}</span>`).join("");
        const stars = ("stars" in card) ? `<span class="o-stars">${"★".repeat(card.stars)}<span class="off">${"☆".repeat(Math.max(3 - card.stars, 0))}</span></span>` : "";
        const badge = card.badge ? `<span class="o-badge ${card.badge_type || "info"}">${OU.esc(card.badge)}</span>` : "";
        const av = card.avatar ? `<span class="o-avatar sm">${OU.esc(card.avatar)}</span>` : "";
        const dot = card.annot ? `<span class="o-annot">${OU.esc(card.annot)}</span>` : "";
        return `<div class="o-kanban-card${card.custom ? " o-custom-outline" : ""}"${OU.goAttr(card.go)}>` +
          `<div class="t">${OU.esc(card.title || "")}${dot}</div>` +
          `<div class="m">${OU.esc(card.meta || "")}</div>` +
          (tags ? `<div class="m">${tags}</div>` : "") +
          `<div class="foot">${stars}${badge}<div class="right">${av}</div></div></div>`;
      }).join("");
      const head = `<div class="o-kanban-col-header"><b>${OU.esc(c.name)}</b>` +
        `<span class="cnt">${OU.esc(c.count == null ? "" : c.count)}</span>` +
        (c.amount ? `<span class="cnt">· ${OU.esc(c.amount)}</span>` : "") +
        `<span class="fold">−</span></div>`;
      return `<div class="o-kanban-col">${head}${prog}${cards}<div class="o-kanban-quick">+ Thêm</div></div>`;
    }).join("");
    if (OU.attr(this, "model")) this.dataset.model = OU.attr(this, "model");
    this.innerHTML = `<div class="o-kanban">${cols}</div>`;
  }
});
/* o-lines — bảng dòng (one2many) trong notebook. Cột ghi nhãn hiển thị; fs-writer đọc theo nhãn.
   <o-lines model="Dòng hàng hóa">{ "columns":[...], "rows":[[...],[...]] }</o-lines>
   Cột: "Nhãn|num|annot=2"  (| handle = ô kéo thả)
   Thuộc tính readonly: bảng chỉ xem (không có dòng "Thêm dòng"). */
customElements.define("o-lines", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._render()); }
  _render() {
    if (!OU.once(this)) return;
    let spec; try { spec = JSON.parse(this.textContent.trim()); } catch (e) { spec = { columns: [], rows: [] }; }
    const cols = (spec.columns || []).map(c => {
      const p = String(c).split("|"); const flags = p.slice(1);
      const g = pre => (flags.find(f => f.indexOf(pre) === 0) || "").slice(pre.length);
      return { label: p[0], num: flags.includes("num"), handle: flags.includes("handle"),
               name: g("name="), annot: g("annot=") };
    });
    const ths = cols.map(c =>
      `<th${c.num ? ' class="num"' : ""}${c.handle ? ' style="width:24px"' : ""}` +
      `${c.name ? ` data-name="${OU.esc(c.name)}"` : ""}>${OU.esc(c.label)}` +
      `${c.annot ? `<span class="o-annot" style="margin-left:4px">${OU.esc(c.annot)}</span>` : ""}</th>`).join("");
    const rows = (spec.rows || []).map(r => "<tr>" + r.map((cell, i) => {
      const c = cols[i] || {};
      if (c.handle) return `<td class="o-handle">${OU.esc(cell)}</td>`;
      if (c.name === "product_id" || i === 1) return `<td><a>${OU.esc(cell)}</a></td>`;
      return `<td${c.num ? ' class="num"' : ""}>${OU.esc(cell)}</td>`;
    }).join("") + "</tr>").join("");
    const addRow = this.hasAttribute("readonly") ? "" : `<tr><td></td><td colspan="${Math.max(cols.length - 1, 1)}">` +
                   `<span class="o-add-line">Thêm dòng</span></td></tr>`;
    /* footer: dòng tổng dưới bảng (12/11/2026) — "footer":["Tổng", "", "2.200,00", ...] */
    const foot = Array.isArray(spec.footer)
      ? `<tr class="o-list-footer">` + spec.footer.map((cell, i) =>
          `<td${(cols[i] || {}).num ? ' class="num"' : ""}>${OU.esc(cell)}</td>`).join("") + `</tr>`
      : "";
    if (OU.attr(this, "model")) this.dataset.model = OU.attr(this, "model");
    this.innerHTML = `<table class="o-list-table"><tr>${ths}</tr>${rows}${addRow}${foot}</table>`;
  }
});
/* o-list — list/tree view đầy đủ (nhóm, dòng chọn, footer tổng).
   <o-list model="Phiếu kho">{ "columns":[...], "rows":[...], "footer":[...] }</o-list>
   Cột: "Nhãn|num|annot=2"  ("#" = cột checkbox).
   Ô: "text"  hoặc  {"v":"WH/IN/00042","w":"link"}  — w: link/badge:info/tag/check/stars/avatar/handle/progress/num
   Dòng: [ô,...]  |  {"group":"Kho chính (2)","rows":[...]}  |  {"selected":true,"cells":[...]}
   Nhóm có tổng (09/11/2026): {"group":"Nhãn","span":3,"agg":[ô cho các cột còn lại],"rows":[...]} */
customElements.define("o-list", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._render()); }
  _render() {
    if (!OU.once(this)) return;
    let spec; try { spec = JSON.parse(this.textContent.trim()); } catch (e) { spec = { columns: [], rows: [] }; }
    const cols = (spec.columns || []).map(c => {
      const p = String(c).split("|"); const flags = p.slice(1);
      const g = pre => (flags.find(f => f.indexOf(pre) === 0) || "").slice(pre.length);
      return { label: p[0], num: flags.includes("num"), check: p[0] === "#", name: g("name="), annot: g("annot=") };
    });
    const cell = c => {
      if (c == null || typeof c !== "object") return `<td>${OU.esc(c == null ? "" : c)}</td>`;
      const v = c.v == null ? "" : c.v, w = c.w || "";
      let inner;
      if (w === "link") inner = `<a${OU.goAttr(c.go)}>${OU.esc(v)}</a>`;
      else if (w.indexOf("badge") === 0) inner = `<span class="o-badge ${w.indexOf(":") > 0 ? w.split(":")[1] : "info"}">${OU.esc(v)}</span>`;
      else if (w === "tag") inner = (Array.isArray(v) ? v : [v]).map(x => `<span class="o-tag">${OU.esc(x)}</span>`).join("");
      else if (w === "check") return `<td><input type="checkbox"${v ? " checked" : ""}></td>`;
      else if (w === "stars") { const n = parseInt(v || "0", 10) || 0; inner = `<span class="o-stars">${"★".repeat(n)}<span class="off">${"☆".repeat(Math.max(3 - n, 0))}</span></span>`; }
      else if (w === "avatar") inner = `<span class="o-avatar sm">${OU.esc(v)}</span>`;
      else if (w === "handle") return `<td class="o-handle">⣿</td>`;
      else if (w === "progress") inner = `<div class="o-progress" style="width:70px"><div style="width:${parseInt(v || "0", 10) || 0}%"></div></div>`;
      else inner = OU.esc(v);
      const dot = c.annot ? `<span class="o-annot" style="margin-left:4px">${OU.esc(c.annot)}</span>` : "";
      return `<td${(c.num || w === "num") ? ' class="num"' : ""}>${inner}${dot}</td>`;
    };
    const ths = cols.map(c =>
      `<th${c.num ? ' class="num"' : ""}${c.check ? ' style="width:28px"' : ""}` +
      `${c.name ? ` data-name="${OU.esc(c.name)}"` : ""}>` +
      `${c.check ? '<input type="checkbox">' : OU.esc(c.label)}` +
      `${c.annot ? `<span class="o-annot" style="margin-left:4px">${OU.esc(c.annot)}</span>` : ""}</th>`).join("");
    const N = cols.length;
    const out = [];
    const walk = rows => rows.forEach(r => {
      if (r && typeof r === "object" && r.group) {
        if (Array.isArray(r.agg)) {
          const span = r.span || 1;
          out.push(`<tr class="o-group-row"><td colspan="${span}"><span class="caret">▾</span> ${OU.esc(r.group)}</td>` +
                   r.agg.map(cell).join("") + `</tr>`);
        } else {
          out.push(`<tr class="o-group-row"><td colspan="${N}"><span class="caret">▾</span> ${OU.esc(r.group)}</td></tr>`);
        }
        walk(r.rows || []);
      } else {
        const sel = (r && r.selected) ? ' class="selected"' : "";
        const cells = Array.isArray(r) ? r : r.cells;
        out.push(`<tr${sel}>` + cells.map(cell).join("") + "</tr>");
      }
    });
    walk(spec.rows || []);
    /* footer: ô có "span" thì gộp cột (12/11/2026) — {"v":"Tổng ...","span":8} */
    if (spec.footer) out.push(`<tr class="o-list-footer">` + spec.footer.map(c => {
      const td = cell(c);
      return (c && typeof c === "object" && c.span > 1) ? td.replace("<td", `<td colspan="${c.span}"`) : td;
    }).join("") + "</tr>");
    if (OU.attr(this, "model")) this.dataset.model = OU.attr(this, "model");
    this.innerHTML = `<table class="o-list-table"><tr>${ths}</tr>${out.join("")}</table>`;
  }
});
/* o-luong — thanh các bước của một quy trình, đặt TRƯỚC <o-screen> (ngoài giao diện Odoo, chỉ phục vụ xem demo).
   <o-luong ten="INV.01 Nhập kho" active="3" steps="Đơn mua hàng|go=MU-PUR-013,Phiếu nhập|go=MU-INV-038"></o-luong> */
customElements.define("o-luong", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._render()); }
  _render() {
    if (!OU.once(this)) return;
    const a = parseInt(OU.attr(this, "active", "0"), 10);
    this.innerHTML = `<b>${OU.esc(OU.attr(this, "ten"))}</b>` + OU.toks(OU.attr(this, "steps")).map((s, i) =>
      `<a class="${i + 1 === a ? "on" : i + 1 < a ? "qua" : ""}"${OU.goAttr(s.go)}><i>${i + 1}</i>${OU.esc(s.text)}</a>`).join("");
  }
});
/* o-mau-in — mẫu in phiếu nhập kho 01-VT theo mẫu khách gửi; bản kho không có đơn giá, thành tiền, tài khoản (DienDT 29/12/2026). Phieu01VT(d) trả về HTML một tờ A4.
   d: {so, ngay:[dd,mm,yyyy], giao, theo, kho, dd, dong:[{ten,phu,ma,dv,ct,tn}], cong:[ct,tn], kem, maHang:[[mã,tên]], lap} */
window.Phieu01VT = d => {
  const e = OU.esc, n = `Ngày ${d.ngay[0]} tháng ${d.ngay[1]} năm ${d.ngay[2]}`;
  return `<article class="vt"><header><div><b>CÔNG TY MẪU</b><br>Địa chỉ: Khu công nghiệp A, tỉnh B<br>Mã số thuế: 0100000000</div>
    <div class="g"><b>Mẫu số: 01 - VT</b><br><i>(Kèm theo Thông tư số 99/2025/TT-BTC<br>ngày 27 tháng 10 năm 2025 của Bộ trưởng Bộ Tài chính)</i></div></header>
    <div class="tua"><div class="mvp">${maVach(d.so, 44)}<small>Quét để mở phiếu</small></div><div><h1>PHIẾU NHẬP KHO</h1><i><b>${n}</b></i><br>Số: ${e(d.so)}</div><div></div></div>
    <p>- Họ và tên người giao: ${e(d.giao)}</p><p>- Theo ${e(d.theo)}</p><p class="hai"><span>- Nhập tại kho: ${e(d.kho)}</span><span>Địa điểm: ${e(d.dd)}</span></p>
    <table><thead><tr><th rowspan="2">STT</th><th rowspan="2">Tên, nhãn hiệu, quy cách, phẩm chất vật tư, dụng cụ sản phẩm, hàng hóa</th><th rowspan="2">Mã số</th><th rowspan="2">Đơn vị tính</th><th colspan="2">Số lượng</th></tr>
      <tr><th>Theo chứng từ</th><th>Thực nhập</th></tr><tr class="ky"><th>A</th><th>B</th><th>C</th><th>D</th><th>1</th><th>2</th></tr></thead>
      <tbody>${d.dong.map((x, i) => `<tr><td class="c">${i + 1}</td><td>${e(x.ten)}${x.phu ? `<br><small>${e(x.phu)}</small>` : ""}</td><td>${e(x.ma)}</td><td class="c">${e(x.dv)}</td><td class="n">${e(x.ct)}</td><td class="n">${e(x.tn)}</td></tr>`).join("")}
      <tr class="cong"><td></td><td class="c">Cộng</td><td></td><td></td><td class="n">${e(d.cong[0])}</td><td class="n">${e(d.cong[1])}</td></tr></tbody></table>
    <p>- Số chứng từ gốc kèm theo: ${e(d.kem)}</p>
    <p class="ngay"><i>${n}</i></p><div class="kyten"><div><b>Người lập biểu</b><i>(Ký, họ tên)</i><b class="t">${e(d.lap)}</b></div><div><b>Người giao hàng</b><i>(Ký, họ tên)</i></div><div><b>Thủ kho</b><i>(Ký, họ tên)</i></div><div><b>Kế toán trưởng<br>(Hoặc bộ phận có nhu cầu nhập)</b><i>(Ký, họ tên)</i></div></div>
    ${d.maHang ? `<div class="mahang"><b>Mã hàng để quét khi nhận</b><div>${d.maHang.map(h => `<span>${maVach(h[0], 38)}<code>${e(h[0])}</code>${e(h[1])}</span>`).join("")}</div></div>` : ""}</article>`;
};
/* o-may-quet — máy quét cầm tay bấm / quét được, dùng cho màn hình trên ứng dụng Mã vạch.
   Đặt <o-may-quet></o-may-quet> trong <o-raw>, rồi gọi MayQuet({...}) ở <script> cuối trang:
     dau()            -> trạng thái ban đầu
     ten(s)           -> tiêu đề trên máy
     man(s)           -> HTML nội dung màn máy;  chan(s) -> HTML các nút dưới cùng
     viec(s)          -> câu hướng dẫn ở khung bên phải
     buoc(s)          -> [các bước, thứ tự đang làm]: thanh bước trên đầu màn máy
     oquet(s)         -> {nhan, goi}: ô chờ quét; trả về null thì bước đó không quét
     tro(s)           -> tên ô nhập cần đưa con trỏ tới
     ma(s)            -> {phieu, pallet, hang, vitri}: toàn bộ barcode theo 4 nhóm, mỗi nhóm [{ma, ten, mo, sai, nghi, nut:[{bam, ten}]}] hoặc câu giải thích khi chưa có
     nhom(s)          -> [nhóm cần quét ở bước này]: các nhóm này nổi lên;  them(s) -> nhóm vẫn nhận nhưng không nổi
     quet(s, ma, m)   -> xử lý mã vừa quét;  bam(s, viec, gt, m) -> xử lý nút data-bam="viec:gt"
     m.ok(chữ) / m.loi(chữ) / m.o(tên) đọc ô nhập / m.go("MU-...") chuyển màn
   Quét được bằng 3 cách: bấm tem bên phải, gõ mã tay, hoặc máy quét thật (mã + Enter). */
(function () {
  // Code 128 bộ B: độ rộng vạch của 107 ký hiệu
  const C = ("212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 " +
    "123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 " +
    "111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 " +
    "231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 " +
    "141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 " +
    "124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 " +
    "311141 411131 211412 211214 211232 2331112").split(" ");
  window.maVach = function (t, cao) {
    const v = [104, ...[...t].map(c => c.charCodeAt(0) - 32)];
    v.push(v.reduce((a, x, i) => a + x * (i || 1), 0) % 103, 106);
    let x = 10, g = "";
    v.forEach(k => [...C[k]].forEach((w, i) => { if (i % 2 === 0) g += `<rect x="${x}" width="${w}" height="40"/>`; x += +w; }));
    return `<svg class="mv" viewBox="0 0 ${x + 10} 40" preserveAspectRatio="none" style="height:${cao || 40}px" role="img" aria-label="Mã vạch ${OU.esc(t)}">${g}</svg>`;
  };
  customElements.define("o-may-quet", class extends HTMLElement {
    connectedCallback() {
      if (this.firstElementChild) return;
      this.innerHTML = `<div class="mq-may"><i class="cb t"></i><i class="cb p"></i><div class="mq-kinh">
          <div class="mq-tt"><span class="gio">10:28</span><span>Wi-Fi &nbsp;86%</span></div>
          <div class="mq-dau"><button data-bam="lui" aria-label="Quay lại">‹</button><b></b><button data-bam="tay">⌨ Bàn phím</button></div>
          <div class="mq-tren"></div><div class="mq-bao" role="status"></div><div class="mq-than"></div><div class="mq-chan"></div></div></div>
        <aside class="mq-ban"><div class="viec"></div><h3>Barcode tại hiện trường <small>bấm vào barcode = bóp cò quét</small></h3>
          <div class="tem"></div><button class="lai" data-bam="lai">Làm lại từ đầu</button>
          <p class="nho">Có máy quét thật thì quét thẳng vào mã vạch trên màn hình này.</p></aside>`;
    }
  });
  const NHOM = [["phieu", "1. Barcode phiếu"], ["pallet", "2. Barcode pallet"], ["hang", "3. Barcode hàng"], ["vitri", "4. Barcode vị trí"]];
  const goi = k => NHOM.find(n => n[0] === k)[1].slice(3).toLowerCase();
  const the = (t, on) => `<div class="mq-tem${t.sai ? " sai" : ""}${t.nghi ? " nghi" : ""}${t.ma.length > 16 ? " dai" : ""}"><button data-ma="${OU.esc(t.ma)}">
        ${maVach(t.ma, on ? 34 : 20)}<code>${OU.esc(t.ma)}</code><b>${OU.esc(t.ten)}</b><span>${OU.esc(t.mo || "")}</span></button>${
        (t.nut || []).map(n => `<button class="phu" data-bam="${OU.esc(n.bam)}">${OU.esc(n.ten)}</button>`).join("")}</div>`;
  let ac;
  function bip(f, d) {
    try {
      ac = ac || new AudioContext(); const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = f; g.gain.value = .05; o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
    } catch (e) { /* trình duyệt chặn tiếng: bỏ qua */ }
  }
  window.MayQuet = c => OU.ready(() => {
    const h = document.querySelector("o-may-quet"), q = x => h.querySelector(x);
    let s = c.dau(), bao = null, tay = false, vua = "";
    const m = {
      ok(t) { bao = ["ok", t]; bip(1500, .08); }, loi(t) { bao = ["loi", t]; bip(220, .35); },
      o(n) { const e = q(`[name="${n}"]`); return e ? e.value.trim() : ""; },
      go(id) { const u = window.OPROTO && OPROTO.href(id); if (u) location.href = u; }
    };
    function ve() {
      q(".mq-dau b").textContent = c.ten(s);
      q(".mq-bao").className = "mq-bao" + (bao ? " " + bao[0] : ""); q(".mq-bao").textContent = bao ? bao[1] : "";
      q(".mq-than").innerHTML = c.man(s);
      const b = c.buoc && c.buoc(s), oq = c.oquet && c.oquet(s);
      q(".mq-tren").innerHTML = (b ? `<ol class="mq-buoc">${b[0].map((x, i) => `<li class="${i === b[1] ? "on" : i < b[1] ? "qua" : ""}">${x}</li>`).join("")}</ol>` : "") +
        (oq ? `<div class="mq-oq"><label for="mq-ma">${oq.nhan}</label><div class="go"><input id="mq-ma" name="_ma" inputmode="${tay ? "text" : "none"}" placeholder="${OU.esc(oq.goi)}" autocomplete="off"><button data-bam="nhantay">Nhận</button></div>${vua ? `<small>Vừa quét: ${OU.esc(vua)}</small>` : ""}</div>` : "");
      q(".mq-chan").innerHTML = c.chan(s) || "";
      q(".viec").innerHTML = c.viec(s);
      const ds = c.ma(s), noi = c.nhom(s);
      q(".tem").innerHTML = NHOM.map(([k, ten]) => { const on = noi.includes(k), d = ds[k] || [];
        return `<section class="mq-nhom${on ? " on" : ""}" data-nhom="${k}"><h4>${ten}${on ? "<em>Quét ở bước này</em>" : ""}</h4>${
          Array.isArray(d) && d.length ? `<div class="ds">${d.map(t => the(t, on)).join("")}</div>` : `<p class="nho">${Array.isArray(d) ? "Chưa có." : d}</p>`}</section>`; }).join("");
      if (window.OPROTO && OPROTO.mark) OPROTO.mark(h);
      const o = (c.tro && c.tro(s) && q(`[name="${c.tro(s)}"]`)) || q('[name="_ma"]'); if (o) o.focus({ preventScroll: true });
    }
    // Nhóm đang cần quét mà khuất dưới màn hình thì cuộn tới, máy quét vẫn đứng yên bên trái
    function toi() { const n = q(".mq-nhom.on"); if (n && innerWidth > 760) n.scrollIntoView({ block: "nearest" }); }
    function quet(ma) { 
      bao = null; vua = ma.trim().toUpperCase();
      const ds = c.ma(s), noi = c.nhom(s), nhan = [...noi, ...(c.them ? c.them(s) : [])], k = NHOM.map(n => n[0]).find(n => Array.isArray(ds[n]) && ds[n].some(t => t.ma === vua));
      if (k && !nhan.includes(k)) m.loi(noi.length ? `${vua} là ${goi(k)}. Bước này cần quét ${noi.map(goi).join(" hoặc ")}` : "Bước này không cần quét. Bấm nút ở cuối màn để làm tiếp");
      else c.quet(s, vua, m);
      ve(); toi();
    }
    h.addEventListener("click", e => {
      const t = e.target.closest("[data-ma]"), b = e.target.closest("[data-bam]");
      if (t) return quet(t.dataset.ma);
      if (!b) return;
      const [v, ...g] = b.dataset.bam.split(":");
      if (v === "tay") { tay = !tay; return ve(); }
      if (v === "nhantay") { const x = m.o("_ma"); return x ? quet(x) : undefined; }
      if (v === "lai") { s = c.dau(); bao = null; tay = false; vua = ""; return ve(); }
      bao = null; c.bam(s, v, g.join(":"), m); ve(); toi();
    });
    // Máy quét thật gõ mã rất nhanh rồi Enter
    let dem = "", luc = 0;
    document.addEventListener("keydown", e => {
      if (e.target.name === "_ma" && e.key === "Enter") return e.target.value.trim() ? quet(e.target.value) : undefined;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (Date.now() - luc > 120) dem = ""; luc = Date.now();
      if (e.key === "Enter") { if (dem.length > 3) { e.preventDefault(); const x = dem; dem = ""; quet(x); } }
      else if (e.key.length === 1) dem += e.key;
    });
    ve(); window.mayQuet = { quet, get s() { return s; } };
  });
})();
/* o-menu-that — menu lấy nguyên từ hệ thống dev (đọc 29/12/2026), dùng qua <o-navbar that="ton-kho" user="KH">.
   Mỗi dòng một mục, thụt 2 dấu cách là cấp con; "|MU-..." là màn mở khi bấm. Mục chưa vẽ thì báo cho người xem. */
(function () {
  const M = {
    "ton-kho": ["Tồn kho", "#c2410c", `Tổng quan
Nhập kho
  Phiếu nhập kho|MU-INV-038
  Hoàn trả của khách hàng
  Thu hồi keg
  Phiếu thu hồi tài sản mượn
  Nhập kho đặc biệt
Hoạt động
  Lệnh chuyển hàng
    Yêu cầu trả hàng
    Yêu cầu xuất trả NCC
Xuất kho
  Giao hàng
  Phiếu xuất kho bán hàng
  Cho mượn vỏ keg
  Xuất kho đặc biệt
Nội bộ & sản xuất
  Nội bộ
  Lệnh sản xuất
  Phiếu chuyển mã CCDC
  Bổ sung hàng
Điều chỉnh
  Kiểm kê kho
  Hàng tồn kho vật lý
  Loại bỏ
  Chi phí nhập kho
Danh mục
  Sản phẩm
    Sản phẩm
    Danh mục sản phẩm
    Nhóm sản phẩm theo cấp
    Danh mục đơn vị tính
    Kiện hàng|MU-INV-046
  Lô / sê-ri
    Số lô/sê-ri
    Theo dõi Keg
Báo cáo
  Chuẩn hệ thống (Odoo 18)
    Tồn kho
    Tồn theo vị trí|MU-INV-045
    Lịch sử điều chuyển
    Phân tích điều chuyển
    Định giá
  Báo cáo VAS
    9 - Thẻ kho
    10 - Báo cáo tổng hợp nhập xuất tồn
    11 - Báo cáo nhập xuất tồn theo vị trí
  Biên bản giao hàng
Cài đặt
  Cài đặt tồn kho
  Kho & vị trí
    Kho hàng
    Vị trí
    Hoạt động kho
  Lưu kho & cung ứng
    Tuyến cung ứng
    Quy tắc cung ứng
    Danh mục lưu kho
    Quy tắc lưu kho
    Quy định tồn kho Min/Max
  Tài sản mượn`],
    "mua-hang": ["Mua hàng", "#0e7490", `Đơn hàng
  Yêu cầu mua hàng
    Yêu cầu mua hàng
    Dòng yêu cầu mua hàng
  Yêu cầu báo giá
  Đơn mua hàng|MU-PUR-013
  Yêu cầu xuất trả NCC
Chi phí phân bổ hàng nhập
  Tập hợp chi phí phân bổ
  Chi phí nhập kho
Chiết khấu mua
  Chương trình chiết khấu mua
  Chiết khấu nền
  Báo cáo chiết khấu
Danh mục
  Nhà cung cấp
  Loại NCC
  Sản phẩm
    Sản phẩm
    Bảng giá nhập hàng
    Danh mục sản phẩm
    Danh mục đơn vị tính
Báo cáo
  Chuẩn hệ thống (Odoo 18)
    Phân tích mua hàng
  Báo cáo VAS
    3.1 - Báo cáo tiến độ mua hàng
Cài đặt
  Cài đặt mua hàng
  Các cấu hình phê duyệt`],
    "chat-luong": ["Chất lượng", "#4d7c0f", `Tổng quan
Kiểm soát chất lượng
  Phiếu kiểm tra QC|MU-INV-042
  Đề nghị Pass sớm FQC
  Phiếu xử lý không phù hợp
  Khiếu nại khách hàng
  Cảnh báo chất lượng
Danh mục
  Điểm kiểm soát
  Danh mục chỉ tiêu
  Bộ phận chất lượng
  Mẫu bảng tính chất lượng
  Sản phẩm
    Sản phẩm
    Số lô/sê-ri
Báo cáo
  Chuẩn hệ thống (Odoo 18)
    Phân tích kiểm tra chất lượng
    Phân tích cảnh báo chất lượng
Cài đặt
  Cài đặt chất lượng`],
    "san-xuat": ["Sản xuất", "#1d4ed8", `Tổng quan
Hoạt động
  Lệnh sản xuất
  Lệnh công đoạn
  Lệnh tháo gỡ
  Phiếu huỷ
Phiếu kho sản xuất
  Phiếu xuất NVL
  Phiếu nhập TP/BTP|MU-INV-047
  Xuất tiêu hao chung
Kế hoạch
  Nhu cầu sản xuất
  Xem trước KHSX
  Phiếu KHSX tháng
  Dòng lô (chiếm máy)
  Phiếu kế hoạch tuần
  Lịch theo tổ
  Bản họp kế hoạch
  Số làm trước
  Trạng thái máy
Danh mục
  Sản phẩm
    Sản phẩm
    Định mức nguyên liệu
    Số lô/sê-ri
  Công đoạn
    Danh mục công đoạn
    Mẫu công đoạn
    Thời gian công đoạn
    Bước công việc
  Nguồn lực
    Khu vực sản xuất
    Tổ sản xuất
Báo cáo
  Chuẩn hệ thống (Odoo 18)
    Phân tích lệnh công đoạn
    Hiệu suất thiết bị tổng thể
    Phân tích sản xuất
    Tồn kho
Cài đặt
  Cài đặt sản xuất
  Lý do sự cố ngoại lệ`]
  };
  const e = t => OU.esc(t);
  function cay(t) {
    const goc = { con: [] }, ngan = [goc];
    t.split("\n").forEach(d => {
      const cap = d.search(/\S/) / 2, [ten, go] = d.trim().split("|"), nut = { ten, go, con: [] };
      ngan[cap].con.push(nut); ngan[cap + 1] = nut;
    });
    return goc.con;
  }
  const muc = n => n.con.length ? `<b>${e(n.ten)}</b>` + n.con.map(c => `<div class="lui">${muc(c)}</div>`).join("")
    : `<a role="menuitem" tabindex="0"${n.go ? OU.goAttr(n.go) : " data-chua"}>${e(n.ten)}</a>`;
  window.OMenuThat = {
    ve(nav) {
      const [ten, mau, t] = M[nav.getAttribute("that")];
      nav.classList.add("o-navbar");
      nav.innerHTML = `<div class="o-navbar-apps" data-go="__home" title="Tổng quan bản demo"><svg width="14" height="14" viewBox="0 0 14 14" fill="${mau}"><path d="M7 0l6 3.3v7L7 14 1 10.4v-7z"/><path d="M7 0l6 3.3-6 3.4L1 3.4z" fill="#fff" opacity=".45"/><path d="M7 6.7L13 3.3v7L7 14z" fill="#000" opacity=".18"/></svg></div>
        <span class="o-navbar-brand">${e(ten)}</span><div class="o-navbar-menu">` + cay(t).map(n => n.con.length
        ? `<details class="o-nav-dropdown"><summary>${e(n.ten)}</summary><div class="o-nav-submenu">${n.con.map(muc).join("")}</div></details>`
        : `<span data-chua>${e(n.ten)}</span>`).join("") + `</div>
        <div class="o-navbar-right"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#374151" stroke-width="2.4"><path d="M13 4H4v16h16v-9"/><path d="M10 14l1-4 8-8 3 3-8 8z"/></svg>
        <span class="dem" data-n="3"><svg width="19" height="17" viewBox="0 0 24 21" fill="#374151"><path d="M9 1c5 0 9 3 9 6.700S14 14.400 9 14.400c-.8 0-1.600-.1-2.400-.2L2 17l1.300-4C1.300 11.700 0 9.800 0 7.700 0 4 4 1 9 1z"/><path d="M20 8c2.400 1 4 2.800 4 5 0 1.700-1 3.200-2.600 4.300L22 21l-4-2.300c-3 .5-6-.3-7.800-2C15.600 16.500 20 12.800 20 8z"/></svg></span>
        <span class="dem" data-n="1"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#374151" stroke-width="3"><circle cx="12" cy="12" r="10"/><path d="M12 6v7H8"/></svg></span>
        <span class="cty">Công ty mẫu</span><span class="o-avatar">${e(nav.getAttribute("user") || "KH")}</span></div>`;
      nav.addEventListener("toggle", x => { if (x.target.open) nav.querySelectorAll("details[open]").forEach(d => { if (d !== x.target) d.open = false; }); }, true);
      document.addEventListener("click", x => {
        if (!x.target.closest(".o-nav-dropdown")) nav.querySelectorAll("details[open]").forEach(d => { d.open = false; });
        if (x.target.closest("o-navbar [data-chua]") && window.OPROTO) OPROTO.toast("Mục này có trên hệ thống, chưa có trong bản demo");
      });
      // Nút thống kê nằm trên thanh điều khiển như hệ thống thật
      setTimeout(() => { const w = nav.closest("o-screen"), s = w.querySelector("o-smart"), r = w.querySelector(".o-cp-row .o-cp-right"); if (s && r) r.before(s); }, 0);
    }
  };
})();
/* o-navbar — menu phân hệ lấy từ navigation.json đã nhúng vào registry.js.
   Màn cũ chưa có cấu hình menu vẫn dùng được thuộc tính menus. */
customElements.define("o-navbar", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._render()); }
  _render() {
    if (!OU.once(this)) return;
    if (OU.has(this, "that")) return OMenuThat.ve(this);   // menu lấy nguyên từ hệ thống dev
    const sid = this.closest("o-screen")?.id || "";
    const code = sid.split("-")[1];
    const nav = window.OMockupNav || {};
    const scope = OU.has(this, "app") ? null   // app riêng (vd Track & Trace): menu lấy từ attr menus
      : (nav.scopes || []).find(s => s.code === code && s.menus?.length);
    const feature = (nav.screen_features || {})[sid];
    const menus = scope ? scope.menus.map(m => {
      const active = m.id === feature ? "active" : "";
      const children = m.children || [];
      if (!children.length)
        return `<span class="${active}"${OU.goAttr(m.entry)}>${OU.esc(m.label)}</span>`;
      const items = children.map(c =>
        `<span${OU.goAttr(c.go)}>${OU.esc(c.label)}</span>`).join("");
      return `<details class="o-nav-dropdown"${OU.has(this, "submenu-open") ? " open" : ""}>` +
        `<summary class="${active}">${OU.esc(m.label)}</summary>` +
        `<div class="o-nav-submenu">${items}</div></details>`;
    }).join("") : OU.toks(OU.attr(this, "menus")).map(m =>
      `<span class="${m.flag === "active" ? "active" : ""}"${OU.goAttr(m.go)}>${OU.esc(m.text)}</span>`).join("");
    this.classList.add("o-navbar");
    this.innerHTML =
      `<div class="o-navbar-apps o-icon" data-go="__home" title="Menu tổng">⠿</div>` +
      `<span class="o-navbar-brand">${OU.esc(scope?.name || OU.attr(this, "app"))}</span>` +
      `<div class="o-navbar-menu">${menus}</div>` +
      `<div class="o-navbar-right"><span class="o-icon">🕗</span><span class="o-icon">💬</span>` +
      `<span class="o-icon">⚙</span><div class="o-avatar">${OU.esc(OU.attr(this, "user", "VD"))}</div></div>`;
  }
});
/* o-notebook — tab bar; nội dung trang là thẻ con (o-lines...).
   <o-notebook tabs="Hoạt động|active,Thông tin|go=MU-X-002,Ghi chú"> <o-lines>...</o-lines> </o-notebook> */
customElements.define("o-notebook", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._render()); }
  _render() {
    if (!OU.once(this)) return;
    const tabs = OU.toks(OU.attr(this, "tabs")).map(t =>
      `<span class="${t.flag === "active" ? "active" : ""}"${OU.goAttr(t.go)}>${OU.esc(t.text)}</span>`).join("");
    this.classList.add("o-notebook");
    this.insertAdjacentHTML("afterbegin", `<div class="o-notebook-tabs">${tabs}</div>`);
  }
});
/* o-raw — ESCAPE HATCH cho widget đặc thù phải code HTML/CSS/JS thật vào Odoo (OWL component,
   báo cáo in, portal, layout lạ...). Giữ nguyên nội dung con; BẮT BUỘC có custom-impl mô tả để
   coding agent biết đây KHÔNG phải widget chuẩn mà là code tay. validate.py sẽ fail nếu thiếu.
   <o-raw custom-impl="OWL widget: bản đồ kho realtime (JS+CSS)" ref="FG.WH-09" annot="3">
     ...html tay...
   </o-raw> */
customElements.define("o-raw", class extends HTMLElement {
  connectedCallback() {
    const impl = OU.attr(this, "custom-impl");
    if (impl) this.dataset.customImpl = impl;
    this.dataset.origin = "custom-widget";
    this.classList.add("o-custom-outline");
    this.style.display = "block";
  }
});
/* o-screen — khung web client + tự sinh meta bar trace ở dưới.
   <o-screen id="MU-WH-001" view="form" model="Phiếu nhập kho"
             trace="REQ-WH-001 · FG.WH-01" version="v1" date="21/07/2026" status="draft"> */
customElements.define("o-screen", class extends HTMLElement {
  connectedCallback() {
    this.classList.add("o-webclient");
    OU.ready(() => this._meta());
  }
  _meta() {
    if (!OU.once(this)) return;
    const g = n => OU.attr(this, n);
    const status = (g("status") || "draft").toUpperCase();
    const badge = { DRAFT: "warning", REVIEWED: "info", APPROVED: "success" }[status] || "muted";
    const bar = document.createElement("div");
    bar.className = "o-meta-bar";
    bar.innerHTML =
      `<span>Mã: <b>${OU.esc(g("id"))}</b></span>` +
      `<span>Loại: <b>${OU.esc(g("view"))}</b></span>` +
      `<span>Đối tượng: <b>${OU.esc(g("model"))}</b></span>` +
      `<span>Trace: <b>${OU.esc(g("trace"))}</b></span>` +
      `<span>Phiên bản: <b>${OU.esc(OU.attr(this, "version", "v1"))} — ${OU.esc(g("date"))}</b></span>` +
      `<span class="o-badge ${badge}">${status}</span>`;
    this.after(bar);
    this.setAttribute("data-o-rendered", "1");     // gỡ visibility:hidden
  }
});
/* o-settings — màn hình Cấu hình (res.config.settings).
   <o-settings model="Cấu hình kho">{ "nav":["Chung|active","Kho","Vận chuyển"],
     "rows":[{"title":"...","desc":"...","on":true,"toggle":true,
              "custom":true,"annot":1}] }</o-settings>
   Mở rộng (09/11/2026): {"section":"Tiêu đề nhóm"} = dòng tiêu đề nhóm; "toggle":"none" = không có ô bật/tắt;
   "fields":[{"label":"...","value":"...","widget":"many2one|char","required":true}] = field con dưới mô tả. */
customElements.define("o-settings", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._render()); }
  _render() {
    if (!OU.once(this)) return;
    let spec; try { spec = JSON.parse(this.textContent.trim()); } catch (e) { spec = { nav: [], rows: [] }; }
    const nav = OU.toks((spec.nav || []).join(",")).map(t =>
      `<div class="${t.flag === "active" ? "active" : ""}">${OU.esc(t.text)}</div>`).join("");
    const rows = (spec.rows || []).map(r => {
      if (r.section) return `<div class="o-setting-section">${OU.esc(r.section)}</div>`;
      const flds = (r.fields || []).map(f => {
        const w = f.widget || "many2one";
        const inner = w === "many2one" ? `<a>${OU.esc(f.value || "")}</a><span class="caret">▾</span>` : OU.esc(f.value || "");
        return `<div class="o-setting-field${f.required ? " o-required" : ""}"><span class="lbl">${OU.esc(f.label || "")}</span>` +
               `<span class="o-field-value">${inner}</span></div>`;
      }).join("");
      const ctrl = (r.toggle === "none") ? `<span class="o-toggle-none"></span>` : (r.toggle === false)
        ? `<input type="checkbox"${r.on ? " checked" : ""}>`
        : `<span class="o-toggle${r.on ? " on" : ""}"></span>`;
      const dot = r.annot ? `<span class="o-annot">${OU.esc(r.annot)}</span>` : "";
      return `<div class="o-setting-row${r.custom ? " o-custom-outline" : ""}"${r.name ? ` data-name="${OU.esc(r.name)}"` : ""}>` +
        `${ctrl}<div class="desc"><b>${OU.esc(r.title)}${dot}</b><small>${OU.esc(r.desc || "")}</small>${flds}</div></div>`;
    }).join("");
    if (OU.attr(this, "model")) this.dataset.model = OU.attr(this, "model");
    this.innerHTML = `<div class="o-settings"><div class="o-settings-nav">${nav}</div><div class="o-settings-body">${rows}</div></div>`;
  }
});
/* o-smart — hộp smart button ở góc phải sheet (đặt ngay trong <o-sheet>, trước o-title).
   <o-smart>[{"icon":"⇄","count":"3","label":"Dịch chuyển"}]</o-smart> */
customElements.define("o-smart", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._render()); }
  _render() {
    if (!OU.once(this)) return;
    let arr; try { arr = JSON.parse(this.textContent.trim()); } catch (e) { arr = []; }
    this.innerHTML = `<div class="o-button-box">` + arr.map(b =>
      `<div class="o-smart-btn"${OU.goAttr(b.go)}><span class="o-icon">${OU.esc(b.icon || "▣")}</span>` +
      `<span><b>${OU.esc(b.count == null ? "" : b.count)}</b><small>${OU.esc(b.label || "")}</small></span></div>`
    ).join("") + `</div>`;
  }
});
/* o-statusbar — nút hành động + các bước trạng thái.
   <o-statusbar buttons="Xác nhận|primary,In phiếu,Hủy"
                steps="Nháp|done,Sẵn sàng|active,Hoàn tất"></o-statusbar> */
customElements.define("o-statusbar", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._render()); }
  _render() {
    if (!OU.once(this)) return;
    const btns = OU.toks(OU.attr(this, "buttons")).map(b => {
      const cls = b.flag === "primary" ? "o-btn-primary"
                : b.flag === "link" ? "o-btn-link" : "o-btn-secondary";
      return `<button class="o-btn ${cls}"${OU.goAttr(b.go)}>${OU.esc(b.text)}</button>`;
    }).join("");
    const steps = OU.toks(OU.attr(this, "steps")).map(s => {
      const cls = s.flag === "active" ? "active" : s.flag === "done" ? "done" : "";
      return `<span class="o-step ${cls}">${OU.esc(s.text)}</span>`;
    }).join("");
    this.classList.add("o-form-statusbar");
    this.innerHTML = `${btns}<div class="o-statusbar-steps">${steps}</div>`;
  }
});
/* o-thanh-demo — thanh chuyển màn trên cùng của bản demo. Script xuất site tự chèn, không đặt tay trong screens. */
customElements.define("o-thanh-demo", class extends HTMLElement {
  async connectedCallback() {
    const goc = document.documentElement, an = "demo-an-ghi-chu";
    if (!window.OPROTO || !OPROTO.ready) return;
    await OPROTO.ready;
    await new Promise(r => OU.ready(r));
    const s = document.querySelector("o-screen")?.id;
    const m = await (await fetch(OPROTO.base + "mockup.manifest.json")).json(), e = OU.esc, ds = m.screens, i = ds.findIndex(x => x.id === s);
    if (!m.du_an) return;
    const nut = (k, chu, ten) => ds[k] ? `<a href="${OPROTO.base + ds[k].file}" title="${e(ds[k].name)}">${chu}<span>${ten}</span></a>` : `<a class="tat">${chu}<span>${ten}</span></a>`;
    this.innerHTML = `<b>${e(m.du_an.ten)}</b><a href="${OPROTO.base}index.html">Tổng quan</a>${m.du_an.huong_dan ? `<a href="${OPROTO.base}huongdansudung.html">Hướng dẫn sử dụng</a>` : ""}
      ${nut(i - 1, "‹", " Trước")}<select aria-label="Chọn màn hình">${m.du_an.nhom.map(g => `<optgroup label="${e(g.ten)}">${g.ids.map(d => { const x = ds.find(y => y.id === d); return `<option value="${x.file}"${d === s ? " selected" : ""}>${e(x.name)}</option>`; }).join("")}</optgroup>`).join("")}</select>${nut(i + 1, "", "Sau ›")}
      <button aria-pressed="true">Ghi chú</button>`;
    this.querySelector("select").onchange = x => { location.href = OPROTO.base + x.target.value; };
    const b = this.querySelector("button"), dat = t => { goc.classList.toggle(an, t); b.setAttribute("aria-pressed", String(!t)); };
    try { dat(localStorage.getItem(an) === "1"); } catch (x) { /* trình duyệt chặn bộ nhớ */ }
    b.onclick = () => { const t = !goc.classList.contains(an); dat(t); try { localStorage.setItem(an, t ? "1" : "0"); } catch (x) { /* bỏ qua */ } };
  }
});
/* o-title — tiêu đề lớn trong sheet.  <o-title value="WH/IN/00042" sub="Công ty..."></o-title> */
customElements.define("o-title", class extends HTMLElement {
  connectedCallback() { OU.ready(() => this._render()); }
  _render() {
    if (!OU.once(this)) return;
    const v = OU.attr(this, "value") || this.textContent.trim();
    const sub = OU.attr(this, "sub");
    this.classList.add("o-title");
    this.innerHTML = `<h1>${OU.esc(v)}</h1>` + (sub ? `<div class="o-sub">${OU.esc(sub)}</div>` : "");
  }
});
/* proto.js — lớp điều hướng: biến data-go="MU-XX-NNN" thành link thật giữa các screen.
   Nguồn sự thật là mockup.manifest.json (id -> file). Đích chưa dựng thì đánh dấu dead-end
   thay vì bấm không ra gì — demo trước mặt khách phải lộ rõ chỗ còn thiếu.
   Chỉ chạy dưới http (serve.py). Mở bằng file:// sẽ hiện banner nhắc. */
(function () {
  const P = window.OPROTO = {
    screens: {},      // id -> {file, name, view}
    base: "",         // đường dẫn tới gốc project (nơi có mockup.manifest.json)
    ready: null,

    // screens/x.html -> "../" ; screens/wh/x.html -> "../../" ; index.html -> ""
    // (screen được phép nằm trong thư mục con theo phân hệ, base phải đếm đúng độ sâu)
    _base() {
      const m = location.pathname.match(/\/screens\/(.+)$/);
      return m ? "../".repeat(m[1].split("/").length) : "";
    },

    href(id) {
      if (id === "__home") return P.base + "index.html";
      const s = P.screens[id];
      return s && s.file ? P.base + s.file : null;
    },

    async load() {
      P.base = P._base();
      const r = await fetch(P.base + "mockup.manifest.json", { cache: "no-store" });
      const m = await r.json();
      (m.screens || []).forEach(s => { P.screens[s.id] = s; });
      return P.screens;
    },

    // gắn class cho mọi [data-go]: sống thì bấm được, chết thì gạch chéo
    mark(root) {
      (root || document).querySelectorAll("[data-go]").forEach(el => {
        const id = el.getAttribute("data-go");
        const ok = id === "__home" || !!P.screens[id];
        el.classList.toggle("o-go", ok);
        el.classList.toggle("o-go-dead", !ok);
        if (!ok) el.title = `Chưa dựng màn hình ${id}`;
        else if (id !== "__home") el.title = `→ ${P.screens[id].name || id}`;
      });
    },

    toast(msg) {
      let t = document.querySelector(".o-toast");
      if (!t) { t = document.createElement("div"); t.className = "o-toast"; document.body.appendChild(t); }
      t.textContent = msg;                       // textContent: không dựng HTML từ chuỗi ngoài
      t.classList.add("show");
      clearTimeout(P._tt);
      P._tt = setTimeout(() => t.classList.remove("show"), 2600);
    },

    banner(msg) {
      const b = document.createElement("div");
      b.className = "o-proto-banner";
      b.textContent = msg;
      document.body.appendChild(b);
    },
  };

  if (window.OCAPTURE) return;                   // đang chụp PNG: không đụng gì

  if (location.protocol === "file:") {
    OU.ready(() => P.banner("Đang mở bằng file:// — điều hướng và góp ý không chạy. Mở qua serve.py để dùng đầy đủ."));
    return;
  }

  P.ready = P.load()
    .then(() => OU.ready(() => P.mark()))
    .catch(() => OU.ready(() => P.banner("Không đọc được mockup.manifest.json — điều hướng tạm tắt.")));

  document.addEventListener("click", e => {
    const el = e.target.closest("[data-go]");
    if (!el || document.body.classList.contains("o-comment-mode")) return;
    e.preventDefault();
    const id = el.getAttribute("data-go");
    const href = P.href(id);
    if (href) location.href = href;
    else P.toast(`Chưa dựng màn hình ${id}`);
  });
})();
/* _ready.js — cờ báo "đã render xong" cho trình chụp ảnh headless.
   capture chờ document.documentElement[data-ready] rồi mới screenshot => không dính khung dở. */
window.addEventListener("load", function () {
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      document.documentElement.setAttribute("data-ready", "1");
    });
  });
});
