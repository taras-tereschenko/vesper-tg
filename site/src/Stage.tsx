import * as stylex from "@stylexjs/stylex"
import { For } from "solid-js"
import type { Chat, Platform, Variant } from "./content"
import { ease } from "./tokens.stylex"

const urls = import.meta.glob<string>("./shots/*.{avif,webp}", { eager: true, query: "?url", import: "default" })

const srcset = (name: string, ext: "avif" | "webp") =>
  Object.entries(urls)
    .map(([path, url]) => {
      const match = path.match(new RegExp(`/${name}-(\\d+)\\.${ext}$`))
      return match ? { url, width: Number(match[1]) } : null
    })
    .filter((entry) => entry !== null)
    .sort((a, b) => a.width - b.width)
    .map((entry) => `${entry.url} ${entry.width}w`)
    .join(", ")

const fallback = (name: string) => srcset(name, "webp").split(", ").at(-1)!.split(" ")[0]

type ShotProps = {
  name: string
  alt: string
  width: number
  height: number
  sizes: string
  active: boolean
  priority: boolean
  style?: stylex.StyleXStyles
}

function Shot(props: ShotProps) {
  return (
    <picture
      {...stylex.attrs(styles.shot, props.active ? styles.shown : styles.hidden, props.style)}
      aria-hidden={props.active ? undefined : "true"}
    >
      <source type="image/avif" srcset={srcset(props.name, "avif")} sizes={props.sizes} />
      <source type="image/webp" srcset={srcset(props.name, "webp")} sizes={props.sizes} />
      <img
        {...stylex.attrs(styles.img)}
        src={fallback(props.name)}
        alt={props.active ? props.alt : ""}
        width={props.width}
        height={props.height}
        decoding="async"
        fetchpriority={props.priority ? "high" : "low"}
        draggable={false}
      />
    </picture>
  )
}

const variants: Variant[] = ["clean", "pattern"]
const chats: Chat[] = ["group", "dm"]
const combos = variants.flatMap((variant) => chats.map((chat) => ({ variant, chat })))

const chatName: Record<Chat, string> = { group: "the Design Crit group", dm: "a direct message with Maya Chen" }
const variantName: Record<Variant, string> = { clean: "Vesper Clean", pattern: "Vesper Pattern" }

type Props = { platform: Platform; variant: Variant; chat: Chat; initial: Platform }

export function Stage(props: Props) {
  const isFirst = (platform: Platform, variant: Variant, chat: Chat) =>
    platform === props.initial && variant === "clean" && chat === "group"

  return (
    <div {...stylex.attrs(styles.stage, props.platform === "ios" && styles.stageIos)}>
      <div
        {...stylex.attrs(styles.layer, props.platform === "macos" ? styles.layerOn : styles.layerOff)}
        inert={props.platform !== "macos"}
      >
        <div {...stylex.attrs(styles.mac)}>
          <For each={combos}>
            {(combo) => (
              <Shot
                name={`mac-${combo.variant}-${combo.chat}`}
                alt={`Telegram for macOS in ${variantName[combo.variant]}, showing ${chatName[combo.chat]}.`}
                width={2200}
                height={1440}
                sizes="(min-width: 1080px) min(820px, 100vw - 480px), calc(100vw - 32px)"
                active={props.variant === combo.variant && props.chat === combo.chat}
                priority={isFirst("macos", combo.variant, combo.chat)}
              />
            )}
          </For>
        </div>
      </div>
      <div
        {...stylex.attrs(styles.layer, props.platform === "ios" ? styles.layerOn : styles.layerOff)}
        inert={props.platform !== "ios"}
      >
        <div {...stylex.attrs(styles.phones)}>
          <div {...stylex.attrs(styles.phone)}>
            <Shot
              name="ios-list"
              alt="Telegram for iOS in Vesper, showing the chat list."
              width={650}
              height={1436}
              sizes="(min-width: 1080px) 240px, 42vw"
              active
              priority={props.initial === "ios"}
            />
          </div>
          <div {...stylex.attrs(styles.phone, styles.phoneLow)}>
            <For each={combos}>
              {(combo) => (
                <Shot
                  name={`ios-${combo.variant}-${combo.chat}`}
                  alt={`Telegram for iOS in ${variantName[combo.variant]}, showing ${chatName[combo.chat]}.`}
                  width={650}
                  height={1436}
                  sizes="(min-width: 1080px) 240px, 42vw"
                  active={props.variant === combo.variant && props.chat === combo.chat}
                  priority={false}
                />
              )}
            </For>
          </div>
        </div>
      </div>
    </div>
  )
}

const fade = "260ms"

const styles = stylex.create({
  stage: {
    position: "relative",
    display: "grid",
    aspectRatio: "2200 / 1440",
    width: "100%",
  },
  stageIos: {
    aspectRatio: {
      default: "2200 / 1440",
      "@media (max-width: 719px)": "1 / 1.12",
    },
  },
  layer: {
    gridArea: "1 / 1",
    display: "grid",
    placeItems: "center",
    transitionProperty: "opacity, scale",
    transitionDuration: fade,
    transitionTimingFunction: ease.out,
  },
  layerOn: {
    opacity: 1,
    scale: 1,
  },
  layerOff: {
    opacity: 0,
    scale: {
      default: 0.985,
      "@media (prefers-reduced-motion: reduce)": 1,
    },
    pointerEvents: "none",
  },
  mac: {
    display: "grid",
    width: "100%",
    height: "100%",
  },
  phones: {
    display: "flex",
    justifyContent: "center",
    alignItems: "start",
    gap: "clamp(12px, 3vw, 28px)",
    height: "100%",
    width: "100%",
  },
  phone: {
    display: "grid",
    height: {
      default: "96%",
      "@media (max-width: 719px)": "94%",
    },
    aspectRatio: "650 / 1436",
  },
  phoneLow: {
    alignSelf: "end",
  },
  shot: {
    gridArea: "1 / 1",
    display: "block",
    minWidth: 0,
    minHeight: 0,
  },
  // The incoming shot fades in over the outgoing one, which stays opaque until it's covered, so two
  // near-identical captures never dip to the page colour between them.
  shown: {
    zIndex: 1,
    opacity: 1,
    transitionProperty: "opacity",
    transitionDuration: {
      default: "240ms",
      "@media (prefers-reduced-motion: reduce)": "120ms",
    },
    transitionTimingFunction: ease.out,
  },
  hidden: {
    zIndex: 0,
    opacity: 0,
    transitionProperty: "opacity",
    transitionDuration: "0s",
    transitionDelay: "240ms",
  },
  img: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    userSelect: "none",
  },
})
