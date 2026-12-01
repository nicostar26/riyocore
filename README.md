# Riyocore

Riyocore is a responsive creative software studio site built with Vue 3 and Vite. It includes dedicated Websites, Apps, and Branding portfolio pages.

## Run locally

Use Node.js 20.19 or newer, or Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To make and check a production build, run `npm run build` and then `npm run preview`. The production build is written to `dist/`.

## Edit the site

- `src/main.js` creates and mounts the Vue app.
- `src/App.vue` selects the homepage, About page, or portfolio page based on the current path.
- `src/pages/HomePage.vue` contains the homepage sections and featured portfolio cards.
- `src/pages/PortfolioPage.vue` renders the Websites, Apps, and Branding pages from a shared component.
- `src/pages/AboutPage.vue` contains Nicole’s full About page.
- `src/components/` contains reusable page elements and cards.
- `src/assets/` contains shared design styles, the Riyocore logo, and artwork.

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

Commit the source and the included `package-lock.json`. The ignore file keeps dependencies and generated build files out of Git. The site is configured for hosting at a domain root, with `/websites/`, `/apps/`, and `/branding/` handled by the single page app.
