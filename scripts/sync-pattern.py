#!/usr/bin/env python3
"""Rebuild the Pattern variants from the Clean themes.

Edit only vesper.palette and vesper.tgios-theme, then run:

    python3 scripts/sync-pattern.py

Pattern files differ from Clean only in the theme name and the wallpaper.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Telegram's dark-pattern wallpaper. A negative intensity draws the pattern
# over a black base at abs(intensity)% strength (both apps).
SLUG = "T7LjEHVuYVIFAAAAS7NH4xQl6jY"
STOPS = ["404040", "343434", "383838", "2c2c2c"]
INTENSITY = -30

VARIANTS = [
    (
        "vesper.palette",
        "vesper-pattern.palette",
        ("name = Vesper", "name = Vesper Pattern"),
        ("wallpaper = #101010",
         f"wallpaper = https://t.me/bg/{SLUG}?bg_color={'~'.join(STOPS)}&intensity={INTENSITY}"),
    ),
    (
        "vesper.tgios-theme",
        "vesper-pattern.tgios-theme",
        ("name: Vesper", "name: Vesper Pattern"),
        ("  defaultWallpaper: 101010",
         f"  defaultWallpaper: {SLUG} {STOPS[0]} {INTENSITY} {' '.join(STOPS[1:])}"),
    ),
]


def main() -> None:
    for clean, pattern, *swaps in VARIANTS:
        lines = (ROOT / clean).read_text().splitlines()
        for old, new in swaps:
            hits = [i for i, line in enumerate(lines) if line == old]
            if len(hits) != 1:
                raise SystemExit(f"{clean}: expected one line {old!r}, found {len(hits)}")
            lines[hits[0]] = new
        (ROOT / pattern).write_text("\n".join(lines) + "\n")
        print(f"{clean} -> {pattern}")


if __name__ == "__main__":
    main()
