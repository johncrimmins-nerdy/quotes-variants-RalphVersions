import { ThemeProvider } from '@nrdy-marketing-engine/theming';
import '@nrdy-marketing-engine/theming/src/components/container/index.css';
import '@nrdy-marketing-engine/theming/styles/global.css';
import { INITIAL_VIEWPORTS } from '@storybook/addon-viewport';
import { Parameters } from '@storybook/react';
import { setConfig } from 'next/config';
import React from 'react';
import { JssProvider } from 'react-jss';
import './storybook.css';

/* If we need to set environment variables for use in Storybook, set them here... */
setConfig({ publicRuntimeConfig: {} });

const customViewports = {
  desktopView: {
    name: 'Desktop',
    styles: {
      width: '1440px',
      height: '960px',
    },
  },
  mobileView: {
    name: 'Mobile',
    styles: {
      width: '375px',
      height: '816px',
    },
  },
}

export const parameters: Parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  layout: 'fullscreen',
  viewport: {
    viewports: {
      ...INITIAL_VIEWPORTS,
      ...customViewports,
    },
  }
}

const generateClassName = (rule, styleSheet) =>
  `${styleSheet.options.classNamePrefix}-${rule.key}`;

const withJssProvider = (Story, context) => (
  <JssProvider generateId={generateClassName}>
    <Story {...context} />
  </JssProvider>
);

const withThemeProvider = (Story, context) => (
  <ThemeProvider>
    <Story {...context} />
  </ThemeProvider>
);

export const decorators = [withThemeProvider, withJssProvider];