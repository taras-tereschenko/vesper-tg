import * as stylex from "@stylexjs/stylex"
import type { JSX } from "@solidjs/web"
import { Button } from "@ui-sdk/solid/button"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ui-sdk/solid/segmented-control"
import { createSignal, For, Show } from "solid-js"
import { author, repo, vesper, type Platform, type Variant, variantName } from "./content"
import { ArrowUp02Icon, Attachment01Icon, MoreHorizontalIcon, Search01Icon, SmileIcon, TickDouble02Icon } from "@hugeicons/core-free-icons"
import { Code } from "./Code"
import { Icon } from "./Icon"
import { canScan, InstallLink } from "./InstallLink"
import { Pair, Shot } from "./Shots"
import { color, ease } from "./tokens.stylex"


type BubbleProps = {
  from: "them" | "me"
  time: string
  tail?: boolean
  flush?: boolean
  wide?: boolean
  onPhoto?: boolean
  block?: boolean
  first?: boolean
  gap?: boolean
  children: JSX.Element
  after?: JSX.Element
}

// Telegram's bubble tail: the last bubble's bottom corner curls out into a point.
function Tail(props: { me: boolean }) {
  return (
    <svg {...stylex.attrs(styles.tail, props.me ? styles.tailRight : styles.tailLeft)} viewBox="0 0 14 18" aria-hidden="true">
      <path d="M8 0v9c0 4.5-3 8-8 9h14V0z" fill="currentColor" />
    </svg>
  )
}

