import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/SeoJsonLd";
import { metadataFor, servicesSeo, webPage, breadcrumb } from "@/data/seo";

export const metadata: Metadata = metadataFor(servicesSeo);
const services = [
  {title:"Applied AI architecture & implementation",description:"Translate a business problem into an AI-enabled software system with clear boundaries, model selection, structured outputs, human review, and measurable outcomes.",topics:["Language model integration","AI agent and tool architecture","Structured responses","Evaluation and reliability"],caseStudy:"developer-ai-enablement",label:"Developer AI Enablement case study"},
  {title:"Retrieval-augmented generation (RAG) & knowledge systems",description:"Design knowledge retrieval that helps applications find relevant information before producing answers. Evaluate the quality of retrieved documents and ranking rather than relying on model confidence alone.",topics:["Vector search and embeddings","Retrieval evaluation","Document and knowledge integration","Model Context Protocol (MCP)"],caseStudy:"retrieval-evaluation",label:"Retrieval Evaluation Lab"},
  {title:"Local-first AI & private inference",description:"Design AI workflows around requirements for data ownership, privacy, latency and deployment control. Evaluate local inference and offline-capable services where appropriate.",topics:["Local language models","Private data workflows","Local speech-to-text architecture","Portable data and storage"],caseStudy:"local-ai-memory",label:"Local-First AI Memory System case study"},
  {title:"Enterprise software engineering & modernization",description:"Build and evolve maintainable enterprise applications, APIs, data integrations and business workflows with an emphasis on quality, security and long-term ownership.",topics:["C# and ASP.NET Core","SQL and database integration","Web application architecture","API development and testing"],caseStudy:"mission-control",label:"Mission Control architecture case study"},
  {title:"Intelligent workflow automation",description:"Identify useful automation opportunities and design reliable integrations with bounded AI assistance, asynchronous jobs, duplicate protection and clear escalation paths.",topics:["Business process automation","Multi-tenant service design","Webhook and queue workflows","Operational reliability"],caseStudy:"workflow-automation",label:"Intelligent Workflow Automation case study"},
  {title:"Technical leadership & engineering standards",description:"Help engineering teams establish reusable architectural patterns, shared developer knowledge, quality practices, and practical evaluation of AI-assisted development.",topics:["Engineering standards","Architecture decisions","AI-assisted engineering workflows","Code review and developer enablement"],caseStudy:"developer-ai-enablement",label:"MCP developer tooling case study"},
];
const crumbs=[{name:"Home",path:"/"},{name:"Services and expertise",path:"/services"}];

export default function Services(){
  return (
    <main className="min-h-screen text-white" style={{background:"radial-gradient(ellipse at 15% 0%,#241848,transparent 44rem), radial-gradient(ellipse at 85% 12%,#10283e,transparent 34rem), #070817"}}>
      <JsonLd graph={[webPage(servicesSeo),breadcrumb(crumbs)]}/>
      <header className="border-b border-white/10 bg-black-100/80">
        <nav className="mx-auto max-w-6xl px-5 sm:px-10 py-5 flex flex-wrap justify-between items-center gap-4" aria-label="Portfolio navigation">
          <Link href="/" className="text-lg font-semibold">Chad Naujoks</Link>
          <div className="flex flex-wrap gap-5 text-sm text-white-100">
            <Link href="/#projects" className="hover:text-purple">AI projects</Link>
            <Link href="/portfolio/case-studies" className="hover:text-purple">Case studies</Link>
            <Link href="/portfolio/journal" className="hover:text-purple">Engineering journal</Link>
            <Link href="/#contact" className="hover:text-purple">Contact</Link>
          </div>
        </nav>
      </header>
      <div className="mx-auto max-w-6xl px-5 sm:px-10 py-12 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-white-100"><Link href="/" className="text-cyan-300 hover:underline">Home</Link> <span aria-hidden="true"> / </span><span aria-current="page"> Services and expertise</span></nav>
        <p className="text-xs uppercase tracking-[.17em] text-cyan-300 font-semibold">Software engineering · Applied AI · Virginia Beach, VA</p>
        <h1 className="mt-4 text-4xl sm:text-6xl font-bold tracking-tight">AI architecture, <span className="text-purple">software engineering</span> and automation</h1>
        <p className="mt-5 max-w-4xl text-lg leading-relaxed text-white-100">I am Chad Naujoks, a software engineering lead based in Virginia Beach, Virginia. My work combines enterprise application development, AI systems architecture, developer enablement and intelligent automation. Explore the areas where I can contribute to a project or technical team.</p>
        <section className="mt-12" aria-label="Engineering expertise">
          <h2 className="text-3xl font-bold">Engineering expertise</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {services.map(service=><article key={service.title} className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 sm:p-8">
              <h3 className="text-2xl font-semibold text-purple">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-white-100">{service.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2 text-xs text-white-100">{service.topics.map(topic=><li key={topic} className="rounded-md border border-white/10 px-2.5 py-1">{topic}</li>)}</ul>
              <Link className="mt-5 inline-block text-cyan-300 font-semibold hover:underline" href={"/portfolio/case-studies/"+service.caseStudy}>{service.label} →</Link>
            </article>)}
          </div>
        </section>
        <section className="mt-14 rounded-2xl border border-cyan-300/25 bg-black-100/60 p-6 sm:p-8">
          <h2 className="text-2xl font-semibold">How I approach a new engagement</h2>
          <p className="mt-4 max-w-4xl leading-relaxed text-white-100">Start with the real business problem and a measurable definition of success. Choose the simplest architecture that can meet the requirements, validate it against representative data, and plan for maintenance, security, and human oversight. Applied AI works best when it is designed as part of a dependable software system.</p>
          <div className="mt-6 flex flex-wrap gap-3"><Link href="/portfolio/case-studies" className="rounded-lg bg-purple px-5 py-3 font-semibold text-slate-950">Explore AI case studies</Link><Link href="/#contact" className="rounded-lg border border-white/20 px-5 py-3 hover:border-purple">Get in touch</Link></div>
        </section>
      </div>
      <footer className="mx-auto max-w-6xl px-5 sm:px-10 py-8 border-t border-white/10 text-xs text-white-100">© {new Date().getFullYear()} Chad Naujoks</footer>
    </main>
  );
}
