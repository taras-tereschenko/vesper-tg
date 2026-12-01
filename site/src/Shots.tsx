import * as stylex from "@stylexjs/stylex"
import { For } from "solid-js"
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

type ShotProps = {
  name: string
  alt: string
  width: number
  height: number
  sizes: string
  shown: boolean
  priority?: boolean
  lazy?: boolean
}

function Shot(props: ShotProps) {
  return (
    <picture {...stylex.attrs(styles.layer, props.shown ? styles.shown : styles.hidden)}>
      <source type="image/avif" srcset={srcset(props.name, "avif")} sizes={props.sizes} />
      <source type="image/webp" srcset={srcset(props.name, "webp")} sizes={props.sizes} />
      <img
        {...stylex.attrs(styles.img)}
        src={sources(props.name, "webp").at(-1)!.url}
        alt={props.shown ? props.alt : ""}
        aria-hidden={props.shown ? undefined : "true"}
        width={props.width}
        height={props.height}
        decoding="async"
        loading={props.lazy ? "lazy" : undefined}
        fetchpriority={props.priority ? "high" : props.shown ? undefined : "low"}
        draggable={false}
      />
    </picture>
  )
}

// Both variants of a shot sit in the same cell; the one on show fades in over the other, which stays
// opaque until it's covered, so two near-identical captures never dip to the page colour between them.
function Pair(props: Omit<ShotProps, "name" | "alt" | "shown"> & { name: (v: Variant) => string; alt: (v: Variant) => string; variant: Variant }) {
  return (
    <div {...stylex.attrs(styles.stack)}>
      <For each={["clean", "pattern"] as Variant[]}>
        {(v) => (
          <Shot
            name={props.name(v)}
            alt={props.alt(v)}
            width={props.width}
            height={props.height}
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

const label: Record<Variant, string> = { clean: "Vesper Clean", pattern: "Vesper Pattern" }

export function MacShot(props: { variant: Variant }) {
  return (
    <Pair
      variant={props.variant}
      name={(v) => `mac-${v}-group`}
      alt={(v) => `Telegram for macOS in ${label[v]}: the chat list and a group chat with a code block, a poll and a voice message.`}
      width={2200}
      height={1440}
      sizes="(min-width: 1180px) 1100px, calc(100vw - 32px)"
      priority
    />
  )
}

export function PhoneShots(props: { variant: Variant }) {
  return (
    <div {...stylex.attrs(styles.phones)}>
      <div {...stylex.attrs(styles.phone)}>
        <Shot
          name="ios-list"
          alt="Telegram for iOS in Vesper: the chat list."
          width={650}
          height={1436}
          sizes="(min-width: 1180px) 340px, (min-width: 720px) 30vw, 62vw"
          shown
          lazy
        />
      </div>
      <div {...stylex.attrs(styles.phone)}>
        <Pair
          variant={props.variant}
          name={(v) => `ios-${v}-group`}
          alt={(v) => `Telegram for iOS in ${label[v]}: a group chat.`}
          width={650}
          height={1436}
          sizes="(min-width: 1180px) 340px, (min-width: 720px) 30vw, 62vw"
          lazy
        />
      </div>
      <div {...stylex.attrs(styles.phone)}>
        <Pair
          variant={props.variant}
          name={(v) => `ios-${v}-dm`}
          alt={(v) => `Telegram for iOS in ${label[v]}: a direct message with replies and a voice message.`}
          width={650}
          height={1436}
          sizes="(min-width: 1180px) 340px, (min-width: 720px) 30vw, 62vw"
          lazy
        />
      </div>
    </div>
  )
}

const narrow = "@media (max-width: 719px)"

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
      default: "260ms",
      "@media (prefers-reduced-motion: reduce)": "120ms",
    },
    transitionTimingFunction: ease.out,
  },
  hidden: {
    zIndex: 0,
    opacity: 0,
    transitionProperty: "opacity",
    transitionDuration: "0s",
    transitionDelay: "260ms",
  },
  img: {
    width: "100%",
    height: "auto",
    userSelect: "none",
  },
  phones: {
    display: {
      default: "grid",
      [narrow]: "flex",
    },
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: {
      default: "clamp(16px, 3vw, 40px)",
      [narrow]: 12,
    },
    overflowX: {
      default: "visible",
      [narrow]: "auto",
    },
    scrollSnapType: {
      default: "none",
      [narrow]: "x mandatory",
    },
    overscrollBehaviorX: "contain",
    marginInline: {
      default: 0,
      [narrow]: -16,
    },
    paddingInline: {
      default: 0,
      [narrow]: 16,
    },
    scrollPaddingInline: 16,
  },
  phone: {
    minWidth: 0,
    flexShrink: 0,
    width: {
      default: "auto",
      [narrow]: "62vw",
    },
    scrollSnapAlign: "start",
  },
})
