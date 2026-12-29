window.OMockupNav = {"scopes": [{"code": "PUR", "name": "Tồn kho", "menus": [{"id": "pur-orders", "label": "Đơn mua hàng", "entry": "MU-PUR-013", "children": []}]}, {"code": "INV", "name": "Tồn kho", "menus": [{"id": "inv-operations", "label": "Hoạt động", "entry": "MU-INV-038", "children": [{"label": "Phiếu nhập kho", "go": "MU-INV-038"}, {"label": "Mã vạch > Nhận hàng", "go": "MU-INV-039"}, {"label": "Mã vạch > Cất hàng", "go": "MU-INV-043"}, {"label": "Phiếu kiểm tra QC", "go": "MU-INV-042"}, {"label": "Phiếu nhập thành phẩm", "go": "MU-INV-047"}, {"label": "Mã vạch > Xếp pallet thành phẩm", "go": "MU-INV-048"}, {"label": "Mã vạch > Serial vỏ keg vào pallet", "go": "MU-INV-049"}, {"label": "Mã vạch > Gửi mẫu Kho QC", "go": "MU-INV-050"}, {"label": "Phiếu xuất kho bán hàng", "go": "MU-INV-055"}, {"label": "Mã vạch > Soạn hàng xuất bán", "go": "MU-INV-057"}, {"label": "Phiếu chuyển kho", "go": "MU-INV-051"}, {"label": "Mã vạch > Soạn hàng chuyển kho", "go": "MU-INV-052"}, {"label": "Mã vạch > Nhận hàng chuyển kho", "go": "MU-INV-054"}, {"label": "Phiếu nhận hàng chuyển kho", "go": "MU-INV-105"}, {"label": "Mã vạch > Đổi vị trí", "go": "MU-INV-103"}]}, {"id": "inv-products", "label": "Sản phẩm", "entry": "MU-INV-046", "children": [{"label": "Kiện hàng", "go": "MU-INV-046"}]}, {"id": "inv-reporting", "label": "Báo cáo", "entry": "MU-INV-045", "children": [{"label": "Tồn theo vị trí", "go": "MU-INV-045"}, {"label": "Tồn theo vị trí > Sau xuất bán", "go": "MU-INV-058"}, {"label": "Tồn theo vị trí > Sau chuyển kho", "go": "MU-INV-104"}]}, {"id": "inv-rental", "label": "Kho cho thuê", "entry": "MU-INV-069", "children": [{"label": "Yêu cầu nhập hàng", "go": "MU-INV-069"}, {"label": "Phiếu nhập kho > Hàng khách gửi", "go": "MU-INV-073"}, {"label": "Mã vạch > Nhận hàng khách gửi", "go": "MU-INV-074"}, {"label": "Mã vạch > Cất hàng khách gửi", "go": "MU-INV-075"}, {"label": "Tồn theo vị trí > Hàng khách gửi", "go": "MU-INV-068"}, {"label": "Yêu cầu xuất hàng", "go": "MU-INV-076"}, {"label": "Phiếu xuất kho > Hàng khách gửi", "go": "MU-INV-079"}, {"label": "Mã vạch > Soạn hàng khách gửi", "go": "MU-INV-080"}, {"label": "Mã vạch > Giao hàng khách gửi", "go": "MU-INV-081"}, {"label": "Mã vạch > Cất lại hàng khách", "go": "MU-INV-102"}]}]}], "screen_features": {"MU-PUR-013": "pur-orders", "MU-INV-038": "inv-operations", "MU-INV-098": "inv-operations", "MU-INV-039": "inv-operations", "MU-INV-046": "inv-products", "MU-INV-042": "inv-operations", "MU-INV-043": "inv-operations", "MU-INV-044": "inv-operations", "MU-INV-045": "inv-reporting", "MU-INV-047": "inv-operations", "MU-INV-099": "inv-operations", "MU-INV-048": "inv-operations", "MU-INV-049": "inv-operations", "MU-INV-096": "inv-operations", "MU-INV-097": "inv-operations", "MU-INV-050": "inv-operations", "MU-INV-055": "inv-operations", "MU-INV-056": "inv-operations", "MU-INV-057": "inv-operations", "MU-INV-058": "inv-operations", "MU-INV-051": "inv-operations", "MU-INV-053": "inv-operations", "MU-INV-052": "inv-operations", "MU-INV-054": "inv-operations", "MU-INV-105": "inv-operations", "MU-INV-104": "inv-operations", "MU-INV-103": "inv-operations", "MU-INV-069": "inv-rental", "MU-INV-070": "inv-rental", "MU-INV-071": "inv-rental", "MU-INV-072": "inv-rental", "MU-INV-073": "inv-rental", "MU-INV-074": "inv-rental", "MU-INV-075": "inv-rental", "MU-INV-068": "inv-rental", "MU-INV-100": "inv-rental", "MU-INV-076": "inv-rental", "MU-INV-077": "inv-rental", "MU-INV-078": "inv-rental", "MU-INV-079": "inv-rental", "MU-INV-080": "inv-rental", "MU-INV-083": "inv-rental", "MU-INV-081": "inv-rental", "MU-INV-101": "inv-rental", "MU-INV-082": "inv-rental", "MU-INV-102": "inv-rental"}};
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
/* o-cat-hang — bước để pallet vào vị trí, dùng chung cho mọi màn máy quét (DienDT 29/12/2026):
   chọn khu vực trước. Giá kệ: quét pallet → quét vị trí, mỗi vị trí một pallet. Mặt sàn, khu hàng lỗi: quét vị trí → quét lần lượt các pallet.
   const CK = CatKhu({...}); CK.khoi(s) khi vào bước này; rồi gọi CK.man, CK.chan, CK.oquet, CK.viec, CK.nhom, CK.them, CK.quet, CK.bam (trả về true nếu đã xử lý).
     khu(s)          [{k:"ke"|"san"|"loi", ten, chan}]: khu chọn được; chan: lý do không dùng được. Chỉ còn một khu thì máy tự chọn
     ds(s)           pallet cần cất [{ma, ...}];  o: tên trường ghi vị trí;  ct(s, x) HTML mô tả pallet
     cam             1: chỉ một pallet, đã quét và đang trên xe nâng nên giá kệ không phải quét lại pallet
     loai(ma)        khu của mã vị trí;  loi(s, ma, [mã pallet]) câu báo lỗi vị trí;  loiPl(s, x, khu) câu báo lỗi pallet;  la(ma) câu báo pallet lạ
     goi(s, khu, x)  vị trí gợi ý;  nut(s, khu) [[mã, mô tả, chữ trên nút]] nút chọn nhanh vị trí
     dat(s, x, ma)   ghi vị trí, trả về câu báo;  xong(s) khi đã cất hết */
