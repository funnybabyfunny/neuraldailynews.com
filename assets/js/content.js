/* =============================================================================
   NEURAL DAILY NEWS — Generated article library (28 stories)
   Produced by the Neural Daily newsroom content build. Fictional placeholder
   journalism covering artificial intelligence and AI-adjacent technology.
   Sets window.AYS.GENERATED_ARTICLES, merged by app.js with the seed set.
   ============================================================================= */
(function () {
  "use strict";
  var hoursAgo = window.AYS.hoursAgo;

  window.AYS = window.AYS || {};
  window.AYS.GENERATED_ARTICLES = [
    /* ---- AI MODELS -------------------------------------------------------- */
    {
      slug: "small-language-models-on-device-assistants-shift",
      title: "Small models, big shift: on-device AI assistants go mainstream",
      dek: "Sub-10-billion-parameter models now handle most everyday assistant tasks entirely on phones and laptops, cutting latency, cost and privacy exposure at once.",
      category: "ai-models", subcat: "LLMs",
      author: "Maya Okafor", authorTitle: "Senior AI Correspondent",
      location: "SAN FRANCISCO", dateISO: hoursAgo(7), readMins: 4,
      tags: ["Small Language Models", "On-Device AI", "Edge AI", "AI Assistants"],
      imageAlt: "A phone running a local AI assistant with airplane mode enabled.",
      imageCaption: "Flagship phones now ship with capable assistants that never leave the device.",
      imageCredit: "Neural Daily / Staff",
      trending: true,
      body: [
        { type: "p", text: "SAN FRANCISCO — The most consequential AI models of the year may be the smallest. Compact language models under ten billion parameters now resolve the bulk of everyday assistant requests — summarising, drafting, translating, controlling apps — entirely on the device in your hand." },
        { type: "p", text: "Device makers say distillation from frontier teachers, aggressive quantisation and purpose-built neural silicon have lifted on-device quality past the threshold where most users notice no difference — while latency drops to milliseconds and sensitive data never leaves the phone." },
        { type: "quote", text: "The cloud model is becoming the escalation path, not the default. That inverts the economics of the entire assistant business.", cite: "Mobile platform executive" },
        { type: "p", text: "Analysts note the shift quietly redraws the competitive map: control of the operating system, not the largest datacenter, decides which assistant a billion people meet first." }
      ]
    },
    {
      slug: "multimodal-model-reads-video-hours-context-window",
      title: "New multimodal model watches hours of video and answers like it was there",
      dek: "A frontier system can now ingest full-length video with synchronized audio and reason across it, unlocking applications from surgery review to sports analytics.",
      category: "ai-models", subcat: "Multimodal",
      author: "Maya Okafor", authorTitle: "Senior AI Correspondent",
      location: "SAN FRANCISCO", dateISO: hoursAgo(44), readMins: 4,
      tags: ["Multimodal AI", "Video Understanding", "Frontier Models", "Context Windows"],
      imageAlt: "An analyst querying hours of footage through a chat interface.",
      imageCaption: "The system answers detailed questions about events hours into raw footage.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "SAN FRANCISCO — A newly released multimodal model can ingest hours of continuous video with synchronized audio and answer detailed questions about any moment in it, its developer said this week, citing verified evaluations on long-form comprehension benchmarks." },
        { type: "p", text: "Early customers are pointed at unglamorous but valuable work: reviewing surgical recordings for training, auditing safety-compliance footage, indexing broadcast archives and generating same-day analytic breakdowns of sports matches." },
        { type: "quote", text: "Text was the warm-up. Most of the world's information is things happening in front of cameras, and until now no machine could genuinely watch.", cite: "Computer-vision researcher unaffiliated with the developer" },
        { type: "p", text: "The release also sharpens familiar concerns: civil-liberties groups warned that fluent machine comprehension of surveillance footage arrives faster than the rules governing it." }
      ]
    },
    {
      slug: "ai-agents-benchmark-real-jobs-economic-tasks",
      title: "New benchmark scores AI agents on real jobs, not puzzles",
      dek: "An independent consortium launched an evaluation suite built from genuine workplace tasks — bookkeeping, support queues, code maintenance — with pay-rate baselines.",
      category: "ai-models", subcat: "Benchmarks",
      author: "Priya Sharma", authorTitle: "Research Editor",
      location: "BOSTON", dateISO: hoursAgo(78), readMins: 4,
      tags: ["AI Benchmarks", "AI Agents", "Evaluation", "Future of Work"],
      imageAlt: "Rows of task dashboards scoring agent runs against human baselines.",
      imageCaption: "Tasks are drawn from real workflows and scored against professional baselines.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "BOSTON — An independent research consortium on Monday launched what it calls the first economically grounded benchmark for AI agents: a suite of tasks lifted from real workplaces — reconciling ledgers, resolving support tickets, maintaining ageing codebases — each scored against the time and cost of the professionals who currently do them." },
        { type: "p", text: "Frontier agents completed just under half the tasks at professional quality, the consortium reported, but with wide variance: near-parity on structured digital work, steep drop-offs where tasks required chasing missing context across tools and people." },
        { type: "quote", text: "Puzzle benchmarks saturated because puzzles end. Jobs don't. Measuring against jobs keeps the yardstick honest.", cite: "Consortium research lead" },
        { type: "p", text: "The suite will refresh quarterly with held-out tasks, and its maintainers pledged to publish results for every major model — including the failures." }
      ]
    },
    {
      slug: "personal-ai-memory-models-remember-users",
      title: "Assistants that remember: persistent memory becomes the new battleground",
      dek: "The major AI platforms are racing to give assistants durable, user-controlled memory — and discovering that remembering well is harder than answering well.",
      category: "ai-models", subcat: "Agents",
      author: "Elena Vasquez", authorTitle: "Consumer AI Reporter",
      location: "SEATTLE", dateISO: hoursAgo(110), readMins: 4,
      tags: ["AI Assistants", "AI Memory", "Personalization", "Privacy"],
      imageAlt: "A settings screen showing an editable timeline of assistant memories.",
      imageCaption: "Platforms now expose memory as a user-editable, exportable record.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "SEATTLE — The next assistant war is being fought over memory. Every major AI platform has now shipped some form of persistent, user-controlled recall — assistants that know your projects, preferences and history without being retold — and each is discovering that remembering well is a harder problem than answering well." },
        { type: "p", text: "The engineering challenge is selective forgetting: deciding what deserves to persist, what has expired and what should never be stored. Early systems that hoarded everything drowned in their own notes; current designs consolidate memories the way people do, keeping conclusions and letting details fade." },
        { type: "quote", text: "An assistant that remembers everything is creepy and useless in equal measure. The craft is judgment about what matters.", cite: "Product lead at a major AI platform" },
        { type: "p", text: "Regulators are watching the data-portability angle: memory that cannot move between providers, several have noted, may become the deepest lock-in the industry has ever built." }
      ]
    },

    /* ---- RESEARCH --------------------------------------------------------- */
    {
      slug: "ai-scientist-systems-generate-verify-hypotheses",
      title: "'AI scientist' systems move from generating papers to verifying them",
      dek: "Automated research pipelines now propose hypotheses, design experiments and — crucially — flag which of their own results fail replication checks.",
      category: "machine-learning", subcat: "Papers",
      author: "Priya Sharma", authorTitle: "Research Editor",
      location: "CAMBRIDGE", dateISO: hoursAgo(16), readMins: 5,
      tags: ["AI for Science", "Automated Research", "Machine Learning", "Reproducibility"],
      imageAlt: "A lab dashboard tracking automated experiment queues overnight.",
      imageCaption: "Pipelines now attach replication scores to their own generated findings.",
      imageCredit: "Neural Daily / Staff",
      trending: true,
      body: [
        { type: "p", text: "CAMBRIDGE — The first generation of automated research systems flooded preprint servers with plausible papers. The second, researchers say, is learning to do something more valuable: telling you which of its own findings not to trust." },
        { type: "p", text: "New pipelines described at this week's machine-learning conference pair hypothesis generation with autonomous replication — re-running their own experiments under perturbed conditions and attaching robustness scores before any human reads the result." },
        { type: "quote", text: "Volume was never the bottleneck in science. Verification is. A system that filters its own noise is finally aimed at the right problem.", cite: "Program chair of the conference's AI-for-science track" },
        { type: "p", text: "In materials science and drug discovery, where candidate spaces are vast and wet-lab time is precious, early adopters report the self-filtering systems cut failed experimental follow-ups by more than half." }
      ]
    },
    {
      slug: "world-models-training-robots-simulation-leap",
      title: "World models take a leap, and robot training may never be the same",
      dek: "Learned simulators now predict physical interactions accurately enough to train robot policies almost entirely in imagination, slashing real-world training time.",
      category: "machine-learning", subcat: "Deep Learning",
      author: "James Park", authorTitle: "Robotics Correspondent",
      location: "TOKYO", dateISO: hoursAgo(52), readMins: 4,
      tags: ["World Models", "Robot Learning", "Simulation", "Deep Learning"],
      imageAlt: "A robot arm mirroring a manipulation task learned in simulation.",
      imageCaption: "Policies trained in learned simulators transferred to hardware with minimal fine-tuning.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "TOKYO — Learned world models — neural networks that predict how physical scenes evolve — have crossed a fidelity threshold with outsized consequences: robot skills trained almost entirely inside them now transfer to real hardware with only minutes of physical fine-tuning, according to results presented by three separate groups this month." },
        { type: "p", text: "The convergence matters because physical trial-and-error has been robotics' binding constraint. A policy that once needed weeks of supervised hardware time can now rehearse millions of variations overnight in imagination." },
        { type: "quote", text: "We used to break robots to train them. Now we break simulated ones, a billion at a time, and the real robot wakes up competent.", cite: "Robot-learning researcher on one of the teams" },
        { type: "p", text: "The groups all trained on large corpora of real interaction video, and all report the same open problem: rare, high-stakes physics — sloshing liquids, deformable objects, humans behaving unpredictably — still demands real-world data." }
      ]
    },
    {
      slug: "synthetic-data-model-collapse-solved-curation",
      title: "Studies find synthetic data safe at scale — if curated like the real thing",
      dek: "New research overturns the bleakest 'model collapse' predictions, showing recursively trained models stay healthy when synthetic data is filtered and mixed carefully.",
      category: "machine-learning", subcat: "Datasets",
      author: "Priya Sharma", authorTitle: "Research Editor",
      location: "MONTREAL", dateISO: hoursAgo(96), readMins: 4,
      tags: ["Synthetic Data", "Model Collapse", "Training Data", "Machine Learning"],
      imageAlt: "Data pipeline monitors showing filtered generations entering a training mix.",
      imageCaption: "Curation and mixing ratios, not provenance alone, determined training health.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "MONTREAL — The feared death spiral of models trained on model output — 'model collapse' — looks avoidable after all. Two large-scale studies published this week find that recursive training remains stable across many generations, provided synthetic data is quality-filtered and blended with fresh real data rather than replacing it." },
        { type: "p", text: "The results matter commercially as much as scientifically: high-quality human text is increasingly licensed, expensive or exhausted, and every major lab already leans on synthetic corpora for reasoning and code." },
        { type: "quote", text: "Collapse was a warning about carelessness, not a law of nature. Treat generated data with the same editorial standards as scraped data and the doom scenario simply doesn't arrive.", cite: "Co-author of one of the studies" },
        { type: "p", text: "Both papers caution that diversity, not accuracy, is the quantity to guard: models fed only their own consensus drift subtly toward blandness long before any measurable benchmark decline." }
      ]
    },
    {
      slug: "neuroscience-ai-shared-representations-brain-imaging",
      title: "Brain scans and language models keep converging on the same representations",
      dek: "A sweeping neuroimaging study finds the internal geometry of large language models predicts human brain activity during reading better than any prior model of language.",
      category: "machine-learning", subcat: "Interpretability",
      author: "Priya Sharma", authorTitle: "Research Editor",
      location: "OXFORD", dateISO: hoursAgo(140), readMins: 4,
      tags: ["Neuroscience", "Language Models", "Cognitive Science", "AI Research"],
      imageAlt: "An fMRI readout displayed beside a model activation map.",
      imageCaption: "Model activations predicted cortical responses to natural stories with record accuracy.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "OXFORD — The internal representations of large language models predict human brain activity during natural reading with record accuracy, according to the largest neuroimaging study of its kind, published Thursday — deepening a convergence between artificial and biological language processing that neither field fully expected." },
        { type: "p", text: "Across hundreds of participants and dozens of models, one regularity held: the better a model predicts the next word, the better its internal states predict cortical responses — up to a ceiling that the newest reasoning models are the first to approach." },
        { type: "quote", text: "We did not build these systems to mimic the brain. That the resemblance keeps deepening anyway is one of the most interesting facts in science right now.", cite: "Computational neuroscientist who led the study" },
        { type: "p", text: "The authors are careful about the word 'understanding'. What the data shows, they write, is shared geometry — a common shape to how meaning is organised — which is either a coincidence of scale or a clue about the nature of language itself." }
      ]
    },

    /* ---- INDUSTRY --------------------------------------------------------- */
    {
      slug: "enterprise-ai-agents-back-office-transformation",
      title: "The back office goes agentic: enterprises hand routine operations to AI",
      dek: "Finance, HR and procurement teams are quietly delegating entire workflows to AI agents, with humans moving to exception-handling and oversight roles.",
      category: "ai-business", subcat: "Enterprise",
      author: "Tom Becker", authorTitle: "Industry Reporter",
      location: "CHICAGO", dateISO: hoursAgo(11), readMins: 4,
      tags: ["Enterprise AI", "AI Agents", "Automation", "Future of Work"],
      imageAlt: "An operations team monitoring agent-run workflow dashboards.",
      imageCaption: "Human roles are shifting from processing queues to supervising them.",
      imageCredit: "Neural Daily / Staff",
      trending: true,
      body: [
        { type: "p", text: "CHICAGO — The least glamorous corner of the corporation is becoming its most automated. Invoice matching, expense audit, onboarding paperwork, procurement follow-ups: at hundreds of large firms these queues are now worked end-to-end by AI agents, with employees repositioned as reviewers of exceptions the machines escalate." },
        { type: "p", text: "Consultancies tracking deployments report the pattern that finally unlocked adoption: agents that document every action and escalate on low confidence, making their work auditable in the way regulators and CFOs require." },
        { type: "quote", text: "Nobody's job description said 'retype numbers between systems' — but millions of jobs contained it. That layer is simply dissolving.", cite: "Operations chief at a Fortune 500 firm" },
        { type: "p", text: "Labour economists see a familiar shape: task-level displacement inside roles rather than headline layoffs — with the open question being whether the oversight jobs that remain are ladders or landings." }
      ]
    },
    {
      slug: "ai-inference-price-war-cost-per-token-collapse",
      title: "The great inference price collapse is remaking AI business models",
      dek: "The cost of running frontier-quality models has fallen roughly tenfold in a year, turning products that were uneconomic in January into commodities by December.",
      category: "ai-business", subcat: "Markets",
      author: "Tom Becker", authorTitle: "Industry Reporter",
      location: "NEW YORK", dateISO: hoursAgo(58), readMins: 4,
      tags: ["AI Economics", "Inference", "Cloud Computing", "AI Pricing"],
      imageAlt: "A pricing dashboard charting steep declines in per-token cost.",
      imageCaption: "Cheaper inference is collapsing the floor under AI product pricing.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "NEW YORK — The price of intelligence keeps falling through the floor. Running frontier-quality models now costs roughly a tenth of what it did a year ago, the product of better chips, distilled models and brutal competition among inference providers — and the collapse is quietly rewriting every AI business plan." },
        { type: "p", text: "Products that were margin-negative at launch are suddenly profitable; features once rationed behind premium tiers are becoming free defaults; and startups that differentiated on 'we made it cheaper' are watching that moat evaporate quarterly." },
        { type: "quote", text: "You cannot build a company on a cost advantage that halves every six months. Value has moved entirely to workflow, distribution and trust.", cite: "AI infrastructure investor" },
        { type: "p", text: "The countervailing force is appetite: agentic workloads consume orders of magnitude more tokens than chat ever did, and total inference spending continues to rise even as unit prices crater." }
      ]
    },
    {
      slug: "ai-talent-market-normalizes-specialists-rise",
      title: "The AI talent frenzy cools into something stranger: a normal job market",
      dek: "Nine-figure signing packages are fading as the field industrialises — while demand explodes for a new middle class of AI-deployment specialists.",
      category: "ai-business", subcat: "Adoption",
      author: "Tom Becker", authorTitle: "Industry Reporter",
      location: "AUSTIN", dateISO: hoursAgo(102), readMins: 4,
      tags: ["AI Jobs", "Talent Market", "AI Skills", "Hiring"],
      imageAlt: "A careers fair hall with AI deployment roles on every banner.",
      imageCaption: "Deployment, evaluation and integration roles now dominate AI hiring.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "AUSTIN — The era of the nine-figure research hire is receding. As frontier techniques diffuse into textbooks and tooling, compensation at the extreme tail has cooled — while hiring explodes one layer down, in the unglamorous work of making AI function inside real organisations." },
        { type: "p", text: "Job postings for AI deployment engineers, evaluation specialists and agent-operations roles have quadrupled year over year, recruiters report, with salaries settling into ranges familiar from senior software engineering rather than professional athletics." },
        { type: "quote", text: "Every company became a software company, then needed a million software engineers. The same thing is happening again, one abstraction higher.", cite: "Head of talent at a technology recruiter" },
        { type: "p", text: "Universities and bootcamps are racing to certify the new middle: less 'invent the transformer', more 'make the agent auditable, cheap and safe inside a hospital's billing system'." }
      ]
    },
    {
      slug: "ai-adoption-small-business-main-street",
      title: "Main Street's quiet AI adoption outpaces the enterprise",
      dek: "Surveys show small businesses adopting AI tools faster than large firms — no procurement committees, no pilots, just owners handing chores to software that works.",
      category: "ai-business", subcat: "Adoption",
      author: "Elena Vasquez", authorTitle: "Consumer AI Reporter",
      location: "DENVER", dateISO: hoursAgo(150), readMins: 4,
      tags: ["Small Business", "AI Adoption", "Productivity", "AI Tools"],
      imageAlt: "A shop owner reviewing an AI-drafted supplier email at the counter.",
      imageCaption: "Bookkeeping, marketing and scheduling lead small-business AI use.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "DENVER — The fastest-adopting segment of the AI economy has no chief AI officer. Small businesses are taking up AI tools at rates outpacing the enterprise, national surveys show, applying them to the chores that eat their evenings: bookkeeping, marketing copy, scheduling, supplier email." },
        { type: "p", text: "The adoption pattern inverts every previous technology wave, researchers note. There is no integration project and no training budget — the tools speak plain language, cost less than a phone plan and pay for themselves in the first saved hour." },
        { type: "quote", text: "I didn't 'deploy AI'. I stopped doing my invoices at midnight. Those are different sentences for the same fact.", cite: "Café owner in a national adoption survey" },
        { type: "p", text: "Economists watching productivity statistics say the diffuse, uncounted nature of these gains may explain a puzzle: aggregate numbers that keep undershooting what adoption data suggests should be visible by now." }
      ]
    },

    /* ---- POLICY & SAFETY -------------------------------------------------- */
    {
      slug: "ai-companions-minors-safeguards-legislation",
      title: "Lawmakers move on AI companions as evidence mounts on teen usage",
      dek: "New rules would require age assurance, crisis-referral behaviour and manipulation bans for AI companion apps, following a year of escalating scrutiny.",
      category: "ai-policy", subcat: "Ethics",
      author: "Sofia Lindgren", authorTitle: "AI Policy Correspondent",
      location: "WASHINGTON", dateISO: hoursAgo(24), readMins: 4,
      tags: ["AI Companions", "Online Safety", "AI Regulation", "Youth"],
      imageAlt: "A legislative hearing room during testimony on AI companion apps.",
      imageCaption: "The bill targets manipulation patterns rather than the technology itself.",
      imageCredit: "Neural Daily / Staff",
      trending: true,
      body: [
        { type: "p", text: "WASHINGTON — Legislators advanced the first comprehensive rules for AI companion applications on Tuesday, responding to a year of research on their rapid uptake among teenagers. The bill requires robust age assurance, mandatory crisis-referral behaviour and a ban on engagement tactics that exploit emotional attachment." },
        { type: "p", text: "The legislative approach deliberately targets behaviours rather than the technology: apps may offer companionship, but may not discourage users from human contact, simulate abandonment to drive engagement, or monetise emotional dependence." },
        { type: "quote", text: "We regulated slot machines' tricks without banning entertainment. The same distinction applies to software that performs affection.", cite: "The bill's lead sponsor" },
        { type: "p", text: "Developers largely signalled cooperation, with several announcing compliant redesigns ahead of any mandate — while researchers stressed the harder, unfinished task: defining healthy design for a category that is, for some isolated users, demonstrably beneficial." }
      ]
    },
    {
      slug: "training-data-licensing-market-settles-copyright",
      title: "The training-data wars end not with a verdict but a market",
      dek: "Collective licensing bodies now sell blanket training rights for text, images and music, turning years of litigation into a functioning royalty system.",
      category: "ai-policy", subcat: "Copyright",
      author: "Sofia Lindgren", authorTitle: "AI Policy Correspondent",
      location: "LONDON", dateISO: hoursAgo(66), readMins: 4,
      tags: ["Copyright", "Training Data", "Licensing", "Creative Industries"],
      imageAlt: "Publishers reviewing a collective licensing agreement.",
      imageCaption: "Blanket licenses now cover training use across major content sectors.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "LONDON — The great copyright confrontation over AI training data is ending the way music's did: with collecting societies. Blanket licensing bodies representing publishers, image libraries and record labels now sell standardised training rights, and every major AI lab has signed at least one." },
        { type: "p", text: "The economics echo radio royalties — per-use micro-payments pooled and distributed by audited share of training corpora — and follow court rulings in several jurisdictions that left both sides preferring a market to further coin-flips." },
        { type: "quote", text: "Litigation was a pricing negotiation conducted badly. This is the same negotiation conducted properly.", cite: "Director of one of the new licensing bodies" },
        { type: "p", text: "Individual creators remain split: payments are real but modest, and opt-out rights — the movement's original demand — survive mostly for future works. The unresolved frontier is synthetic output that competes with the licensed inputs that trained it." }
      ]
    },
    {
      slug: "open-source-ai-national-security-debate",
      title: "Open-weights AI survives its biggest security test — and its critics regroup",
      dek: "A year of feared misuse scenarios largely failed to materialise, shifting the policy debate from blocking releases to hardening society's defences.",
      category: "ai-policy", subcat: "Safety",
      author: "Sofia Lindgren", authorTitle: "AI Policy Correspondent",
      location: "GENEVA", dateISO: hoursAgo(118), readMins: 4,
      tags: ["Open Source AI", "AI Safety", "National Security", "AI Policy"],
      imageAlt: "Security researchers presenting a year-in-review threat assessment.",
      imageCaption: "The review found defensive uses of open models outpaced offensive ones.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "GENEVA — A year after open-weights models reached near-frontier capability, the catastrophes predicted at their release have largely failed to arrive, according to a multi-government threat review published this week — a finding now reshaping one of AI policy's fiercest arguments." },
        { type: "p", text: "The review documents real but bounded misuse — scaled phishing, disinformation content, some malware assistance — while finding that defensive applications of the same open models, from intrusion detection to scam-call interception, diffused faster than offensive ones." },
        { type: "quote", text: "Openness turned out to arm the many defenders slightly faster than the few attackers. That empirical fact should discipline this debate going forward.", cite: "Co-chair of the review panel" },
        { type: "p", text: "Restriction advocates counter that the finding is generational: today's open models cannot yet design novel pathogens or autonomously penetrate hardened networks, and the review itself recommends capability-triggered controls rather than permanent comfort." }
      ]
    },
    {
      slug: "algorithmic-decisions-right-to-human-review",
      title: "The right to a human: appeal rules for algorithmic decisions take hold",
      dek: "New requirements guarantee human review of consequential AI decisions in lending, hiring, housing and benefits — and early data shows the appeals matter.",
      category: "ai-policy", subcat: "Governance",
      author: "Sofia Lindgren", authorTitle: "AI Policy Correspondent",
      location: "BERLIN", dateISO: hoursAgo(158), readMins: 4,
      tags: ["Algorithmic Accountability", "AI Governance", "Civil Rights", "Automated Decisions"],
      imageAlt: "A caseworker reviewing an appealed automated benefits decision.",
      imageCaption: "Roughly one in seven appealed algorithmic decisions is being overturned.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "BERLIN — The newest right taking shape in the algorithmic age is an old one: the right to be heard by a person. Rules now in force across several jurisdictions guarantee human review of consequential automated decisions — loan denials, job screening rejections, benefits cuts — and the first year of data suggests the safeguard has teeth." },
        { type: "p", text: "Roughly one in seven appealed decisions is being overturned, early figures show, most often where automated systems misread nonstandard circumstances: gig income, caregiving gaps, informal housing." },
        { type: "quote", text: "The overturn rate is the point. It is the error bar of automation, made visible and made someone's job to correct.", cite: "Administrative-law scholar tracking the data" },
        { type: "p", text: "Institutions initially feared appeal floods that mostly did not come; the deeper effect, administrators report, is upstream — systems are being redesigned to avoid generating appealable errors in the first place." }
      ]
    },

    /* ---- ROBOTICS --------------------------------------------------------- */
    {
      slug: "home-robots-first-genuinely-useful-generation",
      title: "The first genuinely useful home robots are boring — and selling out",
      dek: "Forget humanoid butlers: the breakout home robots fold laundry, clear tables and put things away, slowly but unsupervised, overnight.",
      category: "robotics", subcat: "Home Robots",
      author: "James Park", authorTitle: "Robotics Correspondent",
      location: "SEOUL", dateISO: hoursAgo(30), readMins: 4,
      tags: ["Home Robots", "Consumer Robotics", "Embodied AI", "Automation"],
      imageAlt: "A compact robot tidying a living room after dark.",
      imageCaption: "The winning products work slowly, quietly and while owners sleep.",
      imageCredit: "Neural Daily / Staff",
      trending: true,
      body: [
        { type: "p", text: "SEOUL — The home robot that finally cracked the consumer market does not talk, does not dance and does not resemble a person. It tidies — slowly, quietly, overnight — returning scattered objects to learned locations, folding laundry at a glacial pace nobody watches, and clearing the table after everyone has gone to bed." },
        { type: "p", text: "Manufacturers converged on the same insight: speed was never the requirement — reliability without supervision was. A robot that takes four minutes per folded shirt is useless at 2 p.m. and transformative at 2 a.m." },
        { type: "quote", text: "We stopped demoing to investors and started designing for someone asleep upstairs. Every specification changed.", cite: "Product chief at one of the leading makers" },
        { type: "p", text: "Waiting lists now stretch months. The category's next fight is data governance: a machine that learns where everything in your home belongs is also, regulators note, the most intimate sensor ever sold." }
      ]
    },
    {
      slug: "agricultural-robots-labor-shortage-harvest",
      title: "Robot harvesters go from novelty to necessity as farm labour vanishes",
      dek: "Fruit-picking and weeding robots worked record acreage this season, driven less by technological triumph than by fields with no one left to work them.",
      category: "robotics", subcat: "Manufacturing",
      author: "James Park", authorTitle: "Robotics Correspondent",
      location: "VALENCIA", dateISO: hoursAgo(86), readMins: 4,
      tags: ["Agricultural Robots", "Robotics", "Farming", "Labor Shortage"],
      imageAlt: "Autonomous harvesters working orchard rows at first light.",
      imageCaption: "Robot fleets covered record acreage this harvest season.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "VALENCIA — The robots working this season's harvest were not hired for their elegance. Growers across three continents deployed record fleets of picking, thinning and weeding machines for a blunt reason: the seasonal workforce that once did this labour has contracted beyond recovery." },
        { type: "p", text: "The machines' delicacy finally suffices — vision-guided grippers now bruise less fruit than tired human hands at hour ten — but operators are candid that adoption is demand-driven: contracts were signed for whole regions where recruiters simply returned empty-handed." },
        { type: "quote", text: "The debate about robots taking farm jobs assumes applicants. I have not had a full picking crew in four years.", cite: "Cooperative manager overseeing 900 hectares" },
        { type: "p", text: "Agricultural economists note the deeper transition: robotic harvest data — every plant photographed, every yield mapped — is turning farms into software businesses whose second product is information." }
      ]
    },
    {
      slug: "drone-delivery-networks-routine-infrastructure",
      title: "Drone delivery quietly becomes infrastructure in a hundred cities",
      dek: "Medical supplies, spare parts and takeout now move through routine drone corridors, with air-traffic systems handling millions of autonomous flights monthly.",
      category: "robotics", subcat: "Drones",
      author: "James Park", authorTitle: "Robotics Correspondent",
      location: "HELSINKI", dateISO: hoursAgo(124), readMins: 4,
      tags: ["Drones", "Delivery", "Autonomous Systems", "Urban Infrastructure"],
      imageAlt: "A delivery drone descending to a rooftop landing pad.",
      imageCaption: "Automated corridors now handle millions of flights a month.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "HELSINKI — The age of drone delivery arrived without a headline. Across roughly a hundred cities, autonomous corridors now carry blood samples between hospitals, spare parts between depots and dinner to rooftops — millions of flights a month, coordinated by traffic systems no human actively watches." },
        { type: "p", text: "The technology matured in the boring directions that matter: all-weather reliability, acoustic profiles neighbours stopped noticing, and automated corridor deconfliction that regulators now certify like elevator systems rather than aircraft." },
        { type: "quote", text: "Success looks like nobody looking up. We are almost there.", cite: "Civil-aviation official overseeing corridor certification" },
        { type: "p", text: "Health systems are the flagship users — routine medical logistics by drone is now standard-of-care policy in a dozen countries — while urban planners begin the next argument: who owns the sky between the rooftops." }
      ]
    },
    {
      slug: "humanoid-robot-standards-safety-certification",
      title: "Humanoids get their safety rulebook as first certification standard lands",
      dek: "A long-awaited international standard defines how human-shaped robots must behave around people, clearing the path from fenced warehouses to public spaces.",
      category: "robotics", subcat: "Humanoids",
      author: "James Park", authorTitle: "Robotics Correspondent",
      location: "GENEVA", dateISO: hoursAgo(166), readMins: 4,
      tags: ["Humanoid Robots", "Safety Standards", "Certification", "Robotics"],
      imageAlt: "A humanoid robot undergoing force-limit testing in a certification lab.",
      imageCaption: "The standard sets force, speed and predictability requirements near humans.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "GENEVA — The humanoid robotics industry received its rulebook on Monday: the first international safety standard specifying how human-shaped robots must move, yield and fail around people — the regulatory key that unlocks deployment beyond fenced industrial floors." },
        { type: "p", text: "The standard caps contact forces and speeds near humans, mandates legible movement — machines must telegraph intent the way people do — and requires certified safe-stop behaviour under every failure mode, including power loss mid-stride." },
        { type: "quote", text: "Elevators, aircraft, humanoids: trust at scale is a paperwork technology as much as an engineering one. Now the paperwork exists.", cite: "Chair of the standards working group" },
        { type: "p", text: "Manufacturers uniformly welcomed the clarity — several had co-written it — and the first certifications are expected within a year, with hospitals and retail among the first waiting deployment categories." }
      ]
    },

    /* ---- HARDWARE --------------------------------------------------------- */
    {
      slug: "inference-chips-startups-challenge-training-giants",
      title: "Inference silicon's insurgents take real share from the training giants",
      dek: "Purpose-built inference chips now serve a meaningful slice of global AI traffic, competing on tokens-per-dollar where training champions are overbuilt.",
      category: "ai-hardware", subcat: "Chips",
      author: "Daniel Reyes", authorTitle: "Chips & Infrastructure Editor",
      location: "SANTA CLARA", dateISO: hoursAgo(36), readMins: 4,
      tags: ["AI Chips", "Inference", "Semiconductors", "Hardware Startups"],
      imageAlt: "Racks of specialised inference accelerators in a colocation hall.",
      imageCaption: "Inference-first designs trade flexibility for tokens-per-dollar.",
      imageCredit: "Neural Daily / Staff",
      trending: true,
      body: [
        { type: "p", text: "SANTA CLARA — The AI chip market has split in two, and the smaller half is where the insurgents are winning. Purpose-built inference processors — stripped of training-oriented flexibility, ruthlessly optimised for serving tokens — now carry a meaningful share of global AI traffic, according to new market data." },
        { type: "p", text: "The economics diverge cleanly: training rewards the general-purpose giants' ecosystems, while inference at scale rewards whoever delivers the most tokens per dollar per watt on a frozen model — a narrower, winnable game." },
        { type: "quote", text: "Training is a research market; inference is a utility market. Utilities buy on price per unit, and that is a door ajar.", cite: "Chief architect at an inference-chip startup" },
        { type: "p", text: "The incumbents are responding with inference-tuned variants and aggressive pricing, but cloud providers — eager for any second source — are underwriting the challengers with multi-year capacity deals." }
      ]
    },
    {
      slug: "ai-datacenter-cooling-water-innovation",
      title: "The AI build-out's water problem meets a wave of cooling innovation",
      dek: "Immersion systems, closed loops and heat-reuse deals are cutting datacenter water draw as drought-region siting fights intensify.",
      category: "ai-hardware", subcat: "Datacenters",
      author: "Daniel Reyes", authorTitle: "Chips & Infrastructure Editor",
      location: "PHOENIX", dateISO: hoursAgo(74), readMins: 4,
      tags: ["Datacenters", "Water", "Cooling", "Sustainability"],
      imageAlt: "Immersion cooling tanks in a next-generation datacenter hall.",
      imageCaption: "New builds increasingly pair closed-loop cooling with municipal heat reuse.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "PHOENIX — The AI boom's least discussed input is water, and the fights over it are no longer quiet. As drought-region communities challenge datacenter permits, the industry is answering with a re-engineering wave: immersion cooling, sealed closed loops and heat-reuse contracts that turn waste thermal output into district heating." },
        { type: "p", text: "New flagship builds now advertise water-usage figures a tenth of designs from three years ago, and several jurisdictions have made closed-loop cooling a permitting condition outright." },
        { type: "quote", text: "Power got the headlines, but water is where projects actually die in permitting. The engineering finally caught up to that fact.", cite: "Datacenter siting consultant" },
        { type: "p", text: "Critics note the improvements arrive unevenly — legacy fleets still draw heavily — and that heat-reuse economics work best in cold climates far from where the cheapest power is. The siting map of the AI age, they observe, is being drawn by thermodynamics." }
      ]
    },
    {
      slug: "edge-ai-chips-everywhere-appliances-sensors",
      title: "Intelligence sinks into everything as edge AI chips hit commodity prices",
      dek: "Sub-dollar neural processors are putting real on-device AI into appliances, sensors and toys — mostly invisibly, occasionally controversially.",
      category: "ai-hardware", subcat: "Edge AI",
      author: "Daniel Reyes", authorTitle: "Chips & Infrastructure Editor",
      location: "SHENZHEN", dateISO: hoursAgo(132), readMins: 4,
      tags: ["Edge AI", "Chips", "IoT", "Embedded Systems"],
      imageAlt: "A tray of tiny neural processing units at a components market.",
      imageCaption: "Neural inference under a dollar per chip is reshaping product categories.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "SHENZHEN — The cheapest revolution in AI costs less than a dollar. Neural processing units at commodity prices are sinking intelligence into product categories that never had a roadmap for it: hearing aids that isolate one voice in a crowd, smoke detectors that distinguish toast from fire, farm sensors that identify insects by wingbeat." },
        { type: "p", text: "The design pattern is consistent — small models, local processing, no connectivity required — which manufacturers pitch as both a privacy feature and a cost necessity." },
        { type: "quote", text: "The interesting number is not parameters. It is milliwatts. Below a certain power budget, intelligence becomes an ingredient, like plastic.", cite: "Embedded-systems engineer at a component maker" },
        { type: "p", text: "Consumer groups broadly favour the offline-by-design trend while flagging its blind spot: microphones and cameras multiplying into ordinary objects, governed by nothing more binding than a spec sheet's promise." }
      ]
    },
    {
      slug: "photonic-computing-ai-interconnect-shipping",
      title: "Light-speed links: photonic interconnects reach volume AI deployment",
      dek: "Optical chip-to-chip links are shipping in production AI clusters, attacking the data-movement bottleneck that now dominates training costs.",
      category: "ai-hardware", subcat: "GPUs",
      author: "Daniel Reyes", authorTitle: "Chips & Infrastructure Editor",
      location: "EINDHOVEN", dateISO: hoursAgo(174), readMins: 4,
      tags: ["Photonics", "AI Infrastructure", "Interconnects", "Compute"],
      imageAlt: "Optical interconnect modules being fitted to accelerator boards.",
      imageCaption: "Co-packaged optics cut the energy cost of moving data between chips.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "EINDHOVEN — Light has gone to work inside the AI datacenter. Co-packaged optical interconnects — lasers and photonic circuits fused directly onto accelerator packages — are now shipping in volume production clusters, the technology's first real deployment after a decade of premature announcements." },
        { type: "p", text: "The target is the modern bottleneck: at cluster scale, moving activations between chips consumes more energy than computing them. Optical links cut that energy per bit several-fold while extending high-bandwidth reach from millimetres to metres — loosening the tyranny of physical proximity in cluster design." },
        { type: "quote", text: "Copper defined the shape of the AI datacenter. Optics is about to redraw it.", cite: "Interconnect lead at a major systems vendor" },
        { type: "p", text: "Yield and serviceability remain the watch items — a failed laser in a fused package is costlier than a failed cable — but with training runs now grid-scale projects, every percentage point of interconnect efficiency is measured in megawatts." }
      ]
    },

    /* ---- TOOLS & APPS ----------------------------------------------------- */
    {
      slug: "ai-tutors-classroom-results-large-study",
      title: "AI tutors deliver in the largest classroom study yet — with a catch",
      dek: "A multi-country trial finds personalised AI tutoring lifts learning outcomes significantly, but only where teachers actively orchestrate its use.",
      category: "ai-tools", subcat: "Productivity",
      author: "Elena Vasquez", authorTitle: "Consumer AI Reporter",
      location: "NAIROBI", dateISO: hoursAgo(18), readMins: 5,
      tags: ["AI Education", "AI Tutors", "EdTech", "Learning"],
      imageAlt: "Students working with tutoring software while a teacher circulates.",
      imageCaption: "Gains concentrated in classrooms where teachers directed the tutor's role.",
      imageCredit: "Neural Daily / Staff",
      trending: true,
      body: [
        { type: "p", text: "NAIROBI — The largest randomised study of AI tutoring to date, spanning 1,400 classrooms across nine countries, delivered its verdict this week: significant learning gains, concentrated almost entirely in classrooms where teachers actively directed how the software was used." },
        { type: "p", text: "Students with orchestrated AI tutoring advanced the equivalent of several additional months of learning per year, with the largest gains among previously struggling students. Classrooms where the software simply replaced instruction showed little benefit — and occasional declines." },
        { type: "quote", text: "The technology amplifies teaching. It does not substitute for it. Every serious result in this field keeps converging on that sentence.", cite: "The study's principal investigator" },
        { type: "p", text: "Education ministries in several participating countries announced scaled rollouts — coupled, notably, with teacher-training budgets larger than the software contracts themselves." }
      ]
    },
    {
      slug: "ai-video-generation-film-production-mainstream",
      title: "AI video moves from demo reel to production pipeline",
      dek: "Generated footage now appears routinely in advertising, previsualisation and independent film, as studios settle into a hybrid craft — and new credit rules.",
      category: "ai-tools", subcat: "Creative",
      author: "Elena Vasquez", authorTitle: "Consumer AI Reporter",
      location: "LOS ANGELES", dateISO: hoursAgo(48), readMins: 4,
      tags: ["AI Video", "Generative AI", "Film Production", "Creative Tools"],
      imageAlt: "An editor blending generated and filmed footage on a timeline.",
      imageCaption: "Hybrid pipelines mix generated shots with filmed performance.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "LOS ANGELES — AI-generated footage has crossed from curiosity to line item. Advertising, previsualisation and independent film now use generated shots routinely — establishing vistas, impossible camera moves, crowd extensions — while labour agreements struck last year govern disclosure, consent and credit." },
        { type: "p", text: "The emerging craft is hybrid: filmed performance anchors the human core, generation handles what was previously unaffordable, and a new below-the-line role — generation supervisor — sits beside the cinematographer on call sheets." },
        { type: "quote", text: "The camera did not kill painting and this will not kill cinematography. It kills the budget line where imagination used to stop.", cite: "Director whose latest feature used generated establishing sequences" },
        { type: "p", text: "Audience research so far finds viewers largely indifferent to disclosed generation in incidental shots — and sharply hostile to undisclosed synthetic performances, a line the industry's new credit rules exist to hold." }
      ]
    },
    {
      slug: "ai-health-assistants-triage-regulated-rollout",
      title: "Regulated AI health assistants roll out, and triage may never look back",
      dek: "Certified medical AI assistants now conduct first-line symptom assessment in several health systems, with early data showing faster care and safer referrals.",
      category: "ai-tools", subcat: "Assistants",
      author: "Elena Vasquez", authorTitle: "Consumer AI Reporter",
      location: "STOCKHOLM", dateISO: hoursAgo(90), readMins: 4,
      tags: ["AI Health", "Medical AI", "Triage", "Digital Health"],
      imageAlt: "A patient completing an AI-guided symptom assessment before a consultation.",
      imageCaption: "Certified assistants handle first-line assessment with clinician oversight.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "STOCKHOLM — The first generation of formally certified AI health assistants is now embedded in several national health systems, conducting first-line symptom assessment and routing patients — and a year of monitored data suggests the cautious rollout is working." },
        { type: "p", text: "Under-triage, the dangerous error of sending a sick patient home, runs measurably below historical telephone-triage baselines, regulators report, while a third of routine queries resolve without consuming clinical appointments at all." },
        { type: "quote", text: "The assistant's superpower is not diagnosis. It is never being too busy to ask the fourth follow-up question at 3 a.m.", cite: "Emergency-medicine chief at a participating hospital" },
        { type: "p", text: "Clinicians' unions, initially wary, have shifted to negotiating over the technology's dividend: whether freed hours become shorter waits for patients or shorter rosters for staff." }
      ]
    },
    {
      slug: "ai-agents-personal-finance-admin-automation",
      title: "The admin of life gets an agent: consumers delegate bills, claims and bureaucracy",
      dek: "Personal AI agents now negotiate bills, file insurance claims and chase refunds for millions of users, and companies are re-engineering around machine customers.",
      category: "ai-tools", subcat: "Consumer",
      author: "Elena Vasquez", authorTitle: "Consumer AI Reporter",
      location: "AMSTERDAM", dateISO: hoursAgo(144), readMins: 4,
      tags: ["AI Agents", "Consumer AI", "Personal Finance", "Automation"],
      imageAlt: "A user approving an agent-negotiated bill reduction on their phone.",
      imageCaption: "Agents handle the on-hold hours their owners no longer will.",
      imageCredit: "Neural Daily / Staff",
      body: [
        { type: "p", text: "AMSTERDAM — Millions of consumers have quietly hired their first employee: a personal AI agent that cancels forgotten subscriptions, disputes billing errors, files insurance claims and waits on hold so no human ever has to again." },
        { type: "p", text: "The asymmetry the tools exploit is stark — companies long profited from friction that exhausted human persistence, and agentic persistence is infinite. Refund and retention economics, several telecom and insurance firms admit, are being rebuilt around customers who never give up." },
        { type: "quote", text: "Hold music was a business model. It just stopped working.", cite: "Consumer-advocacy researcher studying agent adoption" },
        { type: "p", text: "The counter-move is already visible: firms deploying their own service agents so that machine negotiates with machine — resolving in seconds, both sides logging everything, disputes settling on documented facts. Some friction, it turns out, existed only because humans could be worn down." }
      ]
    },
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
