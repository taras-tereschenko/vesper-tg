import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui-sdk/solid/button"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ui-sdk/solid/segmented-control"
import { createEffect, createMemo, createSignal, For, onSettled, Show } from "solid-js"
import type { Variant } from "./content"
import { MacShot } from "./Shots"
import coverage from "./shots/coverage.json"
import cleanIndex from "./shots/mac-clean-group-index.png?url"
import patternIndex from "./shots/mac-pattern-group-index.png?url"
import { swatches } from "./swatches"
import { color, ease } from "./tokens.stylex"

const indexUrl: Record<Variant, string> = { clean: cleanIndex, pattern: patternIndex }
const maps = new Map<Variant, Promise<ImageData | null>>()

// Each pixel of an index map holds the 1-based swatch it's painted with (scripts/prepare.mjs).
function loadIndex(variant: Variant) {
  let map = maps.get(variant)
  if (!map) {
    map = fetch(indexUrl[variant])
      .then((response) => response.blob())
      .then((blob) => createImageBitmap(blob, { colorSpaceConversion: "none", premultiplyAlpha: "none" }))
      .then((bitmap) => {
        const canvas = new OffscreenCanvas(bitmap.width, bitmap.height)
        const context = canvas.getContext("2d", { willReadFrequently: true })!
        context.drawImage(bitmap, 0, 0)
        return context.getImageData(0, 0, bitmap.width, bitmap.height)
      })
      // Without the map the window just stays undimmed; the readout still works.
      .catch(() => null)
    maps.set(variant, map)
  }
  return map
}

function paint(canvas: HTMLCanvasElement, map: ImageData, index: number) {
  if (canvas.width !== map.width) {
    canvas.width = map.width
    canvas.height = map.height
  }
  const context = canvas.getContext("2d")!
  const out = context.createImageData(map.width, map.height)
  const src = map.data
  const dst = new Uint32Array(out.data.buffer)
  // Little-endian ABGR: the page colour, #080808, at 82%.
  const dim = (209 << 24) | (8 << 16) | (8 << 8) | 8
  for (let p = 0, i = 0; p < dst.length; p++, i += 4) {
    if (src[i] !== index && src[i + 3] !== 0) dst[p] = dim
  }
  context.putImageData(out, 0, 0)
}

const pct = (n: number) => (n === 0 ? "Not in this window" : n < 0.1 ? "Under 0.1% of this window" : `${n.toFixed(n < 1 ? 2 : 1)}% of this window`)

export function Inspector(props: { variant: Variant }) {
  const [pinned, setPinned] = createSignal<string | null>(null)
  const [hovered, setHovered] = createSignal<string | null>(null)
  const [copied, setCopied] = createSignal(false)
  const [demo, setDemo] = createSignal<string | null>(null)
  const active = createMemo(() => hovered() ?? pinned() ?? demo())
  const swatch = createMemo(() => swatches.find((s) => s.hex === active()))
  const share = createMemo(() => {
    const i = swatches.findIndex((s) => s.hex === active())
    return i < 0 ? 0 : coverage[props.variant][i]
  })
  let canvas: HTMLCanvasElement | undefined
  let root: HTMLDivElement | undefined
  let timer: ReturnType<typeof setTimeout> | undefined

  createEffect(
    () => [active(), props.variant] as const,
    ([hex, variant]) => {
      if (!hex || !canvas) return
      const index = swatches.findIndex((s) => s.hex === hex) + 1
      const target = canvas
      loadIndex(variant).then((map) => {
        if (map && active() === hex && props.variant === variant) paint(target, map, index)
      })
    },
  )

  onSettled(() => {
    const warm = () => loadIndex(props.variant)
    const id = "requestIdleCallback" in window ? requestIdleCallback(warm, { timeout: 4000 }) : setTimeout(warm, 2000)

    // The first time the window is mostly on screen, light two colours briefly to show what the strip does.
    // Any pointer or key input ends it, and it never runs with Reduce Motion.
    const steps: ReturnType<typeof setTimeout>[] = []
    let touched = false
    const stop = () => {
      touched = true
      steps.forEach(clearTimeout)
      setDemo(null)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || touched) return
        observer.disconnect()
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
        loadIndex(props.variant).then(() => {
          if (touched) return
          steps.push(setTimeout(() => setDemo("#FFC799"), 500))
          steps.push(setTimeout(() => setDemo("#1B2421"), 1700))
          steps.push(setTimeout(() => setDemo(null), 2900))
        })
      },
      { threshold: 0.6 },
    )
    if (root) observer.observe(root)
    addEventListener("pointerdown", stop, { once: true })
    addEventListener("keydown", stop, { once: true })
    root?.addEventListener("pointerenter", stop, { once: true })

    return () => {
      "cancelIdleCallback" in window ? cancelIdleCallback(id as number) : clearTimeout(id as number)
      observer.disconnect()
      steps.forEach(clearTimeout)
      removeEventListener("pointerdown", stop)
      removeEventListener("keydown", stop)
    }
  })

  const copy = async () => {
    const hex = active()
    if (!hex) return
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(hex)
      setCopied(true)
      timer = setTimeout(() => setCopied(false), 1400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div {...stylex.attrs(styles.inspector)} ref={(el) => (root = el)}>
      <div {...stylex.attrs(styles.window)}>
        <MacShot variant={props.variant} />
        <canvas
          ref={(el) => (canvas = el)}
          {...stylex.attrs(styles.overlay, active() ? styles.overlayOn : styles.overlayOff)}
          aria-hidden="true"
        />
      </div>

      <div
        {...stylex.attrs(styles.strip)}
        onPointerLeave={() => setHovered(null)}
        onKeyDown={() => setHovered(null)}
      >
        <SegmentedControl
          {...stylex.attrs(styles.swatches)}
          aria-label="Colour to light up"
          value={pinned()}
          onValueChange={(next) => {
            setPinned(next)
            setCopied(false)
          }}
        >
          <For each={swatches}>
            {(s) => (
              <SegmentedControlItem
                {...stylex.attrs(styles.swatch, active() === s.hex && styles.lit)}
                value={s.hex}
                style={{ "background-color": s.hex }}
                aria-label={s.hex}
                onPointerEnter={(event: PointerEvent) => event.pointerType === "mouse" && setHovered(s.hex)}
              />
            )}
          </For>
        </SegmentedControl>
      </div>

      <div {...stylex.attrs(styles.readout)}>
        <Show
          when={swatch()}
          fallback={<p {...stylex.attrs(styles.hint)}>Point at a colour to light up every pixel Telegram paints with it.</p>}
        >
          {(s) => (
            <>
              <span {...stylex.attrs(styles.hex)} translate="no">
                {s().hex}
              </span>
              <span {...stylex.attrs(styles.what)}>
                <span {...stylex.attrs(styles.role)}>{s().role}</span>
                <span {...stylex.attrs(styles.source)} translate="no">
                  {s().vesper.startsWith("a deeper") ? `Not Vesper's: ${s().vesper}` : `${s().vesper} in Vesper`}
                </span>
              </span>
              <span {...stylex.attrs(styles.share)}>{pct(share())}</span>
              <Button {...stylex.attrs(styles.copy)} onClick={copy} aria-label={`Copy ${s().hex}`}>
                {copied() ? "Copied" : "Copy"}
              </Button>
            </>
          )}
        </Show>
      </div>
    </div>
  )
}

