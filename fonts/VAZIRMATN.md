# Vazirmatn override

The woff2 files in these role folders are **Vazirmatn v33.003**
(weights 400/500/700), copied unmodified from the upstream release and renamed
to the filenames dsh-persian-vazirfont's font loader expects. The same face serves all
three roles: interface, reading text and headings.

- Upstream: https://github.com/rastikerdar/vazirmatn
- License: SIL Open Font License 1.1 (see OFL-Vazirmatn.txt)
- Installed by: DSH-Persian-VazirFont (this bundle, package `dsh-persian-vazirfont`)

To restore the original thmanyah cuts, install the upstream npm package
(`dsh-arabic@0.4.6`) into the profile instead of this bundle. Conversely, updating
or reinstalling the upstream package restores its own thmanyah fonts over this
substitution; re-run this bundle's installer (`install.ps1`) afterwards to get
Vazirmatn back.
