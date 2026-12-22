# StillBreak store prototype

Static site: index.html plus img/ and video/. No build step. Deployed on Vercel from this repo (every push to main redeploys).

Media files the page expects:
- img/: metal-1.jpg metal-2.jpg metal-3.jpg metal-4.jpg goma-2.jpg goma-4.jpg p07-metal.jpg p07-goma.jpg poster-main-es.jpg poster-main-en.jpg poster-timer-es.jpg poster-timer-en.jpg
- video/: main-es.mp4 main-en.mp4 timer-es.mp4 timer-en.mp4

Pre-launch sign-ups are saved to a Google Sheet by the Apps Script web app in google-apps-script/Code.gs. Paste its /exec URL into SHEET_URL in index.html. The sheet itself replaces the old #admin page (File > Download > CSV for an export).
