# Zettui Docs

Independent documentation site for [Zettui](https://github.com/shubhamdutta26/zettui), built with Astro and Starlight.

## Development

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The local site uses `/zettui-docs/` to match the planned GitHub Pages deployment. Native Starlight search, navigation, and light/dark/auto settings are retained.

Documentation lives in `src/content/docs/`. Shared theme tokens are in `src/styles/zettui.css`; the homepage component is in `src/components/Home.astro`.

## Status

Phase 2: homepage, theme and navigation scaffold. Guide pages are clearly labeled as drafts pending documentation migration. The terminal illustration is not a screenshot. GitHub Pages deployment is planned, not configured yet.