const narrow = "@media (max-width: 719px)"

const styles = stylex.create({
  // Sized so the window, the strip and the readout fit on screen together.
  inspector: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    gap: 18,
    width: {
      default: "min(100%, calc((100svh - 200px) * 2200 / 1440))",
      [narrow]: "100%",
    },
    minWidth: {
      default: "min(100%, 720px)",
      [narrow]: 0,
    },
    marginInline: "auto",
  },
  window: {
    position: "relative",
    display: "grid",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    zIndex: 2,
    pointerEvents: "none",
    transitionProperty: "opacity",
    transitionDuration: "200ms",
    transitionTimingFunction: ease.out,
  },
  overlayOn: { opacity: 1 },
  overlayOff: { opacity: 0 },
  strip: {
    display: "grid",
  },
  swatches: {
    display: "grid",
    gridTemplateColumns: {
      default: "repeat(15, minmax(0, 1fr))",
      [narrow]: "repeat(8, minmax(0, 1fr))",
    },
    gap: 4,
  },
  swatch: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    padding: 0,
    height: {
      default: 40,
      [narrow]: 36,
    },
    borderRadius: 8,
    cursor: "pointer",
    boxShadow: {
      default: "inset 0 0 0 1px rgb(255 255 255 / 0.06)",
      ":is([data-checked])": `inset 0 0 0 1px rgb(255 255 255 / 0.06), 0 0 0 2px ${color.page}, 0 0 0 3px ${color.text}`,
    },
    translate: {
      default: "0 0",
      "@media (hover: hover)": { ":hover": "0 -3px" },
    },
    transitionProperty: "translate, box-shadow",
    transitionDuration: "180ms",
    transitionTimingFunction: ease.out,
  },
  lit: {
    translate: "0 -4px",
  },
  readout: {
    display: "grid",
    gridTemplateColumns: {
      default: "88px minmax(0, 1fr) auto auto",
      [narrow]: "auto minmax(0, 1fr) auto",
    },
    alignItems: "center",
    columnGap: 16,
    rowGap: 4,
    minHeight: 48,
  },
  hint: {
    gridColumn: "1 / -1",
    fontSize: 14,
    color: color.faint,
  },
  hex: {
    fontSize: 15,
    fontWeight: 600,
    fontVariantNumeric: "tabular-nums",
    color: color.text,
  },
  what: {
    display: "grid",
    minWidth: 0,
  },
  role: {
    fontSize: 14,
    color: color.text,
  },
  source: {
    fontSize: 13,
    color: color.faint,
    overflowWrap: "anywhere",
  },
  share: {
    fontSize: 13,
    fontVariantNumeric: "tabular-nums",
    color: color.muted,
    gridColumn: {
      default: "auto",
      [narrow]: "2",
    },
    gridRow: {
      default: "auto",
      [narrow]: "2",
    },
  },
  copy: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    paddingBlock: 5,
    paddingInline: 12,
    borderRadius: 8,
    backgroundColor: {
      default: color.bar,
      "@media (hover: hover)": { ":hover": color.selection },
    },
    color: color.text,
    fontFamily: "inherit",
    fontSize: 13,
    fontWeight: 500,
    minWidth: 72,
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
})
