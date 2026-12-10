# DSH-Persian-VazirFont

**Vazirmatn fonts for DeepSeek Harness, bundled with the `dsh-arabic` RTL/localization layer.**

Repository: https://github.com/mtitc-ir/DSH-Persian-VazirFont

This repository is an installable DeepSeek Harness bundle: the `dsh-arabic` package
(version 0.4.6 — bidi-safe RTL rendering for mixed Arabic/English content plus a full
Arabic UI language pack) with its bundled fonts replaced by **Vazirmatn v33.003**
(weights 400/500/700). The same Vazirmatn face serves all three roles: interface,
reading text, and headings.

No build step and no `npm install` are needed: the packaged files in this repository
install as-is on another Harness.

Upstream bundle documentation (English): [README.en.md](README.en.md)
Upstream project: https://github.com/SMSMy/dsh-arabic

## Requirements

- DeepSeek Harness `>= 0.2.0`
- Node.js `>= 20` (provided by the Harness itself)

## Install on another Harness

### 1. Clone this repository

```powershell
git clone https://github.com/mtitc-ir/DSH-Persian-VazirFont.git
```

### 2. Register the bundle in the target profile

**UI method (recommended):**

1. Open the Harness → **Settings → Plugins → Add plugin**
2. Select this repository's root directory (the folder containing `package.json` and `cordis.patch.yml`)
3. Enable the `dsh-arabic` bundle

**Terminal method:**

```powershell
dsh plugin --profile <profile-name> add link:<absolute-path-to-this-folder>
```

### 3. Restart the Harness once

Restart so the bundle and its fonts load in a fresh module generation.
Then select the Arabic/Persian UI language in settings.

## Verify the installation

- In **Plugins**, the `dsh-arabic` bundle is enabled.
- In the target profile (`node_modules/dsh-arabic/fonts/VAZIRMATN.md`) it says the
  files are Vazirmatn v33.003.
- In the browser devtools, the CSS variables `--dsh-arabic-sans`,
  `--dsh-arabic-serif-text`, and `--dsh-arabic-display` are defined, and fonts are
  served from `/dsh-arabic/fonts/v0.4.6/…` on the app's own server.

## How the fonts work

- The Vazirmatn woff2 files are renamed to the filenames the upstream font loader
  expects, in the role folders `fonts/thmanyahsans/`, `fonts/thmanyahseriftext/`,
  and `fonts/thmanyahserifdisplay/`. The folder names are upstream names; the file
  contents are Vazirmatn (identical hashes across roles and weights prove it).
- Weights 400, 500, and 700 are included for each role.
- If you pick a font in **Settings → General**, your choice takes precedence over
  this bundle; an empty field keeps Vazirmatn.
- The code (monospace) font is untouched.

## Customization

| Goal | How |
|---|---|
| Use the app's original font stack entirely | Point the `DSH_ARABIC_FONTS` environment variable at an **empty** directory |
| Use your own font files | Create a directory with the same structure (`thmanyahsans/…`) and point `DSH_ARABIC_FONTS` at it |

## Returning to the upstream fonts

Install the upstream package from npm on the target Harness:

```powershell
dsh plugin --profile <profile-name> add dsh-arabic@0.4.6
```

Note: installing or reinstalling the npm package restores the upstream thmanyah
fonts. To return to Vazirmatn afterwards, register this repository again with `link:`.

## Troubleshooting

- **Bundle not listed in Plugins:** select this repository's root directory, not a
  subdirectory.
- **Fonts not applied:** enable the bundle and restart the Harness. In a serverless
  (headless/static) composition the font route answers 404 and the browser falls
  back to the app's own stack; that is expected.
- **Mixed-direction text looks broken:** set the UI language to Arabic/Persian in
  settings. The RTL layer decides direction per block and also works with an
  English UI language.

## Repository structure

```
DSH-Persian-VazirFont/
├── package.json          # Bundle manifest (name: dsh-arabic, version 0.4.6)
├── cordis.patch.yml      # Bundle patch row for the Harness
├── index.js              # Host layer: RTL injection and font serving
├── lib/client.js         # Client layer: Arabic language pack registration
├── locales/ar.json       # Arabic UI translations
├── fonts/                # Vazirmatn v33.003 (under upstream role filenames) + licenses
├── README.md             # This guide
├── README.en.md          # Upstream bundle documentation (English)
├── TRANSFER.md           # Short transfer/install guide
└── AGENT.md              # Working notes for coding agents (rules and transfer status)
```

## Licenses

- Bundle code: MIT — see `LICENSE`
- Vazirmatn font: SIL Open Font License 1.1 — see `fonts/OFL-Vazirmatn.txt`
  (upstream font project: https://github.com/rastikerdar/vazirmatn)
- The two thmanyah license PDFs in `fonts/` are inherited from the upstream bundle;
  the font files in this repository are Vazirmatn, not thmanyah.
- Upstream bundle: https://github.com/SMSMy/dsh-arabic
