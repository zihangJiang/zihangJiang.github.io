# Zihang Jiang

Source for [zihangjiang.github.io](https://zihangjiang.github.io/). The website uses Jekyll, plain CSS and a small JavaScript file for search, responsive navigation and theme selection. The complete publication list is present in the generated HTML even when JavaScript is disabled.

## Editing the site

| Content | File |
| --- | --- |
| Biography and selected projects | `_pages/about.md` |
| Research papers, code and project links | `_data/research.yml` |
| Homepage news and courses | `_data/career.yml` |
| Patent families | `_data/patents.yml` |
| Profile photo, contact information and social links | `_config.yml` and `images/profile.png` |
| Navigation | `_data/navigation.yml` |
| Appearance and interactions | `assets/css/scholar.css` and `assets/js/scholar.js` |

Add papers in descending year order. Keep the same `id` when a preprint is published. Set `url` to the paper or DOI, with `code`, `project` and `role` when available. Author highlighting uses the spelling “Zihang Jiang”. Existing articles in `_publications/` retain their permanent addresses and link to the corresponding record through `work_id`.

To feature a paper on the homepage, put its ID and a short summary under `featured` in `_pages/about.md`. Add a 360 × 212 SVG to `images/` with the same ID. The title and links come from the research list.

Add the newest update first under `news` in `_data/career.yml`. Use a quoted `YYYY-MM` value for `month` and a single Markdown paragraph for `text`. For Area Chair announcements, use the month you accepted the invitation and keep the conference year in the event name.

Each invention has one entry, ordered by its Chinese publication date. Keep related US documents on the same record. The site displays only the Chinese publication date.

Keep personal résumé files and LaTeX project archives outside this public repository.

## Local preview

Run these commands with Ruby and Bundler installed.

```sh
bundle install
bundle exec jekyll serve --safe
```

Open [localhost:4000](http://localhost:4000). Restart the server after editing `_config.yml`. Run `bundle exec jekyll build --safe` to check the static output in `_site/`.

## Credits

The original site was based on [Academic Pages](https://github.com/academicpages/academicpages.github.io), derived from Michael Rose’s [Minimal Mistakes](https://mmistakes.github.io/minimal-mistakes/). The original template license is retained in [LICENSE](LICENSE).
