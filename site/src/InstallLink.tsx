import * as stylex from "@stylexjs/stylex"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ui-sdk/solid/hover-card"
import type { JSX } from "@solidjs/web"
import { Show } from "solid-js"
import { links, platformName, variantName, type Platform, type Variant } from "./content"
import { QR } from "./QR"
import { color, ease } from "./tokens.stylex"

// iPadOS reports a Mac user agent; touch points tell them apart.
export const onIOS =
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)

// A computer can't open an iOS link in Telegram for iOS, so its iOS links show a code to scan.
export const canScan = !onIOS && !matchMedia("(pointer: coarse)").matches

type Props = {
  platform: Platform
  variant: Variant
  style?: stylex.StyleXStyles
  children: JSX.Element
  label?: string
}

export function InstallLink(props: Props) {
  const href = () => links[props.platform][props.variant]
  const label = () => props.label ?? `${platformName[props.platform]}, ${variantName[props.variant]}`
  return (
    <Show
      when={props.platform === "ios" && canScan}
      fallback={
        <a {...stylex.attrs(props.style)} href={href()} aria-label={label()}>
          {props.children}
        </a>
      }
    >
      <HoverCard delay={0} closeDelay={80}>
        <HoverCardTrigger {...stylex.attrs(props.style)} href={href()} aria-label={label()}>
          {props.children}
        </HoverCardTrigger>
        <HoverCardContent {...stylex.attrs(styles.card)} side="top" sideOffset={12}>
          <QR text={href()} label={`QR code for Vesper ${variantName[props.variant]} on iOS`} />
          <p {...stylex.attrs(styles.text)}>Scan with your iPhone</p>
        </HoverCardContent>
      </HoverCard>
    </Show>
  )
}

// One dark tile: the code in orange and a line under it. It opens the moment the pointer arrives, from the link.
const styles = stylex.create({
  card: {
    display: "grid",
    justifyItems: "center",
    gap: 10,
    paddingTop: 14,
    paddingInline: 14,
    paddingBottom: 12,
    borderRadius: 20,
    backgroundColor: color.bar,
    boxShadow: `inset 0 0 0 1px ${color.border}, 0 12px 32px rgb(0 0 0 / 0.5)`,
    zIndex: 30,
    transformOrigin: "var(--transform-origin)",
    opacity: {
      default: 1,
      ":is([data-starting-style], [data-ending-style])": 0,
    },
    scale: {
      default: 1,
      ":is([data-starting-style], [data-ending-style])": 0.97,
      "@media (prefers-reduced-motion: reduce)": 1,
    },
    transitionProperty: "opacity, scale",
    transitionDuration: {
      default: "150ms",
      ":is([data-ending-style])": "100ms",
    },
    transitionTimingFunction: ease.out,
  },
  text: {
    fontSize: 13,
    fontWeight: 500,
    color: color.muted,
  },
})
