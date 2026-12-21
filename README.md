# StillBreak store prototype

Static site: index.html plus img/ and video/. No build step. Deployed on Vercel from this repo (every push to main redeploys).

Media files the page expects:
- img/: metal-1.jpg metal-2.jpg metal-3.jpg metal-4.jpg goma-2.jpg goma-4.jpg poster-main-es.jpg poster-main-en.jpg poster-timer-es.jpg poster-timer-en.jpg
- video/: main-es.mp4 main-en.mp4 timer-es.mp4 timer-en.mp4

Note: the pre-launch sign-up form and #admin page use the Claude artifact database, which does not exist on Vercel. They need a real backend before launch.
