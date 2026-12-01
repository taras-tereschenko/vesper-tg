import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui-sdk/solid/button"
import { createSignal, For, Show } from "solid-js"
import { greys, type Role } from "./content"
import { color, ease } from "./tokens.stylex"

const [copied, setCopied] = createSignal<string | null>(null)
const [message, setMessage] = createSignal("")
let timer: ReturnType<typeof setTimeout> | undefined

async function copy(id: string, hex: string) {
  clearTimeout(timer)
  try {
    await navigator.clipboard.writeText(hex)
    setCopied(id)
    setMessage(`Copied ${hex}`)
  } catch {
    setCopied(null)
    setMessage(`Couldn't copy ${hex}. Select it and copy it instead.`)
  }
  timer = setTimeout(() => {
    setCopied(null)
    setMessage("")
  }, 1400)
}

export function Greys() {
  return (
    <ol {...stylex.attrs(styles.ramp)}>
      <For each={greys}>
        {(hex, i) => (
          <li {...stylex.attrs(styles.step)}>
            <Button
              {...stylex.attrs(styles.chip, i() === 0 && styles.start, i() === 5 && styles.rowEnd, i() === 6 && styles.rowStart, i() === 11 && styles.end)}
              style={{ "background-color": hex }}
              aria-label={`Copy grey ${hex}`}
              onClick={() => copy(`grey ${hex}`, hex)}
            />
            <span {...stylex.attrs(styles.stepHex)} translate="no" aria-hidden="true">
              {copied() === `grey ${hex}` ? "Copied" : hex.slice(1)}
            </span>
          </li>
        )}
      </For>
    </ol>
  )
}

export function Roles(props: { roles: Role[] }) {
  return (
    <ul {...stylex.attrs(styles.rows)}>
      <For each={props.roles}>
        {(role) => (
          <li {...stylex.attrs(styles.row)}>
            <span {...stylex.attrs(styles.values)}>
              <For each={role.swatches}>
                {(swatch) => (
                  <Button
                    {...stylex.attrs(styles.value)}
                    aria-label={`Copy ${role.role} colour ${swatch.hex}`}
                    onClick={() => copy(`${role.role} ${swatch.hex}`, swatch.hex)}
                  >
                    <span {...stylex.attrs(styles.dot)} style={{ "background-color": swatch.hex }} />
                    <span translate="no">{copied() === `${role.role} ${swatch.hex}` ? "Copied" : swatch.hex}</span>
                  </Button>
                )}
              </For>
            </span>
            <span {...stylex.attrs(styles.role)}>{role.role}</span>
            <span {...stylex.attrs(styles.tokens)} translate="no">
              {role.tokens.join(", ")}
              <Show when={role.note}>{role.tokens.length ? ` (${role.note})` : role.note}</Show>
            </span>
          </li>
        )}
      </For>
    </ul>
  )
}

export function CopyStatus() {
  return (
    <p role="status" {...stylex.attrs(styles.status)}>
      {message()}
    </p>
  )
}

const narrow = "@media (max-width: 719px)"

const styles = stylex.create({
  ramp: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gridTemplateColumns: {
      default: "repeat(12, minmax(0, 1fr))",
      [narrow]: "repeat(6, minmax(0, 1fr))",
    },
    rowGap: 14,
  },
  step: {
    display: "grid",
    gap: 8,
    minWidth: 0,
  },
  chip: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    padding: 0,
    height: 44,
    width: "100%",
    cursor: "copy",
    boxShadow: "inset 0 0 0 0.5px rgb(255 255 255 / 0.05)",
  },
  start: { borderStartStartRadius: 10, borderEndStartRadius: 10 },
  end: { borderStartEndRadius: 10, borderEndEndRadius: 10 },
  rowEnd: {
    borderStartEndRadius: { default: 0, [narrow]: 10 },
    borderEndEndRadius: { default: 0, [narrow]: 10 },
  },
  rowStart: {
    borderStartStartRadius: { default: 0, [narrow]: 10 },
    borderEndStartRadius: { default: 0, [narrow]: 10 },
  },
  stepHex: {
    fontSize: 11,
    fontVariantNumeric: "tabular-nums",
    color: color.faint,
    textTransform: "uppercase",
    letterSpacing: "0.02em",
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
      default: "190px minmax(0, 1fr) minmax(0, 1.3fr)",
      [narrow]: "1fr",
    },
    alignItems: "baseline",
    columnGap: 20,
    rowGap: 2,
    paddingBlock: 9,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.bar,
  },
  values: {
    display: "flex",
    flexWrap: "wrap",
    columnGap: 14,
  },
  value: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    padding: 0,
    backgroundColor: "transparent",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    color: {
      default: color.text,
      "@media (hover: hover)": { ":hover": color.orange },
    },
    fontFamily: "inherit",
    fontSize: 14,
    fontVariantNumeric: "tabular-nums",
    cursor: "copy",
    transitionProperty: "color",
    transitionDuration: "140ms",
    transitionTimingFunction: ease.out,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 4,
    boxShadow: "inset 0 0 0 1px rgb(255 255 255 / 0.08)",
    alignSelf: "center",
  },
  role: {
    fontSize: 14,
    color: color.text,
  },
  tokens: {
    fontSize: 13,
    color: color.faint,
    overflowWrap: "anywhere",
  },
  status: {
    position: "absolute",
    width: 1,
    height: 1,
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
})
