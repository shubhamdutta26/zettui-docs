# Capturing Zettui v0.8.1

Real captures are not included in the Phase 4 patch: the supplied archive contains no screenshots and the build environment has no Rust toolchain. This guide makes the capture process reproducible without exposing personal notes or statistics.

## Prepare

1. Check `zettui --version` reports `0.8.1` (use the release binary or a local source build).
2. Run `bash examples/demo-vault.sh` from the documentation repository. Copy its printed command. It isolates configuration and statistics from your real workspace.
3. Use a terminal around 120 columns × 32 rows, a monospaced font with Unicode border support, and an uncluttered background. Use the same size for all captures.
4. Use your desktop screenshot tool to capture the terminal window or its content area. Save lossless PNG files in `src/assets/screenshots/`. Do not include personal filenames, prompts or other windows.

## Capture checklist

| Filename | Screen / action |
| --- | --- |
| `workspace-dark.png` | Open Ideas.md, show Files and Outline if hidden (F2/F4). Everforest theme. |
| `workspace-light.png` | Same layout using `--theme catppuccin-latte` instead of `--theme everforest`. |
| `buffers.png` | Open Welcome.md, `:hide`, open Ideas.md, then F5. |
| `wiki-links.png` | In Insert mode type `[[` and filter to Ideas (from Welcome.md). |
| `search.png` | Ctrl+F, type `hypothesis`. |
| `commands.png` | F8 in Normal mode, search `zen`. |
| `zen.png` | Ideas.md in Normal mode, Space z then Space 2. |
| `metadata.png` | Research/Reading.md, Normal mode, F11. |
| `citations.png` | Ctrl+P in editor, query Example2026. |
| `export.png` | Normal mode `:export`; choose HTML. Pandoc installed. |
| `analytics-month.png` | Type some demo text, save, F10 then 2. |

Close dialogs with Esc (metadata editor has its own commands), and return to Normal mode before launching another feature. Use `:wqa` to close cleanly. Do not use your actual notes or statistics for the screenshots.

## Publish

The image component detects the PNGs automatically at build time. The two workspace captures switch with the website theme; if only one exists, both website themes use it. If neither exists, the existing homepage illustration remains. Individual tutorial/gallery captures show a pending message until their file is present. No broken image links are generated.

```bash
npm run build
git diff --check
git add src/assets/screenshots
git commit -m "Add authentic Zettui interface screenshots"
```

Preview with `npm run dev` and test the light/dark/auto selector. Click an image to open the full-size capture. Keep screenshots current when the application interface changes.
