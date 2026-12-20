import type { Metadata } from "next";
import Link from "next/link";
import Clients from "@/components/home/Clients";
import { workExperience } from "@/data";
import { EffectCard, ProjectVisual, SystemVisual } from "@/components/home/PortfolioEffects";

const portfolioStyles = "\n.ai-portfolio {\n  background: radial-gradient(ellipse at 15% 2%, rgba(76,29,149,.23), transparent 34rem), radial-gradient(ellipse at 85% 14%, rgba(8,145,178,.13), transparent 40rem), #070817;\n}\n.ai-portfolio .portfolio-nav { position: relative; background: rgba(7,8,23,.65); backdrop-filter: blur(20px); }\n.ai-portfolio .portfolio-nav a { transition: color 160ms ease; }\n.ai-portfolio .portfolio-hero { isolation: isolate; }\n.ai-portfolio .portfolio-hero::before {\n  content:\"\"; position:absolute; pointer-events:none; inset: -1px -12px 0; z-index:-1; opacity:.25;\n  background-image: linear-gradient(rgba(103,232,249,.14) 1px,transparent 1px), linear-gradient(90deg,rgba(103,232,249,.14) 1px,transparent 1px);\n  background-size: 42px 42px; mask-image: radial-gradient(ellipse at 74% 45%, #000 0%, transparent 72%);\n}\n.ai-portfolio .portfolio-name { display:inline-flex; align-items:center; gap:.5rem; }\n.ai-portfolio .portfolio-name::before { content:\"\"; width:12px;height:12px; background:linear-gradient(145deg,#67e8f9,#a78bfa); transform:rotate(45deg); border-radius:3px; box-shadow:0 0 14px #67e8f977; }\n.ai-portfolio .portfolio-gradient-title { color:#a5f3fc; background:linear-gradient(100deg,#67e8f9 5%,#a78bfa 48%,#f0abfc 85%,#67e8f9 100%); background-size:220% auto; background-clip:text; -webkit-background-clip:text; -webkit-text-fill-color:transparent; animation:portfolio-gradient 9s ease-in-out infinite alternate; }\n@keyframes portfolio-gradient { to { background-position: 100% center; } }\n.ai-portfolio .portfolio-panel { position:relative; background:linear-gradient(145deg,rgba(22,23,52,.92),rgba(10,15,32,.94)); box-shadow:0 8px 30px rgba(0,0,0,.15); transition:border-color .2s,box-shadow .2s; }\n.ai-portfolio .portfolio-panel:hover { border-color:#a78bfa66; box-shadow:0 14px 45px rgba(76,29,149,.12); }\n.ai-portfolio .portfolio-hero-panel { border-color:#67e8f935; box-shadow: 0 0 40px rgba(8,145,178,.10), 0 25px 80px #0005; }\n.ai-portfolio .portfolio-system-visual { margin:1.25rem 0; border:1px solid #67e8f930; border-radius:12px; padding:12px 14px 10px; background:radial-gradient(ellipse at center,#27205c88,transparent 75%),repeating-linear-gradient(0deg,transparent 0 23px,#67e8f909 23px 24px),#090b1c; }\n.ai-portfolio .portfolio-signal { animation:portfolio-flow 4s linear infinite; }\n.ai-portfolio .portfolio-orbit { transform-origin:180px 80px; animation:portfolio-orbit 4s ease-in-out infinite; }\n.ai-portfolio .portfolio-node { animation:portfolio-node 3.2s ease-in-out infinite; }\n@keyframes portfolio-flow { to { stroke-dashoffset:-72; } }\n@keyframes portfolio-orbit { 0%,100% { transform:scale(.92); opacity:.4; } 50% {transform:scale(1.08);opacity:.9;} }\n@keyframes portfolio-node { 0%,100% { opacity:.65; } 50% { opacity:1; } }\n.ai-portfolio .portfolio-cta { background:linear-gradient(115deg,#67e8f9,#a78bfa); box-shadow:0 0 28px #67e8f922; transition:transform .2s,box-shadow .2s; }\n.ai-portfolio .portfolio-cta:hover { transform:translateY(-2px);box-shadow:0 0 36px #a78bfa66; }\n.ai-portfolio .portfolio-effect-card { --mx:50%; --my:35%; --rx:0deg; --ry:0deg; min-width:0; perspective:1100px; position:relative; }\n.ai-portfolio .portfolio-effect-surface { min-height:100%; height:100%; position:relative; display:flex; flex-direction:column; isolation:isolate; overflow:hidden; padding:1.5rem; border-radius:20px; border:1px solid #ffffff18; background:linear-gradient(145deg,#10142c 0%,#0a0d20 95%); box-shadow:0 10px 35px #0004; transition:transform 180ms ease-out,border-color 200ms ease,box-shadow 200ms ease; }\n.ai-portfolio .portfolio-effect-surface > :not(.portfolio-spotlight) { position:relative; z-index:1; }\n.ai-portfolio .portfolio-spotlight { position:absolute; inset:0; border-radius:inherit; pointer-events:none; background:radial-gradient(450px circle at var(--mx) var(--my),color-mix(in srgb,var(--accent) 22%,transparent),transparent 70%); opacity:.25; transition:opacity 180ms ease; z-index:0; }\n.ai-portfolio .portfolio-effect-surface::after { content:\"\"; position:absolute; inset:0; padding:1px; border-radius:inherit; background:radial-gradient(250px circle at var(--mx) var(--my),var(--accent),transparent 80%); mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0); mask-composite:exclude; pointer-events:none; opacity:0; transition:opacity 200ms; z-index:2; }\n.ai-portfolio .portfolio-effect-card:focus-within .portfolio-effect-surface { border-color:var(--accent); }\n.ai-portfolio .portfolio-effect-card:focus-within .portfolio-spotlight { opacity:.7; }\n.ai-portfolio .portfolio-project-visual { min-height:124px; overflow:hidden; position:relative; margin-bottom:1.25rem; display:flex; justify-content:center; align-items:center; border:1px solid color-mix(in srgb,currentColor 23%,transparent); border-radius:12px; background:radial-gradient(ellipse at 60% 50%,color-mix(in srgb,currentColor 10%,transparent),transparent 75%), repeating-linear-gradient(90deg,transparent 0 19px,#ffffff07 19px 20px), repeating-linear-gradient(0deg,transparent 0 19px,#ffffff07 19px 20px),#090c1f; }\n.ai-portfolio .portfolio-project-art { width: min(52%,190px); min-width:110px; height:auto; margin:18px 0 9px; filter:drop-shadow(0px 0px 6px currentColor); transition:transform 350ms ease,filter 350ms ease; }\n.ai-portfolio .portfolio-project-index { position:absolute; top:10px; left:11px; font-family:monospace; font-size:10px; letter-spacing:.09em; opacity:.9; }\n.ai-portfolio .portfolio-corner { position:absolute; right:12px; bottom:7px; font-family:monospace; font-size:17px; opacity:.7; }\n.ai-portfolio .portfolio-category { color:var(--accent); }\n.ai-portfolio .portfolio-status { color:var(--accent); background:color-mix(in srgb,var(--accent) 9%,transparent); border:1px solid color-mix(in srgb,var(--accent) 40%,transparent); }\n.ai-portfolio .portfolio-contribution { border-color:var(--accent); }\n.ai-portfolio .portfolio-project-link { color:var(--accent); }\n.ai-portfolio .portfolio-tech { background:color-mix(in srgb,var(--accent) 5%,transparent); transition:background .2s,border-color .2s; }\n.ai-portfolio .portfolio-effect-card:hover .portfolio-tech { border-color:color-mix(in srgb,var(--accent) 25%,transparent); }\n.ai-portfolio .portfolio-section-label::before { content:\"\"; display:inline-block; vertical-align:middle; margin-right:.75rem; width:18px; height:2px; background:#67e8f9; box-shadow:0 0 9px #67e8f9; }\n.ai-portfolio .portfolio-timeline { border-left:2px solid #67e8f955; }\n.ai-portfolio a:focus-visible { outline:2px solid #67e8f9; outline-offset:5px; border-radius:4px; }\n@media (min-width:640px) { .ai-portfolio .portfolio-effect-surface { padding:2rem; } }\n@media (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) {\n  .ai-portfolio .portfolio-effect-card:hover .portfolio-effect-surface { transform:rotateX(var(--rx)) rotateY(var(--ry)) translateY(-4px); border-color:color-mix(in srgb,var(--accent) 70%,transparent); box-shadow:0 18px 45px color-mix(in srgb,var(--accent) 14%,#0008); }\n  .ai-portfolio .portfolio-effect-card:hover .portfolio-spotlight { opacity:1; }\n  .ai-portfolio .portfolio-effect-card:hover .portfolio-effect-surface::after { opacity:1; }\n  .ai-portfolio .portfolio-effect-card:hover .portfolio-project-art { transform:scale(1.075); filter:drop-shadow(0px 0px 9px currentColor); }\n}\n@media (prefers-reduced-motion:reduce) {\n  .ai-portfolio *, .ai-portfolio *::before, .ai-portfolio *::after { animation:none !important; transition:none !important; scroll-behavior:auto !important; }\n  .ai-portfolio .portfolio-cta:hover { transform:none; }\n}\n";

