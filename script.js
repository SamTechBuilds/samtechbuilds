(() => {
  const S = window.SITE;
  // If config.js did not load, the content sections would stay empty and the scroll-reveal styles
  // would keep the rest of the page invisible. Show the static page and a clear way to get in touch.
  if (!S) { console.error("config.js failed to load"); window.STB_LOAD_FAILED && window.STB_LOAD_FAILED(); return; }
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lis = (a, cls = "") => `<ul class="${cls}">${a.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
  const fill = (key, html) => { const el = $(`[data-render="${key}"]`); if (el) el.innerHTML = html; };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Render content from config.js ----------
  // Map older service names (links, bookmarks, case-study links) to the current form options.
  const svcName = (v) => { let n = v, i = 0; while (S.serviceAliases && S.serviceAliases[n] && i++ < 3) n = S.serviceAliases[n]; return n; };
  // One status vocabulary for every project and product (see SITE.statuses in config.js).
  const badge = (st) => { const code = (S.statuses || {})[st]; return code ? `<span class="st-badge st-${code}"><i aria-hidden="true"></i>${esc(st)}</span>` : ""; };
  const arrow = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  // ---------- Section 2: business challenges ----------
  fill("challenges", S.challenges.map((c, i) => `
    <li class="chal reveal"><span class="chal-n" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <h3>${esc(c.t)}</h3><p class="chal-q">${esc(c.q)}</p><p class="chal-a"><b>What we build</b>${esc(c.a)}</p>
      ${c.ex ? `<a class="chal-ex" href="${esc(c.ex.href)}">${esc(c.ex.label)}${arrow}</a>` : ""}</li>`).join(""));

  // ---------- Section 3: signature projects ----------
  // Each flagship has its own interface preview, built from that product's real modules (illustrative, not a screenshot).
  const PREV = {
    ops: `<div class="pv pv-ops" aria-hidden="true"><div class="pv-in">
      <div class="o-top"><b class="o-logo"><i></i>OpsPulse</b><span class="o-tabs"><span class="on">Overview</span><span>Imports</span><span>SLA</span><span>Reports</span></span><em class="o-range">Jul – Sep</em></div>
      <div class="o-kpis"><div><small>Records</small><b>12,480</b><s class="up">+4.2%</s></div><div><small>On time</small><b>94.1%</b><s class="up">+1.8 pts</s></div><div><small>SLA breaches</small><b>37</b><s class="dn">−9</s></div><div><small>Avg TAT</small><b>2.4 d</b><s>steady</s></div></div>
      <div class="o-main"><div class="o-card o-chart"><p>Throughput vs target</p>
        <svg viewBox="0 0 300 110" preserveAspectRatio="none"><path class="g" d="M0 27H300M0 55H300M0 83H300"/><path class="t" d="M0 60 L300 38"/><path class="a" d="M0 78 L30 70 L60 74 L90 56 L120 60 L150 44 L180 50 L210 34 L240 40 L270 26 L300 30 L300 110 L0 110Z"/><path class="l" d="M0 78 L30 70 L60 74 L90 56 L120 60 L150 44 L180 50 L210 34 L240 40 L270 26 L300 30"/></svg>
        <span class="o-leg"><i class="l"></i>Actual<i class="t"></i>Target</span></div>
        <div class="o-card o-dept"><p>SLA by department</p><ul><li><span>Support</span><u style="--w:96%"></u><em>96%</em></li><li><span>Dispatch</span><u style="--w:91%"></u><em>91%</em></li><li><span>Billing</span><u style="--w:88%"></u><em>88%</em></li><li class="lo"><span>Returns</span><u style="--w:74%"></u><em>74%</em></li></ul></div></div>
      <div class="o-foot"><span><i></i>ops_sep.xlsx imported</span><span>3 rows rejected · 0 duplicates</span></div></div></div>`,
    edu: `<div class="pv pv-edu" aria-hidden="true"><div class="pv-in">
      <aside class="e-side"><b>C</b><i class="on"></i><i></i><i></i><i></i><i></i></aside>
      <div class="e-main"><div class="e-top"><div><small>Tuesday · Batch overview</small><b>Good morning</b></div><span class="e-search">Search students</span></div>
        <div class="e-stats"><div><b>18</b><small>New enquiries</small></div><div><b>12</b><small>Admissions</small></div><div><b>92%</b><small>Attendance</small></div></div>
        <p class="e-h">Admissions pipeline</p>
        <div class="e-pipe"><div><h6>Enquiry<i>6</i></h6><span class="e-st"><i style="--c:#f59e0b">AR</i>Arjun<em>Grade 10</em></span><span class="e-st"><i style="--c:#ec4899">MK</i>Meera<em>Grade 8</em></span><span class="e-st"><i style="--c:#6366f1">KS</i>Kavin<em>Grade 9</em></span></div>
          <div><h6>Follow-up<i>3</i></h6><span class="e-st"><i style="--c:#0ea5e9">SV</i>Sanjay<em>Call today</em></span><span class="e-st"><i style="--c:#f97316">DP</i>Divya<em>Visit Fri</em></span></div>
          <div class="ok"><h6>Admitted<i>4</i></h6><span class="e-st"><i style="--c:#14b8a6">NF</i>Nila<em>Fees paid</em></span><span class="e-st"><i style="--c:#8b5cf6">RT</i>Rahul<em>Part paid</em></span></div></div>
        <div class="e-att"><span>Batch A · today</span><span class="e-dots"><i></i><i></i><i></i><i class="x"></i><i></i><i></i><i></i><i></i><i class="x"></i><i></i><i></i><i></i></span><em>₹4,500 fees due</em></div></div></div></div>`,
    retail: `<div class="pv pv-retail" aria-hidden="true"><div class="pv-in">
      <div class="r-top"><b class="r-logo">SSP</b><span class="r-search">Search SKU or product</span><span class="r-btn">+ New invoice</span></div>
      <div class="r-tabs"><span class="on">All items</span><span>Spares</span><span>Lubricants</span><span>Accessories</span></div>
      <div class="r-grid">
        <div class="r-item"><i class="r-img s1" data-c="BP"></i><b>Brake pad set</b><small>SKU BP-204</small><span class="r-meta"><em>₹640</em><span>42 in stock</span></span><u style="--w:72%"></u></div>
        <div class="r-item lo"><i class="r-img s2" data-c="CC"></i><b>Clutch cable</b><small>SKU CC-118</small><span class="r-meta"><em>₹280</em><span class="r-low">Low · 4</span></span><u style="--w:12%"></u></div>
        <div class="r-item"><i class="r-img s3" data-c="EO"></i><b>Engine oil 1L</b><small>SKU EO-010</small><span class="r-meta"><em>₹455</em><span>86 in stock</span></span><u style="--w:88%"></u></div>
        <div class="r-item"><i class="r-img s4" data-c="CK"></i><b>Chain kit</b><small>SKU CK-330</small><span class="r-meta"><em>₹1,890</em><span>17 in stock</span></span><u style="--w:46%"></u></div>
        <div class="r-item"><i class="r-img s5" data-c="SP"></i><b>Spark plug</b><small>SKU SP-021</small><span class="r-meta"><em>₹190</em><span>64 in stock</span></span><u style="--w:80%"></u></div>
        <div class="r-item"><i class="r-img s6" data-c="MR"></i><b>Mirror pair</b><small>SKU MR-402</small><span class="r-meta"><em>₹720</em><span>23 in stock</span></span><u style="--w:52%"></u></div></div>
      <div class="r-foot"><div><small>Today's sales</small><b>₹18,420</b><s>▲ 12%</s></div><div class="r-inv"><span>INV-1042</span><span>₹2,180</span><em>Paid</em></div></div></div></div>`,
  };
  const liveBtn = (f) => `<a class="btn btn-sm flag-live" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer" aria-label="Live Demo: ${esc(f.name)} (opens in a new tab)">Live Demo</a>`;
  const media = (f) => `<div class="flag-media" role="img" aria-label="Illustrative interface preview of ${esc(f.name)}">${PREV[f.theme] || ""}<span class="pv-note">Illustrative preview</span></div>`;
  fill("flagship", S.featured.map((f, i) => `
    <article class="flag flag-${esc(f.theme)}${i === 0 ? " flag-lead" : ""} reveal" id="flag-${esc(f.key)}" aria-labelledby="flag-${esc(f.key)}-h">
      ${media(f)}
      <div class="flag-body"><p class="flag-meta"><span class="flag-cat">${esc(f.category)}</span>${badge(f.status)}</p>
        <h3 id="flag-${esc(f.key)}-h">${esc(f.name)}</h3><p class="flag-purpose">${esc(f.purpose)}</p>
        ${lis(f.highlights, "flag-hl")}
        ${f.page ? `<a class="flag-more" href="${esc(f.page)}">${esc(f.pageLabel || "Learn more")}${arrow}</a>` : ""}
        <div class="plinks">${liveBtn(f)}<button class="btn btn-ghost btn-sm" type="button" data-open="${esc(f.key)}" aria-label="Explore project: ${esc(f.name)}">Explore Project</button></div></div></article>`).join(""));
  // Hero composition: the three products' own interfaces, layered (decorative).
  fill("hero-stack", S.featured.map((f) => `<div class="hv-win hv-${esc(f.theme)}"><div class="hv-bar"><i></i><i></i><i></i><span>${esc(f.name)}</span></div>${PREV[f.theme] || ""}</div>`).join(""));

  const dlg = $("#pd"), sec = (t, b) => `<section><h4>${t}</h4>${b}</section>`;
  const openP = (k) => {
    const f = S.featured.find((x) => x.key === k); if (!f || !dlg.showModal) return;
    $("#pd-body").innerHTML = `<div class="pd-pv flag-${esc(f.theme)}">${media(f).replace("Illustrative preview", "Illustrative preview, not a screenshot")}</div><div class="pd-txt"><p class="kind">${esc(f.category)}</p><h3 id="pd-t">${esc(f.name)}</h3><p class="lead">${esc(f.tagline)}</p>
      ${sec("Product overview", `<p>${esc(f.desc)}</p>`)}${sec("The business problem", `<p>${esc(f.problem)}</p>`)}${sec("The solution", `<p>${esc(f.solution)}</p>`)}
      ${sec("Main features", lis(f.features, "ticks two"))}${sec("Technology", lis(f.tech, "tags"))}<div class="plinks">${liveBtn(f).replace("flag-live", "btn-primary")}<button class="btn btn-ghost btn-sm" type="button" data-close>Close</button></div></div>`;
    dlg.showModal(); document.documentElement.classList.add("lock"); dlg.scrollTop = 0;
  };
  document.addEventListener("click", (e) => { const o = e.target.closest("[data-open]"); if (o) openP(o.dataset.open); if (e.target.closest("#pd [data-close]")) dlg.close(); });
  $("#pdClose").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => document.documentElement.classList.remove("lock"));

  // ---------- Section 4: services in three tiers ----------
  fill("service-tiers", S.serviceTiers.map((t) => `
    <details class="tier tier-${esc(t.id)} reveal" id="svc-${esc(t.id)}" open>
      <summary class="tier-head"><p class="tier-kind">${esc(t.kind)}<span class="tier-n">${t.items.length} services</span></p><h3 id="svc-${esc(t.id)}-h">${esc(t.name)}</h3><p>${esc(t.note)}</p><span class="tier-tog" aria-hidden="true"></span></summary>
      <ul class="tier-list">${t.items.map((it) => `<li><a href="#contact" data-service="${esc(it.t)}"><span class="tier-t">${esc(it.t)}</span><span class="tier-d">${esc(it.d)}</span><span class="tier-go" aria-hidden="true">${arrow}</span><span class="sr-only"> — discuss this service</span></a></li>`).join("")}</ul>
    </details>`).join(""));

  const tierMQ = matchMedia("(max-width: 760px)");
  const setTiers = () => $$(".tier").forEach((d) => { d.open = !tierMQ.matches || d.classList.contains("tier-core"); });
  setTiers(); tierMQ.addEventListener("change", setTiers);
  // On wider screens every tier stays open: the header is not a toggle there.
  $$(".tier > summary").forEach((sm) => sm.addEventListener("click", (e) => { if (!tierMQ.matches) e.preventDefault(); }));

  // ---------- Section 7: STB Labs preview (4–6 projects; the rest on /labs/) ----------
  const PV = {
    dash: '<div class="mw"><div class="mw-top"><i></i><i></i><i></i></div><div class="mw-body"><div class="sk"><b></b><b></b><b></b></div><div class="bars"><b style="--h:40%"></b><b style="--h:70%"></b><b style="--h:52%"></b><b style="--h:88%"></b><b style="--h:62%"></b><b style="--h:80%"></b></div></div></div>',
    stream: '<div class="mw"><div class="mw-top"><i></i><i></i><i></i></div><div class="mw-body"><div class="player"><i></i></div><div class="seek"><b></b></div></div></div>',
    flow: '<div class="mw"><div class="mw-top"><i></i><i></i><i></i></div><div class="mw-body"><div class="cols"><div><b></b><b></b></div><div><b></b></div><div><b></b><b></b><b></b></div></div></div></div>',
    mobile: '<div class="phone"><b></b><b></b><b class="s"></b><b class="a"></b></div>',
    grid: '<div class="dots"><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b></div>',
  };
  const labTile = (p) => `
    <li class="lab-card" data-open-proto="${esc(p.key)}">
      <button type="button" class="lab-link" aria-label="View details: ${esc(p.name)}">
        <span class="proto-pv" aria-hidden="true">${PV[p.preview] || ""}</span>
        <span class="lab-body"><span class="lab-row"><span class="lab-cat">${esc(p.cat)}</span>${badge(p.status)}</span>
          <b class="lab-name">${esc(p.name)}</b><span class="lab-desc">${esc(p.desc)}</span>
          <span class="lab-cue" aria-hidden="true">Details${arrow}</span></span>
      </button>
    </li>`;
  const labsHome = S.projects.filter((p) => p.home).slice(0, 6);
  fill("labs-preview", labsHome.map(labTile).join(""));
  fill("labs-all", `View all ${S.projects.length} projects`);
  const pdlg = $("#ppd");
  const openProto = (k) => {
    const p = S.projects.find((x) => x.key === k); if (!p || !pdlg.showModal) return;
    $("#ppd-body").innerHTML = `<div class="pd-txt"><p class="kind">STB Labs · ${esc(p.cat)}</p>
      <h3 id="ppd-t">${esc(p.name)}</h3>${badge(p.status)}
      ${sec("Overview", `<p>${esc(p.desc)}</p>`)}
      ${p.stats ? sec("By the numbers", `<dl class="stats">${p.stats.map((s) => `<div><dd>${esc(s[0])}</dd><dt>${esc(s[1])}</dt></div>`).join("")}</dl>`) : ""}
      ${sec("Technology", lis(p.tags, "tags"))}
      <div class="plinks">${p.links.map((l) => `<a class="btn btn-sm ${l.type === "code" ? "btn-ghost" : "btn-primary"}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(l.label)}: ${esc(p.name)} (opens in a new tab)">${esc(l.label)}</a>`).join("")}<button class="btn btn-ghost btn-sm" type="button" data-close>Close</button></div></div>`;
    pdlg.showModal(); document.documentElement.classList.add("lock"); pdlg.scrollTop = 0;
  };
  document.addEventListener("click", (e) => { const o = e.target.closest("[data-open-proto]"); if (o) openProto(o.dataset.openProto); if (e.target.closest("#ppd [data-close]")) pdlg.close(); });
  $("#ppdClose").addEventListener("click", () => pdlg.close());
  pdlg.addEventListener("click", (e) => { if (e.target === pdlg) pdlg.close(); });
  pdlg.addEventListener("close", () => document.documentElement.classList.remove("lock"));

  // ---------- Section 8: process ----------
  fill("process", S.process.map((s, i) => `<li class="proc-step reveal"><span class="proc-n" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join(""));

  // ---------- Section 9: pricing ----------
  // (.pdesc, not .pd: .pd is the project-details dialog and its styles would leak into these cards.)
  const P = S.pricing;
  const quoteCls = (price) => (/\d/.test(price) ? "" : " q");
  const startRow = (r) => `<li><span class="prow-t"><b>${esc(r.name)}</b><small>${esc(r.detail)}</small></span><strong class="${quoteCls(r.price).trim()}">${esc(r.price)}</strong><a class="link" href="#contact" data-service="${esc(r.service)}">${/\d/.test(r.price) ? "Get started" : "Request a proposal"}<span class="sr-only">: ${esc(r.name)}</span></a></li>`;
  fill("pricing-quick", P.quick ? `
    <div class="pstart-h"><p class="pex-h">${esc(P.quick.title)}</p><p class="psub">${esc(P.quick.sub)}</p></div>
    <ul class="pstart-list pq-list">${P.quick.items.map(startRow).join("")}</ul>${P.quick.note ? `<p class="pq-note">${esc(P.quick.note)} <a href="/services/quick-digital-services/">More about quick services</a></p>` : ""}` : "");
  fill("pricing", P.categories.map((c) => `
    <article class="card pcard pcat reveal${c.prices ? " pcat-priced" : ""}"><p class="ptag">${esc(c.tag)}</p><h3 class="pname">${esc(c.name)}</h3>
      <p class="pprice${quoteCls(c.price)}">${esc(c.price)}</p>${c.sub ? `<p class="psub">${esc(c.sub)}</p>` : ""}
      ${c.prices ? `<ul class="prows">${c.prices.map((r) => `<li><span class="prow-t"><b>${esc(r.name)}</b><small>${esc(r.detail)}</small></span><strong>${esc(r.price)}</strong></li>`).join("")}</ul>` : ""}
      <div class="pdesc"><p class="pinc-h">${c.prices ? "Covers" : "Includes"}</p>${lis(c.includes, "ticks pinc")}</div>
      <a class="link" href="#contact" data-service="${esc(c.service)}">${esc(c.cta)}</a></article>`).join(""));
  fill("pricing-note", esc(P.intro));
  fill("pricing-tagline", P.tagline ? esc(P.tagline) : "");
  fill("pricing-starters", P.starters ? `
    <div class="pstart-h"><p class="pex-h">${esc(P.starters.title)}</p></div>
    ${P.starters.groups.map((g) => `<p class="pstart-g">${esc(g.label)}</p><ul class="pstart-list">${g.items.map(startRow).join("")}</ul>`).join("")}` : "");
  fill("pricing-excludes", `${P.note ? `<p class="ptrans">${esc(P.note)}</p>` : ""}${P.excludes ? `<div class="pex-row"><p class="pex-h">May be charged separately</p>${lis(P.excludes, "pex-list")}</div>` : ""}`);
  fill("faq", S.faq.map((f) => `<details class="faq reveal"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join(""));

  // ---------- Section 6: STB Apps (separate site) ----------
  const A = S.stbApps;
  if (A && A.apps) {
    fill("stb-apps", `
      <div class="sa-head"><div><p class="eyebrow"><span class="ix">06</span>STB Apps</p><h2 id="stb-apps-h" class="h-sm">${esc(A.tagline)}</h2><p class="sub">${esc(A.intro)}</p></div>
        ${A.live ? `<a class="btn btn-ghost sa-cta" href="${esc(A.url)}" target="_blank" rel="noopener">Explore STB Apps<span class="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">→</span></a>`
                 : `<p class="sa-soon"><span class="soon-tag">Coming soon</span>Downloads will be listed once each app has a signed release.</p>`}</div>
      <ul class="sa-grid">${A.apps.map((a) => `
        <li class="card sa-card"><span class="sa-mono" aria-hidden="true">${esc(a.name.charAt(0))}</span>
          <div><p class="kind-row"><span class="kind">Android app</span>${badge(a.status)}</p><h3>${A.live && a.slug ? `<a class="sa-link" href="${esc(A.url)}apps/${esc(a.slug)}/" target="_blank" rel="noopener">${esc(a.name)}<span class="sr-only"> on STB Apps (opens in a new tab)</span></a>` : esc(a.name)}</h3><p class="sa-tag">${esc(a.tagline)}</p><p>${esc(a.desc)}</p>
          ${lis(a.tags, "tags")}</div></li>`).join("")}</ul>`);
    const fab = $("#appsFloat");
    if (fab && A.live) { fab.href = A.url; fab.hidden = false; }
    $$("[data-stb-apps]").forEach((a) => { if (A.live) a.href = A.url; else a.closest("li") && (a.closest("li").hidden = true); });
  }
  // ---------- Industry demos (under Solutions): one showroom link plus a compact list of direct demo links ----------
  const D = S.stbDemo;
  if (D && D.demos) {
    fill("stb-demo", `
      <div class="dm-head"><div><p class="dm-k">STB Industry Demo Platform · ${D.demos.length} live demos</p><h3 id="stb-demo-h">${esc(D.tagline)}</h3><p>${esc(D.intro)}</p></div>
        ${D.live ? `<a class="btn btn-ghost btn-sm" href="${esc(D.url)}" target="_blank" rel="noopener">Open the demo platform<span class="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">→</span></a>` : `<p class="sa-soon"><span class="soon-tag">Coming soon</span></p>`}</div>
      <ul class="dm-list">${D.demos.map((d) => `<li style="--acc:${esc(d.accent)}">${D.live ? `<a href="${esc(D.url).replace(/\/$/, "")}${esc(d.route)}" target="_blank" rel="noopener"><i aria-hidden="true"></i>${esc(d.industry)}<span class="sr-only">: ${esc(d.name)} demo (opens in a new tab)</span></a>` : `<span><i aria-hidden="true"></i>${esc(d.industry)}</span>`}</li>`).join("")}</ul>`);
    $$("[data-stb-demo]").forEach((a) => { if (D.live) a.href = D.url; else a.closest("li") && (a.closest("li").hidden = true); });
  }
  // Enquiry form "Service required" options: the same names as the service lists, grouped by tier.
  const svcSel = $("#service");
  if (svcSel) svcSel.innerHTML = `<option value="">Not sure yet</option>${S.serviceTiers.map((t) => `<optgroup label="${esc(t.name)}">${t.items.map((it) => `<option>${esc(it.t)}</option>`).join("")}</optgroup>`).join("")}<option>Other</option>`;

  // ---------- Collapsible "See more" sections ----------
  const collapse = (containerSel, limit, label) => {
    const wrap = $(containerSel); if (!wrap) return;
    const kids = [...wrap.children];
    if (kids.length <= limit) return;
    kids.forEach((el, i) => { if (i >= limit) { el.classList.add("collapsed-item"); el.hidden = true; } });
    const toggle = document.createElement("button");
    toggle.className = "btn btn-ghost btn-sm see-more-btn";
    toggle.textContent = label || `See more (${kids.length - limit})`;
    toggle.setAttribute("aria-expanded", "false");
    const lessLabel = "Show fewer questions";
    wrap.after(toggle);
    toggle.addEventListener("click", () => {
      const show = toggle.getAttribute("aria-expanded") === "false";
      kids.forEach((el, i) => { if (i >= limit) { el.hidden = !show; if (show) el.classList.add("in"); } });
      toggle.setAttribute("aria-expanded", show);
      toggle.textContent = show ? lessLabel : (label || `See more (${kids.length - limit})`);
      if (!show) wrap.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };
  collapse("[data-render='faq']", 8, `More questions (${S.faq.length - 8})`);


  // ---------- Contact details (single source: config.js) ----------
  const C = S.contact;
  $$("[data-email]").forEach((a) => { a.href = `mailto:${C.email}`; a.textContent = C.email; });
  $$("[data-email-btn]").forEach((a) => { a.href = `mailto:${C.email}`; });
  $$("[data-github]").forEach((a) => { a.href = C.github; });
  $$("[data-github-studio]").forEach((a) => { a.href = C.githubStudio || C.github; });
  $$("[data-linkedin]").forEach((a) => { a.href = C.linkedin; });
  if (C.instagram) $$("[data-instagram]").forEach((a) => { a.href = C.instagram; });
  if (C.telegram) $$("[data-telegram]").forEach((a) => { a.href = C.telegram; });
  $$("[data-location]").forEach((el) => { el.textContent = C.location; });
  const waOk = /^\d{10,15}$/.test(C.whatsapp || "");
  if (waOk) {
    const waUrl = `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(C.whatsappMessage)}`;
    $$("[data-wa]").forEach((a) => { a.href = waUrl; });
    const waFloat = $("[data-wa-float]");
    if (waFloat) { waFloat.href = waUrl; waFloat.hidden = false; }
  } else {
    $$("[data-wa], [data-wa-row]").forEach((el) => (el.hidden = true));
    const waFloat = $("[data-wa-float]");
    if (waFloat) waFloat.hidden = true;
    const msWa = $(".ms-wa");
    if (msWa) msWa.hidden = true;
    console.warn("WhatsApp number in config.js is still a placeholder — WhatsApp buttons are hidden.");
  }
  $("#year").textContent = new Date().getFullYear();
  document.documentElement.classList.add("rendered"); // read by the load-failure check in index.html

  // ---------- Header, mobile menu ----------
  const header = $("#siteHeader"), btn = $("#menuBtn"), nav = $("#nav");
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 24);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  // Mobile menu = modal drawer: background is inert (no focus, no screen reader, no scroll),
  // Esc / link / resize closes it, and focus returns to the menu button.
  const drawerMQ = matchMedia("(max-width: 1000px)");
  const behind = () => $$("main, footer, .mobile-sticky, .wa-float, .skip");
  const setMenu = (open, returnFocus) => {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open); btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.documentElement.classList.toggle("menu-open", open);
    behind().forEach((el) => { el.inert = open; });
    if (open) { const first = $("ul a", nav); if (first) setTimeout(() => first.focus(), 60); }
    else if (returnFocus) btn.focus();
  };
  btn.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true", true));
  const subs = $$(".has-sub", nav);
  const closeSubs = (except) => subs.forEach((li) => { if (li !== except) { li.classList.remove("sub-open"); const b = $(".sub-btn", li); if (b) b.setAttribute("aria-expanded", "false"); } });
  subs.forEach((li) => {
    const b = $(".sub-btn", li);
    b.addEventListener("click", () => { const open = !li.classList.contains("sub-open"); closeSubs(li); li.classList.toggle("sub-open", open); b.setAttribute("aria-expanded", open); if (open) { const f = $(".nav-sub a", li); if (f && !drawerMQ.matches) f.focus(); } });
    li.addEventListener("keydown", (e) => { if (e.key === "Escape" && li.classList.contains("sub-open")) { e.stopPropagation(); closeSubs(); b.focus(); } });
    li.addEventListener("focusout", () => setTimeout(() => { if (!li.contains(document.activeElement)) { li.classList.remove("sub-open"); b.setAttribute("aria-expanded", "false"); } }, 0));
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".has-sub")) closeSubs(); });
  $$(".nav-sub a", nav).forEach((a) => a.addEventListener("click", () => closeSubs()));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => { if (nav.classList.contains("open")) setMenu(false); }));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) setMenu(false, true); });
  drawerMQ.addEventListener("change", (e) => { if (!e.matches && nav.classList.contains("open")) setMenu(false); });

  document.addEventListener("click", (e) => { const a = e.target.closest("a[data-service]"); if (a) $("#service").value = svcName(a.dataset.service); });

  // ---------- Card spotlight ----------
  document.addEventListener("pointermove", (e) => {
    const c = e.target.closest && e.target.closest(".spot");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`); c.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });

  // ---------- Staggered scroll reveal ----------
  $$("[data-render], .pgrid").forEach((g) => [...g.children].forEach((el, i) => el.style.setProperty("--i", i % 6)));
  const items = $$(".reveal");
  const done = (el) => el.addEventListener("transitionend", (ev) => { if (ev.propertyName === "opacity") el.classList.remove("reveal", "in"); }, { once: true });
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); done(en.target); io.unobserve(en.target); } }), { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add("in"));

  // ---------- Animated counters ----------
  const animateCounters = () => {
    $$(".stats dd").forEach((dd) => {
      const text = dd.textContent;
      const num = parseInt(text.replace(/[^\d]/g, ""), 10);
      if (isNaN(num) || num < 2) return;
      const suffix = text.replace(/[\d,]+/, "");
      const prefix = text.match(/^[^\d]*/)?.[0] || "";
      let start = 0;
      const duration = 1200;
      const startTime = performance.now();
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * num);
        dd.textContent = prefix + current.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  };
  if ("IntersectionObserver" in window && !reduce) {
    const statsEl = $(".stats");
    if (statsEl) {
      const cio = new IntersectionObserver((es) => { if (es[0].isIntersecting) { animateCounters(); cio.disconnect(); } }, { threshold: 0.3 });
      cio.observe(statsEl);
    }
  }

  // ---------- Custom cursor (desktop / fine pointers only) ----------
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const dot = Object.assign(document.createElement("div"), { className: "cur cur-dot" });
    const ring = Object.assign(document.createElement("div"), { className: "cur cur-ring" });
    [dot, ring].forEach((el) => { el.setAttribute("aria-hidden", "true"); document.body.appendChild(el); });
    document.documentElement.classList.add("has-cursor");
    const HOVER = "a,button,summary,label,select,[role=button],.card.spot";
    let x = -100, y = -100, rx = x, ry = y, raf = 0;
    const loop = () => {
      rx += (x - rx) * (reduce ? 1 : 0.17); ry += (y - ry) * (reduce ? 1 : 0.17);
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      x = e.clientX; y = e.clientY;
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;
      const txt = !!e.target.closest("input,textarea");
      [dot, ring].forEach((el) => { el.classList.add("on"); el.classList.toggle("off", txt); });
      ring.classList.toggle("hover", !txt && !!e.target.closest(HOVER));
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    addEventListener("pointerdown", () => ring.classList.add("down"));
    addEventListener("pointerup", () => ring.classList.remove("down"));
    document.documentElement.addEventListener("mouseleave", () => [dot, ring].forEach((el) => el.classList.remove("on")));
  }

  // ---------- Enquiry form ----------
  const form = $("#enquiryForm"), status = $("#formStatus"), submit = $("#submitBtn");
  const progressBars = $$(".form-progress span");
  // Email OR WhatsApp/phone is enough to reply, so visitors can send a short enquiry.
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneOk = (v) => { const d = v.replace(/\D/g, ""); return d.length >= 10 && d.length <= 15; };
  const rules = {
    name: (v) => v.trim().length < 2 && "Please enter your name.",
    email: (v) => {
      const e = v.trim(), ph = form.elements.phone.value.trim();
      if (e && !EMAIL.test(e)) return "Please enter a valid email address.";
      if (!e && !phoneOk(ph)) return "Please add an email or a WhatsApp number.";
      return false;
    },
    phone: (v) => v.trim() && !phoneOk(v) && "Please enter a valid phone number with country code.",
    message: (v) => v.trim().length < 10 && "Please describe your project (at least 10 characters).",
  };

  const updateProgress = () => {
    const fields = ["name", "email", "message"];
    const filled = fields.filter((k) => {
      const v = form.elements[k]?.value;
      return v && !rules[k](v);
    }).length;
    const level = Math.min(Math.ceil((filled / fields.length) * progressBars.length), progressBars.length);
    progressBars.forEach((bar, i) => bar.classList.toggle("active", i < level));
  };

  const validate = () => {
    let first = null;
    Object.keys(rules).forEach((k) => {
      const field = form.elements[k], msg = rules[k](field.value);
      $(`#e-${k}`).textContent = msg || "";
      field.setAttribute("aria-invalid", msg ? "true" : "false");
      if (msg && !first) first = field;
    });
    return first;
  };
  const say = (text, cls) => { status.textContent = text; status.className = `status ${cls || ""}`; };
  // Returns the HTTP status (0 = network error / timeout).
  const post = async (url, init) => {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 15000);
    try { const r = await fetch(url, { ...init, signal: ctl.signal }); return r.status; }
    catch { return 0; } finally { clearTimeout(timer); }
  };
  const isOk = (code) => code >= 200 && code < 300;
  // Production (Vercel): /api/send-telegram. On the old Netlify address the Netlify Function
  // and Netlify Forms are used instead, so both deployments keep working during the move.
  const onNetlify = /\.netlify\.app$/.test(location.hostname);
  const deliver = async (data) => {
    const json = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(data)) };
    if (onNetlify) {
      const [forms, fn] = await Promise.all([
        post("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(data).toString() }),
        post("/.netlify/functions/send-telegram", json),
      ]);
      return isOk(forms) || isOk(fn);
    }
    return isOk(await post("/api/send-telegram", json));
  };
  // If delivery fails, hand the visitor their own message, ready to send by email or WhatsApp.
  const fallbackText = (data) => {
    const field = (label, k) => (String(data.get(k) || "").trim() ? `${label}: ${String(data.get(k)).trim()}` : null);
    const details = [field("Name", "name"), field("Business", "business"), field("Email", "email"), field("WhatsApp/phone", "phone"), field("Service", "service"), field("Budget", "budget")].filter(Boolean);
    return ["Hello Sam Tech Builds, I'd like to discuss a project.", "", ...details, "", String(data.get("message") || "").trim().slice(0, 1200)].join("\n");
  };
  const showFallback = (data) => {
    const text = fallbackText(data);
    status.textContent = "";
    status.className = "status bad";
    status.append("We couldn't send your enquiry automatically. Your details are still in the form, and you can send them in one tap:");
    const row = document.createElement("span"); row.className = "fallback-row";
    const mk = (href, label, ext) => { const a = document.createElement("a"); a.className = "btn btn-ghost btn-sm"; a.href = href; a.textContent = label; if (ext) { a.target = "_blank"; a.rel = "noopener noreferrer"; } return a; };
    row.append(mk(`mailto:${C.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(text)}`, "Email these details"));
    if (waOk) row.append(mk(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`, "Send on WhatsApp", true));
    status.append(row);
  };
  Object.keys(rules).forEach((k) => {
    const f = form.elements[k];
    f.addEventListener("blur", () => {
      const m = rules[k](f.value);
      $(`#e-${k}`).textContent = m || "";
      f.setAttribute("aria-invalid", m ? "true" : "false");
      if (k === "phone" && form.elements.email.getAttribute("aria-invalid") === "true") { const em = rules.email(form.elements.email.value); $("#e-email").textContent = em || ""; form.elements.email.setAttribute("aria-invalid", em ? "true" : "false"); }
      updateProgress();
    });
    f.addEventListener("input", () => updateProgress());
  });

  // ---------- Contextual enquiry: /?project=<slug>&service=<name>#contact ----------
  const qs = new URLSearchParams(location.search);
  const ctxProject = (S.projectContext || {})[qs.get("project")];
  const ctxService = qs.get("service");
  const ctxSvc = ctxService && svcName(ctxService);
  if (ctxSvc && [...form.elements.service.options].some((o) => o.value === ctxSvc)) form.elements.service.value = ctxSvc;
  if (ctxProject) {
    form.elements.source.value = `Case study: ${ctxProject}`;
    const note = $("#formContext");
    note.textContent = `You came from our ${ctxProject} case study. We've started your message — edit it as you like.`;
    note.hidden = false;
    if (!form.elements.message.value.trim()) form.elements.message.value = `Interested in a website similar to the ${ctxProject} project.`;
    updateProgress();
  }
  let sending = false; // guards against double taps / repeated submits
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (sending) return;
    const bad = validate();
    if (bad) { say("Please fix the highlighted fields.", "bad"); bad.focus(); return; }
    if (form.elements["bot-field"].value) { say("Thank you — your enquiry has been sent.", "ok"); form.reset(); updateProgress(); return; }
    sending = true; submit.disabled = true; submit.setAttribute("aria-busy", "true"); submit.classList.add("sending"); const label = submit.textContent; submit.textContent = "Sending…"; say("Sending your enquiry…");
    const data = new FormData(form);
    const delivered = await deliver(data);
    sending = false; submit.disabled = false; submit.removeAttribute("aria-busy"); submit.classList.remove("sending"); submit.textContent = label;
    if (delivered) {
      say("Thank you — your enquiry has been sent. We'll get back to you soon.", "ok");
      const keepSource = form.elements.source.value;
      form.reset(); form.elements.source.value = keepSource; updateProgress(); $$("[aria-invalid]", form).forEach((el) => el.setAttribute("aria-invalid", "false"));
    } else {
      // Never lose an enquiry: the form keeps every value, and prefilled email/WhatsApp fallbacks are offered.
      showFallback(data);
    }
  });

  // ---------- Mobile quick-contact bar ----------
  // Shows after the hero's own buttons scroll away; steps aside while the contact form,
  // the footer or the on-screen keyboard is in view, and while the menu or a dialog is open.
  const bar = $("#mobileSticky");
  if (bar && "IntersectionObserver" in window) {
    const seen = new Set();
    const update = () => {
      const typing = document.documentElement.classList.contains("typing");
      bar.classList.toggle("ms-show", seen.size === 0 && !typing); // nothing it would duplicate or cover is on screen
    };
    const watch = { hero: $(".hero .actions"), contact: $("#enquiryForm"), footer: $(".footer") };
    const io = new IntersectionObserver((es) => { es.forEach((en) => { const k = en.target.dataset.msKey; en.isIntersecting ? seen.add(k) : seen.delete(k); }); update(); }, { threshold: 0 });
    Object.entries(watch).forEach(([k, el]) => { if (el) { el.dataset.msKey = k; io.observe(el); } });
    document.addEventListener("focusin", (e) => { if (e.target.matches("input, textarea, select")) { document.documentElement.classList.add("typing"); update(); } });
    document.addEventListener("focusout", () => { setTimeout(() => { if (!document.activeElement || !document.activeElement.matches("input, textarea, select")) { document.documentElement.classList.remove("typing"); update(); } }, 50); });
  }

  // ---------- Offline fallback (PWA). Only on secure origins; never caches enquiries. ----------
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
  }
})();
