#!/usr/bin/env node
import path from 'node:path';
import { startProxy } from '../src/proxy.mjs';
import { PatchQueue } from '../src/patcher.mjs';

const args = process.argv.slice(2);
const cmd = args[0] || 'start';

function flag(name, fallback = null) {
  const idx = args.indexOf(name);
  if (idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--')) {
    return args[idx + 1];
  }
  return fallback;
}

const has = (name) => args.includes(name);
const rootDir = path.resolve(flag('--root', process.cwd()));

if (cmd === 'start') {
  const port = Number(flag('--port', 4500));
  const target = flag('--target', null);
  const demo = has('--demo') || !target;
  startProxy({ target, port, rootDir, demo });
} else if (cmd === 'list') {
  const queue = new PatchQueue(rootDir);
  console.log(JSON.stringify(queue.read(), null, 2));
} else if (cmd === 'done') {
  const id = args[1];
  if (!id) {
    console.error('Usage: touchup done <id>');
    process.exit(1);
  }
  const queue = new PatchQueue(rootDir);
  console.log(queue.remove(id) ? `Cleared ${id}` : `Not found: ${id}`);
} else if (cmd === 'wait') {
  const queue = new PatchQueue(rootDir);
  const poll = () => {
    const items = queue.read();
    if (items.length > 0) {
      console.log(JSON.stringify(items, null, 2));
      process.exit(0);
    }
  };
  poll();
  setInterval(poll, 1000);
} else {
  console.log(`Touchup CLI
Commands:
  start [--target http://localhost:3000] [--port 4500] [--root .] [--demo]
  list       Show queued structural/layout patches
  wait       Block until queued patches appear
  done <id>  Mark a queued patch as applied`);
}
