import * as stylex from "@stylexjs/stylex"
import { createMemo } from "solid-js"
import { encode } from "uqr"

// Dark modules on Vesper's orange: still a high-contrast code for any camera, and it reads as the theme.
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
      viewBox={`0 0 ${code().size} ${code().size}`}
      role="img"
      aria-label={props.label}
      shape-rendering="crispEdges"
    >
      <path d={path()} fill="#101010" />
    </svg>
  )
}

const styles = stylex.create({
  qr: {
    display: "block",
    width: 132,
    height: 132,
  },
})
