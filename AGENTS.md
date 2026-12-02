# Vesper for Telegram: agent notes

A port of the Vesper editor theme to Telegram for macOS (`.palette`) and iOS (`.tgios-theme`), each in a Clean and a Pattern variant.

## Rules

1. **Check every place a key is used before you change it.** Telegram reuses colour keys in places their names don't suggest. Before you change a value, search the client source for every read of that key: macOS in [telegram-macos](https://github.com/TelegramMessenger/telegram-macos) under `packages/TelegramTheme` and `packages/ChatUI`, iOS in [Telegram-iOS](https://github.com/TelegramMessenger/Telegram-iOS) under `submodules/TelegramPresentationData`. Write down every visible side effect, tell the user before you ship, and say which places the change touches.
2. **Edit only the Clean files.** Change `vesper.palette` and `vesper.tgios-theme`, then run `python3 scripts/sync-pattern.py` to rebuild the Pattern files.
3. **Dark fills stay neutral.** Use Vesper's grey ladder (`101010 161616 1c1c1c 232323 282828 343434 505050 666666 707070 7e7e7e a0a0a0 ffffff`). The mint outgoing family is the only tinted dark: `#1b2421` is `#99FFE415` over `#101010`, with `#24332f` and `#2a3d38`.
4. **Measure contrast against every surface a colour sits on,** not just its foreground. That means the chat list `#161616`, wallpaper and sidebar `#101010`, `#1c1c1c` rows, and both bubbles. Judge harmony on real screenshots, not hex lists.
5. **Don't ship a substitute silently.** If Telegram makes the requested look impossible, explain the limit and the options before you change anything.
6. **Screenshots must be privacy-safe.** Capture only the demo folder, confirm it is selected before you capture, and delete any capture that shows real chats, names or avatars.

## Telegram rules a theme can't override

| Element | Behaviour | Source |
|---|---|---|
| iOS incoming voice/file button | Glyph is white unless `mediaActiveControl` is exactly `ffffff`, then it's cut out. The same key colours the played waveform. | `ChatMessageInteractiveFileNode.swift` |
| macOS selected poll circle | Check is white on `webPreviewActivity*` unless that colour is exactly `#ffffff`, then it's cut out to the bubble. The faint white-on-peach tick is accepted, because a white fill would also whiten the keys below. | `Appearance.swift` `generatePollIcon` |
| macOS `webPreviewActivity*` | Via `activityColor`, colours every code block (header and bar) and poll result bar for that direction, whoever the author is. Via `webPreviewActivity`, colours link-preview bars, site names and buttons in outgoing messages. Also checklist ticks, the Instant View icon and rich-text quotes. | `ChatPresentationUtils.swift`, `ChatMessageItem.swift` |
| macOS selected reaction pill | Solid `accent` for incoming, solid `grayTextBubble_outgoing` for outgoing. No reaction-only key. | `ChatReactionsView.swift` |
| macOS composer selection (dark) | Uses `accentSelect`, which is also the selected chat row, whose text is forced dark for a light accent. | `TelegramPresentationTheme.swift` |
| macOS alpha clamp | Many keys, including `selectText*`, are clamped to at least 0.6 alpha. | `ColorPalette.swift` |
| iOS letter avatars | Always Telegram's bright gradients. Saved Messages, Replies and My Notes are always blue. Only Archived Chats (`chatList.*ArchiveAvatar`) is themeable. | `AvatarNode.swift` |
| macOS record button (Liquid Glass on) | Drawn black, so its dark icon disappears. This is a Telegram bug: with Liquid Glass off the same button shows `redUI`, or `accent` while the pointer is on it. | `ChatRecorderOverlayWindow.swift`, `LiquidGlassShapes.metal` |
| macOS untinted glass buttons (Liquid Glass off) | Fall back to Apple's dark blur, which is slightly blue, like the "No" button in alerts. With Blur Effects also off, they use `background`. | `LiquidGlassView.swift`, `ModalAlertController.swift` |
| macOS swipe actions, iOS 26 swipe circles | Icons are hardcoded white. | |
| Negative wallpaper intensity | Draws a black base with the pattern at abs(intensity)%. | `WallpaperCache.swift` |

## Publishing

Push `main`, then upload the four files to their existing cloud themes so the install links update:

| Link | File |
|---|---|
| `t.me/addtheme/tg_vesper` | `vesper.tgios-theme` |
| `t.me/addtheme/tg_vesper_pattern` | `vesper-pattern.tgios-theme` |
| `t.me/addtheme/tg_vesper_macos` | `vesper.palette` |
| `t.me/addtheme/tg_vesper_macos_pattern` | `vesper-pattern.palette` |

Users get the change when they re-apply the theme.
