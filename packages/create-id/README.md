# Create Id

Creates a unique ID at runtime for single-use IDs, particularly useful for ARIA labels.
Since this will generate a new ID every time, it is generally a good idea to store it in state.

```tsx
const [uniqId] = useState(createId());

return <>
  <label id={uniqId}>Hello</label>
  <a aria-labelledby={uniqId}/>
</>;
```
