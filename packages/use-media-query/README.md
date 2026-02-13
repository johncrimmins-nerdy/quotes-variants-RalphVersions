# useMediaQuery

It can be necessary to render a component in different ways depending on the current viewport,
which the `useMediaQuery` hook gives us.

```tsx
const [isDesktop] = useMediaQuery('1024px');
```

Since media queries only render on the client side, an optional second parameter is used
to specify the query's default value at SSR time (defaults to false).

```tsx
const [isDesktop] = useMediaQuery('1024px', true);
```
