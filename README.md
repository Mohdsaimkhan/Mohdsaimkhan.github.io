# mohdsaimkhan.github.io

Portfolio of Mohammad Saim Khan, built as a gallery wall: each project hangs as a framed screenshot beside a museum-style label
(medium = stack, dimensions = measured numbers). Plain HTML, CSS and about 30 lines of JS, with no framework, trackers or cookies.

| File | What it is |
|---|---|
| `index.html` | the page |
| `cv/cv.html` | the CV source (A4, one page), rendered to `assets/Mohammad-Saim-Khan-CV.pdf` |
| `cv/og.html` | the social preview, rendered to `og.png` |
| `scripts/render.mjs` | re-renders the CV PDF and preview with your local Chrome (`npm install && npm run render`) |
| `scripts/loss_chart.py` | redraws Pocket-SQL's loss chart from its training log |

**Run locally:** `npm run serve` then open http://localhost:4321.

**Update the CV:** edit `cv/cv.html`, then `npm run render`. The website text lives in `index.html`.

**Deploy (GitHub Pages, free):** create a public repository named exactly `mohdsaimkhan.github.io`, push this folder to `main`,
then Settings → Pages → Deploy from branch → `main` / root. The site appears at https://mohdsaimkhan.github.io.
