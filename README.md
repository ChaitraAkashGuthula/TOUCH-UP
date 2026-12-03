<div align="center">

# Touchup

**Click, edit, and ship UI changes directly from your browser.**

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg?style=flat-square)](./LICENSE)
[![Node](https://img.shields.io/badge/Node-%3E%3D18-16a34a?style=flat-square&logo=node.js&logoColor=white)](#quick-start)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-2563eb?style=flat-square)](#how-it-works)

</div>

---

Stop writing 5-line prompts just to change a heading, swap an icon, or nudge a card by `12px`.  
**Touchup** runs a lightweight proxy in front of your local dev server (`localhost:3000`, `5173`, `8080`, etc.), lets you edit the live page visually, and syncs the changes back to your code.

---

## How It Works

```mermaid
flowchart LR
  A["Your Dev Server\nlocalhost:3000"] --> B["Touchup Proxy\n127.0.0.1:4500"]
  B --> C["Live Browser Studio"]
  C -- "Text Edits" --> D["Written Straight to Source"]
  C -- "Layout / Cards / Icons" --> E[".touchup/queue.json"]
  E -- "Any AI Agent" --> D
```

1. **Copy edits** are matched and written directly into your `.html`, `.jsx`, `.tsx`, `.vue`, `.svelte`, or `.astro` files.
2. **Structural & style edits** (cards, tabs, icons, fonts, colors, spacing, drag placement) are queued in `.touchup/queue.json` for any AI coding agent to apply cleanly.

---

## Quick Start

### Try the Built-in Playground
```bash
git clone https://github.com/ChaitraAkashGuthula/TOUCH-UP.git
cd TOUCH-UP
npm run demo
```
Open **http://127.0.0.1:4500** and click any element.

### Use With Your Own App
```bash
node bin/touchup.mjs start --target http://localhost:3000 --root /path/to/your/app
```
Or install globally:
```bash
npm link
touchup start --target http://localhost:3000 --root .
```

---

## Controls & Features

| Action | What It Does |
|---|---|
| **Double-click text** | Edit headings, paragraphs, buttons, or tab labels inline (`Enter` saves, `Esc` cancels) |
| **Text & Font** | Pick from fonts already used on your site (with live preview) and set exact `px` sizes |
| **Hold & Drag** | Drag any card, tab, or text to reorder siblings or place it freely on empty space |
| **Corner Handle (`↘`)** | Drag to scale text/tabs (`font-size`) or resize cards (`width × height`) |
| **Assets & Icons** | Swap `<svg>` icons or drag-and-drop an image/SVG file to replace an element |
| **Px & Place** | Type exact `px` values for `width`, `height`, `padding`, `margin`, `gap`, `radius`, and `background` color |
| **Undo / Discard** | `Cmd/Ctrl+Z` undoes step-by-step; **Discard** reverts all unsaved changes in one click |
| **Edit / Preview** | Toggle between editing mode and clean live preview |

---

## Use With Any AI Agent

Touchup ships with a universal [`SKILL.md`](./SKILL.md) that works with **Cursor, Claude Code, Windsurf, Antigravity, Codex**, or any CLI-capable agent.

1. Make your edits in the browser and click **Save** (`Cmd/Ctrl+S`).
2. Tell your agent: **"apply changes"**.
3. Your agent reads the queue and applies each patch to your components:
   ```bash
   touchup list --root .       # inspect queued edits
   touchup done <id> --root .  # mark applied
   ```

---

## Security

- Binds strictly to `127.0.0.1` (never exposed to your network).
- Generates a random 128-bit session token for every run.
- `.touchup/` is gitignored by default.
