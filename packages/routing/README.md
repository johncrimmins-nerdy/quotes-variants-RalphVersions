# Routing

Functions and components to help manage context relating to the current route and to middleware.

## Middleware

The middleware function can be exported as `{ middleware }` to add its functionality to Nextjs.
In doing so, any requests coming in will go through the middleware and reap its benefits.

## Routes

The `/router/routes.ts` file defines our list of known routes. Nextjs *doesn't need this* in order
to render pages, but in doing so we can add important metadata about any group of requests
matched by a regex, or rewrite them to a different internal path.

When defining a route, specify a `match` regex along with any optional groups. Then specify
an `nspSlug` for the request, with optional dynamic match groups using `$`.

## Headers

Any routes that are handled by the middleware automatically get special headers added to the
request. A component can access these anywhere in the React tree (server components only)
using `import { headers } from 'next/headers'` and then `headers().get(name)`.

The headers we can access include:

Name | Description | Example value
-----|-------------|--------------
x-nsp-slug | The NSP model and slug retrieved from the router | `nme_page/:subject-tutors`
x-nme-route | The name of the matched route | `subjectGallery`
x-nme-route-{x} | Each named match group from the current route | `x-nme-route-subject: 'math'`
x-nme-url | The current full URL | `https://www.varsitytutors.com/math-tutors?page=2`
x-nme-path | The current path | `/math-tutors`
x-nme-params | All query string params as a single string | `page=2`
x-nme-param-{x} | Each query param as a single item | `x-nme-param-page: '2'`

### Example of accessing this information

```tsx
import { headers } from 'next/headers';

async function SubjectInfo() {
  const subject = headers().get('x-nme-route-subject');
  const subjectData = await fetch(`/api/subjects/${subject}`);
  return (
    <div>{subjectData.display_name}</div>
  )
}
```
