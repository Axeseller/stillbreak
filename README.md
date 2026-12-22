# StillBreak store

Static site, deployed on Vercel from this repo (every push to main redeploys). Spanish pages are at the root, English ones under /en/.

**Don't edit the index.html files, sitemap.xml or robots.txt by hand.** They are written from src/ and committed. After a change, run `node tools/build.mjs` (Node only, nothing to install) and commit the result.

- src/*.html: page sections, with both languages side by side
- src/guides.mjs: the guide articles. `[[text]]` marks a fact still to confirm; it shows highlighted on the page and the build lists it
- tools/build.mjs: addresses, prices, specs, titles and descriptions
- assets/site.css and assets/site.js: styles and behaviour, edited directly. site.js holds the prices used for the total

Media files the page expects:
- img/: metal-1.jpg metal-2.jpg metal-3.jpg metal-4.jpg goma-2.jpg goma-4.jpg p07-metal.jpg p07-goma.jpg poster-main-es.jpg poster-main-en.jpg poster-timer-es.jpg poster-timer-en.jpg
- video/: main-es.mp4 main-en.mp4 timer-es.mp4 timer-en.mp4

Pre-launch sign-ups are saved to a Google Sheet by the Apps Script web app in google-apps-script/Code.gs. Paste its /exec URL into SHEET_URL in assets/site.js. The sheet itself replaces the old #admin page (File > Download > CSV for an export).
