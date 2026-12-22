/* Giyu — portfolio v3 */
(() => {
const B = document.body;
const CFG = document.querySelector("[data-page]") || B;
const ROOT = CFG.dataset.root || "";
const PAGE = CFG.dataset.page || "home";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const src = p => /^https?:/.test(p) ? p : ROOT + p;
const songURL = s => `${ROOT}works/${s.key}.html`;
const nico = s => s.nico ? `https://www.nicovideo.jp/watch/${s.nico}` : SITE.niconico;
const ALL = SONGS.map((s, i) => ({ ...s, no: String(i + 1).padStart(2, "0") }));
const NEW = [...ALL].reverse();
const AR = '<span class="arrow" aria-hidden="true">↗</span>';

/* ---------- ヘッダー・フッター ---------- */
const NAV = [["works", "works.html", "Works"], ["about", "about.html", "About"], ["request", "request.html", "Request"], ["contact", "contact.html", "Contact"]];
B.insertAdjacentHTML("afterbegin", `
<header class="hd pad"><a class="hd__logo" href="${ROOT}index.html">Giyu</a>
  <nav aria-label="メイン"><ul>${NAV.map(([k, h, t]) => `<li><a href="${ROOT}${h}" ${PAGE === k || (k === "works" && PAGE === "song") ? 'aria-current="page"' : ""}>${t}</a></li>`).join("")}</ul></nav>
</header>
<div class="toast" id="toast" role="status" aria-live="polite"></div>`);
B.insertAdjacentHTML("beforeend", `
<footer class="ft dark pad">
  <div class="ft__top">
    <p class="mono">Vocaloid P<br>Lyrics / Music / Arrangement / MV</p>
    <ul>${[["index.html", "Top"], ...NAV.map(n => [n[1], n[2]])].map(([h, t]) => `<li><a href="${ROOT}${h}">${t}</a></li>`).join("")}
      <li><a href="${SITE.x}" target="_blank" rel="noopener">X ↗</a></li><li><a href="${SITE.niconico}" target="_blank" rel="noopener">niconico ↗</a></li></ul>
  </div>
  <div class="ft__name" aria-hidden="true">Gi<span>y</span>u</div>
  <div class="ft__bottom mono"><span>© ${new Date().getFullYear()} Giyu</span><span>${SONGS.length} works</span></div>
</footer>`);

let tt;
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); };
async function copy(text, msg) {
  try { await navigator.clipboard.writeText(text); toast(msg); }
  catch (e) { const a = document.createElement("textarea"); a.value = text; B.appendChild(a); a.select(); try { document.execCommand("copy"); toast(msg); } catch (_) { toast("コピーできませんでした"); } a.remove(); }
}

/* ---------- 部品 ---------- */
const img = s => `<img src="${esc(src(s.image))}" alt="" loading="lazy" onerror="this.remove()"><span class="ph">${esc(s.title)}</span>`;
const work = (s, big) => `
  <a class="work rv ${big ? "work--big" : ""}" href="${songURL(s)}">
    <div class="work__img">${img(s)}<span class="work__no">${s.no}</span><span class="work__play">VIEW ↗</span></div>
    <div class="work__meta mono"><span>${esc(s.date)}</span><span class="num">${s.mv ? "Music / MV" : "Music"}</span></div>
    <h3 class="work__title">${esc(s.title)} <span style="font-weight:500;color:var(--mute)">/ ${esc(s.vocal)}</span></h3>
  </a>`;
const head = (n, label, word, sub, extra = "") => `
  <div class="sec__head rv"><div><div class="sec__label mono"><span class="num">${n}</span><span>${label}</span></div>
  <h2 class="giant">${word}</h2></div><div>${sub ? `<p class="sec__sub">${sub}</p>` : ""}${extra}</div></div>`;
const pageHead = (n, label, word, sub) => `<section class="ph-head pad"><div class="sec__label mono"><span class="num">${n}</span><span>${label}</span></div><h1 class="giant">${word}</h1>${sub ? `<p>${sub}</p>` : ""}</section>`;
const yen = n => "¥" + (Math.round(n / 1000) * 1000).toLocaleString("ja-JP");
const signYen = n => (n < 0 ? "−" : "+") + yen(Math.abs(n));

const newsHTML = () => typeof NEWS === "undefined" || !NEWS.length ? "" : `
  <section class="news pad rv" aria-label="お知らせ"><div class="news__lb mono"><span class="num">News</span><span>お知らせ</span></div>
    <ul>${NEWS.slice(0, 3).map(n => { const t = `<time class="mono">${esc(n.date)}</time><b>${esc(n.text)}</b>`;
      return `<li>${n.url ? `<a href="${esc(n.url)}" target="_blank" rel="noopener">${t}${AR}</a>` : `<span>${t}</span>`}</li>`; }).join("")}</ul></section>`;

