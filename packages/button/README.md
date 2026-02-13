# Button

Renders a standard clickable button, by default it renders a primary button on a light underlay, but we also have secondary buttons and dark underlays.

Buttons can be rendered in a variety of styles.
## Button (<Button ... />) props

| Prop    | Type | Description |
| --------|------|-------- |
| **children** | ReactNode | children to render on the button|
| **className** | string | any additional classes to be added to the button wrapper|
| **disabled** | boolean | whether the button is disabled or not|
| **loading** | boolean |  whether the button is in a loading state|
| **onClick** | () => void | callback for on click functionality |
| **text** | string | text that that should be in the button|
| **trigger** | `get-started` | kind of trigger for the button|
| **underlay** | Underlay | (light or dark) whether the surface the button is going to be placed on is light or dark|
| **variant** | `primary` or `secondary` | types of variants for the buttons |

```jsx
<Button>Hello</Button>
<Button variant="secondary">Pink button</Button>
<Button loading>Showing a spinner</Button>
<Button underlay='dark'>underlay is dark</Button>
```

A button will emit a click event to the current `EventEmitterContext` which can be caught
higher up the stack. For regular events, you can just use `onClick`.

```jsx
function Container() {
  const [emitter] = useState(new Emitter);

  useEffect(() => {
    const subscription = emitter.subscribe('CLICK', () => {
      /* a button was clicked */
    });

    return () => subscription.unsubscribe();
  }, [emitter])

  return (
    <EventEmitterContext.Provider value={emitter}>
      <ChildComponent>
        <Button>Click me</Button>
      </ChildComponent>
    </EventEmitterContext.Provider>
  )
}
```
