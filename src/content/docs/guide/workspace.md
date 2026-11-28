---
title: "Workspace"
description: "Browse notes, manage files, customize panels and navigate headings."
---

Zettui edits Markdown and other supported UTF-8 text files directly on disk. The Files browser lists the current directory; Preview is read-only.

## Browse and manage files

| Key | Action in Files |
| --- | --- |
| `j` / `k` | Select file or folder |
| Enter | Open selected file or directory |
| `l` / Right | Enter a directory only |
| `h` / Left / Backspace | Parent directory |
| `n` / `N` | New note / folder |
| `r` / `m` / `d` | Rename / move / Trash |
| `R` | Refresh |
| `F9` | Toggle dot-prefixed folders (`.git` stays excluded) |

Trash requires confirmation. Rename, move and Trash refuse affected open buffers; save and close those buffers first. Zettui does not silently overwrite external changes.

## Interface refinement

The status bar shows the current mode, saved or modified state, contextual shortcuts, live word count and one-based cursor line and column. Word count uses whitespace-separated tokens in the entire live buffer, including Markdown and YAML. On narrow terminals, cursor statistics may be hidden to preserve the main status.

The header shows the notes workspace and current directory as a breadcrumb (for example, `Notes › Antibody › VHH`). Opening a note through a link or search uses the note's actual parent directory. The filename appears in the editor panel title when buffer tabs are not shown. On narrow terminals, older ancestors are omitted and the current folder is prioritized. The browser status bar uses a root-relative path (`.` at the workspace root). Breadcrumbs are display-only; existing navigation keys are unchanged.

Search, tag, filename, citation, wiki-link and snippet pickers share a theme-aware popup layout with a query field, result counts, highlighted selection and contextual help. Vault results show note excerpts and root-relative locations; citation results show citation keys. The snippet picker shows a read-only template preview on wide terminals, and the snippet form keeps the active field visible. Smaller terminals use a compact layout. Search behavior, insertion semantics and keyboard shortcuts are unchanged.

## Markdown highlighting

Markdown notes use theme-aware source highlighting in the browser preview and editor. Headings, emphasis, inline code, fenced code, YAML frontmatter, links, wiki links, tags, Pandoc citations, math, task markers, blockquotes and comments have distinct styles. Heading levels H1–H6 use six distinct colors (including the heading markers), with separate light and dark palettes. Other formatting delimiters remain visible but muted. Fenced code uses lightweight language-aware lexical coloring for common languages; unknown languages remain plain. This is source highlighting, not a complete Markdown renderer or language parser. Existing themes and `[colors]` overrides supply the palette; `[markdown]` and `[markdown.heading_colors]` offer optional customization.

The active Files panel or opened-note editor uses heavy Unicode border characters; the read-only Preview remains inactive. Enter still opens notes, and `l` still only enters directories. Search matches are overlaid on syntax highlighting. No changes to the stored Markdown are made by highlighting.

## Panel layout

Use F2 to hide/show Files while editing, F3 to hide/show Preview in browser mode, and F4 to show/hide the Outline of the open note. The outline shows current unsaved Markdown headings and follows the cursor. Heading colors match the editor when syntax highlighting is enabled, including custom H1–H6 overrides; the selected entry retains its selection style. Press F6 in Normal mode to focus it, use j/k to select headings, h/l to collapse or expand branches (or move to parent/child), and Enter to jump to the heading. Esc or F6 returns without moving the cursor. Alt+Up/Down adjusts its preferred width. The editor stays visible; closing a note restores Files so browsing remains possible. Zen and narrow terminals temporarily hide sidebars without forgetting their preferences. See [keyboard shortcuts](/zettui-docs/reference/keybindings/) for Normal-mode alternatives.

Press F7 (or `Space h` / `:headings` in Normal mode) to fuzzy-search headings in the current note, even with the Outline hidden or in Zen. Type a partial title or abbreviation, select a result with arrows, and press Enter to jump. Search uses the live unsaved buffer, includes collapsed branches and distinguishes repeated titles by line number. Esc cancels without moving the cursor.

## Global command palette

Press F8 from the browser, Normal-mode editor or focused Outline. `Space c` and `:commands` also work in the Normal-mode editor. Search by title, shortcut or alias (for example `delete`, `zotero`, `resize`, or `srchhdngs`). Use arrows or Ctrl+N/Ctrl+P to select, Enter to execute and Esc to cancel. Ctrl+P still opens Zotero outside the navigation pickers; Ctrl+Shift+P is not a separate palette shortcut.

Only context-appropriate commands are offered. Trash still requires confirmation, closing a modified note still requires saving or explicit discard, and a file changed externally is not overwritten. The palette cannot run shell commands or bypass an active dialog, Insert mode or Visual mode.

Heading navigation recognizes top-level ATX headings (`#` through `######`), not Setext or list/blockquote headings. It ignores YAML frontmatter, fenced and indented code, multiline HTML comments and standalone display math. See [keyboard shortcuts](/zettui-docs/reference/keybindings/) for all navigation bindings.

## Reusable snippets

Place `.md`, `.txt`, `.snippet` or extensionless templates (up to 32 KiB each) in `~/.config/zettui/snippets/` or your configured `snippets_dir`. Only top-level templates are scanned. Open an empty note and press `Ctrl+E`, select a template, and fill numbered fields. Date variables and `$ZKN_ID` expand automatically. See the [example snippet](https://github.com/shubhamdutta26/zettui/blob/b6d5bc758620574ecc0a27b21b788879b110387b/examples/snippets/new-note.md).

## Next steps

[Buffers and sessions](/zettui-docs/guide/buffers-sessions/) · [Search and tags](/zettui-docs/guide/search-tags/) · [Themes](/zettui-docs/reference/themes/)
