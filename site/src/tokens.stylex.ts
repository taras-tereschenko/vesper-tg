import * as stylex from "@stylexjs/stylex"

// Vesper's own values: the page is drawn in the theme it describes.
export const color = stylex.defineVars({
  page: "#101010",
  canvas: "#101010",
  bar: "#161616",
  input: "#1c1c1c",
  selection: "#232323",
  border: "#282828",
  raised: "#343434",
  text: "#ffffff",
  muted: "#a0a0a0",
  faint: "#7e7e7e",
  orange: "#ffc799",
  mint: "#99ffe4",
  outgoing: "#1b2421",
  outgoingBorder: "#2a3d38",
  outgoingMuted: "#8bb3a8",
  onAccent: "#101010",
})

export const font = stylex.defineVars({
  sans: '"Allo", system-ui, sans-serif',
})

export const ease = stylex.defineVars({
  out: "cubic-bezier(0.23, 1, 0.32, 1)",
})
