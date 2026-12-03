# Touchup

**Edit any running web app directly in the browser—copy, fonts, icons, cards, colors, and placement—and sync changes back to source.**

Touchup sits as a lightweight, zero-dependency proxy in front of your local dev server (`localhost:3000`, `5173`, `8080`, etc.). Instead of describing tiny visual tweaks in chat prompts, you click what you want to change, adjust it live, and hit **Save**.

---

## How It Works

```mermaid
flowchart LR
  A["Your Dev Server<br/>(localhost:3000)"] --> B["Touchup Proxy<br/>(127.0.0.1:4500)"]
  B --> C["Browser + Studio Overlay"]
  C -- "Text Edits" --> D["Direct Source Write-Back"]
  C -- "Layout / Cards / Icons" --> E[".touchup/queue.json"]
  E -- "Any AI Agent" --> D
```

1. **Direct Text Sync**: Unique copy edits are matched and written straight into your `.html`, `.jsx`, `.tsx`, `.vue`, `.svelte`, or `.astro` files.
2. **Semantic Patch Queue**: Structural edits (duplicating cards, reordering tabs, swapping icons, resizing, or changing colors/fonts) are saved to `.touchup/queue.json` so any AI coding agent can apply them cleanly to your components.

---

## Quick Start

### 1. Try the Built-In Playground
```bash
git clone https://github.com/<your-username>/touchup.git
cd touchup
npm run demo
```
Open **http://127.0.0.1:4500** in your browser.

### 2. Proxy Your Own Project
```bash
node bin/touchup.mjs start --target http://localhost:3000 --root /path/to/your/app
```
Or link it globally once:
```bash
npm link
touchup start --target http://localhost:3000 --root .
```

---

## What You Can Edit Live

| Feature | How to Use |
|---|---|
| **Inline Copy** | Double-click any heading, paragraph, button, or tab label (`Enter` commits, `Esc` cancels) |
| **Website Fonts** | Open **Text & Font** to preview and apply fonts already used on your site, plus exact `px` sizes |
| **Cards & Tabs** | Select any item to **Duplicate**, **Delete**, or reorder with `◀` / `▶` |
| **Hold & Drag** | Drag any card, tab, or text to reorder siblings or place it freely on empty space |
| **Smart Resize** | Drag the bottom-right corner handle to scale text/tabs (`font-size`) or resize cards (`width × height`) |
| **Assets & Icons** | Swap `<svg>` icons or drag-and-drop an image/SVG file to replace an element |
| **Px & Color** | Set exact `px` values for `width`, `height`, `padding`, `margin`, `gap`, `radius`, and `background` |
| **Undo & Discard** | `Cmd/Ctrl+Z` undoes step-by-step; **Discard** reverts all unsaved changes in one click |

---

## Works With Any AI Agent

Touchup includes a universal [`SKILL.md`](./SKILL.md) that works with **Cursor, Claude Code, Windsurf, Antigravity, Codex**, or any agent that can run CLI commands.

When you click **Save** in the browser, tell your agent:
> *"apply changes"*

The agent runs:
```bash
touchup list --root .      # reads .touchup/queue.json
# applies each structural/style patch to your components
touchup done <id> --root . # clears the queue
```

---

## Security
- Binds strictly to `127.0.0.1`.
- Every session generates a random 128-bit token required for `/__touchup/api/save`.
- `.touchup/` is gitignored by default.
