---
title: "Quick start"
description: "Create a first note, configure a workspace and learn essential keys."
---

## Open a workspace

Zettui works directly with ordinary files. Create a disposable workspace for this first exercise:

```bash
mkdir -p ~/Documents/Zettui-Demo
zettui ~/Documents/Zettui-Demo
```

1. In the Files browser, press `n` to create a note, and follow the filename prompt. Use `first-note.md`.
2. Select the note with `j` or `k` and press Enter if it is not already open.
3. Press `i` to enter Insert mode. Type a heading and a short paragraph.
4. Press Esc to return to Normal mode, then type `:w` and press Enter to save.
5. Use `:hide` to return to Files without closing the note. Use `F5` to switch open notes.
6. Use `:wqa` from Normal mode to save all modified buffers and quit.

## Configure your regular notes folder

Create the configuration directory if needed, and open its `config.toml` in your preferred editor. If the file already exists, merge the settings rather than replacing the file.

```bash
mkdir -p "${XDG_CONFIG_HOME:-$HOME/.config}/zettui"
```

```toml
[workspace]
notes_dir = "~/Documents/Notes"

[appearance]
theme = "system"
```

Ensure the notes directory exists. Run `zettui --check-config` and then `zettui`. A positional workspace path overrides the configured directory. The complete [example configuration](https://github.com/shubhamdutta26/zettui/blob/b6d5bc758620574ecc0a27b21b788879b110387b/config.example.toml) documents optional settings.

## Try the bundled sample vault

From a Zettui source checkout, use a disposable copy of the example notes:

```bash
demo=$(mktemp -d)
cp -R examples/notes "$demo/notes"
cargo run --locked -- "$demo/notes" --bibliography examples/bibliography/references.json
```

## Learn the essentials

| Task | Key |
| --- | --- |
| Browse files | `j` / `k`, Enter |
| Edit and return to Normal mode | `i`, Esc |
| Save note | `:w` |
| Search saved notes | `Ctrl+F` |
| Search YAML tags | `Alt+T` |
| Command palette | `F8` (Normal mode or browser) |
| Toggle Zen | `Space z` (Normal mode) |
| Writing analytics | `F10` |
| Cycle themes | `Ctrl+G` |

Continue with [Workspace](/zettui-docs/guide/workspace/) and [Keybindings](/zettui-docs/reference/keybindings/).


For a hands-on walkthrough with a disposable vault and fictional bibliography, see [Create your first vault](/zettui-docs/tutorials/first-vault/).
