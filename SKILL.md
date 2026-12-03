---
name: touchup
description: Real-time visual editor proxy for local web apps. Use when the user wants to visually edit texts, fonts, icons, cards, tabs, colors, or layout placement in the browser and sync changes back to source.
---

# Touchup

A local visual editor proxy that overlays any running dev server so the user can edit UI in real time and save changes back to source.

## Start a Session

1. Start Touchup against the project's running dev server (or `--demo` for the built-in playground):
   ```bash
   npx touchup start --target http://localhost:3000 --root .
   ```
   *(If running from a local clone: `node bin/touchup.mjs start --target http://localhost:3000 --root .`)*
2. Tell the user to open `http://127.0.0.1:4500`.

## Applying Queued Changes

When the user clicks **Save** in the browser and asks to apply changes:

1. Read queued structural/style edits:
   ```bash
   npx touchup list --root .
   ```
2. Apply each queued item idiomatically to the project's source files (unique text edits are already written automatically).
3. Clear each applied item:
   ```bash
   npx touchup done <id> --root .
   ```
