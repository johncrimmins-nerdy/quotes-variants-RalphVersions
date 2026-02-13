# Tracking Package

This includes a `track` method that allows you to feed it tracking details whenever you want to track specifi

It also includes a few hooks that help you initialize tracking procedures for components and DOM elements you need to
track page interaction events for.

# track
```ts
type TrackEventNameType = keyof DocumentEventMap | TrackingCustomEvents;

track = async (eventName: TrackEventNameType, args: any, tracker = defaultTracker)
```
[List of document events](https://microsoft.github.io/PowerBI-JavaScript/interfaces/_node_modules_typedoc_node_modules_typescript_lib_lib_dom_d_.documenteventmap.html)

This method is exported out of this package to allow you to fire off a tracking event whenever necessary. it will accept an event name of the type expressed above, and any event details can be taken as arguments(`args`). You can provide your own tracker or use the default action tracker setup in the package.

```ts
  track('lead-form', {
    category: 'form_wizard_panel',
    target: `formWizard_${currentPanel.stepName}_complete`,
    label: `formWizard_${currentPanel.stepName}_complete`,
  });
```



## useDomTracking
The `useDomTracking` hook returns a ref that can be used to track a specific dom element.
You will have to pass in an event into the hook.

### How to use it

Call the `useDomTracking` hook with an appropriate event parameter inside of the method that
renders the component you want to track which will return a ref,
then add the ref to an element.

```tsx
function Button({
  className = '',
  ...,
}: ButtonProps) {

  ...

  const clickTrackable = useDomTracking('click');

  return (
    <>
      <ButtonUnstyled className={classes} ref={clickTrackable} onClick={handleClick}>
        ...
      </ButtonUnstyled>
    </>
  );
}

export default Button;
```

## useScrollTracking
The `useScrollTracking` hook initializes listeners on the window and the document for scrolling.

### How to use it
Call the `useScrollTracking` hook inside of what renders the component you want to track scrolling of.


```tsx
function Button({
  className = '',
  ...,
}: ButtonProps) {

  ...

  useScrollTracking();

  return (
    <>
      <ButtonUnstyled className={classes} data-dom-trackable="click" onClick={handleClick}>
        ...
      </ButtonUnstyled>
    </>
  );
}

export default Button;
```
### usePageLoadTracking
The `usePageLoadTracking` hook initializes a listener on the window for `load`

### How to use it
call the `usePageLoadTracking` hook inside of what renders the component you want to track load of.
and the hook will add a listener to the window


```tsx
function Button({
  className = '',
  ...,
}: ButtonProps) {

  ...

  usePageLoadTracking();

  return (
    <>
      ...
    </>
  );
}

export default Button;
```
