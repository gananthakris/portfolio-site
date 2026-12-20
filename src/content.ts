// Everything the page says lives here, so the fit check and the page read the same facts.

export type Evidence = { id: string; text: string };

export type Job = {
  id: string;
  org: string;
  role: string;
  years: string;
  place: string;
  evidence: Evidence[];
};

export type Work = {
  id: string;
  name: string;
  what: string;
  stack: string;
  links: { label: string; href: string }[];
  image?: { src: string; alt: string; width: number; height: number };
  evidence: Evidence[];
};

export const PROFILE = {
  name: "Gokulkrishna A",
  short: "Gokul",
  email: "gananthakris@binghamton.edu",
  linkedin: "https://www.linkedin.com/in/agokulakrishna",
  github: "https://github.com/gananthakris",
  resume: "/resume.pdf",
  location: "New York",
};

export const WORK: Work[] = [
  {
    id: "invoice",
    name: "Invoice processing agent",
    what:
      "An accounts payable tool for a mid-size manufacturer (fictional client, real build). It reads vendor invoices, checks them to the cent, catches duplicates, verifies vendors and purchase orders in the ERP, and sends each exception to a clerk with the reason and the next step.",
    stack: "Python, FastAPI, Claude, React, TypeScript, SQLite, Docker",
    links: [{ label: "Code and docs on GitHub", href: "https://github.com/gananthakris/invoice-processing-agent" }],
    image: {
      src: "/work/invoice-detail.png",
      alt: "Invoice review screen: the original invoice next to the automated review, the reviewer's decision panel and the failed grand total check",
      width: 2880,
      height: 1800,
    },
    evidence: [
      { id: "inv-extract", text: "Claude reads any invoice layout into a strict schema; the money checks run in plain Decimal code, never in the model." },
      { id: "inv-agent", text: "A review agent investigates exceptions with five tools and writes the clerk a two-line explanation and next step." },
      { id: "inv-guard", text: "Guardrail: the agent can escalate but never approve an invoice that failed a check. Tested against an invoice that tells the AI to approve it." },
      { id: "inv-tests", text: "33 automated tests and 23 UAT cases, each mapped to a test." },
      { id: "inv-handover", text: "Handed over like client work: solution design, runbook, deployment guide and UAT sign-off sheet." },
      { id: "inv-ship", text: "Clerk and manager roles with two-level approval, audit log, CSV export to the ERP, Docker image and one-click Render deploy." },
    ],
  },
  {
    id: "rag",
    name: "Agentic RAG policy assistant",
    what:
      "An assistant that answers employees' questions from company policies (fictional logistics company, real build). It searches, grades its own results, rewrites the question when the match is weak, and cites the exact passage behind every answer. It only searches what the asker is allowed to read.",
    stack: "Python, Qdrant, FastEmbed, BM25, cross-encoder reranking, Claude, FastAPI, React, Docker",
    links: [{ label: "Code and evals on GitHub", href: "https://github.com/gananthakris/agentic-rag-assistant" }],
    image: {
      src: "/work/rag-ask.png",
      alt: "Policy assistant answering a question with a cited source passage and the search, grade and rewrite steps behind it",
      width: 2880,
      height: 1800,
    },
    evidence: [
      { id: "rag-quality", text: "Hybrid search plus a reranker puts the right policy section in the top 5 for 98% of 41 test questions, against 85% for keyword search alone." },
      { id: "rag-selfgrade", text: "Self-grading retrieval: a weak match triggers a rewritten query, and questions the policies don't cover get a plain answer that says so." },
      { id: "rag-cite", text: "Every answer cites its passage; a citation the model didn't actually retrieve is dropped before anyone sees it." },
      { id: "rag-acl", text: "Access control lives inside retrieval: zero restricted passages leaked across every search mode in the eval suite." },
    ],
  },
  {
    id: "opsflow",
    name: "Governed IT automation platform",
    what:
      "A workflow platform that automates joiner, mover and leaver work across HR, identity and service desk systems (fictional energy company, real build). Safe steps run on their own; risky ones wait for the right approver; every action is audited.",
    stack: "Python, LangGraph, MCP, Claude, FastAPI, PostgreSQL, React, Docker Compose",
    links: [{ label: "Code and docs on GitHub", href: "https://github.com/gananthakris/digital-transformation-platform" }],
    image: {
      src: "/work/opsflow-run.png",
      alt: "A new-hire run with a Security approval recorded, a failed device order during a service desk outage, and a retry button",
      width: 2880,
      height: 2000,
    },
    evidence: [
      { id: "ops-mcp", text: "LangGraph workflows reach every system only through MCP servers, so adding a system means adding a server, not rewriting the workflow." },
      { id: "ops-approve", text: "A policy engine in plain code sends high and critical actions to the right approver. The model proposes steps; it can't skip approval, and nobody approves their own request." },
      { id: "ops-recover", text: "Checkpoints in PostgreSQL after every step, plus idempotency keys: a run that crashes right after a write resumes without repeating it." },
      { id: "ops-audit", text: "Hash-chained audit log of every decision and system call, with tamper detection. 26 tests, run on both SQLite and PostgreSQL." },
    ],
  },
  {
    id: "analyst",
    name: "Multi-agent financial analyst",
    what:
      "A small equity research team made of agents (fictional fund and companies, real build). Research agents read calls and filings, financial agents compute the numbers, a risk analyst combines both and a writer drafts the brief.",
    stack: "Python, LangGraph, asyncio, Claude, FastAPI, React, Docker",
    links: [{ label: "Code and docs on GitHub", href: "https://github.com/gananthakris/multi-agent-financial-analyst" }],
    image: {
      src: "/work/analyst-brief.png",
      alt: "Research brief comparing two companies, with a timeline showing research and financial agents running in parallel",
      width: 2880,
      height: 2000,
    },
    evidence: [
      { id: "fa-parallel", text: "A LangGraph supervisor fans agents out in parallel with async Python: about 5 seconds of agent work finishes in 1.5." },
      { id: "fa-ground", text: "Numbers come from code, not the model. A fact check traces every figure in the brief to the data and sends unsupported drafts back to the writer." },
      { id: "fa-resume", text: "When one agent fails, the others keep their results and a resume reruns only the failed one, even after a restart." },
    ],
  },
  {
    id: "nyc",
    name: "NYC building incentive eligibility engine",
    what:
      "A decision tool for commercial real estate teams facing Local Law 97 carbon limits. Enter a building and it shows which energy incentives it qualifies for, what each is worth, and why.",
    stack: "Python, rule engine, Streamlit, Plotly, Google Cloud Run",
    links: [],
    image: {
      src: "/work/nyc-engine.png",
      alt: "NYC incentive eligibility engine showing a building's eligible programs and estimated values",
      width: 2880,
      height: 1800,
    },
    evidence: [
      { id: "nyc-build", text: "Built and deployed to Google Cloud Run in 8 days, about 3,500 lines." },
      { id: "nyc-tests", text: "60 tests, 85% coverage, all passing." },
      { id: "nyc-rules", text: "Turned dense program rules into an explainable rule engine: every result says which criteria passed and failed." },
    ],
  },
];

