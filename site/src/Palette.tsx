import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui-sdk/solid/button"
import { createToaster, Toast, ToastDescription, ToastRegion, ToastTitle } from "@ui-sdk/solid/toast"
import { For, Show } from "solid-js"
import { deeper, greys, roles, type Role } from "./content"
import { color, ease, font } from "./tokens.stylex"

const toast = createToaster({ duration: 2200 })

const clock = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })

async function copy(hex: string) {
  try {
    await navigator.clipboard.writeText(hex)
    toast(hex, { id: "copied", description: clock() })
  } catch {
    toast("Couldn't copy. Select the value instead.", { id: "copied", description: clock(), type: "error" })
  }
}

const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255) > 128
}

export function Palette() {
  return (
    <section {...stylex.attrs(styles.section)} aria-labelledby="palette">
      <div {...stylex.attrs(styles.intro)}>
        <h2 id="palette" {...stylex.attrs(styles.h2)}>
          Every colour has a source
        </h2>
        <p {...stylex.attrs(styles.lead)}>
          Each colour in the theme is a token from Vesper's own editor theme, mapped to the part of Telegram that does
          the same job. Click a value to copy it.
        </p>
      </div>

      <div {...stylex.attrs(styles.greys)}>
        <h3 {...stylex.attrs(styles.h3)}>The greys are Vesper's twelve steps, and only those</h3>
        <ol {...stylex.attrs(styles.ramp)}>
          <For each={greys}>
            {(hex) => (
              <li {...stylex.attrs(styles.step)}>
                <Button
                  {...stylex.attrs(styles.chip)}
                  style={{ "background-color": hex }}
                  aria-label={`Copy grey ${hex}`}
                  onClick={() => copy(hex)}
                />
                <span {...stylex.attrs(styles.stepHex)} aria-hidden="true">
                  {hex.slice(1)}
                </span>
              </li>
            )}
          </For>
        </ol>
      </div>

      <div {...stylex.attrs(styles.table)}>
        <div {...stylex.attrs(styles.head)} aria-hidden="true">
          <span>Colour</span>
          <span>In Telegram</span>
          <span>In Vesper</span>
        </div>
        <ul {...stylex.attrs(styles.rows)}>
          <For each={roles}>{(role) => <Row role={role} />}</For>
        </ul>
      </div>

      <div {...stylex.attrs(styles.extra)}>
        <h3 {...stylex.attrs(styles.h3)}>Four deeper tones, for fills under white icons</h3>
        <p {...stylex.attrs(styles.small)}>
          Telegram draws white icons on a few fills, and Vesper's pastel coral and peppermint are too light under
          white. These four are the only colours that aren't Vesper's.
        </p>
        <ul {...stylex.attrs(styles.rows)}>
          <For each={deeper}>{(role) => <Row role={role} />}</For>
        </ul>
      </div>

      <ToastRegion {...stylex.attrs(styles.region)} toaster={toast} side="bottom" align="end">
        {() => (
          <Toast {...stylex.attrs(styles.toast)}>
            <ToastTitle {...stylex.attrs(styles.toastTitle)} />
            <span {...stylex.attrs(styles.toastMeta)}>
              <ToastDescription />
              <svg {...stylex.attrs(styles.ticks)} aria-hidden="true" viewBox="0 0 18 12" width="16" height="11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="m1 6.5 3.2 3.2L11 2.5M7.6 9.3l.4.4L15.5 2.5" />
              </svg>
            </span>
          </Toast>
        )}
      </ToastRegion>
    </section>
  )
}

function Row(props: { role: Role }) {
  return (
    <li {...stylex.attrs(styles.row)}>
      <span {...stylex.attrs(styles.values)}>
        <For each={props.role.swatches}>
          {(swatch) => (
            <Button
              {...stylex.attrs(styles.value)}
              aria-label={`Copy ${props.role.role} colour ${swatch.hex}`}
              onClick={() => copy(swatch.hex)}
            >
              <span
                {...stylex.attrs(styles.dot, isLight(swatch.hex) && styles.dotLight)}
                style={{ "background-color": swatch.hex }}
              />
              <span translate="no">{swatch.hex}</span>
            </Button>
          )}
        </For>
      </span>
      <span {...stylex.attrs(styles.role)}>{props.role.role}</span>
      <span {...stylex.attrs(styles.tokens)}>
        <For each={props.role.tokens}>{(token) => <code {...stylex.attrs(styles.token)} translate="no">{token}</code>}</For>
        <Show when={props.role.note}>
          <span {...stylex.attrs(styles.note)} translate="no">{props.role.note}</span>
        </Show>
      </span>
    </li>
  )
}

const narrow = "@media (max-width: 719px)"

