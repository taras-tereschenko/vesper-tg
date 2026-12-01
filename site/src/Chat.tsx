import * as stylex from "@stylexjs/stylex"
import type { JSX } from "@solidjs/web"
import { Tick02Icon } from "@hugeicons/core-free-icons"
import { Button } from "@ui-sdk/solid/button"
import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/solid/segmented-control"
import { createSignal, For, Show } from "solid-js"
import { allo, author, repo, variantName, vesper, type Variant } from "./content"
import { Icon } from "./Icon"
import { Pair, Shot } from "./Shots"
import { color } from "./tokens.stylex"

type BubbleProps = {
  time: string
  photo?: JSX.Element
  caption?: JSX.Element
  wide?: boolean
  palette?: boolean
  children?: JSX.Element
  after?: JSX.Element
}

// A message from the theme: an optional photo, then text with the time at the end of its last line.
function Bubble(props: BubbleProps) {
  return (
    <div {...stylex.attrs(styles.row)}>
      <div {...stylex.attrs(styles.bubble, props.photo ? styles.photoBubble : null, props.wide ? styles.wide : null, props.palette ? styles.paletteBubble : null)}>
        <Show when={props.photo}>
          <div {...stylex.attrs(styles.photo)}>{props.photo}</div>
        </Show>
        <div {...stylex.attrs(styles.text, props.photo ? styles.captionText : null)}>
          {props.caption ?? props.children}
          <span {...stylex.attrs(styles.meta)}>{props.time}</span>
        </div>
      </div>
      {props.after}
    </div>
  )
}

const palette: { key: string; hex: string; token: string }[] = [
  { key: "chatBackground", hex: "#101010", token: "editor.background" },
  { key: "background", hex: "#161616", token: "tab.activeBackground" },
  { key: "bubbleBackground_incoming", hex: "#1C1C1C", token: "input.background" },
  { key: "bubbleBackgroundTop_outgoing", hex: "#1B2421", token: "diffEditor.insertedLineBackground" },
  { key: "accent", hex: "#FFC799", token: "button.background" },
  { key: "greenUI", hex: "#99FFE4", token: "editorGutter.addedBackground" },
]

const [status, setStatus] = createSignal("")

function Hex(props: { value: string }) {
  const [copied, setCopied] = createSignal(false)
  let timer: ReturnType<typeof setTimeout> | undefined
  return (
    <Button
      {...stylex.attrs(styles.hex)}
      aria-label={`Copy ${props.value}`}
      onClick={async () => {
        clearTimeout(timer)
        try {
          await navigator.clipboard.writeText(props.value)
          setCopied(true)
          setStatus(`Copied ${props.value}`)
        } catch {
          setCopied(false)
          setStatus(`Couldn't copy ${props.value}. Select it instead.`)
        }
        timer = setTimeout(() => {
          setCopied(false)
          setStatus("")
        }, 1400)
      }}
    >
      <Show
        when={copied()}
        fallback={<span {...stylex.attrs(styles.chip)} style={{ "background-color": props.value }} />}
      >
        <Icon icon={Tick02Icon} size={14} style={styles.copied} />
      </Show>
      <span translate="no">{props.value}</span>
    </Button>
  )
}

