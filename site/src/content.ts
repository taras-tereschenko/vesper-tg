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

export const variantName: Record<Variant, string> = { clean: "Clean", pattern: "Pattern" }
