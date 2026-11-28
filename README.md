# Neural Daily News

A static news site for **https://neuraldailynews.com**, built for GitHub Pages.
The live design is the approved **Concept A** tech-magazine edition: a solid crimson
field (`#C41640`), Inter Tight headlines, Inter body, real photographs, and no monogram tiles.

## Publish an article

The article file format is stable. Do not rename these fields. The auto-publisher
should append objects to `AYS.GENERATED_ARTICLES` in `assets/js/content.js`
(seed stories in `assets/js/data.js` use the same shape). Then commit to `main`.
The deploy workflow runs `node build.js`, which regenerates `<slug>.html`,
`sitemap.xml`, `news-sitemap.xml`, `feed.xml` and `robots.txt`.

```js
{
  slug: "my-story-slug",                 // required; becomes /my-story-slug.html
  title: "Headline",                     // required
  dek: "Standfirst / meta description.",
  category: "ai-models",                 // one of: ai-models, machine-learning, ai-business, ai-policy, robotics, ai-hardware, ai-tools
  subcat: "LLMs",
  author: "Neural Daily Staff",          // or a correspondent name; desk pieces use this byline
  authorTitle: "Correspondent",
  location: "SAN FRANCISCO",
  dateISO: "2026-11-28T10:00:00Z",       // required for order, sitemap, JSON-LD
  readMins: 5,
  tags: ["AI", "Models"],
  imageUrl: "assets/img/photos/wafer.jpg", // optional; if omitted, a category photo is used
  imageAlt: "Alt text",
  imageCaption: "Caption",
  imageCredit: "Credit (licence)",
  featured: false, trending: false, breaking: false,
  body: [
    { type: "p", text: "First paragraph." },
    { type: "h2", text: "A heading" },
    { type: "quote", text: "A pull quote.", cite: "Source" },
    { type: "list", items: ["One", "Two"] }
  ]
}
```

Required fields: `slug`, `title`, `category`, `dateISO`, `body`.
`imageUrl` is optional and backward compatible. Category photos in
`assets/img/photos/` are used when it is absent.

Institutional pages: `about.html`, `standards.html` (editorial standards),
`staff.html` (Neural Daily Staff / News Desk), `contact.html`.

## SEO

`node build.js` writes, for every article: `<title>`, meta description, canonical,
Open Graph, Twitter card, NewsArticle JSON-LD (headline, dates, author, publisher+logo, image)
and BreadcrumbList JSON-LD. It also writes `sitemap.xml`, `news-sitemap.xml` (stories
from the last 48 hours, with `news:publication` name and language), `feed.xml`, and
lists both sitemaps in `robots.txt`. An IndexNow key file sits at the site root.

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
