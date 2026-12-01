import * as stylex from "@stylexjs/stylex"
import type { JSX } from "@solidjs/web"
import { Button } from "@ui-sdk/solid/button"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ui-sdk/solid/segmented-control"
import { createSignal, For, onSettled, Show } from "solid-js"
import { author, vesper, type Platform, type Variant, variantName } from "./content"
import { ArrowUp02Icon, TickDouble02Icon } from "@hugeicons/core-free-icons"
import { Icon } from "./Icon"
import { canScan, InstallLink } from "./InstallLink"
import { Pair } from "./Shots"
import { color, ease } from "./tokens.stylex"

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches

// A message arrives the first time it scrolls into view, growing from its tail like a sent one.
function useArrival() {
  const [arrived, setArrived] = createSignal(reduced())
  let el: HTMLElement | undefined
  onSettled(() => {
    if (arrived() || !el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setArrived(true)
        observer.disconnect()
      },
      { rootMargin: "0px 0px -6% 0px" },
    )
    observer.observe(el)
    return () => observer.disconnect()
  })
  return [(node: HTMLElement) => (el = node), arrived] as const
}

type BubbleProps = {
  from: "them" | "me"
  time: string
  tail?: boolean
  flush?: boolean
  onPhoto?: boolean
  gap?: boolean
  children: JSX.Element
  after?: JSX.Element
}

function Bubble(props: BubbleProps) {
  const [ref, arrived] = useArrival()
  const me = () => props.from === "me"
  const tailMe = () => props.tail === true && props.from === "me"
  const tailThem = () => props.tail === true && props.from === "them"
  return (
    <div
      ref={ref}
      {...stylex.attrs(
        styles.row,
        me() ? styles.rowMe : styles.rowThem,
        props.gap && styles.rowGap,
        arrived() ? null : styles.pending,
      )}
    >
      <div
        {...stylex.attrs(
          styles.bubble,
          me() ? styles.me : styles.them,
          tailMe() && styles.tailMe,
          tailThem() && styles.tailThem,
          props.flush && styles.flush,
        )}
      >
        {props.children}
        <span
          {...stylex.attrs(
            styles.meta,
            me() && styles.metaMe,
            props.flush && styles.metaCaption,
            props.onPhoto === true && styles.metaFlush,
          )}
        >
          {props.time}
          <Show when={me()}>
            <Icon icon={TickDouble02Icon} size={15} label="Read" style={styles.ticks} />
          </Show>
        </span>
      </div>
      {props.after}
    </div>
  )
}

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
          timer = setTimeout(() => setCopied(false), 1200)
        } catch {
          setCopied(false)
        }
      }}
    >
      <span {...stylex.attrs(styles.chip)} style={{ "background-color": props.value }} />
      <span translate="no">{copied() ? "copied" : props.value.toLowerCase()}</span>
    </Button>
  )
}

const palette: { key: string; hex: string; token: string }[] = [
  { key: "chatBackground", hex: "#101010", token: "editor.background" },
  { key: "background", hex: "#161616", token: "tab.activeBackground" },
  { key: "bubbleBackgroundTop_outgoing", hex: "#1B2421", token: "diffEditor.insertedLineBackground" },
  { key: "accent", hex: "#FFC799", token: "button.background" },
  { key: "greenUI", hex: "#99FFE4", token: "editorGutter.addedBackground" },
  { key: "grayText", hex: "#A0A0A0", token: "sideBarTitle.foreground" },
]

const keys: { platform: Platform; variant: Variant; name: string }[] = [
  { platform: "macos", variant: "clean", name: "macOS" },
  { platform: "macos", variant: "pattern", name: "macOS" },
  { platform: "ios", variant: "clean", name: "iOS" },
  { platform: "ios", variant: "pattern", name: "iOS" },
]