export function Chat() {
  const [variant, setVariant] = createSignal<Variant>("clean")

  return (
    <section {...stylex.attrs(styles.chat)} aria-labelledby="chat">
      <header {...stylex.attrs(styles.head)}>
        <div {...stylex.attrs(styles.headInner)}>
          <img src="/favicon.svg" width="40" height="40" alt="" {...stylex.attrs(styles.avatar)} />
          <div {...stylex.attrs(styles.headText)}>
            <h2 id="chat" {...stylex.attrs(styles.headName)}>
              Vesper for Telegram
            </h2>
            <p {...stylex.attrs(styles.headStatus)}>3 messages</p>
          </div>
        </div>
      </header>

      <div {...stylex.attrs(styles.thread)}>
        <p {...stylex.attrs(styles.day)}>Today</p>

        <Bubble
          time="00:38"
          wide
          photo={
            <Pair
              variant={variant()}
              name={(v) => `mac-${v}-group`}
              alt={(v) => `Telegram for macOS in Vesper ${variantName[v]}: the chat list and a group chat.`}
              sizes="(min-width: 960px) 880px, calc(100vw - 32px)"
              lazy
            />
          }
          caption={<>Telegram for macOS, in {variantName[variant()]}. The chats are made up.</>}
          after={
            <SegmentedControl
              {...stylex.attrs(styles.keys, styles.wideKeys)}
              aria-label="Variant shown"
              value={variant()}
              onValueChange={(next) => next && setVariant(next as Variant)}
            >
              <For each={["clean", "pattern"] as Variant[]}>
                {(v) => (
                  <SegmentedControlItem {...stylex.attrs(styles.key)} value={v}>
                    {variantName[v]}
                  </SegmentedControlItem>
                )}
              </For>
            </SegmentedControl>
          }
        />

        <Bubble
          time="00:40"
          photo={
            <div {...stylex.attrs(styles.album)}>
              <Shot name="ios-list" alt="Telegram for iOS in Vesper: the chat list." sizes="(min-width: 720px) 270px, 42vw" lazy />
              <Shot
                name="ios-clean-dm"
                alt="Telegram for iOS in Vesper Clean: a direct message."
                sizes="(min-width: 720px) 270px, 42vw"
                lazy
              />
            </div>
          }
          caption="Telegram for iOS: the chat list, and a direct message in Clean."
        />

        <Bubble time="00:42" palette>
          Every colour is a token from Vesper doing the same job in Telegram.
          <div {...stylex.attrs(styles.table)}>
            <p {...stylex.attrs(styles.tableHead)} translate="no">
              vesper.palette
            </p>
            <For each={palette}>
              {(line) => (
                <div {...stylex.attrs(styles.line)} translate="no">
                  <span {...stylex.attrs(styles.key2)}>{line.key}</span>
                  <Hex value={line.hex} />
                  <span {...stylex.attrs(styles.token)}>
                    <For each={line.token.split(/(?<=\.)/)}>{(part) => <>{part}<wbr /></>}</For>
                  </span>
                </div>
              )}
            </For>
          </div>
          Your own bubbles are Vesper's diff highlight: peppermint at 8% over the canvas.
        </Bubble>
      </div>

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
          by Josh Puckett. Icons from{" "}
          <a {...stylex.attrs(styles.footLink)} href="https://hugeicons.com">
            Hugeicons
          </a>
          .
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
        <p>Not affiliated with Telegram.</p>
      </footer>
      <p role="status" {...stylex.attrs(styles.status)}>
        {status()}
      </p>
    </section>
  )
}

const narrow = "@media (max-width: 719px)"
const column = "min(880px, 100% - 32px)"

