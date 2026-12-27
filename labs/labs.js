/* STB Labs: full project list with category and status filters. Data comes from config.js (SITE.projects).
   Filter state lives in the URL (?cat=…&status=…) so a filtered view can be shared or bookmarked. */
(() => {
  const S = window.SITE; if (!S) return;
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const badge = (st) => { const code = (S.statuses || {})[st]; return code ? `<span class="st-badge st-${code}"><i aria-hidden="true"></i>${esc(st)}</span>` : ""; };
  const ORDER = ["Live Demo", "Completed", "In Development", "Concept", "Archived"];
  const projects = [...S.projects].sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status));
  const cats = (S.labsCategories || []).filter((c) => projects.some((p) => p.cat === c));
  const statuses = ORDER.filter((st) => projects.some((p) => p.status === st));
  const PV = {
    dash: '<div class="mw"><div class="mw-top"><i></i><i></i><i></i></div><div class="mw-body"><div class="sk"><b></b><b></b><b></b></div><div class="bars"><b style="--h:40%"></b><b style="--h:70%"></b><b style="--h:52%"></b><b style="--h:88%"></b><b style="--h:62%"></b><b style="--h:80%"></b></div></div></div>',
    stream: '<div class="mw"><div class="mw-top"><i></i><i></i><i></i></div><div class="mw-body"><div class="player"><i></i></div><div class="seek"><b></b></div></div></div>',
    flow: '<div class="mw"><div class="mw-top"><i></i><i></i><i></i></div><div class="mw-body"><div class="cols"><div><b></b><b></b></div><div><b></b></div><div><b></b><b></b><b></b></div></div></div></div>',
    mobile: '<div class="phone"><b></b><b></b><b class="s"></b><b class="a"></b></div>',
    grid: '<div class="dots"><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b></div>',
  };
  const qs = new URLSearchParams(location.search);
  let cat = cats.includes(qs.get("cat")) ? qs.get("cat") : "";
  let status = statuses.includes(qs.get("status")) ? qs.get("status") : "";

  $("#lfCats").innerHTML = ["", ...cats].map((c) => `<button type="button" class="lf-chip" data-cat="${esc(c)}" aria-pressed="false">${c ? esc(c) : "All projects"}<span class="lf-n">${projects.filter((p) => !c || p.cat === c).length}</span></button>`).join("");
  $("#lfStatus").insertAdjacentHTML("beforeend", statuses.map((st) => `<option>${esc(st)}</option>`).join(""));

  const card = (p) => `
    <li class="lx-card">
      <div class="proto-pv lx-pv" aria-hidden="true">${PV[p.preview] || ""}</div>
      <div class="lx-body">
        <p class="lab-row"><span class="lab-cat">${esc(p.cat)}</span>${badge(p.status)}</p>
        <h3>${esc(p.name)}</h3>
        <p class="lx-desc">${esc(p.desc)}</p>
        ${p.stats ? `<dl class="lx-stats">${p.stats.map((s) => `<div><dd>${esc(s[0])}</dd><dt>${esc(s[1])}</dt></div>`).join("")}</dl>` : ""}
        <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        <div class="lx-links">${p.links.length ? p.links.map((l) => `<a class="btn btn-sm btn-ghost" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}<span class="sr-only">: ${esc(p.name)} (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>`).join("") : `<span class="lx-nolink">${p.status === "Concept" ? "Concept — no public demo" : "No public demo"}</span>`}</div>
      </div>
    </li>`;

  const render = () => {
    const list = projects.filter((p) => (!cat || p.cat === cat) && (!status || p.status === status));
    $("#lxGrid").innerHTML = list.map(card).join("");
    $("#lfEmpty").hidden = list.length > 0;
    $("#lfCount").textContent = `Showing ${list.length} of ${projects.length} project${projects.length === 1 ? "" : "s"}${cat ? ` in ${cat}` : ""}${status ? ` · ${status}` : ""}`;
    document.querySelectorAll(".lf-chip").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
    $("#lfStatus").value = status;
    const q = new URLSearchParams(); if (cat) q.set("cat", cat); if (status) q.set("status", status);
    const url = location.pathname + (q.toString() ? `?${q}` : "");
    if (url !== location.pathname + location.search) history.replaceState(null, "", url);
  };
  $("#lfCats").addEventListener("click", (e) => { const b = e.target.closest(".lf-chip"); if (!b) return; cat = b.dataset.cat; render(); });
  $("#lfStatus").addEventListener("change", (e) => { status = e.target.value; render(); });
  $("#lfReset").addEventListener("click", () => { cat = ""; status = ""; render(); $("#lfCats .lf-chip").focus(); });
  render();
  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();
