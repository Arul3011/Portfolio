import { BrainCircuit, Cloud, Code2, Compass, Database, LayoutTemplate, ServerCog, Workflow } from "lucide-react"
import { Reveal, Section, SectionHeading } from "./section"

// pro: true  -> used in professional work at Avasoft
// pro: false -> used in personal / academic projects
const groups = [
  {
    title: "Generative AI & LLMs",
    Icon: BrainCircuit,
    skills: [
      ["RAG & Agentic RAG", true],
      ["LLM API integration", true],
      ["Embedding models", true],
      ["AI agents", true],
      ["Hybrid & semantic search", false],
      ["RRF & reranking", false],
      ["Prompt & context engineering", false],
      ["Conversation memory", false],
      ["Structured outputs", false],
      ["LLM evaluation", false],
    ],
  },
  {
    title: "AI Frameworks & Tools",
    Icon: Workflow,
    skills: [
      ["LangChain", true],
      ["LangGraph", true],
      ["MCP / FastMCP", false],
      ["RAGAS", false],
      ["Langfuse", false],
      ["OpenRouter", false],
      ["Gemini Embeddings", false],
    ],
  },
  {
    title: "Backend",
    Icon: ServerCog,
    skills: [
      ["FastAPI", true],
      ["REST API design", true],
      ["Pydantic", false],
      ["Async programming", false],
      ["Service / repository patterns", false],
      ["Testing & debugging", true],
    ],
  },
  {
    title: "Languages",
    Icon: Code2,
    skills: [
      ["Python", true],
      ["SQL", true],
      ["JavaScript", false],
      ["TypeScript", false],
    ],
  },
  {
    title: "Databases",
    Icon: Database,
    skills: [
      ["PostgreSQL", true],
      ["pgvector", true],
      ["ChromaDB", false],
      ["Databricks", true],
      ["Schema design", false],
    ],
  },
  {
    title: "Cloud & DevOps",
    Icon: Cloud,
    skills: [
      ["Docker", true],
      ["CI/CD", true],
      ["AWS Bedrock (Nova Pro / Lite)", false],
      ["AWS S3, ECS, ECR", false],
      ["CloudFront, API Gateway, ALB", false],
      ["Git & GitHub", false],
    ],
  },
  {
    title: "Frontend",
    Icon: LayoutTemplate,
    skills: [
      ["React.js", true],
      ["HTML & CSS", false],
      ["Tailwind CSS", false],
      ["Next.js", false],
      ["Node.js & Express", false],
    ],
  },
]

const exploring = [
  "Rust & Tokio",
  "Multi-agent orchestration",
  "AI agent security",
  "AWS Bedrock Guardrails",
  "Distributed systems",
  "Database sharding",
  "Consistent hashing",
  "Redis",
  "Load balancing",
  "Microservices",
]

function Chip({ name, pro }) {
  return (
    <li
      className={[
        "rounded-full border px-3 py-1.5 text-[13px]",
        pro ? "border-brand/40 bg-brand-soft text-fg" : "border-line text-muted",
      ].join(" ")}
    >
      {name}
    </li>
  )
}

export default function Skills() {
  return (
    <Section id="skills">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading index="03" eyebrow="Skills" title="My toolkit.">
          Highlighted skills are ones I used in professional work at Avasoft; the rest come from
          personal and academic projects.
        </SectionHeading>

        <Reveal className="mb-8 flex flex-wrap gap-5 text-xs text-muted">
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-full border border-brand/40 bg-brand-soft" /> Professional experience
          </span>
          <span className="flex items-center gap-2">
            <span className="size-3 rounded-full border border-line-strong" /> Project experience
          </span>
        </Reveal>

        <div className="columns-1 gap-5 md:columns-2 lg:columns-3 [&>*]:mb-5">
          {groups.map(({ title, Icon, skills }, gi) => (
            <Reveal
              key={title}
              delay={(gi % 3) * 80}
              className="break-inside-avoid rounded-3xl border border-line bg-elev/40 p-6"
            >
              <div className="flex items-center gap-3">
                <div className="inline-flex size-9 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="size-[18px]" />
                </div>
                <h3 className="font-display text-base font-semibold text-fg">{title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {skills.map(([name, pro]) => (
                  <Chip key={name} name={name} pro={pro} />
                ))}
              </ul>
            </Reveal>
          ))}

          <Reveal className="break-inside-avoid rounded-3xl border border-dashed border-line-strong p-6">
            <div className="flex items-center gap-3">
              <div className="inline-flex size-9 items-center justify-center rounded-xl border border-line text-muted">
                <Compass className="size-[18px]" />
              </div>
              <h3 className="font-display text-base font-semibold text-fg">Currently exploring</h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {exploring.map((s) => (
                <li key={s} className="rounded-full border border-dashed border-line-strong px-3 py-1.5 text-[13px] text-subtle">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
