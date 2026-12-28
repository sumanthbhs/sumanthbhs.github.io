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

### Adding lecture files

Each course has a drop folder, `assets/courses/<course id>/` (for example
`assets/courses/machine-learning-1/`). Upload a file there named `L03_notes.pdf`,
`L03_slides.pdf`, `L03_homework.pdf` or `L03_notebook.ipynb` and the course page lists it under
lecture 3 by itself; a notebook also gets an Open in Colab button. Any other file name is listed
under "Other files". The folder's README has the full naming rule.

### Topics, homework and weekly coverage

Open the course file in `_teachings/` and follow the commented examples:

- `lectures:` gives a lecture a topic, a date or a list of homework problems (`n` is the lecture
  number; maths goes between `$` signs).
- `start:` is the Monday of week 1; `weeks:` holds the planned topic and, filled in at the end of
  each week, what was covered.

A section with nothing in it doesn't appear on the page. A new course page needs a file in
`_teachings/` (copy an existing one), an entry with the same `id` in `_data/teaching.yml`, and a
folder `assets/courses/<id>/`.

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
