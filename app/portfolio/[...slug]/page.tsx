import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { studies, journal } from "@/data/portfolio-content";
import JsonLd from "@/components/SeoJsonLd";
import { absolute, PERSON_ID, WEBSITE_ID, metadataFor, casesSeo, journalSeo, getStudySeo, getJournalSeo, breadcrumb, webPage, articleSchema } from "@/data/seo";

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

export async function generateMetadata({params:routeParams}:{params:Promise<RouteParams>}): Promise<Metadata> {
  const params = await routeParams;
  const [section,item]=params.slug;
  if(params.slug.length>2) notFound();
  const page=section==="case-studies"?(item?getStudySeo(item):casesSeo):section==="journal"?(item?getJournalSeo(item):journalSeo):undefined;
  if(!page) notFound();
  return metadataFor(page);
}

function Breadcrumbs({items}:{items:{name:string;path:string}[]}) {
  return <nav aria-label="Breadcrumb" className="mb-7 text-sm text-white-100">
    <ol className="flex flex-wrap items-center gap-2">
      {items.map((item,index)=><li key={item.path} className="flex items-center gap-2">
        {index>0 && <span aria-hidden="true" className="text-slate-500">/</span>}
        {index===items.length-1?<span aria-current="page">{item.name}</span>:<Link href={item.path} className="text-cyan-300 hover:underline">{item.name}</Link>}
      </li>)}
    </ol>
  </nav>;
}
const caseCrumbs=[{name:"Home",path:"/"},{name:"Case studies",path:"/portfolio/case-studies"}];
const journalCrumbs=[{name:"Home",path:"/"},{name:"Engineering journal",path:"/portfolio/journal"}];
const relatedJournals:Record<string,string[]> = {
  "local-ai-memory":["local-first-wearable-memory","slow-down-frontier-ai-not-business-adoption"],
  "retrieval-evaluation":["reranking-needs-evaluation","slow-down-frontier-ai-not-business-adoption"],
  "developer-ai-enablement":["reranking-needs-evaluation","slow-down-frontier-ai-not-business-adoption"],
  "mission-control":["local-first-wearable-memory","engineering-portfolio"],
  "forge":["slow-down-frontier-ai-not-business-adoption","engineering-portfolio"],
};
const relatedStudies:Record<string,string[]> = {
  "local-first-wearable-memory":["local-ai-memory","neurovault","mission-control"],
  "reranking-needs-evaluation":["retrieval-evaluation","developer-ai-enablement","knowledge-chatbot"],
  "slow-down-frontier-ai-not-business-adoption":["developer-ai-enablement","workflow-automation","retrieval-evaluation"],
  "engineering-portfolio":["snapcritique","developer-ai-enablement","forge"]
};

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

