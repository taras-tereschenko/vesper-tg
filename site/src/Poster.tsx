import * as stylex from "@stylexjs/stylex"
import { For, onSettled, Show } from "solid-js"
import { repo, variantName, vesper, type Platform, type Variant } from "./content"
import { QrCodeIcon } from "@hugeicons/core-free-icons"
import { Icon } from "./Icon"
import { canScan, InstallLink } from "./InstallLink"
import { kinetic } from "./kinetic"
import { Shot } from "./Shots"
import { color, ease } from "./tokens.stylex"

const options: { platform: Platform; variant: Variant; name: string }[] = [
  { platform: "macos", variant: "clean", name: "macOS" },
  { platform: "macos", variant: "pattern", name: "macOS" },
  { platform: "ios", variant: "clean", name: "iOS" },
  { platform: "ios", variant: "pattern", name: "iOS" },
]

function Glyphs(props: { text: string }) {
  return <For each={[...props.text]}>{(c) => <span {...stylex.attrs(styles.glyph)} data-glyph>{c}</span>}</For>
}

export function Poster() {
  let root: HTMLElement | undefined
  onSettled(() => (root ? kinetic(root) : undefined))
  return (
    <section ref={(el) => (root = el)} {...stylex.attrs(styles.poster)} aria-labelledby="title">
      <div {...stylex.attrs(styles.frame)}>
      <header {...stylex.attrs(styles.top)}>
        <h1 id="title" {...stylex.attrs(styles.title)}>
          <strong {...stylex.attrs(styles.strong)}>Vesper</strong> for Telegram
        </h1>
        <p {...stylex.attrs(styles.about)}>
          <a {...stylex.attrs(styles.aboutLink)} href={vesper}>
            Rauno Freiberg's editor theme
          </a>
          , ported to macOS and iOS
        </p>
      </header>

      <div {...stylex.attrs(styles.art)}>
        <p {...stylex.attrs(styles.hex, styles.orange)} aria-hidden="true">
          <Glyphs text="#FFC799" />
        </p>
        <p {...stylex.attrs(styles.hex, styles.mint)} aria-hidden="true">
          <Glyphs text="#99FFE4" />
        </p>
        <Shot
          name="ios-clean-group"
          alt="Telegram for iOS in Vesper: a group chat with a code block, a poll and a voice message."
          sizes="(min-width: 720px) 24vw, 40vw"
          priority
          style={[styles.phone, styles.phoneA]}
        />
        <Shot
          name="ios-pattern-dm"
          alt="Telegram for iOS in Vesper Pattern: a direct message on the doodle wallpaper, with your replies in peppermint-tinted bubbles."
          sizes="(min-width: 720px) 22vw, 36vw"
          style={[styles.phone, styles.phoneB]}
        />
        <p {...stylex.attrs(styles.note, styles.noteA)}>
          <strong {...stylex.attrs(styles.noteHead)}>Orange is what you press.</strong>
          Links, buttons, badges, the open chat.
        </p>
        <p {...stylex.attrs(styles.note, styles.noteB)}>
          <strong {...stylex.attrs(styles.noteHead)}>Peppermint is what you send.</strong>
          Your messages, replies, read ticks and code.
        </p>
      </div>

      <nav {...stylex.attrs(styles.install)} aria-label="Install">
        <For each={options}>
          {(o) => (
            <InstallLink platform={o.platform} variant={o.variant} style={styles.option}>
              <span {...stylex.attrs(styles.optionPlatform)}>
                {o.name}
                <Show when={o.platform === "ios" && canScan}>
                  <Icon icon={QrCodeIcon} size={17} style={styles.scan} />
                </Show>
              </span>
              <span {...stylex.attrs(styles.optionName)}>{variantName[o.variant]}</span>
            </InstallLink>
          )}
        </For>
      </nav>
      <p {...stylex.attrs(styles.foot)}>
        <span>Everything else is Vesper's greys.{canScan ? " On a computer, the iOS ones show a code to scan." : ""}</span>
        <a {...stylex.attrs(styles.aboutLink)} href={repo}>
          Source
        </a>
      </p>
      </div>
    </section>
  )
}

// One poster unit: a hundredth of the width, or less when that's what keeps the poster, the install bar
// and its note on one screen.
const u = (n: number) => `calc(min(1vw, (100svh - 250px) / 52) * ${n})`
const narrow = "@media (max-width: 719px)"

