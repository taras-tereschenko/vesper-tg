import * as stylex from "@stylexjs/stylex"
import { QrCodeIcon } from "@hugeicons/core-free-icons"
import { For, onSettled, Show } from "solid-js"
import { repo, variantName, vesper, type Platform, type Variant } from "./content"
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

type Line = "orange" | "mint"
const text: Record<Line, string> = { orange: "#FFC799", mint: "#99FFE4" }

// Both lines in every layer, so each layer lays them out exactly like the others; only `line` is drawn.
function Lines(props: { line: Line }) {
  return (
    <For each={["orange", "mint"] as Line[]}>
      {(l) => (
        <p
          {...stylex.attrs(styles.hex, l === "mint" && styles.second, l !== props.line && styles.placeholder)}
          style={l === props.line ? { color: l === "orange" ? "#ffc799" : "#99ffe4" } : undefined}
          aria-hidden="true"
        >
          <For each={[...text[l]]}>
            {(c) => (
              <span {...stylex.attrs(styles.glyph, c === "#" && styles.hash)} data-glyph={l === props.line ? "" : undefined}>
                {c}
              </span>
            )}
          </For>
        </p>
      )}
    </For>
  )
}

// Both lines sit behind the phones, sharp away from them and softly out of focus around them, so the
// phones read as what the camera is focused on.
function Type(props: { line: Line; layer: stylex.StyleXStyles }) {
  return (
    <>
      <div {...stylex.attrs(styles.layer, styles.sharp, props.layer)}>
        <Lines line={props.line} />
      </div>
      <div {...stylex.attrs(styles.layer, styles.soft, props.layer)}>
        <Lines line={props.line} />
      </div>
    </>
  )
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
            , ported to macOS and iOS ·{" "}
            <a {...stylex.attrs(styles.aboutLink)} href={repo}>
              Source
            </a>
          </p>
        </header>

        <div {...stylex.attrs(styles.art)}>
          <p {...stylex.attrs(styles.srOnly)}>#FFC799 and #99FFE4</p>
          <Type line="orange" layer={styles.behind} />
          <figure {...stylex.attrs(styles.phone, styles.phoneA)}>
            <Shot
              name="ios-clean-group"
              alt="Telegram for iOS in Vesper Clean: a group chat with a code block, a poll and a voice message."
              sizes="(min-width: 720px) 24vw, 44vw"
              priority
            />
            <figcaption {...stylex.attrs(styles.caption)}>
              <span {...stylex.attrs(styles.captionHead)}>Orange is what you press.</span>
              Clean, a solid canvas
            </figcaption>
          </figure>
          <figure {...stylex.attrs(styles.phone, styles.phoneB)}>
            <Shot
              name="ios-pattern-dm"
              alt="Telegram for iOS in Vesper Pattern: a direct message on the doodle wallpaper."
              sizes="(min-width: 720px) 22vw, 41vw"
            />
            <figcaption {...stylex.attrs(styles.caption)}>
              <span {...stylex.attrs(styles.captionHead)}>Peppermint is what you send.</span>
              Pattern, Telegram's doodles
            </figcaption>
          </figure>
          <Type line="mint" layer={styles.behind} />
        </div>

        <nav {...stylex.attrs(styles.install)} aria-label="Install">
          <For each={options}>
            {(o) => (
              <InstallLink platform={o.platform} variant={o.variant} style={styles.option}>
                <span {...stylex.attrs(styles.optionPlatform)}>
                  {o.name}
                  <Show when={o.platform === "ios" && canScan}>
                    <Icon icon={QrCodeIcon} size={17} label="Shows a code to scan" style={styles.scan} />
                  </Show>
                </span>
                <span {...stylex.attrs(styles.optionName)}>{variantName[o.variant]}</span>
              </InstallLink>
            )}
          </For>
        </nav>
      </div>
    </section>
  )
}

// One poster unit: a hundredth of the width, or less when that's what keeps the poster and the install bar
// on one screen.
const u = (n: number) => `calc(min(1vw, (100svh - 220px) / 56) * ${n})`
const narrow = "@media (max-width: 719px)"

