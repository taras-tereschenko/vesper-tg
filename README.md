<p align="center">
  <img src="assets/icon.svg" width="64" height="64" alt="Vesper for Telegram">
</p>

<h1 align="center">Vesper for Telegram</h1>

<p align="center">
  Peppermint and orange flavored dark theme for <a href="https://macos.telegram.org/">Telegram for macOS</a> and <a href="https://telegram.org/apps#mobile-apps">Telegram for iOS</a>, inspired by <a href="https://github.com/raunofreiberg/vesper">Rauno Freiberg's Vesper</a>.
</p>

<p align="center">
  <a href="https://t.me/addtheme/tg_vesper_macos"><strong>macOS (Clean) →</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="https://t.me/addtheme/tg_vesper_macos_pattern"><strong>macOS (Pattern) →</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="https://t.me/addtheme/tg_vesper"><strong>iOS (Clean) →</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="https://t.me/addtheme/tg_vesper_pattern"><strong>iOS (Pattern) →</strong></a>
</p>

<p align="center">
  <img src="assets/preview.svg" alt="Vesper for Telegram preview" width="880">
</p>

## Installation

### Telegram for macOS

- **Clean (default, recommended):** Open [t.me/addtheme/tg_vesper_macos](https://t.me/addtheme/tg_vesper_macos) in Telegram for macOS and click **Apply** (solid `#101010` chat canvas).
- **Pattern:** Open [t.me/addtheme/tg_vesper_macos_pattern](https://t.me/addtheme/tg_vesper_macos_pattern) in Telegram for macOS and click **Apply** (subtle dark wallpaper pattern).
- **From file:** Download [`vesper.palette`](./vesper.palette) (clean) or [`vesper-pattern.palette`](./vesper-pattern.palette) (pattern), then open **Settings → Appearance → `...` → Create New Theme → Edit → Update from file**. *(Note: Telegram macOS's local Edit Theme saver strips outgoing bubble colors on cloud sync — use the one-click links above for intact peppermint outgoing bubbles.)*

### Telegram for iOS

- **Clean (default, recommended):** Open [t.me/addtheme/tg_vesper](https://t.me/addtheme/tg_vesper) in Telegram for iOS and tap **Apply** (solid `#101010` chat canvas).
- **Pattern:** Open [t.me/addtheme/tg_vesper_pattern](https://t.me/addtheme/tg_vesper_pattern) in Telegram for iOS and tap **Apply** (subtle dark wallpaper pattern).
- **From file:** Send [`vesper.tgios-theme`](./vesper.tgios-theme) (clean) or [`vesper-pattern.tgios-theme`](./vesper-pattern.tgios-theme) (pattern) to **Saved Messages** (or AirDrop it), tap the file, and tap **Apply**.

## Color Palette

All core UI tokens are taken from the original [`Vesper-dark-color-theme.json`](https://github.com/raunofreiberg/vesper/blob/main/themes/Vesper-dark-color-theme.json):

| Role | Hex | Original Vesper Token |
| --- | --- | --- |
| Primary Canvas | `#101010` | `editor.background`, `sideBar.background` |
| Settings & Chat List Backdrop | `#0B0B0B` | Deep OLED-friendly backdrop behind cards |
| Sidebar & Cards | `#141414` | Matte charcoal panels & frosted bars |
| Incoming Bubbles | `#191919` | `input.background` (macOS `#242424` hairline border) |
| Outgoing Bubbles | `#15231F` | Matte deep Vesper peppermint (`#99FFE4` tint over `#101010`) |
| Primary Accent (Orange) | `#FFC799` | `button.background`, `badge.background`, `textLink.foreground` |
| Secondary Accent (Peppermint) | `#99FFE4` | `editorGutter.addedBackground`, strings, outgoing accents |
| Primary Text | `#FFFFFF` | `editor.foreground` |
| Muted Text & Icons | `#A0A0A0` / `#7E7E7E` | `sideBarTitle.foreground`, `titleBar.activeForeground` |
| Destructive / Error (Coral) | `#FF8080` | `editorError.foreground`, `list.errorForeground` |

## Credits

- Original Vesper theme by [Rauno Freiberg](https://github.com/raunofreiberg/vesper).
- Telegram icon from [Hugeicons](https://hugeicons.com).

## License

[MIT](./LICENSE)
