#!/usr/bin/env bash
# Create a disposable demo; never change the user's normal Zettui config/state.
set -euo pipefail
umask 077
demo=$(mktemp -d "${TMPDIR:-/tmp}/zettui-docs.XXXXXXXX")
mkdir -p "$demo/notes/Research" "$demo/config/zettui" "$demo/state"
cat > "$demo/notes/Welcome.md" <<'EOF'
---
title: Welcome
tags: []
---
# Welcome to Zettui

A small demo vault for learning how to write and connect notes.

## Next steps

- Explore Ideas.md.
- Open a reading note.
EOF
# Keep the YAML fixture deliberately simple and valid.
cat > "$demo/notes/Ideas.md" <<'EOF'
---
title: Ideas
tags: [research, writing]
---
# Ideas

## Hypothesis

A useful hypothesis starts with a clear question.

## Connections

Notes become more useful when ideas are linked together.

## Next steps

Write a short paragraph and revisit the question.
EOF
cat > "$demo/notes/Research/Reading.md" <<'EOF'
---
title: Reading note
tags: [research, reading]
---
# Reading note

## Summary

This is a fictional reading exercise.

## Evidence

Record a claim and its citation here.

## Questions

What additional evidence would support the claim?
EOF
cat > "$demo/references.json" <<'EOF'
[{"id":"Example2026","title":"Fictional reference for demonstration only","author":[{"family":"Example","given":"A."}],"issued":{"date-parts":[[2026]]},"type":"article-journal"}]
EOF
cat > "$demo/config/zettui/config.toml" <<'EOF'
[appearance]
theme = "everforest"

[writing_goals]
daily_words = 100
weekly_words = 500
EOF
printf 'Demo directory: %s\n\nCopy this command to launch Zettui:\n' "$demo"
printf 'XDG_CONFIG_HOME=%q XDG_STATE_HOME=%q zettui %q --bibliography %q --theme everforest\n' "$demo/config" "$demo/state" "$demo/notes" "$demo/references.json"
printf '\nFor a light-theme capture, close Zettui and use the same command with --theme catppuccin-latte.\n'
