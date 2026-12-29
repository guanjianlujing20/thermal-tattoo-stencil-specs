# Thermal Tattoo Stencil Print Specs & 1:1 Tiling Calculator

Open-source (MIT) physical paper specifications, thermal printer DPI notes, 4-layer Spirit hectograph sheet rules, and a zero-dependency Node.js CLI for calculating **true 1:1 multi-page sleeve & back-piece tiling grids**.

## Supported Paper Presets (`specs/spirit-paper.json`)

| Sheet Preset | Physical Size | Printable Area (`0.35"` margin) | Best Hardware |
| :--- | :--- | :--- | :--- |
| **`a4`** | `8.27" × 11.69"` (`210 × 297 mm`) | `7.57" × 10.99"` | Phomemo M08F / M832, Munbyn ITP05/06, Ozer M08 |
| **`letter`** | `8.50" × 11.00"` (`215.9 × 279.4 mm`) | `7.80" × 10.30"` | Brother PocketJet, Epson EcoTank, Spirit US Letter |
| **`legal`** | `8.50" × 14.00"` (`215.9 × 355.6 mm`) | `7.80" × 13.30"` | Brother PocketJet, 14" Spirit Legal forearm/spine sheets |

## Thermal & Stencil-Ink Printer Notes (`specs/printers.json`)

| Printer | Native DPI | Recommended Stencil Prep | Mirror Required? |
| :--- | :---: | :--- | :---: |
| Phomemo M08F / M832 | 203 DPI | Bold pure `#000000` on `#FFFFFF` (strip all grey haze) | Yes |
| Munbyn ITP05 / ITP06 | 203 DPI | Full-sheet 1:1 PDF (avoids mobile app auto-shrinking) | Yes |
| Ozer M08 / Quick Stencil | 203 DPI | Bold outlines; pause 2–3 mins between dense prints | Yes |
| Brother PocketJet PJ-773 / PJ-863 / PJ-883 | 300 DPI | Native 300 DPI fine-line or 3-tone shading contours; Density 5–6 | Yes |
| Converted Epson EcoTank (ET-2800 / ET-2850) | 300 DPI+ | 3-tone shading map; Plain/Matte High Quality; 100% scale | Yes |

## 4-Layer Spirit Thermal Paper Loading Order

1. **White master sheet** — keep (image transfers here).
2. **Milky translucent protective tissue** — **discard before printing**.
3. **Purple carbon hectograph sheet** — keep.
4. **Yellow backing sheet** — keep.

## CLI Usage

```bash
node tiling-calculator.mjs <widthInches> [aspectRatio=1] [paperId=letter]

# Example: 12-inch wide chest/back piece (aspect ratio 1.2) on US Letter
node tiling-calculator.mjs 12 1.2 letter
```

Example output:

```json
{
  "paper": "US Letter (8.5 x 11 in)",
  "marginIn": 0.35,
  "physicalSize": { "widthIn": 12, "heightIn": 10, "widthCm": 30.5, "heightCm": 25.4 },
  "tiling": { "cols": 2, "rows": 1, "totalPages": 2 },
  "recommendedPixels": { "at300Dpi": "3600 x 3000 px", "at203Dpi": "2436 x 2030 px" }
}
```

## Live Browser Formatter (Free Unlimited Previews)

Need a ready-to-use browser tool implementing these exact sheet dimensions, horizontal mirroring, 3-tone shading maps, and 300 DPI multi-page PDF exports (no signup or monthly subscription)?

- [1:1 Thermal Printer Tattoo Stencil Formatter](https://maketattoostencil.com/thermal-printer-stencil) — Universal A4 / US Letter / 14" Legal & multi-page tiling
- [Phomemo M08F Tattoo Stencil Preset](https://maketattoostencil.com/phomemo-m08f-tattoo-stencil) — Tuned for 203 DPI portable thermal heads
- [Brother PocketJet 300 DPI Stencil Formatter](https://maketattoostencil.com/brother-pocketjet-tattoo-stencil) — Native 300 DPI & 14" Spirit Legal setup
- [Converted Epson EcoTank Stencil Converter](https://maketattoostencil.com/epson-ecotank-tattoo-stencil) — 3-tone realism shading maps for stencil ink

## License

MIT License — see [LICENSE](LICENSE).
