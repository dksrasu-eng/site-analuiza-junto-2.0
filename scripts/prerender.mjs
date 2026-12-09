import fs from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

// This is a static site: render its existing React components at build time.
// Hosting still needs only dist/, with no Node server or external service.
const root = path.resolve(import.meta.dirname, '..');
const server = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', mode: 'production' });
try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx');
  // The document head already contains the matching responsive image preload.
  const markup = renderToString(createElement(App)).replace(/<link\b[^>]*rel="preload"[^>]*>/g, '');
  const file = path.join(root, 'dist/index.html');
  const document = await fs.readFile(file, 'utf8');
  if (!document.includes('<div id="root"></div>')) throw new Error('Missing prerender root');
  await fs.writeFile(file, document.replace('<div id="root"></div>', `<div id="root" data-prerendered="true">${markup}</div>`));
  console.log(`Prerendered homepage (${Buffer.byteLength(markup)} HTML bytes).`);
} finally {
  await server.close();
}