const styles = stylex.create({
  section: {
    display: "grid",
    gap: 48,
  },
  intro: {
    display: "grid",
    gap: 14,
    maxWidth: 620,
  },
  h2: {
    fontSize: "clamp(28px, 4vw, 40px)",
    lineHeight: 1.08,
    fontWeight: 600,
    letterSpacing: "-0.035em",
  },
  h3: {
    fontSize: 15,
    lineHeight: "22px",
    fontWeight: 500,
    letterSpacing: "-0.01em",
    color: color.text,
  },
  lead: {
    fontSize: 16,
    lineHeight: 1.55,
    color: color.muted,
  },
  small: {
    fontSize: 14,
    lineHeight: 1.55,
    color: color.muted,
    maxWidth: 620,
  },
  greys: {
    display: "grid",
    gap: 16,
  },
  ramp: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gridTemplateColumns: {
      default: "repeat(12, 1fr)",
      [narrow]: "repeat(6, 1fr)",
    },
    gap: 6,
  },
  step: {
    display: "grid",
    gap: 8,
  },
  chip: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    padding: 0,
    height: {
      default: 72,
      [narrow]: 52,
    },
    borderRadius: 10,
    cursor: "copy",
    boxShadow: `inset 0 0 0 1px rgb(255 255 255 / 0.06)`,
    translate: {
      default: "0 0",
      "@media (hover: hover)": { ":hover": "0 -3px" },
    },
    scale: {
      default: 1,
      ":active": 0.96,
    },
    transitionProperty: "translate, scale",
    transitionDuration: "180ms",
    transitionTimingFunction: ease.out,
  },
  stepHex: {
    fontFamily: font.mono,
    fontSize: 11,
    color: color.faint,
    textTransform: "uppercase",
    textAlign: "center",
  },
  table: {
    display: "grid",
  },
  head: {
    display: {
      default: "grid",
      [narrow]: "none",
    },
    gridTemplateColumns: "minmax(200px, 1.1fr) 1fr 1.4fr",
    gap: 24,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.selection,
    fontFamily: font.mono,
    fontSize: 12,
    color: color.faint,
  },
  rows: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
  },
  row: {
    display: "grid",
    gridTemplateColumns: {
      default: "minmax(200px, 1.1fr) 1fr 1.4fr",
      [narrow]: "1fr",
    },
    alignItems: "center",
    gap: {
      default: 24,
      [narrow]: 6,
    },
    paddingBlock: {
      default: 12,
      [narrow]: 14,
    },
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.selection,
  },
  values: {
    display: "flex",
    flexWrap: "wrap",
    gap: 6,
    marginInlineStart: -8,
  },
  value: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    paddingBlock: 6,
    paddingInline: 8,
    borderRadius: 8,
    backgroundColor: {
      default: "transparent",
      "@media (hover: hover)": { ":hover": color.bar },
    },
    color: color.text,
    fontFamily: font.mono,
    fontSize: 14,
    cursor: "copy",
    scale: {
      default: 1,
      ":active": 0.97,
    },
    transitionProperty: "background-color, scale",
    transitionDuration: "140ms",
    transitionTimingFunction: ease.out,
  },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 6,
    boxShadow: "inset 0 0 0 1px rgb(255 255 255 / 0.08)",
  },
  dotLight: {
    boxShadow: "none",
  },
  role: {
    fontSize: 15,
    color: color.text,
  },
  tokens: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "baseline",
    columnGap: 12,
    rowGap: 2,
  },
  token: {
    fontFamily: font.mono,
    fontSize: 13,
    color: color.muted,
  },
  note: {
    fontFamily: font.mono,
    fontSize: 12,
    color: color.faint,
  },
  extra: {
    display: "grid",
    gap: 12,
  },
  region: {
    position: "fixed",
    insetInlineEnd: "max(16px, env(safe-area-inset-right))",
    bottom: "calc(20px + env(safe-area-inset-bottom))",
    zIndex: 50,
    width: 280,
    pointerEvents: "none",
    height: "var(--toast-front-height)",
  },
  // Copying a value sends it as a message: the outgoing bubble from the theme, with its time and ticks.
  toast: {
    position: "absolute",
    bottom: 0,
    insetInlineEnd: 0,
    display: "flex",
    alignItems: "end",
    gap: 10,
    paddingBlock: 8,
    paddingInline: 12,
    borderRadius: "16px 16px 4px 16px",
    backgroundColor: color.outgoing,
    boxShadow: `inset 0 0 0 1px ${color.outgoingBorder}, 0 12px 32px rgb(0 0 0 / 0.5)`,
    pointerEvents: "auto",
    userSelect: "none",
    translate: {
      default: "var(--toast-swipe-x, 0px) var(--toast-swipe-y, 0px)",
      ":is([data-starting-style], [data-ending-style])": "0 12px",
    },
    opacity: {
      default: 1,
      ":is([data-starting-style], [data-ending-style])": 0,
    },
    scale: {
      default: 1,
      ":is([data-starting-style], [data-ending-style])": 0.96,
    },
    transformOrigin: "bottom right",
    transitionProperty: {
      default: "translate, opacity, scale",
      ":is([data-swiping])": "none",
      "@media (prefers-reduced-motion: reduce)": "opacity",
    },
    transitionDuration: "260ms",
    transitionTimingFunction: ease.out,
  },
  toastTitle: {
    fontFamily: font.mono,
    fontSize: 15,
    lineHeight: "20px",
    color: color.text,
  },
  toastMeta: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    fontSize: 12,
    lineHeight: "16px",
    color: color.outgoingMuted,
  },
  ticks: {
    color: color.mint,
  },
})
