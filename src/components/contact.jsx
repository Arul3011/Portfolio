import { useState } from "react"
import { ArrowUpRight, Check, Copy, Linkedin, Mail, Phone, Send } from "lucide-react"
import { Reveal, Section, SectionHeading } from "./section"
import { site } from "../lib/site"

const fieldClass =
  "w-full rounded-xl border border-line-strong bg-bg px-4 py-3 text-sm text-fg placeholder:text-subtle outline-none transition focus:border-brand focus:ring-4 focus:ring-brand-soft"

const channels = [
  { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { Icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  { Icon: Linkedin, label: "LinkedIn", value: "arul-y", href: site.socials.linkedin, external: true },
]

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  // No back-end: open the visitor's mail app with the message filled in,
  // and show a fallback in case no mail app is set up.
  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    const subject = `Portfolio enquiry from ${form.name}`
    const body = `${form.message}\n\n— ${form.name} (${form.email})`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <Section id="contact">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading index="05" eyebrow="Contact" title="Let's build something together.">
          Have a role, a project or just a question? My inbox is open — I usually reply within a day.
        </SectionHeading>

        <div className="grid gap-6 md:grid-cols-[1fr_1.3fr]">
          <Reveal className="flex flex-col gap-3">
            {channels.map(({ Icon, label, value, href, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-elev/40 p-5 transition-colors hover:border-line-strong"
              >
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[11px] uppercase tracking-widest text-subtle">{label}</span>
                  <span className="block truncate text-sm font-medium text-fg">{value}</span>
                </span>
                <ArrowUpRight className="size-4 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
              </a>
            ))}

            <button
              type="button"
              onClick={copyEmail}
              className="mt-1 inline-flex items-center gap-2 self-start rounded-full px-2 py-1 text-sm text-muted transition-colors hover:text-fg"
            >
              {copied ? <Check className="size-4 text-brand" /> : <Copy className="size-4" />}
              {copied ? "Email copied" : "Copy email address"}
            </button>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={handleSubmit} className="rounded-3xl border border-line bg-elev/40 p-6 md:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs font-medium text-muted">Name</span>
                  <input
                    className={fieldClass}
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-medium text-muted">Email</span>
                  <input
                    className={fieldClass}
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-2 block text-xs font-medium text-muted">Message</span>
                <textarea
                  className={`${fieldClass} min-h-40 resize-y`}
                  name="message"
                  placeholder="Tell me a little about what you have in mind…"
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </label>
              <button
                type="submit"
                className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-medium text-brand-fg transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                Send message <Send className="size-4" />
              </button>
              <p role="status" className="mt-4 text-sm text-muted">
                {sent && (
                  <>
                    Your email app should open with the message ready to send. If nothing opened,
                    email me directly at{" "}
                    <a href={`mailto:${site.email}`} className="font-medium text-brand underline-offset-4 hover:underline">
                      {site.email}
                    </a>
                    .
                  </>
                )}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
