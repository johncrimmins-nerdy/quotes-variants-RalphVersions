const path = require('path');
const { createVanillaExtractPlugin } = require('@vanilla-extract/next-plugin');
const { readdirSync } = require('fs');
const packages = readdirSync(path.resolve(__dirname, '..'), { withFileTypes: true })
  .filter((dir) => dir.isDirectory())
  .map((dir) => dir.name);

if (!process.env.NEXT_PUBLIC_DATOCMS_PROXY_ENDPOINT) {
  throw 'You must set the DatoCMS API endpoint, e.g. NEXT_PUBLIC_DATOCMS_PROXY_ENDPOINT=https://api.vtstaging.com/v2/cms/content';
}

const { patchWebpackConfig } = require('next-global-css');

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === '1',
});

const config = {
  assetPrefix: process.env.NEXT_PUBLIC_ASSETS_DOMAIN,
  productionBrowserSourceMaps: true,
  experimental: {
    externalDir: true,
    optimizeCss: true,
    instrumentationHook: true,
  },
  transpilePackages: ['@blueshift-ui'],
  crossOrigin: 'anonymous',
  webpack: (config, options) => {
    // use local paths for packages in order to transpile them, link them together,
    // and avoid duplication of modules
    packages.forEach(
      (pkg) =>
        (config.resolve.alias[`@nrdy-marketing-engine/${pkg}`] = path.resolve(
          __dirname,
          `../${pkg}/`
        ))
    );

    // Grab the existing rule that handles SVG imports
    // @ts-ignore - rules is a private property that is not typed
    const fileLoaderRule = config.module.rules.find((rule) => rule.test?.test?.('.svg'));

    // generate source maps for server-side code
    if (options.isServer) {
      config.devtool = 'source-map';
    }

    config = {
      ...config,
      module: {
        ...config.module,
        rules: config.module.rules.concat([
          {
            test: /\.html$/,
            loader: 'raw-loader',
          },
          {
            test: /\.ya?ml$/,
            use: 'js-yaml-loader',
          },
          {
            ...fileLoaderRule,
            test: /\.svg$/i,
            resourceQuery: { not: [...fileLoaderRule.resourceQuery.not, /svgr/] }, // exclude if *.svg?svgr
          },
          {
            test: /\.svg$/i,
            issuer: fileLoaderRule.issuer,
            resourceQuery: /svgr/, // *.svg?svgr
            use: ['@svgr/webpack'],
          },
        ]),
      },
    };

    // Modify the file loader rule to ignore *.svg, since we have it handled now.
    fileLoaderRule.exclude = /\.svg$/i;

    return patchWebpackConfig(config, options);
  },
  images: {
    domains: ['llt.imgix.net'],
    loader: 'imgix',
    path: 'https://llt.imgix.net/v1/',
  },
  async redirects() {
    return [
      {
        // Hotmath: redirect -spanish pages to /spanish/
        source: '/hotmath/hotmath_help(/spanish)?/topics/:slug([\\w-]+)-spanish',
        destination: '/hotmath/hotmath_help/spanish/topics/:slug',
        permanent: true,
      },
      {
        // Hotmath: remove .html and .htm suffixes
        source: '/hotmath/hotmath_help/:slug([\\w/-]+).htm(l)?',
        destination: '/hotmath/hotmath_help/:slug',
        permanent: true,
      },
      {
        destination: '/hotmath',
        permanent: true,
        source: '/hotmath/hotmath_help',
      },
      {
        destination: '/hotmath',
        permanent: true,
        source: '/hotmath/hotmath_help/topics',
      },
    ];
  },
  async headers() {
    const headers = [
      {
        key: 'Link',
        value: `<https://www.googletagmanager.com>; rel=preconnect; crossorigin=anonymous`,
      },
      {
        key: 'Link',
        value: '<https://cdn.cookielaw.org>; rel=preconnect; crossorigin=anonymous',
      },
    ];

    if (process.env.NEXT_PUBLIC_ASSETS_DOMAIN) {
      const assetsHost = process.env.NEXT_PUBLIC_ASSETS_DOMAIN.match(/https?:\/\/([^/]+)/)?.[1];
      headers.push({
        key: 'Link',
        value: `<${assetsHost}>; rel=preconnect; crossorigin=anonymous`,
      });
    }

    return [
      {
        source: '/:slug*',
        headers,
      },
    ];
  },
};

module.exports = createVanillaExtractPlugin()(withBundleAnalyzer(config));
