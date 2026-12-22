import { BrainCircuit, Cloud, Download, ServerCog } from "lucide-react"
import { Reveal, Section, SectionHeading } from "./section"
import { site } from "../lib/site"

const focus = [
  {
    Icon: BrainCircuit,
    title: "Agentic AI & RAG",
    text: "Retrieval pipelines with hybrid search, RRF and reranking, LangGraph agents, MCP tools, and evaluation with RAGAS.",
  },
  {
    Icon: ServerCog,
    title: "Backend engineering",
    text: "Python and FastAPI services with clean route, service and repository layers, async I/O, PostgreSQL and pgvector.",
  },
  {
    Icon: Cloud,
    title: "AI infrastructure",
    text: "LLM and embedding integrations, observability with Langfuse, Docker, CI/CD and AWS Bedrock deployments.",
  },
]

const facts = [
  ["Current role", "Junior GenAI Engineer · NeuLeap AI"],
  ["Previously", "AI Platform Engineer · Avasoft"],
  ["Education", "B.Tech graduate"],
  ["Location", site.location],
]

export default function AboutMe() {
  return (
    <Section id="about">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading index="04" eyebrow="About" title="From web apps to AI systems." />

        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr] md:gap-16">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
            <p>
              I'm an AI Engineer focused on AI-powered applications, Agentic RAG systems, backend
              services, LLM integrations and enterprise automation platforms. I'm currently a Junior
              GenAI Engineer at NeuLeap AI. Before that I spent nine months at Avasoft as an AI
              Platform Engineer, building FastAPI back-ends, RAG pipelines and LangChain / LangGraph
              agent workflows, and contributing to Databricks automation.
            </p>
            <p>
              I started out building full-stack web apps with React and Node.js, and that product
              sense still shapes how I build AI: grounded answers, measurable quality and services that
              are easy to run. Right now I'm going deeper into Rust, distributed systems and
              multi-agent architectures.
            </p>
            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="!mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-fg px-6 text-sm font-medium text-bg transition-opacity hover:opacity-85"
            >
              <Download className="size-4" />
              Download CV
            </a>
          </Reveal>

          <Reveal delay={120}>
            <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-elev/40">
              {facts.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 px-5 py-4">
                  <dt className="font-mono text-xs uppercase tracking-widest text-subtle">{k}</dt>
                  <dd className="text-right text-sm font-medium text-fg">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {focus.map(({ Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={i * 100}
              className="group rounded-2xl border border-line bg-elev/40 p-6 transition-colors hover:border-line-strong"
            >
              <div className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-fg">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
