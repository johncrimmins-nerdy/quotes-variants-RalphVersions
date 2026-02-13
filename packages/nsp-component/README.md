# Nsp Component

A package that concerns itself with all available NSP components that can be rendered. It provides `<NspComponent>` which can accept a JSON payload from NSP and render the appropriate component(s).

## NspComponent

NspComponent accepts NSP components as JSON data with a component named by either a `_modelApiKey`...
(e.g. `text_container`) or a `__typename` (e.g. `TextContainerRecord`). The NspComponent
receives this data and dynamically generates components.

```tsx
const data = { _modelApiKey: 'text_container', theme: {}, content: { ... } };
return <NspComponent {...data}>;
```

## NspContainers

At the top level of a page we typically have a `body` modular content field which holds
an array of blocks, which are called "containers". These define the main sections of a page
and can be themed. In order to handle the rendering and theming of these sections, we have
the `NspContainers` component.

```tsx
const items = [{ _modelApiKey: 'text_container' }, { _modelApiKey: 'grid_container' }, ...];
return <NspContainers items={items}>;
```

## NspContainerProvider

Each section of a page listens for events raised from controls, and can then perform actions
such as showing a lead form. The `NspContainerProvider` component handles the transitioning
between the section content and anything that might replace it, such as the lead form.

## filterKnownComponents

If we try to render a component that does not exist, we will get a 500 error. Therefore we
need to filter out any components we do not support — except on development where we should
allow the stack trace to be present.