export const metadata: Metadata = {
  title: "Chad Naujoks | Lead Software Engineer & Applied AI",
  description:
    "Chad Naujoks — engineering leadership, applied AI, retrieval systems, local inference, and intelligent automation. Selected projects and ongoing research.",
};

const projects = [
  {
    title: "SnapCritique",
    status: "Launched product",
    category: "Multimodal AI",
    summary:
      "A photography mentoring platform that turns an image and camera metadata into structured critique, prioritized improvements, and practical learning exercises.",
    contribution:
      "Built the end-to-end application: image analysis, structured feedback, authentication, learning workflows, and credit-based billing.",
    stack: ["Gemini", "Next.js", "TypeScript", "Supabase"],
    link: "https://snapcritique.com",
    linkLabel: "Explore product",
  },
  {
    title: "Developer AI Enablement",
    status: "Working prototype",
    category: "Agent tooling",
    summary:
      "Exploring how coding assistants can use shared engineering knowledge instead of relying solely on model-generated answers.",
    contribution:
      "Built an initial C# Model Context Protocol (MCP) service with a retrieval endpoint. The focus is reusable tools, consistent standards, and human-reviewed changes.",
    stack: ["C#", ".NET", "MCP", "RAG"],
  },
  {
    title: "Intelligent Workflow Automation",
    status: "Built platform foundation",
    category: "Applied AI & automation",
    summary:
      "A configurable, multi-tenant foundation for business communications and workflow automation, designed to support AI-assisted inquiry handling.",
    contribution:
      "Designed the tenant model, webhook and background-job architecture, duplicate-send protection, and operational health checks.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis"],
  },
  {
    title: "NeuroVault",
    status: "Open source",
    category: "Local-first AI",
    summary:
      "A browser-based knowledge organizer with optional local-model scoring and tagging, alongside search, graph exploration, and portable exports.",
    contribution:
      "Designed the AI feature to be optional: the core application works offline and can fall back when the inference endpoint is unavailable.",
    stack: ["JavaScript", "Local inference", "OpenAI-compatible API"],
    link: "https://github.com/dalamar96/NeuroVault",
    linkLabel: "View source",
  },
  {
    title: "Persistent Knowledge Chatbot",
    status: "Open-source prototype",
    category: "Retrieval & memory",
    summary:
      "An early experiment in making conversations persistent, using a vector knowledge base to recall relevant historical context.",
    contribution:
      "Combined language-model responses with retrieval, conversation persistence, and an evolving user profile.",
    stack: ["Python", "OpenAI API", "ChromaDB"],
    link: "https://github.com/dalamar96/ChromaDB_Chatbot_Public",
    linkLabel: "View source",
  },
  {
    title: "Mission Control",
    status: "In development",
    category: "Personal AI infrastructure",
    summary:
      "A local-first personal operating system for capturing information, organizing projects, and connecting automated workflows.",
    contribution:
      "Working toward a shared knowledge and task layer that supports multiple specialized AI services while keeping data ownership central.",
    stack: ["Python", "MongoDB", "FAISS", "Next.js"],
  },
  {
    title: "Retrieval Evaluation Lab",
    status: "Active research & design",
    category: "LLM evaluation",
    summary:
      "A planned visual workbench for understanding what a retrieval system actually returns and whether reranking improves the results.",
    contribution:
      "Designing a comparative evaluation flow with relevance judgments, candidate rankings, search latency, and embedding-space visualization.",
    stack: ["C#", "Embeddings", "Vector search", "Evaluation"],
  },
  {
    title: "FORGE",
    status: "Design & prototyping",
    category: "Multi-agent systems",
    summary:
      "An experimental innovation lab intended to coordinate discovery, research, prototyping, testing, and iteration through specialized AI agents.",
    contribution:
      "Defining task contracts, orchestration, evaluation checkpoints, durable knowledge, and human approval boundaries before expanding autonomy.",
    stack: ["Python", "Agent orchestration", "Local LLMs"],
  },
  {
    title: "Local-First AI Memory System",
    status: "In development",
    category: "Wearable AI & privacy",
    summary: "A personal alternative to vendor-cloud wearable assistants: capture audio on a Pixel Watch, keep it on my own infrastructure, and build local AI-powered memory.",
    contribution: "The watch app and C# dashboard/service store audio today. On-demand local transcription, summaries and searchable memory are planned next.",
    stack: ["Pixel Watch", "C#/.NET", "Local audio storage", "Local AI (planned)"],
  },
];

