import { Briefcase, GraduationCap } from "lucide-react"
import { Reveal, Section, SectionHeading } from "./section"

const work = [
  {
    role: "Junior GenAI Engineer",
    company: "NeuLeap AI",
    period: "Oct 2026 — Present",
    current: true,
    points: ["Building Generative AI and agentic applications as part of the NeuLeap AI engineering team."],
    tags: ["Generative AI", "Agentic AI", "LLMs"],
  },
  {
    role: "AI Platform Engineer",
    company: "Avasoft",
    period: "Dec 2025 — Aug 2026",
    duration: "9 months",
    points: [
      "Built AI-powered backend applications with Python and FastAPI, designing and integrating REST APIs.",
      "Implemented Retrieval-Augmented Generation, integrating LLMs, embedding models and vector databases (PostgreSQL + pgvector).",
      "Developed agent workflows with LangChain and LangGraph.",
      "Contributed to Databricks automation and provisioning workflows.",
      "Integrated external APIs, backend services and React-based front-ends.",
      "Took part in testing, debugging and deployment with Docker and CI/CD.",
    ],
    tags: ["Python", "FastAPI", "RAG", "LangGraph", "pgvector", "Databricks", "Docker"],
  },
]

const education = [
  {
    title: "B.Tech, Computer Science & Business Systems",
    place: "KIT – Kalaignar Karunanidhi Institute of Technology, Coimbatore",
    period: "2023 — 2026",
  },
  {
    title: "Diploma, Computer Science Engineering",
    place: "Christ the King Polytechnic College, Coimbatore",
    period: "2020 — 2023",
  },
]

export default function Experience() {
  return (
    <Section id="experience">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading index="01" eyebrow="Experience" title="Where I've worked and studied." />

        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          {/* Work */}
          <div className="space-y-5">
            {work.map((job) => (
              <Reveal
                as="article"
                key={job.company}
                className={[
                  "rounded-3xl border bg-elev/40 p-6 md:p-8",
                  job.current ? "border-brand/40" : "border-line",
                ].join(" ")}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                      <Briefcase className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-fg md:text-2xl">{job.role}</h3>
                      <p className="text-sm text-muted">{job.company}</p>
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-mono text-xs uppercase tracking-widest text-subtle">{job.period}</p>
                    {job.current ? (
                      <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-0.5 text-xs text-brand">
                        <span className="size-1.5 rounded-full bg-brand" /> Current role
                      </span>
                    ) : (
                      <p className="mt-1 text-sm text-muted">{job.duration}</p>
                    )}
                  </div>
                </div>

                <ul className="mt-7 space-y-3">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted md:text-[15px]">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                      {p}
                    </li>
                  ))}
                </ul>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          {/* Education */}
          <Reveal delay={120}>
            <h3 className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-subtle">
              <GraduationCap className="size-4 text-brand" /> Education
            </h3>
            <ol className="relative border-l border-line">
              {education.map((e) => (
                <li key={e.title} className="relative pb-10 pl-7 last:pb-0">
                  <span aria-hidden className="absolute -left-[5px] top-1.5 size-2.5 rounded-full border-2 border-brand bg-bg" />
                  <p className="font-mono text-xs uppercase tracking-widest text-subtle">{e.period}</p>
                  <h4 className="mt-2 font-display text-lg font-semibold text-fg">{e.title}</h4>
                  <p className="mt-1 text-sm text-muted">{e.place}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
