import portrait from "/my.jpg"
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { FadeIn } from "./section"
import { site } from "../lib/site"

const stats = [
  { value: "Now", label: "Junior GenAI Engineer, NeuLeap AI" },
  { value: "9 mo", label: "AI Platform Engineer, Avasoft" },
  { value: "4", label: "AI & RAG systems built" },
  { value: "B.Tech", label: "Computer Science graduate" },
]

const socials = [
  { href: site.socials.github, label: "GitHub", Icon: Github },
  { href: site.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: `mailto:${site.email}`, label: "Email", Icon: Mail },
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">
      {/* background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid" />
      <div aria-hidden className="glow pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-14 md:grid-cols-[1.35fr_1fr]">
          <div>
            <FadeIn>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-elev/60 px-3 py-1 text-xs text-muted backdrop-blur">
                <span className="relative flex size-2">
                  <span className="animate-ping-soft absolute inline-flex size-full rounded-full bg-brand" />
                  <span className="relative inline-flex size-2 rounded-full bg-brand" />
                </span>
                Junior GenAI Engineer at <span className="text-fg">NeuLeap AI</span>
              </span>
            </FadeIn>

            <FadeIn delay={80}>
              <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-fg sm:text-6xl md:text-7xl">
                Hi, I'm {site.shortName}.
                <br />
                <span className="text-muted">I build AI systems that </span>
                <span className="bg-gradient-to-r from-brand to-sky-600 dark:to-sky-400 bg-clip-text text-transparent">
                  reason over real data.
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={160}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                Building intelligent AI applications with Agentic AI, RAG, Python backends and scalable
                system architectures — from retrieval pipelines and LLM agents to the FastAPI services
                that run them.
              </p>
            </FadeIn>

            <FadeIn delay={240} className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-brand-fg transition-transform hover:-translate-y-0.5"
              >
                View my work
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={site.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-6 text-sm font-medium text-fg transition-colors hover:bg-elev"
              >
                <Download className="size-4" />
                Download CV
              </a>
              <div className="ml-1 flex items-center gap-1">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-elev hover:text-fg"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                ))}
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={200} className="relative mx-auto w-full max-w-[340px] md:max-w-none">
            <div aria-hidden className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-brand/30 via-transparent to-sky-400/20 blur-2xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-elev">
              <img src={portrait} alt={`Portrait of ${site.name}`} className="size-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="absolute -bottom-5 -left-4 md:-left-8 rounded-2xl border border-line bg-elev/90 px-4 py-3 shadow-xl backdrop-blur">
              <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">Based in</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-fg">
                <MapPin className="size-3.5 text-brand" />
                {site.location}
              </p>
            </div>
          </FadeIn>
        </div>

        <FadeIn
          delay={320}
          className="mt-20 grid grid-cols-2 overflow-hidden rounded-2xl border border-line md:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={[
                "bg-elev/40 px-6 py-6",
                i % 2 === 1 ? "border-l border-line" : "",
                i >= 2 ? "border-t border-line md:border-t-0" : "",
                i === 2 ? "md:border-l" : "",
              ].join(" ")}
            >
              <p className="font-display text-3xl font-semibold tracking-tight text-fg">{s.value}</p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </FadeIn>
      </div>
    </section>
  )
}
