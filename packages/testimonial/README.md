# Testimonial

Provides customers and formatting for testimonial blocks and containers. The basic testimonial component
is rendered as:

```jsx
<Testimonial content="I love it" name="Bob" />

/* render with an avatar image instead of quotation mark */
<Testimonial content="I also love it" name="Sally" image={sallyAvatar} />
```

We also expose a `TestimonialContainer` which can be used as a top-level container section. As such
it renders the text slightly larger and adds support for footer structured text.

```jsx
<TestimonialContainer content="Here is a more impactful testimonial" name="Bob" />
```
