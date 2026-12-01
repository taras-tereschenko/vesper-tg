import * as stylex from "@stylexjs/stylex"
import { For, onSettled } from "solid-js"
import { variantName, vesper, type Platform, type Variant } from "./content"
import { InstallLink } from "./InstallLink"
import { kinetic } from "./kinetic"
import { color, ease } from "./tokens.stylex"

type Line = { hex: string; tone: "orange" | "mint" | "grey"; head: string; body: string; token: string }

const lines: Line[] = [
  {
    hex: "#FFC799",
    tone: "orange",
    head: "Orange is what you press.",
    body: "Links, buttons, badges and the chat you have open.",
    token: "button.background",
  },
  {
    hex: "#99FFE4",
    tone: "mint",
    head: "Peppermint is what you send.",
    body: "Your messages, replies, read ticks and code.",
    token: "editorGutter.addedBackground",
  },
  {
    hex: "#101010",
    tone: "grey",
    head: "The rest is Vesper's greys.",
    body: "From the canvas behind your chats up to quiet text.",
    token: "editor.background",
  },
]

const platforms: { id: Platform; name: string }[] = [
  { id: "macos", name: "macOS" },
  { id: "ios", name: "iOS" },
]

export function Poster() {
  let root: HTMLElement | undefined
  onSettled(() => (root ? kinetic(root) : undefined))

  return (
    <section ref={(el) => (root = el)} {...stylex.attrs(styles.poster)} aria-labelledby="title">
      <div {...stylex.attrs(styles.frame)}>
        <header {...stylex.attrs(styles.top)}>
          <h1 id="title" {...stylex.attrs(styles.title)}>
            Vesper for Telegram
          </h1>
          <p {...stylex.attrs(styles.about)}>
            <a {...stylex.attrs(styles.aboutLink)} href={vesper}>
              Rauno Freiberg's editor theme
            </a>
            , ported to macOS and iOS
          </p>
        </header>

        <div {...stylex.attrs(styles.lines)}>
          <For each={lines}>
            {(line) => (
              <div {...stylex.attrs(styles.line)}>
                <p {...stylex.attrs(styles.hex, styles[line.tone])} aria-hidden="true">
                  <For each={[...line.hex]}>{(c) => <span data-glyph>{c}</span>}</For>
                </p>
                <p {...stylex.attrs(styles.caption)}>
                  <span {...stylex.attrs(styles.head)}>{line.head}</span> {line.body}
                  <span {...stylex.attrs(styles.token)} translate="no">
                    {line.hex.toLowerCase()} · {line.token}
                  </span>
                </p>
              </div>
            )}
          </For>
        </div>

        <nav {...stylex.attrs(styles.install)} aria-label="Install">
          <span {...stylex.attrs(styles.installLabel)}>Install</span>
          <For each={platforms}>
            {(p) => (
              <span {...stylex.attrs(styles.group)}>
                <span {...stylex.attrs(styles.platform)}>{p.name}</span>
                <For each={["clean", "pattern"] as Variant[]}>
                  {(v) => (
                    <InstallLink platform={p.id} variant={v} style={styles.link}>
                      {variantName[v]}
                    </InstallLink>
                  )}
                </For>
              </span>
            )}
          </For>
        </nav>
      </div>
    </section>
  )
}

const narrow = "@media (max-width: 719px)"

const styles = stylex.create({
  poster: {
    backgroundColor: "#000000",
    paddingInline: {
      default: 40,
      [narrow]: 16,
    },
  },
  frame: {
    maxWidth: 1440,
    minHeight: {
      default: "100svh",
      [narrow]: "auto",
    },
    marginInline: "auto",
    display: "grid",
    gridTemplateRows: "auto 1fr auto",
    containerType: "inline-size",
  },
  top: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    flexWrap: "wrap",
    columnGap: 24,
    rowGap: 2,
    paddingTop: "max(28px, env(safe-area-inset-top))",
    paddingBottom: 28,
    fontSize: 14,
  },
  title: {
    fontSize: 14,
    fontWeight: 600,
    color: color.text,
  },
  about: {
    color: color.faint,
  },
  aboutLink: {
    color: color.muted,
    textDecorationLine: "underline",
    textDecorationColor: color.raised,
    textUnderlineOffset: "0.22em",
    transitionProperty: "color, text-decoration-color",
    transitionDuration: "160ms",
    ":hover": {
      color: color.text,
      textDecorationColor: color.orange,
    },
  },
  lines: {
    alignSelf: "center",
    display: "grid",
    rowGap: {
      default: "1.2cqw",
      [narrow]: 36,
    },
    paddingBlock: {
      default: "2cqw",
      [narrow]: 24,
    },
  },
  line: {
    display: "grid",
    gridTemplateColumns: {
      default: "minmax(0, 1fr) 30%",
      [narrow]: "minmax(0, 1fr)",
    },
    alignItems: "end",
    columnGap: 32,
    rowGap: 12,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.bar,
    paddingBottom: {
      default: "1.2cqw",
      [narrow]: 20,
    },
  },
  hex: {
    margin: 0,
    fontFamily: '"Allo Hex", "Allo", system-ui, sans-serif',
    fontFeatureSettings: '"ss03", "cv01"',
    fontVariationSettings: '"wght" 300, "ROND" 0',
    fontSize: {
      default: "15.5cqw",
      [narrow]: "24.5cqw",
    },
    lineHeight: 0.78,
    letterSpacing: "-0.035em",
    whiteSpace: "nowrap",
    userSelect: "none",
  },
  orange: { color: color.orange },
  mint: { color: color.mint },
  grey: { color: color.raised },
  caption: {
    margin: 0,
    fontSize: 15,
    lineHeight: 1.45,
    color: color.muted,
    maxWidth: "24em",
    paddingBottom: {
      default: "0.4cqw",
      [narrow]: 0,
    },
  },
  head: {
    color: color.text,
    fontWeight: 550,
  },
  token: {
    display: "block",
    marginTop: 8,
    fontSize: 12,
    color: color.faint,
    letterSpacing: "0.01em",
  },
  install: {
    display: "flex",
    flexDirection: {
      default: "row",
      [narrow]: "column",
    },
    flexWrap: "wrap",
    alignItems: "baseline",
    columnGap: 40,
    rowGap: 10,
    paddingTop: 20,
    paddingBottom: {
      default: 32,
      [narrow]: 28,
    },
    fontSize: 15,
  },
  installLabel: {
    color: color.faint,
  },
  group: {
    display: "inline-flex",
    alignItems: "baseline",
    gap: 18,
  },
  platform: {
    color: color.text,
    fontWeight: 550,
  },
  link: {
    color: color.orange,
    textDecorationLine: "underline",
    textDecorationColor: "rgb(255 199 153 / 0.3)",
    textDecorationThickness: 1,
    textUnderlineOffset: "0.25em",
    transitionProperty: "text-decoration-color",
    transitionDuration: "160ms",
    transitionTimingFunction: ease.out,
    ":hover": {
      textDecorationColor: color.orange,
    },
    ":is([data-open])": {
      textDecorationColor: color.orange,
    },
  },
})
