# Obsidian Fox Studios — Official Links

A zero-dependency static link page for Obsidian Fox Studios
(YouTube, Instagram, TikTok, Patreon). No build step, no package.json,
no GitHub Actions workflows, and no Actions secrets are needed.

## Files

- `index.html` — page structure
- `styles.css` — styling
- `config.js` — public site content (name, handle, socials, featured episode, links, what's-new, all 9 repos)
- `tests/validate_catalog.py` — checks the page, JSON catalog and repo list agree
- `script.js` — renders `config.js` into the page

## Editing content

Edit `config.js` only: studio name, handle, tagline, social links,
the featured episode, and the link list. Keep values as plain text and
use full `https://` URLs.

> `config.js` is served publicly to every visitor. Never put API keys,
> tokens, or passwords in it (or anywhere else in this repo). Local
> secrets belong in a `.env` file, which `.gitignore` now excludes.

## Running / deploying

Open `index.html` in a browser, or serve the folder with any static
host (e.g. GitHub Pages: Settings → Pages → deploy from `main`, root).

## In This Town engines

Free "In this town..." Roblox-style video engines we have checked are
catalogued in [`engines/README.md`](engines/README.md), with a
machine-readable registry in [`engines/engines.json`](engines/engines.json).
This is a registry only — third-party code and assets are not copied into
this repo; each entry links to its upstream repo with licence, output,
cost and test status.

## Studio catalog

The page lists all 9 studio repos and what each generates — including
the new ~31s short mode (`hindi_short`/`english_short`) and
**movies-view-** Bollywood scene reels. Edit the `repos` / `whatsNew`
arrays in `config.js`; keep `engines/engines.json` (`studio_repos`) in
sync and run `python3 tests/validate_catalog.py`.
