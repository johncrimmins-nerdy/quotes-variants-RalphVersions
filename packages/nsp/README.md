# NSP

## DatoCMS Fetching

This package is used to query the DatoCMS Proxy. You can use it to query a single item or even a selection of queries.

### Fetch one item
```js
import { fetchNspData } from '@nrdy-marketing-engine/nsp';

const nspData = await fetchNspData({ model: 'nme_page', slug: 'my-page' });
// => { "nmePage": { "body": [ ... ], "hero": [ ... ], ... } }
```

### Fetch multiple items
```js
const nspData = await fetchNspData(
  { model: 'nme_page', slug: 'my-page' },
  { model: 'lead_form_i18n' },
);
// => { "nmePage": { ... }, "leadFormI18n": { ... } }
```

### Fetch for a specific locale
```js
const nspData = await fetchNspData({ model: 'nme_page', slug: 'my-page', locale: 'fr_CA' });
// => { "nmePage": { "body": [ ... ], "hero": [ ... ], ... } }
```

The `model` corresponds to the .graphql file stored in vt-cms-proxy, while the `slug` is inserted as a variable and typically corresponds to the slug field in DatoCMS. Note that any GraphQL variables can be sent in the request, and some queries do not use slugs.

## Providing NSP data to pages

Use the pairing of `<NspProvider>` and `useNspContext` to provide NSP data to a page and its components.

```jsx
<NspProvider value={nspData}>
  <Components />
</NspProvider>
```

```jsx
function MyComponent() {
  const nspData = useNspContext();
  return <>{nspData.leadForm.slug}</>;
}
```

## Environment variables

All environment variables are set in the `.env` files in the root project folder.

## Testing VT CMS Proxy locally

To test changes you are making to VT CMS Proxy, you can just run it locally and instruct NME to point to it.

```bash
# ~/dev/vt-cms-proxy
docker-compose up --build

# ~/dev/nrdy-marketing-engine
NEXT_PUBLIC_DATOCMS_PROXY_ENDPOINT=http://localhost:3000/dv/v2/cms/content NEXT_PUBLIC_DATOCMS_PREVIEW=1 npm run dev

# Too much of a mouthful? We've got a script that will do it for you.
npm run dev:local:proxy
```

With the above set up you will get the following:

- http://localhost:3000 — VT CMS Proxy API
- http://localhost:3001 — Nerdy Marketing Engine
- http://localhost:8001 — DynamoDB Admin for viewing the cached data
- http://localhost:8002 — Swagger for testing the API manually
