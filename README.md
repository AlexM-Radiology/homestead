# Homestead

A responsive site presenting a community-focused vision across health, agriculture, and technology.

## Pages

- `/` — Homepage and overview of the three pillars
- `/medical` — Medical pillar
- `/agriculture` — Agricultural pillar
- `/technology` — Technology pillar

## Source structure

- `src/App.css` — Shared app and reusable layout styles
- `src/pages/` — Each page component and its matching page stylesheet
- `src/components/` — Shared site header, footer, and brand mark
- Each page in `src/pages/` owns its page-specific content and layout.

## Development

Install dependencies and start the Vite development server:

```sh
npm install
npm run dev
```

Run the production build and lint checks:

```sh
npm run build
npm run lint
```

## Vercel deployment

The root `vercel.json` rewrites page requests to the app entry point so React
Router pages continue to work when opened directly or refreshed on a custom
domain. Deploy the project root to Vercel with the default Vite build settings.
