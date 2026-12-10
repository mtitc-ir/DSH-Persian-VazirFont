# Changelog

Notable changes, newest first. This project uses [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) structure. The package version stays `0.4.6` because it tracks the upstream bundle it packages; entries here describe this repository's packaging around it.

## [Unreleased]

### Added

- **Documentation set** modeled on the `DSH-statusline` repository: a full README (install one-liner, updating, configuration, structure, notes and limits), `docs/INSTALL.md`, `docs/CONFIGURATION.md`, `docs/TROUBLESHOOTING.md`, `docs/ARCHITECTURE.md`, `CONTRIBUTING.md`, and `NOTICE.md`. All documentation is English.
- **One-command PowerShell installer** (`install.ps1`, `install.cmd`, `update.cmd`) in the same pattern as `DSH-statusline`: finds the profile and the DSH CLI/runtime without PATH assumptions, clones or downloads a checkout when none is linked, links the package, registers it in `dsh.profile.bundles`, repairs a lost bundle entry and a UTF-8 BOM on the profile manifest, keeps timestamped manifest backups, and supports `-DryRun`. `uninstall.ps1`/`uninstall.cmd` reverse it.
- **`scripts/register.mjs`** — add/remove the bundle name in a profile manifest (the activation half of a bundle install, which has no CLI of its own).
- **`scripts/verify.mjs`** — offline payload check: required files, manifest/patch agreement, locale parsing, and the font hash shape (nine woff2 files, three distinct hashes).
- **CI workflow** running syntax checks and `scripts/verify.mjs` on every push and pull request.
- English Plugin Manager display metadata (`locale/en.json`) and an original `icon.svg`, exported from the package.

### Changed

- `README.md` is now this bundle's own English manual; the upstream English documentation remains in `README.en.md`, unchanged.
- `fonts/README.md` is English-only (the Arabic section of the upstream file was dropped; the English section was kept and extended).
- `package.json` repointed at this repository (homepage/repository/bugs), with additive `exports`/`files` entries for the icon, locale, docs, scripts and installers. The name (`dsh-arabic`) and version (`0.4.6`) are unchanged: both are load-bearing (see ARCHITECTURE.md).

## [2026-12-10] — initial transfer bundle

### Added

- Verbatim copy of the installed `dsh-arabic@0.4.6` payload from a Desktop profile, hash-verified file by file against the installed package (0 mismatches). The copied fonts are the **dsh-arabic-vazirmatn** variant: Vazirmatn v33.003 (weights 400/500/700) renamed to the upstream thmanyah role filenames, per `fonts/VAZIRMATN.md`.
- Repository created at `mtitc-ir/DSH-Persian-VazirFont` so the bundle can be carried to another Harness by `git clone` + link, with no dependence on the original machine or the npm registry.