const styles = stylex.create({
  chat: {
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.selection,
  },
  head: {
    backgroundColor: color.bar,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.selection,
  },
  headInner: {
    width: column,
    marginInline: "auto",
    display: "flex",
    alignItems: "center",
    gap: 12,
    paddingBlock: 12,
  },
  avatar: {
    borderRadius: "50%",
  },
  headText: {
    display: "grid",
    lineHeight: 1.3,
  },
  headName: {
    fontSize: 16,
    fontWeight: 600,
    color: color.text,
  },
  headStatus: {
    fontSize: 14,
    color: color.muted,
  },
  thread: {
    width: column,
    marginInline: "auto",
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    rowGap: 16,
    paddingTop: 24,
    paddingBottom: 56,
  },
  day: {
    justifySelf: "center",
    paddingBlock: 3,
    paddingInline: 10,
    borderRadius: 99,
    backgroundColor: color.input,
    fontSize: 12,
    fontWeight: 500,
    color: color.muted,
  },
  row: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    justifyItems: "start",
    gap: 4,
  },
  bubble: {
    minWidth: 0,
    maxWidth: {
      default: 600,
      [narrow]: "92%",
    },
    borderRadius: 18,
    borderEndStartRadius: 6,
    backgroundColor: color.input,
    boxShadow: `inset 0 0 0 1px ${color.border}`,
    color: color.text,
    overflowWrap: "anywhere",
  },
  photoBubble: {
    paddingTop: 3,
    paddingInline: 3,
  },
  wide: {
    width: "100%",
    maxWidth: "none",
  },
  paletteBubble: {
    maxWidth: {
      default: 720,
      [narrow]: "92%",
    },
  },
  photo: {
    display: "grid",
    overflow: "hidden",
    borderRadius: 15,
    backgroundColor: "#000000",
  },
  text: {
    paddingTop: 8,
    paddingInline: 12,
    paddingBottom: 8,
    fontSize: 16,
    lineHeight: 1.45,
  },
  captionText: {
    paddingInline: 9,
  },
  meta: {
    float: "right",
    marginTop: 8,
    marginBottom: -4,
    marginInlineStart: 12,
    fontSize: 12,
    fontFeatureSettings: '"tnum", "ss03", "cv01"',
    color: color.muted,
  },
  album: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 3,
  },
  keys: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 4,
    width: "100%",
  },
  wideKeys: {
    maxWidth: "none",
  },
  key: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    paddingBlock: 10,
    borderRadius: 12,
    backgroundColor: {
      default: color.bar,
      ":hover": color.input,
    },
    boxShadow: {
      default: `inset 0 0 0 1px ${color.border}`,
      ":is([data-checked])": "inset 0 0 0 1px rgb(255 199 153 / 0.45)",
    },
    color: {
      default: color.muted,
      ":is([data-checked])": color.orange,
    },
    fontFamily: "inherit",
    fontSize: 14,
    fontWeight: 550,
    cursor: "pointer",
    userSelect: "none",
    transitionProperty: "background-color, color, box-shadow",
    transitionDuration: "140ms",
  },
  table: {
    marginBlock: 10,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: color.canvas,
    boxShadow: `inset 3px 0 0 ${color.orange}`,
    fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
    fontSize: 13,
    lineHeight: 1.5,
  },
  tableHead: {
    paddingBlock: 5,
    paddingInlineStart: 14,
    paddingInlineEnd: 12,
    fontFamily: "inherit",
    fontSize: 12,
    color: color.orange,
    backgroundColor: "rgb(255 199 153 / 0.08)",
  },
  line: {
    display: "grid",
    gridTemplateColumns: {
      default: "minmax(0, 1fr) 11ch 34ch",
      [narrow]: "minmax(0, 1fr) 11ch",
    },
    alignItems: "baseline",
    columnGap: 16,
    rowGap: 0,
    paddingBlock: 6,
    paddingInlineStart: 14,
    paddingInlineEnd: 12,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.bar,
  },
  key2: {
    color: color.text,
    overflowWrap: "anywhere",
  },
  token: {
    color: color.muted,
    gridColumn: {
      default: "auto",
      [narrow]: "1 / -1",
    },
  },
  hex: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    padding: 0,
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    minWidth: "10ch",
    backgroundColor: "transparent",
    color: {
      default: color.orange,
      ":hover": color.text,
    },
    fontFamily: "inherit",
    fontSize: "inherit",
    cursor: "copy",
    transitionProperty: "color",
    transitionDuration: "140ms",
  },
  chip: {
    width: 12,
    height: 12,
    borderRadius: 4,
    boxShadow: "inset 0 0 0 1px rgb(255 255 255 / 0.3)",
  },
  copied: {
    color: color.mint,
  },
  footer: {
    width: column,
    marginInline: "auto",
    display: "grid",
    gap: 4,
    paddingTop: 24,
    paddingBottom: "calc(48px + env(safe-area-inset-bottom))",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.selection,
    fontSize: 14,
    lineHeight: 1.5,
    color: color.muted,
  },
  footLink: {
    color: color.text,
    textDecorationLine: "underline",
    textDecorationColor: color.raised,
    textUnderlineOffset: "0.2em",
    ":hover": {
      textDecorationColor: color.orange,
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
