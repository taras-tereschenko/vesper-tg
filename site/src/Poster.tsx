import * as stylex from "@stylexjs/stylex"
import { For, onSettled } from "solid-js"
import { repo, variantName, vesper, type Platform, type Variant } from "./content"
import { canScan, InstallLink, onIOS } from "./InstallLink"
import { kinetic } from "./kinetic"
import { Shot } from "./Shots"
import { color, ease } from "./tokens.stylex"

const options: { platform: Platform; variant: Variant; name: string; hint: string }[] = [
  { platform: "macos", variant: "clean", name: "macOS", hint: "Solid canvas" },
  { platform: "macos", variant: "pattern", name: "macOS", hint: "Telegram's doodles" },
  { platform: "ios", variant: "clean", name: "iOS", hint: "Solid canvas" },
  { platform: "ios", variant: "pattern", name: "iOS", hint: "Telegram's doodles" },
]
const yours: Platform = onIOS ? "ios" : "macos"

function Hex(props: { text: string; style: stylex.StyleXStyles }) {
  return (
    <p {...stylex.attrs(styles.hex, props.style)} aria-hidden="true">
      <For each={[...props.text]}>{(c) => <span {...stylex.attrs(styles.glyph)} data-glyph>{c}</span>}</For>
    </p>
  )
}

export function Poster() {
  let type: HTMLElement | undefined
  onSettled(() => (type ? kinetic(type) : undefined))

  return (
    <section {...stylex.attrs(styles.poster)} aria-labelledby="title">
      <header {...stylex.attrs(styles.top)}>
        <div {...stylex.attrs(styles.heading)}>
          <h1 id="title" {...stylex.attrs(styles.title)}>
            Vesper for Telegram
          </h1>
          <p {...stylex.attrs(styles.lead)}>
            A dark theme for Telegram on macOS and iOS, ported from{" "}
            <a {...stylex.attrs(styles.leadLink)} href={vesper}>
              Rauno Freiberg's Vesper
            </a>
            .
          </p>
        </div>
        <a {...stylex.attrs(styles.source)} href={repo}>
          Source
        </a>
      </header>

      <div {...stylex.attrs(styles.stage)}>
        <div ref={(el) => (type = el)} {...stylex.attrs(styles.type)}>
          <Hex text="#FFC799" style={styles.orange} />
          <Hex text="#99FFE4" style={styles.mint} />
        </div>

        <div {...stylex.attrs(styles.notes)}>
          <p {...stylex.attrs(styles.note)}>
            <span {...stylex.attrs(styles.noteHead)}>Orange is what you press.</span> Links, buttons, badges and the
            chat you have open.
          </p>
          <p {...stylex.attrs(styles.note)}>
            <span {...stylex.attrs(styles.noteHead)}>Peppermint is what you send.</span> Your messages, replies, read
            ticks and code.
          </p>
        </div>

        <div {...stylex.attrs(styles.phones)}>
          <Shot
            name="ios-clean-group"
            alt="Telegram for iOS in Vesper Clean: a group chat with a code block, a poll and a voice message."
            sizes="(min-width: 960px) 250px, 44vw"
            priority
            style={styles.phone}
          />
          <Shot
            name="ios-pattern-dm"
            alt="Telegram for iOS in Vesper Pattern: a direct message on the doodle wallpaper."
            sizes="(min-width: 960px) 250px, 44vw"
            style={styles.phone}
          />
        </div>

        <nav {...stylex.attrs(styles.install)} aria-labelledby="add">
          <p id="add" {...stylex.attrs(styles.installHead)}>
            <span {...stylex.attrs(styles.installTitle)}>Add to Telegram</span>
            <span>
              {canScan ? "iOS options show a code to scan with your iPhone." : "Telegram asks before it applies the theme."}
            </span>
          </p>
          <div {...stylex.attrs(styles.cells)}>
            <For each={options}>
              {(o) => (
                <InstallLink
                  platform={o.platform}
                  variant={o.variant}
                  style={[styles.cell, o.platform === yours && o.variant === "clean" && styles.yours]}
                >
                  <span {...stylex.attrs(styles.cellPlatform)}>{o.name}</span>
                  <span {...stylex.attrs(styles.cellName)}>{variantName[o.variant]}</span>
                  <span {...stylex.attrs(styles.cellHint)}>{o.hint}</span>
                </InstallLink>
              )}
            </For>
          </div>
        </nav>
      </div>
    </section>
  )
}

const wide = "@media (min-width: 960px)"
const narrow = "@media (max-width: 719px)"

