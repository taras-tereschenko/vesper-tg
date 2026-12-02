import * as stylex from "@stylexjs/stylex"
import type { JSX } from "@solidjs/web"
import { Button } from "@ui-sdk/solid/button"
import { createSignal, For, Show } from "solid-js"
import { author, vesper } from "./content"
import { Shot } from "./Shots"
import { color } from "./tokens.stylex"

// Telegram's incoming-bubble tail: the bubble's bottom-left corner curls out into a point.
function Tail() {
  return (
    <svg {...stylex.attrs(styles.tail)} viewBox="0 0 14 18" aria-hidden="true">
      <path d="M8 0v9c0 4.5-3 8-8 9h14V0z" fill="currentColor" />
    </svg>
  )
}

type BubbleProps = { time: string; tail?: boolean; next?: boolean; photo?: JSX.Element; children: JSX.Element }

function Bubble(props: BubbleProps) {
  return (
    <div
      {...stylex.attrs(
        styles.bubble,
        props.tail !== true && styles.grouped,
        props.next === true && styles.groupedNext,
        props.tail === true && styles.withTail,
        props.photo !== undefined && styles.photoBubble,
      )}
    >
      <Show when={props.photo}>
        <div {...stylex.attrs(styles.photo)}>{props.photo}</div>
      </Show>
      <div {...stylex.attrs(styles.text, props.photo !== undefined && styles.caption)}>
        {props.children}
        <span {...stylex.attrs(styles.time)}>{props.time}</span>
      </div>
      <Show when={props.tail}>
        <Tail />
      </Show>
    </div>
  )
}

const [status, setStatus] = createSignal("")

// Telegram copies inline code when you tap it; so does this.
function Code(props: { value: string }) {
  const [copied, setCopied] = createSignal(false)
  let timer: ReturnType<typeof setTimeout> | undefined
  return (
    <Button
      {...stylex.attrs(styles.code)}
      aria-label={`Copy ${props.value}`}
      onClick={async () => {
        clearTimeout(timer)
        try {
          await navigator.clipboard.writeText(props.value)
          setCopied(true)
          setStatus(`Copied ${props.value}`)
        } catch {
          setStatus(`Couldn't copy ${props.value}`)
        }
        timer = setTimeout(() => {
          setCopied(false)
          setStatus("")
        }, 1200)
      }}
    >
      <span translate="no">{props.value}</span>
      <span {...stylex.attrs(styles.copied, copied() && styles.copiedOn)} aria-hidden="true">
        Copied
      </span>
    </Button>
  )
}

const palette: { hex: string; role: string }[] = [
  { hex: "#FFC799", role: "links, buttons, badges" },
  { hex: "#99FFE4", role: "replies, code, read ticks" },
  { hex: "#1B2421", role: "your messages" },
  { hex: "#1C1C1C", role: "their messages" },
  { hex: "#161616", role: "bars and sidebar" },
  { hex: "#101010", role: "the chat background" },
]

export function Chat() {
  return (
    <section {...stylex.attrs(styles.chat)} aria-labelledby="chat">
      <div {...stylex.attrs(styles.column)}>
        <header {...stylex.attrs(styles.head)}>
          <img src="/favicon.svg" width="38" height="38" alt="" {...stylex.attrs(styles.avatar)} />
          <div {...stylex.attrs(styles.headText)}>
            <h2 id="chat" {...stylex.attrs(styles.name)}>
              Vesper for Telegram
            </h2>
            <p {...stylex.attrs(styles.sub)}>theme</p>
          </div>
        </header>

        <div {...stylex.attrs(styles.thread)}>
          <p {...stylex.attrs(styles.day)}>Today</p>

          <Bubble
            time="00:38"
            photo={
              <div {...stylex.attrs(styles.album)}>
                <Shot
                  name="mac-clean-group"
                  alt="Telegram for macOS in Vesper Clean: the chat list and a group chat."
                  sizes="(min-width: 760px) 640px, calc(100vw - 32px)"
                  lazy
                />
                <Shot
                  name="mac-pattern-group"
                  alt="Telegram for macOS in Vesper Pattern: the same group chat on the doodle wallpaper."
                  sizes="(min-width: 760px) 640px, calc(100vw - 32px)"
                  lazy
                />
              </div>
            }
          >
            Telegram for macOS. Clean on top, Pattern below.
          </Bubble>

          <Bubble time="00:39" next>
            The colours come straight from Vesper:
            <span {...stylex.attrs(styles.list)}>
              <For each={palette}>
                {(line) => (
                  <span {...stylex.attrs(styles.line)}>
                    <Code value={line.hex} /> {line.role}
                  </span>
                )}
              </For>
            </span>
          </Bubble>

          <Bubble time="00:39" next tail>
            The original theme, by Rauno Freiberg:{" "}
            <a {...stylex.attrs(styles.link)} href={vesper}>
              github.com/raunofreiberg/vesper
            </a>
            <a {...stylex.attrs(styles.preview)} href={vesper}>
              <span {...stylex.attrs(styles.previewSite)}>GitHub</span>
              <span {...stylex.attrs(styles.previewTitle)}>raunofreiberg/vesper</span>
              <span {...stylex.attrs(styles.previewText)}>Peppermint and orange flavored dark theme</span>
            </a>
          </Bubble>
        </div>

        <footer {...stylex.attrs(styles.footer)}>
          Ported by{" "}
          <a {...stylex.attrs(styles.footLink)} href={author}>
            Taras Tereschenko
          </a>
          . Set in{" "}
          <a {...stylex.attrs(styles.footLink)} href="https://allo.joshpuckett.me">
            Allo
          </a>
          . Not affiliated with Telegram.
        </footer>
      </div>
      <p role="status" {...stylex.attrs(styles.status)}>
        {status()}
      </p>
    </section>
  )
}

