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

## Documentation source

Content targets Zettui v0.8.1, source revision `b6d5bc758620574ecc0a27b21b788879b110387b` ([source](https://github.com/shubhamdutta26/zettui/tree/b6d5bc758620574ecc0a27b21b788879b110387b)). Source documentation was adapted for web navigation; release and validation checklists are linked to the matching source revision. Keep the version and links in sync when updating content.

## Status

Phase 4: five hands-on tutorials and an interface gallery are available. The homepage and light/dark/auto themes are retained. Run `bash examples/demo-vault.sh` to create an isolated practice vault. See [SCREENSHOTS.md](SCREENSHOTS.md) to add genuine captures; the homepage illustration remains until real images are supplied. GitHub Pages deployment is planned, not configured yet.
