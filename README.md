# Nicole Arvidsson • Personal website

A responsive single-page portfolio in plain HTML, CSS and JavaScript. The hero is a Canvas 2D ASCII character animation driven by scroll; it needs no server, API keys, npm dependencies or build step.

## Local development

From this folder:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Edit `index.html` for content, `signal.css` for layout/style, and `signal.js` for the ASCII lettering and animated yoga poses.

## GitHub Pages

The files in this folder are intended to live at the root of `nicoledyan/nicoledyan.github.io`. The site is static; in Settings > Pages, choose Deploy from a branch, then `main` and `/ (root)`. Once the Pages deployment succeeds, visit https://nicoledyan.github.io/.

The social preview URLs in index.html target that address; update them if you choose a different host or custom domain. This site contains only public-facing portfolio content; it has no secret configuration. The current NScript and Doom comparison is retained. If you choose a final lettering style, remove the comparison buttons and select that design in signal.js.

Fonts: the included license files cover the bundled fonts. ASCII name artwork uses the Doom and NScript patterns from the FIGlet / Patorjk ASCII art generator reference. Brag and Music Rabbit Hole visuals are the portfolio project screenshots.
