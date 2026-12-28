# sumanthbhs.github.io

Personal academic website of **Sumanth Bharadwaj H S**, built with
[Jekyll](https://jekyllrb.com/) and the [al-folio](https://github.com/alshedivat/al-folio) theme
and hosted on GitHub Pages.

**Live site:** https://sumanthbhs.github.io/

## Editing content

| What | File |
| --- | --- |
| Homepage bio & profile | `_pages/about.md` |
| Publications | `_bibliography/papers.bib` |
| CV (education / experience / skills) | `assets/json/resume.json` |
| Social links | `_data/socials.yml` |
| Site title, name, URL, theme options | `_config.yml` |
| News / announcements | `_news/` |
| Profile photo | `assets/img/prof_pic.jpg` |
| Teaching page: courses, handouts, resources, "this semester" | `_data/teaching.yml` |
| A course page (announcements, syllabus, weekly plan, lectures, formula sheets, practice sets, past papers, books) | `_teachings/<course>.md` |
| Handout PDFs | `assets/pdf/` |

### Adding a lecture

Open the course file in `_teachings/` (for example `_teachings/machine-learning-1.md`) and add an
item under `lectures:`, copying the commented example there. Only `topic` is required; `date`,
`notes`, `slides`, `notebook`, `practice`, `video` and `reading` are optional. The lecture count on
`/teaching/` updates itself. A new course page needs a file in `_teachings/` (copy an existing one)
and an entry with the same `id` in `_data/teaching.yml`.

## How it deploys

Pushing to the `main` branch triggers the **Deploy site** GitHub Action
(`.github/workflows/deploy.yml`), which builds the site and publishes it to the
`gh-pages` branch. GitHub Pages then serves `gh-pages` at the live URL.

## Run locally (optional)

```bash
bundle install
bundle exec jekyll serve
# open http://localhost:4000
```
