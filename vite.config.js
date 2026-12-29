import { execFile } from 'node:child_process';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const proxyConfig = {
  '/api/brawlapi': {
    target: 'https://api.brawlapi.com/v1',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api\/brawlapi/, ''),
  },
};

function fetchWithCurl(url) {
  return new Promise((resolve, reject) => {
    execFile(
      'curl',
      ['-sS', '-L', '--fail', '--max-time', '15', url],
      { encoding: 'buffer', maxBuffer: 8 * 1024 * 1024 },
      (err, stdout) => {
        if (err) return reject(err);
        resolve(stdout);
      }
    );
  });
}

function brawlifyCdnProxyPlugin() {
  const memoryCache = new Map();
  const inFlight = new Map();

  const handleCdnRequest = async (req, res, next) => {
    if (!req.url || !req.url.startsWith('/cdn/brawlify/')) {
      return next();
    }

    const assetPath = req.url.replace(/^\/cdn\/brawlify/, '').split('?')[0];
    if (!assetPath || assetPath.includes('..') || !/^\/[a-zA-Z0-9/_\-.]+$/.test(assetPath)) {
      res.statusCode = 400;
      res.end('Bad Request');
      return;
    }

    const cached = memoryCache.get(assetPath);
    if (cached) {
      res.statusCode = 200;
      res.setHeader('Content-Type', cached.contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.end(cached.buffer);
      return;
    }

    try {
      let promise = inFlight.get(assetPath);
      if (!promise) {
        promise = fetchWithCurl(`https://cdn.brawlify.com${assetPath}`).finally(() => {
          inFlight.delete(assetPath);
        });
        inFlight.set(assetPath, promise);
      }
      const buffer = await promise;
      const contentType = assetPath.endsWith('.svg')
        ? 'image/svg+xml'
        : assetPath.endsWith('.webp')
          ? 'image/webp'
          : assetPath.endsWith('.jpg') || assetPath.endsWith('.jpeg')
            ? 'image/jpeg'
            : 'image/png';

      if (memoryCache.size < 500) {
        memoryCache.set(assetPath, { buffer, contentType });
      }

      res.statusCode = 200;
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.end(buffer);
    } catch {
      res.statusCode = 502;
      res.end();
    }
  };

  const handleSupercellRotation = async (req, res, next) => {
    if (!req.url || !req.url.startsWith('/api/supercell/events/rotation')) {
      return next();
    }
    const env = loadEnv('production', process.cwd(), '');
    const apiKey = process.env.BRAWL_STARS_API_KEY || env.BRAWL_STARS_API_KEY;
    if (!apiKey) {
      res.statusCode = 401;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'BRAWL_STARS_API_KEY not configured' }));
      return;
    }
    try {
      const upstream = await fetch('https://api.brawlstars.com/v1/events/rotation', {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: 'application/json',
        },
      });
      const text = await upstream.text();
      res.statusCode = upstream.status;
      res.setHeader('Content-Type', 'application/json');
      res.end(text);
    } catch {
      res.statusCode = 502;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Failed to reach Supercell API' }));
    }
  };

  return {
    name: 'brawlify-cdn-proxy',
    configureServer(server) {
      server.middlewares.use(handleSupercellRotation);
      server.middlewares.use(handleCdnRequest);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleSupercellRotation);
      server.middlewares.use(handleCdnRequest);
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || './',
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    proxy: proxyConfig,
  },
  preview: {
    proxy: proxyConfig,
  },
  plugins: [
    brawlifyCdnProxyPlugin(),
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'],
      manifest: {
        id: './',
        name: 'براول هاب | Brawl Hub',
        short_name: 'براول هاب',
        description: 'اپلیکیشن حرفه‌ای براول استارز به زبان فارسی: مپ‌های لایو، دستیار رنکد، دایرکتوری کامل براولرها و آرشیو استار پارک',
        theme_color: '#0A0E1A',
        background_color: '#0A0E1A',
        display: 'standalone',
        orientation: 'portrait',
        dir: 'rtl',
        lang: 'fa',
        start_url: './',
        scope: './',
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
          {
            src: 'icons/icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any',
          },
        ],
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/api\.brawlapi\.com\/v1\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'brawlapi-data-cache',
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/cdn(?:-misc)?\.brawlify\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'brawlify-images-cache',
              expiration: {
                maxEntries: 250,
                maxAgeSeconds: 60 * 60 * 24 * 7,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
    }),
  ],
});