(function () {
  const HINH = {
    ke: `<svg viewBox="0 0 64 48" aria-hidden="true"><path d="M4 2v44M23 2v44M42 2v44M61 2v44M4 16h57M4 31h57M4 45h57" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M8 7h11v8H8zM46 7h11v8H46zM27 22h11v8H27zM8 36h11v8H8z" fill="currentColor"/></svg>`,
    san: `<svg viewBox="0 0 64 48" aria-hidden="true"><path d="M3 9h58v36H3z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="6 4"/><path d="M9 15h13v11H9zM26 15h13v11H26zM43 15h13v11H43zM9 30h13v11H9zM26 30h13v11H26z" fill="currentColor"/></svg>` };
  const TEN = { ke: "Giá kệ", san: "Mặt sàn", loi: "Khu hàng lỗi" };
  window.CatKhu = o => {
    const K = o.o, san = s => s.c.khu && s.c.khu !== "ke", dung = s => o.khu(s).filter(k => !k.chan), con = s => o.ds(s).filter(x => !x[K]), tim = (s, ma) => o.ds(s).find(x => x.ma === ma), dang = s => o.cam ? o.ds(s)[0] : tim(s, s.c.ma), ten = k => k.ten || TEN[k.k];
    const goi = (s, x) => (o.goi && s.c.khu && o.goi(s, s.c.khu, x || dang(s) || con(s)[0])) || "", tenKhu = s => ten(o.khu(s).find(k => k.k === s.c.khu)), duocDoi = s => dung(s).length > 1;
    const CK = {
      khoi(s) { s.c = { khu: "", vt: "", ma: "" }; const d = dung(s); if (d.length === 1) s.c.khu = d[0].k; },
      buoc: s => san(s) ? ["Khu vực", "Vị trí", "Pallet"] : ["Khu vực", "Pallet", "Vị trí"], den: s => !s.c.khu ? 0 : san(s) ? s.c.vt ? 2 : 1 : dang(s) ? 2 : 1,
      oquet: s => !s.c.khu ? null : san(s) ? s.c.vt ? { nhan: o.cam ? "Quét pallet để xác nhận" : `Quét từng pallet để vào ${s.c.vt}`, goi: o.cam ? dang(s).ma : "P0..." } : { nhan: `Quét vị trí ${tenKhu(s).toLowerCase()}`, goi: goi(s) || "Mã vị trí" } : dang(s) ? { nhan: "Quét vị trí giá kệ", goi: goi(s) || "Mã vị trí" } : { nhan: "Quét mã pallet", goi: "P0..." },
      man(s) {
        const c = s.c, n = o.ds(s).length, ds = con(s), x = dang(s), dau = o.cam ? `<div class="mq-the dang"><h4>Pallet ${x.ma}</h4>${o.ct(s, x)}</div>` : `<p class="mq-dem">Đã cất <b>${n - ds.length} / ${n}</b> pallet</p>`;
        if (!c.khu) { const g = o.goiKhu && o.goiKhu(s); return `${dau}<p class="mq-dem"><b>Để vào khu vực nào?</b></p>` + o.khu(s).map(k => `<button class="mq-khu" data-bam="khu:${k.k}" ${k.chan ? "disabled" : ""}>${HINH[k.k] || HINH.san}<span><b>${ten(k)}${g === k.k ? `<em>Gợi ý</em>` : ""}</b>${k.chan ? k.chan : k.k === "ke" ? "Mỗi vị trí một pallet.<br>" + (o.cam ? "Quét vị trí." : "Quét pallet, rồi quét vị trí.") : "Một vị trí nhiều pallet.<br>Quét vị trí, rồi quét pallet."}</span></button>`).join(""); }
        const chan = o.khu(s).filter(k => k.chan).map(k => `<p class="mq-dem">${k.chan}.</p>`).join(""), loi = c.khu === "loi" ? " hong" : "", g = goi(s), den = san(s) ? c.vt : "";
        const tren = san(s) ? den ? `<div class="mq-dich${loi}">${tenKhu(s)}, đang ở vị trí<b>${den}</b>${o.cam ? `Hạ pallet, quét lại ${x.ma}` : "Quét từng pallet để vào đây"}</div>` : `<div class="mq-dich${loi}">${tenKhu(s)}, đưa tới vị trí<b>${g || "..."}</b>Quét mã vị trí trước</div>` : x ? `<div class="mq-dich">Đưa pallet ${x.ma} tới giá kệ<b>${g || "..."}</b>Mỗi vị trí một pallet</div>` : `<div class="mq-dich nho">Giá kệ<b>Quét pallet</b>Mỗi lần cất một pallet</div>`;
        const nut = o.nut && !den ? o.nut(s, c.khu).map(([v, mo, chu]) => `<div class="mq-the"><h4>${v}</h4><p>${mo}</p><button class="nho" data-bam="vt:${v}">${chu || "Cất vào đây"}</button></div>`).join("") : "";
        if (o.cam) return tren + chan + (den ? `<div class="mq-the dang"><h4>Pallet ${x.ma}</h4>${o.ct(s, x)}<button class="nho" data-bam="pl:${x.ma}">Xác nhận pallet này</button></div>` : dau + nut);
        return tren + chan + dau + [...ds, ...o.ds(s).filter(p => p[K])].map(p => p[K] ? `<div class="mq-the ${c.khu === "loi" ? "hong" : "du"}"><h4>${p.ma}</h4>${o.ct(s, p)}<div class="sl">Vị trí<b>${p[K]}</b></div><button class="nho" data-bam="ra:${p.ma}">Đổi vị trí</button></div>`
          : `<div class="mq-the ${p.ma === c.ma ? "dang" : ""}"><h4>${p.ma}</h4>${o.ct(s, p)}${p.ma === c.ma || san(s) && !den ? "" : `<button class="nho" data-bam="pl:${p.ma}">${den ? "Để vào " + den : "Chọn pallet này"}</button>`}</div>`).join("");
      },
      chan(s) { const c = s.c; return !c.khu ? "" : (san(s) && c.vt ? `<button data-bam="vtkhac">Vị trí khác</button>` : c.ma && !o.cam ? `<button data-bam="bo">Bỏ chọn pallet</button>` : "") + (duocDoi(s) ? `<button data-bam="doikhu">Đổi khu vực</button>` : ""); },
      viec(s) { const c = s.c; return !c.khu ? "<b>Chọn khu vực</b>Giá kệ: mỗi vị trí một pallet, quét pallet rồi quét vị trí. Mặt sàn: một vị trí nhiều pallet, quét vị trí rồi quét pallet." : san(s) ? c.vt ? o.cam ? "<b>Quét lại pallet</b>Để máy ghi đúng pallet vào vị trí vừa quét." : `<b>Quét từng pallet</b>Pallet nào quét xong thì ghi ngay vào ${c.vt}. Hết chỗ thì quét vị trí mặt sàn khác.` : `<b>Quét vị trí trước</b>${tenKhu(s)}: một vị trí để được nhiều pallet.` : dang(s) ? "<b>Quét vị trí giá kệ</b>Phải là vị trí trống." : "<b>Quét pallet trước</b>Giá kệ cất lần lượt từng pallet."; },
      nhom: s => !s.c.khu ? [] : CK.oquet(s) && (san(s) ? !s.c.vt : dang(s)) ? ["vitri"] : ["pallet"], them: () => ["pallet", "vitri"],
      tem: (s, ds) => ds.map(t => ({ ...t, nghi: t.nghi || !t.sai && !!s.c && !!s.c.khu && o.loai(t.ma) !== s.c.khu })),
      quet(s, ma, m) {
        const c = s.c, x = tim(s, ma), lv = o.loai(ma), k = o.khu(s).find(q => q.k === lv);
        if (!c.khu) return m.loi("Chọn khu vực trước: " + dung(s).map(q => ten(q).toLowerCase()).join(" hay "));
        if (x) {
          if (x[K]) return m.loi("Pallet này đã cất ở " + x[K]); const e = o.loiPl && o.loiPl(s, x, c.khu); if (e) return m.loi(e);
          if (san(s)) return c.vt ? CK.ghi(s, x, c.vt, m) : m.loi(`${tenKhu(s)}: quét vị trí trước, rồi quét pallet`);
          if (o.cam) return m.ok(`Đang cất pallet ${ma}, quét vị trí`); if (c.ma && c.ma !== ma) return m.loi(`Cất xong pallet ${c.ma} đã. Giá kệ mỗi vị trí một pallet`);
          c.ma = ma; return m.ok(`Pallet ${ma}, quét vị trí giá kệ`);
        }
        if (/^P\d/.test(ma)) return m.loi(o.la ? o.la(ma) : o.cam ? `Đang cất pallet ${dang(s).ma}, không phải ${ma}` : `Pallet ${ma} không thuộc phiếu này`);
        if (k && k.chan) return m.loi(k.chan); if (k && lv !== c.khu) return m.loi(`${ma} là ${ten(k).toLowerCase()}. Đang chọn ${tenKhu(s).toLowerCase()}, muốn đổi thì bấm Đổi khu vực`);
        const p = dang(s); if (!san(s) && !p) return m.loi("Giá kệ: quét pallet trước, rồi quét vị trí");
        const e = o.loi(s, ma, p ? [p.ma] : []); if (e) return m.loi(e);
        if (san(s)) { c.vt = ma; return m.ok(`Vị trí ${ma}, quét pallet`); }
        CK.ghi(s, p, ma, m);
      },
      ghi(s, x, ma, m) { s.c.ma = ""; const t = o.dat ? o.dat(s, x, ma) : (x[K] = ma, `Đã cất ${x.ma} vào ${ma}`); if (!o.cam) { if (!con(s).length) o.xong(s); else if (o.khu(s).find(k => k.k === s.c.khu).chan) CK.khoi(s); /* phần còn lại không để được ở khu này */ } m.ok(t); },
      bam(s, v, g, m) {
        const c = s.c; if (!c) return false;
        if (v === "khu") { c.khu = g; m.ok(ten(o.khu(s).find(k => k.k === g))); } else if (v === "doikhu") Object.assign(c, { khu: "", vt: "", ma: "" }); else if (v === "vtkhac") c.vt = ""; else if (v === "bo") c.ma = ""; else if (v === "pl" || v === "vt") CK.quet(s, g, m);
        else if (v === "ra") { const x = tim(s, g); x[K] = ""; m.ok(`Đã bỏ vị trí của ${g}, cất lại`); }
        else if (v === "lui") { if (c.ma) c.ma = ""; else if (c.vt) c.vt = ""; else if (c.khu && duocDoi(s)) c.khu = ""; else return false; } else return false;
        return true;
      }
    };
    return CK;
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
   Chưa quét gì thì trả về bộ dữ liệu mẫu. DL.n01(), DL.n09() đọc; DL.ghi(khóa, phần đổi) ghi. */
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
    vt01(co = {}, goi = "") { return [...[0, 1, 2, 3].map(i => [DL.o(i), "Giá kệ", "Trống"]), ["G02", "Mặt sàn", "Trống"], ["KHY04", "Khu hàng lỗi", "Phiếu QC không đạt"]].map(([ma, ten, mo]) =>
      ({ ma, ten, mo: co[ma] ? "Đang có " + co[ma].join(", ") : ma === goi ? "Hệ thống gợi ý" : mo })); },
    vt09(goi = "") { return ["KSX-G01", "KSX-G02", "KSX-H01"].map(o => ({ ma: o, ten: "Mặt sàn", mo: o === goi ? "Pallet đang ở đây" : "Kho sản xuất" })); },
    // Số lô, HSD admin kho khai trên phiếu nhập theo chứng từ của nhà cung cấp
    lo01: () => doc("inv01").lo || [{ sp: 0, lo: "ML2611A", hsd: "30/11/2027", ct: 2000 }, { sp: 0, lo: "ML2611B", hsd: "15/12/2027", ct: 1000 }, { sp: 1, lo: "HB2610C", hsd: "31/10/2028", ct: 200 }],
    // Nhập nhiều lần: lần 1 là KHY/IN/00012, phần còn lại sang 00013, 00014. truoc: pallet của các phiếu đã đóng lệnh
    lan01: () => doc("inv01").lan || 1, so01: n => "KHY/IN/000" + (11 + (n || DL.lan01())), dat01: i => (doc("inv01").dat || SP.map(p => p.dat))[i], cu01: () => doc("inv01").truoc || [],
    tiep01() {
      const n = DL.n01(), dat = SP.map((p, i) => (n.thieu.find(t => t.ma === p.ma) || { thieu: 0 }).thieu), lo = DL.lo01().map(q => ({ ...q, ct: q.ct - n.nhan.filter(z => z.sp === q.sp && z.lo === q.lo).reduce((a, z) => a + z.sl, 0) })).filter(q => q.ct > 0 && dat[q.sp]);
      dat.forEach((d, sp) => { if (d && !lo.some(q => q.sp === sp)) lo.push({ sp, lo: "", hsd: "", ct: d }); }); const truoc = [...DL.cu01(), ...n.kien.map(p => ({ p, vt: n.cat[p.ma], dat: DL.dat() }))], lan = DL.lan01() + 1;
      DL.xoa("inv01"); ghi("inv01", { lan, dat, lo, truoc });
    },
    // Phiếu lần sau: thay số phiếu ghi sẵn trên màn hình
    doiSo() { if (DL.lan01() < 2) return; const c = "KHY/IN/00012", m = DL.so01(); document.querySelectorAll("o-screen *").forEach(x => { [...x.attributes].forEach(a => { if (a.value.includes(c)) a.value = a.value.split(c).join(m); }); [...x.childNodes].forEach(t => { if (t.nodeType === 3 && t.data.includes(c)) t.data = t.data.split(c).join(m); }); }); },
    dong(n) { return { ten: SP[n.sp].ten, sp: SP[n.sp].ma, lo: n.lo, hsd: n.hsd, dv: "kg" }; },
    n01() {
      const s = doc("inv01"), cu = DL.cu01(), nhan = s.nhan || (s.lan > 1 ? DL.lo01().map(q => ({ sp: q.sp, lo: q.lo, hsd: q.hsd, sl: q.ct })) : 0) || [{ sp: 0, lo: "ML2611A", hsd: "30/11/2027", sl: 2000 }, { sp: 0, lo: "ML2611B", hsd: "15/12/2027", sl: 1000 }, { sp: 1, lo: "HB2610C", hsd: "31/10/2028", sl: 180 }];
      const tu = []; nhan.forEach(n => { for (let c = n.sl; c > 0; c -= 1000) if (c <= 200 && tu.length) tu[tu.length - 1].h.push({ ...DL.dong(n), sl: c }); else tu.push({ ma: DL.kien(cu.length + tu.length), phieu: DL.so01(), h: [{ ...DL.dong(n), sl: Math.min(1000, c) }] }); });
      const kien = s.du ? s.kien : tu, cat = s.cat || {}; let k = new Set(cu.map(x => x.vt)).size;
      if (!s.cat) kien.forEach(p => { cat[p.ma] = DL.dat() ? k < 4 ? DL.o(k++) : "G02" : "KHY04"; });
      const thieu = SP.map((p, i) => ({ ...p, dat: DL.dat01(i), thieu: DL.dat01(i) - nhan.filter(n => n.sp === i).reduce((a, n) => a + n.sl, 0) })).filter(p => p.thieu > 0);
      return { nhan, kien, cat, thieu, xem: s.xem };
    },
    // INV.09 nhập nhiều lần. dat: số keg lô sản xuất trên phiếu; truoc: pallet của các lần đã đóng lệnh
    doc09: () => doc("inv09"), lan09: () => doc("inv09").lan || 1, so09: n => "KSX/IN/000" + ((n = n || DL.lan09()) > 1 ? 41 + n : 41), sx09: () => doc("inv09").dat || 12, cong09: k => k.reduce((a, p) => a + DL.cua(p), 0),
    truoc09: () => (doc("inv09").truoc || []).reduce((a, k) => a + DL.cong09(k), 0), dau09: () => DL.cong09((doc("inv09").truoc || [])[0] || DL.n09().kien), con09: () => DL.sx09() - DL.cong09(DL.n09().kien),
    tong09: () => DL.cong09(DL.n09().kien) + (DL.lan09() > 1 ? 0 : 2), yc09: () => DL.sx09() + (DL.lan09() > 1 ? 0 : 2), cu09: () => Object.values((doc("inv09").truoc || []).flat().reduce((g, p) => ({ ...g, [p.ma]: p }), {})),
    tiep09() { const s = doc("inv09"), v = { lan: DL.lan09() + 1, dat: DL.con09(), truoc: [...(s.truoc || []), DL.n09().kien] }; DL.xoa("inv09"); ghi("inv09", v); },
    doi09() { const c = "KSX/IN/00041", m = DL.so09(), n = DL.tong09() + " keg"; document.querySelectorAll("o-screen *").forEach(x => { [...x.attributes].forEach(a => { if (a.value.includes(c)) a.value = a.value.split(c).join(m); }); [...x.childNodes].forEach(t => { if (t.nodeType === 3 && t.data.includes(c)) t.data = t.data.split(c).join(m); }); }); document.querySelectorAll('o-field[label="Số lượng nhập"]').forEach(x => { x.textContent = n; }); },
    n09() {
      const s = doc("inv09"); return { kien: s.kien || (s.lan > 1 ? [{ ma: "P04154", vt: "KSX-G02", moi: s.dat, h: [{ ten: BIA, lo: L9 + "-SX", hsd: "27/06/2027", sl: s.dat, dv: "keg" }] }] : 0) || [{ ma: "P04153", vt: "KSX-G02", h: [{ ten: BIA, lo: L9 + "-SX", hsd: "27/06/2027", sl: 8, dv: "keg" }] },
        { ma: "P04148", vt: "KSX-G01", h: [{ ten: "Bia đen mẫu keg 30L", lo: "11100000903-281226-260627-SX", hsd: "26/06/2027", sl: 4, dv: "keg" }, { ten: BIA, lo: L9 + "-SX", hsd: "27/06/2027", sl: 4, dv: "keg" }] }] };
    },
    cua(p) { return p.moi != null ? p.moi : p.h.filter(x => x.lo === L9 + "-SX").reduce((a, x) => a + x.sl, 0); },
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
/* o-kho-thue — dữ liệu và thao tác dùng chung cho các màn kho cho thuê INV.12, INV.13 (nhớ trong tab trình duyệt).
   Chưa thao tác gì thì trả về bộ dữ liệu mẫu. KT.n12(), KT.n13() đọc; KT.ghi("t12"|"t13", phần đổi) ghi; KT.xoa(khóa) làm lại luồng.
   KT.phi() vẽ bảng phí sửa được; KT.bang(), KT.dat(), KT.tt(), KT.nut(), KT.viec(), KT.hoi() vẽ lại phần của form. */
(function () {
  const e = t => OU.esc(t), $ = q => document.querySelector(q);
  const so = n => Number(n).toLocaleString("vi-VN", { maximumFractionDigits: 3 }), doi = t => Number(String(t).trim().replace(/\./g, "").replace(",", ".") || NaN);
  const doc = k => { try { return JSON.parse(sessionStorage.getItem("demo-" + k)) || {}; } catch (x) { return {}; } };
  const SP = { "KA-NC500": { mv: "2900001500011", ten: "Nước cam chai 500 ml, thùng 24", kg: 12.5, pl: 100 }, "KA-BQ200": { mv: "2900001200028", ten: "Bánh quy bơ hộp 200 g, thùng 20", kg: 5, pl: 120 } };
  const NC = "KA-NC500", BQ = "KA-BQ200", h = (sp, lo, hsd, sl, tt = "Good", hold = 0) => ({ sp, lo, hsd, sl, tt, hold });
  // Pallet khách A đang có trước khi nhập, xếp theo ngày nhập (thứ tự FIFO)
  const TON = () => [
    { ma: "P04140", vt: "A05-12-4", h: [h(NC, "NC2601D", "15/01/2027", 50, "NearExp")] },
    { ma: "P04137", vt: "A05-12-1", h: [h(BQ, "BQ2609C", "20/09/2027", 80, "Good", 1)] },
    { ma: "P04134", vt: "A05-11-1", h: [h(NC, "NC2610A", "26/10/2027", 100)] },
    { ma: "P04135", vt: "A05-11-2", h: [h(NC, "NC2610A", "26/10/2027", 88), h(NC, "NC2610A-HONG", "26/10/2027", 12, "Damage")] },
    { ma: "P04138", vt: "A05-12-2", h: [h(BQ, "BQ2610A", "15/10/2027", 25)] },
    { ma: "P04136", vt: "A05-11-3", h: [h(NC, "NC2610B", "30/10/2027", 100)] },
    { ma: "P04139", vt: "A05-12-7", h: [h(BQ, "BQ2610A", "15/10/2027", 120)] }];
  const YC = [{ sp: NC, sl: 200, lo: "NC2611A", hsd: "26/11/2027" }, { sp: NC, sl: 100, lo: "NC2612B", hsd: "10/12/2027" }, { sp: BQ, sl: 120, lo: "BQ2611C", hsd: "20/11/2027" }];
  // [tên, đơn vị, đơn giá, nguồn đơn giá]
  const PHI = { NK01: ["Nhập hàng từ 4 tấn", "tấn", 45000, "Hợp đồng"], NK02: ["Nhập hàng dưới 4 tấn", "lô", 350000, "Hợp đồng"], NK03: ["Phụ thu gấp, nhập dưới 4 tấn", "lô", 70000, "Hợp đồng"], NK04: ["Phụ thu ngoài giờ, nhập dưới 4 tấn", "lô", 70000, "Hợp đồng"],
    BX01: ["Bốc xếp hàng nhập", "tấn", 28000, "Hợp đồng"], XK01: ["Xuất hàng từ 0,5 tấn", "tấn", 45000, "Hợp đồng"], XK02: ["Xuất hàng dưới 0,5 tấn", "đơn", 50000, "Hợp đồng"], XK03: ["Phụ thu gấp, xuất dưới 0,5 tấn", "đơn", 10000, "Hợp đồng"],
    XK04: ["Phụ thu ngoài giờ, xuất dưới 0,5 tấn", "đơn", 10000, "Hợp đồng"], XK05: ["Phụ thu gấp, xuất từ 0,5 tấn", "tấn", 9000, "Hợp đồng"], QM01: ["Quấn màng", "pallet", 15000, "Hợp đồng"], DT01: ["Dán tem", "nhãn", 300, "Danh mục"], NL01: ["Nhập lại hàng do khách hủy", "lần", 50000, "Danh mục"] };
  const ban = x => ({ Good: "success", NearExp: "warning", Damage: "danger", Expired: "danger", Pending: "muted" })[x];
  const KT = window.KT = {
    SP, PHI, YC, e, so, doi, s: doc, ban, ton0: TON,
    ghi(k, v) { try { sessionStorage.setItem("demo-" + k, JSON.stringify({ ...doc(k), ...v })); } catch (x) { /* trình duyệt chặn bộ nhớ */ } },
    xoa(k) { try { sessionStorage.removeItem("demo-" + k); } catch (x) { /* bỏ qua */ } },
    go(id) { OPROTO.ready.then(() => { location.href = OPROTO.href(id); }); },
    ten: sp => `[${sp}] ${SP[sp] ? SP[sp].ten : ""}`, tan: ds => Math.round(ds.reduce((a, x) => a + x.sl * SP[x.sp].kg, 0)) / 1000, tong: ds => ds.reduce((a, x) => a + x.sl, 0),
    // Barcode vị trí ở khu cho thuê
    VT: { "A05-11-1": "", "A05-11-2": "", "A05-11-3": "", "A05-12-1": "", "A05-12-2": "", "A05-12-4": "", "A05-12-7": "", "A05-13-1": "", "A05-13-2": "", "A05-13-3": "", "A05-14-1": "", "A05-14-2": "", H01: "", "A06-11-1": "Cấp cho khách B", KHY04: "Khu hàng lỗi của kho" },
    vt(ds, co = {}, goi = "") { return ds.map(ma => ({ ma, ten: ma === "H01" ? "Mặt sàn" : ma === "KHY04" ? "Khu hàng lỗi" : "Giá kệ", mo: KT.VT[ma] || (co[ma] ? "Đang có " + co[ma].join(", ") : ma === goi ? "Hệ thống gợi ý" : "Trống, của khách A"), sai: !!KT.VT[ma] })); },
    // Giá kệ: mỗi vị trí một pallet. Mặt sàn: một vị trí nhiều pallet
    loiVt(ma, co = {}, pl = []) { const khac = (co[ma] || []).filter(p => !pl.includes(p)); return !(ma in KT.VT) ? "Không có vị trí " + ma : ma === "KHY04" ? "Hàng của khách không để ở khu hàng lỗi. Cất vào ô của khách A" : KT.VT[ma] ? `Vị trí ${ma} thuộc khách B` : ma === "H01" ? "" : khac.length ? `Vị trí ${ma} đã có pallet ${khac[0]}. Giá kệ mỗi vị trí chỉ để một pallet` : pl.length > 1 ? "Giá kệ chỉ cất từng pallet. Bỏ chọn bớt, hoặc cất ở mặt sàn" : ""; },
    cach: l => l.le ? l.tron ? "Pallet lẻ, lấy hết" : "Pallet lẻ, lấy một phần" : l.tron ? "Pallet tròn, lấy hết" : "Pallet tròn, mở lấy lẻ",
    hanMuc(ds) { const p = ds.reduce((a, x) => a + Math.ceil(x.sl / SP[x.sp].pl), 0), kg = KT.tan(ds) * 1000, d = (hm, co, them) => ({ hm, co, them, sau: co + them, vuot: Math.max(0, co + them - hm) });
      return { pl: d(10, TON().length, p), kg: d(12000, KT.tan(TON().flatMap(x => x.h)) * 1000, kg) }; },
    // Nhập, xuất nhiều lần. dong: yêu cầu của khách; pdong: số trên phiếu kho lần này; truoc: các lần đã đóng lệnh
    lan: k => doc(k).lan || 1, so12: n => "KHY/IN/000" + (17 + (n || KT.lan("t12"))), so13: n => "KHY/OUT/000" + (31 + (n || KT.lan("t13"))),
    cho(k) { const s = doc(k); return s.lan > 1 && !s.xong; },
    ap12(t, l) { t.forEach(p => p.h.forEach(x => { x.moi = 0; })); l.kien.forEach(p => { const cu = t.find(x => x.ma === p.ma), m = p.h.map(x => ({ ...x, moi: 1 })); if (cu) { m.forEach(x => { const c = cu.h.find(y => y.sp === x.sp && y.lo === x.lo && y.tt === x.tt); if (c) { c.sl += x.sl; c.moi = 1; } else cu.h.push(x); }); cu.vt = l.cat[p.ma]; } else t.push({ ma: p.ma, vt: l.cat[p.ma], h: m }); }); return t; },
    ap13(t, l) { t.forEach(p => { if (l.doi[p.ma]) p.vt = l.doi[p.ma]; }); l.lay.forEach(z => { const p = t.find(x => x.ma === z.ma), x = p && p.h.find(y => y.lo === z.lo); if (x && z.da) { x.sl -= z.da; x.moi = 1; } }); t.forEach(p => { p.h = p.h.filter(x => x.sl > 0); }); return t.filter(p => p.h.length); },
    base12: () => (doc("t12").truoc || []).reduce((t, l) => KT.ap12(t, l), TON()),
    ton13() { const t = KT.ton(1); t.forEach(p => p.h.forEach(x => { x.moi = 0; })); return (doc("t13").truoc || []).reduce((a, l) => KT.ap13(a, l), t); },
    tiep(k) {
      const s = doc(k), n = k === "t12" ? KT.n12() : KT.n13(), con = k === "t12" ? KT.con12(n) : KT.con13(n).reduce((g, l) => { const i = n.pdong.findIndex(d => d.sp === l.sp && (!d.lo || d.lo === l.lo)), c = g.find(d => d.i === i); if (c) c.sl += l.sl; else g.push({ ...n.pdong[i], sl: l.sl, i }); return g; }, []);
      KT.xoa(k); KT.ghi(k, { dong: n.dong, phi: n.phi, gio1: s.gio1, gio2: s.gio2, gui: 1, duyet: 1, lan: (s.lan || 1) + 1, pdong: con, truoc: [...(s.truoc || []), k === "t12" ? { nhan: n.nhan, kien: n.kien, cat: n.cat } : { lay: n.lay, doi: n.doi }] });
    },
    // Phiếu lần sau: thay số phiếu ghi sẵn trên màn hình
    doiSo(k) { if (KT.lan(k) < 2) return; const c = k === "t12" ? KT.so12(1) : KT.so13(1), m = k === "t12" ? KT.so12() : KT.so13(); document.querySelectorAll("o-screen *").forEach(x => { [...x.attributes].forEach(a => { if (a.value.includes(c)) a.value = a.value.split(c).join(m); }); [...x.childNodes].forEach(t => { if (t.nodeType === 3 && t.data.includes(c)) t.data = t.data.split(c).join(m); }); }); },
    n12() {
      const s = doc("t12"), dong = s.dong && s.dong.length ? s.dong : YC, pdong = s.pdong || dong, truoc = s.truoc || [], B = KT.base12(), dung = B.map(p => p.vt), so4 = 4161 + truoc.flatMap(l => l.kien).filter(p => !p.cu).length;
      const nhan = s.nhan || (s.lan > 1 ? pdong.map(x => ({ ...x, tt: "Good" })) : 0) || dong.flatMap(x => { const g = { ...x, tt: "Good" }; if (x.lo === "NC2611A") return [{ ...g, sl: x.sl - 4 }, { ...g, sl: 4, lo: x.lo + "-HONG", tt: "Damage" }]; return x.lo === "BQ2611C" ? [{ ...g, sl: x.sl - 4 }] : [g]; });
      let kien = s.kien;
      if (!kien) { kien = []; nhan.forEach(n => { const goc = kien.filter(p => p.h.some(x => x.lo + "-HONG" === n.lo)).pop(); if (goc) return goc.h.push({ ...n }); for (let c = n.sl; c > 0; c -= SP[n.sp].pl) kien.push({ ma: "P0" + (so4 + kien.length), h: [{ ...n, sl: Math.min(c, SP[n.sp].pl) }] }); }); }
      const o = [...["A05-13-1", "A05-13-2", "A05-13-3"].filter(v => !dung.includes(v)), "H01"]; let i = 0; const cat = s.cat || Object.fromEntries(kien.map(p => [p.ma, p.cu ? B.find(x => x.ma === p.ma).vt : o[Math.min(i++, o.length - 1)]]));
      return { ...s, dong, pdong, nhan, kien, cat, tat: [...truoc.flatMap(l => l.nhan), ...(KT.cho("t12") ? [] : nhan)], phi: s.phi || KT.phi12(dong) };
    },
    // Phần chưa nhập, chưa xuất: nằm ở phiếu mới hệ thống tạo khi thủ kho xác nhận
    con12: n => n.pdong.map(d => ({ ...d, sl: d.sl - KT.tong(n.nhan.filter(x => x.sp === d.sp && x.lo.replace("-HONG", "") === d.lo)) })).filter(d => d.sl > 0),
    con13: n => n.giu.map(l => ({ ...l, sl: l.sl - ((n.lay.find(z => z.ma === l.ma && z.lo === l.lo) || {}).da || 0) })).filter(l => l.sl > 0),
    phi12: ds => { const t = KT.tan(ds); return [t >= 4 ? { ma: "NK01", sl: t } : { ma: "NK02", sl: 1 }, { ma: "BX01", sl: t }]; },
    trang12() { const s = doc("t12"); return s.huy ? "Đã hủy" : s.chot ? "Hoàn tất" : s.duyet === 1 || s.tao ? "Đang thực hiện" : s.gui ? "Chờ duyệt" : "Nháp"; },
    // Tồn của khách A: 0 trước khi nhập, 1 sau INV.12, 2 sau INV.13. doi: vị trí mới của pallet đã cất lại khi soạn hàng
    ton(k, doi) {
      if (!k) return TON();
      let t = KT.base12(); if (!KT.cho("t12")) t = KT.ap12(t, KT.n12());
      if (k > 1) { t = KT.ton13(); if (!KT.cho("t13")) return KT.ap13(t, KT.n13()); }
      if (doi) t.forEach(p => { if (doi[p.ma]) p.vt = doi[p.ma]; }); return t;
    },
    hop: (x, d) => x.sp === d.sp && !x.hold && (!d.lo || x.lo === d.lo) && (d.tt ? x.tt === d.tt : x.tt === "Good" || x.tt === "NearExp"),
    // Giữ hàng: theo lô khách chỉ định, không thì theo FIFO; trong một lô lấy pallet lẻ trước, pallet tròn sau
    giu(ds) {
      const t = KT.ton13(), r = [];
      ds.forEach(d => { let can = d.sl; const u = t.flatMap((p, i) => p.h.filter(x => KT.hop(x, d)).map(x => ({ p, x, i }))), lo = [...new Set(u.map(q => q.x.lo))];
        lo.forEach(l => u.filter(q => q.x.lo === l).sort((a, b) => a.x.sl - b.x.sl).forEach(({ p, x }) => { const n = Math.min(can, x.sl - r.filter(q => q.ma === p.ma && q.lo === l).reduce((a, q) => a + q.sl, 0)); if (n > 0) { can -= n; r.push({ ma: p.ma, vt: p.vt, sp: x.sp, lo: x.lo, hsd: x.hsd, tt: x.tt, sl: n, tron: p.h.length === 1 && n === x.sl, le: x.sl < SP[x.sp].pl }); } })); });
      return r.sort((a, b) => b.le - a.le);
    },
    n13() { const s = doc("t13"), dong = s.dong || [{ sp: BQ, sl: 40, lo: "", tt: "" }, { sp: NC, sl: 20, lo: "NC2610A", tt: "" }], pdong = s.pdong || dong, giu = KT.giu(pdong), lay = s.lay || giu.map(x => ({ ...x, da: x.sl })); return { ...s, dong, pdong, giu, lay, tat: [...(s.truoc || []).flatMap(l => l.lay), ...(KT.cho("t13") ? [] : lay)], doi: s.doi || (giu.some(x => x.ma === "P04139" && !x.tron) ? { P04139: "A05-14-1" } : {}), phi: s.phi || [{ ma: "XK02", sl: 1 }, { ma: "XK03", sl: 1 }, { ma: "XK04", sl: 1 }] }; },
    trang13() { const s = doc("t13"); return s.huy ? "Đã hủy" : s.chot ? "Hoàn tất" : s.duyet === 1 ? "Đang thực hiện" : s.gui ? "Chờ duyệt" : "Nháp"; },
    // Gấp: báo trước dưới 2 giờ. Ngoài giờ: ngoài khung 8h – 16h
    gio(a, b) { const x = new Date(a), y = new Date(b), p = Math.round((y - x) / 6e4), g = y.getHours() * 60 + y.getMinutes(); return { gap: p < 120, ngoai: g < 480 || g > 960, chu: `Báo trước ${p < 0 ? "0 phút" : `${Math.floor(p / 60)} giờ${p % 60 ? " " + p % 60 + " phút" : ""}`}` }; },

    /* ---- vẽ lại phần của form ---- */
    lai(x, gan = {}, chu) { if (!x) return; Object.entries(gan).forEach(([k, v]) => x.setAttribute(k, v)); if (chu != null) x.textContent = chu; delete x.dataset.oRendered; x._render(); if (window.OPROTO) OPROTO.mark(x); },
    dat(nhan, v, mau) { document.querySelectorAll(`o-field[label="${nhan}"]`).forEach(x => KT.lai(x, mau ? { value: v, badge: mau } : { value: v })); },
    tt(buoc, nay, nut) { const i = buoc.indexOf(nay); KT.lai($("o-statusbar"), { steps: buoc.map((b, k) => b + (k < i ? "|done" : k === i ? "|active" : "")).join(","), buttons: nut }); },
    BUOC: ["Nháp", "Chờ duyệt", "Đang thực hiện", "Hoàn tất"],
    ttYc(t, nut) { KT.tt(t === "Đã hủy" ? ["Nháp", "Chờ duyệt", "Đã hủy"] : KT.BUOC, t, nut); },
    nut(m) { document.addEventListener("click", x => { const b = x.target.closest("o-statusbar .o-btn"), f = b && m[b.textContent.trim()]; if (f) f(); else if (b && !b.dataset.go) OPROTO.toast("Nút này chưa có thao tác trong bản demo"); }); },
    viec(chu, nut = [], loi) { const x = $(".kt-viec"); x.className = "kt-viec" + (loi ? " loi" : ""); x.innerHTML = `<div>${chu}</div>${nut.map(([t, g], i) => `<button${typeof g === "string" ? ` data-go="${g}"` : ` data-v="${i}"`} class="${i || t === "Làm lại từ đầu" ? "" : "chinh"}">${t}</button>`).join("")}`; x.onclick = q => { const b = q.target.closest("[data-v]"); if (b) nut[b.dataset.v][1](); }; if (window.OPROTO) OPROTO.mark(x); },
    lamLai: k => ["Làm lại từ đầu", () => { KT.xoa(k); KT.go(k === "t12" ? "MU-INV-069" : "MU-INV-076"); }],
    bao(chu, mau = "vang") { const x = $(".kt-bao"); x.className = "kt-bao " + mau; x.innerHTML = chu; x.hidden = !chu; },
    ky(ds) { KT.lai($("o-chatter"), {}, JSON.stringify({ followers: 2, messages: ds.map(([who, when, body]) => ({ avatar: who === "Hệ thống" ? "HT" : who[0] === "G" ? "GS" : who[0] === "A" ? "AD" : who === "Tổ Sản xuất" ? "SX" : who[0] === "T" ? "TK" : "K1", who, when, body, log: true })) })); },
    // cot: "Nhãn" hoặc "Nhãn|num"; ô: chữ, hoặc {h: HTML đã an toàn}; dòng có thể là {o: [ô], c: "class"}
    bang(x, cot, dong, cuoi) {
      const n = cot.map(c => /\|num/.test(c)), o = (v, i, t = "td") => `<${t}${n[i] ? ' class="num"' : ""}>${v && v.h != null ? v.h : e(v)}</${t}>`;
      x.innerHTML = `<div class="kt-cuon"><table class="o-list-table"><tr>${cot.map((c, i) => o(c.split("|")[0], i, "th")).join("")}</tr>${dong.map(d => `<tr class="${d.c || ""}">${(d.o || d).map((v, i) => o(v, i)).join("")}</tr>`).join("") || `<tr><td colspan="${cot.length}" class="kt-trong">Chưa có dòng nào</td></tr>`}${cuoi ? `<tr class="o-list-footer">${cuoi.map((v, i) => o(v, i)).join("")}</tr>` : ""}</table></div>`;
      if (window.OPROTO) OPROTO.mark(x);
    },
    nhan: (t, m) => ({ h: `<span class="o-badge ${m}">${e(t)}</span>` }),
    o: (ten, v, i, rong = 90, ph = "") => ({ h: `<input class="kt-o" data-o="${ten}" data-i="${i}" value="${e(v)}" placeholder="${ph}" aria-label="${ph || ten}" style="width:${rong}px" autocomplete="off">` }),
    chon: (ten, v, i, ds) => ({ h: `<select class="kt-o" data-o="${ten}" data-i="${i}" aria-label="${ten}">${ds.map(([a, b]) => `<option value="${e(a)}"${a === v ? " selected" : ""}>${e(b)}</option>`).join("")}</select>` }),
    xoaDong: i => ({ h: `<button class="kt-x" data-xoa="${i}" aria-label="Xóa dòng">✕</button>` }),
    // Bảng phí. ds: [{ma, sl}]; tuy.sua; tuy.ma: mã được chọn; tuy.thuc: số tấn thực để đối chiếu; doiXong(): gọi khi có thay đổi
    phi(x, ds, tuy, doiXong) {
      const tien = p => Math.round(p.sl * PHI[p.ma][2]) || 0, lech = p => tuy.thuc != null && PHI[p.ma][1] === "tấn" && Math.abs(p.sl - tuy.thuc) > .0005;
      const ve = () => {
        KT.bang(x, ["Mã phí", "Số lượng|num", "Đơn vị", "Đơn giá (đ)|num", "Lấy đơn giá ở", "Thành tiền (đ)|num", ...(tuy.sua ? [""] : [])], ds.map((p, i) => { const f = PHI[p.ma];
          return { c: lech(p) ? "kt-lech" : "", o: [tuy.sua ? KT.chon("ma", p.ma, i, tuy.ma.map(m => [m, `${m} – ${PHI[m][0]}`])) : `${p.ma} – ${f[0]}`, tuy.sua ? KT.o("sl", so(p.sl), i, 80, "Số lượng") : so(p.sl), f[1], so(f[2]), f[3], so(tien(p)), ...(tuy.sua ? [KT.xoaDong(i)] : [])] }; }),
          ["Cộng", "", "", "", "", so(ds.reduce((a, p) => a + tien(p), 0)), ...(tuy.sua ? [""] : [])]);
        if (tuy.sua) x.insertAdjacentHTML("beforeend", `<button class="kt-them">Thêm dòng phí</button>`);
        doiXong && doiXong();
      };
      x.onchange = q => { const t = q.target; if (!t.dataset.o) return; const v = t.dataset.o === "ma" ? t.value : doi(t.value); if (t.dataset.o === "sl" && !(v > 0)) OPROTO.toast("Số lượng tính phí phải lớn hơn 0"); else ds[t.dataset.i][t.dataset.o] = v; ve(); };
      x.onclick = q => { const b = q.target.closest("[data-xoa]"); if (b) { ds.splice(b.dataset.xoa, 1); ve(); } if (q.target.closest(".kt-them")) { ds.push({ ma: tuy.ma.find(m => !ds.some(p => p.ma === m)) || tuy.ma[0], sl: 1 }); ve(); } };
      ve(); return { ve };
    },
    // Tab Phí dịch vụ của phiếu yêu cầu nhập (k = t12) hoặc xuất (k = t13)
    tabPhi(k, c) {
      const n = k === "t12" ? KT.n12() : KT.n13(), t = k === "t12" ? KT.trang12() : KT.trang13(), sua = t === "Nháp", tan = KT.tan(n.dong), s = doc(k), g = { a: s.gio1 || c.gio[0], b: s.gio2 || c.gio[1] };
      const ds = (s.phi || c.dau(n)).map(p => ({ ...p })), vn = v => v.replace(/(\d+)-(\d+)-(\d+)T(.*)/, "$3/$2/$1 $4");
      const nhac = () => {
        const r = KT.gio(g.a, g.b), nho = k === "t12" ? tan < 4 : tan < .5, m = k === "t12" ? (nho ? ["NK03", "NK04"] : []) : nho ? ["XK03", "XK04"] : ["XK05"], can = [r.gap && ["gấp", m[0]], r.ngoai && ["ngoài giờ", m[1]]].filter(Boolean);
        const ct = can.map(([ten, ma]) => !ma ? `<b>${ten}</b>: hợp đồng chưa có đơn giá phụ thu cho mức này, hỏi Kinh doanh kho` : ds.some(p => p.ma === ma) ? `<b>${ten}</b>: đã thêm ${ma}` : `<b>${ten}</b>: chưa có dòng phí ${ma}`), thieu = can.some(([, ma]) => ma && !ds.some(p => p.ma === ma));
        KT.bao(`<div class="kt-gio"><label>Giờ nhận yêu cầu<input type="datetime-local" name="a" value="${g.a}"${sua ? "" : " disabled"}></label><label>${c.nhanGio}<input type="datetime-local" name="b" value="${g.b}"${sua ? "" : " disabled"}></label><span>${r.chu}. ${ct.length ? "Phụ thu " + ct.join("; phụ thu ") + "." : "Trong giờ, không phải phụ thu."}</span></div>`, thieu ? "vang" : "xanh");
        $(".kt-bao").onchange = q => { g[q.target.name] = q.target.value || g[q.target.name]; KT.dat("Giờ nhận yêu cầu", vn(g.a)); KT.dat(c.nhanGio, vn(g.b)); nhac(); };
        if (sua) KT.viec(thieu ? `<b>Thêm dòng phụ thu</b>Hệ thống chỉ nhắc, người lập phiếu bấm Thêm dòng phí. Tổng trọng lượng của phiếu: ${so(tan)} tấn.` : `<b>Kiểm tra dòng phí rồi bấm Xác nhận</b>Tổng trọng lượng của phiếu: ${so(tan)} tấn. Thử đổi giờ ở khung bên dưới để xem hệ thống nhắc phụ thu.`, s.dong || s.phi ? [KT.lamLai(k)] : []);
        KT.ghi(k, sua ? { phi: ds, gio1: g.a, gio2: g.b } : {});
      };
      KT.ttYc(t, sua ? "Xác nhận|primary,Hủy phiếu" : ""); KT.phi($("o-lines"), ds, { sua, ma: c.ma }, nhac);
      KT.dat("Giờ nhận yêu cầu", vn(g.a)); KT.dat(c.nhanGio, vn(g.b)); KT.dat("Tổng trọng lượng", so(tan) + " tấn");
      if (!sua) KT.viec(`<b>Phiếu đang ở trạng thái ${t}</b>Muốn sửa lại từ đầu thì bấm Làm lại.`, [KT.lamLai(k)]);
    },
    // Kiểm lại phí theo số thực nhận, thực xuất rồi hoàn tất phiếu yêu cầu
    chotPhi(k, c) {
      const n = k === "t12" ? KT.n12() : KT.n13(), thuc = c.thuc(n), tan = KT.tan(thuc), s = doc(k); let xong = !!s.chot; const ds = n.phi.map(p => ({ ...p }));
      const dong = n.dong.map(d => { const t = KT.tong(thuc.filter(x => x.sp === d.sp && (!d.lo || x.lo.replace("-HONG", "") === d.lo))), hg = KT.tong(thuc.filter(x => x.lo === d.lo + "-HONG")); return [KT.ten(d.sp), d.lo || "Theo FIFO", so(d.sl), so(t), t === d.sl ? "Đủ" : `${t < d.sl ? "Thiếu" : "Thừa"} ${so(Math.abs(d.sl - t))}`, hg ? `Hỏng ${so(hg)}` : ""]; });
      KT.bang($(".kt-so"), ["Sản phẩm", "Số lô", "Yêu cầu (thùng)|num", c.cot + "|num", "Chênh lệch", "Ghi chú"], dong);
      const ve = () => {
        KT.ttYc(xong ? "Hoàn tất" : "Đang thực hiện", xong ? "In phiếu" : "Hoàn tất|primary");
        const b = KT.phi($("o-lines"), ds, { sua: !xong, ma: c.ma, thuc: tan }, () => { const l = ds.filter(p => PHI[p.ma][1] === "tấn" && Math.abs(p.sl - tan) > .0005);
          KT.dat("Tổng trọng lượng", so(tan) + " tấn");
          if (xong) return KT.viec("<b>Phiếu yêu cầu đã Hoàn tất</b>Các dòng phí chờ lên bảng kê phí của khách A ở quy trình INV.14.", [["Xem tồn của khách", "MU-INV-068"], KT.lamLai(k)]);
          KT.viec(l.length ? `<b>Sửa số lượng tính phí</b>Dòng tô vàng đang ghi khác số thực: ${so(tan)} tấn.` : "<b>Thêm phí phát sinh, rồi bấm Hoàn tất</b>Ví dụ quấn màng, dán tem. Thêm bằng nút Thêm dòng phí.", []); });
        return b;
      };
      const cho = KT.cho(k), ph = (k === "t12" ? KT.so12 : KT.so13)(KT.lan(k) + (cho ? 0 : 1)), con = cho ? n.pdong : k === "t12" ? KT.con12(n) : KT.con13(n), chot = () => { xong = true; KT.ghi(k, { phi: ds, chot: 1 }); ve(); KT.ky([["Admin kho", c.luc, "Đang thực hiện → Hoàn tất. Phí chờ lên bảng kê."], ["Hệ thống", c.luc0, c.log]]); };
      KT.nut({ "Hoàn tất": () => { const ktPhi = () => ds.some(p => PHI[p.ma][1] === "tấn" && Math.abs(p.sl - tan) > .0005) ? KT.hoi("Số tính phí khác số thực", `Có dòng phí chưa theo số thực ${so(tan)} tấn. Vẫn hoàn tất?`, [["Quay lại sửa"], ["Vẫn hoàn tất", chot]]) : chot(); con.length ? KT.hoi("Còn phiếu chưa xong", `<p>Phiếu ${ph} còn ${so(KT.tong(con))} thùng chưa ${k === "t12" ? "nhập" : "xuất"}.</p><p>Khách ${k === "t12" ? "giao" : "lấy"} tiếp thì để phiếu yêu cầu Đang thực hiện, làm xong phiếu đó rồi mới Hoàn tất. Khách không ${k === "t12" ? "giao" : "lấy"} nữa thì hủy phiếu.</p>`, [["Để làm tiếp"], ["Hủy phiếu " + ph + ", hoàn tất", ktPhi]]) : ktPhi(); } });
      const xg = KT.lan(k) - (cho ? 1 : 0), f = k === "t12" ? KT.so12 : KT.so13;
      if (xg > 1) c.log = c.log.replace(f(1), Array.from({ length: xg }, (_, i) => f(i + 1)).join(", "));
      const sm = $("o-smart"); if (sm && KT.lan(k) > 1) KT.lai(sm, {}, JSON.stringify([{ icon: "⇄", count: String(KT.lan(k)), label: k === "t12" ? "Phiếu nhập kho" : "Phiếu xuất kho", go: k === "t12" ? "MU-INV-073" : "MU-INV-079" }]));
      ve(); KT.ky([["Hệ thống", c.luc0, c.log]]);
    },
    hoi(ten, than, nut) {
      const x = document.createElement("div"); x.className = "kt-nen";
      x.innerHTML = `<div class="o-dialog" role="dialog" aria-modal="true" aria-label="${e(ten)}"><div class="o-dialog-header"><h2>${e(ten)}</h2></div><div class="o-dialog-body">${than}</div><div class="o-dialog-footer">${nut.map((b, i) => `<button class="o-btn ${i ? "o-btn-secondary" : "o-btn-primary"}" data-n="${i}">${e(b[0])}</button>`).join("")}</div></div>`;
      x.onclick = q => { const b = q.target.closest("[data-n]"); if (!b) return; const f = nut[b.dataset.n][1], v = x.querySelector("textarea"), t = v ? v.value.trim() : ""; x.remove(); if (f) f(t); };
      document.body.append(x); x.querySelector("textarea,button").focus();
    },
    // Nút xem phiếu ở trạng thái khác, đặt trong <o-raw>
    xemO(ds, i, f, nhan = "Xem phiếu ở trạng thái:") { const x = $(".in-chon"), ve = k => { x.innerHTML = `<span>${nhan}</span>` + ds.map((t, n) => `<button class="${n === k ? "on" : ""}" data-i="${n}">${t}</button>`).join(""); f(k); }; x.onclick = q => { if (q.target.dataset.i) ve(+q.target.dataset.i); }; ve(i); }
  };
})();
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
  Phiếu xuất kho bán hàng|MU-INV-055
  Cho mượn vỏ keg
  Xuất kho đặc biệt
Nội bộ & sản xuất
  Nội bộ|MU-INV-051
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
    // Phân hệ này chưa có trên dev, menu theo mục 4.1 tài liệu quy trình cho thuê kho
    "kho-cho-thue": ["Kho cho thuê", "#0f766e", `Hợp đồng
Vận hành
  Yêu cầu nhập hàng|MU-INV-069
  Yêu cầu xuất hàng|MU-INV-076
  Yêu cầu hủy hàng hỏng
  Đổi trạng thái hàng
Tính phí
  Sức chứa theo ngày
  Bảng kê phí
Báo cáo
  Tồn theo vị trí|MU-INV-068`],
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
        if (x.target.closest("o-navbar [data-chua]") && window.OPROTO) OPROTO.toast(nav.getAttribute("that") === "kho-cho-thue" ? "Mục này chưa có trong bản demo" : "Mục này có trên hệ thống, chưa có trong bản demo");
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
/* o-nhan-hang — màn máy quét nhận hàng dùng chung cho INV.01, INV.09, INV.12 (DienDT 29/12/2026):
   quét phiếu → quét mã hàng → quét pallet (mã gắn sẵn) → chọn lô đã có trên phiếu → nhập số lượng → còn hàng thì quét pallet tiếp.
   Không nhập số lô, HSD trên máy quét. Gọi NhanHang({...}) ở <script> cuối trang, cần có <o-may-quet>.
     phieu     [{ma, ten, mo, dong:[chữ]}]            phiếu mở được;  phieuSai {ma, mo}
     dong(ma)  [{sp, ten, mv, lo, hsd, dat, dv, pl, nhan, rieng}]   dòng lô trên phiếu; rieng: câu giải thích lô không xếp pallet
     hangSai   {ma, mo};  trong [mã pallet trống];  cu [{ma, mo, h:[{ten, lo, sl, dv}], loi}];  palletSai {ma, ten, mo, loi}
     hong      1: có ô số lượng hỏng;  thuc(q) {sl, hg} số thực tế khác số trên phiếu (nút điền nhanh);  chanThua(q, n) câu báo khi vượt
     vt        {ma(goi) [barcode], loi(mã), chu}: xếp xong thì quét vị trí mặt sàn, rồi quét pallet để vào đó;  vitri: câu giải thích khi chưa quét vị trí
     xong(s)   ghi dữ liệu;  sau(s) [mã màn, chữ trên nút] */
(function () {
  const so = n => Number(n).toLocaleString("vi-VN"), doi = t => Number(String(t).trim().replace(/\./g, "").replace(",", ".") || 0), tong = a => a.reduce((x, y) => x + y.sl, 0);
  window.NhanHang = c => {
    const e = t => OU.esc(t), CU = c.cu || [], con = q => q.rieng || q.het ? 0 : Math.max(0, q.dat - q.ng - q.hg), cua = (s, sp = s.sp) => s.d.filter(q => q.sp === sp), conSp = (s, sp) => cua(s, sp).reduce((a, q) => a + con(q), 0);
    const tren = (s, ma) => [...(CU.find(x => x.ma === ma) || { h: [] }).h, ...(s.k.find(k => k.ma === ma) || { h: [] }).h], sps = s => [...new Set(s.d.map(q => q.sp))], mot = (s, sp) => s.d.find(q => q.sp === sp);
    const goiPl = s => { const q = mot(s, s.sp), a = s.k.map(k => k.ma).filter(ma => tong(tren(s, ma)) < q.pl); return [c.trong.find(t => !s.k.some(k => k.ma === t)), ...a, ...CU.filter(x => !x.loi && !a.includes(x.ma) && tong(x.h) < q.pl).map(x => x.ma)].filter(Boolean); };
    const goiSl = s => { const q = s.d[s.i], cho = Math.max(0, q.pl - tong(tren(s, s.p))); return Math.min(cho || con(q), con(q)); };
    const thuc = q => { const t = c.thuc && c.thuc(q); if (!t || q.hg || q.het) return null; const sl = t.sl - q.ng, hg = t.hg || 0; return sl > 0 && sl + hg <= q.pl ? { sl, hg } : null; };
    const dv = q => q.dv, the = h => `<p>${e(h.ten)}, lô ${e(h.lo)}: <b>${so(h.sl)}</b> ${h.dv || ""}</p>`;
    const CK = c.vt && CatKhu({ o: "vt", ds: s => s.k, khu: () => [{ k: "san" }], ct: (s, k) => tren(s, k.ma).map(the).join(""), loai: ma => c.vt.loi(ma) ? "" : "san", goi: () => c.vt.ma("")[0].ma, loi: (s, ma) => c.vt.loi(ma), xong: s => { s.man = "tong"; c.xong(s); },
      dat: (s, k, ma) => { k.vt = ma; return `Đã để ${k.ma} tại ${ma}`; } });
    const dau = () => ({ man: "cho", so: "", d: [], k: [], sp: "", i: -1, p: "", f: {} });
    MayQuet({
      dau,
      ten: s => ({ cho: "Chọn phiếu", hang: s.so, pallet: "Quét pallet", lo: "Pallet " + s.p, sl: "Pallet " + s.p, vitri: "Để pallet xuống sàn", tong: "Đối chiếu" })[s.man],
      buoc: s => [["Phiếu", "Mã hàng", "Pallet", "Chọn lô", "Số lượng", ...(c.vt ? ["Vị trí"] : [])], { cho: 0, hang: 1, pallet: 2, lo: 3, sl: 4, vitri: 5, tong: c.vt ? 6 : 5 }[s.man]],
      oquet: s => ({ cho: { nhan: "Quét số phiếu, hoặc chọn ở dưới", goi: c.phieu[0].ma.replace(/\d+$/, "...") }, hang: conSp(s, s.sp) || s.d.some(con) ? { nhan: "Quét mã hàng trên bao bì", goi: "Mã hàng" } : null, pallet: { nhan: "Quét mã pallet", goi: "P0..." }, lo: { nhan: "Quét số lô, hoặc bấm chọn ở dưới", goi: "Số lô" },
        vitri: s.man === "vitri" ? CK.oquet(s) : null })[s.man] || null,
      tro: s => s.man === "sl" ? "sl" : "",
      man(s) {
        if (s.man === "cho") return c.phieu.map(p => `<div class="mq-the"><h4>${p.ma}</h4>${p.dong.map(x => `<p>${e(x)}</p>`).join("")}<button class="nho" data-bam="phieu:${p.ma}">Chọn phiếu này</button></div>`).join("");
        const q = mot(s, s.sp), l = s.d[s.i];
        if (s.man === "pallet") return `<div class="mq-the dang"><h4>${e(q.ten)}</h4><div class="sl">Còn phải xếp<b>${so(conSp(s, s.sp))} ${dv(q)}</b></div></div>` + goiPl(s).map(ma => { const h = tren(s, ma); return `<div class="mq-the"><h4>${ma}${h.length ? "" : ", pallet trống"}</h4>${h.map(the).join("")}<button class="nho" data-bam="pl:${ma}">Chọn pallet này</button></div>`; }).join("");
        if (s.man === "lo") return `<div class="mq-the"><h4>${e(q.ten)}</h4><p>Chọn lô đang xếp lên pallet ${s.p}. Số lô, HSD lấy từ phiếu.</p></div>` + s.d.map((z, i) => z.sp !== s.sp ? "" : `<div class="mq-the ${z.rieng ? "" : con(z) ? "dang" : "du"}"><h4>Lô ${e(z.lo)}</h4><p>HSD ${e(z.hsd)}${z.nhan ? ". " + e(z.nhan) : ""}</p>${z.rieng ? `<p>${e(z.rieng)}</p>` : `<div class="sl">Còn phải xếp<b>${so(con(z))} ${dv(z)}</b></div>${con(z) ? `<button class="nho" data-bam="lo:${i}">Chọn lô này</button>` : ""}`}</div>`).join("");
        if (s.man === "sl") { const f = s.f, h = tren(s, s.p); return `<div class="mq-the"><h4>${e(l.ten)}</h4><p>Lô ${e(l.lo)}, HSD ${e(l.hsd)}</p>${h.map(z => `<p>Trên pallet: ${e(z.lo)}, ${so(z.sl)} ${z.dv || ""}</p>`).join("")}<div class="sl">Còn phải xếp<b>${so(con(l))} ${dv(l)}</b></div></div>` +
          `<label class="mq-o">Số lượng ${c.hong ? "nguyên vẹn " : ""}(${dv(l)})<input name="sl" class="dang" value="${e(f.sl != null ? f.sl : so(goiSl(s)))}" inputmode="numeric" autocomplete="off"><small>Pallet đầy: ${so(l.pl)} ${dv(l)}</small></label>` +
          (c.hong ? `<label class="mq-o">Số lượng hỏng (${dv(l)})<input name="hg" value="${e(f.hg || "")}" placeholder="0" inputmode="numeric" autocomplete="off"><small>Ghi thành dòng riêng, lô thêm đuôi -HONG</small></label>` : ""); }
        if (s.man === "vitri") return CK.man(s);
        const dong = s.d.map((z, i) => z.rieng ? `<div class="mq-the"><h4>${e(z.nhan || "Để riêng")}: ${so(z.dat)} ${dv(z)}</h4><p>Lô ${e(z.lo)}</p><p>${e(z.rieng)}</p></div>` : `<div class="mq-the ${con(z) ? "" : z.ng !== z.dat ? "hong" : "du"}"><h4>${e(z.ten)}</h4><p>Lô ${e(z.lo)}, HSD ${e(z.hsd)}</p><div class="sl">Đã nhận<span><b>${so(z.ng + z.hg)}</b> / ${so(z.dat)} ${dv(z)}</span></div>${z.hg ? `<div class="lo"><span>Lô ${e(z.lo)}-HONG</span><span class="mq-nhan kdat">Damage ${so(z.hg)}</span></div>` : ""}${s.k.filter(k => k.h.some(h => h.i === i)).map(k => `<p>${k.ma}: ${so(tong(k.h.filter(h => h.i === i)))} ${dv(z)}</p>`).join("")}${s.man === "hang" && (z.ng || z.hg || z.het) ? `<button class="nho" data-bam="sua:${i}">Nhập lại</button>` : ""}</div>`).join("");
        if (s.man === "hang") return dong;
        const x = s.d.filter(z => !z.rieng).map(z => ({ z, n: z.ng + z.hg - z.dat })).filter(y => y.n || y.z.hg);
        return (x.length ? `<div class="mq-the hong"><h4>${e(c.bao || "Báo admin kho phần chênh lệch")}</h4>${x.map(({ z, n }) => `<p>Lô ${e(z.lo)}: ${[n < 0 && "thiếu " + so(-n), n > 0 && "thừa " + so(n), z.hg && "hỏng " + so(z.hg)].filter(Boolean).join(", ")} ${dv(z)}</p>`).join("")}</div>` : `<div class="mq-the du"><h4>Đủ số lượng theo phiếu</h4></div>`) + s.k.map(k => `<div class="mq-the du"><h4>${k.ma}</h4>${tren(s, k.ma).map(the).join("")}${k.vt ? `<div class="sl">Vị trí<b>${k.vt}</b></div>` : ""}</div>`).join("") + s.d.filter(z => z.rieng).map(z => `<div class="mq-the"><h4>${e(z.nhan || "Để riêng")}: ${so(z.dat)} ${dv(z)}</h4><p>${e(z.rieng)}</p></div>`).join("");
      },
      chan(s) { const g = s.man === "tong" && c.sau(s); return ({ hang: `<button class="chinh" data-bam="xong" ${s.k.length && !s.d.some(con) ? "" : "disabled"}>Nhận xong</button>`, pallet: `<button data-bam="lui">Đổi mã hàng</button><button data-bam="het">Hết hàng</button>`, lo: `<button data-bam="lui">Đổi pallet</button>`, sl: `<button data-bam="lui">Quay lại</button><button class="chinh" data-bam="luu">Ghi số lượng</button>`,
        vitri: s.man === "vitri" ? CK.chan(s) : "", tong: g ? (c.vt ? "" : `<button data-bam="lui">Sửa lại</button>`) + (g[0] ? `<button class="chinh" data-go="${g[0]}">${g[1]}</button>` : `<button class="chinh" data-bam="khac">${g[1]}</button>`) : "" })[s.man] || ""; },
      viec(s) { const l = s.d[s.i]; return ({ cho: "<b>1. Quét số phiếu</b>Quét mã vạch trên phiếu in, hoặc bấm Chọn phiếu này trên máy.", hang: s.d.some(con) ? "<b>2. Quét mã hàng</b>Quét mã trên bao bì của hàng đang xếp." : "<b>Đã nhận hết các mặt hàng</b>Bấm Nhận xong.",
        pallet: s.k.some(k => k.h.some(h => s.d[h.i].sp === s.sp)) ? "<b>Còn hàng, quét pallet tiếp</b>Thực tế không còn hàng thì bấm Hết hàng." : "<b>3. Quét pallet</b>Quét mã gắn sẵn trên pallet, ví dụ " + (c.trong.find(t => !s.k.some(k => k.ma === t)) || c.trong[0]) + ". Không in tem.",
        lo: "<b>4. Chọn lô</b>Các lô đã có trên phiếu. Quét số lô trên nhãn hoặc bấm chọn, không phải gõ số lô, HSD.", sl: "<b>5. Nhập số lượng</b>" + (l && thuc(l) ? `Thực tế lô này ${[thuc(l).hg && `có ${thuc(l).hg} ${l.dv} hỏng`, l.ng + thuc(l).sl + thuc(l).hg < l.dat && `giao thiếu ${so(l.dat - l.ng - thuc(l).sl - thuc(l).hg)} ${l.dv}`].filter(Boolean).join(", ")}. Bấm Nhập theo thực tế ở barcode số lô để điền nhanh.` : "Máy gợi ý đầy một pallet, sửa lại theo thực tế."),
        vitri: s.man === "vitri" ? CK.viec(s) : "", tong: `<b>Đối chiếu với phiếu</b>${e(c.viecCuoi || "Đúng rồi thì làm bước tiếp theo.")}` })[s.man]; },
      nhom: s => ({ cho: ["phieu"], hang: s.d.some(con) ? ["hang"] : [], pallet: ["pallet"], lo: ["hang"], sl: ["hang"], vitri: s.man === "vitri" ? CK.nhom(s) : [] })[s.man] || [],
      them: s => s.man === "vitri" ? ["pallet", "vitri"] : [],
      ma(s) {
        const ds = s.so ? s.d : c.phieu.flatMap(p => c.dong(p.ma)), sp = [...new Set(ds.map(q => q.sp))];
        return { phieu: [...c.phieu.map(p => ({ ma: p.ma, ten: p.ten, mo: p.mo, nghi: !!s.so && s.so !== p.ma })), ...(c.phieuSai ? [{ ten: "Phiếu khác", sai: 1, ...c.phieuSai }] : [])],
          pallet: [...(s.man === "vitri" ? s.k.map(k => k.ma) : c.trong).map(ma => { const h = tren(s, ma); return { ma, ten: "Mã gắn trên pallet", mo: h.length ? h.map(x => `${x.lo}, ${so(x.sl)}`).join("; ") : "Pallet trống" }; }), ...(s.man === "vitri" ? [] : CU.map(x => ({ ma: x.ma, ten: "Mã gắn trên pallet", mo: x.mo, sai: !!x.loi }))), ...(c.palletSai ? [{ ten: "Pallet khác", sai: 1, ...c.palletSai }] : [])],
          hang: [...sp.map(m => { const q = ds.find(z => z.sp === m); return { ma: q.mv, ten: "Mã hàng", mo: q.ten, nghi: s.man === "lo" || s.man === "sl" || !!s.so && !conSp(s, m) }; }), ...(c.hangSai && s.man !== "lo" && s.man !== "sl" ? [{ ten: "Mã hàng khác", sai: 1, ...c.hangSai }] : []),
            ...ds.map((q, i) => { const nay = s.man === "sl" && i === s.i, t = nay && thuc(q); return { ma: q.lo, ten: "Số lô trên nhãn", mo: q.rieng ? q.nhan : "HSD " + q.hsd, nghi: s.man === "sl" ? !nay : s.man === "lo" ? q.sp !== s.sp || !con(q) : true, nut: t ? [{ bam: `dien:${t.sl}:${t.hg}`, ten: "Nhập theo thực tế" }] : [] }; })],
          vitri: c.vt ? c.vt.ma("") : c.vitri || "Quét ở bước cất hàng." };
      },
      quet(s, ma, m) {
        if (s.man === "cho") { if (!c.phieu.some(p => p.ma === ma)) return m.loi("Không tìm thấy phiếu " + ma); s.so = ma; s.d = c.dong(ma).map(q => ({ ...q, ng: 0, hg: 0, het: 0 })); s.man = "hang"; return m.ok("Đã mở phiếu " + ma); }
        if (s.man === "hang") {
          const q = s.d.find(z => z.mv === ma); if (!q) return m.loi(s.d.some(z => z.lo === ma) ? ma + " là số lô. Quét mã hàng trước" : `Mã ${ma} không có trên phiếu này`);
          if (!conSp(s, q.sp)) return m.loi("Mặt hàng này đã nhận xong"); s.sp = q.sp; s.i = -1; s.man = "pallet"; return m.ok(q.ten);
        }
        if (s.man === "pallet") {
          if (c.palletSai && ma === c.palletSai.ma) return m.loi(c.palletSai.loi); const x = CU.find(z => z.ma === ma); if (x && x.loi) return m.loi(x.loi);
          if (!x && !c.trong.includes(ma)) return m.loi("Không có mã pallet " + ma);
          s.p = ma; s.f = {}; const l = s.d.map((q, i) => ({ q, i })).filter(z => z.q.sp === s.sp && (con(z.q) || z.q.rieng));
          if (l.length === 1) { s.i = l[0].i; s.man = "sl"; return m.ok(`Pallet ${ma}. Chỉ còn lô ${l[0].q.lo}`); } s.man = "lo"; return m.ok(`Pallet ${ma}, chọn lô`);
        }
        if (s.man === "vitri") return CK.quet(s, ma, m);
        const i = s.d.findIndex(q => q.lo === ma);
        if (s.man === "sl") return i === s.i ? m.ok("Đúng lô " + ma) : m.loi(`Đang nhập lô ${s.d[s.i].lo}, không phải ${ma}`);
        if (s.man === "lo") { const q = s.d[i]; if (!q || q.sp !== s.sp) return m.loi(`Lô ${ma} không có trên phiếu của mặt hàng này. Báo admin kho kiểm tra`); if (q.rieng) return m.loi(q.rieng); if (!con(q)) return m.loi(`Lô ${ma} đã nhận xong`); s.i = i; s.f = {}; s.man = "sl"; return m.ok("Lô " + ma); }
        m.loi("Bước này không cần quét");
      },
      bam(s, v, g, m) {
        if (s.man === "vitri") { CK.bam(s, v, g, m); return; }
        if (v === "lui") { if (s.man === "sl") s.man = cua(s).filter(q => con(q) || q.rieng).length > 1 ? "lo" : "pallet"; else if (s.man === "hang") { if (!s.k.length) Object.assign(s, dau()); } else if (!(s.man === "tong" && c.vt)) s.man = { pallet: "hang", lo: "pallet", tong: "hang" }[s.man] || s.man; }
        if (v === "phieu" || v === "pl") this.quet(s, g, m); if (v === "lo") this.quet(s, s.d[g].lo, m); if (v === "khac") Object.assign(s, dau());
        if (v === "dien") { const [sl, hg] = g.split(":"); s.f = { sl: so(sl), hg: hg === "0" ? "" : hg }; }
        if (v === "sua") { Object.assign(s.d[g], { ng: 0, hg: 0, het: 0 }); s.k.forEach(k => { k.h = k.h.filter(h => h.i !== +g); }); s.k = s.k.filter(k => k.h.length); }
        if (v === "het") { const t = cua(s).filter(con).map(q => `lô ${q.lo} thiếu ${so(con(q))} ${q.dv}`); cua(s).forEach(q => { if (con(q)) q.het = 1; }); s.man = "hang"; m.ok("Đã ghi " + t.join(", ")); }
        if (v === "luu") {
          const q = s.d[s.i]; s.f = { sl: m.o("sl"), hg: m.o("hg") }; const sl = doi(s.f.sl), hg = doi(s.f.hg);
          if (!(sl >= 0 && hg >= 0 && sl + hg > 0 && Number.isInteger(sl) && Number.isInteger(hg))) return m.loi("Nhập số lượng lớn hơn 0"); const du = sl + hg - con(q); if (du > 0 && c.chanThua) return m.loi(c.chanThua(q, du));
          let k = s.k.find(z => z.ma === s.p); if (!k) s.k.push(k = { ma: s.p, cu: CU.some(x => x.ma === s.p) ? 1 : 0, h: [] });
          [[sl, q.lo, "Good"], [hg, q.lo + "-HONG", "Damage"]].forEach(([n, lo, tt]) => { if (!n) return; const h = k.h.find(z => z.i === s.i && z.lo === lo); if (h) h.sl += n; else k.h.push({ i: s.i, sp: q.sp, ten: q.ten, lo, hsd: q.hsd, sl: n, dv: q.dv, tt }); });
          q.ng += sl; q.hg += hg; s.f = {}; const r = conSp(s, s.sp); s.man = r ? "pallet" : "hang";
          m.ok(`${so(sl + hg)} ${q.dv} lên ${s.p}. ` + (r ? `Còn ${so(r)} ${q.dv}, quét pallet tiếp` : du > 0 ? `Thừa ${so(du)} ${q.dv} so với phiếu` : "Đã đủ mặt hàng này"));
        }
        if (v === "xong") { if (c.vt) { s.man = "vitri"; s.k.forEach(k => { k.vt = ""; }); CK.khoi(s); } else { s.man = "tong"; c.xong(s); } }
      }
    });
  };
})();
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
/* o-xuat-kho — dữ liệu và thao tác dùng chung cho INV.05 Xuất kho bán hàng, INV.10 Điều chuyển hàng (nhớ trong tab trình duyệt).
   Mỗi luồng một khóa: t05 xuất bán; t10h chuyển kho qua Kho đi đường; t10t chuyển thẳng; t10v đổi vị trí. Chưa thao tác gì thì trả về bộ dữ liệu mẫu.
   XK.n(k) đọc luồng: phiếu lần này, hàng giữ, hàng đã lấy, phần còn lại; XK.tiep(k) mở phiếu cho phần còn lại; XK.tatCa() mọi pallet ở Kho Hưng Yên.
   SoanHang({...}), NhanChuyen(), DoiViTri() dựng màn máy quét, cần có <o-may-quet>. */
(function () {
  const e = t => OU.esc(t), so = n => Number(n).toLocaleString("vi-VN"), doi = t => Number(String(t).trim().replace(/\./g, "").replace(",", ".") || NaN), cong = (a, f) => a.reduce((x, y) => x + f(y), 0);
  const SP = {
    K1: { ma: "11100000901", mv: "1113030901", ten: "Bia lager mẫu keg 30L", dv: "keg", pl: 8, keg: 1 }, T1: { ma: "11100000902", mv: "1113030902", ten: "Bia lager mẫu thùng 24 lon", dv: "thùng", pl: 80 },
    K2: { ma: "11100000903", mv: "1113030903", ten: "Bia đen mẫu keg 30L", dv: "keg", pl: 8, keg: 1 }, T2: { ma: "11100000904", mv: "1113030904", ten: "Bia đen mẫu thùng 24 lon", dv: "thùng", pl: 80 },
    MA: { ma: "33100000901", mv: "1101020901", ten: "Malt Pilsner bao 25 kg", dv: "kg", pl: 1000 } };
  let v0 = 300; const P = (ma, vt, sp, lo, hsd, sl, khoa) => ({ ma, vt, sp, lo, hsd, sl, khoa: khoa || 0, vo: SP[sp].keg ? Array.from({ length: sl }, () => "KEG000" + ++v0) : [] });
  // Xếp theo ngày nhập kho: thứ tự này là thứ tự FIFO
  const GOC = {
    t05: [P("P04101", "G05", "K1", "11100000901-151226-130627", "13/06/2027", 3), P("P04102", "G05", "K1", "11100000901-151226-130627", "13/06/2027", 8), P("P04103", "G06", "K1", "11100000901-221226-200627", "20/06/2027", 8), P("P04107", "A07-62-3", "T1", "11100000902-051226-051227", "05/12/2027", 40, 1),
      P("P04104", "A07-61-1", "T1", "11100000902-101226-101227", "10/12/2027", 20), P("P04105", "A07-61-7", "T1", "11100000902-101226-101227", "10/12/2027", 80), P("P04106", "A07-62-7", "T1", "11100000902-181226-151127", "15/11/2027", 80)],
    t10h: [P("P04111", "G05", "K2", "11100000903-121226-100627", "10/06/2027", 2), P("P04112", "G06", "K2", "11100000903-121226-100627", "10/06/2027", 8), P("P04113", "G06", "K2", "11100000903-201226-180627", "18/06/2027", 8),
      P("P04114", "A07-63-2", "T2", "11100000904-111226-111227", "11/12/2027", 10), P("P04115", "A07-64-7", "T2", "11100000904-111226-111227", "11/12/2027", 80), P("P04116", "A07-64-5", "T2", "11100000904-191226-191227", "19/12/2027", 80)],
    t10t: [P("P04121", "KSX-G01", "K1", "11100000901-261226-240627", "24/06/2027", 8), P("P04122", "KSX-G01", "K1", "11100000901-261226-240627", "24/06/2027", 8), P("P04123", "KSX-G02", "K1", "11100000901-261226-240627", "24/06/2027", 8), P("P04124", "KSX-H01", "T1", "11100000902-271226-271227", "27/12/2027", 80), P("P04125", "KSX-H01", "T1", "11100000902-271226-271227", "27/12/2027", 80)],
    t10v: [P("P04131", "A07-65-7", "MA", "ML2610A", "31/10/2027", 600), P("P04132", "A07-65-3", "MA", "ML2610A", "31/10/2027", 300)] };
  const YC = { t05: [["K1", 15], ["T1", 50]], t10h: [["K2", 14], ["T2", 40]], t10t: [["K1", 16], ["T1", 80]] };
  const DAU = { t05: ["KHY/OUT/000", 41, 1], t10h: ["KHY/INT/000", 21, 1], t10t: ["KSX/INT/000", 31, 2], nhan: ["KHN/IN/000", 11, 2] };
  // Barcode vị trí. Giá kệ: số cuối là tầng
  const VT = { G05: 1, G06: 1, "A07-61-1": 0, "A07-61-2": 0, "A07-61-7": 0, "A07-62-1": 0, "A07-62-3": 0, "A07-62-7": 0, "A07-63-1": 0, "A07-63-2": 0, "A07-64-5": 0, "A07-64-7": 0, "A07-65-1": 0, "A07-65-3": 0, "A07-65-7": 0, KHY04: 2, "KSX-G01": 1, "KSX-G02": 1, "KSX-H01": 1 };
  const DT = "KHN-TP", DCC = "KHN-CCDC", DD = "DD-HN";
  const tru = (ton, ds) => { const t = ton.map(p => ({ ...p })); ds.forEach(d => t.forEach(p => { const l = (d.lay || []).find(x => x.ma === p.ma); if (l) { p.sl -= l.da; p.vo = p.vo.filter(v => !l.vo.includes(v)); p.moi = l.da > 0; } const v = (d.doi || {})[p.ma]; if (v) { if (v !== p.vt) p.moi = true; p.vt = v; } })); return t.filter(p => p.sl > 0); };
  const gop = ds => Object.values(ds.filter(l => l.da > 0).reduce((g, l) => { const k = l.sp + l.lo, c = g[k] || { sp: l.sp, lo: l.lo, hsd: l.hsd, da: 0, vo: [] }; g[k] = { ...c, da: c.da + l.da, vo: [...c.vo, ...l.vo] }; return g; }, {}));
  const XK = window.XK = {
    SP, e, so, doi, cong, gop, tru, VT, DD, DT, ten: sp => `[${SP[sp].ma}] ${SP[sp].ten}`, dv: (sl, sp) => `${so(sl)} ${SP[sp].dv}`,
    // "15 keg, 50 thùng"
    chu: (ds, f = d => d.sl) => Object.entries(ds.reduce((g, d) => { const k = SP[d.sp].dv; g[k] = (g[k] || 0) + f(d); return g; }, {})).filter(x => x[1]).map(([k, v]) => `${so(v)} ${k}`).join(", ") || "0",
    ma: (k, lan) => DAU[k][0] + (DAU[k][1] + (lan - 1) * DAU[k][2]), san: v => VT[v] === 1, tang: v => VT[v] === 1 ? "mặt sàn" : "tầng " + v.slice(-1),
    cach: l => l.le ? l.tron ? "Pallet lẻ, lấy hết" : "Pallet lẻ, lấy một phần" : l.tron ? "Pallet tròn, lấy hết" : "Pallet tròn, mở lấy lẻ",
    // Giữ hàng: FIFO theo lô, trong một lô pallet lẻ trước. uu: {sản phẩm: lô admin kho chọn xuất trước}
    giu(ton, dong, uu = {}) {
      return dong.flatMap(d => { let can = d.sl; const u = ton.filter(p => p.sp === d.sp && !p.khoa), lo = [...new Set(u.map(p => p.lo))].sort((a, b) => (b === uu[d.sp]) - (a === uu[d.sp]));
        return lo.flatMap(l => u.filter(p => p.lo === l).sort((a, b) => a.sl - b.sl)).map(p => { const n = Math.min(can, p.sl); can -= n; return n > 0 ? { ma: p.ma, vt: p.vt, sp: p.sp, lo: p.lo, hsd: p.hsd, sl: n, co: p.sl, tron: n === p.sl, le: p.sl < SP[p.sp].pl } : null; }).filter(Boolean); });
    },
    n(k) {
      const s = KT.s(k), lan = s.lan || 1, dong = s.dong || YC[k].map(([sp, sl]) => ({ sp, sl })), truoc = s.truoc || [], ton = tru(GOC[k], truoc), giu = XK.giu(ton, dong, s.uu);
      const lay = s.lay || giu.map(l => ({ ...l, da: l.sl, vo: ton.find(p => p.ma === l.ma).vo.slice(0, l.sl) })), trong = ["A07-62-1", "A07-63-1"];
      const dat = s.doi || Object.fromEntries(lay.filter(l => l.da < l.co).map(l => [l.ma, SP[l.sp].keg || k === "t10t" ? l.vt : trong[k === "t05" ? 0 : 1]]));
      const con = dong.map(d => ({ sp: d.sp, sl: d.sl - cong(lay.filter(l => l.sp === d.sp), l => l.da) })).filter(d => d.sl > 0);
      const gui = k === "t10h" ? gop(lay).map(g => ({ ...g, sl: g.da, ma: "", vt: DT })) : lay.filter(l => l.da > 0).map((l, i) => ({ sp: l.sp, lo: l.lo, hsd: l.hsd, sl: l.da, da: l.da, vo: l.vo, ma: l.da === l.co ? l.ma : "P0419" + (i + 1), vt: SP[l.sp].keg ? "G06" : ["A07-61-2", "A07-62-1", "A07-65-1"][lan - 1] || "G06" }));
      const nhan = s.nhan || gui, thieu = nhan.map(x => ({ ...x, sl: x.sl - x.da })).filter(x => x.sl > 0);
      return { ...s, k, lan, dong, truoc, ton, giu, lay, doi: dat, con, gui, nhan, thieu, so: XK.ma(k, lan), soMoi: XK.ma(k, lan + 1), soNhan: k === "t10h" ? XK.ma("nhan", lan) : XK.ma(k, lan), soThieu: (k === "t10h" ? DAU.nhan : DAU[k])[0] + ((k === "t10h" ? DAU.nhan : DAU[k])[1] + lan * 2 - 1) };
    },
    tiep(k) { const n = XK.n(k), t = [...n.truoc, { lay: n.lay, doi: n.doi, nhan: n.nhan }]; KT.xoa(k); KT.ghi(k, { lan: n.lan + 1, dong: n.con, truoc: t, gui: 1 }); },
    // Tồn kho xuất của một luồng: xong = đã trừ hàng lần này
    ton: (k, xong) => { const n = XK.n(k); return tru(n.ton, [xong ? { lay: n.lay, doi: n.doi } : { doi: n.sx || n.cx ? n.doi : {} }]); },
    dtru: { t05: s => s.xong, t10h: s => s.dl, t10t: s => s.xong },
    // Hàng đã nhận ở kho đến: các lần trước, và lần này nếu nay = 1
    den(k, nay) { const n = XK.n(k); return [...n.truoc.flatMap(t => t.nhan || []), ...(nay ? n.nhan.map(x => ({ ...x, moi: true })) : [])].filter(x => x.da > 0).map(x => ({ ...x, sl: x.da })); },
    v() { return KT.s("t10v").p || GOC.t10v.map(p => ({ ...p })); },
    // Mọi pallet đang ở Kho Hưng Yên. live: {k, lay, doi} đang quét dở
    tatCa(live) { return [...["t05", "t10h"].flatMap(k => live && live.k === k ? tru(XK.n(k).ton, [live]) : XK.ton(k, XK.dtru[k](KT.s(k)))), ...(live && live.k === "t10v" ? live.p : XK.v()), ...XK.den("t10t", !!KT.s("t10t").xong)]; },
    co: ds => ds.reduce((g, p) => { if (p.vt && p.ma) (g[p.vt] = g[p.vt] || []).push(p.ma); return g; }, {}),
    trong: co => Object.keys(VT).filter(v => VT[v] === 0 && !co[v]).sort((a, b) => a.slice(-1) - b.slice(-1)),
    loiVt(ma, co, pl, keg) { const x = VT[ma], k = (co[ma] || []).filter(p => !pl.includes(p)); return x == null ? "Không có vị trí " + ma : x === 2 ? "KHY04 là khu hàng lỗi, không cất hàng đạt vào đây" : x === 1 ? "" : keg ? "Bia keg để ở mặt sàn, không lên giá kệ" : k.length ? `Vị trí ${ma} đã có pallet ${k[0]}. Giá kệ mỗi vị trí chỉ để một pallet` : pl.length > 1 ? "Giá kệ chỉ cất từng pallet" : ""; },
    temVt: (ds, co, goi) => [...new Set(ds)].map(ma => ({ ma, ten: VT[ma] === 1 ? "Mặt sàn" : VT[ma] === 2 ? "Khu hàng lỗi" : "Giá kệ, " + XK.tang(ma), mo: VT[ma] === 2 ? "Chỉ để hàng lỗi" : co[ma] ? "Đang có " + co[ma].join(", ") : ma === goi ? "Hệ thống gợi ý" : "Trống", sai: VT[ma] === 2 })),
    // Phiếu lần sau có số khác: đổi tiêu đề, đường dẫn; ghi phiếu trước, phiếu cho phần còn lại
    dauPhieu(so, ten, truoc, con) { KT.lai(document.querySelector("o-title"), { value: so }); KT.lai(document.querySelector("o-control-panel"), { breadcrumb: ten + "," + so }); KT.dat("Phiếu trước", truoc || "Không có"); KT.dat("Phiếu cho phần còn lại", con || "Không có"); },
    lamLai: (k, id) => ["Làm lại từ đầu", () => { KT.xoa(k); KT.go(id); }],
    tuyen: () => KT.s("t10").tuyen === "t" ? "t10t" : "t10h",
    TUYEN: { t10h: { ten: "Kho Hưng Yên → Kho Hà Nội", di: "Kho Hưng Yên", den: "Kho Hà Nội", loai: "Kho Hưng Yên: Chuyển đi Hà Nội" }, t10t: { ten: "Kho sản xuất → Kho Hưng Yên", di: "Kho sản xuất", den: "Kho Hưng Yên", loai: "Kho sản xuất: Chuyển đến Kho Hưng Yên" } },
    /* ---- mẫu in ---- */
    bang: (cot, dong) => `<table><thead><tr>${cot.map(c => `<th>${c.replace("|num", "")}</th>`).join("")}</tr></thead><tbody>${dong.map(d => `<tr>${d.map((v, i) => `<td class="${/num/.test(cot[i]) ? "n" : ""}">${e(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>`,
    dau: (t, ma, kho, mau = "") => `<div class="dau2"><div><b>CÔNG TY MẪU</b><br>${kho}</div><div>${maVach(ma, 42)}<small>${ma}${mau}</small></div></div><h1>${t}</h1><p style="text-align:center"><i>Ngày 30 tháng 12 năm 2026</i></p>`,
    ky: a => `<div class="kyten" style="grid-template-columns:repeat(${a.length},1fr)">${a.map(t => `<div><b>${t}</b><i>(Ký, họ tên)</i></div>`).join("")}</div>`,
    inSoan(n, kho, dong) { return XK.dau("PHIẾU SOẠN HÀNG", n.so, kho) + dong.map(d => `<p>${d}</p>`).join("") + XK.bang(["STT", "Vị trí", "Pallet", "Tên hàng", "Số lô", "Cách lấy", "Cần lấy|num", "Còn trên pallet|num", "Cất lại vào"], n.giu.map((l, i) => [i + 1, l.vt, l.ma, SP[l.sp].ten, l.lo, XK.cach(l), XK.dv(l.sl, l.sp), so(l.co - l.sl), l.tron ? "Hết pallet" : "................"])) + "<p>Pallet còn hàng: cất về vị trí cũ hoặc vị trí trống, quét mã vị trí trên máy.</p>" + XK.ky(["Admin kho", "Thủ kho", "Người kiểm tra"]); },
    /* ---- bảng hàng trên phiếu ---- */
    bangLay(x, n, da) { KT.bang(x, ["Vị trí", "Kiện", "Sản phẩm", "Số lô", "HSD", "Cách lấy", "Giữ|num", "Đã lấy|num", ...(da ? ["Cất lại ở"] : []), "Đơn vị"], (da ? n.lay : n.giu).map(l => [l.vt, l.ma, XK.ten(l.sp), l.lo, l.hsd, XK.cach(l), so(l.sl), so(da ? l.da : 0), ...(da ? [l.da === l.co ? "Hết pallet" : (n.doi[l.ma] || l.vt) === l.vt ? l.vt + " (vị trí cũ)" : n.doi[l.ma] + " (vị trí mới)"] : []), SP[l.sp].dv])); },
    bangVo(ds) { const d = ds.filter(l => SP[l.sp].keg && l.da); document.querySelector(".xk-vo").innerHTML = d.length ? `<p class="kt-chu">Các tài sản mượn: vỏ keg đi theo phiếu</p><div class="xk-b"></div>` : ""; if (d.length) KT.bang(document.querySelector(".xk-b"), ["Kiện", "Sản phẩm", "Số vỏ|num", "Serial"], d.map(l => [l.ma || "Rời", XK.ten(l.sp), so(l.da), l.vo.length ? l.vo.join(", ") + (l.da > l.vo.length ? `, và ${l.da - l.vo.length} vỏ chưa có serial` : "") : "Vỏ chưa có serial, ghi số lượng"])); },
    bangTon(ds, tt) { KT.bang(document.querySelector(".kt-so"), ["Kho", "Vị trí", "Kiện", "Sản phẩm", "Số lô", "HSD", "Số lượng|num", "Đơn vị"], ds.map(([kho, p]) => ({ c: p.moi ? "kt-moi" : "", o: [kho, p.vt, p.ma || "Không theo dõi pallet", XK.ten(p.sp), p.lo + (p.khoa ? " (chờ QC, bị khóa)" : ""), p.hsd, so(p.sl), SP[p.sp].dv] })), tt); }
  };
  const the = (c, h, x) => `<div class="mq-the ${c}"><h4>${h}</h4>${x}</div>`, dich = (v, t) => `<div class="mq-dich">Đến vị trí<b>${v}</b>${t}</div>`, da = (a, b) => `<div class="sl">Đã lấy<span><b>${so(a)}</b> / ${b}</span></div>`;

  const loaiVt = v => VT[v] === 1 || /^KSX-/.test(v) ? "san" : VT[v] === 0 ? "ke" : "", KEG = "Bia keg để ở mặt sàn, không lên giá kệ";

  /* Soạn hàng. c: {k, quetO: 1 nếu phải quét vị trí trước pallet, chot: chữ trên nút khi đủ, thieu: chữ khi chưa đủ, boc: 1 nếu bốc lên xe qua Kho đi đường,
     luu(s): cờ ghi vào luồng, khoa(n): câu báo khi phiếu không soạn được nữa, phieu(n): [chữ], xong(s, n): HTML màn cuối, nut: HTML nút cuối, viecCuoi, bat} */
  window.SoanHang = c => {
    let n = XK.n(c.k); const mong = l => l.da < l.sl && !l.thieu, can = s => s.t.filter(mong), P = ma => n.ton.find(p => p.ma === ma), con = l => l.co - l.da, thieu = s => n.dong.map(d => ({ sp: d.sp, sl: d.sl - cong(s.t.filter(l => l.sp === d.sp), l => l.da) })).filter(d => d.sl > 0);
    const co = s => XK.co(c.k === "t10t" ? tru(n.ton, [{ lay: s.t, doi: s.doi }]) : XK.tatCa({ k: c.k, lay: s.t, doi: s.doi })), dau = s => c.quetO ? "o" : "pallet", tiep = s => { s.i = -1; s.man = can(s).length ? dau(s) : "tong"; };
    const sau = (s, l) => { if (con(l) > 0 && l.da) { s.man = "cat"; CK.khoi(s); } else tiep(s); }, goiVt = (s, l) => c.k === "t10t" ? ["KSX-G01", "KSX-G02"].filter(v => v !== l.vt) : SP[l.sp].keg ? ["G05", "G06"].filter(v => v !== l.vt) : XK.trong(co(s)).filter(v => v !== l.vt).slice(0, 3);
    const CK = CatKhu({ o: "vt2", cam: 1, ds: s => [s.t[s.i]].map(l => ({ ma: l.ma, l })), ct: (s, { l }) => `<p>${SP[l.sp].ten}, còn <b>${XK.dv(con(l), l.sp)}</b></p><p>Vị trí cũ ${l.vt}, ${XK.tang(l.vt)}</p>`, loai: loaiVt,
      khu: s => c.k === "t10t" ? [{ k: "san" }] : [{ k: "ke", chan: SP[s.t[s.i].sp].keg ? KEG : "" }, { k: "san" }], goiKhu: s => loaiVt(s.t[s.i].vt), goi: (s, k, { l }) => loaiVt(l.vt) === k ? l.vt : k === "san" ? "G05" : XK.trong(co(s))[0],
      nut: (s, k) => { const l = s.t[s.i]; return [...(loaiVt(l.vt) === k ? [[l.vt, "Vị trí cũ, " + XK.tang(l.vt), "Về vị trí cũ"]] : []), ...(k === "san" ? c.k === "t10t" ? goiVt(s, l) : ["G05", "G06"].filter(v => v !== l.vt) : goiVt(s, l)).map(v => [v, k === "san" ? "Mặt sàn" : "Vị trí trống, " + XK.tang(v)])]; },
      loi: (s, ma, pl) => c.k === "t10t" && !/^KSX/.test(ma) ? "Vị trí này không thuộc Kho sản xuất" : XK.loiVt(ma, co(s), pl, SP[s.t[s.i].sp].keg), dat: (s, { l }, ma) => { s.doi[l.ma] = ma; tiep(s); return ma === l.vt ? `${l.ma} đã về vị trí cũ ${ma}` : `${l.ma} chuyển từ ${l.vt} sang ${ma}`; } });
    const chua = (s, l) => P(l.ma).vo.filter(v => !l.vo.includes(v));
    MayQuet({
      dau: () => { n = XK.n(c.k); return { man: "cho", t: n.giu.map(l => ({ ...l, da: 0, vo: [] })), i: -1, doi: {}, dd: "" }; },
      ten: s => { const l = s.t[s.i]; return ({ cho: "Chọn phiếu", tong: "Đối chiếu", boc: "Bốc lên xe", xong: n.so, o: "Đến vị trí", pallet: "Quét pallet" })[s.man] || (s.man === "cat" ? "Cất lại " : "Pallet ") + l.ma; },
      buoc: s => [["Phiếu", ...(c.quetO ? ["Vị trí"] : []), "Pallet", "Lấy hàng", "Cất lại", ...(c.boc ? ["Bốc xe"] : [])], ({ cho: 0, o: 1, pallet: c.quetO ? 2 : 1, keg: c.quetO ? 3 : 2, hang: c.quetO ? 3 : 2, sl: c.quetO ? 3 : 2, cat: c.quetO ? 4 : 3, boc: 5 }[s.man] ?? 9)],
      oquet: s => ({ cho: { nhan: "Quét số phiếu, hoặc chọn ở dưới", goi: n.so.replace(/\d+$/, "...") }, o: { nhan: "Quét mã vị trí", goi: can(s)[0] && can(s)[0].vt }, pallet: { nhan: "Quét mã pallet", goi: can(s)[0] && can(s)[0].ma }, keg: { nhan: "Quét serial vỏ keg", goi: "KEG..." }, hang: { nhan: "Quét mã hàng hoặc số lô trên thùng", goi: "Mã hàng, số lô" }, cat: s.man === "cat" ? CK.oquet(s) : null, boc: s.dd ? null : { nhan: "Quét mã Kho đi đường của tuyến", goi: DD } })[s.man] || null,
      tro: s => s.man === "sl" ? "sl" : "",
      man(s) {
        const l = s.t[s.i], d = can(s)[0], ds = s.t.map(x => the(x.da >= x.sl ? "du" : x.thieu || x.da ? "hong" : x === d && /^(o|pallet)$/.test(s.man) ? "dang" : "", SP[x.sp].ten, `<p>${x.vt}, pallet ${x.ma}</p><p>Lô ${x.lo}</p><p><span class="mq-nhan">${XK.cach(x)}</span></p>${da(x.da, XK.dv(x.sl, x.sp))}${s.doi[x.ma] ? `<div class="sl">Còn ${XK.dv(con(x), x.sp)}, cất ở<b>${s.doi[x.ma]}</b></div>` : ""}`)).join("");
        if (s.man === "cho") return the("", n.so, c.phieu(n).map(x => `<p>${e(x)}</p>`).join("") + `<div class="sl">Cần lấy<b>${XK.chu(n.giu)}</b></div><button class="nho" data-bam="phieu">Chọn phiếu này</button>`);
        if (s.man === "o" || s.man === "pallet") return dich(d.vt, `Pallet ${d.ma}, ${XK.cach(d).toLowerCase()}`) + ds;
        if (s.man === "keg") return the("dang", SP[l.sp].ten, `<p>Lấy lẻ từ pallet ${l.ma}. Quét từng vỏ keg.</p>${da(l.da, XK.dv(l.sl, l.sp))}`) + (l.vo.length ? the("", "Serial vừa quét", [...l.vo].reverse().map(v => `<div class="lo"><span>${v}</span><button class="nho" data-bam="go:${v}">Gỡ</button></div>`).join("")) : "");
        if (s.man === "hang") return the("dang", SP[l.sp].ten, `<p>Pallet ${l.ma} đang có ${XK.dv(l.co, l.sp)}, cần lấy ${XK.dv(l.sl, l.sp)}.</p><p>Quét mã hàng hoặc số lô trên thùng để kiểm đúng hàng.</p><button class="nho" data-bam="lo:${l.lo}">Chọn lô này</button><p>Lô ${l.lo}</p>`);
        if (s.man === "sl") return the("", SP[l.sp].ten, `<p>Pallet ${l.ma}, lô ${l.lo}</p><div class="sl">Còn phải lấy<b>${XK.dv(l.sl - l.da, l.sp)}</b></div>`) + `<label class="mq-o">Số ${SP[l.sp].dv} lấy<input name="sl" class="dang" value="${so(l.sl - l.da)}" inputmode="numeric" autocomplete="off"><small>Không đủ hàng thì nhập đúng số lấy được</small></label>`;
        if (s.man === "cat") return CK.man(s);
        if (s.man === "boc") return the(s.dd ? "du" : "dang", "Bốc hàng lên xe", `<p>Chỉ bốc hàng, không bốc pallet. Pallet trống giữ lại kho.</p><div class="sl">Kho đi đường<b>${s.dd || "chưa quét"}</b></div>`) + gop(s.t).map(g => the("", SP[g.sp].ten, `<p>Lô ${g.lo}</p><div class="sl">Lên xe<b>${XK.dv(g.da, g.sp)}</b></div>`)).join("");
        if (s.man === "xong") return `<div class="mq-cho">${c.xong(s, n, thieu(s))}</div>`;
        return (thieu(s).length ? the("hong", `Chưa đủ, còn ${XK.chu(thieu(s))}`, `<p>Làm tiếp với số thực có thì hệ thống tạo phiếu ${n.soMoi} cho phần còn lại.</p>`) : the("du", "Đã lấy đủ theo phiếu", "")) + ds;
      },
      chan(s) { const l = s.t[s.i], lay = s.t.some(x => x.da), dung = lay ? `<button data-bam="tong">Dừng lấy hàng</button>` : "", g = `<button class="chinh" data-bam="${c.boc ? "boc" : "xong"}">${thieu(s).length ? c.thieu : c.chot}</button>`;
        if (s.man === "cat") return CK.chan(s); return ({ o: dung, pallet: (c.quetO ? `<button data-bam="lui">Quét lại vị trí</button>` : "") + dung, keg: `<button data-bam="kvo">Vỏ chưa có serial</button><button data-bam="het">Không đủ hàng</button>`, hang: `<button data-bam="lui">Đổi pallet</button>`, sl: `<button data-bam="lui">Quay lại</button><button class="chinh" data-bam="ghi">Ghi số lượng</button>`, tong: thieu(s).length && s.t.some(x => x.da < x.sl) ? `<button data-bam="them">Lấy tiếp</button>${lay ? g : ""}` : g, boc: s.dd ? `<button class="chinh" data-bam="xong">Xác nhận chuyển đi</button>` : "", xong: c.nut })[s.man] || ""; },
      viec(s) { const l = s.t[s.i], d = can(s)[0], sai = d && s.t.find(x => mong(x) && x !== d && x.sp === d.sp); return ({ cho: "<b>Quét số phiếu</b>Quét mã vạch trên phiếu soạn hàng, hoặc bấm Chọn phiếu này.", o: "<b>Đến vị trí, quét mã vị trí</b>Máy chỉ vị trí cần đến.", pallet: `<b>Quét pallet</b>Lấy hết pallet thì quét pallet là xong.${sai ? ` Thử quét ${sai.ma} trước để xem máy báo.` : ""}`,
        keg: "<b>Quét serial từng vỏ keg</b>Vỏ nào quét xong thì được gỡ khỏi pallet. Giai đoạn đầu vỏ chưa có serial thì bấm Vỏ chưa có serial và nhập số lượng.", hang: "<b>Quét mã hàng hoặc số lô</b>Để chắc chắn lấy đúng hàng.", sl: "<b>Nhập số lượng lấy</b>Thử nhập ít hơn để xem cách xuất nhiều lần.", cat: s.man === "cat" ? CK.viec(s) + ` Vị trí cũ là ${l.vt}.` : "",
        tong: thieu(s).length ? "<b>Chưa đủ hàng</b>Kiểm tra lại, lấy tiếp, hoặc làm với số thực có. Phần còn lại sang phiếu mới." : `<b>Đã đủ hàng</b>Bấm ${c.chot}.`, boc: s.dd ? "<b>Bấm Xác nhận chuyển đi</b>Hàng được gỡ khỏi pallet." : "<b>Bốc hàng, quét mã Kho đi đường</b>Mã của tuyến đi Hà Nội.", xong: c.viecCuoi })[s.man]; },
      nhom: s => s.man === "cat" ? CK.nhom(s) : ({ cho: ["phieu"], o: ["vitri"], pallet: ["pallet"], keg: ["hang"], hang: ["hang"], boc: s.dd ? [] : ["vitri"] })[s.man] || [],
      them: s => s.man === "cat" ? CK.them(s) : [],
      ma(s) {
        const l = s.t[s.i], x = n.ton.filter(p => n.dong.some(d => d.sp === p.sp)), b = s.man === "keg" ? chua(s, l) : [];
        return { phieu: [{ ma: n.so, ten: "Phiếu này", mo: "Lần " + n.lan }, { ma: n.so.replace(/\d+$/, "00999"), ten: "Phiếu khác", mo: "Không có trên hệ thống", sai: 1 }],
          pallet: x.map(p => { const q = s.t.find(y => y.ma === p.ma); return { ma: p.ma, ten: p.vt, mo: `${SP[p.sp].ten}, ${XK.dv(p.sl, p.sp)}${p.khoa ? ", chờ QC" : ""}`, sai: !!p.khoa, nghi: s.man === "cat" ? p.ma !== l.ma : !!q && !mong(q) }; }),
          hang: s.man === "keg" ? [...P(l.ma).vo.map((v, i) => ({ ma: v, ten: "Vỏ keg 30L", mo: l.vo.includes(v) ? "Đã quét" : "Trên pallet " + l.ma, nghi: l.vo.includes(v), nut: v === b[0] && l.sl - l.da > 1 ? [{ bam: "lien", ten: `Quét liền ${l.sl - l.da} vỏ` }] : [] })), { ma: "KEG000250", ten: "Vỏ keg 20L", mo: "Không ở pallet này", sai: 1 }]
            : [...new Set(x.map(p => p.sp))].flatMap(sp => [{ ma: SP[sp].mv, ten: "Mã hàng", mo: SP[sp].ten, nghi: s.man === "hang" && l.sp !== sp }, ...[...new Set(x.filter(p => p.sp === sp).map(p => p.lo))].map(lo => ({ ma: lo, ten: "Số lô", mo: SP[sp].ten, nghi: s.man !== "hang" || l.lo !== lo }))]),
          vitri: s.man === "boc" ? [{ ma: DD, ten: "Kho đi đường", mo: "Tuyến đi Hà Nội" }, { ma: "DD-DN", ten: "Kho đi đường", mo: "Tuyến đi Đà Nẵng", sai: 1 }] : CK.tem(s.man === "cat" ? s : {}, XK.temVt([...s.t.map(q => q.vt), ...(l ? [l.vt, ...goiVt(s, l)] : []), ...(c.k === "t10t" ? [] : ["G05", "G06", "A07-64-5", "KHY04"])], co(s))) };
      },
      quet(s, ma, m) {
        const l = s.t[s.i];
        if (s.man === "cho") { if (ma !== n.so) return m.loi("Không tìm thấy phiếu " + ma); const x = c.khoa(n); if (x) return m.loi(x); tiep(s); return m.ok("Đã mở phiếu " + ma); }
        if (s.man === "o") { const d = can(s), x = d.find(y => y.vt === ma); if (!x) return m.loi(`Vị trí cần đến là ${d[0].vt}, không phải ${ma}`); s.vo = ma; s.man = "pallet"; return m.ok("Đúng vị trí " + ma); }
        if (s.man === "pallet") {
          const p = P(ma), x = s.t.find(y => y.ma === ma); if (!p) return m.loi("Pallet " + ma + " không có hàng của phiếu này"); if (p.khoa) return m.loi(`Lô trên pallet ${ma} chưa có kết quả QC, đang bị khóa`);
          if (!x) return m.loi(`Phiếu đang giữ hàng ở pallet ${can(s)[0].ma}, không phải ${ma}`); if (!mong(x)) return m.loi("Pallet này đã lấy xong"); if (c.quetO && x.vt !== s.vo) return m.loi(`Pallet ${ma} ở vị trí ${x.vt}. Đang đứng ở ${s.vo}`);
          const t = s.t.find(y => mong(y) && y.sp === x.sp); if (t !== x) return m.loi(t.lo === x.lo && t.le ? `Lấy pallet lẻ ${t.ma} trước, rồi mới lấy pallet ${ma}` : `Theo thứ tự trên phiếu, lấy pallet ${t.ma} trước`);
          s.i = s.t.indexOf(x); if (x.tron) { x.da = x.sl; x.vo = [...p.vo]; tiep(s); return m.ok(`Đã lấy hết pallet ${ma}: ${XK.dv(x.sl, x.sp)}${x.vo.length ? `, ${x.vo.length} serial vỏ keg` : ""}`); }
          s.man = SP[x.sp].keg ? "keg" : "hang"; return m.ok(`Pallet ${ma}, lấy lẻ ${XK.dv(x.sl, x.sp)}`);
        }
        if (s.man === "keg") { if (l.vo.includes(ma)) return m.loi(ma + " đã quét"); if (!P(l.ma).vo.includes(ma)) { const k = n.ton.find(p => p.vo.includes(ma)); return m.loi(k ? `${ma} nằm trên pallet ${k.ma}, không phải ${l.ma}` : `Vỏ ${ma} không có trên pallet ${l.ma}`); } l.vo.push(ma); l.da++; if (l.da >= l.sl) sau(s, l); return m.ok(ma + (l.da >= l.sl ? `. Đã đủ ${XK.dv(l.sl, l.sp)}` : "")); }
        if (s.man === "hang") { if (ma !== SP[l.sp].mv && ma !== l.lo) return m.loi(/^\d+$/.test(ma) ? `Mã ${ma} không phải hàng trên pallet này` : `Lô ${ma} không phải lô cần lấy`); s.man = "sl"; return m.ok("Đúng hàng, nhập số lượng"); }
        if (s.man === "cat") return CK.quet(s, ma, m);
        if (s.man === "boc") { if (ma !== DD) return m.loi(`Phiếu này đi Hà Nội, mã đúng là ${DD}`); s.dd = ma; return m.ok("Đúng tuyến đi Hà Nội"); }
        m.loi("Bước này không cần quét");
      },
      bam(s, v, g, m) {
        if (s.man === "cat") { CK.bam(s, v, g, m); return; }
        const l = s.t[s.i], lay = s.t.some(x => x.da);
        if (v === "lui") s.man = { o: lay ? "o" : "cho", pallet: c.quetO ? "o" : lay ? "pallet" : "cho", keg: l && l.da ? "keg" : "pallet", hang: "pallet", sl: l && SP[l.sp].keg ? "keg" : "hang", boc: "tong" }[s.man] || s.man;
        if (v === "phieu") this.quet(s, n.so, m); if (v === "lo") this.quet(s, g, m); if (v === "tong") s.man = "tong"; if (v === "kvo") s.man = "sl"; if (v === "boc") { s.man = "boc"; s.dd = ""; }
        if (v === "go") { l.vo = l.vo.filter(x => x !== g); l.da--; m.ok("Đã gỡ " + g); } if (v === "het") { l.thieu = 1; sau(s, l); m.ok(`Ghi số thực có: ${XK.dv(l.da, l.sp)}`); }
        if (v === "lien") { chua(s, l).slice(0, l.sl - l.da).forEach(x => { l.vo.push(x); l.da++; }); sau(s, l); m.ok(`Đã đủ ${XK.dv(l.sl, l.sp)}`); }
        if (v === "ghi") { const x = doi(m.o("sl")), t = l.sl - l.da; if (!(x > 0 && x <= t && Number.isInteger(x))) return m.loi("Số lượng phải từ 1 đến " + so(t)); l.da += x; l.thieu = l.da < l.sl ? 1 : 0; sau(s, l); m.ok(`Đã lấy ${XK.dv(x, l.sp)}` + (s.man === "cat" ? `. Pallet còn ${XK.dv(con(l), l.sp)}, cất lại` : "")); }
        if (v === "them") { s.t.forEach(x => { x.thieu = 0; }); tiep(s); }
        if (v === "xong") { s.man = "xong"; KT.ghi(c.k, { lay: s.t, doi: s.doi, dong: n.dong, nhan: 0, lech: 0, xl: 0, xn: 0, xong: 0, dl: 0, gui: 1, ...c.luu }); m.ok(c.bao); }
      }
    });
  };

  /* Kho nhận: kiểm đếm, cất hàng, xác nhận */
  window.NhanChuyen = () => {
    const k = XK.tuyen(), qua = k === "t10h", T = XK.TUYEN[k]; let n = XK.n(k); const thieu = s => s.t.filter(x => x.da < x.sl), roi = s => qua ? [] : s.t.filter(x => x.da && !x.ma), cho = s => s.t.filter(x => x.da && !x.vt);
    const co = s => XK.co([...XK.tatCa(), ...s.t.filter(x => x.vt)]), goi = (s, x) => qua ? DT : SP[x.sp].keg ? "G06" : XK.trong(co(s))[0], TR = ["P04191", "P04192", "P04193"];
    const CK = CatKhu({ o: "vt", ds: s => s.t.filter(x => x.da), ct: (s, x) => `<p>${SP[x.sp].ten}, lô ${x.lo}: <b>${XK.dv(x.da, x.sp)}</b></p>`, loai: v => /^KSX/.test(v) ? "" : loaiVt(v), khu: s => [{ k: "ke", chan: cho(s).every(x => SP[x.sp].keg) ? KEG : "" }, { k: "san" }], goiKhu: s => cho(s).some(x => !SP[x.sp].keg) ? "ke" : "san",
      goi: (s, k) => k === "san" ? "G06" : XK.trong(co(s))[0], loi: (s, ma, pl) => /^KSX/.test(ma) ? "Vị trí này thuộc Kho sản xuất" : XK.loiVt(ma, co(s), pl), loiPl: (s, x, k) => k === "ke" && SP[x.sp].keg ? KEG + ". Bấm Đổi khu vực" : "", xong: s => { s.man = "soat"; } });
    const mo = s => { if (n.xl) { s.t = n.nhan.map(x => ({ ...x, vt: "" })); vao(s); } else s.man = "dem"; }, vao = s => { s.man = roi(s).length ? "xep" : "cat"; if (!qua && s.man === "cat") CK.khoi(s); };
    MayQuet({
      dau: () => { n = XK.n(k); return { man: "cho", i: -1, t: n.gui.map(x => ({ ...x, da: 0, qv: [], vt: "", ma: /^P0419/.test(x.ma) ? "" : x.ma })) }; },
      ten: s => ({ cho: "Chọn phiếu", dem: "Kiểm đếm", sl: "Nhập số lượng", lech: "Báo chênh lệch", xep: "Xếp lên pallet", cat: "Cất hàng", soat: "Kiểm tra lại", xong: n.soNhan })[s.man],
      buoc: s => [["Phiếu", "Kiểm đếm", "Cất hàng", "Xác nhận"], { cho: 0, dem: 1, sl: 1, lech: 1, xep: 2, cat: 2, soat: 3 }[s.man] ?? 4],
      oquet: s => ({ cho: { nhan: "Quét số phiếu nhận hàng", goi: n.soNhan }, dem: { nhan: qua ? "Quét serial vỏ keg, hoặc số lô" : "Quét mã pallet, serial hoặc số lô", goi: qua ? "KEG..." : "P0..." }, xep: { nhan: "Quét mã pallet trống để xếp hàng", goi: "P0..." }, cat: s.man !== "cat" ? null : qua ? { nhan: "Quét mã khu để hàng", goi: DT } : CK.oquet(s) })[s.man] || null,
      tro: s => s.man === "sl" ? "sl" : "",
      man(s) {
        const ds = s.t.map(x => the(x.da >= x.sl ? "du" : x.da ? "dang" : "", SP[x.sp].ten, `<p>${x.ma ? "Pallet " + x.ma + ", l" : "L"}ô ${x.lo}</p><div class="sl">Đã nhận<span><b>${so(x.da)}</b> / ${XK.dv(x.sl, x.sp)}</span></div>${x.vt ? `<div class="sl">Vị trí<b>${x.vt}</b></div>` : ""}`)).join("");
        if (s.man === "cho") return the("", n.soNhan, `<p>${T.ten}</p><div class="sl">Phải nhận<b>${XK.chu(n.gui)}</b></div><button class="nho" data-bam="phieu">Chọn phiếu này</button>`);
        if (s.man === "sl") { const x = s.t[s.i]; return the("", SP[x.sp].ten, `<p>Lô ${x.lo}</p><div class="sl">Phiếu ghi<b>${XK.dv(x.sl, x.sp)}</b></div>`) + `<label class="mq-o">Số ${SP[x.sp].dv} đếm được<input name="sl" class="dang" value="${so(x.sl)}" inputmode="numeric" autocomplete="off"><small>Nhập đúng số đếm thực tế</small></label>`; }
        if (s.man === "lech") return `<div class="mq-cho"><b>Chờ kho xuất xử lý</b><span>Thiếu ${XK.chu(thieu(s), x => x.sl - x.da)} so với phiếu.<br>Admin kho xuất đối chiếu xong thì quét lại phiếu này để cất hàng.</span></div>` + ds;
        if (s.man === "xep") return roi(s).map((x, i) => the(i ? "" : "dang", SP[x.sp].ten, `<p>Hàng rời, lô ${x.lo}</p><div class="sl">Xếp lên pallet trống<b>${XK.dv(x.da, x.sp)}</b></div>`)).join("");
        if (s.man === "cat") return qua ? s.t.filter(x => x.da).map(x => the("dang", SP[x.sp].ten, `<p>Lô ${x.lo}</p><div class="sl">Đưa vào khu ${DT}<b>${XK.dv(x.da, x.sp)}</b></div>`)).join("") : CK.man(s);
        if (s.man === "xong") return `<div class="mq-cho"><b>Thủ kho đã xác nhận</b><span>Phiếu chuyển sang Chờ đóng lệnh.<br>Tồn ${T.den} chưa tăng. Admin kho nhận đóng lệnh mới tăng.</span></div>`;
        return ds;
      },
      chan: s => s.man === "cat" ? qua ? "" : CK.chan(s) : ({ dem: `<button class="chinh" data-bam="dem" ${s.t.some(x => x.da) ? "" : "disabled"}>${thieu(s).length ? "Đếm xong, báo thiếu" : "Đếm xong, cất hàng"}</button>`, sl: `<button data-bam="lui">Quay lại</button><button class="chinh" data-bam="ghi">Ghi số lượng</button>`, lech: `<button class="chinh" data-go="MU-INV-105">Mở phiếu cho admin kho xuất</button>`, soat: `<button data-bam="lui">Cất lại</button><button class="chinh" data-bam="xn">Xác nhận</button>`, xong: `<button class="chinh" data-go="MU-INV-105">Mở phiếu nhận hàng</button>` })[s.man] || "",
      viec: s => ({ cho: "<b>Quét số phiếu</b>Phiếu do hệ thống tạo khi kho xuất chuyển hàng.", dem: qua ? "<b>Kiểm đếm hàng xuống xe</b>Bia keg quét serial từng vỏ. Thùng, lon quét số lô rồi nhập số lượng. Vỏ chưa có serial thì cũng quét số lô." : "<b>Quét pallet để nhận cả pallet</b>Hàng còn nguyên trên pallet thì quét một lần. Hàng rời thì quét serial hoặc số lô.", sl: "<b>Nhập số đếm được</b>Thử nhập ít hơn để xem cách xử lý thiếu hàng.", lech: "<b>Báo kho xuất</b>Hai kho đối chiếu: đếm sai thì sửa số, thiếu thật thì nhận số thực có.",
        cat: qua ? "<b>Chọn khu để hàng</b>Kho này không chia ô kệ, không theo dõi pallet. Quét mã khu Thành phẩm." : s.man === "cat" ? CK.viec(s) + " Bia keg để ở mặt sàn." : "", xep: "<b>Quét mã pallet trống</b>Hàng rời xếp lên pallet trước, rồi mới chọn khu vực để cất.", soat: "<b>Kiểm tra lại rồi bấm Xác nhận</b>", xong: "<b>Chuyển admin kho nhận đóng lệnh</b>" })[s.man],
      nhom: s => s.man === "cat" ? qua ? ["vitri"] : CK.nhom(s) : ({ cho: ["phieu"], dem: qua ? ["hang"] : ["pallet", "hang"], xep: ["pallet"] })[s.man] || [],
      them: s => s.man === "cat" && !qua ? CK.them(s) : [],
      ma(s) {
        const roi = s.t.filter(x => qua || !x.ma);
        return { phieu: [{ ma: n.soNhan, ten: "Phiếu nhận hàng", mo: T.ten }], pallet: qua ? "Kho Hà Nội không theo dõi pallet." : [...s.t.filter(x => x.ma).map(x => ({ ma: x.ma, ten: SP[x.sp].ten, mo: XK.dv(x.sl, x.sp), nghi: s.man === "dem" ? x.da >= x.sl : !!x.vt })), ...(roi.length ? TR.filter(p => !s.t.some(x => x.ma === p)).map(ma => ({ ma, ten: "Mã gắn trên pallet", mo: "Pallet trống", nghi: s.man === "dem" })) : []), { ma: "P04123X", ten: "Pallet khác", mo: "Không có trên phiếu", sai: 1 }],
          hang: roi.length ? roi.flatMap(x => { const b = x.vo.filter(v => !x.qv.includes(v)); return [{ ma: x.lo, ten: "Số lô", mo: SP[x.sp].ten, nghi: x.da >= x.sl }, ...x.vo.map(v => ({ ma: v, ten: "Vỏ keg 30L", mo: x.qv.includes(v) ? "Đã quét" : SP[x.sp].ten, nghi: x.qv.includes(v), nut: v === b[0] && b.length > 1 ? [{ bam: "lien:" + s.t.indexOf(x), ten: `Quét liền ${b.length} vỏ` }] : [] }))]; }) : "Hàng còn nguyên trên pallet, chỉ quét pallet.",
          vitri: qua ? [{ ma: DT, ten: "Khu Thành phẩm", mo: "Kho Hà Nội" }, { ma: DCC, ten: "Khu CCDC", mo: "Không để thành phẩm", sai: 1 }] : CK.tem(s.man === "cat" ? s : {}, XK.temVt(["G05", "G06", ...XK.trong(co(s)).slice(0, 3), "A07-61-7", "KHY04"], co(s))) };
      },
      quet(s, ma, m) {
        if (s.man === "cho") { if (ma !== n.soNhan) return m.loi("Không tìm thấy phiếu " + ma); const c = KT.s(k), b = Object.keys(c).length; if (b && !(qua ? c.dl : c.sx)) return m.loi(qua ? "Kho xuất chưa đóng lệnh chuyển đi" : "Kho xuất chưa soạn hàng xong"); if (c.xong) return m.loi("Phiếu này đã Hoàn tất"); if (c.lech && !c.xl) return m.loi("Đang chờ admin kho xuất xử lý chênh lệch"); mo(s); return m.ok("Đã mở phiếu " + ma); }
        if (s.man === "dem") {
          const p = !qua && s.t.find(x => x.ma === ma); if (p) { if (p.da >= p.sl) return m.loi("Pallet này đã nhận"); p.da = p.sl; p.qv = [...p.vo]; return m.ok(`Nhận cả pallet ${ma}: ${XK.dv(p.sl, p.sp)}`); }
          const x = s.t.find(y => (qua || !y.ma) && y.vo.includes(ma)); if (x) { if (x.qv.includes(ma)) return m.loi(ma + " đã quét"); if (x.da >= x.sl) return m.loi("Lô này đã đủ số lượng"); x.qv.push(ma); x.da++; return m.ok(`${ma}. Đã nhận ${so(x.da)} / ${XK.dv(x.sl, x.sp)}`); }
          const i = s.t.findIndex(y => (qua || !y.ma) && y.lo === ma); if (i >= 0) { s.i = i; s.man = "sl"; return m.ok("Lô " + ma); } return m.loi(`Mã ${ma} không có trên phiếu này`);
        }
        if (s.man === "xep") { const x = roi(s)[0]; if (!TR.includes(ma) || s.t.some(y => y.ma === ma)) return m.loi("Quét một pallet trống để xếp hàng rời"); x.ma = ma; if (!roi(s).length) vao(s); return m.ok(`Đã xếp ${XK.dv(x.da, x.sp)} lên pallet ${ma}`); }
        if (s.man === "cat") {
          if (!qua) return CK.quet(s, ma, m); if (ma !== DT) return m.loi(ma === DCC ? "Khu CCDC không để thành phẩm" : "Không có khu " + ma);
          s.t.forEach(x => { if (x.da) x.vt = ma; }); s.man = "soat"; return m.ok("Đã cất tại " + ma);
        }
        m.loi("Bước này không cần quét");
      },
      bam(s, v, g, m) {
        if (s.man === "cat" && !qua) { CK.bam(s, v, g, m); return; }
        if (v === "phieu") this.quet(s, n.soNhan, m); if (v === "lui") { if (s.man === "sl") s.man = "dem"; else if (s.man === "dem" && !s.t.some(x => x.da)) s.man = "cho"; else if (s.man === "soat") { s.t.forEach(x => { x.vt = ""; }); vao(s); } }
        if (v === "lien") { const x = s.t[g]; x.vo.forEach(y => { if (!x.qv.includes(y) && x.da < x.sl) { x.qv.push(y); x.da++; } }); m.ok(`Đã nhận ${so(x.da)} / ${XK.dv(x.sl, x.sp)}`); }
        if (v === "ghi") { const x = s.t[s.i], y = doi(m.o("sl")); if (!(y >= 0 && Number.isInteger(y))) return m.loi("Nhập số lượng đếm được"); if (y > x.sl) return m.loi(`Nhiều hơn phiếu ${so(y - x.sl)}. Đếm lại, hoặc báo kho xuất`); x.da = y; x.qv = x.vo.slice(0, y); s.man = "dem"; m.ok(`Đã ghi ${XK.dv(y, x.sp)}`); }
        if (v === "dem") { if (thieu(s).length) { s.man = "lech"; KT.ghi(k, { gui: 1, sx: 1, dl: qua ? 1 : 0, lay: n.lay, doi: n.doi, lech: 1, xl: 0, nhan: s.t.map(x => ({ ...x, vo: x.qv })) }); m.loi("Số đếm khác phiếu"); } else vao(s); }
        if (v === "xn") { s.man = "xong"; KT.ghi(k, { gui: 1, sx: 1, di: 1, dl: qua ? 1 : 0, lay: n.lay, doi: n.doi, xn: 1, nhan: s.t.map(x => ({ ...x, vo: x.qv && x.qv.length ? x.qv : x.vo })) }); m.ok("Phiếu ở trạng thái Chờ đóng lệnh"); }
      }
    });
  };

  /* Thủ kho tự đổi vị trí trong kho: chuyển cả pallet, hoặc tách một phần sang pallet khác */
  window.DoiViTri = () => {
    const TR = ["P04138", "P04139"], P = (s, ma) => s.p.find(x => x.ma === ma), co = s => XK.co(XK.tatCa({ k: "t10v", p: s.p }));
    const CK = CatKhu({ o: "vt2", cam: 1, ds: s => [{ ma: s.sl ? s.sang : s.ma }], loai: v => /^KSX/.test(v) ? "" : loaiVt(v), khu: () => [{ k: "ke" }, { k: "san" }], goi: (s, k) => k === "san" ? "G05" : XK.trong(co(s)).find(v => v !== s.cu),
      ct: s => { const p = P(s, s.ma); return `<p>${SP[p.sp].ten}, lô ${p.lo}</p><p>${s.sl ? `Nhận <b>${XK.dv(s.sl, p.sp)}</b> từ pallet ${p.ma}` : `Đang có <b>${XK.dv(p.sl, p.sp)}</b>, để ở ${s.cu}`}</p>`; },
      loi: (s, ma) => /^KSX/.test(ma) ? "Vị trí này thuộc kho khác, phải lập phiếu chuyển kho" : ma === s.cu && !s.sl ? "Đây là vị trí đang để hàng" : XK.loiVt(ma, co(s), s.sl ? [] : [s.ma]), dat: (s, x, ma) => { s.moi = ma; s.man = "xn"; return "Vị trí mới " + ma; } }), cat = s => s.man === "cach" || s.man === "moi";
    const luu = s => { KT.ghi("t10v", { p: s.p, nk: [...(KT.s("t10v").nk || []), s.nk] }); s.man = "xong"; };
    MayQuet({
      dau: () => ({ man: "cu", cu: "", ma: "", sl: 0, sang: "", moi: "", nk: "", p: XK.v() }),
      ten: s => s.man === "cu" ? "Đổi vị trí" : s.man === "xong" ? "Đã đổi vị trí" : s.ma ? "Pallet " + s.ma : "Vị trí " + s.cu,
      buoc: s => [["Vị trí đang để", "Pallet", "Số lượng", "Vị trí mới", "Xác nhận"], { cu: 0, pallet: 1, cach: 2, lo: 2, sl: 2, sang: 2, moi: 3, xn: 4 }[s.man] ?? 5],
      oquet: s => ({ cu: { nhan: "Quét vị trí đang để hàng", goi: "A07-65-7" }, pallet: { nhan: "Quét mã pallet", goi: "P0..." }, lo: { nhan: "Quét số lô", goi: "Số lô" }, sang: { nhan: "Quét pallet nhận hàng", goi: "P0..." }, })[s.man] || (cat(s) ? CK.oquet(s) : null),
      tro: s => s.man === "sl" ? "sl" : "",
      man(s) {
        const p = P(s, s.ma), ct = p ? the("", "Pallet " + p.ma, `<p>${SP[p.sp].ten}, lô ${p.lo}</p><div class="sl">Đang có<b>${XK.dv(p.sl, p.sp)}</b></div><div class="sl">Đang để ở<b>${s.cu}</b></div>`) : "";
        if (s.man === "cu") return `<p style="font-size:14px;margin:0 0 10px">Thủ kho tự làm, không cần admin kho lập phiếu.</p>` + s.p.map(x => the("", x.vt, `<p>Pallet ${x.ma}, ${SP[x.sp].ten}</p><div class="sl">Đang có<b>${XK.dv(x.sl, x.sp)}</b></div>`)).join("");
        if (s.man === "pallet") return s.p.filter(x => x.vt === s.cu).map(x => the("dang", "Pallet " + x.ma, `<p>${SP[x.sp].ten}, ${XK.dv(x.sl, x.sp)}</p><button class="nho" data-bam="pl:${x.ma}">Chọn pallet này</button>`)).join("");
        if (cat(s)) return CK.man(s) + (s.man === "cach" && !s.c.khu ? `<p class="mq-dem">Chỉ chuyển một phần hàng trên pallet thì bấm nút dưới.</p>` : "");
        if (s.man === "lo") return ct + the("dang", "Lô " + p.lo, `<button class="nho" data-bam="lo:${p.lo}">Chọn lô này</button>`);
        if (s.man === "sl") return ct + `<label class="mq-o">Số lượng chuyển (${SP[p.sp].dv})<input name="sl" class="dang" value="${so(Math.min(p.sl, 200))}" inputmode="numeric" autocomplete="off"><small>Tối đa ${XK.dv(p.sl, p.sp)}</small></label>`;
        if (s.man === "sang") return the("dang", `Chuyển ${XK.dv(s.sl, p.sp)} sang pallet nào?`, "<p>Pallet trống, hoặc pallet lẻ cùng lô để dồn hàng.</p>") + s.p.filter(x => x.ma !== s.ma && x.lo === p.lo).map(x => the("", "Pallet " + x.ma, `<p>Đang có ${XK.dv(x.sl, x.sp)} ở ${x.vt}</p><button class="nho" data-bam="pl:${x.ma}">Chọn pallet này</button>`)).join("");
        if (s.man === "xong") return `<div class="mq-cho"><b>Tồn đã cập nhật</b><span>${s.nk}<br>Không qua phiếu, không cần đóng lệnh.</span></div>`;
        return ct + (s.sl ? the("", `Chuyển ${XK.dv(s.sl, p.sp)}`, `<div class="sl">Sang pallet<b>${s.sang}</b></div>`) : "") + the("du", "Vị trí mới", `<div class="sl">${XK.tang(s.moi)}<b>${s.moi}</b></div>`);
      },
      chan: s => ({ pallet: `<button data-bam="lui">Đổi vị trí khác</button>`, cach: cat(s) && s.c.khu ? CK.chan(s) : `<button data-bam="phan">Chỉ chuyển một phần</button>`, moi: s.man === "moi" ? CK.chan(s) : "", sl: `<button data-bam="lui">Quay lại</button><button class="chinh" data-bam="ghi">Ghi số lượng</button>`, xn: `<button data-bam="lui">Đổi vị trí mới</button><button class="chinh" data-bam="xn">Xác nhận</button>`, xong: `<button data-bam="lai2">Đổi tiếp</button><button class="chinh" data-go="MU-INV-104">Xem tồn</button>` })[s.man] || "",
      viec: s => ({ cu: "<b>Quét vị trí đang để hàng</b>Ví dụ A07-65-7: pallet ở tầng 7, muốn đưa xuống tầng 1.", pallet: "<b>Quét pallet cần chuyển</b>", cach: s.man !== "cach" ? "" : s.c.khu ? CK.viec(s) + " Thử quét A07-61-7 để xem máy báo." : "<b>Chọn khu vực mới</b>Chuyển cả pallet thì chọn giá kệ hoặc mặt sàn. Chuyển một phần thì bấm Chỉ chuyển một phần.", lo: "<b>Quét số lô</b>", sl: "<b>Nhập số lượng chuyển</b>", sang: "<b>Quét pallet nhận</b>Quét P04138 là pallet trống, hoặc pallet lẻ cùng lô để dồn hàng.", moi: s.man === "moi" ? CK.viec(s) : "", xn: "<b>Bấm Xác nhận</b>Tồn đổi ngay theo vị trí mới.", xong: "<b>Đã xong</b>Vị trí mới có hiệu lực ngay." })[s.man],
      nhom: s => cat(s) ? CK.nhom(s) : ({ cu: ["vitri"], pallet: ["pallet"], lo: ["hang"], sang: ["pallet"] })[s.man] || [],
      them: s => cat(s) ? CK.them(s) : [],
      ma: s => ({ phieu: "Đổi vị trí trong kho không dùng phiếu.", pallet: [...s.p.map(x => ({ ma: x.ma, ten: x.vt, mo: `${x.lo}, ${XK.dv(x.sl, x.sp)}`, nghi: cat(s) && x.ma !== (s.sl ? s.sang : s.ma) })), ...TR.filter(t => !P(s, t)).map(ma => ({ ma, ten: "Mã gắn trên pallet", mo: "Pallet trống", nghi: cat(s) ? ma !== s.sang : s.man !== "sang" }))], hang: [...new Set(s.p.map(x => x.lo))].map(ma => ({ ma, ten: "Số lô", mo: SP.MA.ten })), vitri: CK.tem(cat(s) ? s : {}, XK.temVt([...s.p.map(x => x.vt), "A07-65-1", "A07-61-2", "A07-61-7", "G05", "KHY04"], co(s))) }),
      quet(s, ma, m) {
        const p = P(s, s.ma);
        if (s.man === "cu") { if (!s.p.some(x => x.vt === ma)) return m.loi(ma in VT ? `Bản demo chưa có hàng để chuyển ở ${ma}. Thử A07-65-7` : "Không có vị trí " + ma); s.cu = ma; s.man = "pallet"; return m.ok("Vị trí " + ma); }
        if (s.man === "pallet") { const x = P(s, ma); if (!x || x.vt !== s.cu) return m.loi(`Pallet ${ma} không ở vị trí ${s.cu}`); s.ma = ma; s.sl = 0; s.man = "cach"; CK.khoi(s); return m.ok("Pallet " + ma); }
        if (s.man === "lo") { if (ma !== p.lo) return m.loi("Lô " + ma + " không có trên pallet này"); s.man = "sl"; return m.ok("Lô " + ma); }
        if (s.man === "sang") { const x = P(s, ma); if (ma === s.ma) return m.loi("Đây là pallet đang lấy hàng"); if (!x && !TR.includes(ma)) return m.loi("Không có mã pallet " + ma); if (x && x.lo !== p.lo) return m.loi("Chỉ dồn hàng cùng lô"); if (x && x.sl + s.sl > SP[x.sp].pl) return m.loi(`Pallet ${ma} không đủ chỗ`); s.sang = ma; if (x) { s.moi = x.vt; s.man = "xn"; return m.ok(`Dồn vào pallet ${ma} đang ở ${x.vt}`); } s.man = "moi"; CK.khoi(s); return m.ok("Pallet trống " + ma); }
        if (cat(s)) return CK.quet(s, ma, m);
        m.loi("Bước này không cần quét");
      },
      bam(s, v, g, m) {
        const p = P(s, s.ma);
        if (cat(s) && CK.bam(s, v, g, m)) return;
        if (v === "lui") { if (s.man === "pallet") s.man = "cu"; else if (s.man === "cach") { s.man = "pallet"; s.ma = ""; } else if (s.man === "lo") { s.sl = 0; s.man = "cach"; CK.khoi(s); } else if (s.man === "sl") s.man = "lo"; else if (s.man === "sang") s.man = "sl"; else if (s.man === "moi") s.man = "sang"; else if (s.man === "xn") { s.moi = ""; if (s.sl) s.man = "sang"; else { s.man = "cach"; CK.khoi(s); } } }
        if (v === "pl" || v === "lo") this.quet(s, g, m); if (v === "phan") s.man = "lo"; if (v === "lai2") Object.assign(s, this.dau());
        if (v === "ghi") { const x = doi(m.o("sl")); if (!(x > 0 && x < p.sl)) return m.loi(x === p.sl ? "Chuyển hết thì chọn chuyển cả pallet" : `Số lượng phải nhỏ hơn ${XK.dv(p.sl, p.sp)}`); s.sl = x; s.man = "sang"; m.ok(`Chuyển ${XK.dv(x, p.sp)}`); }
        if (v === "xn") { if (s.sl) { p.sl -= s.sl; const x = P(s, s.sang); if (x) { x.sl += s.sl; x.moi = true; } else s.p.push({ ...p, ma: s.sang, vt: s.moi, sl: s.sl, moi: true }); p.moi = true; s.nk = `Chuyển ${XK.dv(s.sl, p.sp)} từ pallet ${s.ma} sang ${s.sang}, để ở ${s.moi}.`; } else { p.vt = s.moi; p.moi = true; s.nk = `Pallet ${s.ma} chuyển từ ${s.cu} sang ${s.moi}.`; } luu(s); m.ok("Đã cập nhật tồn"); }
      }
    });
  };
})();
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
