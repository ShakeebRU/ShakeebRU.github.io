# Shakeeb Raza Ullah — Portfolio

Personal site merging the Flutter and Embedded CVs. Dark layout inspired by [usamaali.vercel.app](https://usamaali.vercel.app/).

## Run locally

```bash
cd shakeeb-portfolio
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## GitHub Pages

Live site: https://shakeebru.github.io/

`username.github.io` sites publish from the **repo root**, so `npm run build` copies the production files there (`index.html`, `assets/`).

```bash
npm run build
git add index.html assets favicon.svg
git commit -m "Update site build"
git push
```

## Deploy to Vercel

```bash
npx vercel
```

Or import this folder in the Vercel dashboard.

## Edit content

All CV copy lives in `src/data.js` (Flutter + embedded projects, jobs, skills, contact).
