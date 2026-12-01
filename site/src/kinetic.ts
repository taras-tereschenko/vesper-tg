// Allo's weight and roundness axes, driven by the pointer: a glyph swells and rounds off as the pointer nears
// it and eases back when it leaves. Each glyph sits in a cell measured at rest, so a heavier one never pushes
// its neighbours sideways; the peak stays low enough that it doesn't run into them.

const rest = { wght: 620, rond: 12 }
const peak = { wght: 760, rond: 70 }

type Glyph = { el: HTMLElement; x: number; y: number; t: number }

export function kinetic(root: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {}

  const glyphs: Glyph[] = [...root.querySelectorAll<HTMLElement>("[data-glyph]")].map((el) => ({ el, x: 0, y: 0, t: 0 }))
  let pointer: { x: number; y: number } | null = null
  let radius = 120
  let frame = 0

  const measure = () => {
    for (const g of glyphs) g.el.style.width = ""
    for (const g of glyphs) {
      const box = g.el.getBoundingClientRect()
      g.el.style.width = `${box.width}px`
      g.x = box.left + box.width / 2 + scrollX
      g.y = box.top + box.height / 2 + scrollY
    }
    radius = (parseFloat(getComputedStyle(glyphs[0]?.el ?? root).fontSize) || 200) * 0.6
  }

  const tick = () => {
    let moving = false
    for (const g of glyphs) {
      const target = pointer ? Math.exp(-((Math.hypot(pointer.x - g.x, pointer.y - g.y) / radius) ** 2)) : 0
      g.t += (target - g.t) * 0.16
      if (Math.abs(target - g.t) > 0.002) moving = true
      const wght = rest.wght + (peak.wght - rest.wght) * g.t
      const rond = rest.rond + (peak.rond - rest.rond) * g.t
      g.el.style.fontVariationSettings = `"wght" ${wght.toFixed(1)}, "ROND" ${rond.toFixed(1)}`
    }
    frame = moving ? requestAnimationFrame(tick) : 0
  }
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick)
  }

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return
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
  document.fonts?.ready.then(measure)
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
