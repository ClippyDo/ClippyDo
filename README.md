# ClippyDo Website (GitHub Pages)

This repository contains the static product page for **ClippyDo** (closed-source app).

## Quick setup

1. Create a repository named exactly:

   **`<your-github-username-or-org>.github.io`**

2. Upload the contents of this folder to the repository (or push via git).
3. In GitHub: **Settings → Pages** (if needed) and set:
   - Source: `Deploy from a branch`
   - Branch: `main` (or `master`) / root

Your site will be available at: `https://<your-github-username-or-org>.github.io/`

## Wire up the buttons

Edit: `assets/js/main.js`

Replace the placeholders:

- `downloadUrl` → your installer, Store link, or GitHub Releases page
- `issuesUrl` → your bug report issue form URL
- `featureUrl` → your feature request issue form URL (can be same as issuesUrl)
- `docsUrl` → optional docs link
- `versionText` → e.g. "v0.1.0" or "Preview"

## Add screenshots / GIFs

Put images in `assets/img/` and update `index.html` where needed.
The current hero image is a placeholder screenshot you provided.

## Notes

- The website repo is public by design (GitHub Pages).
- Your closed-source application code can live in a separate private repository.
