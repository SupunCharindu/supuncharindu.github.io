# Supun Fernando's portfolio

A portfolio site for websites, motion and art, built with React and Vite.
Live at https://supuncharindu.github.io. Every push to `main` puts it online
through GitHub Pages.

## Commands

- `npm install`: install the packages (first time only)
- `npm run dev`: run the site locally
- `npm run build`: build the site into `dist`
- `npm run lint`: check the code

There are no automated tests, so check changes in the browser.

## Where things are

- `src/content/`: data. `site.js` has the email, links, menu and photo. `projects.jsx` has the Web page, `gallery.jsx` the Motion page and "Art and motion" on the home page, `art.jsx` the Art page. An entry with `soon` is not finished: it gets a label and does not open.
- `src/pages/`: one file for each page
- `src/components/`: parts that pages share. `Viewer.jsx` shows one piece large. `MotionPictures.jsx` and `ArtPictures.jsx` have pictures made in code.
- `src/motion/`: animations
- `src/intro/`: the opening animation
- `src/index.css`: colours and fonts. `src/App.css`: layout.
- `public/`: images and videos. Drawings go in `public/art/`.

Each page has its own HTML file (`index.html`, `web/index.html`,
`motion/index.html`, `art/index.html`, `about/index.html`,
`case-study/index.html`, `404.html`). Its `data-page` picks the page in
`src/App.jsx`. A new page also goes in `vite.config.js`.

## Rules

1. Make small changes, one at a time. Tell me the plan before you edit.
2. Don't touch `src/intro` or `.github` unless I ask.
3. Use the colours in `src/index.css` and the fonts we already have.
4. Check phone size (390px) and desktop, and keep reduced motion working.
5. Run `npm run lint` and `npm run build` before you say it is done.
6. Never commit or push without asking me.
7. The repo is public. Never add passwords, keys or private information.
8. I am learning. After each change, explain in simple words what you changed and why.
9. Reply in simple Sinhala. Keep code and comments in English.
