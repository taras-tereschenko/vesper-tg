import * as stylex from "@stylexjs/stylex"
import { createMemo, For } from "solid-js"
import { encode } from "uqr"

// Round grey dots with the three corner markers in orange: one accent, and a code the iPhone camera reads
// as easily as a plain black one.
export function QR(props: { text: string; label: string }) {
  const code = createMemo(() => encode(props.text, { ecc: "M", border: 0 }))
  const n = () => code().size
  const corners = () => [
    [0, 0],
    [n() - 7, 0],
    [0, n() - 7],
  ]
  const inCorner = (x: number, y: number) => corners().some(([cx, cy]) => x >= cx && x < cx + 7 && y >= cy && y < cy + 7)
  const dots = createMemo(() =>
    code().data.flatMap((row, y) => row.flatMap((on, x) => (on && !inCorner(x, y) ? [[x, y] as const] : []))),
  )
  return (
    <svg {...stylex.attrs(styles.qr)} viewBox={`-0.5 -0.5 ${n() + 1} ${n() + 1}`} role="img" aria-label={props.label}>
      <For each={dots()}>{([x, y]) => <circle cx={x + 0.5} cy={y + 0.5} r="0.42" fill="#a0a0a0" />}</For>
      <For each={corners()}>
        {([x, y]) => (
          <>
            <rect x={x + 0.5} y={y + 0.5} width="6" height="6" rx="1.8" fill="none" stroke="#ffc799" stroke-width="1" />
            <rect x={x + 2} y={y + 2} width="3" height="3" rx="0.9" fill="#ffc799" />
          </>
        )}
      </For>
    </svg>
  )
}

const styles = stylex.create({
  qr: {
    display: "block",
    width: 140,
    height: 140,
  },
})
