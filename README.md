# Vera Brandt — Editorial Dossier

A graphic-editorial web storytelling experience built for **Lunaria**. It follows Vera Brandt, the untouchable campus darling of Hofstad University Law Faculty, as she corners the author of a badly researched Janitor AI bot and demands a line-by-line rewrite.

## Structure

- `index.html` — narrative markup and all editorial copy
- `style.css` — typography, layout, textures, responsive design
- `script.js` — wardrobe tabs, audit-card focus, ambient audio toggle

## Artwork slots

Two vertical character art slots are pre-calibrated for **1299 × 2304** source images:

1. Hero cover — `#heroImage` / `#heroArtSlot`
2. Rotterdam ink detail — `#tattooImage` / `#tattooArtSlot`

Set the `src` attribute on the `<img>` tags in `index.html` to add your own art. Until then, a technical placeholder scaffold renders in place.

## Run locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
