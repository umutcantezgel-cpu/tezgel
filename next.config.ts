import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  // Entwicklungsabzeichen aus: es liegt links unten über dem Cookie-Schild und fängt dort Klicks ab;
  // Kompilier- und Laufzeitfehler zeigt Next weiterhin an (nur `next dev`, kein Einfluss auf den Build).
  devIndicators: false,
  // Dev-Schaufenster der Bausteine (src/app/(bestand)/werkstatt-schaufenster/**/page.dev.tsx) existiert nur in der
  // Entwicklung; im Build gibt es die Route nicht (KERN K-004).
  pageExtensions: process.env.NODE_ENV === 'development' ? ['dev.tsx', 'tsx', 'ts', 'jsx', 'js'] : ['tsx', 'ts', 'jsx', 'js'],
  // Umbenannte Adressen dauerhaft weiterleiten (308, V-04 / P4-07); belegt im Vorlauf (_relaunch/PLAN.md, „Wege“).
  // 410 für fremde Altadressen: src/proxy.ts.
  async redirects() {
    return [
      { source: '/bad/budgetkalkulator', destination: '/bad/projekt-check', permanent: true },
      { source: '/blog/barrierefreies-bad-planung-zuschuesse', destination: '/bad/barrierefreies-bad', permanent: true },
      // Logo-SVGs mit eingebettetem PNG (je 396 KB, nirgends eingebunden) entfernt; die Adressen führen auf dasselbe Bild als PNG (UM-E3-SVG, E-075)
      { source: '/images/logo/tezgel-logo.svg', destination: '/images/logo/tezgel-logo.png', permanent: true },
      { source: '/images/logo/tezgel-logo-dark.svg', destination: '/images/logo/tezgel-logo-dark.png', permanent: true },
      // Stellenanzeigen vorübergehend offline (14.12.2026, Auftraggeber: gerade kein Fliesenleger gesucht, Fokus Kundenakquise).
      // Vorübergehend (307), nicht dauerhaft: zurück durch Rückgängigmachen dieses Commits.
      { source: '/karriere', destination: '/ueber-uns', permanent: false },
      { source: '/karriere/ausbildung', destination: '/ueber-uns', permanent: false },
      { source: '/blog/fliesenleger-gesucht-geselle-meister', destination: '/blog', permanent: false },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    // Ab Next 16 Pflicht: erlaubte Bildqualitäten (KERN K-004)
    qualities: [75],
  },
  experimental: {
    // E-015: kein app/layout.tsx, das lebende Root-Layout liegt in der Gruppe (bestand) → 404 für unbekannte Adressen
    // über app/global-not-found.tsx
    globalNotFound: true,
  },
  turbopack: {
    resolveAlias: {
      'next/dist/build/polyfills/polyfill-module': './src/lib/polyfills/empty.js',
      '../build/polyfills/polyfill-module': './src/lib/polyfills/empty.js',
    },
  },
  webpack: (config) => {
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...config.resolve.alias,
      'next/dist/build/polyfills/polyfill-module': false,
      'next/dist/build/polyfills/polyfill-module.js': false,
    };
    return config;
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://www.googletagmanager.com https://connect.facebook.net https://maps.googleapis.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://www.tezgel.de https://tezgel.de https://images.unsplash.com https://www.facebook.com https://maps.gstatic.com https://*.googleapis.com https://*.google.com https://*.tile.openstreetmap.org; font-src 'self' data:; connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com https://www.google-analytics.com https://region1.google-analytics.com https://connect.facebook.net https://maps.googleapis.com https://*.tile.openstreetmap.org; frame-src 'self' https://www.google.com https://maps.google.com https://www.openstreetmap.org; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self';",
          },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
