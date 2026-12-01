import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui-sdk/solid/button"
import { createMemo, Show } from "solid-js"
import { encode } from "uqr"
import { links, platformName, type Platform, type Variant } from "./content"
import { color, ease, font } from "./tokens.stylex"

type Props = { platform: Platform; variant: Variant; onIOS: boolean; finePointer: boolean }

export function Install(props: Props) {
  const href = createMemo(() => links[props.platform][props.variant])
  const scan = createMemo(() => props.platform === "ios" && !props.onIOS && props.finePointer)

  const hint = () => {
    if (props.platform === "macos" && props.onIOS) return "Open this on your Mac, or send it to Saved Messages and open it there."
    if (props.platform === "macos") return "Telegram for macOS opens the theme. Click Apply."
    if (props.onIOS) return "Telegram opens the theme. Tap Apply."
    if (!props.finePointer) return "Open this link on your iPhone, then tap Apply in Telegram."
    return "Scan with your iPhone's camera, then tap Apply in Telegram."
  }

  return (
    <div {...stylex.attrs(styles.install)}>
      <div {...stylex.attrs(styles.main)}>
        <Button
          {...stylex.attrs(styles.button)}
          render={(attrs) => <a {...attrs} href={href()} />}
        >
          Open in Telegram
          <svg {...stylex.attrs(styles.arrow)} viewBox="0 0 16 16" aria-hidden="true">
            <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </Button>
        <p {...stylex.attrs(styles.url)} translate="no">{href().replace("https://", "")}</p>
        <p {...stylex.attrs(styles.hint)}>{hint()}</p>
      </div>
      <Show when={scan()}>
        <QR text={href()} label={`QR code for Vesper ${props.variant === "clean" ? "Clean" : "Pattern"} for ${platformName.ios}`} />
      </Show>
    </div>
  )
}

function QR(props: { text: string; label: string }) {
  const code = createMemo(() => encode(props.text, { ecc: "M", border: 0 }))
  const path = createMemo(() => {
    let d = ""
    code().data.forEach((row, y) =>
      row.forEach((on, x) => {
        if (on) d += `M${x} ${y}h1v1h-1z`
      }),
    )
    return d
  })
  return (
    <svg
      {...stylex.attrs(styles.qr)}
      viewBox={`-2 -2 ${code().size + 4} ${code().size + 4}`}
      role="img"
      aria-label={props.label}
      shape-rendering="crispEdges"
    >
      <rect x="-2" y="-2" width={code().size + 4} height={code().size + 4} rx="2.5" fill="#ffffff" />
      <path d={path()} fill="#101010" />
    </svg>
  )
}

const styles = stylex.create({
  install: {
    display: "flex",
    alignItems: "end",
    gap: 24,
    paddingTop: 8,
  },
  main: {
    display: "grid",
    justifyItems: "start",
    gap: 10,
    minWidth: 0,
  },
  button: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 46,
    paddingInline: 20,
    borderRadius: 12,
    backgroundColor: color.orange,
    color: color.onAccent,
    fontFamily: font.sans,
    fontSize: 15,
    fontWeight: 600,
    letterSpacing: "-0.01em",
    textDecoration: "none",
    userSelect: "none",
    boxShadow: {
      default: "0 0 0 0 rgb(255 199 153 / 0)",
      "@media (hover: hover)": { ":hover": "0 0 0 4px rgb(255 199 153 / 0.16)" },
    },
    scale: {
      default: 1,
      ":active": 0.97,
    },
    transitionProperty: "box-shadow, scale",
    transitionDuration: "160ms",
    transitionTimingFunction: ease.out,
  },
  arrow: {
    width: 16,
    height: 16,
  },
  url: {
    fontFamily: font.mono,
    fontSize: 13,
    color: color.muted,
    overflowWrap: "anywhere",
  },
  hint: {
    fontSize: 13,
    lineHeight: "18px",
    color: color.faint,
    maxWidth: "36ch",
  },
  qr: {
    flexShrink: 0,
    width: 104,
    height: 104,
  },
})
