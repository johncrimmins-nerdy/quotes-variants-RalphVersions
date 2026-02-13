# Storybook

We use [Storybook](https://storybook.js.org/docs/react/writing-stories/introduction) to provide:

1. the means to develop and test components in isolation so we don't have to fill NSP with test pages, or wait for vt-cms-proxy updates;
2. auto-generated visual documentation for other developers;
3. a link between design and engineering, as we build out atoms and organisms;
4. a service to demo components outside the context of a page at https://www.vtstaging.com/nme/storybook

## Getting Started

```
npm run storybook
```

Storybook will automatically pull in documentation for your component and its props, but only if
you `export default MyComponent;` on a separate line.

```js
// Do not do this
export default function MyComponent() { ... }

// Do this
function MyComponent() { ... }
export default MyComponent;
```

## Plugins

### Snapshots

[Storyshots](https://storybook.js.org/addons/@storybook/addon-storyshots) will automatically
generate snapshots of our components when we create storybook files for them! In most cases, this
means we do not need to manually take snapshots in Jest tests, and we automatically get a smoke test
for every component we add to storybook.

### Accessibility

Accessibility testing is encouraged. We use `@storybook/addon-a11y` which adds an accessibility tab
to the Canvas page, where you will see any accessibility warnings for a component.

Some users may have trouble showing the control panel, as noted in [this comment](https://github.com/storybookjs/storybook/issues/12481#issuecomment-883319986).
Usually toggling with the <kbd>D</kbd> key helps.

### Figma

We use [storybook-addon-designs](https://storybook.js.org/addons/storybook-addon-designs) to link stories
to Figma files, if provided. To link a component, add the `parameters.design` field.

```jsx
export const Default: StoryObj<typeof Button> = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/LKQ4FJ4bTnCSjedbRpk931/Sample-File",
    },
  },
  args: { ... },
};
```
