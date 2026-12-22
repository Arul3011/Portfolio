import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { ModeToggle } from "./toogleMenu"
import { navLinks, site } from "../lib/site"
import { cn } from "../lib/uitils"

export default function Header() {
  const [activeSection, setActiveSection] = useState("home")
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY + 120
      let current = "home"
      for (const { id } of navLinks) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) current = id
      }
      setActiveSection(current)
      setScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close the mobile menu on Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div
        className={cn(
          "mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border px-3 pl-5 transition-all duration-300",
          scrolled || open
            ? "border-line bg-bg/75 shadow-lg shadow-black/5 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        )}
      >
        <a href="#home" className="font-mono text-sm font-medium tracking-tight text-fg">
          <span className="text-brand">&lt;</span>
          {site.shortName}
          <span className="text-brand"> /&gt;</span>
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeSection === id ? "true" : undefined}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm transition-colors",
                activeSection === id ? "bg-brand-soft text-fg" : "text-muted hover:text-fg"
              )}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden sm:inline-flex h-9 items-center rounded-full bg-fg px-4 text-sm font-medium text-bg transition-opacity hover:opacity-85"
          >
            Let's talk
          </a>
          <ModeToggle />
          <button
            type="button"
            className="md:hidden inline-flex size-9 items-center justify-center rounded-full border border-line text-fg"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu: `inert` keeps the closed menu out of the tab order and accessibility tree */}
      <div
        inert={!open}
        className={cn(
          "md:hidden mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-line bg-bg/95 backdrop-blur-xl transition-all duration-300",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0 border-transparent pointer-events-none"
        )}
      >
        <nav className="flex flex-col p-2" aria-label="Mobile">
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-2xl px-4 py-3 text-base transition-colors",
                activeSection === id ? "bg-brand-soft text-fg" : "text-muted hover:text-fg"
              )}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
