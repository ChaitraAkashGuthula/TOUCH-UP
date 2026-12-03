import fs from 'node:fs';
import path from 'node:path';

const SKIP_DIRS = new Set(['node_modules', '.git', '.next', 'dist', 'build', '.touchup']);
const CODE_EXTS = new Set(['.html', '.htm', '.jsx', '.tsx', '.js', '.ts', '.vue', '.svelte', '.astro']);

export function scanSourceFiles(rootDir, out = []) {
  let entries;
  try {
    entries = fs.readdirSync(rootDir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(rootDir, entry.name);
    if (entry.isDirectory()) {
      scanSourceFiles(full, out);
    } else if (CODE_EXTS.has(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

export function patchTextInSource(rootDir, { oldText, newText }) {
  if (!oldText || oldText === newText) return { status: 'skipped' };
  const files = scanSourceFiles(rootDir);
  const hits = [];

  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    const idx = content.indexOf(oldText);
    if (idx !== -1) {
      const dup = content.indexOf(oldText, idx + oldText.length) !== -1;
      const line = content.slice(0, idx).split('\n').length;
      hits.push({ file, idx, dup, line, content });
    }
  }

  if (hits.length === 1 && !hits[0].dup) {
    const { file, idx, line, content } = hits[0];
    const next = content.slice(0, idx) + newText + content.slice(idx + oldText.length);
    fs.writeFileSync(file, next, 'utf8');
    return { status: 'written', file: path.relative(rootDir, file), line };
  }

  if (hits.length === 0) {
    return { status: 'notfound', searched: files.length };
  }

  return {
    status: 'ambiguous',
    candidates: hits.map((h) => `${path.relative(rootDir, h.file)}:${h.line}`),
  };
}

export class PatchQueue {
  constructor(rootDir) {
    this.dir = path.join(rootDir, '.touchup');
    this.file = path.join(this.dir, 'queue.json');
  }

  read() {
    try {
      return JSON.parse(fs.readFileSync(this.file, 'utf8'));
    } catch {
      return [];
    }
  }

  write(items) {
    if (!fs.existsSync(this.dir)) fs.mkdirSync(this.dir, { recursive: true });
    fs.writeFileSync(this.file, JSON.stringify(items, null, 2), 'utf8');
  }

  add(patch) {
    const items = this.read();
    const entry = {
      id: `sc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      ...patch,
    };
    items.push(entry);
    this.write(items);
    return entry;
  }

  remove(id) {
    const items = this.read();
    const next = items.filter((i) => i.id !== id);
    this.write(next);
    return next.length !== items.length;
  }
}
