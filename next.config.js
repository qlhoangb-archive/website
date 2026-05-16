// next.config.js
let BundleAnalyzerPlugin = null;
try {
  BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
} catch (err) {
  // analyzer not installed; keep config resilient for depcheck and CI
  BundleAnalyzerPlugin = null;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  images: {
    unoptimized: false
  },

  // Turbopack is the default bundler in Next.js 16.
  // Explicitly opting in here silences the webpack-config-without-turbopack-config error.
  // For bundle analysis, use: npm run build:analyze  (passes --webpack to force webpack)
  turbopack: {},

  // Webpack config — used only when explicitly invoked with --webpack (e.g. build:analyze)
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      config.optimization.splitChunks.chunks = 'all';
    }
    if (process.env.ANALYZE === 'true' && !isServer && BundleAnalyzerPlugin) {
      config.plugins.push(new BundleAnalyzerPlugin({
        analyzerMode: 'static',
        reportFilename: './bundle-report.html',
        openAnalyzer: false,
      }))
    }
    return config;
  },

  // Additional Next.js optimizations
  experimental: {
    // Faster static analysis
    optimizePackageImports: ['react-draggable', 'react-markdown', 'remark-gfm'],
    // Note: webVitalsAttribution was promoted to stable in Next.js 16 and removed from experimental
  },

  // Compiler optimizations
  compiler: {
    // Remove console logs in production
    removeConsole: process.env.NODE_ENV === 'production',
  },
}

// Add caching headers for static assets and image optimization
nextConfig.headers = async () => {
  const isProd = process.env.NODE_ENV === 'production';
  return [
    // Only set aggressive caching in production — in dev this can break hot-reload
    ...(isProd ? [{
      source: '/_next/static/:path*',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }
      ]
    }] : []),
    // Only cache source assets in production — in dev this breaks iterating on images/icons
    ...(isProd ? [{
      source: '/sources/:path*',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }
      ]
    }] : [])
  ]
}

module.exports = nextConfig