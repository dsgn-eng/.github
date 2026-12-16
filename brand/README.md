# Brand

The banner and avatar are drawn in SVG and rendered to PNG at 2x.

| Token | Light | Dark | Role |
|---|---|---|---|
| Paper | `#F6F6F4` | `#0E0E0D` | Background |
| Ink | `#121212` | `#EDEDE9` | Wordmark, curve, anchors |
| Redline | `#F0362A` | `#FF4A3B` | Measurements only |
| Grid | `#E3E3DF` | `#1C1C1A` | Construction grid |

Type: Inter Tight 600 for the wordmark, IBM Plex Mono only for measurements and code.

To re-render after editing `banner.html` or `avatar.html`:

```bash
cd brand && npm i playwright && npx playwright install chromium && node render.mjs
```

Then copy the PNGs into `profile/`.
