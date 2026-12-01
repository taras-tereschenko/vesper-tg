import * as stylex from "@stylexjs/stylex"
import { createMemo } from "solid-js"
import { encode } from "uqr"

export function QR(props: { text: string; label: string }) {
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
      <rect x="-2" y="-2" width={code().size + 4} height={code().size + 4} rx="3" fill="#ffffff" />
      <path d={path()} fill="#101010" />
    </svg>
  )
}

const styles = stylex.create({
  qr: {
    display: "block",
    width: 148,
    height: 148,
  },
})
