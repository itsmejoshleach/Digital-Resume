# Josh Leach - Digital Resume

A responsive digital resume built with plain HTML, CSS and JavaScript. No frameworks or build step.

## Features

- Tabs for CV, Qualifications, Projects and Gallery (the tab is kept in the URL, e.g. `#projects`)
- Dark/light theme toggle, remembered between visits
- "Download PDF" button using the browser's Save as PDF with a print stylesheet that prints only the CV
- Projects cards generated from a list in `script.js`
- Responsive gallery grid and downloadable certificates
- Hover/focus tooltips for extra context

## Project structure

```
Digital-Resume/
├─ index.html       # Page content for all tabs
├─ style.css        # Themes, layout, print styles
├─ script.js        # Tabs, theme toggle, print button, projects list
├─ gallery/         # Photos shown in the Gallery tab
├─ certificates/    # PDFs linked from the Qualifications tab
├─ quals_todo.csv   # Qualifications still to find or complete
└─ README.md
```

## Usage

Open `index.html` in a browser, or host the repo with GitHub Pages
(Settings -> Pages -> Deploy from branch -> `main` / root).

## Editing

- **Jobs, skills, education:** edit the matching section in `index.html`.
- **Certificates:** add the PDF to `certificates/`, then copy an existing `<li>` in the Qualifications tab.
- **Gallery:** add the image to `gallery/` and add an `<img>` to the Gallery tab. File names are
  case-sensitive on GitHub Pages, so match them exactly.
- **Projects:** add an entry to the `projects` array at the top of `script.js`.
- **Colours:** change the CSS variables at the top of `style.css`.

## License

See the LICENSE file.