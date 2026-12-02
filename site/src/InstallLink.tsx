import * as stylex from "@stylexjs/stylex"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ui-sdk/solid/hover-card"
import type { JSX } from "@solidjs/web"
import { createSignal, Show } from "solid-js"
import { links, platformName, variantName, type Platform, type Variant } from "./content"
import { QR } from "./QR"
import { ease } from "./tokens.stylex"

// What the device can do is only known in the browser. The prerendered page assumes a computer with no
// way to scan, the same as the browser's first render, and `detectDevice` updates both after hydration.
const [onIOS, setOnIOS] = createSignal(false)
const [canScan, setCanScan] = createSignal(false)
export { canScan, onIOS }

export function detectDevice() {
  // iPadOS reports a Mac user agent; touch points tell them apart.
  const ios =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)
  setOnIOS(ios)
  // A computer can't open an iOS link in Telegram for iOS, so its iOS links show a code to scan.
  setCanScan(!ios && !matchMedia("(pointer: coarse)").matches)
}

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
      when={props.platform === "ios" && canScan()}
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

// One light tile: the code and a line under it. It opens the moment the pointer arrives, from the link.
const styles = stylex.create({
  card: {
    display: "grid",
    justifyItems: "center",
    gap: 10,
    paddingTop: 14,
    paddingInline: 14,
    paddingBottom: 12,
    borderRadius: 20,
    backgroundColor: "#ededed",
    boxShadow: "0 12px 32px rgb(0 0 0 / 0.5)",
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
    color: "#505050",
  },
})
