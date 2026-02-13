# Newrelic

Adds newrelic capability to a page. Typically you have used the `with-browser-timing-header`
module in your server-side props to generate the Newrelic timing header and then send it to
your page.

```tsx
function Page({ browserTimingHeader }) {
  return (
    <>
      <Newrelic browserTimingHeader={browserTimingHeader} />
      Rest of the page goes here...
    </>
  )
}
```
