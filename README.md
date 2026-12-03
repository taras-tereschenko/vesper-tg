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
  <a href="https://vesper.taras.page">vesper.taras.page</a>
</p>

<p align="center">
  <img src="assets/preview.svg" alt="Vesper for Telegram preview" width="880">
</p>

## Installation

### Telegram for macOS

- **Clean (default, recommended):** Open [t.me/addtheme/tg_vesper_macos](https://t.me/addtheme/tg_vesper_macos) in Telegram for macOS and click **Apply** (solid `#101010` chat canvas).
- **Pattern:** Open [t.me/addtheme/tg_vesper_macos_pattern](https://t.me/addtheme/tg_vesper_macos_pattern) in Telegram for macOS and click **Apply** (Telegram's doodle pattern over a black canvas).
- **From file:** Download [`vesper.palette`](./vesper.palette) (clean) or [`vesper-pattern.palette`](./vesper-pattern.palette) (pattern), then open **Settings → Appearance → `...` → Create New Theme → Edit → Update from file**. *(Note: Telegram macOS's local Edit Theme saver strips outgoing bubble colors on cloud sync — use the one-click links above for intact peppermint outgoing bubbles.)*

### Telegram for iOS

- **Clean (default, recommended):** Open [t.me/addtheme/tg_vesper](https://t.me/addtheme/tg_vesper) in Telegram for iOS and tap **Apply** (solid `#101010` chat canvas).
- **Pattern:** Open [t.me/addtheme/tg_vesper_pattern](https://t.me/addtheme/tg_vesper_pattern) in Telegram for iOS and tap **Apply** (Telegram's doodle pattern over a black canvas).
- **From file:** Send [`vesper.tgios-theme`](./vesper.tgios-theme) (clean) or [`vesper-pattern.tgios-theme`](./vesper-pattern.tgios-theme) (pattern) to **Saved Messages** (or AirDrop it), tap the file, and tap **Apply**.

## Color Palette

Colours come from the original [`Vesper-dark-color-theme.json`](https://github.com/raunofreiberg/vesper/blob/main/themes/Vesper-dark-color-theme.json). The greys use only Vesper's own steps: `#101010 #161616 #1C1C1C #232323 #282828 #343434 #505050 #666666 #707070 #7E7E7E #A0A0A0 #FFFFFF`.

| Role | Hex | Original Vesper token |
| --- | --- | --- |
| Canvas | `#101010` | `editor.background`, `sideBar.background` |
| Bars, sidebar, cards | `#161616` | `tab.activeBackground`, `editorHoverWidget.background` |
| Incoming bubbles, inputs | `#1C1C1C` | `input.background` |
| Selection, borders | `#232323` / `#282828` | `list.activeSelectionBackground`, `list.hoverBackground` |
| Outgoing bubbles | `#1B2421` | `diffEditor.insertedLineBackground` (`#99FFE415` over `#101010`) |
| Accent (orange) | `#FFC799` | `button.background`, `badge.background`, `textLink.foreground` |
| Accent (peppermint) | `#99FFE4` | `editorGutter.addedBackground` |
| Text | `#FFFFFF` | `editor.foreground` |
| Muted text, icons | `#A0A0A0` / `#7E7E7E` | `sideBarTitle.foreground`, `titleBar.activeForeground` |
| Errors | `#FF8080` | `editorError.foreground`, `list.errorForeground` |

A few colours aren't in Vesper. Telegram hardcodes white icons on some fills, and the pastel accents are too light under white, so those fills use deeper tones: coral `#D95B5B` (badges, destructive) and `#C44A4A` (delete swipe), and peppermint `#2D8F74` (switches, quiz checks) and `#267A63` (pin swipe).

## Editing

Edit only `vesper.palette` and `vesper.tgios-theme`, then run `python3 scripts/sync-pattern.py` to rebuild the Pattern variants.

## Website

The page at [vesper.taras.page](https://vesper.taras.page) lives in [`site/`](./site); see its README.

## Credits

- Original Vesper theme by [Rauno Freiberg](https://github.com/raunofreiberg/vesper).
- Telegram icon from [Hugeicons](https://hugeicons.com).

## License

[MIT](./LICENSE)
