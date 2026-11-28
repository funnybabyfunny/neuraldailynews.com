/* =============================================================================
   NEURAL DAILY NEWS — Data store
   Self-contained news data (no fetch required; works from file:// or any host).
   Site identity, categories and (optional) seed stories. Seed stories are left empty;
   published articles live in assets/js/content.js.
   ============================================================================= */
(function () {
  "use strict";

  var SITE = {
    name: "Neural Daily News",
    acronym: "ND",
    tagline: "Artificial Intelligence · Daily",
    taglineWords: ["Artificial", "Intelligence", "Daily"],
    domain: "neuraldailynews.com",
    slogan: "The pulse of artificial intelligence — models, machines and the people building them, reported daily.",
    founded: 2026,
    edition: "International",
    email: "newsroom@neuraldailynews.com",
    social: {
      x: "https://x.com/neuraldailynews",
      facebook: "https://facebook.com/neuraldailynews",
      instagram: "https://instagram.com/neuraldailynews",
      youtube: "https://youtube.com/@neuraldailynews",
      linkedin: "https://linkedin.com/company/neuraldailynews"
    }
  };

  // Category definitions (order = nav order). `color` maps to a CSS var accent.
  // Keys double as URL slugs, so they are deliberately keyword-rich for SEO.
  var CATEGORIES = [
    { key: "ai-models",        label: "AI Models",      color: "#2563eb", blurb: "Frontier model launches, LLM benchmarks and the race for capability.", subcats: ["LLMs", "Multimodal", "Agents", "Benchmarks", "Open Source"] },
    { key: "machine-learning", label: "Research",       color: "#0e7490", blurb: "Machine learning research, papers and scientific breakthroughs, explained.", subcats: ["Papers", "Deep Learning", "Reinforcement Learning", "Interpretability", "Datasets"] },
    { key: "ai-business",      label: "Industry",       color: "#0f766e", blurb: "Funding, startups, earnings and the economics of artificial intelligence.", subcats: ["Startups", "Funding", "Enterprise", "Markets", "Adoption"] },
    { key: "ai-policy",        label: "Policy & Safety", color: "#be123c", blurb: "AI regulation, governance, alignment and safety, tracked worldwide.", subcats: ["Regulation", "Safety", "Ethics", "Governance", "Copyright"] },
    { key: "robotics",         label: "Robotics",       color: "#ea580c", blurb: "Humanoids, autonomous machines and embodied AI leaving the lab.", subcats: ["Humanoids", "Autonomous Vehicles", "Drones", "Manufacturing", "Home Robots"] },
    { key: "ai-hardware",      label: "Hardware",       color: "#4f46e5", blurb: "The chips, datacenters and energy powering the AI build-out.", subcats: ["Chips", "GPUs", "Datacenters", "Energy", "Edge AI"] },
    { key: "ai-tools",         label: "Tools & Apps",   color: "#059669", blurb: "The AI products people actually use — assistants, copilots and creative tools.", subcats: ["Assistants", "Coding", "Creative", "Productivity", "Consumer"] }
  ];

  // Reference date for the demo build (context date): 2026-08-28.
  // Helper to build ISO timestamps relative to that reference.
  function hoursAgo(h) {
    return new Date(Date.now() - h * 3600 * 1000).toISOString();
  }

  // Seed stories are unused. Published articles are appended to GENERATED_ARTICLES.
  var SEED = [];

  // Trending topics / tags rail
  var TRENDING_TOPICS = [
    "Frontier Models", "AI Agents", "AI Safety", "Humanoid Robots",
    "Open Source AI", "AI Chips", "AI Regulation", "Machine Learning"
  ];


  window.AYS = window.AYS || {};
  window.AYS.SITE = SITE;
  window.AYS.CATEGORIES = CATEGORIES;
  window.AYS.SEED_ARTICLES = SEED;
  window.AYS.TRENDING_TOPICS = TRENDING_TOPICS;
  window.AYS.hoursAgo = hoursAgo;
})();
