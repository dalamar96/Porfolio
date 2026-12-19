import type { Metadata } from "next";
import Link from "next/link";
import Clients from "@/components/home/Clients";
import { workExperience } from "@/data";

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
];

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

const panel = "rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-8";
const eyebrow = "text-xs font-semibold uppercase tracking-[0.19em] text-purple";
const section = "scroll-mt-24 py-12 sm:py-20";

export default function Home() {
  return (
    <main className="min-h-screen bg-black-100 text-white">
      <header className="border-b border-white/10">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-10"
        >
          <Link href="/" className="font-semibold tracking-tight text-lg">Chad Naujoks</Link>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white-100">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#projects" className="hover:text-white">AI Projects</a>
            <a href="#experience" className="hover:text-white">Experience</a>
            <Link href="/services" className="hover:text-white">Services</Link>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </nav>
      </header>

      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <section className="relative grid gap-10 py-16 sm:py-24 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-3">
            <p className={eyebrow}>Lead software engineer · Applied AI</p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Building the next generation of <span className="text-purple">intelligent systems.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white-100 sm:text-xl">
              I&apos;m Chad Naujoks, a software engineering lead based in Virginia Beach, Virginia.
              My work is evolving from enterprise application development toward AI architecture,
              developer enablement, and reliable intelligent automation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="rounded-lg bg-purple px-5 py-3 font-semibold text-slate-950 hover:bg-violet-200">Explore AI work</a>
              <a href="https://www.linkedin.com/in/chadnaujoks/" target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-5 py-3 font-semibold hover:border-purple">Connect on LinkedIn</a>
            </div>
          </div>
          <aside className={panel + " lg:col-span-2"} aria-label="Engineering focus">
            <p className={eyebrow}>How I think about AI</p>
            <h2 className="mt-3 text-2xl font-semibold">From data to decisions</h2>
            <p className="mt-3 text-sm leading-relaxed text-white-100">The model is one component. The architecture around it determines whether the result is useful, safe, and maintainable.</p>
            <ol className="mt-6 space-y-3 text-sm">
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
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">AI portfolio</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-white-100">
            A mix of launched software, open-source experiments, prototypes, and active research.
            Each project is labeled by its actual stage rather than presented as a finished product.
          </p>
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className={panel + " flex flex-col"}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-medium uppercase tracking-wider text-white-100">{project.category}</p>
                  <span className="rounded-full border border-purple/40 bg-purple/10 px-3 py-1 text-xs font-medium text-purple">{project.status}</span>
                </div>
                <h3 className="mt-5 text-2xl font-bold">{project.title}</h3>
                <p className="mt-3 leading-relaxed text-white-100">{project.summary}</p>
                <div className="mt-5 border-l-2 border-purple/60 pl-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-purple">My contribution</p>
                  <p className="mt-2 text-sm leading-relaxed text-white-100">{project.contribution}</p>
                </div>
                <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2 text-xs text-white-100">
                  {project.stack.map((tech) => (
                    <li key={tech} className="rounded-md border border-white/10 px-2.5 py-1">{tech}</li>
                  ))}
                </ul>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer" className="mt-auto pt-5 font-semibold text-purple hover:underline">
                    {project.linkLabel} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>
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
            <article className={panel + " md:col-span-2"}>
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
            <a href="https://www.linkedin.com/in/chadnaujoks/" target="_blank" rel="noreferrer" className="rounded-lg bg-purple px-5 py-3 font-semibold text-slate-950 hover:bg-violet-200">LinkedIn</a>
            <a href="https://github.com/dalamar96" target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-5 py-3 hover:border-purple">GitHub</a>
            <a href="mailto:chad@beachbreezestudios.com" className="rounded-lg border border-white/20 px-5 py-3 hover:border-purple">Email me</a>
          </div>
          <p className="mt-12 text-xs text-white-100">© {new Date().getFullYear()} Chad Naujoks</p>
        </footer>
      </div>
    </main>
  );
}
