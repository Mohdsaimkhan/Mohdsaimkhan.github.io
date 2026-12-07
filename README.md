# mohdsaimkhan.github.io

Portfolio of Mohammad Saim Khan: three live AI projects, services for freelance clients, a CV and contact details.
Each project can be read in plain English or technically (the "Explain it" switch). Plain HTML, CSS and JavaScript with no framework or build step;
type is Atkinson Hyperlegible Next (body) and Bricolage Grotesque (headings and figures), self-hosted.

| File | What it is |
|---|---|
| `index.html` | the page |
| `cv/cv.html` | the CV source (A4, one page), rendered to `assets/Mohammad-Saim-Khan-CV.pdf` |
| `cv/og.html` | the social preview, rendered to `og.png` |
| `scripts/render.mjs` | re-renders the CV PDF and preview with your local Chrome (`npm install && npm run render`) |

**Run locally:** `npm run serve` then open http://localhost:4321.

**Update the CV:** edit `cv/cv.html`, then `npm run render`. The website text lives in `index.html`.

**Deploy (GitHub Pages, free):** create a public repository named exactly `mohdsaimkhan.github.io`, push this folder to `main`,
then Settings → Pages → Deploy from branch → `main` / root. The site appears at https://mohdsaimkhan.github.io.