export const JOBS: Job[] = [
  {
    id: "mm",
    org: "Message Match",
    role: "Automation and RevOps",
    years: "2026 to now",
    place: "New York",
    evidence: [
      { id: "mm-lifecycle", text: "Building the CRM side of a product-led funnel: in-app events drive lifecycle stages, activation scoring and nurture workflows." },
      { id: "mm-reactivation", text: "Designed the segmentation and reactivation campaign that routes each dormant user by how far they got in setup." },
    ],
  },
  {
    id: "sagility",
    org: "Sagility Health",
    role: "Technical lead, intelligent automation",
    years: "2022 to 2024",
    place: "Coimbatore, India",
    evidence: [
      { id: "sg-savings", text: "$300K+ a year saved and 11 people's worth of manual work removed." },
      { id: "sg-own", text: "Owned 8+ automation products end to end, from discovery to post-launch support." },
      { id: "sg-time", text: "Cut average handling time 65% for healthcare operations teams." },
      { id: "sg-extract", text: "Built document extraction with NLP and computer vision for claims and records work." },
      { id: "sg-demos", text: "Built proof-of-concept demos for prospects that helped win 3 client contracts." },
      { id: "sg-lead", text: "Set the reusable bot architecture the org adopted as its standard, and mentored the junior developers using it." },
    ],
  },
  {
    id: "taskus",
    org: "TaskUs",
    role: "Automation developer",
    years: "2020 to 2022",
    place: "Indore, India",
    evidence: [
      { id: "tu-ship", text: "Shipped 20+ automations that removed 10,000+ hours a year of back-office work." },
      { id: "tu-crm", text: "Connected Salesforce and Oracle CRM to real-time alerts: deal signals in seconds instead of hours." },
      { id: "tu-discovery", text: "Ran discovery workshops with business stakeholders to agree scope and success metrics before building." },
      { id: "tu-speed", text: "Cut the build cycle 30% with shared components, specs and QA checks." },
    ],
  },
  {
    id: "vrbotz",
    org: "VRBotz",
    role: "Automation engineer",
    years: "2019 to 2020",
    place: "Bangalore, India",
    evidence: [
      { id: "vr-client", text: "Automated payroll, reconciliation and data validation for clients, cutting their processing time by half." },
      { id: "vr-uptime", text: "Kept deployed automations above 95% uptime and improved them from user feedback." },
    ],
  },
];

