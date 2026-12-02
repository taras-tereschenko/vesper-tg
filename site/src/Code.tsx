import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui-sdk/solid/button"
import { createSignal, For } from "solid-js"
import { color, ease } from "./tokens.stylex"

type Entry = { role: string; hex: string; token: string }

const entries: Entry[] = [
  { role: "Chat background", hex: "#101010", token: "editor.background" },
  { role: "Bars and sidebar", hex: "#161616", token: "tab.activeBackground" },
  { role: "Incoming messages", hex: "#1C1C1C", token: "input.background" },
  { role: "Your messages", hex: "#1B2421", token: "diffEditor.insertedLineBackground" },
  { role: "Links and buttons", hex: "#FFC799", token: "button.background" },
  { role: "Replies, code, ticks", hex: "#99FFE4", token: "editorGutter.addedBackground" },
]

function Row(props: { entry: Entry }) {
  const [copied, setCopied] = createSignal(false)
  let timer: ReturnType<typeof setTimeout> | undefined
  return (
    <Button
      {...stylex.attrs(styles.row)}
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
      <span {...stylex.attrs(styles.swatch)} style={{ "background-color": props.entry.hex }} />
      <span {...stylex.attrs(styles.names)}>
        <span {...stylex.attrs(styles.role)}>{props.entry.role}</span>
        <span {...stylex.attrs(styles.token)} translate="no">
          {props.entry.token}
        </span>
      </span>
      <span {...stylex.attrs(styles.hex, copied() && styles.copied)} translate="no">
        {copied() ? "Copied" : props.entry.hex}
      </span>
    </Button>
  )
}

// The palette as a list: what each colour does in Telegram, the Vesper token it comes from, and its value.
export function Code() {
  return (
    <div {...stylex.attrs(styles.list)}>
      <For each={entries}>{(entry) => <Row entry={entry} />}</For>
    </div>
  )
}

const styles = stylex.create({
  list: {
    display: "grid",
    marginTop: 10,
    marginBottom: 6,
    marginInline: -4,
  },
  row: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    display: "grid",
    gridTemplateColumns: "28px minmax(0, 1fr) auto",
    alignItems: "center",
    columnGap: 12,
    paddingBlock: 9,
    paddingInline: 4,
    borderRadius: 10,
    backgroundColor: {
      default: "transparent",
      ":hover": "rgb(255 255 255 / 0.03)",
    },
    color: color.text,
    fontFamily: "inherit",
    textAlign: "start",
    cursor: "copy",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
    transitionTimingFunction: ease.out,
  },
  swatch: {
    width: 28,
    height: 28,
    borderRadius: 8,
    boxShadow: "inset 0 0 0 1px rgb(255 255 255 / 0.12)",
  },
  names: {
    display: "grid",
    minWidth: 0,
    lineHeight: 1.3,
  },
  role: {
    fontSize: 15,
    fontWeight: 500,
  },
  token: {
    fontSize: 12.5,
    color: color.faint,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  hex: {
    minWidth: "5.6em",
    textAlign: "end",
    fontSize: 15,
    fontWeight: 500,
    fontFeatureSettings: '"tnum", "ss03", "cv01"',
    letterSpacing: "0.01em",
    color: color.muted,
  },
  copied: {
    color: color.mint,
  },
})
