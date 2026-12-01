import * as stylex from "@stylexjs/stylex"
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/solid/segmented-control"
import { createSignal, For } from "solid-js"
import { allo, author, deeper, files, links, rauno, repo, roles, vesper, type Platform, type Variant } from "./content"
import { CopyStatus, Greys, Roles } from "./Palette"
import { MacShot, PhoneShots } from "./Shots"
import { color, ease } from "./tokens.stylex"

const platforms: { id: Platform; name: string }[] = [
  { id: "macos", name: "macOS" },
  { id: "ios", name: "iOS" },
]

export function App() {
  const [variant, setVariant] = createSignal<Variant>("clean")

  return (
    <div {...stylex.attrs(styles.page)}>
      <main {...stylex.attrs(styles.main)}>
        <header {...stylex.attrs(styles.column, styles.intro)}>
          <img src="/favicon.svg" width="44" height="44" alt="" {...stylex.attrs(styles.icon)} />
          <h1 {...stylex.attrs(styles.h1)}>Vesper for Telegram</h1>
          <p {...stylex.attrs(styles.lead)}>
            A dark theme for Telegram on macOS and iOS, made from the colours of{" "}
            <a {...stylex.attrs(styles.link)} href={vesper}>
              Vesper
            </a>
            , the editor theme by{" "}
            <a {...stylex.attrs(styles.link)} href={rauno}>
              Rauno Freiberg
            </a>
            .
          </p>
        </header>

        <section {...stylex.attrs(styles.column, styles.block)} aria-labelledby="install">
          <h2 id="install" {...stylex.attrs(styles.h2)}>
            Install
          </h2>
          <table {...stylex.attrs(styles.table)}>
            <tbody>
              <For each={platforms}>
                {(platform) => (
                  <tr>
                    <th scope="row" {...stylex.attrs(styles.th)}>
                      {platform.name}
                    </th>
                    <td {...stylex.attrs(styles.td)}>
                      <a
                        {...stylex.attrs(styles.install)}
                        href={links[platform.id].clean}
                        aria-label={`${platform.name}, Clean`}
                      >
                        Clean
                      </a>
                    </td>
                    <td {...stylex.attrs(styles.td)}>
                      <a
                        {...stylex.attrs(styles.install)}
                        href={links[platform.id].pattern}
                        aria-label={`${platform.name}, Pattern`}
                      >
                        Pattern
                      </a>
                    </td>
                  </tr>
                )}
              </For>
            </tbody>
          </table>
          <p {...stylex.attrs(styles.body)}>
            Open a link on the device you want the theme on, and Telegram asks to apply it. Clean keeps a solid #101010
            canvas behind your chats; Pattern lays Telegram's doodles over black.
          </p>
        </section>

        <section {...stylex.attrs(styles.wide, styles.shots)} aria-label="Screenshots">
          <div {...stylex.attrs(styles.shotsBar)}>
            <p {...stylex.attrs(styles.caption)}>Telegram for macOS and iOS, with demo chats.</p>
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
          <MacShot variant={variant()} />
          <PhoneShots variant={variant()} />
        </section>

        <section {...stylex.attrs(styles.column, styles.block)} aria-labelledby="colours">
          <h2 id="colours" {...stylex.attrs(styles.h2)}>
            Colours
          </h2>
          <p {...stylex.attrs(styles.body)}>
            Each colour is a token from Vesper's theme file, used for the part of Telegram that does the same job. The
            greys are only Vesper's twelve steps. Click a value to copy it.
          </p>
        </section>
        <div {...stylex.attrs(styles.wide, styles.block)}>
          <Greys />
          <Roles roles={roles} />
        </div>

        <section {...stylex.attrs(styles.column, styles.block)} aria-labelledby="deeper">
          <h3 id="deeper" {...stylex.attrs(styles.h2)}>
            Four that aren't Vesper's
          </h3>
          <p {...stylex.attrs(styles.body)}>
            Telegram draws white icons on a few fills, and Vesper's coral and peppermint are too light under white. These
            four are deeper versions of them.
          </p>
        </section>
        <div {...stylex.attrs(styles.wide)}>
          <Roles roles={deeper} />
        </div>

        <section {...stylex.attrs(styles.column, styles.block)} aria-labelledby="files">
          <h2 id="files" {...stylex.attrs(styles.h2)}>
            From a file
          </h2>
          <p {...stylex.attrs(styles.body)}>
            On macOS, download <File name={files.macos.clean} /> or <File name={files.macos.pattern} />, then open
            Settings → Appearance → … → Create New Theme → Edit → Update from file. The install links above are the
            better route: the local editor drops the outgoing bubble colours when it syncs.
          </p>
          <p {...stylex.attrs(styles.body)}>
            On iOS, send <File name={files.ios.clean} /> or <File name={files.ios.pattern} /> to Saved Messages or
            AirDrop it, tap the file, and tap Apply.
          </p>
        </section>
      </main>

      <footer {...stylex.attrs(styles.column, styles.footer)}>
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
          .{" "}
          <a {...stylex.attrs(styles.footLink)} href={repo}>
            Source
          </a>
          , MIT licence.
        </p>
      </footer>
      <CopyStatus />
    </div>
  )
}

