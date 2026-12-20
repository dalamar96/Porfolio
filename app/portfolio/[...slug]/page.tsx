import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const studies = [
  {
    "slug": "snapcritique",
    "title": "SnapCritique",
    "status": "Launched product",
    "category": "Multimodal AI · Product engineering",
    "summary": "AI-powered photography mentoring that converts a photo and camera metadata into a detailed, actionable assessment.",
    "problem": "Photographers can get generic praise or vague critiques, but learning requires specific observations, prioritization and useful next steps. The challenge was to turn a multimodal model into a repeatable educational product.",
    "role": "I built the application from analysis through the user experience: image upload, structured feedback, account flows, learning content and credit-based billing.",
    "flow": [
      "Photo & EXIF",
      "Multimodal model",
      "Structured assessment",
      "Learning experience"
    ],
    "decisions": [
      [
        "Structured results",
        "Represent composition, technique, creative strengths and improvements as structured fields, rather than treating every critique as an undifferentiated chat transcript."
      ],
      [
        "Context matters",
        "Combine the image with available camera metadata and user goals. An exposure setting can be intentional; it should be interpreted with the photograph."
      ],
      [
        "Product boundaries",
        "Authentication, private storage and server-side access control are part of the product, not features that the model should be responsible for."
      ]
    ],
    "evidence": "The platform and its analysis, learning and billing flows are implemented. No customer growth or model-accuracy metric is claimed here.",
    "next": "Evaluate consistency and usefulness on a curated set of photos, using actual photographer judgments rather than model scores alone.",
    "stack": [
      "Gemini",
      "Next.js",
      "TypeScript",
      "Supabase",
      "Stripe"
    ],
    "links": [
      {
        "label": "Visit the product",
        "url": "https://snapcritique.com"
      }
    ]
  },
  {
    "slug": "developer-ai-enablement",
    "title": "Developer AI Enablement",
    "status": "Working prototype",
    "category": "MCP · Engineering enablement",
    "summary": "A reusable tool and knowledge interface for coding assistants so developers can retrieve shared guidance rather than depend solely on generated answers.",
    "problem": "A coding assistant may know a framework generally but not the specific engineering patterns a team expects. Duplicating standards across every repository introduces drift and maintenance overhead.",
    "role": "I built an initial C# Model Context Protocol service with retrieval. The broader goal is to make shared engineering guidance available through a maintainable interface.",
    "flow": [
      "Coding assistant",
      "MCP service",
      "Knowledge retrieval",
      "Human-reviewed change"
    ],
    "decisions": [
      [
        "Centralize reusable knowledge",
        "Make shared engineering patterns discoverable through a service rather than copy them into every project."
      ],
      [
        "Separate model and tools",
        "The coding assistant can remain responsible for reasoning while the tool service retrieves relevant documentation and performs approved operations."
      ],
      [
        "Measure for developers",
        "A useful evaluation compares task completion, retrieved context, latency, code review effort and adherence to standards, not token count alone."
      ]
    ],
    "evidence": "An initial MCP service with a retrieval endpoint is working. This is a generalized architecture description; employer source code, internal infrastructure and data are not published.",
    "next": "Build a repeatable benchmark using original synthetic coding tasks and compare the assistant with and without retrieval support.",
    "stack": [
      "C#",
      ".NET",
      "MCP",
      "RAG"
    ],
    "links": []
  },
  {
    "slug": "workflow-automation",
    "title": "Intelligent Workflow Automation",
    "status": "Built platform foundation",
    "category": "Applied AI · Multi-tenant services",
    "summary": "A configurable automation foundation for business communications and AI-assisted inquiry handling.",
    "problem": "Small business workflows share common requirements, but separate hard-coded implementations add maintenance and operational complexity.",
    "role": "I designed the tenant model, inbound event handling, queue-based processing, duplicate protection and operational health checks.",
    "flow": [
      "Inbound event",
      "Tenant configuration",
      "Queued work",
      "Business action"
    ],
    "decisions": [
      [
        "Configuration over duplication",
        "Treat a tenant's settings as data rather than a separate software branch."
      ],
      [
        "Decouple response time",
        "Accept incoming events quickly and process longer work asynchronously."
      ],
      [
        "Plan for retries",
        "Use stable deduplication keys and operational checks so repeated deliveries do not create duplicate actions."
      ]
    ],
    "evidence": "The platform foundation and operational checks are implemented. Production adoption or AI performance is not quantified here.",
    "next": "Validate escalation behavior, retry recovery, usage boundaries and measurable workflow improvement on approved test cases.",
    "stack": [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis"
    ],
    "links": []
  },
  {
    "slug": "neurovault",
    "title": "NeuroVault",
    "status": "Open source",
    "category": "Local-first AI · Knowledge management",
    "summary": "A browser-based bookmark organizer with optional local-model tagging and scoring, graph exploration and portable exports.",
    "problem": "A growing collection of interesting links becomes difficult to retrieve. AI tagging can help, but requiring an online model or cloud account introduces a dependency users may not want.",
    "role": "I built the local browser application and designed AI-assisted enrichment as an optional capability, alongside ordinary editing and export.",
    "flow": [
      "Bookmark import",
      "Optional AI enrichment",
      "Explore & organize",
      "Portable export"
    ],
    "decisions": [
      [
        "Local-first by default",
        "Keep core bookmark data in browser storage and make the tool usable without a model endpoint."
      ],
      [
        "Graceful degradation",
        "If local inference is unavailable, preserve ordinary import and organization rather than failing the complete workflow."
      ],
      [
        "Portable data",
        "Support HTML and JSON exports and a Markdown-based organization option so users can take their information elsewhere."
      ]
    ],
    "evidence": "The public repository documents an offline-capable application, optional OpenAI-compatible local inference and multiple exploration views.",
    "next": "Compare suggested tags and scores with manually labeled bookmarks; evaluate redundant links and the usefulness of graph clusters.",
    "stack": [
      "JavaScript",
      "Local inference",
      "OpenAI-compatible API"
    ],
    "links": [
      {
        "label": "View open-source repository",
        "url": "https://github.com/dalamar96/NeuroVault"
      }
    ]
  },
  {
    "slug": "knowledge-chatbot",
    "title": "Persistent Knowledge Chatbot",
    "status": "Open-source prototype",
    "category": "Retrieval · Memory",
    "summary": "An early vector-backed conversation experiment that retrieves historical context instead of relying on a single chat session.",
    "problem": "Conversational context is valuable across sessions, but passing every previous exchange to a model does not scale.",
    "role": "I integrated conversation persistence and a vector knowledge base with language-model responses and an evolving user profile.",
    "flow": [
      "User message",
      "Relevant memory lookup",
      "Model response",
      "Knowledge update"
    ],
    "decisions": [
      [
        "Retrieval instead of replay",
        "Retrieve relevant historical context rather than appending a complete conversation history."
      ],
      [
        "Persistent state",
        "Separate conversation records and the knowledge base from the individual model request."
      ],
      [
        "Trust boundaries",
        "Treat retrieved context as potentially stale or incorrect. New versions should explicitly evaluate contradictions and irrelevant memories."
      ]
    ],
    "evidence": "The source is publicly available as an early Python prototype. It is not represented as a production memory service.",
    "next": "Test relevance, stale information, contradictory memories and context budgets with a controlled synthetic conversation set.",
    "stack": [
      "Python",
      "OpenAI API",
      "ChromaDB"
    ],
    "links": [
      {
        "label": "View open-source repository",
        "url": "https://github.com/dalamar96/ChromaDB_Chatbot_Public"
      }
    ]
  },
  {
    "slug": "mission-control",
    "title": "Mission Control",
    "status": "In development",
    "category": "Personal AI infrastructure · Local-first",
    "summary": "A personal operating system for capture, projects, knowledge and workflows built around user-owned data.",
    "problem": "Information and tasks get fragmented across unrelated applications. The aim is a shared local knowledge and workflow layer rather than another isolated chatbot.",
    "role": "I am building a modular personal operating system and experimenting with ways for specialized services to share context and tasks.",
    "flow": [
      "Capture",
      "Durable knowledge & tasks",
      "Specialized services",
      "Personal dashboard"
    ],
    "decisions": [
      [
        "Own the data",
        "The local data store remains authoritative, enabling portable retrieval and future model changes."
      ],
      [
        "Modular services",
        "Keep the interfaces between capture, knowledge, tasks and automation explicit to avoid coupling every feature to a particular model."
      ],
      [
        "Start with reliability",
        "A useful capture-to-task flow should survive failures and restarts before a large collection of agents is added."
      ]
    ],
    "evidence": "The personal system is under development; expanded multi-agent coordination is a direction, not a completed feature.",
    "next": "Demonstrate a reliable capture-to-task workflow with durable state, error recovery and useful project context.",
    "stack": [
      "Python",
      "MongoDB",
      "FAISS",
      "Next.js"
    ],
    "links": []
  },
  {
    "slug": "retrieval-evaluation",
    "title": "Retrieval Evaluation Lab",
    "status": "Active research & design",
    "category": "LLM evaluation · Retrieval quality",
    "summary": "A visual, measurable framework for comparing retrieval and reranking instead of trusting the first answer a model generates.",
    "problem": "Improving rank ordering is not the same thing as retrieving the right documents. If the initial candidate set misses an important source, a reranker cannot recover it.",
    "role": "I designed a comparative evaluation workbench. A separate original browser experiment demonstrates the evaluation contract with synthetic data, no API keys or external AI calls.",
    "flow": [
      "Labeled query",
      "Retrieve candidate IDs",
      "Rerank same IDs",
      "Compare quality metrics"
    ],
    "decisions": [
      [
        "Same candidate set",
        "Keep the before/after document IDs identical. Measure recall independently of position-based quality."
      ],
      [
        "Don't confuse metrics",
        "Cosine similarity and reranking scores are different signals. Use explicit metric definitions and labels rather than comparing raw score magnitudes."
      ],
      [
        "Make failure visible",
        "Include a no-match query and misleading near-matches. Show degraded results alongside improved ones."
      ]
    ],
    "evidence": "In the small synthetic demo, server-side pagination moves the first relevant result from rank 2 to rank 1 at a five-document limit. Another scenario gets worse after reranking. Thirteen deterministic checks passed; this is not a neural-model benchmark.",
    "next": "Extend the evaluation contract to embedding models and rerankers on synthetic or approved corpora, measuring recall, ranking quality and latency.",
    "stack": [
      "C# (workbench design)",
      "Embeddings",
      "Vector search",
      "JavaScript demo"
    ],
    "links": [
      {
        "label": "Try the local browser experiment",
        "url": "/labs/retrieval.html"
      },
      {
        "label": "View the demo source",
        "url": "https://github.com/dalamar96/Porfolio/blob/ai-portfolio-case-studies/public/labs/retrieval.html"
      }
    ]
  },
  {
    "slug": "forge",
    "title": "FORGE",
    "status": "Design & prototyping",
    "category": "Multi-agent systems · Experimentation",
    "summary": "An experimental innovation lab architecture to coordinate research, prototyping, evaluation and iteration through specialized agents.",
    "problem": "Generating many ideas is easier than identifying which ones are valuable, verifying claims and carrying evidence through to a useful experiment.",
    "role": "I am defining the orchestration, task contracts, durable knowledge and approval boundaries for an experimental multi-agent system.",
    "flow": [
      "Discovery",
      "Research & hypotheses",
      "Prototype & test",
      "Decision & iteration"
    ],
    "decisions": [
      [
        "Evidence first",
        "Require agents to return artifacts and explicit hypotheses rather than merely signal completion."
      ],
      [
        "Bounded autonomy",
        "Set clear permission boundaries and human review for consequential external actions."
      ],
      [
        "Compound learning",
        "Persist outcomes and failed experiments alongside promising findings so future runs can build on the evidence."
      ]
    ],
    "evidence": "Architecture and prototype work are underway. A fully autonomous innovation lab is not claimed to be operational.",
    "next": "Validate one complete discovery-to-experiment loop before introducing more agents or more autonomy.",
    "stack": [
      "Python",
      "Agent orchestration",
      "Local LLMs"
    ],
    "links": []
  },
  {
    "slug": "local-ai-memory",
    "title": "Local-First AI Memory System",
    "status": "In development · capture working",
    "category": "Wearable AI · Privacy-first architecture",
    "summary": "A personal audio capture and memory system inspired by wearable assistants, designed to use my own hardware and AI instead of a vendor's servers.",
    "problem": "Wearable AI assistants often depend on vendor-controlled storage and processing. I want a useful personal memory system with local ownership of audio, local transcription and local intelligence.",
    "role": "I have built a Pixel Watch capture app and a C# dashboard/service that receives and stores audio. The next milestone is local on-demand transcription.",
    "flow": [
      "Pixel Watch audio segments",
      "Own storage & C# service",
      "On-demand transcription (planned)",
      "Local searchable memory (planned)"
    ],
    "decisions": [
      [
        "Local ownership",
        "Keep the audio and future AI processing under my control. The design avoids reliance on the wearable vendor's AI or storage servers."
      ],
      [
        "Batch processing on demand",
        "The planned transcription worker starts when requested from the dashboard, loads the local model once, processes pending segments, then exits. It does not need to run continuously."
      ],
      [
        "Visibility and privacy",
        "A future processing-time estimate should help decide how much audio to transcribe. Consent, user-controlled capture, deletion and retention are important design considerations."
      ]
    ],
    "evidence": "The watch application and dashboard/service are in place and can store captured audio. Automated transcription, summaries and retrieval are next steps; they are not presented as working features.",
    "next": "Process a batch of queued synthetic or consensual audio through a local transcription worker, verify the transcript output and estimate runtime from actual processing durations.",
    "stack": [
      "Pixel Watch",
      "C#/.NET",
      "Local audio storage",
      "Python (planned)",
      "Local speech-to-text (planned)"
    ],
    "links": []
  }
];
const journal = [
  {
  "slug": "slow-down-frontier-ai-not-business-adoption",
  "date": "2026-12-20",
  "title": "Slow Down Frontier AI, Not Business Adoption",
  "tag": "Perspective · AI strategy",
  "intro": "I believe we can take the risks of advancing artificial intelligence seriously without asking businesses to put their own progress on hold. Developing the next generation of foundation models and applying the capabilities already available to us are two different problems, and they deserve two different strategies.",
  "body": [
    "Much of the public discussion about AI treats technological progress as one continuous race. When people call for slowing AI development, that can mean anything from pausing the training of increasingly capable foundation models to discouraging ordinary companies from automating everyday work. Those are not the same decision. A company using today's model to improve document search is doing something fundamentally different from a research laboratory attempting to build a substantially more powerful general-purpose model."
  ],
  "sections": [
    {
      "heading": "1. Frontier research should earn the right to move faster",
      "paragraphs": [
        "There is a reasonable argument for slowing down certain types of frontier-model research, particularly when new capabilities are arriving faster than our ability to understand, evaluate and contain their risks. A sufficiently capable model can be used in many different contexts, including ones its developers never anticipated. Improving autonomous reasoning, tool use and the ability to act independently may amplify the consequences of mistakes as well as the benefits.",
        "I don't think the answer is to stop researching AI altogether. We should keep investing in evaluation, security, interpretability, reliability and safeguards that help determine whether a more capable system is ready to be deployed. When a new model introduces meaningful new risks, it is reasonable to require stronger evidence before proceeding. The pace of research should be constrained by what we can demonstrate about the system, not simply by what our competitors are doing."
      ]
    },
    {
      "heading": "2. The geopolitical reality complicates any unilateral pause",
      "paragraphs": [
        "The difficult part is that we are not developing AI in isolation. Nations have different legal systems, security priorities, economic incentives and approaches to regulation. A restriction adopted in the United States does not automatically become an equivalent restriction in another jurisdiction. Companies operating internationally may still have obligations in the markets where they operate, but we cannot assume that every country or research organization will follow the same standards at the same pace.",
        "This isn't an argument that other nations have no safety standards or that we should abandon ours. The 2026 International AI Safety Report discusses both efforts toward common approaches and the challenges created by uneven governance and regulatory differences across borders. [1] My concern is that a unilateral slowdown, without credible international coordination, could change who develops the next generation of capabilities rather than reliably reducing the underlying risk.",
        "We should pursue cooperation around the risks that cross national boundaries, including shared evaluation practices and incident reporting, while continuing to develop the ability to understand and defend against emerging capabilities. Maintaining technical competence and maintaining responsible standards should reinforce one another; we shouldn't have to choose between them."
      ]
    },
    {
      "heading": "3. Businesses are competing in a different race",
      "paragraphs": [
        "Most businesses are not training frontier foundation models. They are trying to solve practical problems with capabilities that already exist: searching internal documentation, extracting information from records, generating test cases, assisting customer support and automating repetitive workflows. None of those activities requires waiting for artificial general intelligence or the next major foundation-model release.",
        "If two competing businesses have access to the same tools, the one that learns how to apply them effectively may be able to deliver faster, operate at a lower cost or provide a better customer experience. Those advantages can compound as its people learn which workflows benefit from AI, which applications are reliable and how to integrate the technology into existing systems. A company that waits for the entire AI industry to settle could lose more than access to a model. It could lose years of organizational learning.",
        "There is a danger on the other side, too. Adopting AI because everyone else is doing it can waste money, expose confidential information and create unreliable business processes. Access to a model is not a competitive advantage by itself. The advantage comes from understanding the business problem, the data, the workflow and how to evaluate whether the technology actually improves the result."
      ]
    },
    {
      "heading": "4. Move forward, but with engineering discipline",
      "paragraphs": [
        "I would encourage businesses to start with a bounded, measurable workflow instead of trying to transform the entire organization overnight. Establish a baseline for the time and quality of the current process, select an existing model appropriate to the task, protect the data, and test the result against representative examples. Keep people accountable for decisions that have meaningful consequences.",
        "Make evaluation and oversight part of the application itself: limit what tools an AI agent can use, validate structured outputs, track failures and make changes reversible. NIST's voluntary AI Risk Management Framework and its generative AI profile offer useful starting points for this kind of risk management. [2] The right level of oversight depends on the use case; suggesting a code comment is not equivalent to controlling a financial transaction or making a decision about a person's employment.",
        "Where privacy, security or operating costs make it practical, local inference is also worth considering. It can give a business more control over where information is processed. It does not remove the need for security, testing or governance, but it is another way to design an application around the organization's actual requirements rather than defaulting to a particular provider."
      ]
    },
    {
      "heading": "The bottom line",
      "paragraphs": [
        "I see no contradiction between advocating caution at the frontier and encouraging responsible AI adoption throughout the economy. Let's be deliberate about creating more powerful models, especially when the consequences of those capabilities are uncertain. At the same time, let's become better at using the tools we already have. Slowing the rate of frontier research need not mean slowing the rate at which businesses learn, build and improve.",
        "The companies that stand out will not necessarily be the ones with access to the most advanced model. They will be the ones that know how to turn available capabilities into dependable solutions that deliver measurable value. That is the opportunity I believe engineers and business leaders should be focused on today."
      ]
    }
  ],
  "sources": [
    {
      "id": 1,
      "label": "International AI Safety Report 2026 — risk management and international coordination",
      "url": "https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026"
    },
    {
      "id": 2,
      "label": "NIST — Artificial Intelligence Risk Management Framework and Generative AI Profile",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    }
  ]
},
  {
    "slug": "local-first-wearable-memory",
    "date": "2026-12-20",
    "title": "Building a wearable AI memory system without vendor AI",
    "tag": "In development",
    "intro": "I have been working on a personal alternative to cloud-dependent wearable AI memory systems. The watch app and local dashboard/service already store captured audio. The next milestone is transcription, not another always-running cloud dependency.",
    "body": [
      "I want the watch to capture audio and let my own system control what happens next. The service and dashboard form the local processing and storage boundary.",
      "For the next milestone, the dashboard will start a local transcription worker on demand. It should load its model once per run, process the pending audio segments, and exit when finished.",
      "As I collect timings from real processing runs, I can estimate the time required for a batch before starting it. Later, I can add searchable memory and local summaries while preserving control of what is retained."
    ]
  },
  {
    "slug": "reranking-needs-evaluation",
    "date": "2026-12-20",
    "title": "Reranking is not automatically an improvement",
    "tag": "Experiment",
    "intro": "A small synthetic retrieval experiment shows why measuring rank quality matters more than assuming a second ranking stage makes results better.",
    "body": [
      "The browser experiment compares a TF-IDF cosine shortlist against an explainable title-and-coverage reranker using the same candidate IDs. It uses manually labeled synthetic examples, not company documents or neural models.",
      "In the paging example, the first relevant document improves from rank 2 to rank 1. In the retry example, nDCG actually falls. The no-match example yields no candidates and no applicable relevance metrics.",
      "I want evaluation systems to surface both outcomes. The next step is to apply the same evaluation contract to real embeddings and reranking models with an approved dataset."
    ]
  },
  {
    "slug": "engineering-portfolio",
    "date": "2026-12-20",
    "title": "Turning a portfolio into an engineering record",
    "tag": "Portfolio milestone",
    "intro": "The site is evolving from a general web development portfolio to a record of applied AI, software architecture and engineering leadership.",
    "body": [
      "I am organizing the projects by actual stage: launched products, source available experiments, working prototypes and ongoing research. I want the work and decisions to be visible without overstating the results.",
      "Dedicated case studies explain the problem, the architecture, tradeoffs, evidence and next experiment. This journal will capture shorter milestones as projects progress.",
      "I will keep internal work details private and use self-contained synthetic experiments when I want to demonstrate techniques publicly."
    ]
  }
];