// Where the phones are, for the focus masks: their centres and a little more than half their size.
// Desktop: A is u(21) wide at (50%, u(1)), B is u(19) wide at (63%, u(8)); phones are 1436/650 tall.
const focus = {
  wide: [`ellipse ${u(17)} ${u(30)} at 50% ${u(24.2)}`, `ellipse ${u(16)} ${u(28)} at calc(63% + ${u(9.5)}) ${u(29)}`],
  narrow: ["ellipse 27vw 52vw at calc(6% + 20vw) 60.2vw", "ellipse 26vw 50vw at calc(54% + 19vw) 72vw"],
}
const inside = (e: string) => `radial-gradient(${e}, black 0%, black 30%, transparent 78%)`
const outside = (e: string) => `radial-gradient(${e}, transparent 0%, transparent 30%, black 78%)`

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
    paddingBottom: {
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
      default: u(55),
      [narrow]: "134vw",
    },
  },
  srOnly: {
    position: "absolute",
    width: 1,
    height: 1,
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
  layer: {
    position: "absolute",
    inset: 0,
    paddingTop: {
      default: u(1.5),
      [narrow]: "6vw",
    },
    pointerEvents: "none",
  },
  behind: { zIndex: 1 },
  sharp: {
    maskImage: {
      default: `${outside(focus.wide[0])}, ${outside(focus.wide[1])}`,
      [narrow]: `${outside(focus.narrow[0])}, ${outside(focus.narrow[1])}`,
    },
    maskComposite: "intersect",
  },
  soft: {
    filter: {
      default: `blur(${u(0.9)})`,
      [narrow]: "blur(1.1vw)",
    },
    maskImage: {
      default: `${inside(focus.wide[0])}, ${inside(focus.wide[1])}`,
      [narrow]: `${inside(focus.narrow[0])}, ${inside(focus.narrow[1])}`,
    },
  },
  hex: {
    margin: 0,
    fontFamily: '"Allo Display", "Allo", system-ui, sans-serif',
    fontFeatureSettings: '"ss03"',
    fontVariationSettings: '"wght" 480, "ROND" 60',
    whiteSpace: "nowrap",
    fontSize: {
      default: u(17.6),
      [narrow]: "21vw",
    },
    lineHeight: 0.84,
    letterSpacing: "-0.015em",
    userSelect: "none",
  },
  second: {
    textAlign: "end",
    marginTop: {
      default: "0.06em",
      [narrow]: "0.5em",
    },
  },
  placeholder: {
    visibility: "hidden",
  },
  glyph: {
    display: "inline-block",
    textAlign: "center",
  },
  // A smaller, raised hash: it marks the value as a colour without outweighing the digits.
  hash: {
    fontSize: "0.55em",
    verticalAlign: "0.42em",
    marginInlineEnd: "0.04em",
  },
  phone: {
    position: "absolute",
    zIndex: 2,
    margin: 0,
    display: "grid",
    gap: { default: u(1.2), [narrow]: "3vw" },
  },
  phoneA: {
    left: { default: "50%", [narrow]: "6%" },
    top: { default: u(1), [narrow]: "16vw" },
    width: { default: u(21), [narrow]: "40vw" },
    translate: { default: "-50% 0", [narrow]: "0 0" },
    rotate: "-4deg",
  },
  phoneB: {
    left: { default: "63%", [narrow]: "54%" },
    top: { default: u(8), [narrow]: "30vw" },
    width: { default: u(19), [narrow]: "38vw" },
    rotate: "5deg",
  },
  caption: {
    fontSize: { default: 14, [narrow]: 12 },
    lineHeight: 1.35,
    color: color.muted,
    textAlign: "center",
    textWrap: "balance",
  },
  captionHead: {
    display: "block",
    color: color.text,
    fontWeight: 550,
  },
  install: {
    position: "relative",
    zIndex: 4,
    display: "grid",
    gridTemplateColumns: {
      default: "repeat(4, minmax(0, 1fr))",
      [narrow]: "repeat(2, minmax(0, 1fr))",
    },
    gap: 1,
    marginTop: { default: u(2), [narrow]: 20 },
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
})