export const EDUCATION: Evidence = {
  id: "edu",
  text: "MS in Computer Science, Binghamton University (SUNY), with coursework in artificial intelligence and algorithms.",
};

export const PROCESS = [
  { step: "Sit with the people doing the work", detail: "Watch the process before writing a spec. The expensive step is rarely the one in the ticket." },
  { step: "Put a number on it", detail: "Hours, errors, dollars. If we can't measure it, we can't say we fixed it." },
  { step: "Ship the smallest useful version", detail: "Something real users touch within weeks, with checks that catch the cases AI gets wrong." },
  { step: "Hand it over properly", detail: "Docs, runbook, tests and training, so the team runs it without me." },
];

// ---- Fit check ---------------------------------------------------------------

export type Skill = {
  id: string;
  label: string;
  pattern: RegExp;
  evidence: string[];
};

export type Gap = { id: string; label: string; pattern: RegExp; note: string };

export const SKILLS: Skill[] = [
  { id: "python", label: "Python", pattern: /\bpython\b/i, evidence: ["inv-extract", "fa-parallel", "nyc-build", "tu-ship"] },
  { id: "llm", label: "LLM applications", pattern: /\bllms?\b|large language|generative ai|gen ?ai|\bgpt|claude|openai|anthropic|gemini|prompt/i, evidence: ["inv-extract", "inv-agent", "rag-cite", "fa-ground"] },
  { id: "agents", label: "AI agents and tool use", pattern: /\bagent(s|ic)?\b|tool (use|calling)|function calling|multi-agent|autonomous/i, evidence: ["inv-agent", "fa-parallel", "ops-mcp", "inv-guard"] },
  { id: "rag", label: "RAG and search", pattern: /\brag\b|retrieval|vector|embedding|semantic search|rerank|knowledge base/i, evidence: ["rag-quality", "rag-selfgrade", "rag-acl"] },
  { id: "orchestration", label: "Agent orchestration (LangGraph, MCP)", pattern: /langgraph|langchain|crewai|autogen|orchestrat|\bmcp\b|model context protocol|multi-agent|state machine/i, evidence: ["fa-parallel", "ops-mcp", "ops-recover"] },
  { id: "governance", label: "Access control and audit", pattern: /access control|\brbac\b|permission|audit|compliance|governance|soc ?2|\bsecurity\b/i, evidence: ["rag-acl", "ops-approve", "ops-audit"] },
  { id: "extraction", label: "Document AI and extraction", pattern: /\bocr\b|\bidp\b|extraction|unstructured|\bpdfs?\b|document (ai|processing|understanding)|computer vision/i, evidence: ["inv-extract", "sg-extract"] },
  { id: "evals", label: "Testing and evaluation", pattern: /\bevals?\b|evaluation|\btest(s|ing)?\b|\bqa\b|quality|reliab/i, evidence: ["rag-quality", "inv-tests", "ops-audit", "nyc-tests"] },
  { id: "safety", label: "Guardrails and AI safety", pattern: /guardrail|safety|prompt injection|responsible ai|hallucinat|trust(worthy)?\b|human[- ]in[- ]the[- ]loop/i, evidence: ["inv-guard", "ops-approve", "rag-acl", "fa-ground"] },
  { id: "customers", label: "Working directly with customers", pattern: /customer|client|stakeholder|forward[- ]deployed|\bfield\b|consult|user research|onsite|on-site/i, evidence: ["tu-discovery", "sg-demos", "vr-client"] },
  { id: "discovery", label: "Discovery and requirements", pattern: /discovery|requirements|scoping|\bscope\b|problem definition|translate business/i, evidence: ["tu-discovery", "sg-own"] },
  { id: "automation", label: "Workflow and process automation", pattern: /automat|\brpa\b|workflow|uipath|automation anywhere|business process|operations/i, evidence: ["tu-ship", "sg-savings", "vr-client"] },
  { id: "integrations", label: "APIs and integrations", pattern: /\bapis?\b|integrat|\brest\b|webhook|\bsdk/i, evidence: ["ops-mcp", "tu-crm", "inv-ship", "mm-lifecycle"] },
  { id: "crm", label: "CRM and go-to-market systems", pattern: /\bcrm\b|salesforce|hubspot|gohighlevel|revops|go-to-market|\bgtm\b|lifecycle|marketing automation/i, evidence: ["tu-crm", "mm-lifecycle", "mm-reactivation"] },
  { id: "deploy", label: "Cloud deployment", pattern: /\bcloud\b|\bgcp\b|\baws\b|azure|deploy|docker|container|production/i, evidence: ["nyc-build", "inv-ship", "ops-recover"] },
  { id: "web", label: "Full-stack web", pattern: /react|typescript|next\.?js|front-?end|full[- ]stack|javascript|fastapi|back-?end|web app/i, evidence: ["inv-ship", "rag-cite"] },
  { id: "data", label: "SQL and data", pattern: /\bsql\b|data (model|pipeline|analysis|engineering)|pandas|analytics|dashboard|visuali[sz]/i, evidence: ["fa-ground", "nyc-rules", "inv-ship"] },
  { id: "impact", label: "Measurable business impact", pattern: /\broi\b|impact|cost|savings|metrics|\bkpis?\b|business value|outcomes/i, evidence: ["sg-savings", "tu-ship", "sg-time"] },
  { id: "ownership", label: "End-to-end ownership", pattern: /end[- ]to[- ]end|ownership|\bown(s|ing)?\b|product (manage|owner|sense|thinking)|roadmap|autonomy/i, evidence: ["sg-own", "inv-handover"] },
  { id: "prototype", label: "Fast prototypes and demos", pattern: /prototyp|\bpocs?\b|proof of concept|\bdemos?\b|0 ?(to|-) ?1|zero to one|fast[- ]paced|startup|ambigu/i, evidence: ["sg-demos", "nyc-build"] },
  { id: "handover", label: "Documentation and enablement", pattern: /documentation|runbook|training|enablement|hand-?off|handover|onboard|technical writing/i, evidence: ["inv-handover", "sg-lead"] },
  { id: "lead", label: "Leadership and mentoring", pattern: /mentor|leadership|team lead|\blead (a|the)\b|coach/i, evidence: ["sg-lead", "sg-own"] },
  { id: "domain", label: "Healthcare or finance operations", pattern: /healthcare|health ?tech|finance|financial|fintech|accounts payable|insurance|claims|real estate/i, evidence: ["sg-time", "inv-extract", "fa-ground", "nyc-rules"] },
];

