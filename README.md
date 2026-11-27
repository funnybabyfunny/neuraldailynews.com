# Neural Daily News — *Artificial Intelligence · Daily*

A complete, professional AI news-agency website for **neuraldailynews.com** — dedicated coverage
of artificial intelligence and AI-adjacent technology, built in the style of leading international
outlets. Fast, fully responsive, accessible, SEO-optimized and **self-contained** — no build step,
no frameworks, no external dependencies. Open it in a browser or drop it on any static host.

> ⚠️ **Demonstration content.** All articles, bylines, quotations and imagery are *fictional
> placeholder content* created to showcase the design. Replace them with your real newsroom's
> reporting before launch.

## ✨ What's included

- **Homepage** — breaking-news ticker, hero lead, secondary stories, category blocks,
  "Most Read" rail, trending AI topics, editors' picks and a newsletter sign-up.
- **7 specialist desks** — AI Models, Research (machine learning), Industry, Policy & Safety,
  Robotics, Hardware, Tools & Apps (each with lead story, sub-topics and a sidebar).
- **Article pages** — breadcrumb, kicker, byline with dateline, share bar, reading-progress bar,
  pull quotes, tags, author box, related stories and `NewsArticle` structured data.
- **Institutional pages** — About (with editorial standards), Contact, Newsletters, Subscribe,
  Privacy, Terms, site Search and a custom 404.
- **Dark mode**, mobile navigation drawer, and print styles.
- **40 sample AI stories** across every desk, generated for the demo.

## 🎨 Design system

- **Identity:** deep neural indigo (`#0d1230`) with electric violet (`#7c3aed`) reserved for
  BREAKING / LIVE, and a cyan (`#22d3ee`) counter-accent — a technical, agency-grade palette.
- **Logo:** the letter **N** drawn as a small neural network (nodes joined by edges).
- **Type:** Georgia serif for headlines and long-form reading; a system sans stack for UI and
  labels. No web-font downloads, so pages render instantly and offline.
- **Tokens & themes** live at the top of `assets/css/styles.css` (`:root` and
  `[data-theme="dark"]`). Change the brand colour once, everywhere updates.
- **Placeholder imagery** is generated from each story's category as a clean gradient with the ND
  monogram — swap in real photography by giving articles an `imageUrl`.

## 📁 Project structure

```
neuraldailynews/
├── index.html                 # Homepage
├── ai-models.html machine-learning.html ai-business.html
├── ai-policy.html robotics.html ai-hardware.html ai-tools.html   # 7 desks
├── article.html               # Article template (reads ?slug=)
├── search.html
├── about.html contact.html newsletters.html subscribe.html
├── privacy.html terms.html 404.html
├── <slug>.html                # One crawlable page per article (generated)
├── assets/
│   ├── css/styles.css         # The entire design system
│   ├── js/data.js             # Site config, categories, seed stories
│   ├── js/content.js          # Generated story library
│   ├── js/app.js              # Rendering engine (header, footer, all pages)
│   └── img/                   # favicon.svg, logo-512.png, og-*.png share cards
├── sitemap.xml sitemap-news.xml feed.xml robots.txt CNAME .nojekyll
└── .github/workflows/deploy.yml   # One-click GitHub Pages deploy
```

The site is **data-driven**: every page is a thin HTML shell that `app.js` fills from the article
store. That keeps the design perfectly consistent and makes a future move to a CMS or a framework
(Next.js, Astro) straightforward.

### The build step (SEO)

`node build.js` regenerates a **static, crawlable page per article** (`<slug>.html`) with full
`<title>`, meta description, keywords, canonical, Open Graph (`og:type=article`), Twitter Card,
`NewsArticle` JSON-LD and a `<noscript>` fallback baked into the HTML — so social scrapers and
crawlers that don't run JavaScript still get correct previews and content. It also refreshes
`sitemap.xml`, the **Google News sitemap** (`sitemap-news.xml`), the RSS feed (`feed.xml`),
`robots.txt` and per-page share tags. The generated files are committed, so **you only need to
re-run it after you change article data** (the deploy workflow also runs it on every push). Branded share images live in `assets/img/og-*.png`.

## 🚀 Run it locally

No build required. Any static server works — a couple of options:

```bash
# Python (built in on most systems)
python3 -m http.server 8000
# then open http://localhost:8000

# or Node
npx serve .
```

You can also just double-click `index.html`; everything is embedded so it works from `file://`.

## 🌍 Deploy

- **GitHub Pages:** push to `main` with **Settings → Pages → Source: GitHub Actions** enabled.
  The included workflow runs `node build.js` and publishes the site automatically. The `CNAME` file points it at
  `neuraldailynews.com` — add that domain in the Pages settings and set your DNS.
- **Netlify / Vercel / Cloudflare Pages:** point them at the repo with **no build command** and the
  repository root as the publish directory.

## ✏️ Editing content

**Add or edit a story** — append an object to `assets/js/data.js` (`SEED`) or
`assets/js/content.js`:

```js
{
  slug: "my-story-slug",           // becomes /my-story-slug.html
  title: "Headline goes here",
  dek: "One or two sentence standfirst.",
  category: "ai-models",           // must match a category key
  subcat: "LLMs",
  author: "Reporter Name",
  authorTitle: "Senior AI Correspondent",
  location: "SAN FRANCISCO",
  dateISO: "2026-08-28T09:00:00Z",
  readMins: 5,
  tags: ["Frontier Models", "AI Agents"],
  imageAlt: "…", imageCaption: "…", imageCredit: "Neural Daily",
  featured: true, trending: true, breaking: false,
  body: [
    { type: "p", text: "Paragraph text." },
    { type: "h2", text: "A subheading" },
    { type: "quote", text: "A quotation.", cite: "Source name, title" },
    { type: "list", items: ["Point one", "Point two"] }
  ]
}
```

**Add a category** — add an entry to `CATEGORIES` in `data.js`, then create a section front by
copying an existing file (e.g. `robotics.html`) and changing `data-cat`.

**Rebrand** — edit the `SITE` object in `data.js` (name, tagline, social links) and the colour
tokens in `styles.css`.

## ♿ Accessibility & SEO

Semantic landmarks, skip link, keyboard-operable menu and controls, visible focus, reduced-motion
support, and light/dark contrast. Every page ships a unique keyword-targeted title and meta
description, Open Graph and Twitter cards, a canonical URL, `NewsMediaOrganization` / `WebSite`
(with `SearchAction`) / `NewsArticle` JSON-LD, `sitemap.xml`, a Google News sitemap, an RSS feed
and `robots.txt`. Category URLs are keyword slugs (`/ai-models.html`, `/machine-learning.html`, …).

## 📄 Licence

The code is yours to use for the Neural Daily News project. Replace the placeholder editorial
content, imagery and contact details before any public launch.
