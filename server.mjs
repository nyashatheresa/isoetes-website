// Optional Node server for Render Web Service deployments.
// Render Static Sites use dist/ directly and do not need this server.
import http from 'node:http';
import { stat, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const project = fileURLToPath(new URL('./', import.meta.url));
const output = path.join(project, 'dist');
const root = await stat(output).then(info => info.isDirectory() ? output : path.join(project, 'public')).catch(() => path.join(project, 'public'));
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon', '.json': 'application/json; charset=utf-8'
};

async function deliver(req, res, file, status = 200) {
  const data = await readFile(file);
  res.writeHead(status, {
    'Content-Type': types[path.extname(file)] || 'application/octet-stream',
    'Content-Length': data.byteLength,
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(req.method === 'HEAD' ? undefined : data);
}
const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }); res.end(); return;
  }
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const resolved = path.resolve(root, '.' + pathname);
    if (resolved !== root && !resolved.startsWith(root + path.sep)) {
      res.writeHead(403); res.end(); return;
    }
    const info = await stat(resolved);
    const file = info.isDirectory() ? path.join(resolved, 'index.html') : resolved;
    if (!(await stat(file)).isFile()) throw new Error('Not found');
    await deliver(req, res, file);
  } catch (error) {
    try { await deliver(req, res, path.join(root, '404.html'), 404); }
    catch { res.writeHead(404); res.end('Page not found'); }
  }
});
const port = Number(process.env.PORT || 3000);
server.listen(port, '0.0.0.0', () => console.log(`Isoetes listening on port ${port}`));
