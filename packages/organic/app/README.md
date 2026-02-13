# App Router

The App Router is NextJS's new opt-in method for handling server vs client components,
and optimizing page bundle size. If you haven't read up on this new router and its unique
way of handling server-side fetching, it is suggested that you do so.

https://nextjs.org/docs/app

The `app/` folder is in stable release of NextJS but at the time of writing (2023-11-09)
the folder is still experimental within NME. For this reason, certain of our modules
and layouts have their own unique AppRouter-specific versions within this folder,
until we can take the time to organise everything and migrate over.

## Client vs Server Components

When hosting a page in the App Router, all components are considered "server" by default.
A server component _cannot_ use any client-side functionality or hooks such as:

- JavaScript event handlers
- useEffect
- useState

Any component that uses such functionality will show a NextJS error, the same goes for
importing any third-party module with client-side functionality (blueshift, mui, sliderJS, etc).

To resolve this you must put `"use client"` at the top of any component that needs to
run on the client. This will add the component to the bundle download, like a typical React app.

## Server-side vs Static Props

There is no longer any `getServerSideProps` function. Whether a page is static or dynamic is
handled implicitly by NextJS depending on what you do, whether you are fetching data,
handling cookies, headers, etc.

If you need to access [cookies](https://nextjs.org/docs/app/api-reference/functions/cookies)
and/or [headers](https://nextjs.org/docs/app/api-reference/functions/headers),
Next provides specific functions for that, along with [useParams](https://nextjs.org/docs/app/api-reference/functions/use-params)
and [usePathname](https://nextjs.org/docs/app/api-reference/functions/use-pathname).

## Fetching Data

https://nextjs.org/docs/app/building-your-application/data-fetching/fetching-caching-and-revalidating

To fetch data, a page or component should just use the regular `fetch` library directly within
the component function (i.e. not in `useEffect`). This will fetch the data on the server side.

All fetches are cached by their path so that multiple components can run the same fetch call
without incurring multiple true API calls. This still happens on the server-side.

### Fetching Data on the Client

If you need to fetch data on the client side for any reason (search box, checkout), NextJS
recommends to use a third-party library such as [SWR](https://swr.vercel.app/), as it has
its own cache layer so that multiple components can take advantage.
