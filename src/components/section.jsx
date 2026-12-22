import { useEffect, useRef, useState } from "react"
import { cn } from "../lib/uitils"

const REVEAL_MS = 700

/**
 * Fades its children in the first time they scroll into view.
 * Once the fade has finished, the reveal class and delay are dropped so the
 * element's own hover transitions work normally.
 */
export function Reveal({ as: Tag = "div", delay = 0, className, style, children, ...props }) {
  const ref = useRef(null)
  const [phase, setPhase] = useState("hidden") // hidden -> visible -> done

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === "undefined") {
      setPhase("done")
      return
    }
    let timer
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect()
          setPhase("visible")
          timer = setTimeout(() => setPhase("done"), delay + REVEAL_MS + 50)
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [delay])

  return (
    <Tag
      ref={ref}
      className={cn(phase !== "done" && "reveal", phase === "visible" && "is-visible", className)}
      style={phase === "done" ? style : { ...style, transitionDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  )
}

/** CSS-only entrance animation for above-the-fold content (no JS or observer needed). */
export function FadeIn({ delay = 0, className, style, children, ...props }) {
  return (
    <div className={cn("fade-in", className)} style={{ ...style, animationDelay: `${delay}ms` }} {...props}>
      {children}
    </div>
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
