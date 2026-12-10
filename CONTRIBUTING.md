# Contributing

Thanks for looking. This repository packages one installed bundle payload; most of the discipline here is about not disturbing that payload while improving everything around it.

- [The two rules](#the-two-rules)
- [Getting set up](#getting-set-up)
- [Changing the payload](#changing-the-payload)
- [Changing the fonts](#changing-the-fonts)
- [Changing documentation](#changing-documentation)
- [What will be asked of your PR](#what-will-be-asked-of-your-pr)
- [Things that will be declined](#things-that-will-be-declined)

## The two rules

1. **The payload is upstream's.** `index.js`, `lib/client.js`, `locales/ar.json`, and the contents of `fonts/` are the shipped `dsh-arabic@0.4.6` artifacts (with the font substitution noted below). Do not edit them here — behavioral fixes belong upstream first ([SMSMy/dsh-arabic](https://github.com/SMSMy/dsh-arabic)), then get picked up by re-copying the installed package and re-running verification.
2. **Read [ARCHITECTURE.md](docs/ARCHITECTURE.md) before changing anything structural.** The package name, the font route, and the font filenames are load-bearing details that look like cosmetics until you rename one.

## Getting set up

```
git clone https://github.com/mtitc-ir/DSH-Persian-VazirFont
cd DSH-Persian-VazirFont
```

There is nothing to install to work on it. Two conveniences:

```powershell
.\install.cmd        # link + activate in your profile
.\update.cmd         # pull and relink
node scripts\verify.mjs   # payload integrity check
```

Node comes from the DSH bundle if it is not on your `PATH`:

```
%LOCALAPPDATA%\Programs\DeepSeek Harness\resources\runtime\primary-runtime\dependencies\node\bin\node.exe
```

There is no test runner. The checks are the syntax checks (`node --check`) plus `scripts/verify.mjs`, and CI runs both.

## Changing the payload

If you must refresh the payload from a newer upstream release:

1. Install that release into a scratch DSH profile.
2. If the Vazirmatn variant is wanted, apply the same substitution upstream documents for it (Vazirmatn v33.003, weights 400/500/700, renamed to the role filenames) and keep `fonts/VAZIRMATN.md` + `fonts/OFL-Vazirmatn.txt` accurate.
3. Copy the package files over this repository's payload files — nothing outside the workspace of your own machine should ever be edited in place; copy **from** the profile, never modify it.
4. Bump nothing in `package.json`'s name. If the version changed upstream, update `version` and the `v<version>` references in docs in the same commit.
5. Run `node scripts/verify.mjs` and the syntax checks; both must pass.

## Changing the fonts

- Font files come from the upstream Vazirmatn release, unmodified, renamed only. No subsetting, no re-encoding, no derived weights — the OFL and the identical-hash invariant both depend on it.
- A different font family is a different variant: it needs its license text in `fonts/`, an entry in [NOTICE.md](NOTICE.md), and updates to `fonts/VAZIRMATN.md`, the README font table, and `scripts/verify.mjs` expectations in the same change.

## Changing documentation

- **English only.** No prose in any other language goes into tracked files. (The Arabic strings inside `locales/ar.json` are payload data, not documentation. The upstream repository is the only place the old package name legitimately appears, as a link.)
- Symptom-first for troubleshooting, task-first for install: each page states what it changes and how to undo it.
- If you change installer behavior, update `docs/INSTALL.md` and the README parameter tables in the same commit.

## What will be asked of your PR

- `node scripts/verify.mjs` passes, and `node --check` passes on every touched JS/MJS file.
- PowerShell scripts parse cleanly and survive a `-DryRun` run documented in the PR.
- Docs updated in the same commit as any behavior change.
- No payload file changed without saying where it came from (upstream version or distribution).

## Things that will be declined

- Renaming the package or the font route without changing patch row, route, docs and verify script together — and a reason.
- Hand-edits to `index.js`, `lib/client.js`, or `locales/ar.json` that belong upstream.
- Font files without license texts, or derived/subsetted fonts.
- Documentation in any language other than English.
- Changes that write outside the target profile (registry keys, startup locations, global npm installs).
