import * as stylex from "@stylexjs/stylex"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ui-sdk/solid/hover-card"
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/solid/segmented-control"
import { createSignal, For, Show } from "solid-js"
import { allo, author, links, repo, vesper, type Platform, type Variant } from "./content"
import { Inspector } from "./Inspector"
import { QR } from "./QR"
import { PhoneShots } from "./Shots"
import { color, ease } from "./tokens.stylex"

// iPadOS reports a Mac user agent; touch points tell them apart.
const onIOS =
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)
const canScan = !onIOS && !matchMedia("(pointer: coarse)").matches

const platforms: { id: Platform; name: string }[] = [
  { id: "macos", name: "macOS" },
  { id: "ios", name: "iOS" },
]
const variantName: Record<Variant, string> = { clean: "Clean", pattern: "Pattern" }

export function App() {
  const [variant, setVariant] = createSignal<Variant>("clean")

  return (
    <div {...stylex.attrs(styles.page)}>
      <header {...stylex.attrs(styles.bar)}>
        <a {...stylex.attrs(styles.brand)} href="/">
          <img src="/favicon.svg" width="24" height="24" alt="" {...stylex.attrs(styles.brandIcon)} />
          Vesper for Telegram
        </a>
        <a {...stylex.attrs(styles.quiet)} href={repo}>
          Source
        </a>
      </header>

      <main {...stylex.attrs(styles.main)}>
        <section {...stylex.attrs(styles.hero)} aria-labelledby="title">
          <div {...stylex.attrs(styles.heroText)}>
            <h1 id="title" {...stylex.attrs(styles.h1)}>
              <span {...stylex.attrs(styles.h1Strong)}>Vesper</span> for Telegram
            </h1>
            <p {...stylex.attrs(styles.lead)}>
              <a {...stylex.attrs(styles.link)} href={vesper}>
                Vesper
              </a>
              , Rauno Freiberg's editor theme, ported to Telegram for macOS and iOS one colour at a time.
            </p>
          </div>

          <div {...stylex.attrs(styles.install)}>
            <h2 {...stylex.attrs(styles.label)}>Install</h2>
            <table {...stylex.attrs(styles.table)}>
              <tbody>
                <For each={platforms}>
                  {(platform) => (
                    <tr {...stylex.attrs(styles.tr)}>
                      <th scope="row" {...stylex.attrs(styles.th)}>
                        {platform.name}
                      </th>
                      <For each={["clean", "pattern"] as Variant[]}>
                        {(v) => (
                          <td {...stylex.attrs(styles.td)}>
                            <Show
                              when={platform.id === "ios" && canScan}
                              fallback={
                                <a
                                  {...stylex.attrs(styles.installLink)}
                                  href={links[platform.id][v]}
                                  aria-label={`${platform.name}, ${variantName[v]}`}
                                >
                                  {variantName[v]}
                                </a>
                              }
                            >
                              <HoverCard delay={120} closeDelay={160}>
                                <HoverCardTrigger
                                  {...stylex.attrs(styles.installLink)}
                                  href={links[platform.id][v]}
                                  aria-label={`${platform.name}, ${variantName[v]}`}
                                >
                                  {variantName[v]}
                                </HoverCardTrigger>
                                <HoverCardContent {...stylex.attrs(styles.card)} side="bottom" sideOffset={10}>
                                  <QR text={links.ios[v]} label={`QR code for Vesper ${variantName[v]} on iOS`} />
                                  <p {...stylex.attrs(styles.cardText)}>Scan with your iPhone, then tap Apply.</p>
                                </HoverCardContent>
                              </HoverCard>
                            </Show>
                          </td>
                        )}
                      </For>
                    </tr>
                  )}
                </For>
              </tbody>
            </table>
            <p {...stylex.attrs(styles.note)}>
              Clean keeps a solid canvas. Pattern adds Telegram's doodles on black.
              {canScan ? " Point at an iOS link for a code to scan." : ""}
            </p>
          </div>
        </section>

        <section {...stylex.attrs(styles.figure)} aria-label="Telegram for macOS in Vesper">
          <div {...stylex.attrs(styles.figureBar)}>
            <p {...stylex.attrs(styles.caption)}>Telegram for macOS. The chats are made up.</p>
            <SegmentedControl
              {...stylex.attrs(styles.toggle)}
              aria-label="Variant shown"
              value={variant()}
              onValueChange={(next) => next && setVariant(next as Variant)}
            >
              <SegmentedControlIndicator {...stylex.attrs(styles.indicator)} />
              <SegmentedControlItem {...stylex.attrs(styles.toggleItem)} value="clean">
                Clean
              </SegmentedControlItem>
              <SegmentedControlItem {...stylex.attrs(styles.toggleItem)} value="pattern">
                Pattern
              </SegmentedControlItem>
            </SegmentedControl>
          </div>
          <Inspector variant={variant()} />
        </section>

        <section {...stylex.attrs(styles.figure)} aria-label="Telegram for iOS in Vesper">
          <p {...stylex.attrs(styles.caption)}>Telegram for iOS, in {variantName[variant()]}.</p>
          <PhoneShots variant={variant()} />
        </section>
      </main>

      <footer {...stylex.attrs(styles.footer)}>
        <p>
          Colours from{" "}
          <a {...stylex.attrs(styles.footLink)} href={vesper}>
            Vesper
          </a>{" "}
          by Rauno Freiberg. Set in{" "}
          <a {...stylex.attrs(styles.footLink)} href={allo}>
            Allo
          </a>{" "}
          by Josh Puckett. Icon from{" "}
          <a {...stylex.attrs(styles.footLink)} href="https://hugeicons.com">
            Hugeicons
          </a>
          . Not affiliated with Telegram.
        </p>
        <p>
          Ported by{" "}
          <a {...stylex.attrs(styles.footLink)} href={author}>
            Taras Tereschenko
          </a>
          . MIT licence.
        </p>
      </footer>
    </div>
  )
}