export function Chat() {
  const [variant, setVariant] = createSignal<Variant>("clean")

  return (
    <section {...stylex.attrs(styles.chat)} aria-label="About Vesper for Telegram">
      <header {...stylex.attrs(styles.head)}>
        <div {...stylex.attrs(styles.headInner)}>
          <img src="/favicon.svg" width="40" height="40" alt="" {...stylex.attrs(styles.avatar)} />
          <div {...stylex.attrs(styles.headText)}>
            <p {...stylex.attrs(styles.headName)}>Vesper for Telegram</p>
            <p {...stylex.attrs(styles.headStatus)}>theme for macOS and iOS</p>
          </div>
        </div>
      </header>

      <div {...stylex.attrs(styles.thread)}>
        <p {...stylex.attrs(styles.day)}>Today</p>

        <Bubble from="them" time="00:38">
          Hi. I'm Vesper, Rauno Freiberg's editor theme, ported to Telegram one colour at a time.
        </Bubble>
        <Bubble
          from="them"
          time="00:38"
          tail
          flush
          after={
            <SegmentedControl
              {...stylex.attrs(styles.keyboard, styles.keyboardTwo)}
              aria-label="Variant shown"
              value={variant()}
              onValueChange={(next) => next && setVariant(next as Variant)}
            >
              <For each={["clean", "pattern"] as Variant[]}>
                {(v) => (
                  <SegmentedControlItem {...stylex.attrs(styles.key, styles.toggleKey)} value={v}>
                    {variantName[v]}
                  </SegmentedControlItem>
                )}
              </For>
            </SegmentedControl>
          }
        >
          <div {...stylex.attrs(styles.photo)}>
            <Pair
              variant={variant()}
              name={(v) => `mac-${v}-group`}
              alt={(v) => `Telegram for macOS in Vesper ${variantName[v]}: the chat list and a group chat.`}
              sizes="(min-width: 720px) 600px, calc(100vw - 32px)"
              lazy
            />
          </div>
          <p {...stylex.attrs(styles.caption)}>
            Telegram for macOS, in {variantName[variant()]}.{" "}
            {variant() === "clean" ? "A solid #101010 canvas behind your chats." : "Telegram's doodles on black."}
          </p>
        </Bubble>

        <Bubble from="me" time="00:40" tail gap>
          Is there one with the doodles?
        </Bubble>

        <Bubble from="them" time="00:41" gap>
          That's Pattern: the same colours, with Telegram's doodles on black. Here it is on an iPhone.
        </Bubble>
        <Bubble from="them" time="00:41" tail flush onPhoto>
          <div {...stylex.attrs(styles.album)}>
            <Pair
              variant="pattern"
              name={(v) => `ios-${v}-group`}
              alt={() => "Telegram for iOS in Vesper Pattern: a group chat."}
              sizes="(min-width: 720px) 240px, 40vw"
              lazy
            />
            <Pair
              variant="pattern"
              name={(v) => `ios-${v}-dm`}
              alt={() => "Telegram for iOS in Vesper Pattern: a direct message."}
              sizes="(min-width: 720px) 240px, 40vw"
              lazy
            />
          </div>
        </Bubble>

        <Bubble from="me" time="00:42" tail gap>
          <span {...stylex.attrs(styles.reply)}>
            <span {...stylex.attrs(styles.replyName)}>Vesper for Telegram</span>
            <span {...stylex.attrs(styles.replyText)}>Hi. I'm Vesper, Rauno Freiberg's editor theme…</span>
          </span>
          How do I get it?
        </Bubble>

        <Bubble
          from="them"
          time="00:42"
          tail
          gap
          after={
            <nav {...stylex.attrs(styles.keyboard, styles.keyboardTwo)} aria-label="Install from the chat">
              <For each={keys}>
                {(k) => (
                  <InstallLink
                    platform={k.platform}
                    variant={k.variant}
                    style={[styles.key, styles.linkKey]}
                    label={`Install ${k.name} ${variantName[k.variant]}`}
                  >
                    <span {...stylex.attrs(styles.keyPlatform)}>{k.name}</span>
                    <span {...stylex.attrs(styles.keyName)}>{variantName[k.variant]}</span>
                  </InstallLink>
                )}
              </For>
            </nav>
          }
        >
          Open one on the device you use, and Telegram asks to apply it.
          {canScan ? " On a computer, point at an iOS one for a code to scan with your iPhone." : ""}
        </Bubble>

        <Bubble from="me" time="00:43" tail gap>
          Where do the colours come from?
        </Bubble>

        <Bubble from="them" time="00:43" gap>
          Vesper's theme file. Each Telegram colour takes the value of a token that does the same job in the editor:
          <div {...stylex.attrs(styles.code)}>
            <p {...stylex.attrs(styles.codeHead)} translate="no">
              vesper.palette
            </p>
            <div {...stylex.attrs(styles.codeBody)}>
              <For each={palette}>
                {(line) => (
                  <p {...stylex.attrs(styles.codeLine)} translate="no">
                    <span {...stylex.attrs(styles.codeKey)}>{line.key}</span>
                    <span {...stylex.attrs(styles.codeOp)}> = </span>
                    <Hex value={line.hex} />
                    <span {...stylex.attrs(styles.codeComment)}> // {line.token}</span>
                  </p>
                )}
              </For>
            </div>
          </div>
        </Bubble>
        <Bubble from="them" time="00:43" tail>
          Orange is what you press, peppermint is what you send, and the rest is Vesper's greys. A few deeper tones
          stand in where Telegram draws white icons on top.
        </Bubble>

        <Bubble from="them" time="00:44" tail gap>
          The original, by Rauno Freiberg:{" "}
          <a {...stylex.attrs(styles.link)} href={vesper}>
            github.com/raunofreiberg/vesper
          </a>
          <a {...stylex.attrs(styles.preview)} href={vesper}>
            <span {...stylex.attrs(styles.previewSite)}>GitHub</span>
            <span {...stylex.attrs(styles.previewTitle)}>raunofreiberg/vesper</span>
            <span {...stylex.attrs(styles.previewText)}>Peppermint and orange flavored dark theme</span>
          </a>
        </Bubble>

        <Bubble from="me" time="00:45" tail gap>
          Applied it. Thanks!
        </Bubble>
      </div>

      <footer {...stylex.attrs(styles.composer)}>
        <div {...stylex.attrs(styles.composerInner)}>
          <p {...stylex.attrs(styles.field)}>
            Ported by{" "}
            <a {...stylex.attrs(styles.fieldLink)} href={author}>
              Taras Tereschenko
            </a>
            . Set in{" "}
            <a {...stylex.attrs(styles.fieldLink)} href="https://allo.joshpuckett.me">
              Allo
            </a>
            . Not affiliated with Telegram.
          </p>
          <a {...stylex.attrs(styles.send)} href="#title" aria-label="Back to the top">
            <Icon icon={ArrowUp02Icon} size={20} />
          </a>
        </div>
      </footer>
    </section>
  )
}

