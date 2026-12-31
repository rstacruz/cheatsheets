#!/usr/bin/env python3
"""Regenerate the lean Iosevka subsets served from public/fonts/.

Source: @fontsource/iosevka (devDependency; 5.3.1 ships Iosevka v22.1.2).
The Fontsource latin files carry ~5,700 glyphs (~960 KB each); devhints only
renders the ranges below in Iosevka. Everything else (Greek, Cyrillic, CJK,
emoji, math/geometric symbols outside these ranges) falls back per-glyph to
Cousine and the system mono fonts in the --font-mono stack.

Requires fontTools + brotli:  pip install fonttools brotli
Usage:                        pnpm fonts:subset
"""

import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "node_modules/@fontsource/iosevka/files"
OUT_DIR = ROOT / "public/fonts"

# ASCII, Latin-1 supplement, general punctuation, arrows, box drawing + blocks.
UNICODE_RANGES = "U+0020-007E,U+00A0-00FF,U+2000-206F,U+2190-21FF,U+2500-259F"
# Glyphs that must survive every run (letters, arrow, box dash, block, quote).
REQUIRED_CHARS = "Aa09 \u2192\u2500\u2588\u2019"


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for weight in (400, 700):
        src = SRC_DIR / f"iosevka-latin-{weight}-normal.woff2"
        if not src.exists():
            print(f"missing {src} — run `pnpm install` first", file=sys.stderr)
            return 1
        out = OUT_DIR / f"iosevka-{weight}.woff2"
        subset.main(
            [
                str(src),
                f"--output-file={out}",
                "--flavor=woff2",
                f"--unicodes={UNICODE_RANGES}",
                "--layout-features=*",
            ]
        )
        cmap = TTFont(str(out)).getBestCmap()
        missing = [ch for ch in REQUIRED_CHARS if ord(ch) not in cmap]
        if missing:
            print(f"{out.name}: missing glyphs {missing!r}", file=sys.stderr)
            return 1
        print(f"{out.relative_to(ROOT)}  {out.stat().st_size // 1024} KB  {len(cmap)} glyphs")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
