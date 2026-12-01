// Allo's weight and roundness axes, driven by the pointer: each glyph swells and rounds off as the pointer
// nears it, and eases back when it leaves. Every glyph sits in a cell measured at its resting weight, so a
// heavier neighbour never pushes the others sideways.

const rest = { wght: 620, rond: 12 }
const peak = { wght: 900, rond: 100 }

type Glyph = { el: HTMLElement; x: number; y: number; t: number; target: number }

export function kinetic(root: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {}

  const glyphs: Glyph[] = [...root.querySelectorAll<HTMLElement>("[data-glyph]")].map((el) => ({
    el,
    x: 0,
    y: 0,
    t: 0,
    target: 0,
  }))
  let pointer: { x: number; y: number } | null = null
  let radius = 160
  let frame = 0
  let wave: number | null = null

  const measure = () => {
    for (const g of glyphs) g.el.style.width = ""
    for (const g of glyphs) {
      const box = g.el.getBoundingClientRect()
      g.el.style.width = `${box.width}px`
      g.x = box.left + box.width / 2 + scrollX
      g.y = box.top + box.height / 2 + scrollY
    }
    const size = parseFloat(getComputedStyle(glyphs[0]?.el ?? root).fontSize) || 160
    radius = size * 0.95
  }

  const paint = (g: Glyph) => {
    const wght = rest.wght + (peak.wght - rest.wght) * g.t
    const rond = rest.rond + (peak.rond - rest.rond) * g.t
    g.el.style.fontVariationSettings = `"wght" ${wght.toFixed(1)}, "ROND" ${rond.toFixed(1)}`
  }

  const tick = (now: number) => {
    let moving = false
    for (const g of glyphs) {
      let target = 0
      if (pointer) {
        const d = Math.hypot(pointer.x - g.x, pointer.y - g.y)
        target = Math.exp(-((d / radius) ** 2))
      }
      if (wave !== null) {
        // The load wave: a crest that crosses the poster from left to right once.
        const crest = ((now - wave) / 1400) * (innerWidth + radius * 4) - radius * 2
        target = Math.max(target, Math.exp(-(((g.x - scrollX - crest) / (radius * 1.4)) ** 2)) * 0.85)
      }
      g.t += (target - g.t) * 0.14
      if (Math.abs(target - g.t) > 0.002) moving = true
      paint(g)
    }
    if (wave !== null && now - wave > 1400) wave = null
    frame = moving || wave !== null ? requestAnimationFrame(tick) : 0
  }
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick)
  }

  const onMove = (event: PointerEvent) => {
    pointer = { x: event.pageX, y: event.pageY }
    wake()
  }
  const onLeave = () => {
    pointer = null
    wake()
  }
  const onResize = () => {
    measure()
    wake()
  }

  measure()
  glyphs.forEach(paint)
  document.fonts?.ready.then(() => {
    measure()
    setTimeout(() => {
      wave = performance.now()
      wake()
    }, 350)
  })
  root.addEventListener("pointermove", onMove)
  root.addEventListener("pointerleave", onLeave)
  addEventListener("resize", onResize)

  return () => {
    cancelAnimationFrame(frame)
    root.removeEventListener("pointermove", onMove)
    root.removeEventListener("pointerleave", onLeave)
    removeEventListener("resize", onResize)
  }
}
