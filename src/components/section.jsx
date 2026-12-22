import { useEffect, useRef } from "react"
import { cn } from "../lib/uitils"

/** Fades its children in the first time they scroll into view. */
export function Reveal({ as: Tag = "div", delay = 0, className, children, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible")
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }} {...props}>
      {children}
    </Tag>
  )
}

/** Numbered section heading: "01 / Projects" eyebrow, title and optional intro. */
export function SectionHeading({ index, eyebrow, title, children }) {
  return (
    <Reveal className="mb-12 md:mb-16 max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand mb-4">
        <span className="text-subtle">{index} /</span> {eyebrow}
      </p>
      <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-fg">{title}</h2>
      {children && <p className="mt-4 text-muted text-base md:text-lg leading-relaxed">{children}</p>}
    </Reveal>
  )
}

export function Section({ id, className, children }) {
  return (
    <section id={id} className={cn("relative py-24 md:py-32 border-t border-line", className)}>
      {children}
    </section>
  )
}
