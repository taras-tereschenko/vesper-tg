import * as stylex from "@stylexjs/stylex"

// Vesper's own values: the page is drawn in the theme it describes.
export const color = stylex.defineVars({
  page: "#080808",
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
})

export const font = stylex.defineVars({
  sans: '"Allo", system-ui, sans-serif',
})

export const ease = stylex.defineVars({
  out: "cubic-bezier(0.23, 1, 0.32, 1)",
})
