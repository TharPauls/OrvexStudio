ORVEX STUDIO WEBSITE — QUICK START

Files:
- index.html: homepage
- style.css: black/red/silver design
- config.js: app version, APK download URL, release notes, contact email
- script.js: loads settings into the homepage
- privacy.html: placeholder only; complete it before public release

IMPORTANT:
1. The APK download button is intentionally inactive until a real HTTPS APK URL is added.
2. Upload the APK to a public hosting location you control, then paste its direct HTTPS download URL into config.js as apkUrl.
3. Update version, releaseDate, updateTitle and updateNotes in config.js for each release.
4. The privacy page is NOT a finished policy. Replace its text with an accurate policy before publishing.

PUBLISH WITH GITHUB PAGES:
1. Create/sign in to GitHub.
2. Create a public repository named orvexstudio.github.io (if available).
3. Upload all files in this folder to the repository root.
4. In repository Settings > Pages, select Deploy from a branch, choose main and /(root), then Save.
5. Your site address will be https://YOUR-GITHUB-USERNAME.github.io/
6. Add that real URL to InMobi's Website field after the site is published.

Do not put private keys, passwords, Firebase service credentials, or account secrets in these files.
