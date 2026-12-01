import * as stylex from "@stylexjs/stylex"
import type { JSX } from "@solidjs/web"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ui-sdk/solid/hover-card"
import { createSignal, Show } from "solid-js"
import { links, platformName, variantName, type Platform, type Variant } from "./content"
import { QR } from "./QR"
import { color, ease } from "./tokens.stylex"

// iPadOS reports a Mac user agent; touch points tell them apart.
export const onIOS =
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)

// A computer can't open an iOS link in Telegram for iOS, so there its iOS links show a code to scan instead.
export const canScan = !onIOS && !matchMedia("(pointer: coarse)").matches

type Props = {
  platform: Platform
  variant: Variant
  style?: stylex.StyleXStyles
  children: JSX.Element
}

export function InstallLink(props: Props) {
  const href = () => links[props.platform][props.variant]
  const label = () => `Add ${platformName[props.platform]} ${variantName[props.variant]} to Telegram`
  const [open, setOpen] = createSignal(false)

  return (
    <Show
      when={props.platform === "ios" && canScan}
      fallback={
        <a {...stylex.attrs(props.style)} href={href()} aria-label={label()}>
          {props.children}
        </a>
      }
    >
      <HoverCard delay={120} closeDelay={200} open={open()} onOpenChange={(next) => setOpen(next)}>
        <HoverCardTrigger
          {...stylex.attrs(props.style)}
          href={href()}
          aria-label={label()}
          onClick={(event: MouseEvent) => {
            // Opening it here would send an iOS theme to Telegram for macOS: show the code instead.
            event.preventDefault()
            setOpen(true)
          }}
        >
          {props.children}
        </HoverCardTrigger>
        <HoverCardContent {...stylex.attrs(styles.card)} side="top" sideOffset={12}>
          <QR text={href()} label={`QR code for Vesper ${variantName[props.variant]} on iOS`} />
          <p {...stylex.attrs(styles.text)}>Scan with your iPhone, then tap Apply.</p>
          <a {...stylex.attrs(styles.raw)} href={href()}>
            Open the link here instead
          </a>
        </HoverCardContent>
      </HoverCard>
    </Show>
  )
}

const styles = stylex.create({
  card: {
    display: "grid",
    justifyItems: "center",
    gap: 8,
    padding: 12,
    paddingBottom: 12,
    borderRadius: 18,
    backgroundColor: color.bar,
    boxShadow: `inset 0 0 0 1px ${color.border}, 0 24px 48px rgb(0 0 0 / 0.5)`,
    zIndex: 30,
    transformOrigin: "var(--transform-origin)",
    opacity: {
      default: 1,
      ":is([data-starting-style], [data-ending-style])": 0,
    },
    scale: {
      default: 1,
      ":is([data-starting-style], [data-ending-style])": 0.96,
      "@media (prefers-reduced-motion: reduce)": 1,
    },
    transitionProperty: "opacity, scale",
    transitionDuration: "160ms",
    transitionTimingFunction: ease.out,
  },
  text: {
    fontSize: 12,
    color: color.muted,
  },
  raw: {
    fontSize: 12,
    color: color.faint,
    textDecorationLine: "underline",
    textDecorationColor: color.raised,
    textUnderlineOffset: "0.2em",
    ":hover": {
      color: color.text,
    },
  },
})
