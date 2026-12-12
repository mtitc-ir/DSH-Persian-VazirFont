# Changelog

Notable changes, newest first. This project uses [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) structure and [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-12

First release of the renamed package, prepared for the DSH plugin marketplace.

### Added

- **Documentation set** modeled on the `DSH-statusline` repository: a full README (install one-liner, updating, configuration, structure, notes and limits), `docs/INSTALL.md`, `docs/CONFIGURATION.md`, `docs/TROUBLESHOOTING.md`, `docs/ARCHITECTURE.md`, `CONTRIBUTING.md` and `NOTICE.md`. All documentation is English.
- **One-command PowerShell installer** (`install.ps1`, `install.cmd`, `update.cmd`): finds the profile and the DSH CLI/runtime without PATH assumptions, clones or downloads a checkout when none is linked, links the package, registers it in `dsh.profile.bundles`, repairs a lost bundle entry and a UTF-8 BOM on the profile manifest, keeps timestamped manifest backups, and supports `-DryRun`. `uninstall.ps1`/`uninstall.cmd` reverse it.
- **`scripts/register.mjs`** — add/remove the bundle name in a profile manifest (the activation half of a bundle install, which has no CLI of its own).
- **`scripts/verify.mjs`** — offline payload check: required files, manifest/patch agreement, locale parsing, the font hash shape (nine woff2 files, three distinct hashes, one per weight) and the theme-aware color scale.
- **Theme-aware color scale** for prose: headings step turquoise → blue → gold by level with a gradient on h1, links take turquoise with a gold underline, quotations and inline code take gold tints, code blocks a turquoise tint, plus accents for `strong`/`em`, lists, tables, `kbd`, `mark`, `del`/`ins`, details, captions and the rest of the prose vocabulary. Every color derives from three `--dsh-persian-vazirfont-accent*` variables mixed with the text color; the client half measures the page surface and swaps the bases per theme, so the same scale reads on light and dark pages.
- **Plugin Manager metadata** (`locale/en.json`) with a detail page (`docs/DETAIL.md`) and an original feature image (`docs/preview.svg`), an original `icon.svg`, and a **CI workflow** running syntax checks and `scripts/verify.mjs` on every push and pull request.

### Changed

- Renamed the package to `dsh-persian-vazirfont` 1.0.0: package name, version, font route (`/dsh-persian-vazirfont/fonts/v1.0.0/…`), cordis row id/name, installer package name, CSS variables (`--dsh-persian-vazirfont-*`), data attributes, the `dsh-persian-vazirfont:change` event, style id, animation names, window globals (`__dshPersianVazirFont*`), the env var (`DSH_PERSIAN_VAZIRFONT_FONTS`) and the `@font-face` family names. The persisted RTL toggle key changed with the rename, so that one preference resets on first load.
- Dropped the upstream optional `@deepseek-ai/dsh` peer dependency: nothing imports it, and pnpm warns on every `link:` install otherwise.
- `README.md` is now this bundle's own English manual and describes the package as its own product; the upstream English manual (`README.en.md`) was dropped because it documents the old package name, and remains at the upstream repository. `fonts/README.md` is English-only.
- `package.json` is repointed at this repository (homepage/repository/bugs), with additive `exports`/`files` entries for the icon, locale, docs, scripts and installers.

### Fixed

- `install.ps1` aborted with `NativeCommandError` when git wrote `Cloning into ...` to stderr under Windows PowerShell 5.1 (`$ErrorActionPreference='Stop'` turns native stderr into a terminating error). The clone call — and, for the same reason, `Invoke-Node` in `install.ps1` and both native calls in `uninstall.ps1` — now relax the preference around the call and judge by exit code. A partial checkout left by an interrupted clone (`.git` skeleton, no `package.json`) is detected and cleared before re-cloning, so re-running the one-liner after that failure recovers on its own.
- A profile upgraded in place from the upstream bundle still listed `dsh-arabic` next to `dsh-persian-vazirfont`, loading both copies and keeping the old font route alive. The installer now detects that state and, in the same run, unregisters and unlinks the legacy name (with a manifest backup).
- `uninstall.ps1 -DryRun` no longer requires `dsh` on PATH.

## [2026-12-10] — initial transfer bundle

### Added

- Verbatim copy of the installed `dsh-arabic@0.4.6` payload from a Desktop profile, hash-verified file by file against the installed package (0 mismatches). The copied fonts are the **Vazirmatn** variant: Vazirmatn v33.003 (weights 400/500/700) renamed to the upstream thmanyah role filenames, per `fonts/VAZIRMATN.md`.
- Repository created at `mtitc-ir/DSH-Persian-VazirFont` so the bundle can be carried to another Harness by `git clone` + link, with no dependence on the original machine or the npm registry.