const styles = stylex.create({
  poster: {
    maxWidth: 1360,
    marginInline: "auto",
    paddingInline: {
      default: 40,
      [narrow]: 16,
    },
    paddingTop: "max(32px, env(safe-area-inset-top))",
    paddingBottom: {
      default: 96,
      [narrow]: 56,
    },
  },
  top: {
    display: "flex",
    alignItems: "start",
    justifyContent: "space-between",
    gap: 24,
  },
  heading: {
    display: "grid",
    gap: 6,
  },
  title: {
    fontSize: 22,
    lineHeight: 1.2,
    fontWeight: 650,
    letterSpacing: "-0.015em",
    color: color.text,
  },
  lead: {
    fontSize: 16,
    lineHeight: 1.45,
    color: color.muted,
    maxWidth: "44em",
  },
  leadLink: {
    color: color.text,
    textDecorationLine: "underline",
    textDecorationColor: color.raised,
    textUnderlineOffset: "0.22em",
    transitionProperty: "text-decoration-color",
    transitionDuration: "160ms",
    ":hover": {
      textDecorationColor: color.orange,
    },
  },
  source: {
    flexShrink: 0,
    fontSize: 14,
    color: {
      default: color.muted,
      ":hover": color.text,
    },
    textDecoration: "none",
    paddingTop: 4,
  },
  stage: {
    display: "grid",
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [wide]: "minmax(0, 1fr) auto",
    },
    gridTemplateAreas: {
      default: '"type" "install" "notes" "phones"',
      [wide]: '"type phones" "notes phones" "install install"',
    },
    alignItems: "end",
    columnGap: 56,
    rowGap: {
      default: 28,
      [wide]: 32,
    },
    marginTop: {
      default: 40,
      [wide]: 56,
    },
  },
  type: {
    gridArea: "type",
    containerType: "inline-size",
    display: "grid",
    rowGap: "2cqi",
  },
  hex: {
    margin: 0,
    fontFamily: '"Allo Display", "Allo", system-ui, sans-serif',
    fontFeatureSettings: '"ss03"',
    fontVariationSettings: '"wght" 620, "ROND" 12',
    fontSize: "23cqi",
    lineHeight: 0.8,
    letterSpacing: "-0.035em",
    whiteSpace: "nowrap",
    userSelect: "none",
  },
  glyph: {
    display: "inline-block",
    textAlign: "center",
  },
  orange: { color: color.orange },
  mint: { color: color.mint },
  notes: {
    gridArea: "notes",
    display: "grid",
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      "@media (min-width: 560px)": "1fr 1fr",
    },
    gap: 24,
  },
  note: {
    fontSize: 16,
    lineHeight: 1.45,
    color: color.muted,
    maxWidth: "24em",
  },
  noteHead: {
    color: color.text,
    fontWeight: 550,
  },
  phones: {
    gridArea: "phones",
    display: "grid",
    gridTemplateColumns: {
      default: "1fr 1fr",
      [wide]: "auto auto",
    },
    gap: {
      default: 12,
      [wide]: 20,
    },
    alignSelf: "end",
  },
  phone: {
    height: {
      default: "auto",
      [wide]: "min(58svh, 540px)",
    },
    width: {
      default: "100%",
      [wide]: "auto",
    },
    aspectRatio: "650 / 1436",
  },
  install: {
    gridArea: "install",
    display: "grid",
    gap: 12,
    marginTop: {
      default: 0,
      [wide]: 16,
    },
  },
  installHead: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    flexWrap: "wrap",
    columnGap: 16,
    rowGap: 2,
    fontSize: 14,
    color: color.muted,
  },
  installTitle: {
    color: color.text,
    fontWeight: 550,
  },
  cells: {
    display: "grid",
    gridTemplateColumns: {
      default: "repeat(2, minmax(0, 1fr))",
      [wide]: "repeat(4, minmax(0, 1fr))",
    },
    gap: 8,
  },
  cell: {
    display: "grid",
    gap: 2,
    paddingInline: 16,
    paddingTop: 14,
    paddingBottom: 14,
    borderRadius: 14,
    backgroundColor: {
      default: color.bar,
      ":hover": color.input,
    },
    boxShadow: `inset 0 0 0 1px ${color.selection}`,
    color: color.text,
    textDecoration: "none",
    transitionProperty: "background-color, box-shadow",
    transitionDuration: "160ms",
    transitionTimingFunction: ease.out,
  },
  yours: {
    boxShadow: "inset 0 0 0 1px rgb(255 199 153 / 0.45)",
  },
  cellPlatform: {
    fontSize: 12,
    color: color.muted,
  },
  cellName: {
    fontSize: 22,
    lineHeight: 1.15,
    fontWeight: 600,
    letterSpacing: "-0.015em",
    color: {
      default: color.text,
      ":is(a:hover > *)": color.orange,
      ":is([data-open] > *)": color.orange,
    },
    transitionProperty: "color",
    transitionDuration: "160ms",
  },
  cellHint: {
    fontSize: 12,
    color: color.muted,
  },
})
