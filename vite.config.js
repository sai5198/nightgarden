import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, resolve, sep } from 'node:path';
import { defineConfig } from 'vite';

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await listFiles(full)));
    else files.push(full);
  }
  return files;
}

// Writes dist/sw.js with the exact files of this build, so the app works offline.
function offlineServiceWorker() {
  let outDir = 'dist';
  return {
    name: 'another-planner-offline-sw',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const files = (await listFiles(outDir))
        .map((file) => relative(outDir, file).split(sep).join('/'))
        .filter((file) => file !== 'sw.js')
        .sort();
      const assets = ['/', ...files.map((file) => `/${file}`)];
      // Bump this when the service worker logic changes, so old caches get removed.
      const CACHE_RULES = 'validated-assets-1';
      const version = createHash('sha256')
        .update(assets.join('\n'))
        .update(CACHE_RULES)
        .update(await readFile(join(outDir, 'index.html')))
        .digest('hex')
        .slice(0, 10);

      const source = `const CACHE = 'another-planner-${version}';
const ASSETS = ${JSON.stringify(assets)};

// During a deploy, a missing asset can briefly return the HTML app page.
// Check the file type so such a response never gets cached as a style, script or font.
function expectedType(pathname) {
  if (pathname === '/' || pathname.endsWith('.html')) return 'text/html';
  if (pathname.endsWith('.css')) return 'text/css';
  if (pathname.endsWith('.js')) return 'javascript';
  if (pathname.endsWith('.woff2')) return 'font';
  if (pathname.endsWith('.svg')) return 'image/svg+xml';
  if (pathname.endsWith('.png')) return 'image/png';
  if (pathname.endsWith('.webmanifest')) return 'manifest+json';
  return '';
}

function typeMatches(pathname, response) {
  const expected = expectedType(pathname);
  if (!expected) return true;
  return (response.headers.get('content-type') || '').toLowerCase().includes(expected);
}

async function cacheAsset(cache, path) {
  let lastError = null;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    if (attempt > 0) await new Promise((resolve) => setTimeout(resolve, 500));
    try {
      const response = await fetch(path, { cache: 'no-store' });
      if (response.ok && typeMatches(path, response)) {
        await cache.put(path, response);
        return;
      }
      lastError = new Error(path + ' returned ' + response.status + ' ' + response.headers.get('content-type'));
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => Promise.all(ASSETS.map((path) => cacheAsset(cache, path))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('another-planner-') && key !== CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && typeMatches('/index.html', response)) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put('/index.html', copy));
          }
          return response;
        })
        .catch(() =>
          caches.match('/index.html').then((cached) => cached || caches.match('/')),
        ),
    );
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached && typeMatches(url.pathname, cached)) return cached;
      if (cached) caches.open(CACHE).then((cache) => cache.delete(url.pathname));
      return fetch(request).then((response) => {
        if (response && response.ok && response.type === 'basic' && typeMatches(url.pathname, response)) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(url.pathname, copy));
        }
        return response;
      });
    }),
  );
});
`;
      await writeFile(join(outDir, 'sw.js'), source);
    },
  };
}

export default defineConfig({
  plugins: [offlineServiceWorker()],
});
