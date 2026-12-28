#!/usr/bin/env node
/* Sam Tech Builds — service landing page generator.
   Reads seo/pages.js (+ contact details and process steps from config.js) and writes:
     - services/<slug>.html for every page (served at /services/<slug>/, see vercel.json)
     - services/index.html (hub)
     - sitemap.xml entries for /services/ pages
   Usage:  node scripts/build-seo-pages.mjs     (no dependencies; commit the output) */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const require = createRequire(import.meta.url);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = (process.env.SITE_URL || "https://www.samtechbuilds.com").replace(/\/$/, "");
const { pages, hub } = require(join(ROOT, "seo/pages.js"));
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(join(ROOT, "config.js"), "utf8"), sandbox);
const SITE = sandbox.window.SITE;
const C = SITE.contact;
const today = new Date().toISOString().slice(0, 10);
const BIZ = `${SITE_URL}/#business`;

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
const formOptions = new Set(SITE.serviceTiers.flatMap((t) => t.items.map((i) => i.t)));
const bySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));

// ---- checks: keep every page honest and wired up ----
for (const p of pages) {
  if (!/^[a-z0-9-]+$/.test(p.slug)) throw new Error(`${p.slug}: bad slug`);
  if (!formOptions.has(p.service)) throw new Error(`${p.slug}: service "${p.service}" is not an enquiry-form option`);
  if (p.title.length > 65) throw new Error(`${p.slug}: title is ${p.title.length} chars (keep ≤ 65)`);
  if (p.desc.length > 160) throw new Error(`${p.slug}: description is ${p.desc.length} chars (keep ≤ 160)`);
  for (const r of p.related) if (!bySlug[r]) throw new Error(`${p.slug}: related page "${r}" does not exist`);
  if (/guarantee(d)? (rank|lead|traffic|#?1)|number one|best in chennai|top rated/i.test(JSON.stringify(p).replace(/do not guarantee|cannot guarantee|can honestly guarantee|never|no one|nobody/gi, ""))) throw new Error(`${p.slug}: avoid ranking or result guarantees`);
}

const waUrl = (text) => (/^\d{10,15}$/.test(C.whatsapp || "") ? `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}` : "");
const enquiryUrl = (svc) => `/?service=${encodeURIComponent(svc)}#contact`;
const ext = (href) => /^https?:/.test(href);
const arrow = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const extIc = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>';
const link = (href, inner, cls = "") => `<a${cls ? ` class="${cls}"` : ""} href="${esc(href)}"${ext(href) ? ' target="_blank" rel="noopener"' : ""}>${inner}${ext(href) ? '<span class="sr-only"> (opens in a new tab)</span>' : ""}</a>`;
const priceNum = (s) => { const m = String(s).replace(/,/g, "").match(/₹\s*(\d+)/); return m ? Number(m[1]) : null; };

const head = ({ title, desc, path, extraLd = [] }) => `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <link rel="canonical" href="${SITE_URL}${path}" />
  <meta name="robots" content="index,follow,max-image-preview:large" />
  <meta name="theme-color" content="#080b14" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:site_name" content="Sam Tech Builds" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${SITE_URL}${path}" />
  <meta property="og:image" content="${SITE_URL}/og-banner.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <meta name="twitter:image" content="${SITE_URL}/og-banner.jpg" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
  <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="preload" href="/assets/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="preload" href="/assets/fonts/sora-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="/style.css" />
  <link rel="stylesheet" href="/ux.css" />
  <link rel="stylesheet" href="/redesign.css" />
  <link rel="stylesheet" href="/services/seo.css" />
  ${extraLd.map(ld).join("\n  ")}
</head>
<body class="svc-page">
<a class="skip" href="#main">Skip to content</a>
<div class="bg" aria-hidden="true"><i class="bg-grid"></i><i class="bg-glow g1"></i></div>
<header class="site-header scrolled" id="siteHeader">
  <div class="bar">
    <a class="brand" href="/" aria-label="Sam Tech Builds — home"><img class="logo" src="/assets/logo-96.png" width="44" height="44" alt="Sam Tech Builds logo" /><span>Sam <b>Tech Builds</b></span></a>
    <nav class="svc-topnav" aria-label="Primary"><a href="/services/">Services</a><a href="/#projects">Portfolio</a><a href="/#about">About</a><a class="btn btn-primary btn-sm" href="/#contact">Discuss Your Project</a></nav>
  </div>
</header>
<main id="main">`;

const footer = () => `
</main>
<footer class="footer footer2">
  <div class="container svc-foot">
    <div class="fbrand"><a class="brand" href="/" aria-label="Sam Tech Builds — home"><img class="logo" src="/assets/logo-96.png" width="44" height="44" alt="Sam Tech Builds logo" loading="lazy" /><span>Sam <b>Tech Builds</b></span></a><p>Business technology and digital solutions partner in Chennai, working with businesses across India.</p><p class="fmail"><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></p></div>
    <nav aria-label="Services"><h3>Services</h3><ul>${pages.map((p) => `<li><a href="/services/${p.slug}/">${esc(p.nav)}</a></li>`).join("")}</ul></nav>
    <nav aria-label="Company"><h3>Company</h3><ul><li><a href="/">Home</a></li><li><a href="/services/">All services</a></li><li><a href="/#projects">Signature Projects</a></li><li><a href="/projects/ameer-ali/">Client case study</a></li><li><a href="/labs/">STB Labs</a></li><li><a href="/#pricing">Pricing</a></li><li><a href="/#contact">Contact</a></li></ul></nav>
  </div>
  <p class="container copy">© <span>${new Date().getFullYear()}</span> Sam Tech Builds · Chennai, Tamil Nadu, India · <a href="/privacy.html">Privacy Policy</a> · <a href="/terms.html">Terms &amp; Conditions</a></p>
</footer>
</body>
</html>
`;

const crumbsLd = (items) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE_URL + path })) });
const proofCard = (pr) => `<li class="sp-proof">${link(pr.href, `<span class="sp-kind">${esc(pr.kind)}</span><b>${esc(pr.label)}</b><span class="sp-txt">${esc(pr.text)}</span><span class="sp-go">${ext(pr.href) ? `Open ${extIc}` : `View ${arrow}`}</span>`)}</li>`;

