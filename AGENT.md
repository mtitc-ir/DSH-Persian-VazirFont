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

- `DSH-Persian-VazirFont/` is an unmodified copy of the installed `dsh-arabic@0.4.6`
  package, in its **dsh-arabic-vazirmatn** variant (Vazirmatn fonts substituted),
  prepared for transfer to another Harness via GitHub.
- Repository: https://github.com/mtitc-ir/DSH-Persian-VazirFont

## Source of truth (read-only)

| Item | Value |
|---|---|
| Installed package | `C:\Users\Administrator\.dsh\profiles\desktop\node_modules\dsh-arabic` |
| Profile | `desktop` (`DSH_PROFILE_DIR=C:\Users\Administrator\.dsh\profiles\desktop`) |
| Version | `0.4.6` — npm source `dsh-arabic@^0.4.6` |
| Upstream repository | `https://github.com/SMSMy/dsh-arabic` (in `package.json`) |

## Why this copy is the Vazirmatn variant

- The `dsh-arabic-vazirmatn` installer replaced the thmanyah woff2 files with
  **Vazirmatn v33.003** (weights 400/500/700), renamed to the thmanyah filenames
  (see `fonts/VAZIRMATN.md`).
- Proof: all nine woff2 files have identical hashes across the three role folders
  (Bold `836FAE7D42D8…`, Medium `3333E31188A2…`, Regular `E382101336C6…`) because a
  single face serves every role.
- The `fonts/thmanyah*` folder names are upstream names only; the contents are
  Vazirmatn. Do not rename them without also changing the loader in `index.js`.

## Technical facts that must not break

- Package name `dsh-arabic` and version `0.4.6` are intentionally unchanged:
  - The font route is hard-coded in `index.js`: `FONT_ROUTE = '/dsh-arabic/fonts'`.
  - The version is read from `package.json` and used in `/dsh-arabic/fonts/v<version>/…`.
  - `cordis.patch.yml` inserts a row named `dsh-arabic`, resolved from the
    profile's `node_modules`.
- Renaming the package requires changing `cordis.patch.yml` and `FONT_ROUTE` too.
  Default: do not rename.
- Optional peer dependency: `@deepseek-ai/dsh >=0.2.0-0`. Requires Node `>=20`.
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

Enable the `dsh-arabic` bundle afterwards and restart the Harness once so the
fresh module generation loads.
