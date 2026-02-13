# Grid Container

A grid container is a component at the top level of a page which organizes its child components
in a grid view which can change at different breakpoints.

| Property | Description |
|----------|-------------|
| columns  | Defines the grid columns at various breakpoints, by specifying values for `{ mobile, tablet, desktop }` |
| items    | The list of items to render in the grid, which can be NSP components, React elements, or strings |
| itemLayout | An array of objects that define the number of columns and rows that each item should take up, as `{ mobile_cols, mobile_rows, ... }` |

For more details, see the source file or Storybook component.
