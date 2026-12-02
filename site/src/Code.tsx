import * as stylex from "@stylexjs/stylex"
import { Tick02Icon } from "@hugeicons/core-free-icons"
import { Button } from "@ui-sdk/solid/button"
import { createSignal, For, Show } from "solid-js"
import { Icon } from "./Icon"
import { color } from "./tokens.stylex"

type Entry = { key: string; hex: string; token: string }

// Grouped the way the theme file reads: surfaces, bubbles, accents. Each value is the Vesper token after it.
const groups: Entry[][] = [
  [
    { key: "chatBackground", hex: "#101010", token: "editor.background" },
    { key: "background", hex: "#161616", token: "tab.activeBackground" },
  ],
  [
    { key: "bubbleBackground_incoming", hex: "#1c1c1c", token: "input.background" },
    { key: "bubbleBackgroundTop_outgoing", hex: "#1b2421", token: "diffEditor.insertedLineBackground" },
  ],
  [
    { key: "accent", hex: "#ffc799", token: "button.background" },
    { key: "greenUI", hex: "#99ffe4", token: "editorGutter.addedBackground" },
  ],
]
// Each group lines up on its own, as a config file does, so one long key doesn't stretch every line.
const lines = groups.flatMap((group, i) => {
  const width = Math.max(...group.map((e) => e.key.length))
  return [...(i ? [null] : []), ...group.map((e) => ({ ...e, key: e.key.padEnd(width) }))]
})

function Value(props: { hex: string }) {
  const [copied, setCopied] = createSignal(false)
  let timer: ReturnType<typeof setTimeout> | undefined
  return (
    <Button
      {...stylex.attrs(styles.value)}
      aria-label={`Copy ${props.hex.toUpperCase()}`}
      onClick={async () => {
        clearTimeout(timer)
        try {
          await navigator.clipboard.writeText(props.hex.toUpperCase())
          setCopied(true)
          timer = setTimeout(() => setCopied(false), 1200)
        } catch {
          setCopied(false)
        }
      }}
    >
      <span {...stylex.attrs(styles.decorator)}>
        <Show when={copied()} fallback={<span {...stylex.attrs(styles.swatch)} style={{ "background-color": props.hex }} />}>
          <Icon icon={Tick02Icon} size={12} style={styles.tick} />
        </Show>
      </span>
      {props.hex}
    </Button>
  )
}

// vesper.palette as Vesper itself would show it: an editor tab, line numbers, colour decorators, and the
// columns lined up.
export function Code() {
  return (
    <div {...stylex.attrs(styles.pane)} translate="no">
      <div {...stylex.attrs(styles.tabs)}>
        <span {...stylex.attrs(styles.tab)}>vesper.palette</span>
      </div>
      <div {...stylex.attrs(styles.scroller)}>
        <div {...stylex.attrs(styles.code)}>
          <For each={lines}>
            {(entry, i) => (
              <div {...stylex.attrs(styles.line)}>
                <span {...stylex.attrs(styles.number)} aria-hidden="true">
                  {i() + 1}
                </span>
                <span {...stylex.attrs(styles.text)}>
                  <Show when={entry} fallback={" "}>
                    {(e) => (
                      <>
                        <span {...stylex.attrs(styles.key)}>{e().key}</span>
                        <span {...stylex.attrs(styles.op)}> = </span>
                        <Value hex={e().hex} />
                        <span {...stylex.attrs(styles.comment)}>{"  // "}{e().token}</span>
                      </>
                    )}
                  </Show>
                </span>
              </div>
            )}
          </For>
        </div>
      </div>
    </div>
  )
}

const mono = '"Geist Mono", ui-monospace, "SF Mono", Menlo, monospace'

const styles = stylex.create({
  pane: {
    marginBlock: 10,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: color.canvas,
    boxShadow: `inset 0 0 0 1px ${color.selection}`,
  },
  tabs: {
    display: "flex",
    backgroundColor: color.canvas,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.selection,
  },
  // Vesper's active tab: tab.activeBackground with its orange tab.activeBorder underneath.
  tab: {
    paddingBlock: 8,
    paddingInline: 14,
    marginBottom: -1,
    backgroundColor: color.bar,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.orange,
    fontSize: 12,
    color: color.text,
  },
  scroller: {
    overflowX: "auto",
    maskImage: {
      default: "none",
      "@media (max-width: 719px)": "linear-gradient(to right, black calc(100% - 28px), transparent)",
    },
    overscrollBehaviorX: "contain",
    scrollbarColor: `${color.raised} transparent`,
  },
  code: {
    display: "grid",
    width: "max-content",
    minWidth: "100%",
    paddingBlock: 12,
    fontFamily: mono,
    fontSize: 12.5,
    lineHeight: 1.85,
    fontFeatureSettings: '"liga" 0, "calt" 0',
    fontVariantNumeric: "tabular-nums",
  },
  line: {
    display: "grid",
    gridTemplateColumns: "4.5ch auto",
    columnGap: "2ch",
    paddingInlineEnd: 20,
    backgroundColor: {
      default: "transparent",
      ":hover": "rgb(255 255 255 / 0.025)",
    },
  },
  // editorLineNumber.foreground, brightening on the line you're on.
  number: {
    textAlign: "end",
    color: {
      default: "#505050",
      ":is(:hover > *)": color.muted,
    },
    userSelect: "none",
  },
  text: {
    whiteSpace: "pre",
  },
  key: {
    color: color.text,
  },
  op: {
    color: color.muted,
  },
  comment: {
    color: "rgb(139 139 139 / 0.75)",
  },
  value: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    padding: 0,
    backgroundColor: "transparent",
    color: {
      default: color.orange,
      ":hover": color.text,
    },
    fontFamily: "inherit",
    fontSize: "inherit",
    lineHeight: "inherit",
    whiteSpace: "pre",
    cursor: "copy",
    transitionProperty: "color",
    transitionDuration: "140ms",
  },
  // A colour decorator, as editors draw before a colour value.
  decorator: {
    display: "inline-grid",
    placeItems: "center",
    width: "1.3ch",
    marginInlineEnd: "0.7ch",
    verticalAlign: "-0.05em",
  },
  swatch: {
    width: 9,
    height: 9,
    borderRadius: 2,
    boxShadow: "inset 0 0 0 1px rgb(255 255 255 / 0.35)",
  },
  tick: {
    color: color.mint,
  },
})
