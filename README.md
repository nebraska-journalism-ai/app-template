# APP NAME

What the app shows and who it is for, in one sentence.

**Live app:** https://nebraska-journalism-ai.github.io/APP-NAME/
**Data:** [DATA-REPO](https://github.com/nebraska-journalism-ai/DATA-REPO)

## Starting a new app from this template

1. Use this template, and name the repo for what a reader does with it (`county-health-care`).
2. Set `DATA_REPO` in `.github/workflows/refresh-data.yml`, then run the workflow once from the Actions tab.
3. Set `COLUMNS` and `FILTERS` in `app.js`, and the title, lede and About text in `index.html`.
4. Settings, Pages: deploy from the `main` branch.
5. Add the topic `app`, and add the app to the catalog in the organization's `.github` repo.

The look is the Workshop's own and deliberately plain: one typeface (Public Sans), black on white, hairline rules and one muted blue for bars and links, with a dark mode. The Workshop's name leads; the College of Journalism and Mass Communications is named as a partner in the footer. Keep text accessible (contrast, labels, keyboard use) when you change it.

No build step: serve the folder with `python3 -m http.server` to test.
