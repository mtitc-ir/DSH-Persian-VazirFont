# Notice — provenance and licensing

Read this before redistributing or reusing this repository.

## Where this code came from

This repository is a packaged copy of the installed npm bundle **`dsh-arabic@0.4.6`** from [SMSMy/dsh-arabic](https://github.com/SMSMy/dsh-arabic), in its **Vazirmatn** variant, renamed for this project to `dsh-persian-vazirfont` 1.0.0: the upstream font files replaced by Vazirmatn faces (see the table below). It exists so the bundle can be carried to another DeepSeek Harness by `git clone` + link, without depending on the original machine or on npm availability.

| | |
|---|---|
| Upstream bundle | `SMSMy/dsh-arabic` (@0.4.6, from npm) |
| Upstream license | **MIT** — see `LICENSE` |
| This repository | `mtitc-ir/DSH-Persian-VazirFont` |
| Font substitution | Vazirmatn v33.003, weights 400/500/700, renamed to upstream role filenames (`fonts/VAZIRMATN.md`) |

The payload files (`index.js`, `lib/client.js`, `locales/ar.json`, `cordis.patch.yml`) are the upstream package's files, copied from an installed profile and hash-verified against it. The packaging around them — installers, `scripts/`, `docs/`, this file, `icon.svg`, `locale/en.json` — is original to this repository.

## Licensing position

- **Bundle code (upstream): MIT.** The `LICENSE` file in this repository is the upstream MIT text. Redistribution must keep it.
- **This repository's packaging** (installers, scripts, docs, icon, display metadata) is offered under the same terms as the repository it travels with, wrapped around MIT code; nothing here restricts the upstream MIT rights.
- **Fonts are not MIT.** They carry their own licenses, below. The MIT license covers the bundle code, not the font files.

## Third-party material

| Material | Origin | Status |
|---|---|---|
| Bundle code (`index.js`, `lib/client.js`, patch, manifest) | SMSMy/dsh-arabic @0.4.6 | MIT (see `LICENSE`) |
| Arabic UI translations (`locales/ar.json`) | SMSMy/dsh-arabic @0.4.6 | Part of the MIT bundle payload |
| Font files in `fonts/thmanyah*/` (woff2 contents) | [Vazirmatn project](https://github.com/rastikerdar/vazirmatn), v33.003 | **SIL Open Font License 1.1** — see `fonts/OFL-Vazirmatn.txt`. Files are renamed to upstream role filenames; contents unmodified. |
| Thmanyah license PDFs (`fonts/LICENSE.pdf`, `fonts/LICENSE-ar.pdf`) | thmanyah Publishing & Distribution, inherited from the upstream bundle | Upstream license texts kept for provenance. The font files in this repository are Vazirmatn, **not** thmanyah cuts; the thmanyah terms do not govern them. |
| Upstream documentation | SMSMy/dsh-arabic (upstream repository) | Not vendored in this repository; the upstream English manual lives there. This repository's own documentation describes the renamed package. |

## Marks and names

"DeepSeek", "DeepSeek Harness", "Vazirmatn", "thmanyah" and any other product names appearing in the UI or documentation are the property of their respective owners. They are used here descriptively, to say what this bundle is for and what it talks to. No endorsement, affiliation or sponsorship is implied.

## No warranty

Provided as-is, with no warranty of any kind, express or implied, to the extent permitted by applicable law. This bundle decorates and localizes the DeepSeek Harness Web UI and serves font files it packages; it does not verify upstream claims about either, and font substitution is exactly as documented in `fonts/VAZIRMATN.md`.
