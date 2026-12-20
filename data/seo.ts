import type { Metadata } from "next";
import { studies, journal } from "@/data/portfolio-content";

export const SITE_URL = "https://www.chadnaujoks.com";
export const SITE_NAME = "Chad Naujoks";
export const SITE_DESCRIPTION = "Chad Naujoks is a Virginia Beach software engineering lead focused on AI architecture, applied AI, retrieval-augmented generation, local AI and intelligent automation.";
export const SOCIAL_IMAGE = SITE_URL + "/opengraph-image";
export const PERSON_ID = SITE_URL + "/#chad-naujoks";
export const WEBSITE_ID = SITE_URL + "/#website";
export const isPreview = process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development";

export const absolute = (path: string) => new URL(path, SITE_URL).toString();

export const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE_NAME,
  url: SITE_URL + "/",
  jobTitle: "Lead Software Engineer",
  description: SITE_DESCRIPTION,
  sameAs: ["https://www.linkedin.com/in/chadnaujoks/", "https://github.com/dalamar96"],
  knowsAbout: ["Software Engineering", "Applied Artificial Intelligence", "AI Systems Architecture", "C#", ".NET", "Model Context Protocol", "Retrieval-Augmented Generation", "Local AI", "Intelligent Automation", "Technical Leadership"],
};

export const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_URL + "/",
  description: SITE_DESCRIPTION,
  inLanguage: "en-US",
  publisher: {"@id": PERSON_ID},
};

export type SeoPage = { title: string; description: string; path: string; published?: string; article?: boolean };

export const homeSeo: SeoPage = {title:"Chad Naujoks | Lead Software Engineer & Applied AI",description:SITE_DESCRIPTION,path:"/"};
export const servicesSeo: SeoPage = {title:"AI Architecture, Software Engineering & Automation | Chad Naujoks",description:"Explore applied AI architecture, RAG, MCP integrations, local AI, .NET software engineering, technical leadership and workflow automation.",path:"/services"};
export const casesSeo: SeoPage = {title:"Applied AI & Software Engineering Case Studies | Chad Naujoks",description:"Explore AI engineering case studies in multimodal models, retrieval-augmented generation, MCP tools, local AI, automation and multi-agent systems.",path:"/portfolio/case-studies"};
export const journalSeo: SeoPage = {title:"Engineering Journal: AI Architecture & Applied AI | Chad Naujoks",description:"Read engineering notes on frontier AI, responsible business adoption, RAG evaluation, local AI, wearable memory and software architecture.",path:"/portfolio/journal"};
export const labSeo: SeoPage = {title:"Retrieval Evaluation Lab — TF-IDF & Reranking Demo | Chad Naujoks",description:"Explore TF-IDF cosine retrieval, reranking, recall, MRR and nDCG on a synthetic dataset. Interactive, browser-based demo with no API key.",path:"/labs/retrieval.html"};