const caseSlugs = ["snapcritique","developer-ai-enablement","workflow-automation","neurovault","knowledge-chatbot","mission-control","retrieval-evaluation","forge","local-ai-memory"];

const capabilities = [
  {
    title: "AI systems architecture",
    description: "Model integration, tool calling, retrieval, structured outputs, and the services that connect AI to real applications.",
  },
  {
    title: "Evaluation & reliability",
    description: "Grounded answers, regression tests, retrieval quality, observable failures, and meaningful human review.",
  },
  {
    title: "Engineering leadership",
    description: "Shared standards, architecture decisions, code review, developer enablement, and sustainable delivery practices.",
  },
  {
    title: "Enterprise software",
    description: "C# and .NET, web applications, APIs, data integration, SQL, automation, and the evolution of existing systems.",
  },
];

const approach = [
  { number: "01", title: "Define the problem", description: "Start with the actual workflow, the user, and a measurable definition of success." },
  { number: "02", title: "Build a small working system", description: "Connect the model, tools, and data through clear interfaces; evaluate behavior before expanding scope." },
  { number: "03", title: "Make it dependable", description: "Add safeguards, testing, observability, and human review. Document decisions so other engineers can own the result." },
];

const panel = "portfolio-panel rounded-2xl border border-white/10 p-6 sm:p-8";
const eyebrow = "portfolio-section-label text-xs font-semibold uppercase tracking-[0.19em] text-purple";
const section = "scroll-mt-24 py-12 sm:py-20";

