import { ArrowUp, Github, Instagram, Linkedin, Twitter } from "lucide-react"
import { navLinks, site } from "../lib/site"

const socials = [
  { href: site.socials.github, label: "GitHub", Icon: Github },
  { href: site.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: site.socials.x, label: "X (Twitter)", Icon: Twitter },
  { href: site.socials.instagram, label: "Instagram", Icon: Instagram },
]

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <a href="#home" className="font-mono text-sm font-medium text-fg">
              <span className="text-brand">&lt;</span>
              {site.shortName}
              <span className="text-brand"> /&gt;</span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-muted">
              {site.role} based in {site.location}. Building Agentic AI, RAG systems and the backends behind them.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
            {navLinks.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className="text-sm text-muted transition-colors hover:text-fg">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex gap-1">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-line pt-6 text-xs text-subtle">
          <p>
            © {new Date().getFullYear()} {site.name}. Built with React &amp; Tailwind CSS.
          </p>
          <a href="#home" className="inline-flex items-center gap-1.5 transition-colors hover:text-fg">
            Back to top <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