const styles = stylex.create({
  poster: {
    backgroundColor: "#000000",
    paddingInline: {
      default: 40,
      [narrow]: 16,
    },
    paddingBottom: {
      default: 40,
      [narrow]: 28,
    },
    overflow: "hidden",
  },
  frame: {
    maxWidth: { default: u(100), [narrow]: "none" },
    marginInline: "auto",
  },
  top: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    flexWrap: "wrap",
    columnGap: 24,
    rowGap: 4,
    paddingBlock: {
      default: 28,
      [narrow]: 20,
    },
    paddingTop: "max(28px, env(safe-area-inset-top))",
  },
  title: {
    fontSize: 15,
    fontWeight: 400,
    color: color.muted,
  },
  strong: {
    color: color.text,
    fontWeight: 650,
  },
  about: {
    fontSize: 14,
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
  art: {
    position: "relative",
    minHeight: {
      default: u(52),
      [narrow]: 0,
    },
    paddingTop: {
      default: u(1.5),
      [narrow]: "6vw",
    },
  },
  hex: {
    margin: 0,
    fontFamily: '"Allo Display", "Allo", system-ui, sans-serif',
    fontFeatureSettings: '"ss03", "cv01"',
    fontVariationSettings: '"wght" 620, "ROND" 12',
    whiteSpace: "nowrap",
    fontSize: {
      default: u(17.6),
      [narrow]: "21vw",
    },
    lineHeight: 0.8,
    letterSpacing: "-0.04em",
    fontVariantNumeric: "tabular-nums",
    userSelect: "none",
  },
  glyph: {
    display: "inline-block",
    textAlign: "center",
  },
  orange: {
    color: color.orange,
  },
  mint: {
    position: "relative",
    zIndex: 3,
    color: color.mint,
    textAlign: "end",
    marginTop: {
      default: "0.06em",
      [narrow]: "0.5em",
    },
  },
  phone: {
    position: "absolute",
    filter: "drop-shadow(0 40px 60px rgb(0 0 0 / 0.75))",
  },
  phoneA: {
    left: { default: "50%", [narrow]: "8%" },
    top: { default: u(1), [narrow]: "16vw" },
    width: { default: u(21), [narrow]: "44vw" },
    translate: { default: "-50% 0", [narrow]: "0 0" },
    rotate: "-4deg",
  },
  phoneB: {
    left: { default: "63%", [narrow]: "50%" },
    top: { default: u(8), [narrow]: "30vw" },
    width: { default: u(19), [narrow]: "41vw" },
    rotate: "5deg",
  },
  note: {
    position: {
      default: "absolute",
      [narrow]: "static",
    },
    margin: 0,
    maxWidth: "16em",
    fontSize: 15,
    lineHeight: 1.45,
    color: color.muted,
  },
  noteA: {
    right: 0,
    top: u(11),
    textAlign: { default: "end", [narrow]: "start" },
    marginTop: { default: 0, [narrow]: "84vw" },
  },
  noteB: {
    left: 0,
    top: u(31),
    marginTop: { default: 0, [narrow]: 14 },
  },
  noteHead: {
    display: "block",
    color: color.text,
    fontWeight: 550,
  },
  install: {
    position: "relative",
    zIndex: 2,
    display: "grid",
    gridTemplateColumns: {
      default: "repeat(4, minmax(0, 1fr))",
      [narrow]: "repeat(2, minmax(0, 1fr))",
    },
    gap: 1,
    marginTop: { default: u(2), [narrow]: 28 },
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: color.input,
  },
  option: {
    display: "grid",
    gap: 2,
    paddingInline: { default: 22, [narrow]: 16 },
    paddingTop: 18,
    paddingBottom: 16,
    backgroundColor: {
      default: color.canvas,
      ":hover": color.bar,
    },
    color: color.text,
    textDecoration: "none",
    transitionProperty: "background-color",
    transitionDuration: "160ms",
    transitionTimingFunction: ease.out,
  },
  optionPlatform: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    fontSize: 13,
    color: color.faint,
  },
  scan: {
    color: color.faint,
  },
  optionName: {
    fontSize: { default: 21, [narrow]: 18 },
    fontWeight: 550,
    letterSpacing: "-0.02em",
    color: {
      default: color.text,
      ":is(a:hover > *)": color.orange,
      ":is([data-open] > *)": color.orange,
    },
    transitionProperty: "color",
    transitionDuration: "160ms",
  },
  foot: {
    display: "flex",
    justifyContent: "space-between",
    gap: 16,
    marginTop: 16,
    fontSize: 13,
    color: color.faint,
  },
})
