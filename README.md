# Srivalli Madi — Portfolio

A clean, minimal React (Vite) portfolio. No footer, single accent color, responsive.

## Pages
- **Home** — intro + photo placeholder
- **Skills** — HTML, CSS, React JS, DSA, Basic Python
- **Projects** — Art Gallery, Green Guard, Cybersecurity in DS, KC House Sales, Restaurant Webpage, Feedback Form
- **Contact** — form + contact details (placeholders, edit in `src/pages/Contact.jsx`)

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

This creates a `dist/` folder with the static site.

## Deploy to GitHub Pages

1. Push this project to your `srivalliportfolio` repo (replacing the old HTML files).
2. Add this script to `package.json` (already a `devDependency` needed: `gh-pages`):
   ```bash
   npm install --save-dev gh-pages
   ```
3. Add to `package.json` scripts:
   ```json
   "deploy": "vite build && gh-pages -d dist"
   ```
4. Run:
   ```bash
   npm run deploy
   ```
5. In your GitHub repo settings → Pages, set the source to the `gh-pages` branch.

## Things to personalize
- Replace the placeholder photo URL in `src/pages/Home.jsx` (search for `placehold.co`) with your own image — put it in the `public/` folder and reference it as `/your-photo.jpg`.
- Update the email/phone placeholders in `src/pages/Contact.jsx`.
- Edit project descriptions and tech tags in `src/pages/Projects.jsx` any time.
