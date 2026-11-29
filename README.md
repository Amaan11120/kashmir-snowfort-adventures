# Kashmir Snowfort Adventures
Static site, no build step. Open `index.html` through any web server.

## Run on a phone (Termux)
    pkg install python
    python -m http.server 8080     # open http://localhost:8080

## Edit content
- Text and sections: `index.html`
- Destinations, adventures, gallery images and alt text: top of `js/main.js` (`D`, `A`, `K`, `AL`, `G`)
- Contact details: search `7006337494` in `index.html` and `js/main.js`
- Replace an image: overwrite the file in `assets/` with the same name (WebP)
- Colours: variables at top of `css/style.css`

## Deploy (GitHub Pages)
Settings > Pages > Deploy from branch `main`, folder `/ (root)`. Private repos need a paid plan for Pages.
After deploy, add an absolute `og:image` URL in `index.html` so link previews show a picture.

## Notes
- The inquiry form opens WhatsApp with a prefilled message. Nothing is sent to a server.
- No prices, reviews or statistics are shown. Add only real ones.
- Bump `V` in `sw.js` after changing files so phones refresh the offline cache.
- Credits and facts to verify: `ASSETS.md`
