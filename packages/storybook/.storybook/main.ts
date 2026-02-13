import type { StorybookConfig } from '@storybook/nextjs';
import { readdirSync } from 'fs';
import path from 'path';

const packages = readdirSync(path.resolve(__dirname, '../..'), {
  withFileTypes: true
}).filter(dir => dir.isDirectory()).map(dir => dir.name);

const isSvgRuleSetRule = (rule: any): boolean => rule?.test?.test?.('.svg');

const config: StorybookConfig = {
  stories: ['../../**/*.stories.@(js|jsx|ts|tsx|mdx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    '@storybook/addon-a11y',
    {
      name: 'storybook-addon-swc',
      options: {
        enable: true,
        enableSwcLoader: true,
        enableSwcMinify: true,
        swcLoaderOptions: {},
        swcMinifyOptions: {},
      },
    },
  ],
  framework: '@storybook/nextjs',
  typescript: {
    check: false,
    checkOptions: {},
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      propFilter: prop => prop.parent ? !/node_modules/.test(prop.parent.fileName) : true
    }
  },
  webpackFinal: async (config, {
    configType: _configType
  }) => {
    config.plugins?.push(
      new (require('@vanilla-extract/webpack-plugin').VanillaExtractPlugin)(),
    );

    // `configType` has a value of 'DEVELOPMENT' or 'PRODUCTION'
    // You can change the configuration based on that.
    // 'PRODUCTION' is used when building the static version of storybook.

    // Webpack compiles for the client side, but it will try to compile server-side imports
    // so we can mock the ones that cause problems, like newrelic
    if (config.resolve) {
      config.resolve.alias = {
        ...config.resolve.alias,
        newrelic: path.resolve(__dirname, '../../../__mocks__/newrelic')
      };
      config.resolve.fallback = {
        ...config.resolve.fallback,
        https: false
      }

      // use local paths for packages in order to transpile them, link them together,
      // and avoid duplication of modules
      packages.forEach(pkg => {
        if (config.resolve) {
          config.resolve.alias = {
            ...config.resolve.alias,
            [`@nrdy-marketing-engine/${pkg}`]: path.resolve(__dirname, `../../${pkg}/`)
          }
        }
      });
    }

    if (config.module?.rules) {
      // modify storybook's file-loader rule to avoid conflicts with svgr
      const fileLoaderRule = config.module.rules.find(isSvgRuleSetRule);
      if (typeof(fileLoaderRule) === 'object') fileLoaderRule.resourceQuery = { not: [/svgr/] },

      config.module.rules.push({
        test: /\.html$/,
        loader: 'raw-loader'
      }, {
        test: /\.svg$/,
        enforce: 'pre',
        resourceQuery: /svgr/,
        use: ['@svgr/webpack']
      }, {
        test: /\.ya?ml$/,
        use: 'js-yaml-loader'
      });
    }

    // Return the altered config
    return config;
  },
  docs: {
    autodocs: true
  },
  env: {
    NEXT_PUBLIC_DATOCMS_PROXY_ENDPOINT: 'https://api.vtstaging.com/v2/cms/content',
    NEXT_PUBLIC_VT_API_ENDPOINT: 'https://api.vtstaging.com',
    NEXT_PUBLIC_VT_WWW_ENDPOINT: 'https://www.vtstaging.com'
  }
};

export default config;
