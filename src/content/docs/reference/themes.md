---
title: "Themes"
description: "Native desktop themes, terminal colors and fixed light/dark palettes."
---

## Appearance

The interface uses a compact workspace header, accent-colored active panel borders, muted inactive borders, a vertical file selection marker, compact directory markers, padded panels and a lighter status area. The browser remains a current-directory list; Enter opens a folder and h returns to its parent.

Set `theme = "midnight"` under `[appearance]` for the Noodle-inspired dark palette, or cycle themes with `Ctrl+G`. Existing palettes and custom color overrides are retained. Available themes: `system`, `terminal`, `auto`, `dark`, `light`, `nord`, `dracula`, `everforest`, `rose-pine`, `kanagawa`, `solarized-dark`, `catppuccin-latte`, `rose-pine-dawn`, `gruvbox`, `tokyo-night`, `midnight`.

In Auto mode, optional `light_theme` and `dark_theme` select fixed palettes for the corresponding system appearance. Omitting them preserves the original defaults.

## Choose an appearance

```toml
[appearance]
theme = "auto"
light_theme = "catppuccin-latte"
dark_theme = "everforest"
```

For native desktop colors use `theme = "system"`; for fixed themes choose a preset. `Ctrl+G` cycles themes for the current session, including inside Writing Analytics as of v0.8.1.

## Native system theming

On a COSMIC desktop, `appearance.theme = "system"` reads the active resolved v2 RON palette from `$XDG_CONFIG_HOME/cosmic` (or `~/.config/cosmic`), with per-file defaults from `/usr/share/cosmic` where present. It follows the desktop mode and custom palette while running. Set `source = "cosmic"` to explicitly select this provider. Missing or unsupported palettes fall back; explicit COSMIC mode uses the configured light/dark fallback. Terminal cells approximate alpha with opaque RGB.

On other desktops the default reads Omarchy's active `colors.toml` (under `$XDG_STATE_HOME` or `~/.local/state`, then `$XDG_CONFIG_HOME` or `~/.config`). It accepts named semantic colors and older ANSI-style keys. Background, foreground, selection, surface, border, syntax and H1–H6 colors follow the active palette where available. Missing fields use derived or fallback colors. Existing `auto` retains light/dark preset selection; fixed themes and `Ctrl+G` remain available.

| Setting | Default | Meaning |
| --- | --- | --- |
| `appearance.theme` | `system` | Native colors; `terminal`, `auto`, and fixed presets also supported |
| `appearance.source` | `auto` | `auto` tries COSMIC in a COSMIC session, otherwise Omarchy, then terminal; `cosmic`, `omarchy` or `terminal` restricts the provider |
| `appearance.live_reload` | `true` | Poll native themes at most every 400 ms; no restart for palette changes |
| `appearance.ensure_contrast` | `true` | Adjust low-contrast RGB foreground/semantic text against the background |
| `appearance.light_theme` / `dark_theme` | `light` / `dark` | Fixed light/dark fallback palettes |

Terminal mode samples RGB background and foreground at startup using terminal-colorsaurus, and uses the terminal's ANSI color slots for semantic colors. Restart to refresh sampled terminal RGB colors. Full ANSI RGB querying and older COSMIC v1 palettes are not implemented. ANSI semantic colors cannot be contrast-checked or hue-preservingly dimmed without their RGB values. Unsupported terminal queries fall back to built-in palettes. `[colors]` and explicit Markdown heading and syntax color overrides still take priority, including over contrast correction. The configuration file is never rewritten.

Test on Omarchy by switching between two dark themes, then between dark and light themes while a note is open. Verify editor, preview, search, selection, dialogs, focus and headings update without modifying the note.

Test on COSMIC by toggling light/dark and changing the accent or custom palette while a note is open. Existing overrides remain in effect.

The source records physical COSMIC validation as pending. See [Configuration](/zettui-docs/reference/configuration/) for custom colors and syntax highlighting.
