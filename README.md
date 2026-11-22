# Riyocore

Riyocore is a responsive creative software studio site built with Vue 3 and Vite. The three featured projects are clearly labeled concepts.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To make and check a production build, run `npm run build` and then `npm run preview`. The production build is written to `dist/`.

## Edit the site

- `src/App.vue` contains the page sections, navigation, and contact links.
- `src/projects.js` contains the featured portfolio entries.
- `src/assets/` contains the stylesheet, Riyocore logo, and mockup artwork.
- `src/components/HeroWaves.vue` draws the decorative hero waves.

The contact buttons use an email link and open the visitor’s email app.

## Upload to GitHub

Create an empty GitHub repository, then run these commands from this folder. Substitute the HTTPS URL of your repository for the placeholder.

```sh
git init -b main
git add .
git commit -m "Add Riyocore Vue site"
git remote add origin <your-repository-url>
git push -u origin main
```

Commit the source and the included `package-lock.json`. The ignore file keeps dependencies and generated build files out of Git. Vite uses relative asset paths so the production build can be served from a repository subdirectory, including on GitHub Pages.
