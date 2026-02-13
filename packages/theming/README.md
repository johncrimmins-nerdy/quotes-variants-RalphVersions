# Theming

Theming scripts and styles for nrdy-marketing-engine.

<!-- TOC -->

- [Theming](#theming)
  - [Getting Started](#getting-started)
  - [Styling components](#styling-components)
  - [Theming](#theming)
  - [Frequently Asked Questions](#frequently-asked-questions)
    - [I need to extract styles to reduce duplication](#i-need-to-extract-styles-to-reduce-duplication)
    - [I need some arbitrary CSS that is not covered by Tailwind's defaults](#i-need-some-arbitrary-css-that-is-not-covered-by-tailwinds-defaults)
    - [I am bringing in a third-party component that needs its classes styled](#i-am-bringing-in-a-third-party-component-that-needs-its-classes-styled)
    - [I need buttons inside my component to have a different color](#i-need-buttons-inside-my-component-to-have-a-different-color)

<!-- /TOC -->

## Getting Started

Since we use TailwindCSS for theming, you can make things easier by installing the appropriate
plugin for your editor environment.

- [TailwindCSS for JetBrains](https://plugins.jetbrains.com/plugin/15321-tailwind-css)
- [TailwindCSS for VS Code](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)

Then just import the necessary files into your project and you're ready to go!

```js
// tailwind.config.js
module.exports = require('@nrdy-marketing-engine/theming/tailwind.config.js');

// postcss.config.js
module.exports = require('@nrdy-marketing-engine/theming/postcss.config.js');

// app.tsx
import '@nrdy-marketing-engine/theming/styles/global.css';
```

## Styling components

No need for CSS Modules. Components are styled by applying tailwind classes directly to them.

```tsx
function MyComponent() {
  return (
    <div className="rounded p-6 shadow-lg">
      I am a rounded, shadowed card!
    </div>
  )
}
```

## Theming

Themes cascade by internal use of CSS custom properties as well as JavaScript. To apply the current
theme, use the `*-background`, `*-text`, `*-primary`, `*-secondary` Tailwind color helpers.

To change the theme for a component, you can use the `<Theme>` component wrapper.

```tsx
function MyComponent() {
  return (
    <Theme theme={{ primaryClor: 'red' }}>
      <div className="text-primary">The primary color is now red.</div>
    </Theme>
  );
}
```

If you need to access the current theme further down, you can `useThemeContext` which provides
not just the theme but some useful helpers.

```tsx
function MyComponent() {
  const themeContext = useThemeContext();
  return themeContext.isDarkBackground ? 'The background is dark!' : 'The background is light!';
}
```

## Frequently Asked Questions

### I need to extract styles to reduce duplication

Do not create new classes, instead extract duplicate styles into new _components_. Use the `twMerge`
utility function to merge classes together and remove duplicates.

```tsx
import { twMerge } from 'tailwind-merge';

function Card({ children, className }) {
  return <div className={twMerge("rounded p-6 shadow-lg", className)}>{children}</div>;
}

function MyComponent() {
  return (
    <>
      <Card>I am a rounded, shadowed card!</Card>
      <Card>I too am a rounded, shadowed card!</Card>
      <Card className="p-8">I have more padding!</Card>
    </>
  )
}
```

### I need some arbitrary CSS that is not covered by Tailwind's defaults

Tailwind has support for [arbitrary values](https://tailwindcss.com/docs/adding-custom-styles#using-arbitrary-values)
via \[square brackets\], which even includes arbitrary selectors.

Note that arbitrary selectors are a rare need, usually the [`group:` modifier](https://tailwindcss.com/docs/hover-focus-and-other-states#styling-based-on-parent-state) is sufficient for this.

```tsx
function MyComponent() {
  return (
    <>
      <div className="pr-[7px]">Exactly 7px right padding</div>
      <div className="shadow-[2px_2px_0_0_red]">A custom red shadow</div>
      <div className="[&>span]:text-red-400">The span child is <span>red</span></div>      
    </>
  )
}
```

### I am bringing in a third-party component that needs its classes styled

If a third-party component applies its own classes and requires you to style them, then you
will have to add those classes to the `global.css` file. Do add comments to explain the
purpose of the class.

```css
@layer components {
  /* We are using a module called `dropdown` that needs to be red for whatever reason. */
  .dropdown {
    @apply bg-red-400;
  }
}
```

### I need buttons inside my component to have a different color

If a component changes the styling of its sub-components we say that it is changing the _theme_.
In that case, the correct process would be for a component to set its style properties to
change the current theme variables.

```tsx
import { Theme } from '@nrdy-marketing-engine/theming';

function DarkComponent() {
  return (
    <Theme theme={{ primaryColor: 'white', backgroundColor: 'black' }}>
      <Button variant="primary">Click me</Button>
    </Theme>
  )
}
```
