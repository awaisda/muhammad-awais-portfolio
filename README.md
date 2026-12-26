# Awais Niaz Portfolio

Live site: https://awaisda.github.io/muhammad-awais-portfolio/
Repo: https://github.com/awaisda/muhammad-awais-portfolio

Static one-page portfolio (night shade design approved by Awais, Dec 2026).
Public view for everyone; owner login edits content without code.

## Owner login / editing content

Editable content lives in `content/site.json` (name, hero title, hero line,
LinkedIn/GitHub/WhatsApp links). Saving in the CMS commits to `main` and
GitHub Pages redeploys automatically. No password or secret is stored in
this repo.

Two ready routes, pick one:

1. Decap CMS at `/admin/` (Decap Turbo backend, `admin/config.yml`).
   One-time step for Awais: sign up at Decap Turbo, install its GitHub App
   on ONLY this repo, create the site (branch `main`, config path
   `admin/config.yml`, admin URL
   https://awaisda.github.io/muhammad-awais-portfolio/admin/), then put the
   Site ID from the Turbo dashboard into `admin/config.yml`
   (`turbo_site_id`). After that, Login on the site opens the editor.
2. Pages CMS (`.pages.yml`): sign in with GitHub at app.pagescms.org,
   install its GitHub App on ONLY this repo, select repo + `main` branch,
   edit and save.

## Structure

- `index.html` - the site (design, animation, character buttons, moon quotes)
- `assets/` - portrait, logo, project demo videos/posters, project PDFs,
  research paper v24 PDF
- `content/site.json` - editable content
- `admin/` - Decap CMS editor
- `.pages.yml` - Pages CMS editor config

Admin account email: awaisniaz322@gmail.com. Login is with Jerry's own GitHub account (awaisda); there is no separate admin password.
