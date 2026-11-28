/* =============================================================================
   NEURAL DAILY NEWS — Application / rendering engine
   Builds shared chrome and renders every page type from window.AYS data.
   Vanilla JS, no dependencies, no build step.
   ============================================================================= */
(function () {
  "use strict";

  var AYS = window.AYS || {};
  var SITE = AYS.SITE;
  var CATEGORIES = AYS.CATEGORIES || [];

  /* ---- "Now": fixed reference time for relative datelines (window.AYS_NOW overrides) ---- */
  var NOW = (typeof window !== "undefined" && window.AYS_NOW) || Date.now();

  /* ---- Small utilities --------------------------------------------------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function slugify(s) {
    return String(s).toLowerCase().trim()
      .replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").slice(0, 70);
  }
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0);
  }
  function catByKey(key) {
    for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].key === key) return CATEGORIES[i];
    return { key: key, label: key, color: "#312e81", blurb: "", subcats: [] };
  }
  function catUrl(key) { return key + ".html"; }
  function articleUrl(a) { return a.slug + ".html"; }
  function absUrl(path) { return "https://" + SITE.domain + "/" + String(path).replace(/^\//, ""); }
  function ogImage(cat) { return absUrl("assets/img/og-" + (cat || "default") + ".png"); }

  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    var r = Math.max(0, Math.min(255, (n >> 16) + amt));
    var g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
    var b = Math.max(0, Math.min(255, (n & 255) + amt));
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  function relTime(iso) {
    var t = new Date(iso).getTime();
    var diff = Math.max(0, NOW - t);
    var mins = Math.round(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return mins + " min ago";
    var hrs = Math.round(mins / 60);
    if (hrs < 24) return hrs + (hrs === 1 ? " hour ago" : " hours ago");
    var days = Math.round(hrs / 24);
    if (days < 7) return days + (days === 1 ? " day ago" : " days ago");
    return fmtDate(iso);
  }
  function fmtDate(iso) {
    var d = new Date(iso);
    var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    return d.getUTCDate() + " " + months[d.getUTCMonth()] + " " + d.getUTCFullYear();
  }
  function fmtDateTime(iso) {
    var d = new Date(iso);
    var hh = ("0" + d.getUTCHours()).slice(-2), mm = ("0" + d.getUTCMinutes()).slice(-2);
    return fmtDate(iso) + " · " + hh + ":" + mm + " GMT";
  }
  function fullDateLong(ts) {
    var d = new Date(ts);
    var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    return days[d.getUTCDay()] + ", " + d.getUTCDate() + " " + months[d.getUTCMonth()] + " " + d.getUTCFullYear();
  }

  /* ---- Assemble the article set ------------------------------------------ */
  // Only surface stories whose category still exists (removing a category
  // removes all of its stories from every part of the site).
  var CAT_KEYS = {};
  CATEGORIES.forEach(function (c) { CAT_KEYS[c.key] = true; });

  var GEN = AYS.GENERATED_ARTICLES || [];
  var bySlug = {};
  var ARTICLES = [];
  (AYS.SEED_ARTICLES || []).concat(GEN).forEach(function (a) {
    if (!a || !a.slug || bySlug[a.slug]) return;
    if (!CAT_KEYS[a.category]) return;
    // Derived, deterministic fields
    a.views = a.views || (8000 + (hash(a.slug) % 92000));
    a.readMins = a.readMins || 4;
    bySlug[a.slug] = a;
    ARTICLES.push(a);
  });
  ARTICLES.sort(function (a, b) { return new Date(b.dateISO) - new Date(a.dateISO); });

  function byCat(key) { return ARTICLES.filter(function (a) { return a.category === key; }); }
  function trending() {
    var t = ARTICLES.filter(function (a) { return a.trending; });
    return (t.length ? t : ARTICLES).slice(0, 8);
  }
  function mostRead() {
    return ARTICLES.slice().sort(function (a, b) { return b.views - a.views; }).slice(0, 6);
  }
  function editorsPicks() {
    return ARTICLES.filter(function (a) { return a.featured; }).slice(0, 6);
  }
  function related(a, n) {
    return ARTICLES.filter(function (x) { return x.slug !== a.slug && x.category === a.category; }).slice(0, n || 4);
  }

  AYS.getArticles = function () { return ARTICLES; };
  AYS.getArticle = function (slug) { return bySlug[slug]; };

  /* ---- Icons ------------------------------------------------------------- */
  var ICON = {
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" fill="none"/><line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none"><line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" stroke-width="2"/><line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="2"/><line x1="3" y1="18" x2="21" y2="18" stroke="currentColor" stroke-width="2"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="1.5" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22.5"/><line x1="1.5" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22.5" y2="12"/><line x1="4.2" y1="4.2" x2="6" y2="6"/><line x1="18" y1="18" x2="19.8" y2="19.8"/><line x1="19.8" y1="4.2" x2="18" y2="6"/><line x1="6" y1="18" x2="4.2" y2="19.8"/></g></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.8 6.8 0 0 0 9.8 9.8z"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M18.9 2H22l-7.1 8.1L23 22h-6.6l-5.2-6.8L5.3 22H2l7.6-8.7L1.5 2h6.8l4.7 6.2L18.9 2zm-1.2 18h1.8L7 3.9H5.1L17.7 20z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-2.9h2.4V9.8c0-2.4 1.4-3.7 3.6-3.7 1 0 2.1.2 2.1.2v2.3h-1.2c-1.2 0-1.5.7-1.5 1.5v1.8H16l-.4 2.9h-2.2v7A10 10 0 0 0 22 12z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.5.3 1.1.4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.5.2-1.1.3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9a3.7 3.7 0 0 1-.9-1.4c-.2-.5-.3-1.1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.5-.2 1.1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1C2.6 9.5 2.6 9.9 2.6 12s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1a3.5 3.5 0 0 0-.8-1.3 3.5 3.5 0 0 0-1.3-.8c-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 8.1a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zm6.3-8.3a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C19.3 5 12 5 12 5s-7.3 0-8.8.5A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8C4.7 19 12 19 12 19s7.3 0 8.8-.5a2.5 2.5 0 0 0 1.8-1.8C23 15.2 23 12 23 12zm-13 3V9l5.2 3-5.2 3z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path d="M20.4 3H3.6A.6.6 0 0 0 3 3.6v16.8a.6.6 0 0 0 .6.6h16.8a.6.6 0 0 0 .6-.6V3.6a.6.6 0 0 0-.6-.6zM8.3 18.3H5.5V9.7h2.8v8.6zM6.9 8.5a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2zm11.4 9.8h-2.8v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3H9.7V9.7h2.7v1.2h.1a3 3 0 0 1 2.6-1.5c2.9 0 3.4 1.9 3.4 4.3v4.6z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.6.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.6-1.5-.9-2c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.7-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.2-.3-.2-.5-.3zM12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>'
  };

  /* ---- Photography (real Commons photos; optional article.imageUrl wins) -- */
  var SLUG_PHOTO = {
    "frontier-reasoning-model-plans-week-long-projects": "assets/img/photos/frontier-wide.jpg",
    "frontier-ai-safety-audits-begin-under-landmark-accord": "assets/img/photos/capitol-front.jpg",
    "next-gen-ai-accelerator-4x-efficiency-datacenter-power": "assets/img/photos/wafer.jpg",
    "humanoid-robots-million-warehouse-hours-milestone": "assets/img/photos/ocado-bots.jpg",
    "open-weights-model-matches-closed-frontier-reasoning": "assets/img/photos/frontier-wide.jpg",
    "driverless-fleets-expand-twenty-cities-safety-report": "assets/img/photos/waymo.jpg",
    "gigawatt-ai-campuses-utilities-grid-race": "assets/img/photos/pylon.jpg",
    "deepfake-watermark-rules-global-voice-ai-threshold": "assets/img/photos/cern-data.jpg"
  };
  // Category photo pools (all bright, real Commons photos). A slug hash picks one,
  // so neighbouring cards in "More from" rails don't repeat the same image.
  var CAT_PHOTO = {
    "ai-models": ["assets/img/photos/frontier.jpg", "assets/img/photos/cern-data.jpg", "assets/img/photos/wafer.jpg", "assets/img/photos/frontier-wide.jpg"],
    "ai-policy": ["assets/img/photos/capitol-front.jpg", "assets/img/photos/capitol.jpg"],
    "ai-hardware": ["assets/img/photos/wafer.jpg", "assets/img/photos/frontier.jpg", "assets/img/photos/pylon.jpg"],
    "robotics": ["assets/img/photos/ocado-bots.jpg", "assets/img/photos/argo.jpg", "assets/img/photos/waymo.jpg"],
    "machine-learning": ["assets/img/photos/cern-data.jpg", "assets/img/photos/frontier.jpg", "assets/img/photos/wafer.jpg"],
    "ai-business": ["assets/img/photos/frontier-wide.jpg", "assets/img/photos/pylon.jpg", "assets/img/photos/cern-data.jpg"],
    "ai-tools": ["assets/img/photos/cern-data.jpg", "assets/img/photos/wafer.jpg", "assets/img/photos/frontier.jpg"]
  };
  function slugHash(s) { var h = 0; s = String(s || ""); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function photoFor(a, avoid) {
    if (a && a.imageUrl) return a.imageUrl;
    if (a && SLUG_PHOTO[a.slug]) return SLUG_PHOTO[a.slug];
    var pool = (a && CAT_PHOTO[a.category]) || CAT_PHOTO["ai-models"];
    var start = slugHash(a && a.slug) % pool.length;
    if (avoid) for (var i = 0; i < pool.length; i++) { var p = pool[(start + i) % pool.length]; if (!avoid[p]) return p; }
    return pool[start];
  }
  function phMedia(a, opts) {
    opts = opts || {};
    var src = opts.src || photoFor(a);
    var lazy = opts.eager ? "" : ' loading="lazy"';
    var w = opts.w || 800, h = opts.h || 500;
    return '<img class="ph-img" src="' + esc(src) + '" alt="' + esc(a.imageAlt || a.title || "") +
      '" width="' + w + '" height="' + h + '"' + lazy + ' decoding="async">';
  }

  /* ---- Card builders ----------------------------------------------------- */
  function metaLine(a, opts) {
    opts = opts || {};
    var bits = [];
    if (!opts.noCat) bits.push('<span>' + esc(catByKey(a.category).label) + '</span>');
    bits.push('<time datetime="' + esc(a.dateISO) + '">' + esc(relTime(a.dateISO)) + '</time>');
    if (opts.read) bits.push('<span>' + a.readMins + ' min read</span>');
    return bits.join('<span class="dot-sep"></span>');
  }

  function card(a, variant, src) {
    variant = variant || "";
    var c = catByKey(a.category);
    var badge = a.breaking ? '<span class="card__badge card__badge--live">Breaking</span>' : "";
    var dek = variant.indexOf("no-dek") === -1 && a.dek ? '<p class="card__dek">' + esc(a.dek) + '</p>' : "";
    return '' +
      '<article class="card ' + variant + '" style="--accent:' + c.color + '">' +
        '<a class="card__media" href="' + articleUrl(a) + '" aria-label="' + esc(a.title) + '">' +
          phMedia(a, { src: src }) + badge +
        '</a>' +
        '<div class="card__body">' +
          '<a class="card__cat" href="' + catUrl(a.category) + '">' + esc(c.label) + '</a>' +
          '<h3 class="card__title"><a href="' + articleUrl(a) + '">' + esc(a.title) + '</a></h3>' +
          dek +
          '<div class="card__meta">' + metaLine(a, { noCat: true, read: true }) + '</div>' +
        '</div>' +
      '</article>';
  }

  function heroOverlay(a) {
    var c = catByKey(a.category);
    var badge = a.breaking ? '<span class="pill-live">Breaking</span> ' : "";
    return '' +
      '<article class="hero-overlay" style="--accent:' + c.color + '">' +
        '<a class="card__media" href="' + articleUrl(a) + '" style="position:absolute;inset:0;border-radius:0">' + phMedia(a) + '</a>' +
        '<div class="hero-overlay__scrim"></div>' +
        '<div class="hero-overlay__body">' +
          '<a class="card__cat" href="' + catUrl(a.category) + '">' + esc(c.label) + '</a>' +
          '<h2 class="card__title"><a href="' + articleUrl(a) + '" style="color:#fff">' + esc(a.title) + '</a></h2>' +
          '<p class="card__dek">' + esc(a.dek) + '</p>' +
          '<div class="card__meta">' + badge + '<span>By ' + esc(a.author) + '</span><span class="dot-sep"></span><time datetime="' + esc(a.dateISO) + '">' + esc(relTime(a.dateISO)) + '</time></div>' +
        '</div>' +
      '</article>';
  }

  function headlineItem(a) {
    var c = catByKey(a.category);
    return '<li><div class="headline-item" style="--accent:' + c.color + '">' +
      '<div><span class="headline-item__cat">' + esc(c.label) + '</span>' +
      '<h3 class="headline-item__title"><a href="' + articleUrl(a) + '">' + esc(a.title) + '</a></h3></div></div></li>';
  }

  function rankedItem(a) {
    return '<li><div><h3 class="ranked__title"><a href="' + articleUrl(a) + '">' + esc(a.title) + '</a></h3>' +
      '<div class="ranked__meta">' + esc(catByKey(a.category).label) + ' · ' + relTime(a.dateISO) + '</div></div></li>';
  }

  /* ---- Shared chrome ----------------------------------------------------- */
  function socialLinks(cls) {
    var s = SITE.social;
    return '<div class="' + cls + '">' +
      '<a href="' + s.x + '" aria-label="Neural Daily on X" rel="noopener">' + ICON.x + '</a>' +
      '<a href="' + s.facebook + '" aria-label="Neural Daily on Facebook" rel="noopener">' + ICON.facebook + '</a>' +
      '<a href="' + s.instagram + '" aria-label="Neural Daily on Instagram" rel="noopener">' + ICON.instagram + '</a>' +
      '<a href="' + s.youtube + '" aria-label="Neural Daily on YouTube" rel="noopener">' + ICON.youtube + '</a>' +
      '<a href="' + s.linkedin + '" aria-label="Neural Daily on LinkedIn" rel="noopener">' + ICON.linkedin + '</a>' +
      '</div>';
  }

  function brand(extraClass) {
    return '<a class="brand ' + (extraClass || "") + '" href="index.html" aria-label="' + esc(SITE.name) + ' home">' +
      '<span class="brand__word">Neural Daily</span></a>';
  }

  function navLinksHtml() {
    var out = "";
    CATEGORIES.forEach(function (c) {
      out += '<li><a href="' + catUrl(c.key) + '" style="--accent:' + c.color + '">' + esc(c.label) + '</a></li>';
    });
    return out;
  }

  function buildHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var page = document.body.getAttribute("data-page");
    var activeCat = document.body.getAttribute("data-cat");
    var slim = page !== "home";

    var secs = "";
    CATEGORIES.forEach(function (c) {
      var cur = activeCat && activeCat === c.key ? ' aria-current="page"' : "";
      secs += '<a href="' + catUrl(c.key) + '"' + cur + '>' + esc(c.label) + '</a>';
    });

    header.innerHTML =
      '<a class="skip-link" href="#main">Skip to content</a>' +
      '<nav class="ndn-nav" aria-label="Sections"><div class="wrap">' +
        '<span class="date">' + esc(fullDateLong(NOW)) + '</span>' +
        '<div class="secs">' + secs + '</div>' +
        '<span class="grow"></span>' +
        '<a href="search.html">Search</a>' +
        '<button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="ays-drawer" data-menu-open>Menu</button>' +
      '</div></nav>' +
      '<div class="field' + (slim ? " field--slim" : "") + '"><div class="wrap">' +
        '<div class="mast">' +
          '<a class="wordmark" href="index.html">Neural Daily</a>' +
          '<a class="subscribe" href="subscribe.html">Subscribe</a>' +
        '</div>' +
        (slim ? "" : '<div id="ndn-field-lead"></div>') +
      '</div></div>';

    var oldNav = document.getElementById("ays-mainnav"); if (oldNav) oldNav.remove();
    var oldBrk = document.getElementById("ays-breaking"); if (oldBrk) oldBrk.remove();
    // Breaking ticker only on home, below the field
    if (!slim) {
      header.insertAdjacentHTML("afterend", buildBreaking());
    }

    buildDrawer(activeCat, page);
    wireHeader();
  }

  function buildBreaking() {
    var items = ARTICLES.filter(function (a) { return a.breaking || a.trending; }).slice(0, 8);
    if (!items.length) items = ARTICLES.slice(0, 8);
    var seq = items.map(function (a) {
      return '<span class="breaking__item"><time>' + esc(relTime(a.dateISO)) + '</time>' +
        '<a href="' + articleUrl(a) + '">' + esc(a.title) + '</a></span>';
    }).join("");
    // Two identical sequences → seamless loop. The clone is hidden from AT and
    // taken out of the tab order so headlines aren't announced/tabbed twice.
    return '<div id="ays-breaking" class="breaking" role="region" aria-label="Breaking news">' +
      '<span class="breaking__label">Breaking</span>' +
      '<div class="breaking__viewport"><div class="breaking__track">' +
        '<div class="breaking__seq">' + seq + '</div>' +
        '<div class="breaking__seq" aria-hidden="true" inert>' + seq + '</div>' +
      '</div></div>' +
      '<button class="breaking__pause" type="button" data-ticker-toggle aria-pressed="false" aria-label="Pause breaking news ticker">' + ICON.pause + '</button>' +
      '</div>';
  }

  function buildDrawer(activeCat, page) {
    var existing = document.querySelector(".drawer");
    if (existing) existing.remove();
    var items = CATEGORIES.map(function (c) {
      return '<li><a href="' + catUrl(c.key) + '"' + (activeCat === c.key ? ' aria-current="page"' : "") + '>' +
        esc(c.label) + '<span class="cat-dot" style="--accent:' + c.color + '"></span></a></li>';
    }).join("");
    var d = document.createElement("div");
    d.className = "drawer";
    d.id = "ays-drawer";
    d.innerHTML =
      '<div class="drawer__scrim" data-menu-close></div>' +
      '<div class="drawer__panel" role="dialog" aria-label="Menu">' +
        '<div class="drawer__head"><span class="brand__word">Neural Daily</span>' +
          '<button class="drawer__close" data-menu-close aria-label="Close menu">&times;</button></div>' +
        '<ul class="drawer__nav">' + items +
          '<li><a href="about.html">About</a></li>' +
          '<li><a href="standards.html">Editorial standards</a></li>' +
          '<li><a href="staff.html">News Desk</a></li>' +
          '<li><a href="contact.html">Contact</a></li>' +
        '</ul>' +
      '</div>';
    document.body.appendChild(d);
  }

  function buildFooter() {
    var footer = document.querySelector(".site-footer");
    if (!footer) return;
    var colA = CATEGORIES.slice(0, 5);
    var colB = CATEGORIES.slice(5);
    function colList(cats) {
      return cats.map(function (c) { return '<li><a href="' + catUrl(c.key) + '">' + esc(c.label) + '</a></li>'; }).join("");
    }
    footer.innerHTML =
      '<div class="footer-top"><div class="wrap"><div class="footer-grid">' +
        '<div class="footer-brand">' +
          '<span class="brand__word">Neural Daily</span>' +
          '<p>' + esc(SITE.slogan) + ' ' + esc(SITE.name) + ' covers AI models, machine learning research, robotics, chips and policy.</p>' +
          socialLinks("footer-social") +
        '</div>' +
        '<div class="footer-col"><h4>Sections</h4><ul>' + colList(colA) + '</ul></div>' +
        '<div class="footer-col"><h4>More</h4><ul>' + colList(colB) + '</ul></div>' +
        '<div class="footer-col"><h4>Company</h4><ul>' +
          '<li><a href="about.html">About</a></li>' +
          '<li><a href="standards.html">Editorial standards</a></li>' +
          '<li><a href="staff.html">News Desk</a></li>' +
          '<li><a href="contact.html">Contact</a></li></ul></div>' +
        '<div class="footer-col"><h4>Follow</h4><ul>' +
          '<li><a href="newsletters.html">Newsletters</a></li>' +
          '<li><a href="subscribe.html">Subscribe</a></li>' +
          '<li><a href="' + SITE.social.x + '" rel="noopener">X (Twitter)</a></li>' +
          '<li><a href="' + SITE.social.youtube + '" rel="noopener">YouTube</a></li></ul></div>' +
      '</div></div></div>' +
      '<div class="wrap"><div class="footer-bottom">' +
        '<span>© ' + new Date(NOW).getUTCFullYear() + ' ' + esc(SITE.name) + '. Artificial intelligence, reported daily.</span>' +
        '<nav aria-label="Legal">' +
          '<a href="about.html">About</a>' +
          '<a href="staff.html">News Desk</a>' +
          '<a href="privacy.html">Privacy</a>' +
          '<a href="terms.html">Terms</a>' +
          '<a href="standards.html">Standards</a>' +
          '<a href="contact.html">Contact</a>' +
        '</nav>' +
      '</div></div>';
  }

  /* ---- Header interactions ---------------------------------------------- */
  function wireHeader() {
    // Theme toggle
    var stored = null;
    try { stored = localStorage.getItem("ays-theme"); } catch (e) {}
    if (stored) document.documentElement.setAttribute("data-theme", stored);
    updateThemeIcon();
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cur = document.documentElement.getAttribute("data-theme");
        var next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("ays-theme", next); } catch (e) {}
        updateThemeIcon();
      });
    });

    // Drawer with focus management (modal dialog semantics)
    var drawer = document.querySelector(".drawer");
    var panel = drawer && drawer.querySelector(".drawer__panel");
    var lastTrigger = null;
    var bgEls = [document.querySelector(".site-header"), document.getElementById("ays-mainnav"),
                 document.getElementById("ays-breaking"), document.getElementById("main"), document.querySelector(".site-footer")];
    function setExpanded(v) {
      document.querySelectorAll("[data-menu-open]").forEach(function (b) { b.setAttribute("aria-expanded", v ? "true" : "false"); });
    }
    function openDrawer(trigger) {
      if (!drawer) return;
      lastTrigger = trigger || document.querySelector("[data-menu-open]");
      drawer.classList.add("is-open");
      document.body.style.overflow = "hidden";
      if (panel) panel.setAttribute("aria-modal", "true");
      bgEls.forEach(function (el) { if (el) el.setAttribute("inert", ""); });
      setExpanded(true);
      var closeBtn = drawer.querySelector(".drawer__close");
      if (closeBtn) closeBtn.focus();
    }
    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove("is-open");
      document.body.style.overflow = "";
      bgEls.forEach(function (el) { if (el) el.removeAttribute("inert"); });
      setExpanded(false);
      if (lastTrigger) lastTrigger.focus();
    }
    document.querySelectorAll("[data-menu-open]").forEach(function (b) {
      b.addEventListener("click", function () { openDrawer(b); });
    });
    document.querySelectorAll("[data-menu-close]").forEach(function (b) {
      b.addEventListener("click", closeDrawer);
    });
    document.addEventListener("keydown", function (e) {
      if (!drawer || !drawer.classList.contains("is-open")) return;
      if (e.key === "Escape") { closeDrawer(); return; }
      if (e.key === "Tab" && panel) {
        var f = panel.querySelectorAll('a[href], button:not([disabled])');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // Breaking-ticker pause/play control
    document.querySelectorAll("[data-ticker-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var bar = document.getElementById("ays-breaking");
        if (!bar) return;
        var paused = bar.classList.toggle("is-paused");
        btn.setAttribute("aria-pressed", paused ? "true" : "false");
        btn.setAttribute("aria-label", paused ? "Play breaking news ticker" : "Pause breaking news ticker");
        btn.innerHTML = paused ? ICON.play : ICON.pause;
      });
    });

    // Sticky shadow on nav
    var nav = document.getElementById("ays-mainnav");
    if (nav) {
      var sentinel = nav.offsetTop;
      window.addEventListener("scroll", function () {
        if (window.scrollY > sentinel + 4) nav.classList.add("is-stuck"); else nav.classList.remove("is-stuck");
      }, { passive: true });
    }
  }
  function updateThemeIcon() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.innerHTML = dark ? ICON.sun : ICON.moon;
      b.setAttribute("aria-pressed", dark ? "true" : "false");
      b.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  function toast(msg) {
    var t = document.createElement("div");
    t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add("is-visible"); });
    setTimeout(function () { t.classList.remove("is-visible"); setTimeout(function () { t.remove(); }, 350); }, 2600);
  }
  AYS.toast = toast;

  // Intercept demo forms (newsletter, contact, subscribe, search-on-page)
  function wireDemoForms() {
    document.addEventListener("submit", function (e) {
      var form = e.target;
      if (form.matches("[data-demo-form]")) {
        e.preventDefault();
        toast(form.getAttribute("data-demo-msg") || "Thanks — this is a demo, nothing was sent.");
        form.reset();
      }
    });
  }

  /* ---- Section renderer helper ------------------------------------------ */
  function sectionHead(title, link, accent) {
    return '<div class="section-head" style="--accent:' + (accent || "var(--navy-800)") + '">' +
      '<h2 class="section-head__title">' + esc(title) + '</h2>' +
      (link ? '<a class="section-head__link" href="' + link.href + '">' + esc(link.label) + '</a>' : "") +
      '</div>';
  }

  /* ---- HOME -------------------------------------------------------------- */
  function mountHome(root) {
    var lead = ARTICLES.filter(function (a) { return a.featured; })[0] || ARTICLES[0];
    var rest = lead ? ARTICLES.filter(function (a) { return a.slug !== lead.slug; }) : [];
    var mid = rest[0];
    var rail = rest.slice(1, 5);
    var latest = rest.slice(0, 3);

    // Lead package lives in the crimson field (already in the header).
    // With one story the mid column and rail are omitted; with none, the field stays a wordmark only.
    var fieldLead = document.getElementById("ndn-field-lead");
    if (fieldLead && lead) {
      var railHtml = rail.map(function (a, i) {
        return '<li><span class="n">' + (i + 1) + '</span><div>' +
          '<h3><a href="' + articleUrl(a) + '">' + esc(a.title) + '</a></h3>' +
          '<p class="byline">' + esc(a.author) + ' · ' + esc(catByKey(a.category).label) + '</p></div></li>';
      }).join("");
      var midBlock = mid
        ? ('<a class="mid-photo" href="' + articleUrl(mid) + '">' + phMedia(mid, { w: 800, h: 800 }) + '</a>' +
           '<div class="mid-copy"><p class="kicker">' + esc(catByKey(mid.category).label) + '</p>' +
             '<h2><a href="' + articleUrl(mid) + '">' + esc(mid.title) + '</a></h2>' +
             '<p class="byline">' + esc(mid.author) + ' · ' + esc(fmtDate(mid.dateISO)) + '</p></div>')
        : "";
      var railBlock = rail.length ? '<aside class="rail"><p class="rail-title">Top headlines</p><ol>' + railHtml + '</ol></aside>' : "";
      var solo = (!mid ? " field-lead--solo" : "");
      fieldLead.innerHTML =
        '<div class="field-lead' + solo + '">' +
          '<a class="lead-photo" href="' + articleUrl(lead) + '">' + phMedia(lead, { eager: true, w: 1200, h: 800 }) + '</a>' +
          midBlock +
          '<div class="lead-copy"><p class="kicker">' + esc(catByKey(lead.category).label) + '</p>' +
            '<h1 class="lead-title"><a href="' + articleUrl(lead) + '">' + esc(lead.title) + '</a></h1>' +
            '<p class="byline">' + esc(lead.author) + ' · ' + esc(lead.location || "") + ' · ' + esc(fmtDate(lead.dateISO)) + '</p></div>' +
          railBlock +
        '</div>';
    }

    var html = "";
    html += '<h1 class="visually-hidden">' + esc(SITE.name) + ' — latest news, analysis and headlines</h1>';

    if (!ARTICLES.length) {
      html += '<section class="section"><div class="wrap"><div class="empty-state">' +
        '<h2>No stories yet</h2><p>The desk is open. Coverage begins as soon as the first story is filed.</p>' +
        '</div></div></section>';
      root.innerHTML = html;
      return;
    }

    if (latest.length) {
      html += '<section class="section"><div class="wrap">' +
        sectionHead("Latest", { href: "ai-models.html", label: "All the latest" }) +
        '<div class="grid grid--3">' + latest.map(function (a) { return card(a); }).join("") + '</div>' +
        '</div></section>';
    }

    var featCats = CATEGORIES;
    html += '<section class="section"><div class="wrap"><div class="feature-grid"><div>';
    featCats.slice(0, 4).forEach(function (c) {
      var arts = byCat(c.key).slice(0, 3);
      if (!arts.length) return;
      html += '<div style="margin-bottom:34px">' +
        sectionHead(c.label, { href: catUrl(c.key), label: "More " + c.label }) +
        '<div class="grid grid--3">' + arts.map(function (a) { return card(a, "no-dek"); }).join("") + '</div></div>';
    });
    html += '</div>' + homeRail() + '</div></div></section>';

    var picks = editorsPicks();
    if (picks.length) {
      html += '<section class="section"><div class="wrap">' +
        sectionHead("Editors' Picks") +
        '<div class="grid grid--3">' + picks.slice(0, 3).map(function (a) { return card(a); }).join("") + '</div>' +
        '</div></section>';
    }

    featCats.slice(4).forEach(function (c) {
      var arts = byCat(c.key).slice(0, 4);
      if (arts.length < 2) return;
      html += '<section class="section"><div class="wrap">' +
        sectionHead(c.label, { href: catUrl(c.key), label: "More " + c.label }) +
        '<div class="grid grid--4">' + arts.map(function (a) { return card(a); }).join("") + '</div>' +
        '</div></section>';
    });

    html += '<section class="section"><div class="wrap">' + newsletterHtml() + '</div></section>';
    root.innerHTML = html;
  }

  function homeRail() {
    var mr = mostRead();
    var topics = AYS.TRENDING_TOPICS || [];
    return '<aside class="rail">' +
      '<div class="section-head" style="--accent:var(--red-600)"><h2 class="section-head__title">Most Read</h2></div>' +
      '<ol class="ranked">' + mr.map(rankedItem).join("") + '</ol>' +
      '<div style="height:26px"></div>' +
      '<div class="rail__box">' +
        '<div class="section-head" style="--accent:var(--navy-800);border-bottom-width:1px"><h2 class="section-head__title" style="font-size:1.05rem">Trending Topics</h2></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">' +
          topics.map(function (t) { return '<a class="tag" href="search.html?q=' + encodeURIComponent(t) + '">#' + esc(t.replace(/\s+/g, "")) + '</a>'; }).join("") +
        '</div>' +
      '</div>' +
      '</aside>';
  }

  function newsletterHtml() {
    return '<div class="newsletter">' +
      '<div><span class="eyebrow" style="color:#c4b5fd">The Neural Brief</span>' +
        '<h2>AI, explained — in your inbox</h2>' +
        '<p>Sign up for our free daily newsletter and get the AI stories that matter, distilled by the Neural Daily newsroom every morning.</p></div>' +
      '<div><form class="newsletter__form" data-demo-form data-demo-msg="Thanks for subscribing to The Neural Brief (demo).">' +
        '<input type="email" name="email" placeholder="Your email address" aria-label="Email address" required>' +
        '<button type="submit">Subscribe</button></form>' +
        '<p class="newsletter__note">By subscribing you agree to our terms. This is a demonstration form.</p></div>' +
    '</div>';
  }

  /* ---- CATEGORY ---------------------------------------------------------- */
  function mountCategory(root, key) {
    var c = catByKey(key);
    var arts = byCat(key);
    // Keep the descriptive authored <title>; only set it if absent.
    if (!document.title || document.title === SITE.name) document.title = c.label + " News — " + SITE.name;
    var url = absUrl(catUrl(key));
    setCanonical(url);
    setProp("og:url", url);
    setProp("og:image", ogImage(key));
    setMeta("twitter:image", ogImage(key));

    var hero = '<section class="page-hero" style="--accent:' + c.color + '"><div class="wrap"><div class="page-hero__inner">' +
      '<div><h1>' + esc(c.label) + '</h1><p>' + esc(c.blurb) + '</p></div>' +
      '<span class="page-hero__count">' + arts.length + ' stories</span>' +
      '</div></div></section>';

    var subnav = '<div class="wrap"><nav class="subcat-nav" aria-label="' + esc(c.label) + ' topics">' +
      '<a class="is-active" href="' + catUrl(key) + '">All ' + esc(c.label) + '</a>' +
      (c.subcats || []).map(function (s) { return '<a href="search.html?q=' + encodeURIComponent(s) + '">' + esc(s) + '</a>'; }).join("") +
      '</nav></div>';

    var body;
    if (!arts.length) {
      body = '<div class="wrap"><div class="empty-state"><h2>No stories yet</h2><p>The ' + esc(c.label) + ' desk will publish here soon.</p></div></div>';
    } else {
      var lead = arts[0];
      var next = arts.slice(1, 4);
      var rest = arts.slice(4);
      body = '<section class="section" style="padding-top:20px"><div class="wrap">' +
        '<div class="feature-grid"><div>' +
          '<h2 class="visually-hidden">Top ' + esc(c.label) + ' stories</h2>' +
          '<div class="grid grid--2" style="align-items:start">' +
            '<div style="grid-column:1 / -1">' + card(lead, "card--lead") + '</div>' +
          '</div>' +
          '<div class="grid grid--3" style="margin-top:26px">' + next.map(function (a) { return card(a, "no-dek"); }).join("") + '</div>' +
          (rest.length ? '<hr class="divider"><div class="grid grid--3" id="cat-more">' + rest.slice(0, 6).map(function (a) { return card(a, "no-dek"); }).join("") + '</div>' : "") +
        '</div>' +
        catRail(key) +
        '</div></div></section>';
    }
    root.innerHTML = hero + subnav + body;
  }

  function catRail(key) {
    var mr = mostRead();
    var other = ARTICLES.filter(function (a) { return a.category !== key; }).slice(0, 4);
    return '<aside class="rail">' +
      '<div class="section-head" style="--accent:var(--red-600)"><h2 class="section-head__title">Most Read</h2></div>' +
      '<ol class="ranked">' + mr.map(rankedItem).join("") + '</ol>' +
      '<div style="height:24px"></div>' +
      '<div class="section-head" style="--accent:var(--navy-800)"><h2 class="section-head__title">Across Neural Daily</h2></div>' +
      '<ul class="headline-list">' + other.map(headlineItem).join("") + '</ul>' +
      '</aside>';
  }

  /* ---- ARTICLE ----------------------------------------------------------- */
  function getParam(name) {
    var m = new RegExp("[?&]" + name + "=([^&]*)").exec(location.search);
    if (!m) return null;
    try { return decodeURIComponent(m[1].replace(/\+/g, " ")); }
    catch (e) { return m[1].replace(/\+/g, " "); }
  }

  function renderBody(blocks) {
    if (!blocks || !blocks.length) return "<p>Full report to follow.</p>";
    return blocks.map(function (b) {
      if (b.type === "h2") return "<h2>" + esc(b.text) + "</h2>";
      if (b.type === "quote") return "<blockquote>" + esc(b.text) + (b.cite ? "<cite>" + esc(b.cite) + "</cite>" : "") + "</blockquote>";
      if (b.type === "list") return "<ul>" + (b.items || []).map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
      return "<p>" + esc(b.text) + "</p>";
    }).join("");
  }

  // Optional a.sources: [{ name, url }] — the posts/documents the story is based on.
  function sourcesHtml(list) {
    list = (list || []).filter(function (x) { return x && x.name && /^https?:\/\//.test(x.url || ""); });
    if (!list.length) return "";
    return '<h2>Sources</h2><ul class="sources">' + list.map(function (x) {
      return '<li><a href="' + esc(x.url) + '" rel="noopener nofollow" target="_blank">' + esc(x.name) + '</a></li>';
    }).join("") + '</ul>';
  }

  function initials(name) {
    return String(name || "ND").split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase();
  }

  function mountArticle(root) {
    // Prefer the trusted baked slug on generated pages; fall back to ?slug= on the template.
    var slug = (document.body && document.body.getAttribute("data-slug")) || getParam("slug");
    var a = slug ? bySlug[slug] : ARTICLES[0];
    if (!a) {
      document.title = "Story not found — " + SITE.name;
      root.innerHTML = '<div class="wrap"><div class="empty-state" style="padding:70px 20px">' +
        '<div style="font-family:var(--font-serif);font-size:3.4rem;color:var(--red-600)">Story not found</div>' +
        '<p style="max-width:440px;margin:10px auto 22px">This story may have been moved or removed. Browse our latest coverage instead.</p>' +
        '<a class="btn-subscribe" style="background:var(--red-600)" href="index.html">Back to homepage</a></div></div>';
      return;
    }

    var c = catByKey(a.category);
    var shareUrl = absUrl(articleUrl(a));
    document.title = a.title + " — " + SITE.name;
    setArticleSeo(a, shareUrl);
    injectArticleJsonLd(a, shareUrl);

    var badge = a.breaking ? '<span class="pill-live">Breaking</span> ' : "";

    var main = '<div class="wrap"><div class="article-grid">' +
      '<article class="article" style="--accent:' + c.color + '">' +
        '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span>›</span>' +
          '<a href="' + catUrl(a.category) + '">' + esc(c.label) + '</a>' +
          (a.subcat ? '<span>›</span><span>' + esc(a.subcat) + '</span>' : "") + '</nav>' +
        '<header class="article__header">' +
          '<span class="article__kicker">' + badge + esc(a.subcat || c.label) + '</span>' +
          '<h1 class="article__title">' + esc(a.title) + '</h1>' +
          '<p class="article__dek">' + esc(a.dek) + '</p>' +
        '</header>' +
        '<div class="byline">' +
          '<span class="byline__avatar">' + esc(initials(a.author)) + '</span>' +
          '<span class="byline__meta"><span class="byline__name">' + esc(a.author) + '</span><br>' +
            '<span class="byline__sub">' + esc(a.authorTitle || "Neural Daily News") + ' · ' + esc(a.location || SITE.hq) + '</span></span>' +
          '<span class="byline__spacer"></span>' +
          '<span class="byline__meta byline__sub" style="text-align:right">Published ' + esc(fmtDateTime(a.dateISO)) + '<br>' + a.readMins + ' min read</span>' +
        '</div>' +
        shareRow(shareUrl, a.title) +
        '<figure class="figure"><div class="figure__media">' + phMedia(a) + '</div>' +
          '<figcaption><b>' + esc(a.imageCaption || a.title) + '</b> <span class="figure__credit">' + esc(a.imageCredit || "Neural Daily") + '</span></figcaption></figure>' +
        '<div class="prose">' + renderBody(a.body) + sourcesHtml(a.sources) + '</div>' +
        (a.tags && a.tags.length ? '<div class="article__tags">' + a.tags.map(function (t) { return '<a class="tag" href="search.html?q=' + encodeURIComponent(t) + '">' + esc(t) + '</a>'; }).join("") + '</div>' : "") +
        '<div class="article-foot-share"><span>Share this story</span>' + shareInline(shareUrl, a.title) + '</div>' +
        authorBox(a) +
      '</article>' +
      articleSidebar(a) +
    '</div></div>';

    // Related
    var rel = related(a, 4);
    var relHtml = rel.length ? '<section class="section section--alt" style="margin-top:20px"><div class="wrap">' +
      sectionHead("More from " + c.label, { href: catUrl(a.category), label: "See all" }, c.color) +
      '<div class="grid grid--4">' + (function () { var used = {}; used[photoFor(a)] = true; return rel.map(function (x) { var src = photoFor(x, used); used[src] = true; return card(x, "no-dek", src); }); })().join("") + '</div></div></section>' : "";

    root.innerHTML = '<div class="read-progress" data-progress></div>' + main + relHtml;
    wireReadingProgress();
    wireShare(shareUrl, a.title);
  }

  function shareRow(url, title) {
    return '<div class="byline" style="border-top:0;margin-top:0;padding-top:0;display:none"></div>';
  }
  function shareInline(url, title) {
    var enc = encodeURIComponent(url), t = encodeURIComponent(title);
    return '<div class="share">' +
      '<a href="https://x.com/intent/tweet?url=' + enc + '&text=' + t + '" aria-label="Share on X" rel="noopener" target="_blank">' + ICON.x + '</a>' +
      '<a href="https://www.facebook.com/sharer/sharer.php?u=' + enc + '" aria-label="Share on Facebook" rel="noopener" target="_blank">' + ICON.facebook + '</a>' +
      '<a href="https://www.linkedin.com/sharing/share-offsite/?url=' + enc + '" aria-label="Share on LinkedIn" rel="noopener" target="_blank">' + ICON.linkedin + '</a>' +
      '<a href="https://wa.me/?text=' + t + '%20' + enc + '" aria-label="Share on WhatsApp" rel="noopener" target="_blank">' + ICON.whatsapp + '</a>' +
      '<button type="button" data-copy-link aria-label="Copy link">' + ICON.link + '</button>' +
    '</div>';
  }
  function wireShare(url) {
    document.querySelectorAll("[data-copy-link]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (navigator.clipboard) { navigator.clipboard.writeText(url).then(function () { toast("Link copied to clipboard"); }); }
        else { toast("Copy: " + url); }
      });
    });
  }

  function authorBox(a) {
    return '<div class="author-box"><span class="author-box__av">' + esc(initials(a.author)) + '</span>' +
      '<div><div class="author-box__name"><a href="staff.html">' + esc(a.author) + '</a></div>' +
      '<div class="author-box__title">' + esc(a.authorTitle || "Neural Daily News") + '</div>' +
      '<p>' + esc(a.author) + ' reports for ' + esc(SITE.name) + ' from ' + esc(a.location || SITE.hq) + ' and beyond. Follow their work across Neural Daily platforms.</p></div></div>';
  }

  function articleSidebar(a) {
    var mr = mostRead();
    return '<aside class="article-side">' +
      '<div class="side-box"><div class="side-box__head">Most Read</div>' +
        '<ol class="ranked">' + mr.slice(0, 5).map(rankedItem).join("") + '</ol></div>' +
      '<div class="side-box rail__box">' +
        '<div class="side-box__head" style="border:0;margin-bottom:8px">The Neural Brief</div>' +
        '<p style="font-family:var(--font-sans);font-size:0.85rem;color:var(--muted);margin:0 0 12px">Get the day\'s essential AI stories in your inbox.</p>' +
        '<form data-demo-form data-demo-msg="Subscribed to The Neural Brief (demo)." style="display:flex;flex-direction:column;gap:8px">' +
          '<input type="email" placeholder="Email address" aria-label="Email" required style="height:42px;border:1px solid var(--border);border-radius:6px;padding:0 12px;background:var(--surface);color:var(--text)">' +
          '<button class="btn-subscribe" style="justify-content:center;background:var(--red-600)" type="submit">Subscribe</button>' +
        '</form>' +
      '</div>' +
    '</aside>';
  }

  function wireReadingProgress() {
    var bar = document.querySelector("[data-progress]");
    var article = document.querySelector(".article");
    if (!bar || !article) return;
    function upd() {
      var rect = article.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var passed = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      bar.style.width = (total > 0 ? (passed / total) * 100 : 0) + "%";
    }
    window.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd); upd();
  }

  /* ---- SEARCH ------------------------------------------------------------ */
  function mountSearch(root) {
    document.title = "Search — " + SITE.name;
    var q = getParam("q") || "";
    function results(query) {
      query = query.trim().toLowerCase();
      if (!query) return [];
      return ARTICLES.filter(function (a) {
        var hay = (a.title + " " + a.dek + " " + (a.tags || []).join(" ") + " " + catByKey(a.category).label).toLowerCase();
        return query.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
      });
    }
    function render(query) {
      var res = results(query);
      var out = '<section class="section"><div class="wrap" style="max-width:900px">' +
        '<h1 style="font-size:2rem;margin-bottom:4px">Search Neural Daily News</h1>' +
        '<form class="search-page__form" role="search" action="search.html" method="get">' +
          '<input type="search" name="q" value="' + esc(query) + '" placeholder="Search stories, topics, tags…" aria-label="Search" autofocus>' +
          '<button type="submit">Search</button>' +
        '</form>';
      if (query) {
        out += '<p class="search-page__count">' + res.length + ' result' + (res.length === 1 ? "" : "s") + ' for “' + esc(query) + '”</p>';
        out += res.length ? '<div class="grid grid--3 grid--auto">' + res.map(function (a) { return card(a, "no-dek"); }).join("") + '</div>'
          : '<div class="empty-state"><h2>No results</h2><p>Try a different keyword, or browse our <a href="index.html">latest stories</a>.</p></div>';
      } else {
        var topics = AYS.TRENDING_TOPICS || [];
        out += '<p class="search-page__count">Popular searches</p><div style="display:flex;flex-wrap:wrap;gap:10px">' +
          topics.map(function (t) { return '<a class="tag" href="search.html?q=' + encodeURIComponent(t) + '">' + esc(t) + '</a>'; }).join("") + '</div>' +
          '<hr class="divider">' + sectionHead("Latest Stories", null) +
          '<div class="grid grid--3">' + ARTICLES.slice(0, 6).map(function (a) { return card(a, "no-dek"); }).join("") + '</div>';
      }
      out += '</div></section>';
      root.innerHTML = out;
    }
    render(q);
  }

  /* ---- SEO helpers ------------------------------------------------------- */
  function setMeta(name, content) {
    var m = document.querySelector('meta[name="' + name + '"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute("name", name); document.head.appendChild(m); }
    m.setAttribute("content", content || "");
  }
  function setProp(property, content) {
    var m = document.querySelector('meta[property="' + property + '"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute("property", property); document.head.appendChild(m); }
    m.setAttribute("content", content || "");
  }
  function setCanonical(href) {
    var l = document.querySelector('link[rel="canonical"]');
    if (!l) { l = document.createElement("link"); l.setAttribute("rel", "canonical"); document.head.appendChild(l); }
    l.setAttribute("href", href);
  }
  // Update the full social/OG/Twitter set + canonical for an article view.
  function setArticleSeo(a, url) {
    var c = catByKey(a.category);
    var img = absUrl(photoFor(a));
    setCanonical(url);
    setMeta("description", a.dek);
    setProp("og:type", "article");
    setProp("og:title", a.title);
    setProp("og:description", a.dek);
    setProp("og:url", url);
    setProp("og:image", img);
    setProp("article:published_time", a.dateISO);
    setProp("article:section", c.label);
    setProp("article:author", a.author);
    setMeta("twitter:title", a.title);
    setMeta("twitter:description", a.dek);
    setMeta("twitter:image", img);
  }
  function injectArticleJsonLd(a, url) {
    if (document.getElementById("ays-article-ld")) return; // avoid duplicate on re-render
    var ld = {
      "@context": "https://schema.org", "@type": "NewsArticle",
      "headline": a.title, "description": a.dek,
      "image": [absUrl(photoFor(a))],
      "datePublished": a.dateISO, "dateModified": a.dateISO,
      "articleSection": catByKey(a.category).label,
      "mainEntityOfPage": { "@type": "WebPage", "@id": url },
      "author": { "@type": "Person", "name": a.author, "jobTitle": a.authorTitle || "Correspondent" },
      "publisher": {
        "@type": "NewsMediaOrganization", "name": SITE.name,
        "logo": { "@type": "ImageObject", "url": absUrl("assets/img/logo-512.png"), "width": 512, "height": 512 }
      }
    };
    var s = document.createElement("script");
    s.id = "ays-article-ld";
    s.type = "application/ld+json"; s.text = JSON.stringify(ld);
    document.head.appendChild(s);
    if (!document.getElementById("ays-breadcrumb-ld")) {
      var crumbs = {
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": absUrl("index.html").replace(/index\.html$/, "") },
          { "@type": "ListItem", "position": 2, "name": catByKey(a.category).label, "item": absUrl(catUrl(a.category)) },
          { "@type": "ListItem", "position": 3, "name": a.title, "item": url }
        ]
      };
      var b = document.createElement("script");
      b.id = "ays-breadcrumb-ld";
      b.type = "application/ld+json"; b.text = JSON.stringify(crumbs);
      document.head.appendChild(b);
    }
  }

  /* ---- Router ------------------------------------------------------------ */
  function boot() {
    buildHeader();
    buildFooter();
    wireDemoForms();

    var main = document.getElementById("main");
    var page = document.body.getAttribute("data-page");
    if (!main) return;
    main.setAttribute("tabindex", "-1"); // let the skip link move focus to content
    switch (page) {
      case "home": mountHome(main); break;
      case "category": mountCategory(main, document.body.getAttribute("data-cat")); break;
      case "article": mountArticle(main); break;
      case "search": mountSearch(main); break;
      default: /* static pages: chrome only */ break;
    }
    // Year stamps + any [data-fill]
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date(NOW).getUTCFullYear(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.AYS = AYS;
})();
