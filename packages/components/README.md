## Documenting Components

We use [Storybook](https://storybook.js.org/docs/react/writing-stories/introduction) to document components
and provide examples. Whenever creating or updating a component, add a file in `/stories/Component.stories.tsx`
and then test it with storybook.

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

### Component Snapshots

[Storyshots](https://storybook.js.org/addons/@storybook/addon-storyshots) will automatically
generate snapshots of our components when we create storybook files for them! In most cases, this
means we do not need to manually take snapshots in Jest tests, and we automatically get a smoke test
for every component we add to storybook.

### Automated Storybook Testing

At the time of writing, we do not run automated tests within storybook, however we do compile storybook on
CI to avoid regression failures, ensuring that Storybook compiles successfully and that the components can be tested
in a browser.