/* ---------- ページ ---------- */
const R = {};

R.home = () => {
  const L = NEW.find(s => s.key === SITE.featured) || NEW[0];
  const tag = L === NEW[0] ? "Latest" : "Pick up";
  $("main").innerHTML = `
  <section class="hero">
    <img class="hero__img" src="${esc(src(L.image))}" alt=""${L.focus ? ` style="object-position:${esc(L.focus)}"` : ""}>
    <div class="hero__in pad">
      <div><h1 class="hero__name">Giyu</h1>
        <div class="hero__sub"><span class="mono">Vocaloid P</span><p>作詞・作曲・編曲・MV</p></div></div>
      <a class="latest" href="${L.youtube ? `https://youtu.be/${esc(L.youtube)}` : nico(L)}" target="_blank" rel="noopener" aria-label="${esc(L.title)}を${L.youtube ? "YouTube" : "ニコニコ動画"}で再生"><span class="mono">${tag} — ${esc(L.date)}</span><b>${esc(L.title)} ${AR}</b></a>
    </div>
  </section>
  <div class="ticker" aria-hidden="true"><div>${Array(2).fill(NEW.map(s => `<span>${esc(s.title)} / ${esc(s.vocal)}</span><i>✦</i>`).join("")).join("")}</div></div>
${newsHTML()}
  <section class="sec pad">
    ${head("001", "Works", "Works", "", `<a class="more" href="works.html">View all ${AR}</a>`)}
    <div class="feature">${work(NEW[0], true)}<div class="col">${NEW.slice(1, 3).map(s => work(s)).join("")}</div></div>
  </section>

  <section class="sec dark pad">
    ${head("002", "Request", "Request", "楽曲制作・MV制作のご依頼を受け付けています。")}
    <div class="about rv">
      <div><ul class="rows">${ESTIMATE.parts.map(t => `<li><b>${esc(t.name)}</b><span class="mono">${({ lyrics: "Lyrics", compose: "Music", arrange: "Arrange", mv: "Movie" })[t.id] || ""}</span></li>`).join("")}</ul></div>
      <div><p style="font-weight:600">作詞・作曲・編曲・MVを組み合わせてご依頼いただけます。内容や納期はご依頼ページをご覧ください。</p>
      ${REQUEST.open ? '<p class="status"><i></i>受付中</p>' : ""}
      <p style="margin-top:28px"><a class="more" href="request.html">Request ${AR}</a></p></div>
    </div>
  </section>

  <section class="sec pad">
    ${head("003", "Contact", "Contact", "ご依頼・ご連絡は X の DM へ。")}
    ${linksHTML()}
  </section>`;
};

R.works = () => {
  $("main").innerHTML = `${pageHead("001", "Works", "Works", "")}
  <section class="pad" style="padding-bottom:clamp(90px,12vw,150px)"><div class="grid">${NEW.map(s => work(s)).join("")}</div></section>`;
};

R.song = () => {
  const i = ALL.findIndex(s => s.key === CFG.dataset.song), s = ALL[i]; if (!s) return;
  document.title = `${s.title} | Giyu（ボカロP）`;
  const prev = ALL[i - 1], next = ALL[i + 1];
  const watch = s.youtube ? `https://youtu.be/${esc(s.youtube)}` : nico(s);
  const player = `<img src="${esc(src(s.image))}" alt="${esc(s.title)}">
    <a class="player__play" href="${watch}" target="_blank" rel="noopener" aria-label="${esc(s.title)}を${s.youtube ? "YouTube" : "ニコニコ動画"}で再生"><span>▶</span><em class="mono">Play on ${s.youtube ? "YouTube" : "niconico"} ↗</em></a>`;
  $("main").innerHTML = `
  <section class="song-top pad">
    <div class="sec__label mono"><span class="num">${s.no}</span><a href="${ROOT}works.html">Works</a></div>
    <h1>${esc(s.title)}</h1><p class="en mono">${esc(s.en)}</p>
    <div class="player">${player}</div>
  </section>
  <section class="song-info pad">
    <div class="rv">${s.text ? `<p>${esc(s.text)}</p>` : ""}</div>
    <div class="rv">
      <dl class="data"><dt class="mono">Release</dt><dd>${esc(s.date)}</dd><dt class="mono">Vocal</dt><dd>${esc(s.vocal)}</dd>
      <dt class="mono">Music</dt><dd>Giyu</dd>${s.mv ? `<dt class="mono">Movie</dt><dd>${esc(s.mv)}</dd>` : ""}${s.note ? `<dt class="mono">Note</dt><dd>${esc(s.note)}</dd>` : ""}</dl>
      <div class="btns"><a class="btn" href="${nico(s)}" target="_blank" rel="noopener">niconico ${AR}</a>
      ${s.youtube ? `<a class="btn" href="https://youtu.be/${esc(s.youtube)}" target="_blank" rel="noopener">YouTube ${AR}</a>` : `<span class="btn off">YouTube 準備中</span>`}</div>
    </div>
  </section>
  <nav class="pager pad" aria-label="ほかの曲" style="margin-inline:max(var(--px),env(safe-area-inset-left,0px));padding:0">
    ${prev ? `<a href="${songURL(prev)}"><span class="mono">← Prev</span><b>${esc(prev.title)}</b></a>` : "<span></span>"}
    ${next ? `<a class="r" href="${songURL(next)}"><span class="mono">Next →</span><b>${esc(next.title)}</b></a>` : `<span class="r"><span class="mono">Next</span><b style="color:var(--mute)">制作中</b></span>`}
  </nav>`;
};