const narrow = "@media (max-width: 719px)"

const styles = stylex.create({
  chat: {
    position: "relative",
    backgroundColor: color.canvas,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.selection,
  },
  head: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    backgroundColor: "rgb(22 22 22 / 0.86)",
    backdropFilter: "blur(16px) saturate(140%)",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.selection,
    paddingTop: "env(safe-area-inset-top)",
  },
  headInner: {
    width: "min(640px, 100% - 32px)",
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
    fontSize: 15,
    fontWeight: 600,
    color: color.text,
  },
  headStatus: {
    fontSize: 13,
    color: color.orange,
  },
  thread: {
    width: "min(640px, 100% - 32px)",
    marginInline: "auto",
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    rowGap: 4,
    paddingTop: 24,
    paddingBottom: 48,
  },
  day: {
    justifySelf: "center",
    marginBlock: 10,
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
    gap: 4,
    transitionProperty: "opacity, translate, scale",
    transitionDuration: "320ms",
    transitionTimingFunction: ease.out,
  },
  rowThem: {
    justifyItems: "start",
    transformOrigin: "bottom left",
  },
  rowMe: {
    justifyItems: "end",
    transformOrigin: "bottom right",
  },
  rowGap: {
    marginTop: 14,
  },
  pending: {
    opacity: 0,
    translate: "0 10px",
    scale: 0.97,
  },
  bubble: {
    position: "relative",
    minWidth: 0,
    maxWidth: {
      default: "82%",
      [narrow]: "88%",
    },
    paddingTop: 8,
    paddingInline: 12,
    paddingBottom: 7,
    borderRadius: 18,
    fontSize: 16,
    lineHeight: 1.42,
    color: color.text,
    overflowWrap: "anywhere",
  },
  them: {
    backgroundColor: color.input,
    boxShadow: `inset 0 0 0 1px ${color.border}`,
  },
  me: {
    backgroundColor: color.outgoing,
    boxShadow: `inset 0 0 0 1px ${color.outgoingBorder}`,
  },
  tailThem: {
    borderEndStartRadius: 6,
  },
  tailMe: {
    borderEndEndRadius: 6,
  },
  flush: {
    paddingTop: 3,
    paddingInline: 3,
    paddingBottom: 3,
    width: {
      default: "82%",
      [narrow]: "88%",
    },
  },
  meta: {
    float: "right",
    display: "inline-flex",
    alignItems: "center",
    gap: 3,
    marginTop: 8,
    marginBottom: -4,
    marginInlineStart: 10,
    fontSize: 11,
    fontVariantNumeric: "tabular-nums",
    color: color.faint,
  },
  metaMe: {
    color: color.outgoingMuted,
  },
  metaCaption: {
    marginInlineEnd: 9,
    marginBottom: 3,
  },
  // On a photo, the time sits on the image in a dark pill, as Telegram draws it.
  metaFlush: {
    position: "absolute",
    zIndex: 2,
    insetInlineEnd: 10,
    bottom: 10,
    float: "none",
    margin: 0,
    paddingBlock: 2,
    paddingInline: 7,
    borderRadius: 99,
    backgroundColor: "rgb(0 0 0 / 0.55)",
    color: "#ffffff",
  },
  ticks: {
    color: color.mint,
    marginInlineStart: 1,
  },
  photo: {
    display: "grid",
    overflow: "hidden",
    borderRadius: 15,
    backgroundColor: "#000000",
  },
  caption: {
    paddingTop: 7,
    paddingInline: 9,
    paddingBottom: 2,
  },
  album: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 3,
    overflow: "hidden",
    borderRadius: 15,
    backgroundColor: "#000000",
  },
  keyboard: {
    display: "grid",
    gap: 4,
    width: {
      default: "82%",
      [narrow]: "88%",
    },
  },
  keyboardTwo: {
    gridTemplateColumns: "1fr 1fr",
  },
  key: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    display: "grid",
    placeItems: "center",
    textAlign: "center",
    paddingBlock: 10,
    paddingInline: 8,
    borderRadius: 12,
    backgroundColor: {
      default: color.bar,
      ":hover": color.input,
    },
    boxShadow: `inset 0 0 0 1px ${color.border}`,
    color: color.text,
    fontFamily: "inherit",
    fontSize: 14,
    fontWeight: 500,
    textDecoration: "none",
    cursor: "pointer",
    userSelect: "none",
    transitionProperty: "background-color, color",
    transitionDuration: "140ms",
  },
  toggleKey: {
    color: {
      default: color.muted,
      ":is([data-checked])": color.orange,
    },
    boxShadow: {
      default: `inset 0 0 0 1px ${color.border}`,
      ":is([data-checked])": "inset 0 0 0 1px rgb(255 199 153 / 0.35)",
    },
  },
  linkKey: {
    gap: 1,
    paddingBlock: 9,
  },
  keyPlatform: {
    fontSize: 12,
    fontWeight: 400,
    color: color.faint,
  },
  keyName: {
    color: {
      default: color.text,
      ":is(a:hover > *)": color.orange,
      ":is([data-open] > *)": color.orange,
    },
  },
  reply: {
    display: "grid",
    marginBottom: 6,
    paddingBlock: 4,
    paddingInlineStart: 9,
    paddingInlineEnd: 10,
    borderRadius: 6,
    borderInlineStartWidth: 3,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: color.mint,
    backgroundColor: "#24332f",
    fontSize: 14,
    lineHeight: 1.35,
  },
  replyName: {
    color: color.mint,
    fontWeight: 600,
    fontSize: 13,
  },
  replyText: {
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  code: {
    marginTop: 8,
    marginBottom: 2,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: color.canvas,
    borderInlineStartWidth: 3,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: color.orange,
  },
  codeHead: {
    paddingBlock: 4,
    paddingInline: 10,
    fontSize: 12,
    fontWeight: 500,
    color: color.orange,
    backgroundColor: "rgb(255 199 153 / 0.08)",
  },
  codeBody: {
    paddingBlock: 8,
    paddingInline: 10,
    overflowX: "auto",
    fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
    fontSize: 13,
    lineHeight: 1.75,
  },
  codeLine: {
    display: "flex",
    alignItems: "center",
    whiteSpace: "pre",
    width: "max-content",
  },
  codeKey: {
    color: color.text,
  },
  codeOp: {
    color: color.faint,
  },
  codeComment: {
    color: "rgb(139 139 139 / 0.58)",
  },
  hex: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    padding: 0,
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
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
    width: 10,
    height: 10,
    borderRadius: 3,
    boxShadow: "inset 0 0 0 1px rgb(255 255 255 / 0.12)",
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
    marginBottom: 2,
    paddingBlock: 4,
    paddingInlineStart: 10,
    paddingInlineEnd: 10,
    borderRadius: 6,
    borderInlineStartWidth: 3,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: color.orange,
    backgroundColor: "rgb(255 199 153 / 0.06)",
    color: color.text,
    textDecoration: "none",
    lineHeight: 1.35,
  },
  previewSite: {
    fontSize: 13,
    fontWeight: 600,
    color: color.orange,
  },
  previewTitle: {
    fontSize: 15,
    fontWeight: 600,
  },
  previewText: {
    fontSize: 14,
    color: color.muted,
  },
  composer: {
    position: "sticky",
    bottom: 0,
    zIndex: 10,
    paddingTop: 20,
    paddingBottom: "calc(16px + env(safe-area-inset-bottom))",
    backgroundImage: `linear-gradient(transparent, ${color.canvas} 45%)`,
  },
  composerInner: {
    width: "min(640px, 100% - 32px)",
    marginInline: "auto",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  field: {
    flex: 1,
    minWidth: 0,
    paddingBlock: 10,
    paddingInline: 16,
    borderRadius: 99,
    backgroundColor: color.input,
    boxShadow: `inset 0 0 0 1px ${color.border}`,
    fontSize: 14,
    color: color.faint,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  fieldLink: {
    color: color.muted,
    textDecorationLine: "underline",
    textDecorationColor: color.raised,
    textUnderlineOffset: "0.2em",
    ":hover": {
      color: color.text,
    },
  },
  send: {
    flexShrink: 0,
    display: "grid",
    placeItems: "center",
    width: 42,
    height: 42,
    borderRadius: "50%",
    backgroundColor: color.orange,
    color: color.onAccent,
    transitionProperty: "scale",
    transitionDuration: "140ms",
    scale: {
      default: 1,
      ":active": 0.94,
    },
  },
})
