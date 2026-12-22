import { useState } from "react"
import { Moon, Sun } from "lucide-react"

// The initial class on <html> is set by an inline script in index.html (dark by default).
export function ModeToggle() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  )

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark"
    setTheme(next)
    localStorage.setItem("theme", next)
    document.documentElement.classList.toggle("dark", next === "dark")
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "dark" ? "#09090b" : "#fafaf9")
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="relative inline-flex size-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:text-fg hover:border-line-strong focus-visible:outline-2 focus-visible:outline-brand"
    >
      <Sun className="size-4 transition-all dark:scale-0 dark:-rotate-90" />
      <Moon className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
    </button>
  )
}
