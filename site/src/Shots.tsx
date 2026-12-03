import * as stylex from "@stylexjs/stylex"
import { createSignal, For, onSettled } from "solid-js"
import type { Variant } from "./content"
import { ease } from "./tokens.stylex"

const urls = import.meta.glob<string>("./shots/*.{avif,webp}", { eager: true, query: "?url", import: "default" })

const sources = (name: string, ext: "avif" | "webp") =>
  Object.entries(urls)
    .flatMap(([path, url]) => {
      const match = path.match(new RegExp(`/${name}-(\\d+)\\.${ext}$`))
      return match ? [{ url, width: Number(match[1]) }] : []
    })
    .sort((a, b) => a.width - b.width)

const srcset = (name: string, ext: "avif" | "webp") =>
  sources(name, ext)
    .map((s) => `${s.url} ${s.width}w`)
    .join(", ")

export type ShotProps = {
  name: string
  alt: string
  sizes: string
  shown?: boolean
  priority?: boolean
  lazy?: boolean
  style?: stylex.StyleXStyles
}

const size = (name: string) => (name.startsWith("mac-") ? { width: 2200, height: 1440 } : { width: 650, height: 1436 })

export function Shot(props: ShotProps) {
  const shown = () => props.shown ?? true
  // The page is prerendered, so a cached image paints with everything else. One still loading when the
  // page comes alive (a first visit) fades in when it arrives instead of popping in.
  let img: HTMLImageElement | undefined
  const [arriving, setArriving] = createSignal(false)
  onSettled(() => {
    if (!img || img.complete) return
    setArriving(true)
    const done = () => setArriving(false)
    img.addEventListener("load", done, { once: true })
    img.addEventListener("error", done, { once: true })
  })
  return (
    <picture
      {...stylex.attrs(styles.layer, shown() ? styles.shown : styles.hidden, arriving() && styles.arriving, props.style)}
    >
      <source type="image/avif" srcset={srcset(props.name, "avif")} sizes={props.sizes} />
      <source type="image/webp" srcset={srcset(props.name, "webp")} sizes={props.sizes} />
      <img
        ref={(el) => (img = el)}
        {...stylex.attrs(styles.img)}
        src={sources(props.name, "webp").at(-1)!.url}
        alt={shown() ? props.alt : ""}
        aria-hidden={shown() ? undefined : "true"}
        width={size(props.name).width}
        height={size(props.name).height}
        decoding={props.priority ? "sync" : "async"}
        loading={props.lazy ? "lazy" : undefined}
        fetchpriority={props.priority ? "high" : shown() ? undefined : "low"}
        draggable={false}
      />
    </picture>
  )
}

// Both variants of a shot share one cell; the one on show fades in over the other, which stays opaque until
// it's covered, so two near-identical captures never dip to the background between them.
export function Pair(props: Omit<ShotProps, "name" | "alt" | "shown"> & {
  name: (v: Variant) => string
  alt: (v: Variant) => string
  variant: Variant
}) {
  return (
    <div {...stylex.attrs(styles.stack)}>
      <For each={["clean", "pattern"] as Variant[]}>
        {(v) => (
          <Shot
            name={props.name(v)}
            alt={props.alt(v)}
            sizes={props.sizes}
            shown={props.variant === v}
            priority={props.priority && v === "clean"}
            lazy={props.lazy}
          />
        )}
      </For>
    </div>
  )
}

const styles = stylex.create({
  stack: {
    display: "grid",
    minWidth: 0,
  },
  layer: {
    gridArea: "1 / 1",
    display: "block",
    minWidth: 0,
  },
  shown: {
    zIndex: 1,
    opacity: 1,
    transitionProperty: "opacity",
    transitionDuration: {
      default: "200ms",
      "@media (prefers-reduced-motion: reduce)": "120ms",
    },
    transitionTimingFunction: ease.out,
  },
  arriving: {
    opacity: 0,
  },
  hidden: {
    zIndex: 0,
    opacity: 0,
    transitionProperty: "opacity",
    transitionDuration: "0s",
    transitionDelay: "200ms",
  },
  img: {
    width: "100%",
    height: "auto",
    userSelect: "none",
  },
})
