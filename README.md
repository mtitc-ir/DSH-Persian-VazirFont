# DSH-Persian-VazirFont

The `dsh-persian-vazirfont` bundle for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) — bidi-safe RTL rendering for mixed Arabic/English content plus a full Arabic UI language pack — with its bundled fonts replaced by **Vazirmatn v33.003**. The same Vazirmatn face (weights 400/500/700) serves the interface, long-form reading text, and headings.

Repository: https://github.com/mtitc-ir/DSH-Persian-VazirFont

**Jump to:** [Install](#install) · [Updating](#updating) · [Configuration](docs/CONFIGURATION.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) · [Architecture](docs/ARCHITECTURE.md)

The payload is the upstream bundle package at version 0.4.6 ([SMSMy/dsh-arabic](https://github.com/SMSMy/dsh-arabic), MIT), renamed for this project to `dsh-persian-vazirfont` 1.0.0, with one substitution: the thmanyah woff2 files are replaced, unmodified and renamed to the filenames the upstream loader expects, by the corresponding Vazirmatn v33.003 faces. Everything else — the RTL/bidi layer, the Arabic language pack, the font-serving route — is the upstream bundle working as shipped. No build step exists or is needed: `index.js` and `lib/client.js` are committed artifacts, loaded directly.

## What it does

Three layers, one bundle row:

1. **Bidi-safe RTL rendering.** Direction is decided per block by word dominance, not by the first strong character, and splitting happens on spaces only — so `@deepseek-ai/dsh` counts as one word, and a sentence like `Error: <Arabic words>` still goes RTL while `dir="auto"` would not. This layer works with any UI language.
2. **Arabic UI language pack.** The client half (`lib/client.js`) registers the translations in `locales/ar.json` through the official locale service. (It is Arabic data: that is the language pack working as designed, not documentation.)
3. **Vazirmatn fonts.** The host half serves nine woff2 files — three roles × weights 400/500/700 — from the app's own server under `/dsh-persian-vazirfont/fonts/v1.0.0/…`, and binds them to the UI text, reading text, and headings. Because all three roles use the same face, the nine files contain three distinct hashes, one per weight; `scripts/verify.mjs` asserts that shape.

| Role folder | Bound to | UI role |
|---|---|---|
| `fonts/thmanyahsans/` | `--dsh-persian-vazirfont-sans` → `--dsw-font-family` | interface default: chrome, tags, buttons, small text |
| `fonts/thmanyahseriftext/` | `--dsh-persian-vazirfont-serif-text` → `p, li, blockquote, dd` | long-form reading: paragraphs, lists, quotes |
| `fonts/thmanyahserifdisplay/` | `--dsh-persian-vazirfont-display` → `h1`–`h6` | headings |

Folder and file names are the upstream load-bearing contract; the contents are Vazirmatn. See [fonts/VAZIRMATN.md](fonts/VAZIRMATN.md).

Reading text is also **color-differentiated** on one harmonious scale — turquoise through blue for the heading levels, gold as the warm counter-accent for quotations, inline code and emphasis, gradient on the top heading, and matching accents on the rest of the prose vocabulary (links, lists, tables, `kbd`, `mark`, `del`/`ins`, details, captions). The page surface is measured at runtime, so the same scale uses deeper bases on a light page and brighter ones on a dark page; each color is mixed with the surrounding text color and the three accents are CSS variables you can override. See [Configuration](docs/CONFIGURATION.md#text-colors).

A font chosen in **Settings → General** (`--dsh-font-family-text`) always wins over the bundled faces; an empty field keeps Vazirmatn. The app's own font stack stays behind every family as fallback, and the code (monospace) family is never touched. In a serverless composition the font route answers 404 and the browser falls through to the app stack, as if the layer were absent.

## Install

### One command

From PowerShell (Windows PowerShell 5.1 included):

```powershell
irm https://raw.githubusercontent.com/mtitc-ir/DSH-Persian-VazirFont/main/install.ps1 | iex
```

From cmd.exe:

```bat
powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/mtitc-ir/DSH-Persian-VazirFont/main/install.ps1 | iex"
```

It finds the DSH profile, the CLI/runtime (even when `dsh` is not on PATH or Node is not installed), and a checkout: an existing linked checkout is reused, otherwise the repo is cloned into `%LOCALAPPDATA%\DSH\DSH-Persian-VazirFont` (or downloaded as a zip when Git is missing). It then links the package into the profile and registers it in `dsh.profile.bundles`, which is the step that activates it. Re-running the same command pulls the checkout and relinks, so one command both installs and updates.

Re-running is safe. An already-correct profile is left alone; a profile whose bundle list lost the package is repaired; a UTF-8 BOM on the profile manifest (which DSH cannot parse) is stripped. Start DeepSeek Harness once before the first install so the profile exists.

After it finishes, restart DeepSeek Harness if it was running, reload the Web UI with **Ctrl+Shift+R**, and select the Arabic/Persian UI language in settings.

### From a checkout

```powershell
git clone https://github.com/mtitc-ir/DSH-Persian-VazirFont
cd DSH-Persian-VazirFont
.\install.cmd              # double-click install / repair
.\update.cmd               # pull + relink
.\install.ps1 -DryRun      # print the plan, change nothing
```

| Parameter | Default | Meaning |
|---|---|---|
| `-Profile` | `$env:DSH_PROFILE`, then desktop, web, or the only profile | profile under `%USERPROFILE%\.dsh\profiles` |
| `-Source` | linked checkout, script dir, `-InstallDir` | package directory to install |
| `-InstallDir` | `%LOCALAPPDATA%\DSH\DSH-Persian-VazirFont` | checkout cloned/downloaded when no source is found |
| `-RepoUrl` / `-Branch` | this repo / `main` | where the checkout comes from |
| `-DshPath` | `$env:DSH_CLI`, PATH, desktop runtime | explicit CLI |
| `-Update` | — | pull (or re-download) and relink |
| `-Force` | — | relink without pulling |
| `-DryRun` | — | print, change nothing |

The `.cmd` wrappers exist because the default Windows execution policy blocks unsigned `.ps1` files. `uninstall.cmd` removes the package and its activation entry; the harness's own fonts and languages come back on their own.

### From an agent session

```
plugin_manager install_bundle  target: <absolute path to this directory>
plugin_manager set_bundle      target: dsh-persian-vazirfont  enabled: true
```

The first installs, the second only repairs the activation entry.

Full detail — what the installer changes, verification, hand installation — is in [docs/INSTALL.md](docs/INSTALL.md).

## Updating

Run the same one-liner:

```powershell
irm https://raw.githubusercontent.com/mtitc-ir/DSH-Persian-VazirFont/main/install.ps1 | iex
```

From a checkout, `.\update.cmd` (or `.\install.ps1 -Update`) does the same: `git pull --ff-only`, then `dsh plugin remove` + `add` so DSH builds a new module generation, then re-registers the bundle. Reload with Ctrl+Shift+R; restart if the old fonts are still on screen.

The install is a link, not a copy: the profile points at the checkout, so the checkout is the installed code. Do not move or delete it afterwards; re-run the one-liner from the new location if you do. There is no build step and no stored settings to preserve — this bundle keeps no state of its own. (One caveat: reinstalling `dsh-persian-vazirfont` from npm restores the upstream thmanyah fonts; re-run `.\install.cmd` from this checkout to get Vazirmatn back. See [Troubleshooting](docs/TROUBLESHOOTING.md#thmanyah-fonts-are-back-after-an-update).)

## Configuration

One environment variable, nothing persisted:

| Variable | Default | Meaning |
|---|---|---|
| `DSH_PERSIAN_VAZIRFONT_FONTS` | the bundle's `fonts/` | font directory the host half reads; point at an empty folder to opt out of bundled fonts entirely |

Plus three CSS variables (`--dsh-persian-vazirfont-sans`, `--dsh-persian-vazirfont-serif-text`, `--dsh-persian-vazirfont-display`) you can override in DevTools or a user stylesheet. Full reference: [docs/CONFIGURATION.md](docs/CONFIGURATION.md).

## Verify the payload

```powershell
node scripts/verify.mjs    # or: pnpm check
```

Checks that every payload file exists, the manifest and patch agree, the Arabic locale parses, and the nine woff2 files hold exactly three distinct hashes (one per weight, shared across roles) — the fingerprint of the Vazirmatn substitution.

## Structure

```
index.js               host half: RTL/bidi injection + font serving
lib/client.js          client half: Arabic language pack registration
locales/ar.json        Arabic UI translations (functional data)
fonts/                 Vazirmatn v33.003 under upstream role filenames + licenses
scripts/register.mjs   add/remove the bundle in a profile manifest
scripts/verify.mjs     offline payload integrity check
install.ps1/.cmd       installer (link + register, with backups)
uninstall.ps1/.cmd     remover
update.cmd             pull + relink
cordis.patch.yml       inserts the bundle row
locale/en.json         Plugin Manager display metadata
icon.svg               original artwork
docs/                  INSTALL / CONFIGURATION / TROUBLESHOOTING / ARCHITECTURE
```

## Notes and limits

- **The package name is load-bearing.** It stays `dsh-persian-vazirfont`: the patch row resolves by that name, and the font route `/dsh-persian-vazirfont/fonts` is hard-coded in `index.js`. Renaming requires changing both, together.
- **Serverless compositions get no bundled fonts.** The font route needs the app's web server (Desktop and `dsh web` have one); otherwise the browser falls back to the harness stack. The RTL layer and language pack are unaffected.
- **Reinstalling from npm restores thmanyah.** The upstream package overwrites the linked font files with its own. Re-run `.\install.cmd` from this checkout afterwards.
- **Your Settings → General font wins.** That is by design (upstream since DSH 0.2.1): the bundle stands behind `--dsh-font-family-text`, never over it.
- **The code font is untouched.** Monospace stays the harness's own stack.
- Visual verification is per-screenshot; there is no browser automation in this setup.

## Documentation

| | |
|---|---|
| [INSTALL.md](docs/INSTALL.md) | every install path, what the installer changes, how to undo it |
| [CONFIGURATION.md](docs/CONFIGURATION.md) | `DSH_PERSIAN_VAZIRFONT_FONTS`, CSS variables, precedence, resetting |
| [TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) | symptom-first: nothing appears, fonts unchanged, thmanyah is back, installer refusals |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | module format, the two halves, the font layer, load-bearing rules |
| [CONTRIBUTING.md](CONTRIBUTING.md) | setup, verification, conventions, what gets declined |
| [CHANGELOG.md](CHANGELOG.md) | what changed and why |
| [NOTICE.md](NOTICE.md) | provenance, licensing (read before redistributing) |
| [Upstream project](https://github.com/SMSMy/dsh-arabic) | the original bundle and its English documentation |

## Credits

The bundle, its RTL layer and language pack are the work of [SMSMy](https://github.com/SMSMy/dsh-arabic) (MIT). The Vazirmatn faces are the work of the [Vazirmatn project](https://github.com/rastikerdar/vazirmatn) (SIL Open Font License 1.1). This repository packages that installed payload for transfer to another Harness and adds the installer suite and documentation set. See [NOTICE.md](NOTICE.md) for the full licensing position.