function File(props: { name: string }) {
  return (
    <a {...stylex.attrs(styles.link)} href={`/files/${props.name}`} download translate="no">
      {props.name}
    </a>
  )
}

const narrow = "@media (max-width: 719px)"

const styles = stylex.create({
  page: {
    paddingInline: {
      default: 32,
      [narrow]: 16,
    },
    paddingTop: "calc(env(safe-area-inset-top) + clamp(56px, 12vh, 120px))",
    color: color.text,
    fontSize: 15,
    lineHeight: 1.6,
  },
  main: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    rowGap: 56,
  },
  column: {
    width: "100%",
    maxWidth: 1100,
    marginInline: "auto",
  },
  wide: {
    width: "100%",
    maxWidth: 1100,
    marginInline: "auto",
    minWidth: 0,
  },
  intro: {
    display: "grid",
    gap: 14,
  },
  block: {
    display: "grid",
    gap: 14,
  },
  icon: {
    borderRadius: 11,
    marginBottom: 10,
  },
  h1: {
    fontSize: 26,
    lineHeight: 1.2,
    fontWeight: 600,
    letterSpacing: "-0.02em",
  },
  lead: {
    fontSize: 17,
    lineHeight: 1.55,
    color: color.muted,
    maxWidth: "34em",
  },
  h2: {
    fontSize: 15,
    fontWeight: 600,
    letterSpacing: "-0.005em",
  },
  body: {
    color: color.muted,
    maxWidth: "40em",
  },
  link: {
    color: color.text,
    textDecorationLine: "underline",
    textDecorationColor: color.raised,
    textDecorationThickness: 1,
    textUnderlineOffset: "0.24em",
    transitionProperty: "text-decoration-color",
    transitionDuration: "160ms",
    ":hover": {
      textDecorationColor: color.orange,
    },
  },
  table: {
    borderCollapse: "collapse",
    width: "100%",
    maxWidth: 360,
  },
  th: {
    textAlign: "start",
    fontWeight: 400,
    color: color.muted,
    paddingBlock: 6,
    paddingInlineStart: 0,
    paddingInlineEnd: 24,
    width: "40%",
  },
  td: {
    paddingBlock: 6,
    paddingInlineStart: 0,
    paddingInlineEnd: 24,
  },
  install: {
    color: color.orange,
    fontWeight: 500,
    textDecorationLine: "underline",
    textDecorationColor: "rgb(255 199 153 / 0.3)",
    textDecorationThickness: 1,
    textUnderlineOffset: "0.24em",
    transitionProperty: "text-decoration-color",
    transitionDuration: "160ms",
    ":hover": {
      textDecorationColor: color.orange,
    },
  },
  shots: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    gap: {
      default: 40,
      [narrow]: 24,
    },
    marginBlock: {
      default: 40,
      [narrow]: 16,
    },
  },
  shotsBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: -16,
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
    borderRadius: 9,
    backgroundColor: color.bar,
  },
  indicator: {
    position: "absolute",
    zIndex: -1,
    top: "var(--segmented-control-indicator-top)",
    left: "var(--segmented-control-indicator-left)",
    width: "var(--segmented-control-indicator-width)",
    height: "var(--segmented-control-indicator-height)",
    borderRadius: 7,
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
    paddingBlock: 4,
    paddingInline: 12,
    borderRadius: 7,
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
    paddingTop: 32,
    paddingBottom: "calc(40px + env(safe-area-inset-bottom))",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.bar,
    fontSize: 13,
    color: color.faint,
    maxWidth: "none",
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