export default async function PortfolioPage({params:routeParams}:{params:Promise<RouteParams>}) {
  const params = await routeParams;
  const [section,item] = params.slug;
  if(params.slug.length > 2 || !["case-studies","journal"].includes(section)) notFound();
  if(section==="case-studies" && !item) return <Shell>
    <JsonLd graph={[{...webPage(casesSeo,"CollectionPage"),mainEntity:{"@id":absolute(casesSeo.path)+"#case-list"}}, {"@type":"ItemList","@id":absolute(casesSeo.path)+"#case-list",itemListElement:studies.map((s,index)=>({"@type":"ListItem",position:index+1,url:absolute("/portfolio/case-studies/"+s.slug),name:s.title}))},breadcrumb(caseCrumbs)]}/>
    <Breadcrumbs items={caseCrumbs}/>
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
    const page=getStudySeo(study.slug)!;
    const crumbs=[...caseCrumbs,{name:study.title,path:page.path}];
    const related=journal.filter(entry=>(relatedJournals[study.slug]??["engineering-portfolio"]).includes(entry.slug));
    return <Shell>
      <JsonLd graph={[webPage(page),articleSchema(page,study.title,study.category,study.stack),breadcrumb(crumbs)]}/>
      <Breadcrumbs items={crumbs}/>
      <p className={eyebrow+" mt-8"}>{study.category}</p><h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight">{study.title}</h1>
      <div className="mt-5 flex flex-wrap items-center gap-3"><span className="inline-block text-xs text-purple border border-purple/40 rounded-full px-3 py-1">{study.status}</span><span className="text-sm text-white-100">Case study by <Link href="/#about" className="text-cyan-300 hover:underline">Chad Naujoks</Link></span></div>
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
      <section className="mt-12 border-t border-white/10 pt-8"><h2 className="text-2xl font-bold">Related engineering journal entries</h2><ul className="mt-4 space-y-2">{related.map(entry=><li key={entry.slug}><Link href={"/portfolio/journal/"+entry.slug} className="text-cyan-300 hover:underline">{entry.title} →</Link></li>)}</ul></section>
      <div className="mt-12 text-sm text-white-100"><Link href="/portfolio/case-studies" className="text-purple hover:underline">← Explore all AI engineering case studies</Link> · <Link href="/portfolio/journal" className="text-purple hover:underline">Read my engineering journal</Link></div>
    </Shell>;
  }
  if(section==="journal"&&!item) return <Shell>
    <JsonLd graph={[{...webPage(journalSeo,"CollectionPage"),mainEntity:{"@id":absolute(journalSeo.path)+"#blog"}},{"@type":"Blog","@id":absolute(journalSeo.path)+"#blog",name:"Chad Naujoks Engineering Journal",url:absolute(journalSeo.path),description:journalSeo.description,author:{"@id":PERSON_ID},isPartOf:{"@id":WEBSITE_ID},blogPost:journal.map(entry=>({"@id":absolute("/portfolio/journal/"+entry.slug)+"#article"}))},breadcrumb(journalCrumbs)]}/>
    <Breadcrumbs items={journalCrumbs}/>
    <p className={eyebrow}>Ongoing work & experiments</p><h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight">Engineering <span className="text-purple">journal</span></h1>
    <p className="mt-4 max-w-3xl text-lg text-white-100 leading-relaxed">Notes from the projects I&apos;m building, the experiments I&apos;m running and the lessons I&apos;m learning. A record of progress, not a list of announcements.</p>
    <div className="mt-10 space-y-5">{journal.map(entry=><Link key={entry.slug} href={"/portfolio/journal/"+entry.slug} className={panel+" block transition hover:border-cyan-300/60 focus-visible:outline focus-visible:outline-cyan-300"}><div className="flex flex-wrap gap-3 items-center text-xs text-white-100"><DateLabel date={entry.date}/><span className="rounded-full border border-purple/40 px-3 py-1 text-purple">{entry.tag}</span></div><h2 className="mt-4 text-2xl font-semibold">{entry.title}</h2><p className="mt-3 max-w-4xl text-white-100 leading-relaxed">{entry.intro}</p><p className="mt-4 text-sm text-cyan-300 font-semibold">Read entry →</p></Link>)}</div>
  </Shell>;
  const entry=journal.find(j=>j.slug===item);if(!entry) notFound();
  const page=getJournalSeo(entry.slug)!;
  const crumbs=[...journalCrumbs,{name:entry.title,path:page.path}];
  const related=studies.filter(study=>(relatedStudies[entry.slug]??[]).includes(study.slug));
  return <Shell><JsonLd graph={[webPage(page),articleSchema(page,entry.title,"Engineering Journal",["Applied AI","Software engineering",entry.tag]),breadcrumb(crumbs)]}/><Breadcrumbs items={crumbs}/><article className="max-w-3xl"><p className={eyebrow+" mt-8"}><DateLabel date={entry.date}/> · {entry.tag}</p><h1 className="mt-4 text-4xl sm:text-5xl leading-tight font-bold tracking-tight">{entry.title}</h1><p className="mt-4 text-sm text-white-100">By <Link href="/#about" className="text-cyan-300 font-semibold hover:underline">Chad Naujoks</Link></p><p className="mt-5 text-xl leading-relaxed text-white-100">{entry.intro}</p><div className="mt-8 border-t border-white/10 pt-4 space-y-6">{entry.body.map((paragraph,i)=><p key={i} className="text-base sm:text-lg leading-relaxed text-white-100">{paragraph}</p>)}
      {entry.sections?.map(section=><section className="space-y-5 pt-6" key={section.heading}><h2 className="text-2xl sm:text-3xl font-bold text-white">{section.heading}</h2>{section.paragraphs.map((paragraph,i)=><p key={i} className="text-base sm:text-lg leading-relaxed text-white-100">{paragraph.split(/(\[\d+\])/g).map((part,j)=>{const match=part.match(/^\[(\d+)\]$/);return match?<a key={j} href={"#source-"+match[1]} className="font-semibold text-cyan-300 hover:underline">{part}</a>:part;})}</p>)}</section>)}
      {entry.sources && <section className="pt-8 border-t border-white/10"><h2 className="text-xl font-semibold text-white">Further reading</h2><ol className="mt-4 space-y-3">{entry.sources.map(source=><li key={source.id} id={"source-"+source.id} className="text-sm text-white-100"><span className="text-cyan-300 font-mono">[{source.id}] </span><a href={source.url} target="_blank" rel="noreferrer" className="text-purple hover:underline">{source.label} ↗</a></li>)}</ol></section>}
      </div><section className="mt-10 border-t border-white/10 pt-7"><h2 className="text-2xl font-bold">Related AI engineering case studies</h2><ul className="mt-4 space-y-3">{related.map(study=><li key={study.slug}><Link href={"/portfolio/case-studies/"+study.slug} className="text-cyan-300 hover:underline">{study.title} →</Link></li>)}</ul><Link href="/portfolio/case-studies" className="mt-5 inline-block text-purple hover:underline">Browse all case studies →</Link></section></article></Shell>;
}
