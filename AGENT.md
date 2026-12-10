# AGENT.md — working notes for coding agents

Read this file first in any session that works on this folder.

## Hard rule from the owner (non-negotiable)

- **Never write, modify, move, or delete anything outside the workspace**
  (`C:\Users\Administrator\Documents\Public Project`).
- Read-only inspection elsewhere is allowed when needed (e.g. locating the installed
  package), but never edit the DSH installation, the user profile, or any other
  path outside the workspace.
- Full-access file policy and disabled approval prompts do not override this rule.
- All documentation in this repository is English. No Persian prose in tracked files.

## What this folder is

- `DSH-Persian-VazirFont/` (package `dsh-persian-vazirfont`, version `1.0.0`) is a
  renamed copy of the installed upstream package (`dsh-arabic@0.4.6`) with Vazirmatn
  fonts substituted, prepared for transfer to another Harness via GitHub. The rename
  covers the package name, the cordis row, the font route
  (`/dsh-persian-vazirfont/fonts/`), CSS variables, data attributes, the env var
  (`DSH_PERSIAN_VAZIRFONT_FONTS`), and the window global. Payload logic is unchanged.
- Repository: https://github.com/mtitc-ir/DSH-Persian-VazirFont

## Source of truth (read-only)

| Item | Value |
|---|---|
| Installed package (origin of the payload copy) | `C:\Users\Administrator\.dsh\profiles\desktop\node_modules\dsh-arabic` |
| Profile | `desktop` (`DSH_PROFILE_DIR=C:\Users\Administrator\.dsh\profiles\desktop`) |
| This package | `dsh-persian-vazirfont` `1.0.0` — payload copied from upstream `dsh-arabic@0.4.6` |
| Upstream repository | `https://github.com/SMSMy/dsh-arabic` (in `package.json`) |

## Why this copy is the Vazirmatn variant

- The Vazirmatn-variant installer replaced the thmanyah woff2 files with
  **Vazirmatn v33.003** (weights 400/500/700), renamed to the thmanyah filenames
  (see `fonts/VAZIRMATN.md`).
- Proof: all nine woff2 files have identical hashes across the three role folders
  (Bold `836FAE7D42D8…`, Medium `3333E31188A2…`, Regular `E382101336C6…`) because a
  single face serves every role.
- The `fonts/thmanyah*` folder names are upstream names only; the contents are
  Vazirmatn. Do not rename them without also changing the loader in `index.js`.

## Technical facts that must not break

- This package's identity is `dsh-persian-vazirfont` at version `1.0.0` (owner-directed
  rename from the upstream name; the old name/route must not come back):
  - The font route is hard-coded in `index.js`: `FONT_ROUTE = '/dsh-persian-vazirfont/fonts'`.
  - The version is read from `package.json` and used in `/dsh-persian-vazirfont/fonts/v<version>/…`.
  - `cordis.patch.yml` inserts a row named `dsh-persian-vazirfont`, resolved from the
    profile's `node_modules`.
  - Internal tokens renamed consistently in `index.js` + `lib/client.js`: CSS variables
    `--dsh-persian-vazirfont-*`, data attributes `data-dsh-persian-vazirfont-*`, event
    `dsh-persian-vazirfont:change`, env var `DSH_PERSIAN_VAZIRFONT_FONTS`, globals
    `__dshPersianVazirFont*`. `scripts/verify.mjs` asserts the route.
- The payload copy on the source machine still lives under the old installed name in
  that profile; the rename here takes effect where this repository is installed.
  Do not "fix" the current machine's profile — outside-workspace changes are forbidden.
- No peer dependencies (the upstream optional `@deepseek-ai/dsh` peer was dropped in
  the rename: nothing imports it, and pnpm warns on every `link:` install otherwise).
  Requires Node `>=20`.
- No build/install scripts run at install time; `index.js` and `lib/client.js` are
  ready-made, so a local directory installs directly.
- `locales/ar.json` is functional Arabic UI data (the language pack), not
  documentation. Keep it; removing it breaks the bundle's purpose.

## Transfer status

- [x] Full copy of the installed package into this folder (hash-verified, 0 mismatches).
- [x] Public GitHub repository created: https://github.com/mtitc-ir/DSH-Persian-VazirFont
      (created with the stored `majidkashi` credential; `gh` is not installed and not needed).
- [x] Pushed to GitHub and verified: remote `main` matches the local HEAD
      (checked with `git ls-remote`). Repository default branch is `main`.
- [x] Repository restructured to the `DSH-statusline` pattern (owner request):
      full English README with a one-command PowerShell install, `docs/` set
      (INSTALL / CONFIGURATION / TROUBLESHOOTING / ARCHITECTURE), `install.ps1` +
      `.cmd` wrappers, `uninstall.ps1`, `scripts/register.mjs`,
      `scripts/verify.mjs`, CI workflow, `CHANGELOG.md`, `CONTRIBUTING.md`,
      `NOTICE.md`, `icon.svg`, `locale/en.json`.
- [ ] Not yet installed on the target Harness — instructions in `README.md` / `docs/INSTALL.md`.

## Install on the target Harness (summary)

```powershell
git clone https://github.com/mtitc-ir/DSH-Persian-VazirFont.git
# UI: Settings > Plugins > Add plugin > select the cloned directory, then Enable.
# Terminal:
dsh plugin --profile <profile-name> add link:<absolute-path-to-this-folder>
```

Enable the `dsh-persian-vazirfont` bundle afterwards and restart the Harness once so the
fresh module generation loads.
