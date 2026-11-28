#!/usr/bin/env node
/* =============================================================================
   NEURAL DAILY NEWS — Static build / SEO generator
   Run:  node build.js
   Generates a static, crawlable HTML page per article (with full Open Graph,
   Twitter Card, canonical and NewsArticle JSON-LD baked into the <head> plus a
   <noscript> fallback), injects canonical/social tags into the shell pages, and
   regenerates sitemap.xml. Re-run whenever you change article data.
   ============================================================================= */
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const DOMAIN = "https://neuraldailynews.com";

// --- Load the article store by executing the browser data files in a shim ----
global.window = {};
require(path.join(ROOT, "assets/js/data.js"));
require(path.join(ROOT, "assets/js/content.js"));
const AYS = global.window.AYS;
const SITE = AYS.SITE;
const CATEGORIES = AYS.CATEGORIES;

function catByKey(k) { return CATEGORIES.find((c) => c.key === k) || { key: k, label: k }; }

// Merge seed + generated, dedupe by slug, and drop any story whose category
// no longer exists (mirrors app.js).
const CAT_KEYS = {};
CATEGORIES.forEach((c) => { CAT_KEYS[c.key] = true; });
const bySlug = {};
const ARTICLES = [];
(AYS.SEED_ARTICLES || []).concat(AYS.GENERATED_ARTICLES || []).forEach((a) => {
  if (!a || !a.slug || bySlug[a.slug]) return;
  if (!CAT_KEYS[a.category]) return;
  bySlug[a.slug] = a;
  ARTICLES.push(a);
});
ARTICLES.sort((a, b) => new Date(b.dateISO) - new Date(a.dateISO));