function Bubble(props: BubbleProps) {

  const me = () => props.from === "me"
  const tailMe = () => props.tail === true && props.from === "me"
  const tailThem = () => props.tail === true && props.from === "them"
  // Telegram joins consecutive bubbles from one sender: the corners between them shrink to 6px on the
  // sender's side, and only the last one has the tail. `gap` starts a new group; the first bubble does too.
  const joinTopMe = () => props.gap === undefined && props.first === undefined && props.from === "me"
  const joinTopThem = () => props.gap === undefined && props.first === undefined && props.from === "them"
  const joinBottomMe = () => props.tail === undefined && props.from === "me"
  const joinBottomThem = () => props.tail === undefined && props.from === "them"
  return (
    <div
      {...stylex.attrs(
        styles.row,
        me() ? styles.rowMe : styles.rowThem,
        props.gap && styles.rowGap,

      )}
    >
      <div
        {...stylex.attrs(
          styles.bubble,
          me() ? styles.me : styles.them,
          tailMe() && styles.tailMe,
          tailThem() && styles.tailThem,
          joinTopMe() && styles.joinTopMe,
          joinTopThem() && styles.joinTopThem,
          joinBottomMe() && styles.joinBottomMe,
          joinBottomThem() && styles.joinBottomThem,
          props.flush && styles.flush,
          props.wide === true && styles.wideBubble,
        )}
      >
        <Show when={props.tail}>
          <Tail me={me()} />
        </Show>
        {props.children}
        <span
          {...stylex.attrs(
            styles.meta,
            me() && styles.metaMe,
            props.flush && styles.metaCaption,
            props.onPhoto === true && styles.metaFlush,
            props.block === true && styles.metaBlock,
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

// iOS first: its QR cards open upwards, and in the top row they cover the message instead of the macOS keys.
const keys: { platform: Platform; variant: Variant; name: string }[] = [
  { platform: "ios", variant: "clean", name: "iOS" },
  { platform: "ios", variant: "pattern", name: "iOS" },
  { platform: "macos", variant: "clean", name: "macOS" },
  { platform: "macos", variant: "pattern", name: "macOS" },
]

export function Chat() {
  const [variant, setVariant] = createSignal<Variant>("clean")

  return (
    <section {...stylex.attrs(styles.chat)} aria-label="About Vesper for Telegram">
      <header {...stylex.attrs(styles.head)}>
        <div {...stylex.attrs(styles.headInner)}>
          <div {...stylex.attrs(styles.glass, styles.headChat)}>
          <span {...stylex.attrs(styles.avatar)} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6">
              <path stroke="#FFFFFF" d="m11.985 15.408l3.242 3.686c1.2 1.365 1.801 2.048 2.43 1.881c.628-.166.844-1.064 1.275-2.861l2.39-9.968c.665-2.768.997-4.151.259-4.834s-2.017-.175-4.575.84L5.14 8.865c-2.046.813-3.069 1.219-3.134 1.917a1 1 0 0 0 0 .214c.063.699 1.084 1.108 3.128 1.927c.925.371 1.388.557 1.72.912q.056.06.108.124c.306.38.436.88.697 1.876l.489 1.867c.253.97.38 1.456.713 1.522s.622-.336 1.201-1.141z" />
              <path stroke="#FFFFFF" d="m11.985 15.408l-.317-.33c-.362-.378-.543-.566-.543-.8s.18-.423.543-.8l3.573-3.724" />
            </svg>
          </span>
          <div {...stylex.attrs(styles.headText)}>
            <p {...stylex.attrs(styles.headName)}>Vesper for Telegram</p>
            <p {...stylex.attrs(styles.headStatus)}>online</p>
          </div>
          </div>
          <span {...stylex.attrs(styles.glass, styles.headIcons)} aria-hidden="true">
            <Icon icon={Search01Icon} size={icon} />
            <Icon icon={MoreHorizontalIcon} size={icon} />
          </span>
        </div>
      </header>

      <div {...stylex.attrs(styles.body)}>
      <div {...stylex.attrs(styles.thread)}>
        <p {...stylex.attrs(styles.day)}>Today</p>

        <Bubble
          from="them"
          time="00:38"
          first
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
            just ported vesper to telegram, this is the {variantName[variant()].toLowerCase()} one
          </p>
        </Bubble>

        <Bubble from="me" time="00:40" tail gap>
          wait this looks so good is there a doodle wallpaper one?
        </Bubble>

        <Bubble from="them" time="00:41" gap>
          yeah that's pattern, same colors with the doodles
        </Bubble>
        <Bubble from="them" time="00:41" tail flush onPhoto>
          <div {...stylex.attrs(styles.album)}>
            <div {...stylex.attrs(styles.albumItem)}>
              <Shot name="ios-list" alt="Telegram for iOS in Vesper: the chat list." sizes="(min-width: 720px) 240px, 40vw" lazy style={styles.albumShot} />
            </div>
            <div {...stylex.attrs(styles.albumItem)}>
              <Shot
                style={styles.albumShot}
                name="ios-pattern-group"
                alt="Telegram for iOS in Vesper Pattern: a group chat on the doodle wallpaper."
                sizes="(min-width: 720px) 240px, 40vw"
                lazy
              />
            </div>
          </div>
        </Bubble>

        <Bubble from="me" time="00:42" tail gap>
          <span {...stylex.attrs(styles.reply)}>
            <span {...stylex.attrs(styles.replyName)}>Vesper for Telegram</span>
            <span {...stylex.attrs(styles.replyText)}>yeah that's pattern, same colors with the doodles</span>
          </span>
          ok i'm switching rn how do i get it?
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
          tap one of these and telegram will ask to apply it
        </Bubble>

        <Bubble from="me" time="00:43" tail gap>
          also love these colors where are they from?
        </Bubble>

        <Bubble from="them" time="00:43" gap wide block>
          vesper editor theme, kept each one doing the same thing
          <Code />
        </Bubble>
        <Bubble from="them" time="00:44" tail block>
          Rauno Freiberg made the original
          <a {...stylex.attrs(styles.preview)} href={vesper}>
            <span {...stylex.attrs(styles.previewSite)}>GitHub</span>
            <span {...stylex.attrs(styles.previewTitle)}>raunofreiberg/vesper</span>
            <span {...stylex.attrs(styles.previewText)}>Peppermint and orange flavored dark theme</span>
          </a>
        </Bubble>

      </div>

      <footer {...stylex.attrs(styles.composer)}>
        <div {...stylex.attrs(styles.composerInner)}>
          <span {...stylex.attrs(styles.glass, styles.round)} aria-hidden="true">
            <Icon icon={Attachment01Icon} size={icon} />
          </span>
          <div {...stylex.attrs(styles.glass, styles.field)}>
            <p {...stylex.attrs(styles.fieldText)}>
              By{" "}
              <a {...stylex.attrs(styles.fieldLink)} href={author}>
                Taras Tereschenko
              </a>{" "}
              ·{" "}
              <a {...stylex.attrs(styles.fieldLink)} href={repo}>
                Source
              </a>
            </p>
            <Icon icon={SmileIcon} size={icon} style={styles.composerIcon} />
          </div>
          <a {...stylex.attrs(styles.send)} href="#title" aria-label="Back to the top" onClick={toTop}>
            <Icon icon={ArrowUp02Icon} size={icon} />
          </a>
        </div>
      </footer>
      </div>
    </section>
  )
}

const narrow = "@media (max-width: 719px)"

// Back to the very top of the page, not just to the title, gliding there unless motion is reduced. Focus
// moves to the title so keyboard and screen reader users land where the page now shows.
function toTop(event: MouseEvent) {
  event.preventDefault()
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
  scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" })
  document.getElementById("title")?.focus({ preventScroll: true })
}

// Every control in both bars is one height, as in Telegram's macOS client (39pt there), with its
// proportions kept: the avatar sits 5px in, and the emoji 12px from the field's end, level with its inset
// from the top, so it's concentric with the field's rounded end.
const bar = 48
// One size for every icon in the bars, so their 1.5 strokes all render at the same weight.
const icon = 26

const styles = stylex.create({
  chat: {
    position: "relative",
    backgroundColor: color.canvas,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.selection,
  },
  // Both bars stay put while the messages scroll between them, as in Telegram. The thread is isolated, so
  // nothing inside it (photo layers, the time pill) can paint over them.
  // Both bars float as frosted capsules, like Telegram's on iOS: the messages scroll under them, blurred,
  // and a hairline edge catches a little light along the top.
  head: {
    position: "sticky",
    top: 0,
    zIndex: 20,
    paddingTop: "calc(10px + env(safe-area-inset-top))",
    paddingBottom: 10,
  },
  headInner: {
    width: "min(720px, 100% - 32px)",
    marginInline: "auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: {
      default: 12,
      [narrow]: 8,
    },
  },
  // Telegram's bar material, sampled from the macOS client: #1C1C1C, a touch lighter towards the top, a
  // bright hairline along the top edge that fades down the sides, and almost none at the bottom.
  glass: {
    // Clear, not frosted: a short blur, so what passes underneath stays recognisable. The backdrop is
    // dimmed, which keeps white text readable even over the peach and mint tiles, and a faint white tint
    // lifts it back, so over the empty #101010 background the capsule is Telegram's #1C1C1C.
    backgroundColor: "rgb(255 255 255 / 0.09)",
    backgroundImage: "linear-gradient(rgb(255 255 255 / 0.03), transparent 50%)",
    backdropFilter: "blur(10px) saturate(150%) brightness(0.35)",
    textShadow: "0 0 10px rgb(0 0 0 / 0.55)",
    boxShadow:
      "inset 0 1px 0 rgb(255 255 255 / 0.26), inset 0 0 0 1px rgb(255 255 255 / 0.08), inset 0 -1px 0 rgb(255 255 255 / 0.05), 0 6px 20px rgb(0 0 0 / 0.25)",
    borderRadius: 999,
  },
  headChat: {
    display: "flex",
    alignItems: "center",
    gap: 11,
    // Wider than its name, as in Telegram; on a phone it takes the rest of the row, so the gap to the
    // icons matches the message bar's.
    flex: { default: "0 1 auto", [narrow]: "1 1 0" },
    minWidth: { default: "min(268px, 100% - 122px)", [narrow]: 0 },
    height: bar,
    paddingInlineStart: 5,
    paddingInlineEnd: 22,
  },
  avatar: {
    display: "grid",
    placeItems: "center",
    width: 38,
    height: 38,
    flexShrink: 0,
    borderRadius: "50%",
    // Telegram's dark avatar, sampled down a letter avatar: it loses most of its light in the top quarter
    // and then levels off, so it isn't a straight two-stop ramp. The glyph is white.
    backgroundImage: "linear-gradient(#353535, #323232 10%, #303030 25%, #2c2c2c 50%, #2a2a2a 75%, #282828)",
  },
  headText: {
    display: "grid",
    minWidth: 0,
    lineHeight: 1.3,
  },
  headIcons: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    height: bar,
    paddingInlineStart: 14,
    paddingInlineEnd: 12,
    color: color.muted,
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
  // The message bar is pinned within this, which starts below the header, so the bar can never ride up over
  // the header: while the chat scrolls in, the header pushes it down.
  body: {
    display: "grid",
  },
  thread: {
    isolation: "isolate",
    width: "min(720px, 100% - 32px)",
    marginInline: "auto",
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr)",
    rowGap: 4,
    paddingTop: 10,
    paddingBottom: 24,
  },
  day: {
    justifySelf: "center",
    marginBlock: 14,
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
  // As in the theme: no outlines, 18px corners, and the tail's corner squared off into the tail.
  them: {
    backgroundColor: color.input,
    color: color.text,
  },
  me: {
    backgroundColor: color.outgoing,
  },
  tailThem: {
    borderEndStartRadius: 0,
  },
  joinTopThem: { borderStartStartRadius: 6 },
  joinBottomThem: { borderEndStartRadius: 6 },
  joinTopMe: { borderStartEndRadius: 6 },
  joinBottomMe: { borderEndEndRadius: 6 },
  tailMe: {
    borderEndEndRadius: 0,
  },
  tail: {
    position: "absolute",
    bottom: 0,
    width: 14,
    height: 18,
    pointerEvents: "none",
  },
  tailLeft: {
    left: -8,
    color: color.input,
  },
  tailRight: {
    right: -8,
    transform: "scaleX(-1)",
    color: color.outgoing,
  },
  wideBubble: {
    width: {
      default: "100%",
      [narrow]: "100%",
    },
    maxWidth: "100%",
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
  // After a block (the tiles, a link preview) the time takes its own line; keep it 6px off the bottom like
  // every other bubble.
  metaBlock: {
    marginBottom: -1,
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
    // Longhands, so they beat the caption's margins, which would push the pill off its corner.
    marginTop: 0,
    marginBottom: 0,
    marginInlineStart: 0,
    marginInlineEnd: 0,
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
  },
  caption: {
    paddingTop: 7,
    paddingInline: 9,
    paddingBottom: 2,
  },
  // The iPhone captures carry a transparent margin round the frame: 76px above it at 650px wide, 15px at
  // the sides and 17px below. Only the extra 61px on top is trimmed, and the album gets padding of one side
  // margin, so the space round each phone and between the two is the same.
  albumItem: {
    display: "grid",
    minWidth: 0,
    overflow: "hidden",
  },
  albumShot: {
    marginTop: "-9.4%",
  },
  album: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 0,
    padding: "1.15%",
    overflow: "hidden",
    borderRadius: 15,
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
      default: color.input,
      ":hover": { default: null, "@media (hover: hover) and (pointer: fine)": color.selection },
    },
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
    paddingInlineStart: 12,
    paddingInlineEnd: 10,
    borderRadius: 6,
    // The accent bar is a 3px stripe of the background, so its inner edge stays straight where a left
    // border would bend round the corners into a bracket.
    backgroundImage: `linear-gradient(to right, ${color.mint} 3px, #24332f 3px)`,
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
    backgroundImage: `linear-gradient(to right, ${color.orange} 3px, ${color.canvas} 3px)`,
    paddingInlineStart: 3,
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
    color: "#8b8b8b",
    whiteSpace: "nowrap",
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
    paddingInlineStart: 12,
    paddingInlineEnd: 10,
    borderRadius: 6,
    backgroundImage: `linear-gradient(to right, ${color.orange} 3px, rgb(255 199 153 / 0.06) 3px)`,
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
  // Telegram's message bar, as in the macOS client: a #161616 strip with a paperclip, the text, an emoji
  // button and send.
  composer: {
    position: "sticky",
    bottom: 0,
    zIndex: 20,
    paddingTop: 10,
    paddingBottom: "calc(10px + env(safe-area-inset-bottom))",
  },
  // On a phone the emoji gives its room to the credit, so "Source" isn't cut off.
  composerIcon: {
    flexShrink: 0,
    display: {
      default: null,
      "@media (max-width: 519px)": "none",
    },
    color: color.faint,
  },
  composerInner: {
    width: "min(720px, 100% - 32px)",
    marginInline: "auto",
    display: "flex",
    alignItems: "center",
    gap: {
      default: 12,
      [narrow]: 8,
    },
  },
  round: {
    flexShrink: 0,
    display: "grid",
    placeItems: "center",
    width: bar,
    height: bar,
    color: color.muted,
  },
  field: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    alignItems: "center",
    gap: 12,
    height: bar,
    paddingInlineStart: {
      default: 18,
      "@media (max-width: 519px)": 14,
    },
    paddingInlineEnd: {
      default: 11,
      "@media (max-width: 519px)": 14,
    },
  },
  fieldText: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    color: color.muted,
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
    width: bar,
    height: bar,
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
