# LOVE LESSONS — R Ann B & Wack 100

Static site (plain HTML/CSS/JS, no build step). All paths are relative, so it works from a GitHub Pages subpath such as `https://miezeer-tech.github.io/love-lessons/`.

## Preview locally
    python3 -m http.server 8000   # then open http://localhost:8000/

## Placeholders that need real content (search the code for `TODO`)
- Host photos: `assets/wack-100.jpg` is the real photo. R Ann B's is still a placeholder: replace `assets/r-ann-b.jpg` (4:5 portrait, ~1000x1250), referenced once in `index.html` (`#hosts`), then delete her `.ph-badge` span and update the `alt` text.
- Email signup: `#signup` is not connected to anything (see `js/main.js`). Connect an email service or switch to a mailto: link.
- Social links and contact email: footer, `index.html`.
- Watch / Listen sections (`#watch`, `#listen`): "Coming soon" until real links exist.
- Canonical / Open Graph URLs assume `https://miezeer-tech.github.io/love-lessons/`. Update if the address differs. Preview image: `assets/og-image.png`.

## Logo
Hand-built vector logo in `assets/logo/` (SVG, text converted to outlines; 2x PNGs included). Cinzel (LOVE, LESSONS, WITH), Pinyon Script (R Ann B), Kaushan Script (Lessons in the square version). Colors: gold #C9A24A to #E3C57A, red #BF1622, white #F6F1E7 on black.

## Credits
Fonts: Fraunces, Inter Tight and Cinzel (SIL Open Font License), subset and self-hosted in `assets/fonts/`.
