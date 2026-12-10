# Configuration reference

This bundle has no settings page of its own and stores nothing: no `localStorage`
keys, no config files, no credentials. Everything configurable arrives through one
environment variable, the harness's own settings, and CSS variables you can set in
DevTools or a user stylesheet.

- [Environment variable](#environment-variable)
- [CSS variables](#css-variables)
- [Precedence](#precedence)
- [Resetting](#resetting)

## Environment variable

| Variable | Default | Meaning |
|---|---|---|
| `DSH_PERSIAN_VAZIRFONT_FONTS` | the bundle's own `fonts/` directory | Directory the host half reads font weights from |

Point it at an **empty** directory to get no `@font-face` rules and no font
variables at all — the harness's own stack then applies everywhere, deliberately.
Point it at a directory with the same structure (`thmanyahsans/…`,
`thmanyahseriftext/…`, `thmanyahserifdisplay/…`, weights 400/500/700) to serve
your own font files under the same role names.

The variable is read by the host process at boot (`index.js`). Changing it
requires restarting DeepSeek Harness.

## CSS variables

The host half defines three variables and binds them to element roles:

| Variable | Bound to | Role |
|---|---|---|
| `--dsh-persian-vazirfont-sans` | `--dsw-font-family` | interface default (chrome, tags, buttons) |
| `--dsh-persian-vazirfont-serif-text` | `p, li, blockquote, dd` | long-form reading text |
| `--dsh-persian-vazirfont-display` | `h1`–`h6` | headings |

Each of the three also stands behind the app's own `--dsh-font-family-text`
(the family picked in **Settings → General**). That variable is read, never
defined, by this bundle.

Behind every family sits the app's own font stack, so a glyph the bundled face
lacks falls through to it. The code (monospace) family is never touched.

## Precedence

1. A family chosen in **Settings → General** (`--dsh-font-family-text`) wins over
   the bundled fonts for its roles.
2. Otherwise the bundled Vazirmatn faces apply, per role.
3. Otherwise (serverless compositions, `DSH_PERSIAN_VAZIRFONT_FONTS` pointed at an empty
   directory) the app's own stack applies.

To swap a single role in DevTools, for example paragraphs without the serif
text cut:

```css
--dsh-persian-vazirfont-serif-text: var(--dsh-persian-vazirfont-sans)
```

To preview in DevTools before committing to a stylesheet, set the variables
above on `:root` in the Styles panel; nothing is persisted by doing so.

## Text colors

Prose elements are differentiated by color on one scale: an analogous
turquoise → blue family for heading levels, with gold as the warm
counter-accent. Each accent is mixed with the surrounding text color
(`color-mix`), so the result adapts to light and dark surfaces automatically
and keeps the app's own foreground legible underneath.

| Variable | Default | Used for |
|---|---|---|
| `--dsh-persian-vazirfont-accent` | `#14b8a6` (vivid turquoise) | h2, h5, links, list markers, table headers, code blocks |
| `--dsh-persian-vazirfont-accent-2` | `#3b82f6` (vivid blue) | h3 |
| `--dsh-persian-vazirfont-gold` | `#d97706` (amber) | h1 gradient end, h4, blockquotes, inline code, emphasis, link underlines, rules |

Element mapping: h1 gradient (turquoise → gold), h2 turquoise, h3 blue,
h4 gold, h5 soft turquoise, h6 muted with a turquoise share; links turquoise
with a gold underline (gold on hover); `strong` turquoise-tinted, `em`
gold-tinted; inline `code` on a gold tint, `pre` on a turquoise tint with an
accent edge; blockquotes with a gold edge and tint; `textarea`/`input` are
not recolored. Override any of the three variables in DevTools or a user
stylesheet to re-skin the whole scale at once.

## Font files

| Role folder | Weights | Contents |
|---|---|---|
| `fonts/thmanyahsans/` | 400 · 500 · 700 | Vazirmatn v33.003, renamed to upstream filenames |
| `fonts/thmanyahseriftext/` | 400 · 500 · 700 | the same faces |
| `fonts/thmanyahserifdisplay/` | 400 · 500 · 700 | the same faces |

`node scripts/verify.mjs` asserts this shape: nine files, three distinct hashes,
one per weight. See [fonts/README.md](../fonts/README.md) for how the files are
served and licensed.

## Resetting

- **Fonts back to the harness stack:** set `DSH_PERSIAN_VAZIRFONT_FONTS` to an empty
  directory and restart, or uninstall the bundle (`.\uninstall.cmd`).
- **Fonts back to upstream thmanyah:** install `dsh-arabic@0.4.6` from npm into
  the profile (`dsh plugin --profile <name> add dsh-arabic@0.4.6`). Reinstalling
  this repository with `link:` restores Vazirmatn.
- **CSS experiments:** remove the variables you set; they were never persisted
  by the bundle.
