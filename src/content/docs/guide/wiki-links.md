---
title: "Wiki links"
description: "Connect notes with wiki links, backlinks and navigation history."
---

Wiki links connect ordinary Markdown notes without changing their storage format. The link index is read-only and uses files on disk.

## Link syntax

```markdown
[[VHH]]
[[Antibody/VHH]]
[[202611220003]]
[[VHH|display text]]
[[VHH#Heading]]
[Reading](Readings/Paper.md)
```

Targets can match filenames, YAML titles or IDs. Folder-qualified wiki links are resolved relative to the note's directory first, then the workspace root. Same-folder matches take priority; remaining duplicates are reported as ambiguous. A fragment resolves the note, but jumping to its heading is not implemented.

## Insert a link

In Insert mode in a Markdown note, type `[[` to open completion, filter by note name, title or ID, select with Up/Down and press Enter. Esc cancels. Save the note with `:w` in Normal mode before expecting other notes to find the link in the on-disk index.

## Follow links and backlinks

| Context | Key | Action |
| --- | --- | --- |
| Editor | `Ctrl+O` | Outgoing links |
| Editor | `Ctrl+B` | Backlinks |
| Files | `o` / `b` | Outgoing links / backlinks for selection |
| Editor or Files | `Ctrl+T` | Return to previously linked note |
| Link picker | `j` / `k`, Enter | Select and follow |
| Link picker | Esc | Cancel |

Missing links do not automatically create notes. Use a folder path or unique ID for ambiguous links. Save modified notes before following links when required by the navigation safety checks. Link-aware rename/move and broken-link reporting are planned rather than implemented in v0.8.1.

See [Buffers and sessions](/zettui-docs/guide/buffers-sessions/) for how link history differs from buffer history.