function page(p) {
  const path = `/services/${p.slug}/`;
  const local = /chennai/.test(p.slug);
  const area = local
    ? [{ "@type": "City", name: "Chennai" }, { "@type": "State", name: "Tamil Nadu" }, { "@type": "Country", name: "India" }]
    : [{ "@type": "Country", name: "India" }, { "@type": "City", name: "Chennai" }];
  const prices = (p.pricing.items || []).map((i) => priceNum(i[1])).filter((n) => n);
  const service = {
    "@context": "https://schema.org", "@type": "Service", name: p.nav.replace(/^./, (c) => c.toUpperCase()), serviceType: p.service,
    description: p.desc, url: SITE_URL + path, areaServed: area,
    provider: { "@type": "ProfessionalService", "@id": BIZ, name: "Sam Tech Builds", url: SITE_URL + "/" },
    ...(prices.length ? { offers: { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: Math.min(...prices), offerCount: prices.length, description: "Starting prices; final price agreed in a written scope" } } : {})
  };
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  const apps = [p.proof, p.proof2].filter((x) => x && /netlify\.app/.test(x.href)).map((x) => ({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: x.label, applicationCategory: "BusinessApplication", operatingSystem: "Web browser", url: x.href, creator: { "@id": BIZ } }));
  const wa = waUrl(`Hi Sam Tech Builds, I'd like to discuss ${p.nav.toLowerCase()}.`);
  const proofs = [p.proof, p.proof2].filter(Boolean);
  return head({ title: p.title, desc: p.desc, path, extraLd: [crumbsLd([["Home", "/"], ["Services", "/services/"], [p.nav.replace(/^./, (c) => c.toUpperCase()), path]]), service, faqLd, ...apps] }) + `
  <section class="section sp-hero" aria-labelledby="sp-h"><div class="container">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/services/">Services</a></li><li aria-current="page">${esc(p.nav.replace(/^./, (c) => c.toUpperCase()))}</li></ol></nav>
    <p class="eyebrow">${esc(p.kicker)}</p>
    <h1 id="sp-h">${esc(p.h1)}</h1>
    <p class="lead">${esc(p.lead)}</p>
    <div class="actions"><a class="btn btn-primary btn-arrow" href="${esc(enquiryUrl(p.service))}">Discuss your project</a>${wa ? `<a class="btn btn-wa" href="${esc(wa)}" target="_blank" rel="noopener noreferrer">WhatsApp us<span class="sr-only"> (opens WhatsApp)</span></a>` : ""}</div>
    <ul class="sp-facts" aria-label="How we work"><li>Based in Chennai, working across India</li><li>Written scope and price before work starts</li><li>Delivered on accounts you own</li></ul>
  </div></section>

  <section class="section sp-intro" aria-labelledby="sp-intro-h"><div class="container sp-two">
    <div><h2 id="sp-intro-h" class="sp-h2">What we do</h2>${p.intro.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
    <aside class="sp-fit" aria-labelledby="sp-fit-h"><h2 id="sp-fit-h" class="sp-h3">A good fit for</h2><ul>${p.fit.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></aside>
  </div></section>

  <section class="section band" aria-labelledby="sp-build-h"><div class="container">
    <h2 id="sp-build-h" class="sp-h2">What we build</h2>
    <ul class="sp-builds">${p.builds.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("")}</ul>
  </div></section>

  ${proofs.length ? `<section class="section" aria-labelledby="sp-proof-h"><div class="container">
    <h2 id="sp-proof-h" class="sp-h2">See it working</h2><p class="sub">Real work you can open, not mock-ups.</p>
    <ul class="sp-proofs">${proofs.map(proofCard).join("")}</ul>
  </div></section>` : ""}

  <section class="section band" aria-labelledby="sp-price-h"><div class="container sp-two sp-pricing">
    <div><h2 id="sp-price-h" class="sp-h2">Pricing</h2><p>${esc(p.pricing.note)}</p><a class="link" href="/#pricing">See all pricing ${arrow}</a></div>
    ${p.pricing.items ? `<ul class="sp-prices">${p.pricing.items.map(([n, pr]) => `<li><span>${esc(n)}</span><strong${/\d/.test(pr) ? "" : ' class="q"'}>${esc(pr)}</strong></li>`).join("")}</ul>` : `<div class="sp-quote"><p class="sp-quote-k">Custom quotation</p><p>Tell us what you need and we will reply with questions or a proposed scope and price.</p><a class="btn btn-ghost btn-sm" href="${esc(enquiryUrl(p.service))}">Request a proposal</a></div>`}
  </div></section>

  <section class="section" aria-labelledby="sp-proc-h"><div class="container">
    <h2 id="sp-proc-h" class="sp-h2">How we work</h2>
    <ol class="sp-proc">${SITE.process.map((s, i) => `<li><span class="proc-n">${String(i + 1).padStart(2, "0")}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("")}</ol>
  </div></section>

  <section class="section band" aria-labelledby="sp-faq-h"><div class="container faqwrap">
    <h2 id="sp-faq-h" class="sp-h2">Frequently asked questions</h2>
    <div class="faqs">${p.faqs.map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
  </div></section>

  <section class="section" aria-labelledby="sp-rel-h"><div class="container">
    <h2 id="sp-rel-h" class="sp-h2">Related services</h2>
    <ul class="sp-rel">${p.related.map((r) => `<li><a href="/services/${r}/"><b>${esc(bySlug[r].nav.replace(/^./, (c) => c.toUpperCase()))}</b><span>${esc(bySlug[r].lead.split(". ")[0])}.</span>${arrow}</a></li>`).join("")}</ul>
  </div></section>

  <section class="section band sp-cta" aria-labelledby="sp-cta-h"><div class="container sp-cta-in">
    <div><h2 id="sp-cta-h">Tell us what you need.</h2><p>Describe the problem in a few lines. We reply with questions or a proposed scope and price, usually within one business day.</p></div>
    <div class="actions"><a class="btn btn-primary btn-arrow" href="${esc(enquiryUrl(p.service))}">Discuss your project</a>${wa ? `<a class="btn btn-wa" href="${esc(wa)}" target="_blank" rel="noopener noreferrer">WhatsApp us<span class="sr-only"> (opens WhatsApp)</span></a>` : ""}</div>
  </div></section>` + footer();
}

function hubPage() {
  const groups = [
    ["Websites & online sales", ["website-development-chennai", "affordable-website-development-chennai", "ecommerce-website-development-chennai", "website-maintenance-services-chennai"]],
    ["Quick services & SEO", ["quick-digital-services", "seo-services-chennai", "google-business-profile-setup-chennai"]],
    ["Business software", ["software-development-company-chennai", "custom-crm-development", "inventory-management-software", "student-management-software", "android-app-development-chennai"]],
    ["Automation, data & integrations", ["business-automation-services-chennai", "business-dashboard-development", "api-integration-services"]]
  ];
  const listed = new Set(groups.flatMap((g) => g[1]));
  for (const p of pages) if (!listed.has(p.slug)) throw new Error(`hub: ${p.slug} is not in any group`);
  const itemList = { "@context": "https://schema.org", "@type": "ItemList", name: "Sam Tech Builds services", itemListElement: pages.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.nav, url: `${SITE_URL}/services/${p.slug}/` })) };
  return head({ title: hub.title, desc: hub.desc, path: "/services/", extraLd: [crumbsLd([["Home", "/"], ["Services", "/services/"]]), itemList] }) + `
  <section class="section sp-hero" aria-labelledby="sp-h"><div class="container">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Services</li></ol></nav>
    <p class="eyebrow">Services · Chennai &amp; across India</p>
    <h1 id="sp-h">${esc(hub.h1)}</h1>
    <p class="lead">${esc(hub.lead)}</p>
    <div class="actions"><a class="btn btn-primary btn-arrow" href="/#contact">Discuss your project</a><a class="btn btn-ghost" href="/#services">Quick, core and ongoing services</a></div>
  </div></section>
  ${groups.map(([name, slugs], gi) => `<section class="section${gi % 2 ? "" : " band"}" aria-labelledby="hub-${gi}"><div class="container">
    <h2 id="hub-${gi}" class="sp-h2">${esc(name)}</h2>
    <ul class="sp-rel sp-hub">${slugs.map((s) => `<li><a href="/services/${s}/"><b>${esc(bySlug[s].nav.replace(/^./, (c) => c.toUpperCase()))}</b><span>${esc(bySlug[s].desc)}</span>${arrow}</a></li>`).join("")}</ul>
  </div></section>`).join("\n  ")}` + footer();
}

mkdirSync(join(ROOT, "services"), { recursive: true });
const written = [];
// Pages are stored flat (services/<slug>.html) and served at /services/<slug>/ by the rewrites in vercel.json,
// so the whole section can be uploaded to GitHub as one folder. Canonical URLs use the /services/<slug>/ form.
for (const p of pages) { writeFileSync(join(ROOT, "services", `${p.slug}.html`), page(p)); written.push(`services/${p.slug}.html`); }
writeFileSync(join(ROOT, "services", "index.html"), hubPage()); written.push("services/index.html");

const smPath = join(ROOT, "sitemap.xml");
let sm = readFileSync(smPath, "utf8").replace(/\s*<url><loc>[^<]*\/services\/[^<]*<\/loc>.*?<\/url>/g, "");
const entries = ["/services/", ...pages.map((p) => `/services/${p.slug}/`)].map((u) => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n");
sm = sm.replace("</urlset>", `${entries}\n</urlset>`);
writeFileSync(smPath, sm); written.push("sitemap.xml");
console.log("Built:\n  " + written.join("\n  "));
