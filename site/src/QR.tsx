import * as stylex from "@stylexjs/stylex"
import { createMemo } from "solid-js"
import { encode } from "uqr"

// Orange modules on the dark card. The iPhone camera reads light-on-dark codes as well as dark-on-light.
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
      <path d={path()} fill="#ffc799" />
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
