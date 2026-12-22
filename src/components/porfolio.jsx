import waste from "../assets/waste.jpeg"
import blog from "../assets/blog.jpeg"
import country from "../assets/country.jpeg"
import chat from "../assets/chat.jpeg"
import counseling from "../assets/counsling.jpeg"

import { ArrowUpRight, ChevronRight, Github } from "lucide-react"
import { Reveal, Section, SectionHeading } from "./section"
import { site } from "../lib/site"

const aiProjects = [
  {
    title: "Agentic RAG Platform",
    subtitle: "Conversation-centric document Q&A",
    description:
      "A conversational document Q&A system with a multi-strategy retrieval pipeline, persistent memory and built-in evaluation and tracing.",
    flow: ["Documents", "Hybrid search", "RRF", "Rerank", "LLM agent"],
    points: [
      "Semantic, keyword and metadata search tools fused with Reciprocal Rank Fusion, then reranked",
      "Conversation memory with PostgreSQL checkpointing and LLM-based summarisation",
      "Quality measured with RAGAS; traces and observability with Langfuse",
      "FastAPI backend organised into route, service and repository layers",
    ],
    tags: ["Python", "FastAPI", "LangGraph", "pgvector", "ChromaDB", "Gemini Embeddings", "OpenRouter", "RAGAS", "Langfuse"],
    github: "https://github.com/Arul3011/Agentic-RAG-Platform-Conversation-Centric-Document-Q-A-System",
    demo: "https://agentic-rag-platform-conversation-c-eight.vercel.app",
  },
  {
    title: "Clinical Trials Agentic AI Platform",
    subtitle: "AACT database · MCP architecture",
    description:
      "Ask questions about clinical trials in plain language. An orchestration agent routes each question to SQL or document-retrieval tools exposed through MCP servers.",
    flow: ["UI", "Orchestrator agent", "SQL MCP + RAG MCP", "PostgreSQL"],
    points: [
      "Separate SQL MCP and RAG MCP servers built with FastMCP",
      "Agent orchestration with LangChain create_agent on AWS Bedrock (Amazon Nova Pro / Lite)",
      "Reusable agent skills for querying and comparing trials; persistent conversations",
      "Multi-service Docker architecture, with an AWS deployment design (S3, CloudFront, API Gateway, ALB, ECS)",
    ],
    tags: ["LangChain", "MCP", "FastMCP", "AWS Bedrock", "PostgreSQL", "Langfuse", "Docker"],
  },
  {
    title: "Databricks Genie Space Automation",
    subtitle: "Provisioning for natural-language analytics",
    context: "Avasoft",
    description:
      "Automates the path from raw source tables to a ready-to-use Databricks Genie Space, with human review built into the workflow.",
    flow: ["Source tables", "Bronze", "Silver", "Gold", "Genie Space"],
    points: [
      "FastAPI backend and React front-end components",
      "Source-table analysis and automated ETL notebook generation",
      "Human review and approval pauses before provisioning",
      "Genie API, Unity Catalog, Delta Lake and Lakeview dashboard integration",
    ],
    tags: ["Python", "FastAPI", "React", "Databricks", "Unity Catalog", "Delta Lake"],
  },
  {
    title: "Medical Literature RAG Assistant",
    subtitle: "Evidence-grounded answers",
    description:
      "Answers questions from indexed biomedical research articles, and says so when the evidence is insufficient instead of guessing.",
    flow: ["Research papers", "pgvector", "Retrieve", "Grounded answer"],
    points: [
      "Semantic retrieval over indexed biomedical literature",
      "Insufficient-evidence response to reduce unsupported answers",
      "Evaluated with RAGAS: faithfulness, context precision / recall and factual correctness",
    ],
    tags: ["Python", "FastAPI", "LangChain", "pgvector", "Gemini Embeddings", "RAGAS"],
  },
]

const webProjects = [
  {
    title: "Waste Management Marketplace",
    tags: ["Next.js", "MongoDB", "Firebase"],
    image: waste,
    github: "https://github.com/Arul3011/wast-management-app",
    demo: "https://wast-management-app.vercel.app",
  },
  {
    title: "Blog Platform",
    tags: ["React", "Quill", "Node.js"],
    image: blog,
    github: "https://github.com/Arul3011/blogapp",
    demo: "https://blogapp-pi-seven.vercel.app/",
  },
  {
    title: "Real-time Chat Rooms",
    tags: ["React", "Socket.IO"],
    image: chat,
    github: "https://github.com/Arul3011/chat-room",
    demo: "https://chat-room-sand-xi.vercel.app",
  },
  {
    title: "Counseling Predictor",
    tags: ["React", "Python"],
    image: counseling,
    github: "https://github.com/Arul3011/counselingpredictor",
    demo: "https://counselingpredictor.vercel.app/",
  },
  {
    title: "Country Explorer",
    tags: ["React", "REST API"],
    image: country,
    github: "https://github.com/Arul3011/countriesDetails",
    demo: "https://countrydetailss.netlify.app/",
  },
]

