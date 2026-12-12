# Changelog

Notable changes, newest first. This project uses [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) structure. The package versions independently (`1.0.0` since the rename below); its payload code is the upstream bundle at 0.4.6 with the Vazirmatn font substitution.

## [Unreleased]

### Changed — renamed to `dsh-persian-vazirfont` 1.0.0

This project is no longer published under the upstream bundle's name. Everywhere it refers to **this** package, the old identity is replaced:

- package name `dsh-arabic` → `dsh-persian-vazirfont`; version `0.4.6` → `1.0.0` (the payload remains the upstream 0.4.6 code with the Vazirmatn substitution);
- font route `/dsh-arabic/fonts/v0.4.6/…` → `/dsh-persian-vazirfont/fonts/v1.0.0/…` (`FONT_ROUTE` in `index.js`), cordis row id/name, and the installer's package name;
- internal tokens renamed consistently in `index.js` and `lib/client.js`: CSS variables `--dsh-persian-vazirfont-*`, `data-dsh-persian-vazirfont-*` attributes, the `dsh-persian-vazirfont:change` event, style id, animation names, and the `__dshPersianVazirFont*` window globals — plus the env var, now `DSH_PERSIAN_VAZIRFONT_FONTS`, and the `@font-face` family names (Vazirmatn Sans/Text/Display);
- `scripts/verify.mjs` now also asserts the new font route and the absence of the legacy one. The persisted RTL toggle key changed with the rename, so that one preference resets on first load.
- **Text color scale.** Prose is now color-differentiated instead of uniformly foreground-colored: headings step turquoise (`#0d9488`) → blue (`#2563eb`) → gold (`#b45309`) by level with a turquoise→gold gradient on h1, links take turquoise with a gold underline, quotations and inline code take gold tints, code blocks a turquoise tint, `strong`/`em` accent tints. All colors derive from three `--dsh-persian-vazirfont-accent*` variables mixed with the text color (`color-mix`), so the scale adapts to light/dark themes and can be re-skinned by overriding the variables. See [CONFIGURATION.md](docs/CONFIGURATION.md#text-colors).
- **Stronger color scale.** The first pass read pale on dark surfaces: the base colors were deep (teal-600/blue-600/amber-700) and every element blended 40–70% accent into the (near-white) text color, which desaturates toward pastel. Bases are now vivid (turquoise `#14b8a6`, blue `#3b82f6`, amber `#d97706`) and blends run 85–95% for headings/links/emphasis, so the hues stay saturated on both themes.
- **Theme-aware, wider color scale.** The client half now measures the rendered page background and publishes `data-dsh-persian-vazirfont-theme` on `<html>` (kept in sync via a mutation observer on the theme's attributes and the OS color-scheme query), and the stylesheet swaps its three bases per surface: `#0d9488`/`#2563eb`/`#b45309` on a light page, `#2dd4bf`/`#60a5fa`/`#fbbf24` on a dark one. Mix shares were raised to 90–96% so hues stay saturated instead of washing out to pastel. Coverage grew from a dozen selectors to the full prose vocabulary: `dt`, `figcaption`, `kbd`, `samp`, `var`, `cite`, `q`, `abbr[title]`, `ins`, `del`, `summary`/`details`, `legend`, `u`, `sub`/`sup`, zebra-striped table rows, nested blockquotes and depth-stepped list markers; inline code inside `pre` resets to inherit.
- **Installer clone fix.** `install.ps1` aborted with `NativeCommandError` when git wrote `Cloning into ...` to stderr under Windows PowerShell 5.1 (`$ErrorActionPreference='Stop'` turns native stderr into a terminating error). The clone call — and, for the same reason, `Invoke-Node` in install.ps1 and both native calls in uninstall.ps1 — now relax the preference around the call and judge by exit code. A partial checkout left by an interrupted clone is detected (`.git` skeleton, no `package.json`) and cleared before re-cloning, so re-running the one-liner after that failure recovers on its own.
- **Legacy-name migration in the installer.** A profile upgraded in place from the upstream bundle still lists `dsh-arabic` next to `dsh-persian-vazirfont`, loading both copies and keeping the old font route alive. The installer now detects that state and, in the same run, unregisters and unlinks the legacy name (with a manifest backup). The upstream optional `@deepseek-ai/dsh` peer dependency was dropped from `package.json` — nothing imports it — which also silences the pnpm peer warning printed on every `link:` install.
- The upstream English manual (`README.en.md`) was dropped from this repository: it documents the old package name. This repository's README + `docs/` describe the renamed package; the upstream manual remains at the upstream repository.

The old name legitimately remains only where it denotes the **upstream** project itself: the upstream repository link and the npm restore command in the troubleshooting docs.

### Added

- **Documentation set** modeled on the `DSH-statusline` repository: a full README (install one-liner, updating, configuration, structure, notes and limits), `docs/INSTALL.md`, `docs/CONFIGURATION.md`, `docs/TROUBLESHOOTING.md`, `docs/ARCHITECTURE.md`, `CONTRIBUTING.md`, and `NOTICE.md`. All documentation is English.
- **One-command PowerShell installer** (`install.ps1`, `install.cmd`, `update.cmd`) in the same pattern as `DSH-statusline`: finds the profile and the DSH CLI/runtime without PATH assumptions, clones or downloads a checkout when none is linked, links the package, registers it in `dsh.profile.bundles`, repairs a lost bundle entry and a UTF-8 BOM on the profile manifest, keeps timestamped manifest backups, and supports `-DryRun`. `uninstall.ps1`/`uninstall.cmd` reverse it.
- **`scripts/register.mjs`** — add/remove the bundle name in a profile manifest (the activation half of a bundle install, which has no CLI of its own).
- **`scripts/verify.mjs`** — offline payload check: required files, manifest/patch agreement, locale parsing, and the font hash shape (nine woff2 files, three distinct hashes).
- **CI workflow** running syntax checks and `scripts/verify.mjs` on every push and pull request.
- English Plugin Manager display metadata (`locale/en.json`) and an original `icon.svg`, exported from the package.

### Changed

- `README.md` is now this bundle's own English manual; the upstream English documentation was removed in the rename below (it documented the old package name) and remains at the upstream repository.
- `fonts/README.md` is English-only (the Arabic section of the upstream file was dropped; the English section was kept and extended).
- `package.json` repointed at this repository (homepage/repository/bugs), with additive `exports`/`files` entries for the icon, locale, docs, scripts and installers. (Name and version were still the upstream ones at that point; the rename to `dsh-persian-vazirfont` 1.0.0 is recorded above — see ARCHITECTURE.md for why both are load-bearing.)

## [2026-12-10] — initial transfer bundle

### Added

- Verbatim copy of the installed `dsh-arabic@0.4.6` payload from a Desktop profile, hash-verified file by file against the installed package (0 mismatches). The copied fonts are the **Vazirmatn** variant: Vazirmatn v33.003 (weights 400/500/700) renamed to the upstream thmanyah role filenames, per `fonts/VAZIRMATN.md`.
- Repository created at `mtitc-ir/DSH-Persian-VazirFont` so the bundle can be carried to another Harness by `git clone` + link, with no dependence on the original machine or the npm registry.
