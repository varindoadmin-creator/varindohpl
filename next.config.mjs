import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cloud Run runs this as a container: 'standalone' emits .next/standalone
  // with a self-contained server.js and only the traced dependencies, so the
  // runtime image doesn't carry the full node_modules tree.
  output: 'standalone',
  experimental: {
    // Pin file tracing to this project. Left to infer, Next walks up, finds
    // the stray package.json in ~/Documents, and nests the standalone build
    // under .next/standalone/varindohpl/, which is not where the container's
    // CMD looks for server.js.
    outputFileTracingRoot: fileURLToPath(new URL('.', import.meta.url)),
  },
  async redirects() {
    return [
      {
        source: '/collections/new-collections',
        destination: '/collections/new-arrivals',
        permanent: true,
      },
      // The request forms (catalogue, sample, quote, and earlier the price
      // list) were removed. Their addresses are still in search results and
      // old messages, so each goes to the nearest page that can help instead
      // of a 404. Temporary, so browsers forget them if a form returns.
      ...['/request-catalogue', '/request-catalog', '/price-list', '/price-list/download']
        .map((source) => ({ source, destination: '/products', permanent: false })),
      ...['/request-sample', '/request-quote']
        .map((source) => ({ source, destination: '/contact', permanent: false })),
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
        pathname: '/varindo-product-images/**'
      }
    ]
  }
};

export default nextConfig;
