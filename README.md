# Musfiq Hasan — Portfolio

My personal site: selected projects, apps you can download, skills, education and contact details. Built with React and Vite, with plain CSS and no UI library.

## Run it locally

```bash
npm install
npm run dev
```

`npm run build` creates the production site in `dist/`, and `npm run preview` serves that build locally.

## Where to change things

| What | File |
|---|---|
| Projects, demo and GitHub links | `src/data/projects.js` |
| Downloadable apps | `src/data/apps.js` |
| Menu items | `src/data/navigation.js` |
| Skills, education, contact | `src/components/sections/` |
| Colors, fonts and layout | `src/styles/main.css` (theme values are at the top) |
| Images and CV | `public/assets/` |

`source-images/` holds full-quality originals. They are not part of the deployed site.

## Releasing an app

1. On GitHub, open the app's repository and create a release.
2. Attach the app file, for example `my-app.apk`. Keep the same file name in every release.
3. In `src/data/apps.js`, add a download with this link:
   `https://github.com/USER/REPO/releases/latest/download/my-app.apk`

The link always serves the newest release. The repository must be public for visitors to download from it.

## Deploying

- The site is hosted on Vercel. It handles its own routes, so `vercel.json` serves `index.html` for every path outside `/assets/`. Another host would need the same rule, or refreshing `/work` would show a 404.
- Link previews need the full site address. Vercel and Netlify provide it automatically; on other hosts, set `SITE_URL` when building.