type RouteParams = { slug: string[] };
const panel = "rounded-2xl border border-white/10 bg-slate-900/70 p-6 sm:p-8";
const eyebrow = "text-xs font-semibold uppercase tracking-[0.17em] text-cyan-300";

export function generateStaticParams(): RouteParams[] {
  return [
    {slug:["case-studies"]}, {slug:["journal"]},
    ...studies.map(study => ({slug:["case-studies",study.slug]})),
    ...journal.map(entry => ({slug:["journal",entry.slug]})),
  ];
}

export function generateMetadata({params}:{params:RouteParams}): Metadata {
  const [section, item] = params.slug;
  const entry = section === "case-studies" ? studies.find(s=>s.slug===item) : journal.find(j=>j.slug===item);
  const title = entry?.title || (section === "case-studies" ? "AI Case Studies" : "Engineering Journal");
  return {title: title + " | Chad Naujoks", description: entry && ("summary" in entry ? entry.summary : entry.intro) || "Engineering case studies and project notes from Chad Naujoks."};
}

function Header() {
  return <header className="border-b border-white/10 bg-black-100/80">
    <nav className="mx-auto max-w-6xl px-5 sm:px-10 py-5 flex flex-wrap items-center justify-between gap-4" aria-label="Portfolio navigation">
      <Link href="/" className="font-semibold text-lg text-white">Chad Naujoks</Link>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white-100">
        <Link href="/" className="hover:text-purple">Home</Link>
        <Link href="/portfolio/case-studies" className="hover:text-purple">Case studies</Link>
        <Link href="/portfolio/journal" className="hover:text-purple">Engineering journal</Link>
        <Link href="/#contact" className="hover:text-purple">Contact</Link>
      </div>
    </nav>
  </header>;
}
function Shell({children}:{children:React.ReactNode}) {
  return <main className="min-h-screen text-white" style={{background:"radial-gradient(ellipse at 15% 0%,#241848,transparent 44rem), radial-gradient(ellipse at 85% 12%,#10283e,transparent 34rem), #070817"}}>
    <Header />
    <div className="mx-auto max-w-6xl px-5 sm:px-10 py-12 sm:py-20">{children}</div>
    <footer className="mx-auto max-w-6xl px-5 sm:px-10 py-8 border-t border-white/10 text-xs text-white-100">© {new Date().getFullYear()} Chad Naujoks · <Link href="/" className="text-purple hover:underline">Back to portfolio</Link></footer>
  </main>;
}
function DateLabel({date}:{date:string}) {
  return <time dateTime={date}>{new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",year:"numeric",timeZone:"UTC"}).format(new Date(date+"T12:00:00Z"))}</time>;
}

export default function PortfolioPage({params}:{params:RouteParams}) {
  const [section,item] = params.slug;
  if(params.slug.length > 2 || !["case-studies","journal"].includes(section)) notFound();
  if(section==="case-studies" && !item) return <Shell>
    <p className={eyebrow}>Selected engineering work</p>
    <h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight">AI <span className="text-purple">case studies</span></h1>
    <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white-100">How I approach real problems, choose architectures, validate systems and decide what to build next. The stages distinguish delivered products from research and in-development work.</p>
    <div className="mt-10 grid gap-5 md:grid-cols-2">
      {studies.map((study,index)=><Link href={"/portfolio/case-studies/"+study.slug} key={study.slug} className={panel+" group block transition hover:border-cyan-300/60 hover:-translate-y-1 motion-reduce:transform-none focus-visible:outline focus-visible:outline-cyan-300"}>
        <div className="flex justify-between items-start gap-3"><p className="font-mono text-xs text-cyan-300">CASE / {String(index+1).padStart(2,"0")}</p><span className="text-xs text-purple border border-purple/40 rounded-full px-3 py-1">{study.status}</span></div>
        <p className="mt-5 text-xs uppercase tracking-wider text-white-100">{study.category}</p><h2 className="mt-2 text-2xl font-semibold group-hover:text-cyan-300">{study.title}</h2><p className="mt-3 text-white-100 leading-relaxed">{study.summary}</p><p className="mt-5 text-sm font-semibold text-cyan-300">Read the case study →</p>
      </Link>)}
    </div>
  </Shell>;
  if(section==="case-studies") {
    const study=studies.find(s=>s.slug===item); if(!study) notFound();
    return <Shell>
      <Link href="/portfolio/case-studies" className="text-sm font-semibold text-cyan-300 hover:underline">← All case studies</Link>
      <p className={eyebrow+" mt-8"}>{study.category}</p><h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight">{study.title}</h1>
      <span className="mt-5 inline-block text-xs text-purple border border-purple/40 rounded-full px-3 py-1">{study.status}</span>
      <p className="mt-5 max-w-4xl text-lg leading-relaxed text-white-100">{study.summary}</p>
      <div className="mt-6 flex flex-wrap gap-2">{study.stack.map(tech=><span key={tech} className="rounded-md border border-white/10 bg-black-100/60 px-3 py-1 text-xs text-white-100">{tech}</span>)}</div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <section className={panel}><p className={eyebrow}>01 · Motivation</p><h2 className="mt-3 text-2xl font-semibold">The problem</h2><p className="mt-3 leading-relaxed text-white-100">{study.problem}</p></section>
        <section className={panel}><p className={eyebrow}>02 · Responsibility</p><h2 className="mt-3 text-2xl font-semibold">My contribution</h2><p className="mt-3 leading-relaxed text-white-100">{study.role}</p></section>
      </div>
      <section className={panel+" mt-5"}>
        <p className={eyebrow}>03 · Architecture</p><h2 className="mt-3 text-2xl font-semibold">System flow</h2><p className="mt-2 text-sm text-white-100">Simplified conceptual diagram; planned elements are labeled where applicable.</p>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="System flow">
          {study.flow.map((step,i)=><li key={step} className="relative flex flex-col justify-center min-h-28 rounded-xl border border-cyan-300/25 bg-black-100/70 px-4 py-4"><span className="font-mono text-xs text-cyan-300">STEP {i+1}</span><span className="mt-2 font-semibold">{step}</span>{i!==study.flow.length-1&&<span aria-hidden="true" className="hidden lg:block absolute -right-3 z-10 text-cyan-300">→</span>}</li>)}
        </ol>
      </section>
      <section className="mt-12"><p className={eyebrow}>04 · Tradeoffs</p><h2 className="mt-3 text-3xl font-bold">Technical decisions</h2><div className="mt-5 grid gap-5 md:grid-cols-3">{study.decisions.map(([heading,body])=><article key={heading} className={panel}><h3 className="text-lg font-semibold text-purple">{heading}</h3><p className="mt-3 text-white-100 leading-relaxed">{body}</p></article>)}</div></section>
      <section className="mt-10 grid gap-5 md:grid-cols-2">
        <article className={panel}><p className={eyebrow}>05 · Evidence</p><h2 className="mt-3 text-2xl font-semibold">Where it stands</h2><p className="mt-3 leading-relaxed text-white-100">{study.evidence}</p></article>
        <article className={panel}><p className={eyebrow}>06 · Iteration</p><h2 className="mt-3 text-2xl font-semibold">Next milestone</h2><p className="mt-3 leading-relaxed text-white-100">{study.next}</p></article>
      </section>
      {study.links.length>0 && <div className="mt-8 flex flex-wrap gap-3">{study.links.map(link=>link.url.startsWith("/")?<Link key={link.url} href={link.url} className="rounded-lg border border-cyan-300/40 bg-cyan-300/10 px-5 py-3 font-semibold text-cyan-300 hover:bg-cyan-300/20">{link.label} →</Link>:<a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="rounded-lg border border-cyan-300/40 bg-cyan-300/10 px-5 py-3 font-semibold text-cyan-300 hover:bg-cyan-300/20">{link.label} ↗</a>)}</div>}
      <div className="mt-12 text-sm text-white-100"><Link href="/portfolio/case-studies" className="text-purple hover:underline">← Explore all projects</Link> · <Link href="/portfolio/journal" className="text-purple hover:underline">Read my engineering journal</Link></div>
    </Shell>;
  }
  if(section==="journal"&&!item) return <Shell>
    <p className={eyebrow}>Ongoing work & experiments</p><h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight">Engineering <span className="text-purple">journal</span></h1>
    <p className="mt-4 max-w-3xl text-lg text-white-100 leading-relaxed">Notes from the projects I&apos;m building, the experiments I&apos;m running and the lessons I&apos;m learning. A record of progress, not a list of announcements.</p>
    <div className="mt-10 space-y-5">{journal.map(entry=><Link key={entry.slug} href={"/portfolio/journal/"+entry.slug} className={panel+" block transition hover:border-cyan-300/60 focus-visible:outline focus-visible:outline-cyan-300"}><div className="flex flex-wrap gap-3 items-center text-xs text-white-100"><DateLabel date={entry.date}/><span className="rounded-full border border-purple/40 px-3 py-1 text-purple">{entry.tag}</span></div><h2 className="mt-4 text-2xl font-semibold">{entry.title}</h2><p className="mt-3 max-w-4xl text-white-100 leading-relaxed">{entry.intro}</p><p className="mt-4 text-sm text-cyan-300 font-semibold">Read entry →</p></Link>)}</div>
  </Shell>;
  const entry=journal.find(j=>j.slug===item);if(!entry) notFound();
  return <Shell><article className="max-w-3xl"><Link href="/portfolio/journal" className="text-sm text-cyan-300 hover:underline">← Back to journal</Link><p className={eyebrow+" mt-8"}><DateLabel date={entry.date}/> · {entry.tag}</p><h1 className="mt-4 text-4xl sm:text-5xl leading-tight font-bold tracking-tight">{entry.title}</h1><p className="mt-5 text-xl leading-relaxed text-white-100">{entry.intro}</p><div className="mt-8 border-t border-white/10 pt-4 space-y-6">{entry.body.map((paragraph,i)=><p key={i} className="text-base sm:text-lg leading-relaxed text-white-100">{paragraph}</p>)}
      {entry.sections?.map(section=><section className="space-y-5 pt-6" key={section.heading}><h2 className="text-2xl sm:text-3xl font-bold text-white">{section.heading}</h2>{section.paragraphs.map((paragraph,i)=><p key={i} className="text-base sm:text-lg leading-relaxed text-white-100">{paragraph.split(/(\[\d+\])/g).map((part,j)=>{const match=part.match(/^\[(\d+)\]$/);return match?<a key={j} href={"#source-"+match[1]} className="font-semibold text-cyan-300 hover:underline">{part}</a>:part;})}</p>)}</section>)}
      {entry.sources && <section className="pt-8 border-t border-white/10"><h2 className="text-xl font-semibold text-white">Further reading</h2><ol className="mt-4 space-y-3">{entry.sources.map(source=><li key={source.id} id={"source-"+source.id} className="text-sm text-white-100"><span className="text-cyan-300 font-mono">[{source.id}] </span><a href={source.url} target="_blank" rel="noreferrer" className="text-purple hover:underline">{source.label} ↗</a></li>)}</ol></section>}
      </div><div className="mt-10"><Link href="/portfolio/case-studies" className="text-purple hover:underline">See related case studies →</Link></div></article></Shell>;
}
