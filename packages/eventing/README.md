# Eventing

## Purpose

If you need events to be thrown and caught within a complex system of React components, this package
makes it easier for you, by providing an `EventEmitter` and an `EventEmitterContext`.

Set up a container with an `EventEmitter` and `<EventEmitterContext.Provider>`.
Subscribe to events from the emitter for the lifetime of the container component. Then have your
child components grab the emitter via `useContext` and fire events.

## EventEmitter API

| Method | Description |
|------|-----|
| `subscribe(name, fn)` | Subscribes to an event by name with a callback function. Returns a subscription object with a function *unsubscribe()* which can be used for clean up. |
| `emit(name, data)` | Sends an event with the given name and any optional data for the callback function to receive. |

## Example

```tsx
import { EventEmitter, EventEmitterContext } from '@nrdy-marketing-engine/eventing';
 
function Container() {
  const [emitter] = React.useState(new EventEmitter);

  React.useEffect(() => {
    const subscription = emitter.subscribe('EVENT', () => {
      console.debug('EVENT was fired.');
    });
 
    return () => subscription.unsubscribe();
  }, [emitter]);

  return (
    <EventEmitterContext.Provider value={emitter}>
      { children }
    </EventEmitterContext.Provider>
  );
}

function ChildComponent() {
  const emitter = React.useContext(EventEmitterContext);
  return (
    <button onClick={() => emitter.emit('EVENT')}>Emit!</button>
  );
}
```
