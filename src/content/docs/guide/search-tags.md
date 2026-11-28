---
title: "Search & tags"
description: "Find files, text, headings and YAML tags."
---

Zettui provides four distinct searches. Choose the scope that matches your task.

| Scope | Open | Searches |
| --- | --- | --- |
| Current directory | `/` in Files | Filenames |
| Current note | `/` or `?` in Normal mode | Live editor text |
| Current note headings | `F7` | Live Markdown headings |
| Whole workspace | `Ctrl+F` / `Alt+T` | Saved text / YAML tags |

## Full-text and tag search

1. Press `Ctrl+F` to search saved text in nested folders, or `Alt+T` for YAML tags.
2. Type a query. Press Tab to switch between text and tag modes, and use Up/Down to select a result.
3. Press Enter to open the result or Esc to cancel. `Ctrl+U` clears the query.

Tags come from YAML frontmatter, for example:

```yaml
---
title: Research notes
tags: [antibody, chromatography]
---
```

Inline `#hashtags` and unsaved edits are not indexed. Hidden entries and symlinks are skipped. Files above 1 MiB are skipped; the scan is capped at 20,000 files and 128 MiB of indexed content. Opening a file in the editor has a separate 256,000-byte limit.

## Search inside a note

In Normal mode, press `/` to search forward or `?` to search backward. Type the query, press Enter to confirm or Esc to cancel. Use `n` and `N` to repeat in the same or opposite direction. Search highlights overlay Markdown highlighting. See [Vim editing](/zettui-docs/guide/vim-editing/).

## Filename and heading search

In Files, `/` searches the current folder. Enter confirms the selected filename in Files; Enter again opens it. `F7` fuzzy-searches headings of the active Markdown note, including unsaved and collapsed headings. Enter jumps to a heading; Esc cancels without moving the cursor. See [Workspace](/zettui-docs/guide/workspace/) for heading navigation.
