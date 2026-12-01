export type Platform = "macos" | "ios"
export type Variant = "clean" | "pattern"
export type Chat = "group" | "dm"

export const repo = "https://github.com/taras-tereschenko/vesper-tg"
export const vesper = "https://github.com/raunofreiberg/vesper"
export const rauno = "https://rauno.me"
export const author = "https://taras.page"
export const allo = "https://allo.joshpuckett.me"

export const links: Record<Platform, Record<Variant, string>> = {
  macos: {
    clean: "https://t.me/addtheme/tg_vesper_macos",
    pattern: "https://t.me/addtheme/tg_vesper_macos_pattern",
  },
  ios: {
    clean: "https://t.me/addtheme/tg_vesper",
    pattern: "https://t.me/addtheme/tg_vesper_pattern",
  },
}

export const platformName: Record<Platform, string> = { macos: "macOS", ios: "iOS" }

export const files: Record<Platform, Record<Variant, string>> = {
  macos: { clean: "vesper.palette", pattern: "vesper-pattern.palette" },
  ios: { clean: "vesper.tgios-theme", pattern: "vesper-pattern.tgios-theme" },
}

export type Swatch = { hex: string; name?: string }
export type Role = { role: string; swatches: Swatch[]; tokens: string[]; note?: string }

// From README.md: each Telegram role and the token in Vesper-dark-color-theme.json it comes from.
export const roles: Role[] = [
  { role: "Canvas", swatches: [{ hex: "#101010" }], tokens: ["editor.background", "sideBar.background"] },
  { role: "Bars, sidebar, cards", swatches: [{ hex: "#161616" }], tokens: ["tab.activeBackground", "editorHoverWidget.background"] },
  { role: "Incoming bubbles, inputs", swatches: [{ hex: "#1C1C1C" }], tokens: ["input.background"] },
  {
    role: "Selection, borders",
    swatches: [{ hex: "#232323" }, { hex: "#282828" }],
    tokens: ["list.activeSelectionBackground", "list.hoverBackground"],
  },
  {
    role: "Your messages",
    swatches: [{ hex: "#1B2421" }],
    tokens: ["diffEditor.insertedLineBackground"],
    note: "#99FFE415 over #101010",
  },
  { role: "Links, buttons, badges", swatches: [{ hex: "#FFC799" }], tokens: ["button.background", "badge.background", "textLink.foreground"] },
  { role: "Your links, code, ticks", swatches: [{ hex: "#99FFE4" }], tokens: ["editorGutter.addedBackground"] },
  { role: "Text", swatches: [{ hex: "#FFFFFF" }], tokens: ["editor.foreground"] },
  {
    role: "Muted text, icons",
    swatches: [{ hex: "#A0A0A0" }, { hex: "#7E7E7E" }],
    tokens: ["sideBarTitle.foreground", "titleBar.activeForeground"],
  },
  { role: "Errors", swatches: [{ hex: "#FF8080" }], tokens: ["editorError.foreground", "list.errorForeground"] },
]

export const greys = [
  "#101010",
  "#161616",
  "#1C1C1C",
  "#232323",
  "#282828",
  "#343434",
  "#505050",
  "#666666",
  "#707070",
  "#7E7E7E",
  "#A0A0A0",
  "#FFFFFF",
]

// The only colours that aren't Vesper's: Telegram draws white icons on these fills, and the pastels are
// too light under white.
export const deeper: Role[] = [
  { role: "Unread badges, destructive", swatches: [{ hex: "#D95B5B" }], tokens: [], note: "Deeper #FF8080" },
  { role: "Delete swipe", swatches: [{ hex: "#C44A4A" }], tokens: [], note: "Deeper #FF8080" },
  { role: "Switches, quiz answers", swatches: [{ hex: "#2D8F74" }], tokens: [], note: "Deeper #99FFE4" },
  { role: "Pin swipe", swatches: [{ hex: "#267A63" }], tokens: [], note: "Deeper #99FFE4" },
]
