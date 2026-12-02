import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui-sdk/solid/button"
import { createSignal, For } from "solid-js"
import { color, ease } from "./tokens.stylex"

type Entry = { role: string; hex: string; token: string; light?: boolean }

const entries: Entry[] = [
  { role: "Links, buttons", hex: "#FFC799", token: "button.background", light: true },
  { role: "Replies, ticks", hex: "#99FFE4", token: "editorGutter.addedBackground", light: true },
  { role: "Your messages", hex: "#1B2421", token: "diffEditor.insertedLineBackground" },
  { role: "Chat background", hex: "#101010", token: "editor.background" },
  { role: "Bars, sidebar", hex: "#161616", token: "tab.activeBackground" },
  { role: "Their messages", hex: "#1C1C1C", token: "input.background" },
]

function Tile(props: { entry: Entry }) {
  const [copied, setCopied] = createSignal(false)
  let timer: ReturnType<typeof setTimeout> | undefined
  return (
    <Button
      {...stylex.attrs(styles.tile, props.entry.light ? styles.onLight : styles.onDark)}
      style={{ "background-color": props.entry.hex }}
      aria-label={`Copy ${props.entry.role} colour ${props.entry.hex}`}
      onClick={async () => {
        clearTimeout(timer)
        try {
          await navigator.clipboard.writeText(props.entry.hex)
          setCopied(true)
          timer = setTimeout(() => setCopied(false), 1200)
        } catch {
          setCopied(false)
        }
      }}
    >
      <span {...stylex.attrs(styles.role)}>{props.entry.role}</span>
      <span {...stylex.attrs(styles.hex)} translate="no">
        {copied() ? "Copied" : props.entry.hex}
      </span>
      <span {...stylex.attrs(styles.token)} translate="no">
        {props.entry.token}
      </span>
    </Button>
  )
}

// The palette as a Telegram photo album: one tile per colour, filled with it, tap to copy.
export function Code() {
  return (
    <div {...stylex.attrs(styles.album)}>
      <For each={entries}>{(entry) => <Tile entry={entry} />}</For>
    </div>
  )
}

const styles = stylex.create({
  album: {
    display: "grid",
    gridTemplateColumns: {
      default: "repeat(3, minmax(0, 1fr))",
      "@media (max-width: 519px)": "repeat(2, minmax(0, 1fr))",
    },
    gap: 3,
    marginTop: 10,
    marginBottom: 4,
    borderRadius: 14,
    overflow: "hidden",
  },
  tile: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    display: "grid",
    alignContent: "end",
    gap: 2,
    aspectRatio: "4 / 3",
    paddingInline: 14,
    paddingBottom: 12,
    textAlign: "start",
    fontFamily: "inherit",
    cursor: "copy",
    boxShadow: "inset 0 0 0 1px rgb(255 255 255 / 0.06)",
    scale: {
      default: 1,
      ":active": 0.98,
    },
    transitionProperty: "scale",
    transitionDuration: "120ms",
    transitionTimingFunction: ease.out,
  },
  onLight: {
    color: color.onAccent,
  },
  onDark: {
    color: color.text,
  },
  role: {
    fontSize: 12,
    fontWeight: 500,
    opacity: 0.7,
  },
  hex: {
    fontSize: 20,
    lineHeight: 1.1,
    fontWeight: 650,
    letterSpacing: "-0.01em",
    fontFeatureSettings: '"tnum", "ss03"',
  },
  token: {
    fontSize: 11,
    opacity: 0.55,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
})
