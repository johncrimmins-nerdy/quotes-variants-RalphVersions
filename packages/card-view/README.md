# Card View

Components that can render different kinds of cards as grids or carousels. Both `CardViewContainer`
and `CardViewBlock` are provided, for their respective use cases. (Container for a full-width
page-level item, block for an item inside another component.)

You can specify the default view (grid or carousel) for mobile, tablet and/or desktop.
You can also specify the number of columns to use, which applies to both grid and carousel.

```tsx
return (
  <CardViewContainer
    items={[
      // items can be NspComponents
      { _modelApiKey: 'price_card', ... },
      { _modelApiKey: 'button_card', ... },
      // or regular JSX components
      <div>Hello</div>,
      <div>Goodbye</div>
    ]}
    mobileColumns={1}
    mobileView='carousel'
    tabletColumns={2}
    tabletView='grid'
    desktopColumns={3}
    desktopView='grid'
  >
);
```
