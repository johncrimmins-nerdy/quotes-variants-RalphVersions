const path = require('path');
const { readdirSync } = require('fs');
const packages = readdirSync(path.resolve(__dirname, '..'), { withFileTypes: true })
  .filter((dir) => dir.isDirectory())
  .map((dir) => dir.name);

module.exports = {
  experimental: {
    externalDir: true,
  },
  transpilePackages: ['@blueshift-ui'],
  webpack: (config) => {
    // use local paths for packages in order to transpile them, link them together,
    // and avoid duplication of modules
    packages.forEach(
      (pkg) =>
        (config.resolve.alias[`@nrdy-marketing-engine/${pkg}`] = path.resolve(
          __dirname,
          `../${pkg}/`
        ))
    );

    return {
      ...config,
      module: {
        ...config.module,
        rules: config.module.rules.concat([
          {
            test: /\.svg$/,
            use: ['@svgr/webpack'],
          },
          {
            test: /\.ya?ml$/,
            use: 'js-yaml-loader',
          },
        ]),
      },
    };
  },
  images: {
    domains: ['llt.imgix.net'],
    loader: 'imgix',
    path: 'https://llt.imgix.net/v1/',
  },
};
