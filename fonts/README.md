# Fonts

This folder carries three thmanyah cuts with both license texts (the Arabic one
governs in case of divergence): **Sans** for the interface default, **Serif Text**
for long-form reading (markdown paragraphs, list items, quotations), and
**Serif Display** for `h1`–`h6`. Weights 400/500/700 each, read unmodified.

> In this repository (the Vazirmatn variant), the woff2 file contents are
> **Vazirmatn v33.003** renamed to the filenames below; see `VAZIRMATN.md`.
> The folder and file names are the upstream names the loader expects.

| Cut | Folder | UI role | Weights |
|---|---|---|---|
| thmanyah sans | `thmanyahsans/` | Default: tags, buttons, chrome, small text | 400 · 500 · 700 |
| thmanyah serif text | `thmanyahseriftext/` | Long-form reading: markdown paragraphs, lists, quotes | 400 · 500 · 700 |
| thmanyah serif display | `thmanyahserifdisplay/` | Headings `h1`–`h6` | 400 · 500 · 700 |

## How the fonts reach the UI

At host boot, `index.js` lists the weights that exist and registers one `@font-face`
per weight pointing at a route on the app's own web server:

```
/dsh-persian-vazirfont/fonts/v<version>/thmanyahsans/thmanyahsans-Regular.woff2
```

It then defines three variables and binds them to their roles:

```
--dsh-persian-vazirfont-sans         → --dsw-font-family      (default interface font)
--dsh-persian-vazirfont-serif-text   → p, li, blockquote, dd  (reading text)
--dsh-persian-vazirfont-display      → h1…h6                  (headings)
```

Since DSH 0.2.1, each of the three also stands behind the app's own
`--dsh-font-family-text` variable (the family chosen under General settings):
a chosen family wins, and an empty field keeps the bundled fonts. That variable
is read, never defined, by this bundle.

The app's own font stack stays behind every family as a fallback (glyphs missing
in the bundled face fall through to it), and the code font is untouched.

**Why a server route instead of inlined `data:` URLs?** The Desktop shell loads
its page from `http://127.0.0.1:<port>`, so a same-origin URL works in both
shells, and the page carries nine short rules instead of roughly a megabyte of
base64. In a serverless composition the route answers 404 and the browser falls
through to the app's own stack as if the layer did not exist.

## Controls

| Goal | How |
|---|---|
| The app's original font stack entirely | Point `DSH_PERSIAN_VAZIRFONT_FONTS` at an **empty** directory — no `@font-face`, no variables |
| Your own copy of the fonts | A folder with the same structure (`thmanyahsans/…`), point `DSH_PERSIAN_VAZIRFONT_FONTS` at it |
| Swap a role (e.g. no serif for paragraphs) | In devtools: `--dsh-persian-vazirfont-serif-text: var(--dsh-persian-vazirfont-sans)` |

## License

The upstream cuts are from thmanyah Publishing & Distribution, bundled unmodified
with both license texts (the Arabic text governs in case of divergence — see
`LICENSE-ar.pdf` and `LICENSE.pdf`). In this variant the woff2 contents are
Vazirmatn under SIL Open Font License 1.1; see `VAZIRMATN.md` and
`OFL-Vazirmatn.txt`.