export default function Home() {
  return (
    <main className="ai-portfolio min-h-screen text-white">
      <style>{portfolioStyles}</style>
      <header className="portfolio-nav border-b border-white/10">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-10"
        >
          <Link href="/" className="portfolio-name font-semibold tracking-tight text-lg">Chad Naujoks</Link>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white-100">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#projects" className="hover:text-white">AI Projects</a>
            <Link href="/portfolio/case-studies" className="hover:text-white">Case studies</Link>
            <Link href="/portfolio/journal" className="hover:text-white">Journal</Link>
            <a href="#experience" className="hover:text-white">Experience</a>
            <Link href="/services" className="hover:text-white">Services</Link>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </nav>
      </header>

      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <section className="portfolio-hero relative grid gap-10 py-16 sm:py-24 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-3">
            <p className={eyebrow}>Lead software engineer · Applied AI</p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Building the next generation of <span className="portfolio-gradient-title">intelligent systems.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white-100 sm:text-xl">
              I&apos;m Chad Naujoks, a software engineering lead based in Virginia Beach, Virginia.
              My work is evolving from enterprise application development toward AI architecture,
              developer enablement, and reliable intelligent automation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="portfolio-cta rounded-lg px-5 py-3 font-semibold text-slate-950">Explore AI work</a>
              <a href="https://www.linkedin.com/in/chadnaujoks/" target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-5 py-3 font-semibold hover:border-purple">Connect on LinkedIn</a>
            </div>
          </div>
          <aside className={panel + " portfolio-hero-panel lg:col-span-2"} aria-label="Engineering focus">
            <p className={eyebrow}>How I think about AI</p>
            <h2 className="mt-3 text-2xl font-semibold">From data to decisions</h2>
            <p className="mt-3 text-sm leading-relaxed text-white-100">The model is one component. The architecture around it determines whether the result is useful, safe, and maintainable.</p>
            <SystemVisual />
            <ol className="mt-4 space-y-3 text-sm">
              {[
                ["01", "Knowledge", "Retrieval and context"],
                ["02", "Reasoning", "Models and tools"],
                ["03", "Action", "Controlled workflows"],
                ["04", "Feedback", "Evaluation and improvement"],
              ].map(([number, title, detail]) => (
                <li key={number} className="flex items-center gap-4 rounded-lg border border-white/10 bg-black-100 px-4 py-3">
                  <span className="font-mono text-purple">{number}</span>
                  <span className="flex-1 font-semibold">{title}</span>
                  <span className="text-right text-xs text-white-100">{detail}</span>
                </li>
              ))}
            </ol>
          </aside>
        </section>

        <section id="projects" className={section + " border-t border-white/10"}>
          <p className={eyebrow}>Selected work</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">AI <span className="portfolio-gradient-title">portfolio</span></h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-white-100">
            A mix of launched software, open-source experiments, prototypes, and active research.
            Each project is labeled by its actual stage. Read its case study for architecture, decisions, evidence and next steps.
          </p>
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {projects.map((project, index) => (
              <EffectCard key={project.title} index={index} className={index===projects.length-1 ? "md:col-span-2" : ""}>
                <ProjectVisual index={index} />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="portfolio-category text-xs font-semibold uppercase tracking-wider">{project.category}</p>
                  <span className="portfolio-status rounded-full px-3 py-1 text-xs font-medium">{project.status}</span>
                </div>
                <h3 className="mt-5 text-2xl font-bold">{project.title}</h3>
                <p className="mt-3 leading-relaxed text-white-100">{project.summary}</p>
                <div className="portfolio-contribution mt-5 border-l-2 pl-4">
                  <p className="portfolio-category text-xs font-semibold uppercase tracking-wide">My contribution</p>
                  <p className="mt-2 text-sm leading-relaxed text-white-100">{project.contribution}</p>
                </div>
                <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2 text-xs text-white-100">
                  {project.stack.map((tech) => (
                    <li key={tech} className="portfolio-tech rounded-md border border-white/10 px-2.5 py-1">{tech}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                  <Link href={"/portfolio/case-studies/" + caseSlugs[index]} className="portfolio-project-link font-semibold hover:underline">Read case study →</Link>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" className="text-white-100 hover:text-white hover:underline">
                      {project.linkLabel} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </EffectCard>
            ))}
          </div>
        </section>

        <section id="journal" className={section + " border-t border-white/10"}>
          <p className={eyebrow}>Ongoing work</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-5xl">Engineering <span className="portfolio-gradient-title">journal</span></h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-white-100">Notes from what I&apos;m building, testing, and learning. Follow new milestones as the work progresses.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Link href="/portfolio/journal/local-first-wearable-memory" className={panel + " block hover:border-cyan-300/50"}>
              <p className="text-xs uppercase tracking-wider text-cyan-300">Dec 20, 2026 · In development</p>
              <h3 className="mt-3 text-xl font-semibold">Building a wearable AI memory system without vendor AI</h3>
              <p className="mt-3 text-sm text-white-100">A working capture and dashboard, with local batch transcription as the next milestone.</p>
              <p className="mt-4 font-semibold text-purple">Read entry →</p>
            </Link>
            <Link href="/portfolio/journal/reranking-needs-evaluation" className={panel + " block hover:border-cyan-300/50"}>
              <p className="text-xs uppercase tracking-wider text-cyan-300">Dec 20, 2026 · Experiment</p>
              <h3 className="mt-3 text-xl font-semibold">Reranking is not automatically an improvement</h3>
              <p className="mt-3 text-sm text-white-100">A small synthetic experiment demonstrates why retrieval and ranking must be measured separately.</p>
              <p className="mt-4 font-semibold text-purple">Read entry →</p>
            </Link>
          </div>
          <Link href="/portfolio/journal" className="mt-6 inline-block text-purple font-semibold hover:underline">Explore all journal entries →</Link>
        </section>

        <section id="about" className={section + " border-t border-white/10"}>
          <p className={eyebrow}>What I bring</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-5xl">Software engineering meets AI</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-white-100">
            Years of building and maintaining enterprise software shape how I approach AI: solve the right problem, design for real users, and make the system maintainable by a team.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {capabilities.map((capability) => (
              <article key={capability.title} className={panel}>
                <h3 className="text-xl font-semibold">{capability.title}</h3>
                <p className="mt-3 leading-relaxed text-white-100">{capability.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className={section + " border-t border-white/10"}>
          <p className={eyebrow}>Career progression</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-5xl">From developer to engineering lead</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className={panel + " portfolio-timeline md:col-span-2"}>
              <p className={eyebrow}>Current focus</p>
              <h3 className="mt-3 text-2xl font-semibold">Lead Software Engineer</h3>
              <p className="mt-3 max-w-3xl leading-relaxed text-white-100">
                Leading enterprise application development and modernization, establishing engineering standards, and helping developers adopt AI-assisted workflows. My focus is increasingly on architecture, technical direction, and enabling teams to deliver independently.
              </p>
            </article>
            {workExperience.filter((role) => role.id !== 4).reverse().map((role) => (
              <article key={role.id} className={panel}>
                <h3 className="text-xl font-semibold">{role.title}</h3>
                <p className="mt-3 leading-relaxed text-white-100">{role.id === 3 ? "Developed embedded software for complex engineering systems." : role.desc.replace("Documentaion", "documentation")}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={section + " border-t border-white/10"}>
          <p className={eyebrow}>Engineering approach</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-5xl">From prototype to dependable software</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {approach.map((step) => (
              <article key={step.number} className={panel}>
                <p className="font-mono text-purple">{step.number}</p>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-white-100">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <Clients />

        <footer id="contact" className={section + " border-t border-white/10"}>
          <p className={eyebrow}>Get in touch</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold sm:text-5xl">Let&apos;s build something that matters.</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-white-100">Interested in applied AI, engineering leadership, or intelligent automation? I&apos;d love to connect.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a href="https://www.linkedin.com/in/chadnaujoks/" target="_blank" rel="noreferrer" className="portfolio-cta rounded-lg px-5 py-3 font-semibold text-slate-950">LinkedIn</a>
            <a href="https://github.com/dalamar96" target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-5 py-3 hover:border-purple">GitHub</a>
            <a href="mailto:chad@beachbreezestudios.com" className="rounded-lg border border-white/20 px-5 py-3 hover:border-purple">Email me</a>
          </div>
          <p className="mt-12 text-xs text-white-100">© {new Date().getFullYear()} Chad Naujoks</p>
        </footer>
      </div>
    </main>
  );
}