R.about = () => {
  const news = (typeof NEWS === "undefined" ? [] : NEWS).filter(n => n.history).map(n => ({ t: n.date, b: n.history, h: n.url, ext: true }));
  const hist = [{ t: "2025", b: "活動開始" }, ...ALL.map(s => ({ t: s.date, b: `「${s.title}」`, n: s.note, h: songURL(s) })), ...news].sort((a, b) => a.t < b.t ? -1 : a.t > b.t ? 1 : 0).reverse();
  $("main").innerHTML = `${pageHead("—", "About", "Giyu", "").replace("</h1>", `</h1><p class="ph-role mono">Vocaloid P</p>`)}
  <section class="pad" style="padding-bottom:clamp(90px,12vw,150px)">
    <div class="about">
      <div class="rv"><p class="about__text">${esc(SITE.about)}</p>
        ${REQUEST.tools.length ? `<div class="sec__label mono" style="margin-top:48px"><span class="num">Tools</span></div><p style="font-size:14px">${REQUEST.tools.map(esc).join(" / ")}</p>` : ""}</div>
      <div class="rv"><div class="sec__label mono"><span class="num">History</span></div>
        <ul class="hist">${hist.map(h => `<li><time>${esc(h.t)}</time><div><b>${h.h ? `<a href="${esc(h.h)}"${h.ext ? ' target="_blank" rel="noopener"' : ""}>${esc(h.b)}</a>` : esc(h.b)}</b>${h.n ? `<small>${esc(h.n)}</small>` : ""}</div></li>`).join("")}</ul></div>
    </div>
  </section>`;
};

