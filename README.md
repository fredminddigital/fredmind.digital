# Fredmind Digital

A responsive React + Vite + Tailwind CSS website organised into reusable components and ready for Vercel deployment.

## Project structure

```text
src/
├── components/
│   ├── forms/ContactForm.jsx
│   ├── layout/Header.jsx
│   ├── layout/Footer.jsx
│   └── ui/
├── data/siteData.js
├── hooks/useRevealAnimations.js
├── sections/
├── App.jsx
├── index.css
└── main.jsx
```

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push the folder to GitHub, GitLab, or Bitbucket.
2. Import the repository in Vercel.
3. Vercel will detect Vite automatically.
4. Build command: `npm run build`
5. Output directory: `dist`

You can also install the Vercel CLI and run:

```bash
npx vercel
```

The contact and newsletter forms currently demonstrate front-end submission only. Connect them to your preferred email, CRM, or serverless API before accepting live enquiries.