const studyMeta: Record<string,{title:string;description:string}> = {
  "snapcritique":{title:"SnapCritique: Multimodal AI Photography Critique",description:"How SnapCritique applies multimodal AI, image metadata and structured feedback to photography mentoring using Gemini, Next.js and Supabase."},
  "developer-ai-enablement":{title:"Developer AI Enablement: C# MCP & RAG Tooling",description:"A C# Model Context Protocol service and retrieval-augmented generation prototype for reusable engineering knowledge and AI coding assistants."},
  "workflow-automation":{title:"Intelligent Workflow Automation: Multi-Tenant AI Systems",description:"Designing a configurable multi-tenant automation platform with Python, FastAPI, background queues, idempotent processing and operational checks."},
  "neurovault":{title:"NeuroVault: Local-First AI Knowledge Management",description:"An open-source browser-based bookmark and knowledge organizer with optional local AI scoring, tagging, graph exploration and portable exports."},
  "knowledge-chatbot":{title:"Persistent Knowledge Chatbot: RAG & AI Memory",description:"An early open-source Python and ChromaDB experiment in persistent conversation history, vector retrieval and AI-assisted knowledge management."},
  "mission-control":{title:"Mission Control: Local-First Personal AI Infrastructure",description:"Architecture for a local-first personal operating system connecting capture, MongoDB, FAISS retrieval, tasks and specialized AI services."},
  "retrieval-evaluation":{title:"Retrieval Evaluation Lab: RAG, Reranking & Search Quality",description:"Compare retrieval and reranking with labeled queries, candidate sets, recall, MRR, nDCG and a runnable synthetic browser experiment."},
  "forge":{title:"FORGE: Multi-Agent AI Research & Innovation Lab",description:"An experimental architecture for coordinating AI research agents, task contracts, prototypes, evaluation and human approval gates."},
  "local-ai-memory":{title:"Local-First AI Memory System: Pixel Watch & Local AI",description:"A private Pixel Watch audio capture and C# dashboard project, with planned local speech-to-text, transcription batches and searchable AI memory."}
};
export function getStudySeo(slug:string): SeoPage | undefined {
  const study = studies.find(s => s.slug === slug);
  if (!study) return undefined;
  const meta = studyMeta[slug];
  return {title:(meta?.title ?? study.title)+" | Chad Naujoks",description:meta?.description ?? study.summary,path:"/portfolio/case-studies/"+slug,article:true};
}
export function getJournalSeo(slug:string):SeoPage|undefined {
  const entry=journal.find(j=>j.slug===slug);
  if(!entry) return undefined;
  const descriptions:Record<string,string>={
    "slow-down-frontier-ai-not-business-adoption":"A software engineering perspective on frontier-model safety, international AI competition and responsible business adoption of existing AI capabilities.",
    "local-first-wearable-memory":"Building a privacy-first Pixel Watch audio capture and C# dashboard, with planned local batch transcription and user-owned AI memory.",
    "reranking-needs-evaluation":"A synthetic TF-IDF retrieval experiment shows why RAG reranking needs measured relevance, recall and ranking quality rather than assumptions.",
    "engineering-portfolio":"How Chad Naujoks is turning a software portfolio into an engineering record of applied AI projects, architecture decisions and experiments."
  };
  return {title:entry.title+" | Chad Naujoks",description:descriptions[slug]??entry.intro,path:"/portfolio/journal/"+slug,published:entry.date,article:true};
}
export function metadataFor(page:SeoPage):Metadata {
  const url=absolute(page.path);
  const images=[{url:SOCIAL_IMAGE,width:1200,height:630,alt:"Chad Naujoks — Lead Software Engineer and Applied AI"}];
  const ogCommon={title:page.title,description:page.description,url,siteName:SITE_NAME,locale:"en_US",images};
  return {
    title:page.title,
    description:page.description,
    alternates:{canonical:url},
    authors:[{name:SITE_NAME,url: SITE_URL+"/"}],
    creator:SITE_NAME,
    publisher:SITE_NAME,
    robots:isPreview?{index:false,follow:false}:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},
    openGraph:page.article?{...ogCommon,type:"article",authors:[SITE_URL+"/"],...(page.published?{publishedTime:page.published}:{} )}:{...ogCommon,type:"website"},
    twitter:{card:"summary_large_image",title:page.title,description:page.description,images:[SOCIAL_IMAGE]},
  };
}
export const allSeoPages = [homeSeo,servicesSeo,casesSeo,journalSeo,labSeo,...studies.map(s=>getStudySeo(s.slug)!),...journal.map(j=>getJournalSeo(j.slug)!)];

export function breadcrumb(items:{name:string;path:string}[]) {
  return {"@type":"BreadcrumbList",itemListElement:items.map((item,i)=>({"@type":"ListItem",position:i+1,name:item.name,item:absolute(item.path)}))};
}
export function webPage(page:SeoPage,type="WebPage") {
  return {"@type":type,"@id":absolute(page.path)+"#webpage",url:absolute(page.path),name:page.title,description:page.description,isPartOf:{"@id":WEBSITE_ID},inLanguage:"en-US",about:{"@id":PERSON_ID}};
}
export function articleSchema(page:SeoPage,headline:string,section:string,keywords:string[]) {
  return {"@type":page.published?"BlogPosting":"Article","@id":absolute(page.path)+"#article",mainEntityOfPage:{"@id":absolute(page.path)+"#webpage"},url:absolute(page.path),headline,description:page.description,articleSection:section,keywords,author:{"@id":PERSON_ID},publisher:{"@id":PERSON_ID},image:[SOCIAL_IMAGE],inLanguage:"en-US",...(page.published?{datePublished:page.published}:{} )};
}
