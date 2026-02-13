import { camelCase, upperFirst } from '@s-libs/micro-dash';
import React from 'react';
import getComponentMap from './get-component-map';
import getModel from './get-model';

jest.mock('next/dynamic', () => ({
  __esModule: true,
  default: (callback) => callback() as React.ReactElement,
}));

[
  'button-block',
  'card-view-container',
  'faq-accordion',
  'card-view-block',
  'grid-block',
  'grid-container',
  'html-container',
  'media-block',
  'testimonial-container',
  'two-column-container',
].forEach((component) => {
  it(`returns a dynamic ${component}`, async () => {
    const Component = await getComponentMap()[getModel({ _modelApiKey: component })];
    expect(Component.name).toEqual(upperFirst(camelCase(component)));
  });
});

[
  ['testimonial-content-block', 'testimonial'],
  ['text-container', 'structured-text'],
].forEach(([component, renderedComponent]) => {
  it(`renders ${renderedComponent} for ${component}`, async () => {
    const Component = await getComponentMap()[getModel({ _modelApiKey: component })];
    expect(Component.name).toEqual(upperFirst(camelCase(renderedComponent)));
  });
});
