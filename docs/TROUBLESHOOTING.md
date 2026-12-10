# Troubleshooting

Symptom first. Each entry says what to check, in order.

- [Nothing appears](#nothing-appears)
- [The bundle is installed but the fonts did not change](#the-bundle-is-installed-but-the-fonts-did-not-change)
- [The bundle is not listed in Plugins](#the-bundle-is-not-listed-in-plugins)
- [Thmanyah fonts are back after an update](#thmanyah-fonts-are-back-after-an-update)
- [Mixed-direction text still looks broken](#mixed-direction-text-still-looks-broken)
- [The old version is still on screen](#the-old-version-is-still-on-screen)
- [The installer refuses the profile](#the-installer-refuses-the-profile)
- [Execution policy blocks the scripts](#execution-policy-blocks-the-scripts)
- [The profile manifest will not parse](#the-profile-manifest-will-not-parse)
- [Diagnostics to include in a report](#diagnostics-to-include-in-a-report)

## Nothing appears

The bundle is installed and linked but inert. In order:

1. **The activation entry is missing.** Linking a package into a profile does
   not activate it. `<profile>/package.json` must list `dsh-persian-vazirfont` in
   `dsh.profile.bundles`. The installer writes it; a hand install that skipped
   step 2 in [INSTALL.md](INSTALL.md#installing-by-hand) does not.
2. **The Web UI was not reloaded into the new module generation.** Reload with
   Ctrl+Shift+R; if the old UI is still on screen, restart DeepSeek Harness.
3. **The wrong profile was targeted.** `.\install.ps1 -DryRun` prints the
   resolved profile. The bundle appears only in the profile the running
   Harness instance uses.

## Both bundle names appear, or the old font route is still served

The profile was upgraded in place from the upstream bundle, so **both**
`dsh-arabic` and `dsh-persian-vazirfont` sit in its `dsh.profile.bundles`
list (and usually both in `dependencies`). Both copies load: styles inject
twice and `/dsh-arabic/fonts/v0.4.6/…` keeps answering next to the new route.
Re-running the installer migrates the profile automatically — it unregisters
and unlinks the legacy name in the same run. By hand:

```
node scripts/register.mjs <profileDir> dsh-arabic remove
dsh plugin --profile <name> remove dsh-arabic
```

Then restart DeepSeek Harness and reload with Ctrl+Shift+R.

## The bundle is installed but the fonts did not change

1. **A font chosen in Settings → General wins.** `--dsh-font-family-text`
   (Settings → General) takes precedence over the bundled fonts. Clear that
   field to get the bundled Vazirmatn faces.
2. **`DSH_PERSIAN_VAZIRFONT_FONTS` points somewhere empty.** That is the documented way to
   opt out of the bundled fonts entirely. Unset it (or point it at this bundle's
   `fonts/` directory) and restart the host process.
3. **Serverless composition.** Without a web server, the font route
   (`/dsh-persian-vazirfont/fonts/…`) answers 404 and the browser falls through to the
   app's own stack. That path is expected to look like "no font layer".

To tell which case you are in: in DevTools, check that `--dsh-persian-vazirfont-sans` is
defined and look at the Network panel for a 200 (or 404) on
`/dsh-persian-vazirfont/fonts/v1.0.0/…`.

## The bundle is not listed in Plugins

The directory handed to **Add plugin** (or `dsh plugin add`) is not this
package. Point it at this repository's root — the folder containing
`package.json`, `cordis.patch.yml`, and `index.js` — not a subdirectory.
`node scripts/verify.mjs` in the checkout confirms the payload is complete.

## Thmanyah fonts are back after an update

Installing or reinstalling `dsh-persian-vazirfont` from npm restores the upstream thmanyah
woff2 files — the npm package overwrites the linked contents with its own.
Re-register this repository afterwards:

```powershell
.\install.cmd        # in this checkout
```

## Mixed-direction text still looks broken

Direction is decided per block by word dominance, and the RTL layer works with
any UI language. Check that the block actually contains Arabic-script words:
a purely Latin sentence stays LTR by design. If the UI language is Arabic/Persian
but menus are still English, the bundle entry is missing — see
[Nothing appears](#nothing-appears).

## The old version is still on screen

The client half is fetched once per module generation. Reload with
**Ctrl+Shift+R**; if the old bundle persists, restart DeepSeek Harness so a new
generation is built. Updating through `.\update.cmd` relinks on purpose to force
that fresh generation.

## The installer refuses the profile

`no DSH profiles under …\.dsh\profiles` — start DeepSeek Harness once so the
profile exists, then re-run. `profile not found` — list the available profiles in
the error and pass one explicitly: `.\install.ps1 -Profile <name>`. An ambiguous
profile (more than one present, none named `desktop`/`web`, no `$env:DSH_PROFILE`)
fails loudly instead of guessing; that is deliberate.

## Execution policy blocks the scripts

Use the `.cmd` wrappers (`.\install.cmd`), which run PowerShell with
`-ExecutionPolicy Bypass` for that single invocation and do not change the
machine policy. Or sign the scripts. Do not change the machine-wide policy
to install a plugin.

## The profile manifest will not parse

A UTF-8 BOM on `<profile>/package.json` makes DSH reject the manifest. The
installer strips it automatically and says so. If you edited the manifest by
hand, remove the BOM (save as UTF-8 without BOM), and re-run the installer;
it keeps a timestamped `package.json.bak-<timestamp>` backup before every
manifest write.

## Diagnostics to include in a report

- Output of `.\install.ps1 -DryRun`
- `node scripts/verify.mjs` output from the checkout
- The profile's `dsh.profile.bundles` list and the `dsh-persian-vazirfont` entry under
  `dependencies` in its `package.json`
- Whether `--dsh-persian-vazirfont-sans` is defined in DevTools, and the status of the
  `/dsh-persian-vazirfont/fonts/v1.0.0/…` requests
- Whether a font is set in Settings → General, and the value of
  `DSH_PERSIAN_VAZIRFONT_FONTS`
