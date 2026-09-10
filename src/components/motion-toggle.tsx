import { useEffect, useState } from "react"
import { Pause, Play } from "@phosphor-icons/react/dist/ssr"

const STORAGE_KEY = "ray-motion"

/**
 * Lets visitors stop every looping animation on the site (WCAG 2.2.2 Pause, Stop, Hide).
 * Sets data-motion="off" on <html>; styles.css halts animations from there.
 */
export function MotionToggle() {
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === "off") {
      setPaused(true)
      document.documentElement.dataset["motion"] = "off"
    }
  }, [])

  const toggle = () => {
    const next = !paused
    setPaused(next)
    if (next) {
      document.documentElement.dataset["motion"] = "off"
      window.localStorage.setItem(STORAGE_KEY, "off")
    } else {
      delete document.documentElement.dataset["motion"]
      window.localStorage.setItem(STORAGE_KEY, "on")
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={paused}
      className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[var(--color-baltic-sea-700)] px-3 py-1.5 text-xs font-medium text-[var(--color-baltic-sea-300)] transition-colors hover:border-[var(--color-keppel-500)] hover:text-[var(--color-keppel-600)]"
    >
      {paused ? <Play className="h-3.5 w-3.5" weight="fill" /> : <Pause className="h-3.5 w-3.5" weight="fill" />}
      {paused ? "Play animations" : "Pause animations"}
    </button>
  )
}
