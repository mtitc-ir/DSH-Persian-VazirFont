# Vazirmatn override

The woff2 files in these role folders are **Vazirmatn v33.003**
(weights 400/500/700), copied unmodified from the upstream release and renamed
to the filenames dsh-arabic's font loader expects. The same face serves all
three roles: interface, reading text and headings.

- Upstream: https://github.com/rastikerdar/vazirmatn
- License: SIL Open Font License 1.1 (see OFL-Vazirmatn.txt)
- Installed by: dsh-arabic-vazirmatn

To restore the original thmanyah cuts run:

    install.ps1 -Restore

Updating or reinstalling the dsh-arabic package restores its own fonts; re-run
the installer afterwards.