const SLUG_PHOTO = {
  "frontier-reasoning-model-plans-week-long-projects": "assets/img/photos/frontier-wide.jpg",
  "frontier-ai-safety-audits-begin-under-landmark-accord": "assets/img/photos/capitol-front.jpg",
  "next-gen-ai-accelerator-4x-efficiency-datacenter-power": "assets/img/photos/wafer.jpg",
  "humanoid-robots-million-warehouse-hours-milestone": "assets/img/photos/ocado-bots.jpg",
  "open-weights-model-matches-closed-frontier-reasoning": "assets/img/photos/frontier-wide.jpg",
  "driverless-fleets-expand-twenty-cities-safety-report": "assets/img/photos/waymo.jpg",
  "gigawatt-ai-campuses-utilities-grid-race": "assets/img/photos/pylon.jpg",
  "deepfake-watermark-rules-global-voice-ai-threshold": "assets/img/photos/cern-data.jpg"
};
// Keep in sync with assets/js/app.js (pools + slug hash).
const CAT_PHOTO = {
  "ai-models": ["assets/img/photos/frontier.jpg", "assets/img/photos/cern-data.jpg", "assets/img/photos/wafer.jpg", "assets/img/photos/frontier-wide.jpg"],
  "ai-policy": ["assets/img/photos/capitol-front.jpg", "assets/img/photos/capitol.jpg"],
  "ai-hardware": ["assets/img/photos/wafer.jpg", "assets/img/photos/frontier.jpg", "assets/img/photos/pylon.jpg"],
  "robotics": ["assets/img/photos/ocado-bots.jpg", "assets/img/photos/argo.jpg", "assets/img/photos/waymo.jpg"],
  "machine-learning": ["assets/img/photos/cern-data.jpg", "assets/img/photos/frontier.jpg", "assets/img/photos/wafer.jpg"],
  "ai-business": ["assets/img/photos/frontier-wide.jpg", "assets/img/photos/pylon.jpg", "assets/img/photos/cern-data.jpg"],
  "ai-tools": ["assets/img/photos/cern-data.jpg", "assets/img/photos/wafer.jpg", "assets/img/photos/frontier.jpg"]
};
function slugHash(s) { let h = 0; s = String(s || ""); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
function photoFor(a) {
  if (a && a.imageUrl) return a.imageUrl;
  if (a && SLUG_PHOTO[a.slug]) return SLUG_PHOTO[a.slug];
  const pool = CAT_PHOTO[a && a.category] || CAT_PHOTO["ai-models"];
  return pool[slugHash(a && a.slug) % pool.length];
}
function articleImage(a) { return abs(photoFor(a)); }
const FONT_LINKS =
  '  <link rel="preload" href="assets/fonts/InterTight.ttf" as="font" type="font/ttf" crossorigin>\n' +
  '  <link rel="preload" href="assets/fonts/Inter.ttf" as="font" type="font/ttf" crossorigin>\n';


// --- helpers -----------------------------------------------------------------
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function abs(p) { return DOMAIN + "/" + String(p).replace(/^\//, ""); }
function ogImg(cat) { return abs("assets/img/og-" + (cat || "default") + ".png"); }
// Safe to embed inside a <script> block (JSON.stringify does not escape < / > / &)
function jsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}
const FEED_LINK = '<link rel="alternate" type="application/rss+xml" title="Neural Daily News" href="' + DOMAIN + '/feed.xml">';

// --- per-article static page -------------------------------------------------
function articleHtml(a) {
  const c = catByKey(a.category);
  const url = abs(a.slug + ".html");
  const img = articleImage(a);
  const leadParas = (a.body || []).filter((b) => b.type === "p").slice(0, 3)
    .map((b) => "        <p>" + esc(b.text) + "</p>").join("\n");
  const jsonld = {
    "@context": "https://schema.org", "@type": "NewsArticle",
    "headline": a.title, "description": a.dek, "image": [img],
    "datePublished": a.dateISO, "dateModified": a.dateISO,
    "articleSection": c.label, "mainEntityOfPage": { "@type": "WebPage", "@id": url },
    "author": { "@type": "Person", "name": a.author, "jobTitle": a.authorTitle || "Correspondent" },
    "publisher": { "@type": "NewsMediaOrganization", "name": SITE.name,
      "logo": { "@type": "ImageObject", "url": abs("assets/img/logo-512.png"), "width": 512, "height": 512 } }
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(a.title)} — ${esc(SITE.name)}</title>
  <meta name="description" content="${esc(a.dek)}">
  <meta name="keywords" content="${esc((a.tags || []).join(", "))}">
  <meta name="theme-color" content="#C41640">
  <meta name="author" content="${esc(a.author)}">
  <link rel="icon" type="image/svg+xml" href="assets/img/favicon.svg">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="${esc(SITE.name)}">
  <meta property="og:title" content="${esc(a.title)}">
  <meta property="og:description" content="${esc(a.dek)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${img}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:alt" content="${esc(a.imageAlt || a.title)}">
  <meta property="article:published_time" content="${esc(a.dateISO)}">
  <meta property="article:section" content="${esc(c.label)}">
  <meta property="article:author" content="${esc(a.author)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@neuraldailynews">
  <meta name="twitter:title" content="${esc(a.title)}">
  <meta name="twitter:description" content="${esc(a.dek)}">
  <meta name="twitter:image" content="${img}">
  <meta name="twitter:image:alt" content="${esc(a.imageAlt || a.title)}">
${FONT_LINKS}  <link rel="stylesheet" href="assets/css/styles.css">
  ${FEED_LINK}
  <script id="ays-article-ld" type="application/ld+json">${jsonLd(jsonld)}</script>
  <script id="ays-breadcrumb-ld" type="application/ld+json">${jsonLd({
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": DOMAIN + "/" },
      { "@type": "ListItem", "position": 2, "name": c.label, "item": abs(c.key + ".html") },
      { "@type": "ListItem", "position": 3, "name": a.title, "item": url }
    ]
  })}</script>
</head>
<body data-page="article" data-slug="${esc(a.slug)}">
  <header class="site-header"></header>
  <main id="main">
    <noscript>
      <article style="max-width:720px;margin:0 auto;padding:34px 20px;font-family:Georgia,serif;line-height:1.7">
        <p style="text-transform:uppercase;letter-spacing:.06em;color:#C41640;font-weight:bold;font-family:sans-serif">${esc(c.label)}</p>
        <h1 style="font-size:2rem;line-height:1.15">${esc(a.title)}</h1>
        <p style="font-size:1.2rem;font-style:italic;color:#343850">${esc(a.dek)}</p>
        <p style="color:#5d6480;font-family:sans-serif;font-size:.9rem">By ${esc(a.author)}, ${esc(a.authorTitle || "Neural Daily News")} — ${esc(a.location || "")}</p>
${leadParas}
${(a.sources || []).filter((x) => x && x.name && /^https?:\/\//.test(x.url || "")).map((x) => `        <p>Source: <a href="${esc(x.url)}" rel="nofollow">${esc(x.name)}</a></p>`).join("\n")}
        <p><a href="index.html">Enable JavaScript to read the full story on Neural Daily News.</a></p>
      </article>
    </noscript>
  </main>
  <footer class="site-footer"></footer>
  <script src="assets/js/data.js"></script>
  <script src="assets/js/content.js"></script>
  <script src="assets/js/app.js"></script>
</body>
</html>
`;
}

let written = 0;
ARTICLES.forEach((a) => {
  fs.writeFileSync(path.join(ROOT, a.slug + ".html"), articleHtml(a));
  written++;
});

// Drop generated article pages that are no longer in the article store, so
// retired (including fictional placeholder) URLs 404 instead of staying live.
const KEEP_HTML = new Set([
  "index.html", "about.html", "contact.html", "newsletters.html", "subscribe.html",
  "standards.html", "staff.html", "privacy.html", "terms.html", "404.html",
  "article.html", "search.html",
  "ai-models.html", "machine-learning.html", "ai-business.html", "ai-policy.html",
  "robotics.html", "ai-hardware.html", "ai-tools.html"
]);
const liveSlugs = new Set(ARTICLES.map((a) => a.slug + ".html"));
let removed = 0;
fs.readdirSync(ROOT).filter((f) => f.endsWith(".html")).forEach((f) => {
  if (!KEEP_HTML.has(f) && !liveSlugs.has(f)) {
    fs.unlinkSync(path.join(ROOT, f));
    removed++;
  }
});
if (removed) console.log("Removed " + removed + " retired article page(s)");

console.log("Generated " + written + " article pages");

// --- inject canonical + social tags into shell pages -------------------------
// Map each shell page to its share image category.
const SHELLS = {
  "index.html": "default",
  "search.html": "default", "about.html": "default", "contact.html": "default",
  "newsletters.html": "default", "subscribe.html": "default",
  "privacy.html": "default", "terms.html": "default",
  "standards.html": "default", "staff.html": "default",
  "ai-models.html": "ai-models", "machine-learning.html": "machine-learning",
  "ai-business.html": "ai-business", "ai-policy.html": "ai-policy",
  "robotics.html": "robotics", "ai-hardware.html": "ai-hardware",
  "ai-tools.html": "ai-tools"
};
let injected = 0;
Object.keys(SHELLS).forEach((file) => {
  const fp = path.join(ROOT, file);
  if (!fs.existsSync(fp)) return;
  let html = fs.readFileSync(fp, "utf8");
  const url = file === "index.html" ? DOMAIN + "/" : abs(file);
  const img = ogImg(SHELLS[file]);
  // canonical (skip if already present)
  if (!/rel="canonical"/.test(html)) {
    html = html.replace("</head>", `  <link rel="canonical" href="${url}">\n</head>`);
  }
  // og:url
  if (!/property="og:url"/.test(html)) {
    html = html.replace("</head>", `  <meta property="og:url" content="${url}">\n</head>`);
  }
  // og:image (+ dimensions/type) + twitter:image
  if (!/property="og:image"/.test(html)) {
    html = html.replace("</head>",
      `  <meta property="og:image" content="${img}">\n` +
      `  <meta property="og:image:width" content="1200">\n` +
      `  <meta property="og:image:height" content="630">\n` +
      `  <meta property="og:image:type" content="image/png">\n` +
      `  <meta name="twitter:image" content="${img}">\n</head>`);
  }
  // RSS feed discovery
  if (!/type="application\/rss\+xml"/.test(html)) {
    html = html.replace("</head>", `  ${FEED_LINK}\n</head>`);
  }
  // Keep internal search results out of the index
  if (file === "search.html" && !/name="robots"/.test(html)) {
    html = html.replace("</head>", `  <meta name="robots" content="noindex,follow">\n</head>`);
  }
    if (/name="theme-color"/.test(html)) {
    html = html.replace(/content="#0d1230"/g, 'content="#C41640"');
  } else {
    html = html.replace("</head>", '  <meta name="theme-color" content="#C41640">\n</head>');
  }
  if (!/rel="preload"[^>]*InterTight/.test(html)) {
    html = html.replace("</head>", FONT_LINKS + "</head>");
  }
fs.writeFileSync(fp, html);
  injected++;
});
console.log("Ensured canonical/social tags on " + injected + " shell pages");

// --- sitemap -----------------------------------------------------------------
function urlEntry(loc, changefreq, priority, lastmod) {
  return "  <url><loc>" + loc + "</loc>" +
    (lastmod ? "<lastmod>" + lastmod + "</lastmod>" : "") + // full W3C datetime
    "<changefreq>" + changefreq + "</changefreq><priority>" + priority + "</priority></url>";
}
const staticPages = [
  ["", "hourly", "1.0"], ["ai-models.html", "hourly", "0.9"], ["machine-learning.html", "hourly", "0.9"],
  ["ai-business.html", "hourly", "0.9"], ["ai-policy.html", "hourly", "0.9"], ["robotics.html", "hourly", "0.8"],
  ["ai-hardware.html", "hourly", "0.8"], ["ai-tools.html", "hourly", "0.8"],
  ["about.html", "monthly", "0.5"], ["contact.html", "monthly", "0.4"],
  ["newsletters.html", "monthly", "0.4"], ["subscribe.html", "monthly", "0.4"],
  ["standards.html", "monthly", "0.4"], ["staff.html", "monthly", "0.4"]
];
const rows = staticPages.map((p) => urlEntry(p[0] === "" ? DOMAIN + "/" : abs(p[0]), p[1], p[2]));
ARTICLES.forEach((a) => rows.push(urlEntry(abs(a.slug + ".html"), "daily", "0.7", a.dateISO)));
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + rows.join("\n") + "\n</urlset>\n";
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap);
console.log("Wrote sitemap.xml with " + (staticPages.length + ARTICLES.length) + " URLs");

// --- Google News sitemap (last 48 hours; empty window falls back to homepage)
const cutoff = Date.now() - 48 * 3600 * 1000;
const recent = ARTICLES.filter((a) => new Date(a.dateISO).getTime() >= cutoff);
const newsRows = recent.length
  ? recent.map((a) =>
      "  <url>\n    <loc>" + abs(a.slug + ".html") + "</loc>\n" +
      "    <news:news>\n      <news:publication>\n        <news:name>" + esc(SITE.name) + "</news:name>\n" +
      "        <news:language>en</news:language>\n      </news:publication>\n" +
      "      <news:publication_date>" + a.dateISO + "</news:publication_date>\n" +
      "      <news:title>" + esc(a.title) + "</news:title>\n    </news:news>\n  </url>")
  : ["  <url><loc>" + DOMAIN + "/</loc></url>"];
const newsSitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n' +
  newsRows.join("\n") + "\n</urlset>\n";
fs.writeFileSync(path.join(ROOT, "news-sitemap.xml"), newsSitemap);
fs.writeFileSync(path.join(ROOT, "sitemap-news.xml"), newsSitemap); // backward-compatible alias
console.log("Wrote news-sitemap.xml with " + recent.length + " article(s) in the 48h window");

// --- RSS feed ----------------------------------------------------------------
const feedItems = ARTICLES.slice(0, 40).map((a) =>
  "    <item>\n" +
  "      <title>" + esc(a.title) + "</title>\n" +
  "      <link>" + abs(a.slug + ".html") + "</link>\n" +
  "      <guid isPermaLink=\"true\">" + abs(a.slug + ".html") + "</guid>\n" +
  "      <pubDate>" + new Date(a.dateISO).toUTCString() + "</pubDate>\n" +
  "      <category>" + esc(catByKey(a.category).label) + "</category>\n" +
  "      <description>" + esc(a.dek) + "</description>\n" +
  "    </item>").join("\n");
const feed = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<rss version="2.0"><channel>\n' +
  "  <title>" + esc(SITE.name) + "</title>\n" +
  "  <link>" + DOMAIN + "/</link>\n" +
  "  <description>" + esc(SITE.slogan) + "</description>\n" +
  "  <language>en</language>\n" +
  "  <lastBuildDate>" + new Date((ARTICLES[0] && ARTICLES[0].dateISO) || Date.now()).toUTCString() + "</lastBuildDate>\n" +
  feedItems + "\n" +
  "</channel></rss>\n";
fs.writeFileSync(path.join(ROOT, "feed.xml"), feed);
console.log("Wrote feed.xml with " + Math.min(40, ARTICLES.length) + " items");

// --- robots.txt (reference both sitemaps) ------------------------------------
const robots = "User-agent: *\nAllow: /\n\n" +
  "Sitemap: " + DOMAIN + "/sitemap.xml\n" +
  "Sitemap: " + DOMAIN + "/news-sitemap.xml\n";
fs.writeFileSync(path.join(ROOT, "robots.txt"), robots);

console.log("Build complete.");
