# Dr Romit Seth — Personal Academic Website

A simple, static personal website for GitHub Pages: profile, bio, research
interests, all 35 publications (searchable and filterable), experience,
education, skills, editorial service, talks, awards, a downloadable CV, and
links to LinkedIn, ORCID, Google Scholar, Scopus, Web of Science, GitHub,
ResearchGate, PHHI, Frontiers Loop, Academia.edu, X, Facebook, YouTube,
and email (Gmail and Yahoo as permanent addresses, plus the current
NC State institutional email).

There is **no build step** and no external dependencies — just plain HTML,
CSS, and JavaScript. Once published, the site will be live at:

**https://romitseth18.github.io/**

> **Note on the CV PDF:** `Romit_Seth_CV.pdf` is your CV exactly as supplied,
> so it contains whatever contact details are printed on the CV itself. If you
> would rather not publish any of those, replace it with a redacted copy
> (same filename) before uploading.

## Files

| File | What it is |
|---|---|
| `index.html` | The page structure and rendering code. You normally never need to edit this. |
| `data.js` | **All editable content** — profile, bio, links, publications, accent colour, and the auto-sync controls. Edit this file to customize the site. |
| `publications-auto.json` | Publications fetched automatically from ORCID/OpenAlex. **Generated file — don't edit by hand** (see "Automatic publication updates" below). |
| `scripts/update_publications.py` | The script that refreshes `publications-auto.json` from ORCID/OpenAlex. |
| `.github/workflows/update-publications.yml` | The weekly GitHub Action that runs the script automatically. |
| `styles.css` | Design (layout, colours, dark mode, print styles). |
| `Romit_Seth_CV.pdf` | Your CV, linked by the "Download CV" button. |
| `profile.jpg` | Your profile photo. |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is. Keep it. |
| `README.md` | This file. |

## How to publish (one-time setup, ~5 minutes)

1. Sign in to GitHub as **romitseth18**.
2. Click **New repository** (the **+** menu, top right → *New repository*).
3. Name it **exactly** `romitseth18.github.io` — this exact name is what makes
   it your personal GitHub Pages site. Set it to **Public**. Do **not** tick
   "Add a README file" (you will upload one). Click **Create repository**.
4. On the empty repository page, click **uploading an existing file**
   (or **Add file → Upload files**).
5. Drag in **all the files and folders from this folder** (`index.html`,
   `data.js`, `styles.css`, `publications-auto.json`, `Romit_Seth_CV.pdf`,
   `profile.jpg`, `.nojekyll`, `README.md`, plus the `scripts` and
   `.github` folders) — the files themselves, not the outer folder or the
   zip. The `.github` folder is what makes publication updates automatic,
   so make sure it uploads too: if your computer hides folders starting
   with a dot, you can instead create the file manually in the repository
   (**Add file → Create new file**, name it
   `.github/workflows/update-publications.yml`, and paste in its contents).
   If `.nojekyll` is hidden, the site works without it, but include it if
   you can.
6. Click **Commit changes**.
7. Go to the repository's **Settings → Pages**. Under *Build and deployment*,
   set **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**,
   then **Save**. (For a `username.github.io` repository this is usually
   already set.)
8. Wait a minute or two, then visit **https://romitseth18.github.io/**.
   Your site should be live. The first publish can occasionally take a few
   minutes; if you see a 404, wait and refresh.

That link — `https://romitseth18.github.io/` — is the one to put on your CV,
email signature, LinkedIn, and applications. There is no domain fee.

## How to customize

