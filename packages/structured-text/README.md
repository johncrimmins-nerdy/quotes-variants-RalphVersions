# Structured Text

Adds support for StructuredText blocks and components for NME. To render Structured Text,
use the `<StructuredText>` component, supplying the structured text object to the `content`
property.

```tsx
function MyComponent({ content }) {
  // assumes that `content` is a StructuredText field from NSP
  return (
    <StructuredText content={content} />
  )
}
```

If your content is optional but you need to wrap the structured text in other elements
that are to be conditionally rendered based on the presence of the content, you can use
the `isContentPresent` helper function.

```tsx
function MyComponent({ heading, content, footer }) {
  return (
    <>
      {isContentPresent(content) && (
        <WrapperComponent>
          <StructuredText content={heading} />
        </WrapperComponent>
      )}

      <StructuredText content={content} />
      <StructuredText className='my-6 text-center' content={footer} />
    </>
  )
}
```
