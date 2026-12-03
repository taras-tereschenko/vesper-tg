// Allo's roundness axis, driven by a mouse: glyphs round off fully as the pointer nears them and ease back
// when it leaves. Only roundness moves: unlike weight it doesn't change a glyph's width, so nothing on the
// line shifts.

const rest = { wght: 760, rond: 30 }
const peak = { wght: 760, rond: 100 }

type Glyph = { el: HTMLElement; x: number; y: number; t: number; target: number }

export function kinetic(root: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover)").matches) return () => {}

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

  const measure = () => {
    for (const g of glyphs) {
      const box = g.el.getBoundingClientRect()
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

  const tick = () => {
    let moving = false
    for (const g of glyphs) {
      let target = 0
      if (pointer) {
        const d = Math.hypot(pointer.x - g.x, pointer.y - g.y)
        target = Math.exp(-((d / radius) ** 2))
      }
      g.t += (target - g.t) * 0.14
      if (Math.abs(target - g.t) > 0.002) moving = true
      paint(g)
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
  glyphs.forEach(paint)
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