R.request = () => {
  const list = (a, empty) => a.length ? `<ul class="plain">${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : `<ul class="plain"><li class="tbd">${empty}</li></ul>`;
  const SUBMIT = ["活動名（活動がわかる SNS の URL）", "曲名（あれば）・ご依頼内容", "ご予算", "納期・投稿予定日", "参考にしたい曲や映像"];
  $("main").innerHTML = `${pageHead("002", "Request", "Request", "楽曲制作・MV制作のご依頼について")}
  <section class="pad" style="padding-bottom:clamp(90px,12vw,150px)">
    <div class="block rv"><h2>料金の目安<small class="mono" style="color:var(--mute)">Estimate</small></h2>
      <div>${REQUEST.open ? '<p class="status" style="margin:0 0 22px"><i></i>受付中</p>' : ""}<div class="est" id="est"></div></div></div>
    <div class="block rv"><h2>制作期間<small class="mono" style="color:var(--mute)">Schedule</small></h2>
      ${list([REQUEST.period && `通常の制作期間：${REQUEST.period}`, REQUEST.rush && `お急ぎの場合：${REQUEST.rush}`].filter(Boolean), "準備中")}</div>
    <div class="block rv"><h2>納品形式<small class="mono" style="color:var(--mute)">Delivery</small></h2>${list(REQUEST.delivery, "準備中")}</div>
    <div class="block rv"><h2>権利について<small class="mono" style="color:var(--mute)">Rights</small></h2>${list(REQUEST.rights, "準備中")}</div>
    <div class="block rv"><h2>ご依頼のときに<small class="mono" style="color:var(--mute)">Submit</small></h2>
      <div>${list(SUBMIT)}<button class="copybtn" id="cp">項目をコピー ↗</button></div></div>
    <div class="block rv"><h2>ご連絡先<small class="mono" style="color:var(--mute)">Contact</small></h2>
      <div><p style="font-size:14px">X の DM からご連絡ください。</p><p style="margin-top:14px"><a class="more" href="${SITE.x}" target="_blank" rel="noopener">${esc(SITE.xHandle)} ${AR}</a></p></div></div>
  </section>`;
  estimator($("#est"));
  $("#cp").addEventListener("click", () => copy(SUBMIT.map(x => `・${x.replace(/（.*）/, "")}：`).join("\n"), "コピーしました。DMに貼り付けて使ってください"));
};

R.contact = () => {
  $("main").innerHTML = `${pageHead("003", "Contact", "Contact", "ご依頼・ご連絡は X の DM へお気軽にどうぞ。")}
  <section class="pad" style="padding-bottom:clamp(90px,12vw,150px)">${linksHTML()}</section>`;
};

function estimator(el) {
  const E = ESTIMATE, st = { parts: new Set(["compose", "arrange"]), len: "full", sch: 0, use: 0, opt: new Set(), voice: 0 };   // voice: 0〜 = ボカロの番号, "g" = 仮歌
  const btn = (k, v, name, sub, on, closed) =>
    `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${on}" ${closed ? "disabled" : ""}>${esc(name)}${sub ? `<small>${esc(sub)}</small>` : ""}</button>`;
  const row = (label, inner, note = "", off = false) => `<div class="est__row${off ? " est__row--off" : ""}" ${off ? 'aria-disabled="true"' : ""}><span class="est__lb">${label}${note ? `<small${off === null ? ' style="visibility:hidden"' : ""}>${note}</small>` : ""}</span><div class="est__opts">${inner}</div></div>`;
  const calc = () => {
    const parts = E.parts.filter(p => st.parts.has(p.id)); if (!parts.length) return null;
    const has = { music: parts.some(p => p.kind === "music"), mv: parts.some(p => p.kind === "mv") };
    const V = E.vocal, guide = !!(V && has.music && st.voice === "g");
    const vocalPrice = guide ? V.guide.add : 0;
    const base = parts.reduce((a, p) => a + p.price[st.len], 0) + vocalPrice;
    const s = E.schedule[st.sch], u = E.use[st.use];
    const rush = base * (s.rate - 1), biz = (base + rush) * (u.rate - 1);
    const opts = E.options.filter((o, i) => st.opt.has(i) && has[o.for]);
    const add = opts.reduce((a, o) => a + o.add, 0);
    return { parts, has, base, s, u, rush, biz, opts, guide, vocalPrice, total: base + rush + biz + add };
  };
  const draw = () => {
    const r = calc(), len = E.length.find(x => x.id === st.len);
    el.innerHTML = `
      ${row("ご依頼の内容", (E.bundle ? btn("bundle", "1", E.bundle.name, E.bundle.sub, E.bundle.ids.every(id => st.parts.has(id))) + '<span class="est__sep" aria-hidden="true"></span>' : "") + E.parts.map(p => btn("part", p.id, p.name, "", st.parts.has(p.id))).join(""), "複数選べます")}
      ${E.vocal ? (() => { const mus = !!(r && r.has.music), G = E.vocal.guide;
        return row("使用ボーカル", E.vocal.voices.map((v, i) => btn("voice", i, v, "", mus && i === st.voice, !mus)).join("")
             + (G ? '<span class="est__sep" aria-hidden="true"></span>' + btn("voice", "g", G.name, (G.sub ? G.sub + "・" : "") + signYen(G.add), mus && st.voice === "g", !mus) : ""), "作詞・作曲・編曲を選ぶと選べます", mus ? null : true); })() : ""}
      ${row("曲の長さ", E.length.map(x => btn("len", x.id, x.name, x.sub, x.id === st.len)).join(""))}
      ${row("納期", E.schedule.map((x, i) => btn("sch", i, x.name, x.closed ? "現在受付停止中" : x.sub, i === st.sch, x.closed)).join(""))}
      ${row("用途", E.use.map((x, i) => btn("use", i, x.name, "", i === st.use)).join(""))}
      ${r ? (() => { const o = E.options.map((x, i) => ({ ...x, i })).filter(x => r.has[x.for]);
          return o.length ? row("オプション", o.map(x => btn("opt", x.i, x.name, x.add ? "+" + yen(x.add) : "無料", st.opt.has(x.i))).join(""), "複数選べます") : ""; })() : ""}
      ${r ? `
      <div class="est__result" aria-live="polite">
        <div class="est__total"><span class="mono">目安</span><output>${yen(r.total)}<small>〜</small></output></div>
        <ul class="est__break">
          ${r.parts.map(p => `<li><span>${esc(p.name)}（${esc(len.name)}）</span><span class="mono">${yen(p.price[st.len])}</span></li>`).join("")}
          ${r.has.music && E.vocal ? (r.guide ? `<li><span>仮歌</span><span class="mono">${signYen(r.vocalPrice)}</span></li>` : `<li><span>ボカロ歌唱（${esc(E.vocal.voices[st.voice])}）</span><span class="mono">込み</span></li>`) : ""}
          ${r.rush ? `<li><span>お急ぎ料金</span><span class="mono">+${yen(r.rush)}</span></li>` : ""}
          ${r.biz ? `<li><span>企業・商用</span><span class="mono">+${yen(r.biz)}</span></li>` : ""}
          ${r.opts.map(o => `<li><span>${esc(o.name)}</span><span class="mono">${o.add ? "+" + yen(o.add) : "無料"}</span></li>`).join("")}
        </ul>
        <p class="est__note">あくまで目安です。曲の内容や修正の回数によって前後します。正式な金額はご相談のうえでお見積もりします。</p>
        <div class="btns"><button class="btn" id="estCopy">内容をコピー ↗</button><a class="btn" href="${SITE.x}" target="_blank" rel="noopener">X の DM へ ${AR}</a></div>
      </div>` : `<p class="est__hint">作詞・作曲・編曲・MVから、ひとつ以上選んでください。</p>`}`;
    const cp = $("#estCopy", el);
    if (cp) cp.onclick = () => copy(["Giyuさん、ご依頼の相談です。", "",
      `・内容：${r.parts.map(p => p.name).join("・")}`, ...(r.has.music && E.vocal ? [`・使用ボーカル：${r.guide ? "仮歌" : E.vocal.voices[st.voice]}`] : []), `・曲の長さ：${len.name}（${len.sub}）`, `・納期：${r.s.name}（${r.s.sub}）`, `・用途：${r.u.name}`,
      `・オプション：${r.opts.map(o => o.name).join("、") || "なし"}`, `・サイトの目安：${yen(r.total)}〜`, "", "（曲の内容・参考曲・投稿予定日など）"].join("\n"),
      "コピーしました。DMに貼り付けてください");
  };
  el.addEventListener("click", e => {
    const b = e.target.closest("button[data-k]"); if (!b || b.disabled) return;
    const { k, v } = b.dataset;
    if (k === "part") st.parts.has(v) ? st.parts.delete(v) : st.parts.add(v);
    else if (k === "bundle") { const all = E.bundle.ids.every(id => st.parts.has(id)); E.bundle.ids.forEach(id => all ? st.parts.delete(id) : st.parts.add(id)); }
    else if (k === "opt") { const n = +v; st.opt.has(n) ? st.opt.delete(n) : st.opt.add(n); }
    else if (k === "voice") st.voice = v === "g" ? "g" : +v;
    else if (k === "len") st.len = v; else if (k === "sch") st.sch = +v; else if (k === "use") st.use = +v;
    draw();
  });
  draw();
}

function linksHTML() {
  const L = [["X", SITE.x, SITE.xHandle], ["niconico", SITE.niconico, "ニコニコ動画"], ["YouTube", SITE.youtube, "チャンネル"], ["Mail", SITE.mail && "mailto:" + SITE.mail, SITE.mail]];
  return `<ul class="links rv">${L.map(([n, h, d]) => h
    ? `<li><a href="${h}" target="_blank" rel="noopener"><b>${n}</b><em>${esc(d)}</em>${AR}</a></li>`
    : `<li><span><b>${n}</b><em>準備中</em><span></span></span></li>`).join("")}</ul>`;
}

/* ---------- 起動 ---------- */
if (!$("main")) B.insertAdjacentHTML("afterbegin", "<main></main>");
(R[PAGE] || R.home)();
$(".ft").before($("main"));
const hd = $(".hd"), hero = $(".hero");
const hdState = () => hd.classList.toggle("on-hero", !!hero && hero.getBoundingClientRect().bottom > 60);
hdState(); addEventListener("scroll", hdState, { passive: true });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove("pre"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
$$(".rv").forEach(el => { if (el.getBoundingClientRect().top > innerHeight * .95) { el.classList.add("pre"); io.observe(el); } });
})();
