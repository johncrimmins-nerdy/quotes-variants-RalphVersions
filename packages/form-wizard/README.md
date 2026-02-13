# Form wizard

package that provides a <Form /> component + form / panel contexts

## Form
gives you access to the form component that will render a form given the appropriate steps


### How to use it
it takes the following properties:
* formMetaprops: Record
* steps: StepData[];
* initialData?: Record;

with initialData being optional.

```
function Button({
  className = '',
  ...,
}: ButtonProps) {

  ...

  return (
    <>
      <Form formMetaprops={...} steps={...} initialData={...} />
      <ButtonUnstyled className={classes} onClick={handleClick}>
        ...
      </ButtonUnstyled>
    </>
  );
}

export default Button;
```
