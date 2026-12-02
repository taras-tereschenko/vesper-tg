import * as stylex from "@stylexjs/stylex"
import { QrCodeIcon } from "@hugeicons/core-free-icons"
import { createSignal, For, onSettled, Show } from "solid-js"
import { variantName, vesper, type Platform, type Variant } from "./content"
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
          {...stylex.attrs(styles.hex, l === "orange" && styles.first, l === "mint" && styles.second, l !== props.line && styles.placeholder)}
          style={l === props.line ? { color: l === "orange" ? "#ffc799" : "#99ffe4" } : undefined}
          aria-hidden="true"
        >
          <For each={[...text[l]]}>
            {(c, i) => (
              <>
                <span {...stylex.attrs(styles.glyph)} data-glyph={l === props.line ? "" : undefined}>
                  {c}
                </span>
              </>
            )}
          </For>
        </p>
      )}
    </For>
  )
}

// Both codes run behind a fan of three phones, the orange one set a little left and the mint one a little
// right, so together they lean the way the fan does.
function Type(props: { line: Line; layer: stylex.StyleXStyles }) {
  return (
    <>
      <div {...stylex.attrs(styles.layer, props.layer)}>
        <Lines line={props.line} />
      </div>
    </>
  )
}

export function Poster() {
  let root: HTMLElement | undefined
  let art: HTMLDivElement | undefined
  // The art waits for its three phones: the codes and the screenshots appear together, instead of the
  // text first and each phone popping in as it decodes. A slow image holds it back for at most 1.2s.
  const [ready, setReady] = createSignal(false)
  onSettled(() => {
    const images = [...(art?.querySelectorAll("img") ?? [])]
    const decoded = Promise.all(images.map((img) => Promise.resolve(img.decode?.()).catch(() => {})))
    Promise.race([decoded, new Promise((done) => setTimeout(done, 1200))]).then(() => setReady(true))
  })
  onSettled(() => (root ? kinetic(root) : undefined))
  return (
    <section ref={(el) => (root = el)} {...stylex.attrs(styles.poster)} aria-labelledby="title">
      <div {...stylex.attrs(styles.frame)}>
        <header {...stylex.attrs(styles.top)}>
          <h1 id="title" tabindex={-1} {...stylex.attrs(styles.title)}>
            <strong {...stylex.attrs(styles.strong)}>Vesper</strong> for Telegram
          </h1>
          <p {...stylex.attrs(styles.credit)}>
            Based on{" "}
            <a {...stylex.attrs(styles.creditLink)} href={vesper}>
              Vesper
            </a>{" "}
            by Rauno Freiberg
          </p>
        </header>

        <div ref={(el) => (art = el)} {...stylex.attrs(styles.art, ready() ? styles.artShown : styles.artHidden)}>
          <p {...stylex.attrs(styles.srOnly)}>#FFC799 and #99FFE4</p>
          <Type line="orange" layer={styles.behind} />
          <div {...stylex.attrs(styles.phone, styles.phoneLeft)}>
            <Shot
              name="ios-clean-group"
              alt="Telegram for iOS in Vesper Clean: a group chat with a code block, a poll and a voice message."
              sizes="(min-width: 720px) 17vw, 34vw"
              priority
            />
          </div>
          <div {...stylex.attrs(styles.phone, styles.phoneRight)}>
            <Shot
              name="ios-pattern-dm"
              alt="Telegram for iOS in Vesper Pattern: a direct message on the doodle wallpaper."
              sizes="(min-width: 720px) 17vw, 34vw"
              priority
            />
          </div>
          <div {...stylex.attrs(styles.phone, styles.phoneCentre)}>
            <Shot name="ios-list" alt="Telegram for iOS in Vesper: the chat list." sizes="(min-width: 720px) 17vw, 34vw" priority />
          </div>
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
const LINE = 4.4 // em: the width of #FFC799 and of #99FFE4 at this weight and spacing, measured
const STEP = 0.08 // of the poster's width: how far the bottom code is set right of the top one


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
  // The poster fills the first screen: header at the top, install at the bottom, and the codes and phones
  // centred in the space between.
  frame: {
    maxWidth: { default: u(100), [narrow]: "none" },
    marginInline: "auto",
    minHeight: { default: "calc(100svh - 40px)", [narrow]: "calc(100svh - 28px)" },
    display: "grid",
    gridTemplateRows: "auto 1fr auto",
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
    // The same inset above the title as below the install bar.
    paddingTop: {
      default: "max(40px, env(safe-area-inset-top))",
      [narrow]: "max(28px, env(safe-area-inset-top))",
    },
  },
  title: {
    outline: "none",
    fontSize: 15,
    fontWeight: 400,
    color: color.muted,
  },
  strong: {
    color: color.text,
    fontWeight: 650,
  },
  credit: {
    fontSize: 14,
    color: color.faint,
  },
  creditLink: {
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
    alignSelf: "center",
    height: {
      default: u(50),
      [narrow]: "120vw",
    },
  },
  artHidden: {
    opacity: 0,
  },
  artShown: {
    opacity: 1,
    transitionProperty: "opacity",
    transitionDuration: {
      default: "240ms",
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.out,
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
    display: { default: "flex", [narrow]: "block" },
    flexDirection: "column",
    justifyContent: "center",
    paddingTop: {
      default: 0,
      [narrow]: "6vw",
    },
    pointerEvents: "none",
  },
  behind: { zIndex: 1 },
  hex: {
    margin: 0,
    fontFamily: '"Allo Display", "Allo", system-ui, sans-serif',
    fontFeatureSettings: '"ss03"',
    fontVariationSettings: '"wght" 760, "ROND" 30',
    whiteSpace: "nowrap",
    // Each code is LINE em wide. On desktop the top one starts at the poster's left edge and the bottom one
    // ends at its right edge, the same distance in from each side, with STEP of the width between them;
    // on a phone both fill the width.
    fontSize: {
      default: `calc(${u(100 * (1 - STEP))} / ${LINE})`,
      [narrow]: `calc((100vw - 32px) / ${LINE})`,
    },
    // One gap everywhere: the space between letters and the space between the two lines are both about
    // 0.07em, and the block sits centred between the header and the install bar.
    letterSpacing: "0.03em",
    lineHeight: 0.8,
    userSelect: "none",
  },
  first: {},
  second: {
    textAlign: { default: "end", [narrow]: "start" },
    // The last letter's own spacing would otherwise keep it short of the edge.
    marginInlineEnd: { default: "-0.03em", [narrow]: 0 },
  },
  placeholder: {
    visibility: "hidden",
  },
  glyph: {
    display: "inline-block",
  },
  phone: {
    position: "absolute",
    zIndex: 2,
    display: "grid",
    left: "50%",
    width: { default: u(16.5), [narrow]: "30vw" },
    filter: "drop-shadow(0 30px 50px rgb(0 0 0 / 0.6))",
  },
  phoneCentre: {
    zIndex: 3,
    top: { default: u(3), [narrow]: "44vw" },
    translate: "-50% 0",
  },
  phoneLeft: {
    top: { default: u(6.5), [narrow]: "48vw" },
    translate: "-140% 0",
    rotate: "-10deg",
  },
  phoneRight: {
    top: { default: u(6.5), [narrow]: "48vw" },
    translate: "40% 0",
    rotate: "10deg",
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
    marginTop: { default: 24, [narrow]: 20 },
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: color.input,
  },
  option: {
    display: "grid",
    gap: 2,
    // The text's visible edges sit as far from the top and bottom as from the side: a line box carries
    // a few pixels of air above the small label's caps and below the name's baseline.
    paddingInline: { default: 22, [narrow]: 16 },
    paddingTop: { default: 18, [narrow]: 13 },
    paddingBottom: { default: 16, [narrow]: 11 },
    backgroundColor: {
      default: color.canvas,
      ":hover": { default: null, "@media (hover: hover) and (pointer: fine)": color.bar },
    },
    scale: { default: 1, ":active": 0.985 },
    color: color.text,
    textDecoration: "none",
    transitionProperty: "background-color, scale",
    transitionDuration: "140ms",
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