const narrow = "@media (max-width: 719px)"
const wide = "@media (min-width: 960px)"

const styles = stylex.create({
  page: {
    width: "100%",
    maxWidth: 1180,
    marginInline: "auto",
    paddingInline: {
      default: 40,
      [narrow]: 16,
    },
    color: color.text,
    fontSize: 15,
    lineHeight: 1.55,
  },
  bar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 72,
    paddingTop: "env(safe-area-inset-top)",
  },
  brand: {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    color: color.text,
    fontWeight: 600,
    fontSize: 14,
    textDecoration: "none",
  },
  brandIcon: {
    borderRadius: 6,
  },
  quiet: {
    fontSize: 14,
    color: {
      default: color.faint,
      ":hover": color.text,
    },
    textDecoration: "none",
    transitionProperty: "color",
    transitionDuration: "160ms",
  },
  main: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    rowGap: {
      default: 72,
      [narrow]: 48,
    },
  },
  hero: {
    display: "grid",
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [wide]: "minmax(0, 1fr) 300px",
    },
    alignItems: "end",
    columnGap: 64,
    rowGap: 40,
    paddingTop: {
      default: 88,
      [narrow]: 40,
    },
  },
  heroText: {
    display: "grid",
    gap: 20,
  },
  h1: {
    fontSize: "clamp(46px, 7.4vw, 92px)",
    lineHeight: 0.94,
    fontWeight: 300,
    letterSpacing: "-0.04em",
    textWrap: "balance",
  },
  h1Strong: {
    fontWeight: 650,
  },
  lead: {
    fontSize: {
      default: 20,
      [narrow]: 17,
    },
    lineHeight: 1.45,
    color: color.muted,
    maxWidth: "26em",
    letterSpacing: "-0.01em",
  },
  link: {
    color: color.text,
    textDecorationLine: "underline",
    textDecorationColor: color.raised,
    textDecorationThickness: 1,
    textUnderlineOffset: "0.2em",
    transitionProperty: "text-decoration-color",
    transitionDuration: "160ms",
    ":hover": {
      textDecorationColor: color.orange,
    },
  },
  install: {
    display: "grid",
    gap: 12,
    paddingBottom: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: 500,
    color: color.faint,
  },
  table: {
    borderCollapse: "collapse",
    width: "100%",
  },
  tr: {
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.selection,
  },
  th: {
    textAlign: "start",
    fontWeight: 500,
    color: color.text,
    paddingBlock: 10,
    paddingInlineStart: 0,
  },
  td: {
    paddingBlock: 10,
    paddingInlineStart: 0,
    textAlign: "end",
    width: "33%",
  },
  installLink: {
    color: color.orange,
    fontWeight: 500,
    textDecorationLine: "underline",
    textDecorationColor: "rgb(255 199 153 / 0.28)",
    textDecorationThickness: 1,
    textUnderlineOffset: "0.24em",
    transitionProperty: "text-decoration-color",
    transitionDuration: "160ms",
    ":hover": {
      textDecorationColor: color.orange,
    },
    ":is([data-open])": {
      textDecorationColor: color.orange,
    },
  },
  note: {
    fontSize: 13,
    lineHeight: 1.5,
    color: color.faint,
  },
  card: {
    display: "grid",
    justifyItems: "center",
    gap: 10,
    padding: 12,
    paddingBottom: 10,
    borderRadius: 16,
    backgroundColor: color.bar,
    boxShadow: `inset 0 0 0 1px ${color.border}, 0 18px 40px rgb(0 0 0 / 0.55)`,
    zIndex: 20,
    transformOrigin: "var(--transform-origin)",
    opacity: {
      default: 1,
      ":is([data-starting-style], [data-ending-style])": 0,
    },
    scale: {
      default: 1,
      ":is([data-starting-style], [data-ending-style])": 0.96,
      "@media (prefers-reduced-motion: reduce)": 1,
    },
    transitionProperty: "opacity, scale",
    transitionDuration: "160ms",
    transitionTimingFunction: ease.out,
  },
  cardText: {
    fontSize: 12,
    color: color.muted,
  },
  figure: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    gap: 16,
  },
  figureBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 12,
  },
  caption: {
    fontSize: 13,
    color: color.faint,
  },
  toggle: {
    position: "relative",
    display: "inline-flex",
    isolation: "isolate",
    padding: 2,
    borderRadius: 10,
    backgroundColor: color.bar,
  },
  indicator: {
    position: "absolute",
    zIndex: -1,
    top: "var(--segmented-control-indicator-top)",
    left: "var(--segmented-control-indicator-left)",
    width: "var(--segmented-control-indicator-width)",
    height: "var(--segmented-control-indicator-height)",
    borderRadius: 8,
    backgroundColor: color.raised,
    opacity: {
      default: 0,
      ":is([data-visible])": 1,
    },
    transitionProperty: {
      default: "left, width",
      ":is([data-activation-direction='none'])": "none",
      "@media (prefers-reduced-motion: reduce)": "none",
    },
    transitionDuration: "220ms",
    transitionTimingFunction: ease.out,
  },
  toggleItem: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    backgroundColor: "transparent",
    paddingBlock: 5,
    paddingInline: 14,
    borderRadius: 8,
    fontFamily: "inherit",
    fontSize: 13,
    lineHeight: "20px",
    fontWeight: 500,
    cursor: "pointer",
    userSelect: "none",
    color: {
      default: color.faint,
      ":is([data-checked])": color.text,
      "@media (hover: hover)": { ":hover": color.text },
    },
    transitionProperty: "color",
    transitionDuration: "160ms",
  },
  footer: {
    display: "grid",
    gap: 4,
    marginTop: 120,
    paddingTop: 28,
    paddingBottom: "calc(40px + env(safe-area-inset-bottom))",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.bar,
    fontSize: 13,
    color: color.faint,
  },
  footLink: {
    color: color.muted,
    textDecorationLine: "underline",
    textDecorationColor: color.border,
    textUnderlineOffset: "0.22em",
    ":hover": {
      color: color.text,
    },
  },
})