Almost everything lives in **`data.js`**. You can edit it right on GitHub:
open the file in your repository, click the **pencil icon**, make your
change, and click **Commit changes**. The site updates automatically within
a minute or two (hard-refresh with Ctrl/Cmd+Shift+R if you don't see it).

Inside `data.js` you can change:

- **Name, title, affiliation, location, tagline** — the `name`, `title`,
  `affiliation`, `location`, and `tagline` lines near the top.
- **Bio** — the paragraphs in the `bio: [ ... ]` list. Add or remove
  paragraphs by copying/deleting a quoted line.
- **Research interests** — the `researchInterests` list.
- **Links** — the `links` list. Each link is one line:
  `{ label: "LinkedIn", url: "https://..." },`
  Copy a line to add a link, delete a line to remove one, and reorder lines
  to change the order they appear in.
- **Publications** — the `publications` list is your hand-curated baseline.
  Copy a whole
  `{ authors: ..., year: ..., title: ..., journal: ..., link: ..., featured: ... }`
  block to add a paper yourself. Set `featured: true` to pin a paper as
  "Selected" at the top of the list; `link` is the DOI/publisher URL
  (leave it as `""` if there isn't one). New papers also arrive
  automatically from ORCID — see the next section.
- **Experience, education, skills, editorial service, talks, awards** —
  each has its own clearly labelled list in the same format.
- **Accent colour** — change `accentColor: "#5b2a86"` to any hex colour,
  e.g. `"#1b6b4a"` (green), `"#14507a"` (blue), `"#8a3324"` (brick).

Editing rules of thumb: keep the quotes around text, keep the comma at the
end of each line, and if the page ever goes blank after an edit, you have
probably deleted a quote or comma — use the repository's commit history to
undo, or ask Muse to fix `data.js`.

### Replacing your CV or photo

- **CV:** upload a new PDF named exactly `Romit_Seth_CV.pdf`
  (**Add file → Upload files**, then commit). GitHub will replace the old one,
  and the Download CV button will serve the new file.
- **Photo:** upload a new image named exactly `profile.jpg` the same way.
  A square photo of at least 400×400 pixels looks best. If the photo file is
  ever missing, the site falls back to an "RS" initials circle.

## Automatic publication updates

When a new paper of yours is published, the website can add it by itself —
you don't have to edit anything, though you always can.

**How it works**

1. Once a week (Mondays, 06:00 UTC), a GitHub Action in your repository
   (`.github/workflows/update-publications.yml`) runs
   `scripts/update_publications.py`.
2. The script checks your **ORCID** record
   ([0000-0003-3472-1394](https://orcid.org/0000-0003-3472-1394), the main
   source) and **OpenAlex** (a backup source) for journal articles and
   book chapters. Conference posters, presentations and theses are ignored.
3. If it finds anything new, it updates `publications-auto.json` and
   commits it; GitHub Pages then republishes the site automatically.
   If nothing changed, it does nothing — no empty commits.
4. The page merges that file with your manual list in `data.js`.
   **Your manual entries always win and are never overwritten or removed.**
   Auto-sync only *adds* papers that aren't already in your list
   (matched by DOI and title, so duplicates and correction records are
   skipped). Auto-added papers get a small "via ORCID" badge, plus "New"
   in their first two years, and the publication count updates itself.

**What you need to do**

- Keep your ORCID record up to date. The easiest way: in your ORCID
  account settings, turn on **auto-update from Crossref and DataCite**, so
  new papers with DOIs are added to ORCID automatically when published.
  You can also add a work to ORCID manually — the website will pick it up
  at the next weekly check.
- This only starts working once the repository is published on GitHub
  (above) with the `.github` folder included and Actions enabled
  (repository **Settings → Actions → General → Allow all actions**;
  usually on by default). To test it immediately, open the repository's
  **Actions** tab, choose **Update publications from ORCID**, and click
  **Run workflow**.
- Note: GitHub can switch off scheduled workflows in a public repository
  after 60 days without repository activity. If updates ever seem to
  stop, open the **Actions** tab and re-enable the workflow (or run it
  manually) — your existing publications are unaffected either way.

**Running it manually**

- On GitHub: **Actions** tab → **Update publications from ORCID** →
  **Run workflow**.
- On your own computer: `python3 scripts/update_publications.py`
  (plain Python 3, nothing to install), then commit the changed
  `publications-auto.json`.

**Controlling it (in `data.js`, the `autoSync` block)**

- **Turn it off:** set `enabled: false` — only your manual list will show.
- **Hide a paper** the sync added: add its DOI or exact title to
  `hideTitles`, e.g. `hideTitles: ["10.1234/example.doi"]`.
- **Fix a field** of an auto-added paper (journal name, year, mark it
  Selected, …): add an entry to `overrides`, keyed by DOI, e.g.
  `overrides: { "10.1234/example.doi": { journal: "Correct Journal", featured: true } }`.
- **Make a paper fully yours:** copy it into the manual `publications`
  list in `data.js`. The auto copy will then be recognised as a duplicate
  and skipped, and your version is the one that shows.

**Why not Google Scholar?**

Google Scholar has no official public API, and scraping it is unreliable
and against Google's terms, so the site does not sync from Scholar
directly — it links to your
[Google Scholar profile](https://scholar.google.com/citations?user=We7W9EgAAAAJ&hl=en)
instead. In practice this doesn't matter: Scholar indexes the same
published papers, and with ORCID auto-update switched on, new papers reach
ORCID (and therefore this website) without you doing anything.

## Custom domain (optional, later)

If you later buy a domain such as `romitseth.com`, you can attach it in
**Settings → Pages → Custom domain** and add the DNS records GitHub shows
you. The `romitseth18.github.io` address keeps working and redirects to it.
This is entirely optional — the free address above works on its own.

## Good to know

- The site has a light/dark toggle (top right); visitors' choice is
  remembered in their browser.
- Publications can be searched by keyword and filtered by year, and each has
  a "Copy citation" button.
- Everything is static files in your own GitHub account — you own it, you can
  edit or delete it at any time, and there is nothing to pay for hosting.
