# Error Handling

Handles all client-side error logging and handling for NME.

## Logging errors

The following function can be used anywhere in a React app to log errors appropriately.

```ts
import { logError } from '@nrdy-marketing-engine/error-handling';
logError('This is an error!')
```

## Catching component errors

We have an `<ErrorBoundary>` to catch component errors, but be aware that this is only
useful on client-side components, as React and NextJS do not have the ability to catch
server-side rendered component errors.

## Catching server-side errors

If you want to catch server-side errors, you have to use `try...catch`.
Otherwise you'll simply get a 500 error page, and the error will be logged automatically
to NewRelic.

Do not `import 'newrelic'` within components, as this will pull in all server-side
logic for NewRelic. You should separate server-side and client-side packages, and only
import newrelic within server-side code such as `getServerSideProps`.
