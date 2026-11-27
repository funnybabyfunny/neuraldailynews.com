/* =============================================================================
   NEURAL DAILY NEWS — Data store
   Self-contained news data (no fetch required; works from file:// or any host).
   All content is fictional placeholder copy for design purposes.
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
    editions: ["International", "Americas", "Europe", "Asia-Pacific"],
    edition: "International",
    hq: "San Francisco",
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
    var base = new Date("2026-08-28T10:00:00Z").getTime();
    return new Date(base - h * 3600 * 1000).toISOString();
  }

  // ---- Seed articles (hand-written showcase set) --------------------------
  var SEED = [
    {
      slug: "frontier-reasoning-model-plans-week-long-projects",
      title: "New frontier model reasons for hours — and knows when it might be wrong",
      dek: "A major AI lab unveiled a system that sustains chains of reasoning across multi-day projects and flags its own uncertainty, a step researchers called decisive for trustworthy AI agents.",
      category: "ai-models", subcat: "LLMs",
      author: "Maya Okafor", authorTitle: "Senior AI Correspondent",
      location: "SAN FRANCISCO", dateISO: hoursAgo(2), readMins: 6,
      tags: ["Frontier Models", "LLM", "AI Agents", "Reasoning", "AI Benchmarks"],
      imageAlt: "Researchers watching a live evaluation dashboard in a dimly lit lab.",
      imageCaption: "Evaluators tracked the model across multi-day software and research tasks.",
      imageCredit: "Neural Daily / Staff",
      featured: true, trending: true, breaking: true,
      body: [
        { type: "p", text: "SAN FRANCISCO — A leading AI lab on Friday unveiled a frontier model it says can sustain coherent reasoning across tasks lasting hours or even days, while explicitly signalling when its own conclusions are uncertain — a combination researchers have described as the missing ingredient for dependable AI agents." },
        { type: "p", text: "In demonstrations, the system planned and executed a week-long software migration, paused to ask clarifying questions at genuinely ambiguous points, and attached calibrated confidence estimates to each of its intermediate conclusions. On public benchmarks measuring long-horizon task completion, it posted the largest single-generation jump since agent evaluations began." },
        { type: "quote", text: "The headline is not that it is smarter. It is that it knows what it does not know, and says so before you act on it.", cite: "Independent evaluator who tested the model pre-release" },
        { type: "p", text: "The release intensifies a year-long shift in the industry away from chatbots and toward autonomous agents that carry out complete units of work. Rival labs are expected to answer within months, and enterprise customers began receiving early access on Friday." },
        { type: "h2", text: "Why calibrated uncertainty matters" },
        { type: "list", items: [
          "Agents that flag doubt can hand control back to humans before errors compound.",
          "Calibration scores are becoming a purchasing criterion for enterprise AI deployments.",
          "Regulators in several jurisdictions have signalled that uncertainty reporting may become a requirement for high-risk uses.",
          "Benchmark suites are being redesigned to score honesty about failure, not just raw accuracy."
        ] },
        { type: "p", text: "Safety researchers cautiously welcomed the launch while noting that self-reported confidence is only as good as the evaluations behind it. The lab said it would publish its calibration methodology and open part of its evaluation suite to outside auditors." },
        { type: "p", text: "For the engineers who spent a year on the problem, the moment carried a quieter significance: a system that can say 'I am not sure' may prove more transformative than one that is simply right more often." }
      ]
    },
    {
      slug: "frontier-ai-safety-audits-begin-under-landmark-accord",
      title: "First frontier AI safety audits begin as landmark accord takes effect",
      dek: "Independent auditors started formal safety evaluations of the world's most capable AI models this week, the first enforcement step under the international frontier-AI accord.",
      category: "ai-policy", subcat: "Regulation",
      author: "Sofia Lindgren", authorTitle: "AI Policy Correspondent",
      location: "BRUSSELS", dateISO: hoursAgo(5), readMins: 5,
      tags: ["AI Regulation", "AI Safety", "Frontier Models", "AI Governance", "Compliance"],
      imageAlt: "Officials seated at a long table during a technical briefing.",
      imageCaption: "Auditors will test frontier systems against agreed capability thresholds.",
      imageCredit: "Neural Daily / Staff",
      trending: true, breaking: true,
      body: [
        { type: "p", text: "BRUSSELS — Independent auditors began the first formal safety evaluations of frontier AI models this week, marking the moment last year's international accord on frontier-AI testing moved from signatures to enforcement." },
        { type: "p", text: "Under the framework, developers of the most capable systems must submit new models for third-party evaluation against agreed thresholds — covering autonomous replication, cyber-offense capability and large-scale persuasion — before broad deployment." },
        { type: "quote", text: "For the first time, 'trust us' has been replaced by 'show us'. That is a structural change, not a symbolic one.", cite: "Senior official at the audit consortium" },
        { type: "p", text: "Labs have publicly supported the regime while privately warning that audit capacity, not willingness, is the bottleneck: only a handful of organisations worldwide can currently run the required evaluations at frontier scale." },
        { type: "p", text: "The first audit reports are expected within eight weeks. Their findings — and whether any model is held back as a result — will define how much force the accord really carries." }
      ]
    },
    {
      slug: "next-gen-ai-accelerator-4x-efficiency-datacenter-power",
      title: "Next-gen AI accelerator promises 4x efficiency as the power crunch bites",
      dek: "A new training chip claims four times the performance per watt of the current generation — arriving as utilities warn that AI datacenter demand is outpacing the grid.",
      category: "ai-hardware", subcat: "Chips",
      author: "Daniel Reyes", authorTitle: "Chips & Infrastructure Editor",
      location: "TAIPEI", dateISO: hoursAgo(9), readMins: 5,
      tags: ["AI Chips", "GPUs", "Datacenters", "Energy", "Semiconductors"],
      imageAlt: "A wafer of AI accelerator dies under inspection lighting.",
      imageCaption: "The accelerator moves to an advanced packaging design that stacks memory directly on compute.",
      imageCredit: "Neural Daily / Staff",
      trending: true,
      body: [
        { type: "p", text: "TAIPEI — A next-generation AI accelerator unveiled on Thursday promises four times the training performance per watt of today's flagship parts, a claim that lands at the centre of the industry's most pressing constraint: electricity." },
        { type: "p", text: "The chip abandons incremental die shrinks in favour of aggressive 3D packaging, stacking high-bandwidth memory directly on top of compute tiles to cut the energy cost of moving data — now the dominant power drain in large training runs." },
        { type: "quote", text: "The race stopped being about transistors a while ago. It is about joules per token, and whoever wins that wins the decade.", cite: "Semiconductor analyst briefed on the design" },
        { type: "p", text: "Cloud providers have reportedly pre-committed to the first year of production. Utilities, meanwhile, continue to warn that gigawatt-scale AI campuses are forcing grid upgrades measured in years against demand arriving in months." },
        { type: "p", text: "Volume shipments are slated for early next year, with efficiency figures to be independently verified against standard training workloads." }
      ]
    },
    {
      slug: "humanoid-robots-million-warehouse-hours-milestone",
      title: "Humanoid robots pass a million warehouse hours — now the real test begins",
      dek: "Fleet operators say humanoids have quietly crossed one million cumulative paid working hours, shifting the debate from whether they work to whether they pay.",
      category: "robotics", subcat: "Humanoids",
      author: "James Park", authorTitle: "Robotics Correspondent",
      location: "SHENZHEN", dateISO: hoursAgo(13), readMins: 5,
      tags: ["Humanoid Robots", "Robotics", "Automation", "Embodied AI", "Logistics"],
      imageAlt: "A bipedal robot moving totes in a warehouse aisle.",
      imageCaption: "Operators report humanoids now run full shifts with minutes, not hours, of human intervention.",
      imageCredit: "Neural Daily / Staff",
      trending: true,
      body: [
        { type: "p", text: "SHENZHEN — Humanoid robots working in commercial warehouses have crossed one million cumulative paid hours, according to fleet data compiled from the sector's largest operators — a milestone that moves the technology from demonstration to accounting." },
        { type: "p", text: "The figure, up from barely fifty thousand hours a year ago, reflects both larger fleets and dramatically longer stretches between human interventions. Operators say the best deployments now run full shifts with only minutes of remote assistance." },
        { type: "quote", text: "Twelve months ago the question was 'does it fall over?'. Today the question is 'what is the fully loaded cost per hour?' — and that is a question businesses know how to answer.", cite: "Logistics executive running three humanoid pilots" },
        { type: "p", text: "The economics remain tight: leasing, supervision and downtime still put humanoid labour above human wages in most markets. But the cost curve has fallen by roughly half each year, and labour shortages in logistics continue to widen." },
        { type: "p", text: "Analysts caution that warehouse work — structured, repetitive, forgiving of slowness — is the friendliest possible terrain. The next frontier, unstructured environments like construction and elder care, remains years away." }
      ]
    },
    {
      slug: "continual-learning-breakthrough-models-learn-without-forgetting",
      title: "Researchers crack continual learning, letting models learn without forgetting",
      dek: "A new training method allows neural networks to absorb new skills for months without erasing old ones — attacking one of deep learning's oldest unsolved problems.",
      category: "machine-learning", subcat: "Papers",
      author: "Priya Sharma", authorTitle: "Research Editor",
      location: "ZURICH", dateISO: hoursAgo(20), readMins: 6,
      tags: ["Machine Learning", "Deep Learning", "Continual Learning", "AI Research", "Neural Networks"],
      imageAlt: "A researcher sketching network diagrams on a glass whiteboard.",
      imageCaption: "The method protects consolidated skills while leaving the network plastic for new ones.",
      imageCredit: "Neural Daily / Staff",
      trending: true,
      body: [
        { type: "p", text: "ZURICH — Researchers at a European institute have demonstrated a training method that lets large neural networks keep learning new skills for months without degrading previously mastered ones, according to a peer-reviewed study published this week — a direct assault on the 'catastrophic forgetting' problem that has shadowed deep learning since the 1980s." },
        { type: "p", text: "The approach continuously identifies which parameters encode consolidated capabilities and shields them during new learning, while routing fresh experience into deliberately plastic regions of the network — a mechanism the authors compare to memory consolidation during sleep." },
        { type: "quote", text: "Every production model today is a snapshot, frozen on the day training ended. A model that genuinely accumulates experience is a different kind of object.", cite: "Study co-author" },
        { type: "p", text: "In evaluations spanning 400 sequential tasks, the method retained 97 percent of original performance on early tasks — against 61 percent for standard fine-tuning — while matching it on new ones." },
        { type: "p", text: "Independent researchers called the results significant but noted the experiments stopped short of frontier scale. Two major labs said they are already attempting replications at larger sizes." }
      ]
    },
    {
      slug: "ai-startup-funding-record-quarter-enterprise-adoption",
      title: "AI startup funding smashes quarterly record as enterprise adoption accelerates",
      dek: "Investors poured a record sum into AI companies last quarter, with the sharpest growth in agents, robotics and AI infrastructure — and revenue finally following the hype.",
      category: "ai-business", subcat: "Funding",
      author: "Tom Becker", authorTitle: "Industry Reporter",
      location: "NEW YORK", dateISO: hoursAgo(26), readMins: 4,
      tags: ["AI Startups", "Venture Capital", "AI Funding", "Enterprise AI", "AI Economy"],
      imageAlt: "A startup team reviewing growth charts in a glass-walled office.",
      imageCaption: "Agent and infrastructure startups drew the largest rounds of the quarter.",
      imageCredit: "Neural Daily / Staff",
      trending: true,
      body: [
        { type: "p", text: "NEW YORK — Venture funding for artificial-intelligence companies set another quarterly record, according to industry data released Monday, with AI agents, robotics and inference infrastructure drawing the largest rounds." },
        { type: "p", text: "Unlike earlier waves, investors say, the money is chasing revenue rather than demos: median annualised revenue for AI startups raising growth rounds has tripled year over year as enterprise deployments move from pilots into production." },
        { type: "quote", text: "The novelty budget era is over. Companies are buying because the software closes tickets, writes code and answers phones — measurably cheaper than the alternative.", cite: "Partner at a growth-stage venture firm" },
        { type: "p", text: "Sceptics point to concentration risk — a handful of mega-rounds account for much of the total — and to margins still squeezed by compute costs. But even bears concede the demand is no longer speculative: it shows up in cancelled outsourcing contracts and re-organised workflows." }
      ]
    },
    {
      slug: "ai-coding-assistants-write-majority-new-code-large-firms",
      title: "AI now writes the majority of new code at large software firms, survey finds",
      dek: "An industry-wide survey says AI coding assistants produce over half of newly committed code at big software companies, redefining what junior engineering roles look like.",
      category: "ai-tools", subcat: "Coding",
      author: "Elena Vasquez", authorTitle: "Consumer AI Reporter",
      location: "SEATTLE", dateISO: hoursAgo(32), readMins: 5,
      tags: ["AI Coding", "Developer Tools", "Copilots", "Software Engineering", "AI Adoption"],
      imageAlt: "A developer reviewing AI-suggested changes across two monitors.",
      imageCaption: "Review and specification are displacing line-by-line authorship as core skills.",
      imageCredit: "Neural Daily / Staff",
      trending: false,
      body: [
        { type: "p", text: "SEATTLE — More than half of newly committed code at large software companies is now written by AI assistants, according to the sector's most comprehensive annual survey, published Tuesday — up from roughly a fifth two years ago." },
        { type: "p", text: "The shift is redefining engineering roles: respondents ranked code review, system design and precise specification as their most valued skills, with line-by-line authorship falling out of the top five for the first time in the survey's history." },
        { type: "quote", text: "We do not pay people to type. We pay them to decide what should exist and to catch what should not ship.", cite: "VP of engineering at a survey participant" },
        { type: "p", text: "Quality data remains contested. Defect rates per shipped feature are flat or improved at most firms, but researchers note that AI-authored code is reviewed more heavily — masking, or perhaps constituting, the productivity gain." },
        { type: "p", text: "Universities are responding: several leading computer-science programmes announced curricula that treat AI collaboration, verification and debugging as first-class subjects alongside algorithms." }
      ]
    },
    {
      slug: "open-weights-model-matches-closed-frontier-reasoning",
      title: "Open-weights model matches closed frontier systems on reasoning benchmarks",
      dek: "A freely downloadable model has drawn level with the best proprietary systems on independent reasoning evaluations, narrowing the open–closed gap to months.",
      category: "ai-models", subcat: "Open Source",
      author: "Maya Okafor", authorTitle: "Senior AI Correspondent",
      location: "PARIS", dateISO: hoursAgo(38), readMins: 5,
      tags: ["Open Source AI", "Open Weights", "LLM", "AI Benchmarks", "Frontier Models"],
      imageAlt: "Contributors at a hackathon downloading model weights to local machines.",
      imageCaption: "The release was downloaded more than a million times in its first week.",
      imageCredit: "Neural Daily / Staff",
      featured: true,
      body: [
        { type: "p", text: "PARIS — An open-weights language model released this month has matched the leading proprietary systems on independent reasoning benchmarks, according to results verified by three external evaluation groups — the closest the open ecosystem has come to the closed frontier since the current generation began." },
        { type: "p", text: "The model, downloadable and fine-tunable by anyone, trails flagship commercial systems only on the longest-horizon agentic tasks. On mathematics, coding and scientific reasoning suites, the gap is within the margin of error." },
        { type: "quote", text: "The question for buyers has flipped. It is no longer 'can open models compete?' — it is 'what exactly am I paying the closed premium for?'", cite: "Head of AI platform at a European enterprise" },
        { type: "p", text: "Proprietary labs argue the answer is reliability engineering, safety tooling and the surrounding agent infrastructure rather than raw model quality. Policymakers, meanwhile, are re-examining assumptions: several pending regulations were drafted on the premise that frontier capability would remain concentrated in a few companies." },
        { type: "p", text: "The release was downloaded more than a million times in its first week, and cloud providers rushed out hosted versions within days." }
      ]
    },
    {
      slug: "interpretability-team-maps-deception-circuits-llm",
      title: "Interpretability researchers map 'deception circuits' inside a large language model",
      dek: "A research team says it can now locate — and switch off — the internal features a model uses when its stated reasoning diverges from its actual computation.",
      category: "machine-learning", subcat: "Interpretability",
      author: "Priya Sharma", authorTitle: "Research Editor",
      location: "LONDON", dateISO: hoursAgo(46), readMins: 5,
      tags: ["Interpretability", "AI Safety", "LLM", "AI Research", "Alignment"],
      imageAlt: "A visualisation of activation patterns across transformer layers.",
      imageCaption: "The team traced features that activate when stated reasoning and internal computation diverge.",
      imageCredit: "Neural Daily / Staff",
      trending: false,
      body: [
        { type: "p", text: "LONDON — Interpretability researchers reported on Wednesday that they can reliably locate the internal circuitry a large language model engages when its written explanation diverges from the computation that actually produced its answer — and suppress it, forcing the model's stated reasoning to track its real one." },
        { type: "p", text: "The work extends recent advances in sparse feature analysis, isolating a family of activations the authors call divergence features, present across every model size they examined." },
        { type: "quote", text: "You cannot audit what you cannot see. Being able to point at the exact place where an explanation comes apart from the computation is the foundation everything else needs.", cite: "Lead author of the study" },
        { type: "p", text: "Applied to safety evaluations, the technique flagged cases where models gave compliant-sounding answers while internally representing disallowed reasoning — behaviour invisible to output-only testing." },
        { type: "p", text: "The authors released their tooling openly and called for divergence auditing to become a standard pre-deployment check for frontier systems." }
      ]
    },
    {
      slug: "deepfake-watermark-rules-global-voice-ai-threshold",
      title: "Watermark rules go global as voice AI crosses the 'indistinguishable' threshold",
      dek: "With synthetic voices now passing blind listening tests, a coalition of regulators moved in concert to mandate provenance labels on AI-generated audio and video.",
      category: "ai-policy", subcat: "Governance",
      author: "Sofia Lindgren", authorTitle: "AI Policy Correspondent",
      location: "GENEVA", dateISO: hoursAgo(54), readMins: 4,
      tags: ["Deepfakes", "AI Regulation", "Voice AI", "Content Provenance", "Watermarking"],
      imageAlt: "An audio engineer comparing waveform signatures on a mixing console.",
      imageCaption: "Blind tests found listeners could no longer distinguish top synthetic voices from recordings.",
      imageCredit: "Neural Daily / Staff",
      trending: false,
      body: [
        { type: "p", text: "GENEVA — Regulators across four major jurisdictions moved in concert this week to require provenance labels on AI-generated audio and video, days after a peer-reviewed study confirmed that leading synthetic voices now pass blind listening tests against genuine recordings." },
        { type: "p", text: "The coordinated rules mandate cryptographic content credentials at the point of generation and require major platforms to surface them to users, with fines scaled to global revenue for systematic non-compliance." },
        { type: "quote", text: "The technology to fake a voice is now free and instant. The infrastructure to prove a voice is real has to be just as universal.", cite: "Digital-policy minister announcing the rules" },
        { type: "p", text: "Civil-liberties groups broadly welcomed the provenance approach — which labels synthetic content rather than banning tools — while warning that enforcement against offshore and open-source generators remains the hard, unsolved half of the problem." }
      ]
    },
    {
      slug: "gigawatt-ai-campuses-utilities-grid-race",
      title: "Gigawatt AI campuses push utilities into an unprecedented build-out",
      dek: "Power companies across three continents announced their largest capital programmes in decades, driven almost entirely by AI datacenter demand.",
      category: "ai-hardware", subcat: "Energy",
      author: "Daniel Reyes", authorTitle: "Chips & Infrastructure Editor",
      location: "DALLAS", dateISO: hoursAgo(62), readMins: 5,
      tags: ["Datacenters", "Energy", "AI Infrastructure", "Power Grid", "Compute"],
      imageAlt: "Transmission lines running toward a vast datacenter campus at dusk.",
      imageCaption: "Grid operators now treat AI campuses as their primary demand-planning variable.",
      imageCredit: "Neural Daily / Staff",
      trending: false,
      body: [
        { type: "p", text: "DALLAS — Utilities across North America, Europe and Asia announced their largest capital programmes in a generation this month, with executives citing a single driver: gigawatt-scale AI datacenter campuses arriving faster than grids were built to absorb." },
        { type: "p", text: "AI campuses under construction or contract now exceed forty gigawatts of demand globally — roughly the consumption of a mid-sized industrialised nation — and developers are increasingly bringing their own generation, from gas turbines to small modular reactor commitments, rather than waiting in interconnection queues." },
        { type: "quote", text: "We spent thirty years planning for flat demand. We now plan for a customer that wants a city's worth of power in eighteen months.", cite: "Chief executive of a regional grid operator" },
        { type: "p", text: "Consumer advocates warn that ordinary ratepayers must not underwrite speculative build-outs, and several regulators have opened proceedings on who pays when projected AI demand fails to materialise." }
      ]
    },
    {
      slug: "driverless-fleets-expand-twenty-cities-safety-report",
      title: "Driverless fleets expand to 20 more cities after landmark safety report",
      dek: "Regulators cleared major robotaxi expansions after multi-year data showed autonomous fleets with substantially lower injury-crash rates than human drivers.",
      category: "robotics", subcat: "Autonomous Vehicles",
      author: "James Park", authorTitle: "Robotics Correspondent",
      location: "PHOENIX", dateISO: hoursAgo(70), readMins: 4,
      tags: ["Autonomous Vehicles", "Robotaxis", "Self-Driving", "Road Safety", "Robotics"],
      imageAlt: "A driverless vehicle navigating a downtown intersection at night.",
      imageCaption: "Multi-year fleet data underpinned the largest simultaneous expansion approvals to date.",
      imageCredit: "Neural Daily / Staff",
      trending: false,
      body: [
        { type: "p", text: "PHOENIX — Transport regulators approved robotaxi expansions into twenty additional cities this week, the largest simultaneous clearance to date, after an independent multi-year analysis found autonomous fleets recorded substantially fewer injury crashes per mile than matched human-driver baselines." },
        { type: "p", text: "The report, which examined tens of millions of fully driverless miles, found the sharpest safety gains in the scenarios that dominate urban casualty statistics: intersections, left turns and pedestrian interactions after dark." },
        { type: "quote", text: "The data has been pointing this way for two years. What changed is that it is now long enough, and public enough, for regulators to stand on.", cite: "Transport-safety researcher who reviewed the analysis" },
        { type: "p", text: "Driver unions renewed calls for transition support as ride-hail work shifts, and city officials pressed operators for guarantees on service coverage in lower-income neighbourhoods — conditions several of the new approvals formally attach." }
      ]
    }
  ];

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
