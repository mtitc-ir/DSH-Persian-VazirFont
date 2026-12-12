# Architecture

- [Shape of the package](#shape-of-the-package)
- [The module format](#the-module-format)
- [The font layer](#the-font-layer)
- [The client layer](#the-client-layer)
- [Error containment](#error-containment)
- [Rules that are load-bearing](#rules-that-are-load-bearing)
- [What this bundle deliberately does not do](#what-this-bundle-deliberately-does-not-do)

## Shape of the package

| File | Role |
|---|---|
| `package.json` | Bundle manifest. Declares `dsh.bundle.patch`; the package name is `dsh-persian-vazirfont`. |
| `cordis.patch.yml` | Inserts the single host row `id: dsh-persian-vazirfont`, `name: dsh-persian-vazirfont`. |
| `index.js` | Host half: bidi/RTL decoration for the Web/Desktop index, and the font layer (discovers weights, serves `@font-face` rules). |
| `lib/client.js` | Client half: registers the Arabic language pack through the official locale service. |
| `locales/ar.json` | Arabic UI translations (functional data, not documentation). |
| `fonts/` | Role folders with woff2 files plus license texts. Contents are Vazirmatn v33.003 under upstream thmanyah filenames; see `fonts/VAZIRMATN.md`. |
| `scripts/register.mjs` | Add/remove the package name in a profile's `dsh.profile.bundles`. |
| `scripts/verify.mjs` | Offline integrity check for the payload (files, hashes, manifest). |
| `install.ps1` / `uninstall.ps1` (+ `.cmd` wrappers) | Link-into-profile installer and remover, with backups. |
| `docs/` | Install, configuration, troubleshooting and this file. |

The payload files (`index.js`, `lib/client.js`, `locales/`, and the fonts) are the
upstream `dsh-arabic@0.4.6` package with the font substitution described above.
Everything else in the repository is packaging around that payload.

## The module format

A bundle is a package whose `package.json` declares `dsh.bundle.patch`. The patch
inserts one host row; that row's module (`index.js`) pushes the RTL/bidi injection
rows into the Web/Desktop index and carries the client half (`lib/client.js`),
which registers the Arabic language pack through the official locale service.

Installing a bundle into a profile is two steps, and the installer performs both:

1. **Link** the package into the profile's dependencies (`dsh plugin add`).
2. **Register** the package name in `dsh.profile.bundles` in the same
   `package.json`. This second entry is what activates the bundle; there is no
   CLI for it, which is why `scripts/register.mjs` exists.

## The font layer

At host boot, `index.js` lists the font files that exist (default: the bundle's
`fonts/` directory; override with `DSH_PERSIAN_VAZIRFONT_FONTS`), and for each weight
registers an `@font-face` whose URL is served by the app's own web server:

```
/dsh-persian-vazirfont/fonts/v<version>/<role>/<file>
```

`<version>` comes from this package's `package.json`, so a release never serves
stale bytes under a cached URL. Serving same-origin URLs — instead of inlining
roughly a megabyte of base64 into the page — works in both the Desktop shell
(page served from `http://127.0.0.1:<port>`) and `dsh web`.

Three CSS variables are defined and bound to element roles; each also stands
behind the app's `--dsh-font-family-text`. See
[CONFIGURATION.md](CONFIGURATION.md) for the full table and precedence.

In this variant the same Vazirmatn faces serve all three roles. That is why the
nine woff2 files contain three distinct hashes: one per weight (400/500/700),
repeated across the three role folders. `scripts/verify.mjs` asserts exactly
that shape. The same injected stylesheet also color-differentiates prose
(headings step turquoise → blue → gold by level, links/code/quotations take
accent tints) from three `--dsh-persian-vazirfont-accent*` variables mixed
with the text color. The client half measures the rendered background
luminance, writes `data-dsh-persian-vazirfont-theme` on `<html>` and keeps it
current through a mutation observer on the theme's own attributes plus the
OS `prefers-color-scheme` query, so the same stylesheet serves a light and a
dark page with bases tuned for each; see
[CONFIGURATION.md](CONFIGURATION.md#text-colors).

## The client layer

`lib/client.js` registers the Arabic language pack through the official locale
service. The translations are data (`locales/ar.json`); the client code treats
them as a locale resource, not as strings to edit in place. Direction handling
(the bidi layer) is separate from the language pack: it decides direction per
block by word dominance, splits on spaces only (so a package name counts as one
word), and works with any UI language.

## Error containment

- **Missing web server:** in a serverless composition the font route answers
  404 and the browser falls through to the app's own font stack. The failure
  mode is "no font layer", never a broken page.
- **Missing weights:** the host registers only the weights it finds on disk.
  A partial `DSH_PERSIAN_VAZIRFONT_FONTS` directory degrades to fewer faces instead of
  failing boot.
- **Installer failures:** manifest writes are preceded by timestamped backups;
  a failed registration restores the manifest from the backup.

## Rules that are load-bearing

1. **The package name stays `dsh-persian-vazirfont`.** The bundle patch row resolves the
   package by that name from the profile's `node_modules`.
2. **The font route stays `/dsh-persian-vazirfont/fonts`.** It is hard-coded in
   `index.js` (`FONT_ROUTE`). Renaming the package without changing both the
   patch row and the route breaks font serving silently (404 → fallback).
3. **Font folder and file names stay as upstream expects**
   (`thmanyahsans/…`, `thmanyahseriftext/…`, `thmanyahserifdisplay/…`). The
   contents are Vazirmatn; the names are the loader's contract.
4. **`locales/ar.json` is functional data.** It is the Arabic language pack.
   Removing or "translating" it is a payload change, not a cleanup.
5. **No build step.** `index.js` and `lib/client.js` are committed upstream
   artifacts. There is nothing to regenerate in this repository; `verify.mjs`
   checks integrity instead.

## What this bundle deliberately does not do

- It does not modify the harness, the profile's other bundles, or any file
  outside the profile it is linked into.
- It does not define `--dsh-font-family-text`; it only reads it, so a user's
  own font choice always wins.
- It does not touch the code (monospace) font family.
- It stores no settings, state, or credentials anywhere.
