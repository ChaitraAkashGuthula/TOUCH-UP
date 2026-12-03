import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { patchTextInSource, PatchQueue } from './patcher.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(__dirname, '..');

export function startProxy({ target, port = 4500, rootDir = process.cwd(), demo = false }) {
  const token = crypto.randomBytes(16).toString('hex');
  const queue = new PatchQueue(rootDir);

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://127.0.0.1:${port}`);

    if (url.pathname === '/__touchup/studio.js') {
      let js = fs.readFileSync(path.join(__dirname, 'studio.js'), 'utf8');
      js = js.replace('__TOUCHUP_TOKEN__', token);
      res.writeHead(200, {
        'Content-Type': 'application/javascript; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      return res.end(js);
    }

    if (url.pathname === '/__touchup/api/save' && req.method === 'POST') {
      if (req.headers['x-touchup-token'] !== token) {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Invalid session token' }));
      }
      let raw = '';
      for await (const chunk of req) raw += chunk;
      let payload;
      try {
        payload = JSON.parse(raw);
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }

      const edits = Array.isArray(payload.edits) ? payload.edits : [];
      const results = [];

      for (const edit of edits) {
        if (edit.type === 'text') {
          const outcome = patchTextInSource(rootDir, {
            oldText: edit.oldText,
            newText: edit.newText,
          });
          if (outcome.status === 'written' || outcome.status === 'skipped') {
            results.push({ id: edit.id, type: edit.type, ...outcome });
          } else {
            const queued = queue.add(edit);
            results.push({ id: edit.id, type: edit.type, status: 'queued', queueId: queued.id, ...outcome });
          }
        } else {
          const queued = queue.add(edit);
          results.push({ id: edit.id, type: edit.type, status: 'queued', queueId: queued.id });
        }
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ ok: true, results }));
    }

    if (url.pathname === '/__touchup/api/queue' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ items: queue.read() }));
    }

    if (demo || !target) {
      const html = injectStudio(fs.readFileSync(path.join(PKG_ROOT, 'demo', 'index.html'), 'utf8'));
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(html);
    }

    const targetUrl = new URL(req.url, target);
    const proxyReq = http.request(
      targetUrl,
      {
        method: req.method,
        headers: { ...req.headers, host: targetUrl.host, 'accept-encoding': 'identity' },
      },
      (proxyRes) => {
        const ct = proxyRes.headers['content-type'] || '';
        if (ct.includes('text/html')) {
          let html = '';
          proxyRes.setEncoding('utf8');
          proxyRes.on('data', (c) => (html += c));
          proxyRes.on('end', () => {
            const headers = { ...proxyRes.headers };
            delete headers['content-length'];
            res.writeHead(proxyRes.statusCode || 200, headers);
            res.end(injectStudio(html));
          });
        } else {
          res.writeHead(proxyRes.statusCode || 200, proxyRes.headers);
          proxyRes.pipe(res);
        }
      }
    );

    proxyReq.on('error', (err) => {
      res.writeHead(502, { 'Content-Type': 'text/plain' });
      res.end(`Touchup proxy error: could not reach ${target} (${err.message})`);
    });

    req.pipe(proxyReq);
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`\n⚡ Touchup running at http://127.0.0.1:${port}`);
    console.log(demo || !target ? '   Mode: Interactive Demo Playground' : `   Proxying: ${target}`);
    console.log(`   Source root: ${rootDir}\n`);
  });

  return server;
}

function injectStudio(html) {
  const tag = '<script src="/__touchup/studio.js"></script>';
  if (html.includes('</body>')) return html.replace('</body>', `${tag}\n</body>`);
  if (html.includes('</html>')) return html.replace('</html>', `${tag}\n</html>`);
  return html + '\n' + tag;
}