const narrow = "@media (max-width: 719px)"

const styles = stylex.create({
  chat: {
    backgroundColor: color.canvas,
  },
  column: {
    width: "min(680px, 100% - 32px)",
    marginInline: "auto",
  },
  head: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    paddingBlock: 14,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.bar,
  },
  avatar: {
    borderRadius: "50%",
  },
  headText: {
    display: "grid",
    lineHeight: 1.25,
  },
  name: {
    fontSize: 16,
    fontWeight: 600,
    color: color.text,
  },
  sub: {
    fontSize: 13,
    color: color.muted,
  },
  thread: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    justifyItems: "start",
    rowGap: 4,
    paddingTop: 20,
    paddingBottom: 40,
  },
  day: {
    justifySelf: "center",
    marginBottom: 8,
    paddingBlock: 3,
    paddingInline: 10,
    borderRadius: 99,
    backgroundColor: color.input,
    fontSize: 13,
    fontWeight: 500,
    color: color.muted,
  },
  // As in the theme: #1C1C1C, no outline, 18px corners.
  bubble: {
    position: "relative",
    minWidth: 0,
    maxWidth: {
      default: "86%",
      [narrow]: "92%",
    },
    borderRadius: 18,
    backgroundColor: color.input,
    color: color.text,
    marginInlineStart: 6,
  },
  // Consecutive messages from one sender join on the left, as in Telegram; the last one has the tail.
  withTail: {
    borderStartStartRadius: 6,
    borderEndStartRadius: 0,
  },
  grouped: {
    borderEndStartRadius: 6,
  },
  groupedNext: {
    borderStartStartRadius: 6,
  },
  photoBubble: {
    width: {
      default: "86%",
      [narrow]: "92%",
    },
    overflow: "hidden",
  },
  tail: {
    position: "absolute",
    bottom: 0,
    left: -8,
    width: 14,
    height: 18,
    color: color.input,
  },
  photo: {
    display: "grid",
  },
  album: {
    display: "grid",
    gap: 2,
  },
  text: {
    paddingTop: 7,
    paddingInline: 12,
    paddingBottom: 7,
    fontSize: 17,
    lineHeight: 1.35,
    overflowWrap: "anywhere",
  },
  caption: {
    paddingTop: 8,
  },
  time: {
    float: "right",
    marginTop: 7,
    marginBottom: -3,
    marginInlineStart: 10,
    fontSize: 12,
    fontFeatureSettings: '"tnum", "ss03"',
    color: color.faint,
  },
  list: {
    display: "grid",
    marginTop: 6,
    rowGap: 2,
  },
  line: {
    display: "block",
    color: color.text,
  },
  // Telegram's inline code in this theme: monospaced, in peppermint.
  code: {
    position: "relative",
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    padding: 0,
    backgroundColor: "transparent",
    color: color.mint,
    fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
    fontSize: 15,
    cursor: "copy",
  },
  copied: {
    position: "absolute",
    insetInlineStart: "calc(100% + 8px)",
    top: 0,
    fontFamily: '"Allo", system-ui, sans-serif',
    fontSize: 13,
    color: color.mint,
    whiteSpace: "nowrap",
    opacity: 0,
    pointerEvents: "none",
    transitionProperty: "opacity",
    transitionDuration: "120ms",
  },
  copiedOn: {
    opacity: 1,
  },
  link: {
    color: color.orange,
    textDecoration: "none",
    ":hover": {
      textDecorationLine: "underline",
    },
  },
  preview: {
    display: "grid",
    marginTop: 6,
    paddingBlock: 5,
    paddingInlineStart: 10,
    paddingInlineEnd: 10,
    borderRadius: 6,
    borderInlineStartWidth: 3,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: color.orange,
    backgroundColor: "rgb(255 199 153 / 0.08)",
    color: color.text,
    textDecoration: "none",
    lineHeight: 1.35,
  },
  previewSite: {
    fontSize: 14,
    fontWeight: 600,
    color: color.orange,
  },
  previewTitle: {
    fontSize: 15,
    fontWeight: 600,
  },
  previewText: {
    fontSize: 15,
    color: color.muted,
  },
  footer: {
    paddingTop: 20,
    paddingBottom: "calc(40px + env(safe-area-inset-bottom))",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.bar,
    fontSize: 14,
    lineHeight: 1.5,
    color: color.faint,
  },
  footLink: {
    color: color.muted,
    textDecorationLine: "underline",
    textDecorationColor: color.raised,
    textUnderlineOffset: "0.2em",
    ":hover": {
      color: color.text,
    },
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
