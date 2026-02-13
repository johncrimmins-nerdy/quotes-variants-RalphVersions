# Screenshot Tests

Screenshot tests are written in [Playwright](https://playwright.dev/) + [Percy](https://docs.percy.io/docs/playwright)
and live in the /src folder.

You will need a DatoCMS API token to read the list of NME pages, and a Percy token to take screenshots.

```
DATOCMS_API_TOKEN=xx PERCY_TOKEN=yy npm test
```

## Workflow

Currently, Percy is set up (via Github Actions) to take screenshots on the master branch
only and to notify the team in Slack if a page has visually changed, in order not to exhaust
our bandwidth.

Notifications come into the #nme-notifications channel. NME may not be deployed to master
until screenshots have been reviewed and approved.
