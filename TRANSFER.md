# Transfer guide — DSH-Persian-VazirFont

This bundle is published on GitHub:

**https://github.com/mtitc-ir/DSH-Persian-VazirFont**

## Get it on the target machine

```powershell
git clone https://github.com/mtitc-ir/DSH-Persian-VazirFont.git
```

## Install in the target Harness

**UI method (recommended):**

1. Open the Harness → **Settings → Plugins → Add plugin**
2. Select the cloned directory (the folder containing `package.json` and `cordis.patch.yml`)
3. Enable the `dsh-arabic` bundle
4. Restart the Harness once

**Terminal method:**

```powershell
dsh plugin --profile <profile-name> add link:<absolute-path-to-this-folder>
```

## Notes

- No build step and no `npm install` are required; the packaged JavaScript installs as-is.
- Requirements: DeepSeek Harness `>= 0.2.0`, Node.js `>= 20`.
- The package name intentionally stays `dsh-arabic`: the font route
  (`/dsh-arabic/fonts/…`) and the bundle patch row depend on it. The repository
  folder name is only for transfer.
- Vazirmatn license: SIL Open Font License 1.1 — see `fonts/OFL-Vazirmatn.txt`.
- Full manual (verification, customization, troubleshooting, licenses): `README.md`.
