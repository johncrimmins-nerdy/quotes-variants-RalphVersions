# Not Implemented

A component for handling when other components are not implemented. In development it will render a suitable placeholder, in production it will render nothing.

```tsx
if (!expectedModels.include(_modelApiKey) ) {
  return <NotImplemented model={_modelApiKey} />;
}
```
