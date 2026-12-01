// The colours the inspector can light up, in strip order. `vesper` is the token in Vesper-dark-color-theme.json
// the colour comes from; the last two aren't Vesper's (see README.md).
export type Swatch = { hex: string; role: string; vesper: string; kind: "fill" | "ink" }

export const swatches: Swatch[] = [
  { hex: "#101010", role: "The chat canvas", vesper: "editor.background", kind: "fill" },
  { hex: "#161616", role: "The sidebar, bars and cards", vesper: "tab.activeBackground", kind: "fill" },
  { hex: "#1C1C1C", role: "Incoming messages and inputs", vesper: "input.background", kind: "fill" },
  { hex: "#232323", role: "Selection and dividers", vesper: "list.activeSelectionBackground", kind: "fill" },
  { hex: "#282828", role: "Borders and bubble outlines", vesper: "list.hoverBackground", kind: "fill" },
  { hex: "#343434", role: "Avatars and raised controls", vesper: "scrollbarSlider.background", kind: "fill" },
  { hex: "#1B2421", role: "Your messages", vesper: "diffEditor.insertedLineBackground", kind: "fill" },
  { hex: "#7E7E7E", role: "Icons and timestamps", vesper: "titleBar.activeForeground", kind: "ink" },
  { hex: "#A0A0A0", role: "Secondary text", vesper: "sideBarTitle.foreground", kind: "ink" },
  { hex: "#FFFFFF", role: "Text", vesper: "editor.foreground", kind: "ink" },
  { hex: "#FFC799", role: "Links, buttons, badges and the open chat", vesper: "button.background", kind: "ink" },
  { hex: "#99FFE4", role: "Replies, code and read ticks in your messages", vesper: "editorGutter.addedBackground", kind: "ink" },
  { hex: "#FF8080", role: "Errors", vesper: "editorError.foreground", kind: "ink" },
  { hex: "#D95B5B", role: "Hearts, unread badges and deleting", vesper: "a deeper #FF8080, for white icons on top", kind: "ink" },
  { hex: "#2D8F74", role: "Switches and quiz answers", vesper: "a deeper #99FFE4, for white icons on top", kind: "ink" },
]