function Flow({ steps }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
      {steps.map((s, i) => (
        <span key={s} className="flex items-center gap-1.5">
          <span className="rounded-md border border-brand/30 bg-brand-soft px-2 py-1 text-fg">{s}</span>
          {i < steps.length - 1 && <ChevronRight className="size-3.5 text-brand" aria-hidden />}
        </span>
      ))}
    </div>
  )
}

function AIProjectCard({ p, featured = false, delay = 0 }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className={[
        "relative flex flex-col overflow-hidden rounded-3xl border border-line bg-elev/40 p-6 transition-colors hover:border-line-strong md:p-8",
        featured ? "" : "lg:p-7",
      ].join(" ")}
    >
      {featured && (
        <div aria-hidden className="glow pointer-events-none absolute -right-24 -top-24 size-96 opacity-80" />
      )}

      <div className="relative flex flex-wrap items-center gap-2">
        {featured && (
          <span className="font-mono text-xs uppercase tracking-widest text-brand">Featured</span>
        )}
        {p.context && (
          <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-subtle">
            {p.context}
          </span>
        )}
      </div>

      <h3 className={["relative mt-3 font-display font-semibold tracking-tight text-fg", featured ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"].join(" ")}>
        {p.title}
      </h3>
      <p className="relative mt-1 text-sm text-subtle">{p.subtitle}</p>
      <p className="relative mt-4 max-w-3xl text-sm leading-relaxed text-muted md:text-[15px]">{p.description}</p>

      <div className="relative mt-6">
        <Flow steps={p.flow} />
      </div>

      <ul className={["relative mt-6 grid gap-2.5", featured ? "md:grid-cols-2 md:gap-x-8" : ""].join(" ")}>
        {p.points.map((pt) => (
          <li key={pt} className="flex gap-3 text-sm leading-relaxed text-muted">
            <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
            {pt}
          </li>
        ))}
      </ul>

      <ul className="relative mt-6 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <li key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
            {t}
          </li>
        ))}
      </ul>

      {(p.demo || p.github) && (
        <div className="relative mt-auto flex items-center gap-2 pt-7">
          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-fg px-4 text-sm font-medium text-bg transition-opacity hover:opacity-85"
            >
              Live demo <ArrowUpRight className="size-4" />
            </a>
          )}
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-4 text-sm font-medium text-fg transition-colors hover:bg-elev"
            >
              <Github className="size-4" /> Code
            </a>
          )}
        </div>
      )}
    </Reveal>
  )
}

function WebProjectCard({ p, delay }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-elev/40 transition-colors hover:border-line-strong"
    >
      <div className="aspect-[16/10] overflow-hidden bg-line">
        <img
          src={p.image}
          alt={`${p.title} screenshot`}
          loading="lazy"
          className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h4 className="font-display text-base font-semibold text-fg">{p.title}</h4>
        <p className="mt-1 font-mono text-[11px] text-subtle">{p.tags.join(" · ")}</p>
        <div className="mt-auto flex gap-4 pt-4 text-sm">
          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-fg hover:text-brand">
            Demo <ArrowUpRight className="size-3.5" />
          </a>
          <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-fg">
            <Github className="size-3.5" /> Code
          </a>
        </div>
      </div>
    </Reveal>
  )
}

export default function Portfolio() {
  return (
    <Section id="projects">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading index="02" eyebrow="Selected work" title="AI systems I've built.">
          Retrieval pipelines, agents and the backends behind them — designed to give grounded,
          measurable answers.
        </SectionHeading>

        <AIProjectCard p={aiProjects[0]} featured />
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {aiProjects.slice(1).map((p, i) => (
            <AIProjectCard key={p.title} p={p} delay={i * 100} />
          ))}
        </div>

        <Reveal className="mt-24 mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">Earlier work</p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-fg md:text-3xl">
              Full-stack web projects
            </h3>
          </div>
          <a
            href={site.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-fg"
          >
            More on GitHub
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {webProjects.map((p, i) => (
            <WebProjectCard key={p.title} p={p} delay={(i % 3) * 80} />
          ))}
        </div>
      </div>
    </Section>
  )
}
