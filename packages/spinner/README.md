# Spinner

Renders a simple spinner which is used to indicate indeterminate progress.

```jsx
return (
  <div>
    <p>Loading. Please wait.</p>
    <Spinner/>
  </div>
)
```

Like most components it accepts Tailwind classes, which can be used for custom size and position.

```jsx
return (
  <div className="relative">
    This div has a small spinner overlaid in its center.
    <Spinner className="absolute left-1/2 top-1/2 -ml-2 -mt-2 h-4 w-4"/>
  </div>
)
```
