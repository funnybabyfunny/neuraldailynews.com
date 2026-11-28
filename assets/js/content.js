/* =============================================================================
   NEURAL DAILY NEWS — Generated article library
   Appended by the newsdesk publisher (publish.mjs). Desk-written stories only.
   Sets window.AYS.GENERATED_ARTICLES, merged by app.js with any seed stories.
   ============================================================================= */
(function () {
  "use strict";

  window.AYS = window.AYS || {};
  window.AYS.GENERATED_ARTICLES = [
    /* ---- published 2026-11-28T01:34:15Z ---- */
    {
      "slug": "liquid-ai-d1-3-ultra-ties-first-artificial-analysis-decision-index",
      "title": "Liquid AI's d1.3-ultra ties for first on Artificial Analysis Decision Index at lower cost",
      "dek": "The new decision model matches Bison 31B's top score of 76 on the independent benchmark while costing about 60% less per million tasks, Artificial Analysis said.",
      "category": "ai-models",
      "subcat": "Benchmarks",
      "author": "Neural Daily Staff",
      "authorTitle": "Staff",
      "location": "SAN FRANCISCO",
      "dateISO": "2026-11-28T01:34:15Z",
      "readMins": 3,
      "tags": [
        "Liquid AI",
        "d1.3-ultra",
        "Artificial Analysis",
        "Decision models",
        "AI benchmarks",
        "Bison 31B"
      ],
      "imageUrl": "assets/img/news/liquid-ai-d1-3-ultra-ties-first-artificial-analysis-decision-index.jpg",
      "imageAlt": "Bar chart of Artificial Analysis Decision Index scores led by d1.3-ultra and Bison 31B at 76",
      "imageCaption": "Artificial Analysis Decision Index scores, with d1.3-ultra and Bison 31B tied at 76.",
      "imageCredit": "Chart: Artificial Analysis via X",
      "featured": false,
      "trending": true,
      "breaking": false,
      "sources": [
        {
          "name": "Artificial Analysis on X: d1.3-ultra ties Bison 31B for #1 on the Decision Index",
          "url": "https://x.com/ArtificialAnlys/status/2126382006506332456"
        },
        {
          "name": "Artificial Analysis on X: AA-Paperclip result",
          "url": "https://x.com/ArtificialAnlys/status/2126382010256298040"
        },
        {
          "name": "Artificial Analysis on X: pricing",
          "url": "https://x.com/ArtificialAnlys/status/2126382017168454054"
        },
        {
          "name": "Artificial Analysis: d1.3-ultra model page",
          "url": "https://artificialanalysis.ai/decision-models/d1-3-ultra"
        },
        {
          "name": "TokenPost: Liquid AI launches d1.3-ultra",
          "url": "https://www.tokenpost.com/news/technology/63837"
        }
      ],
      "body": [
        {
          "type": "p",
          "text": "Liquid AI has released d1.3-ultra, an update to its flagship decision model, and the independent benchmarking firm Artificial Analysis says it now shares first place on its Decision Index with Base Labs' Bison 31B, at a much lower running cost."
        },
        {
          "type": "p",
          "text": "In a thread on X on Friday, Artificial Analysis said d1.3-ultra scored 76 on version 2.1 of its Decision Index, tying Bison 31B, while costing about 60% less per million tasks. The model replaces d1.2-ultra, which scored 75 on the same index, according to the firm's published chart."
        },
        {
          "type": "h2",
          "text": "What the benchmark measures"
        },
        {
          "type": "p",
          "text": "Decision models are a narrower category than general chatbots. Liquid AI's d1 family is designed to return calibrated probabilities for a set of answers in a single pass, rather than generating text token by token, according to reporting on the launch. That makes them suited to yes-or-no checks, scoring and extraction inside automated workflows."
        },
        {
          "type": "p",
          "text": "Artificial Analysis builds its Decision Index from several tests: AA-Paperclip, EvalSafe-O*NET-AA, When2Call, AA-Omniscience-Decision and HLE-MultiChoice, plus a consistency measure called AA-Symmetry. Answers are scored on accuracy minus the Brier score of the probability the model assigned, so a model is rewarded for being both right and appropriately confident."
        },
        {
          "type": "p",
          "text": "On the individual tests, Artificial Analysis said d1.3-ultra ranked first on AA-Paperclip, its private in-house benchmark for decision-making and extraction, with a score of 77. It tied for the top spot on AA-Omniscience-Decision with a score of 66, level with Google DeepMind's Gemini Decision 1."
        },
        {
          "type": "h2",
          "text": "Price and speed"
        },
        {
          "type": "p",
          "text": "Artificial Analysis put the cost of running d1.3-ultra across its index at $133 per million tasks. Input pricing is unchanged from d1.2-ultra at $0.042 per million input tokens, with no charge for output, the firm said. Its model page lists an average of 191 milliseconds per task, slightly faster than the median for the category, and support for text and image input."
        },
        {
          "type": "p",
          "text": "The two cost figures use different units, a point worth checking for buyers: the roughly 60% saving compared with Bison 31B is per million tasks, while the $0.042 figure is per million input tokens."
        },
        {
          "type": "h2",
          "text": "New capabilities"
        },
        {
          "type": "p",
          "text": "According to launch coverage citing Liquid AI, d1.3-ultra adds top-k ranking, so it can order several options instead of only accepting or rejecting one, and can extract numbers and dates from images and audio as well as text. It can also identify specific time spans within an audio recording. The company says the model handles messy inputs such as scanned documents, receipts, tables and multilingual data more reliably than before."
        },
        {
          "type": "p",
          "text": "The model is available through Liquid AI's console and API, and the company plans to bring it to OpenRouter and Vercel, according to the same reports."
        },
        {
          "type": "p",
          "text": "A tie at the top of a single benchmark does not make either model clearly better, and the cost advantage is the company's and the benchmark's own measure. Still, the result adds to a fast-moving contest among smaller, specialised models built to make reliable calls inside software rather than to chat."
        }
      ]
    }
  ];
})();