export const GAPS: Gap[] = [
  { id: "k8s", label: "Kubernetes", pattern: /kubernetes|\bk8s\b/i, note: "I deploy with Docker, Cloud Run and Render. I haven't run Kubernetes in production." },
  { id: "training", label: "Training or fine-tuning models", pattern: /fine-?tun|train(ing)? (models|llms)|pytorch|tensorflow|deep learning|\bml ops\b|mlops/i, note: "I build on hosted models. I haven't trained or fine-tuned models in production." },
  { id: "langs", label: "Go, Rust, Java or C++", pattern: /\bgolang\b|\brust\b|\bjava\b(?!script)|c\+\+|\bscala\b/i, note: "I work in Python and TypeScript day to day; the others only from coursework." },
  { id: "clearance", label: "Security clearance", pattern: /clearance|ts\/sci/i, note: "I don't hold a clearance." },
];

export const ROLES = [
  {
    id: "ai",
    label: "AI engineer",
    text:
      "AI Engineer. Build LLM applications and AI agents in Python with tool calling, RAG over company knowledge, and multi-agent orchestration with LangGraph. Structured document extraction, evaluation and testing, guardrails against prompt injection. Deploy to the cloud with Docker. Work with product on measurable impact.",
  },
  {
    id: "fde",
    label: "Forward deployed engineer",
    text:
      "Forward Deployed Engineer. Work directly with customers on discovery and requirements, integrate our AI platform with their systems through APIs, build prototypes and demos fast, deploy to production, write documentation and training, and own outcomes end to end.",
  },
  {
    id: "automation",
    label: "Automation or RevOps",
    text:
      "Automation Engineer. Automate business processes and workflows across our CRM (Salesforce, HubSpot) and internal tools, build integrations with APIs, measure ROI and cost savings, and partner with sales and operations stakeholders.",
  },
  {
    id: "solutions",
    label: "AI solutions or product",
    text:
      "AI Solutions Lead. Own AI products end to end: discovery with stakeholders, roadmap, prototypes and demos for customers, success metrics and business value, and go-to-market with sales.",
  },
];

export type FitResult = {
  matched: { skill: Skill; evidence: Evidence[] }[];
  gaps: Gap[];
  evidenceIds: Set<string>;
  notes: Map<string, string[]>;
};

export function allEvidence(): Map<string, Evidence> {
  const map = new Map<string, Evidence>();
  for (const w of WORK) w.evidence.forEach((e) => map.set(e.id, e));
  for (const j of JOBS) j.evidence.forEach((e) => map.set(e.id, e));
  map.set(EDUCATION.id, EDUCATION);
  return map;
}

export function checkFit(description: string): FitResult {
  const byId = allEvidence();
  const matched = SKILLS.filter((s) => s.pattern.test(description)).map((skill) => ({
    skill,
    evidence: skill.evidence.map((id) => byId.get(id)!).filter(Boolean),
  }));
  const gaps = GAPS.filter((g) => g.pattern.test(description));
  const notes = new Map<string, string[]>();
  for (const m of matched)
    for (const e of m.evidence) notes.set(e.id, [...(notes.get(e.id) ?? []), m.skill.label]);
  return { matched, gaps, evidenceIds: new Set(notes.keys()), notes };
}
