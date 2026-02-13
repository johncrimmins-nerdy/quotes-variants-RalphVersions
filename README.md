# Nerdy Marketing Engine
[![Quality Gate Status](https://sonarqube.nerdy-core.com/api/project_badges/measure?project=nrdy-marketing-engine&metric=alert_status&token=sqb_c063c95bec49177c223fdb187386bad0f4cdbf23)](https://sonarqube.nerdy-core.com/dashboard?id=nrdy-marketing-engine)
[![GA Tests](https://github.com/varsitytutors/nrdy-marketing-engine/actions/workflows/testing.yml/badge.svg)](https://github.com/varsitytutors/nrdy-marketing-engine/actions/workflows/testing.yml)

Next.JS service for marketing and e-commerce pages.

<!-- TOC -->

- [Nerdy Marketing Engine](#nerdy-marketing-engine)
  - [Setup](#setup)
    - [Prerequisites](#prerequisites)
    - [Getting Started](#getting-started)
    - [Committing Changes](#committing-changes)
  - [Development](#development)
    - [Common Tasks](#common-tasks)
    - [Advanced Tasks](#advanced-tasks)
    - [Dev Server Recipes](#dev-server-recipes)
    - [Checkout Dev Setup](#checkout-dev-setup)
  - [Why do I need to run this project on www.vt.dev?](#why-do-i-need-to-run-this-project-on-wwwvtdev)
    - [Environment Variables](#environment-variables)
      - [Client-side vs Server-side](#client-side-vs-server-side)
    - [Packages](#packages)
    - [Assets](#assets)
  - [Testing](#testing)
    - [Unit Tests](#unit-tests)
    - [Screenshot Tests](#screenshot-tests)
    - [A/B Tests](#ab-tests)
    - [Storybook](#storybook)
  - [Formatting](#formatting)
    - [Prettier & Linting](#prettier--linting)
    - [Starting with Docker](#starting-with-docker)
      - [Testing VT CMS Proxy](#testing-vt-cms-proxy)
  - [Deployment](#deployment)
    - [Staging Deployment](#staging-deployment)
    - [Reverting deployment](#reverting-deployment)
  - [Troubleshooting](#troubleshooting)
    - [Tailwind is not showing styles for components in my new package](#tailwind-is-not-showing-styles-for-components-in-my-new-package)
    - [Error: Only absolute URLs are supported](#error-only-absolute-urls-are-supported)
    - [Error: API Error: still failed after retries](#error-api-error-still-failed-after-retries)

<!-- /TOC -->

## Setup

### Prerequisites

- Install [Node](https://github.com/varsitytutors/vt-dev/wiki/Dev-Environment-Setup#install-nvm--specify-node-version) via NVM
  - current node / npm versions can be found [here](https://github.com/varsitytutors/nrdy-marketing-engine/blob/master/package.json#L6)
  - <strong>NOTE</strong>: if you don't match the versions of the project you might encounter weird errors with installing / running test / etc...
- Add personal [`VT_GITHUB_TOKEN`](https://wiki.internal.varsitytutors.com/index.php/GitHub_Packages) to enable the installation of our private GitHub packages.
- Add personal `GEMFURY_TOKEN` to get blueshift-ui packages. Contact @rodrigo.scoma.do.nascimento, @richard.miller, @vtc.marcelo.rydel, @rich.cain, @jonathon.armstrong to get it.
- Set up Prettier in your editor as per [Prettier & Linting](#prettier--linting) below

### Getting Started

1. Clone the repo (typically in `~/dev`)
   ```
   git clone git@github.com:varsitytutors/nrdy-marketing-engine.git
   ```
2. Go into the project directory
   ```
   cd nrdy-marketing-engine
   ```
3. Install all modules.
   ```
   npm install
   ```
4. Start the server in development mode on port 80
   ```
   npm run dev -- -p 80
   ```

### Committing Changes

The process is the same as most other MEX repositories:

1. Check out a new branch prefixed with the JIRA ticket
   ```
   git checkout -b MEX-10123-my-changes
   ```
2. Commit and push your changes. It's a good idea to fix lint errors before pushing.
   ```
   npm run lint:fix && git commit -a
   git push origin HEAD
   ```
3. Create a new Pull Request and post it to [#mex-pr](https://nightwatch.slack.com/archives/CJDE1KCGJ)

## Development

### Common Tasks

Command      | Description
:----------- | :-----------------------------------------------------------------------------------
`npm run dev`                | Starts the development app server on localhost:3000
`npm run lint:fix`           | Runs the linter, fixes simple linting errors and writes Prettier fixes
`npm test`                   | Runs unit tests, Note: Some date-related tests may fail in the local environment due to timezone issues; however, this does not affect the CI/CD process.
`npm run storybook`          | Starts the local Storybook server for previewing and documenting components

### Advanced Tasks
Command      | Description
:----------- | :-----------------------------------------------------------------------------------
`npm run add-package`        | Easy way to add a new workspace package with template files
`npm run add-component`      | Easy way to add a new component to a given package
`npm run analyze`            | Analyzes the Webpack build dependencies for both server and client
`npm run dev:local:proxy`    | Starts up a Docker build with the local app AND vt-cms-proxy linked together
`npm run build`              | Precompiles the optimized production app
`npm start`                  | Starts the optimized production app server
`npm run lint`               | Runs the linter, checks Prettier formatting and Typescripts
`npm test -- --watch`        | Runs unit tests in watch mode
`npm test -- -u`             | Runs unit tests and update snapshots

### Dev Server Recipes

```bash
# Run the app on http://localhost:3000
npm run dev

# Run the app on http://www.vt.local assuming your hosts file has this domain added
# `sudo  -- sh -c 'echo "127.0.0.1 www.vt.local" >> /etc/hosts'`
npm run dev -- -p 80

# Change the values of specific environment variables
# (e.g. change NSP environment, turn off "preview" mode of content)
NEXT_PUBLIC_DATOCMS_ENVIRONMENT=your-environment-name NEXT_PUBLIC_DATOCMS_PREVIEW= npm run dev

# Use a different .env file
npx env-cmd -f .env.st npm run dev

# Run on http://www.vt.local port 80 while connecting to a locally running vt-cms-proxy
NEXT_PUBLIC_DATOCMS_PROXY_ENDPOINT=http://localhost:3000/dv/v2/cms/content npm run dev -- -p 80

# Run on http://www.vt.local port 80 with a braintree token so we can test checkout
NEXT_PUBLIC_BRAINTREE_TOKEN="$(curl --location --request POST 'https://www.vtstaging.com/api/v3/payment/token' | jq -r '.token')" npm run dev -- -p 80
```

## Why do I need to run this project on www.vt.dev?
Because this project communicates with APIs that request information from apps like `vtwa` which do not accept incoming requests from `localhost / localhost:3000` and you will get `CORS` issues in your development experience.

* preferrable you can run this project with the following command `npm run dev -- -p 80` and as long as you have the following
inside of your /etc/hosts (or gasmask host file if you use gasmask) you should be able to access the site at `www.vt.local` and `vt.local`
```
  127.0.0.1         vt.local account.vt.local www.vt.local
```
* Alternatively: To get `vt.dev` for NME you can do it by running `vt start nrdy-marketing-engine`
  * This will start up NME with the docker file inside of `vt-dev/docker`
* Then it will try to feed the hydration static assets (/_next/static) through vt.dev too so you have to setup the asset prefix inside of the `.env` file
    * `NEXT_PUBLIC_ASSETS_DOMAIN=https://www.vt.dev/assets/nrdy-marketing-engine`
* that should resolve your assets not being loaded for NME when the project is running on vt.dev

### Environment Variables

Environment variables are stored in the `.env` files in the root. The appropriate file is loaded into environment using [env-cmd](https://www.npmjs.com/package/env-cmd).

#### Client-side vs Server-side

It's important to remember that Next.JS has different stages that the code runs at: _build-time_, _server-side_ and _client-side_.

- Any environment variables prefixed with `NEXT_PUBLIC_` in the `.env` file will be processed at _build-time_ (during deployment) and made available to the browser at run-time.
- Any environment variables _not_ prefixed with `NEXT_PUBLIC_` in the `.env` file are considered sensitive and _not_ packaged in the client-side JavaScript. They are available at run-time for the server, such as in `getServerSideProps` functions.
- Any environment variables in `packages/organic/helm/templates/deployment.yaml` are installed on the server at deployment time and used by Next.JS on startup, such as in config files.

### Packages

This project is a **monorepo**, divided into packages each taking care of one distinct task.

- Packages live in `packages/` and include their own README file.

```bash
# Add a new package quickly
npm run add-package
npm run add-package my-package-name
npm run add-package my-package-name my-component-name

# Add a component, test and story, to an existing package
npm run add-component
npm run add-component my-package-name my-component-name
```

### Assets

If you want to use an image asset, you can drop it in the project and import it into your code. Imported assets can be used directly within a `next/image` Image component, or alternatively the imported object exposes `{ src, width, height }`.

```tsx
import meJpg from './me.jpg';
import Image from 'next/image';

function Me() {
  return <Image src={meJpg} />;
  // alternative...
  return <img src={meJpg.src} width={meJpg.width} height={meJpg.height} />;
}
```

SVGs are imported as file references like other images. If however you want to render the SVG inline, for example to inherit fill color and styling from the surrounding DOM, you can use the custom loader `@svgr/webpack`.

```tsx
import MeSvg from './me.svg?svgr';

function Me() {
  return <MeSvg className="fill-current" />; // renders <svg> and sets fill: currentColor
}
```

## Testing

### Unit Tests

Unit tests are written in [Jest](https://jestjs.io/) and live next to the files they are testing, as `my-component.test.ts`.

- Run all unit tests `npm test`
- Watch and auto-run changed tests `npm test -- --watch`
- Watch tests for a specific package `npm test -w packages/ab-test -- --watch`

Most packages also contain their own `jest.config.js` and `test` script, meaning that you can run `npm test` from a package folder to run its unit tests.

We aim for 100% code coverage, and expect that every component and library has an accompanying test file.

Code coverage can be found at the end after running `npm run test` in local terminal.

### Screenshot Tests

Screenshot tests run in the `screenshot` package, and can be invoked via the `npm run test:screenshot` script.

### A/B Tests

Our A/B testing service currently uses a very simple cookie-based approach.

When an A/B test is detected on any NSP page, the app checks for the presence of a cookie `abtest-${title}`, and if it does not find one, randomly buckets the user according to the percentages and sets the cookie. The system does not keep track of the total number of bucketed users, nor does it ensure that the bucket ratio is balanced appropriately.

For more details, including how the logic is handled, see [packages/ab-test/src/resolve-ab-test.ts](https://github.com/varsitytutors/nrdy-marketing-engine/blob/master/packages/ab-test/src/resolve-ab-test.ts).

### Storybook

We use Storybook for documentation and manual testing. Components with a `my-component.stories.tsx` file will get a dedicated test page and documentation in Storybook, which will also be deployed to https://www.vtstaging.com/nme/storybook

### Integration Tests (GhostInspector)

We also have integration tests running on [GhostInspector](https://app.ghostinspector.com/folders/62d87ea2e3896e4c0d4f02e5) with NME in the test suite name. Staging deployments will trigger the NME suites to run, and will fail on error.

While developing a new feature/page, we should also add ghost inspector tests and add the corresponding suite to the deployment workflow.

## Formatting

### Prettier & Linting

This repo uses [Prettier](https://prettier.io/docs/en/index.html) and [ESLint](https://eslint.org/docs/user-guide/getting-started) to maintain consistent quality and code-style across its contributors. It pulls in the shared Prettier config, [vt-prettier](https://github.com/varsitytutors/vt-prettier), for standardizing formatting across VT projects. We recommended that you [configure your editor](https://prettier.io/docs/en/editors.html) to run Prettier automatically, but you can also run it manually:

- Check for linting and formatting problems `npm run lint`
- Automatically fix linting and formatting problems `npm run lint:fix`

### Starting with Docker

Yes, you can run this app in Docker! It will perform a full build of the app and host it on http://localhost:3000

```bash
docker-compose up --build

# if you need to use a different env file...
ENVIRONMENT=st docker-compose up --build
```

#### Testing VT CMS Proxy
If you want to run [vt-cms-proxy](https://github.com/varsitytutors/vt-cms-proxy) locally too and wire them up together to test new NSP components and schema:

```bash
npm run dev:local:proxy

# or if you prefer not to use Docker, and wire it manually
NEXT_PUBLIC_DATOCMS_PROXY_ENDPOINT=http://localhost:3000/dv/v2/cms/content npm run dev
```

## Deployments

### Production Deployment

Follow this documentation when performing production deployments:
https://varsity.atlassian.net/wiki/spaces/Acquisition/pages/688587020/SOP+-+NME+deployments

### Staging Deployment
1. [Go to staging deployment under actions in github](https://github.com/varsitytutors/nrdy-marketing-engine/actions/workflows/st_deployment.yml)
2. Click on the Run Workflow drop-down menu on the right hand side
3. select your remote branch that you want to deploy to staging
4. click the Run Workflow CTA

### Reverting deployment

Rolling back a release is a quick and easy procedure. If an error has been deployed that results in an immediate
problem for users, it is best to rollback immediately in order to minimize blast radius.

1. Navigate to the `Production Deployment` filter in Github Actions, https://github.com/varsitytutors/nrdy-marketing-engine/actions/workflows/production_deployment.yml
1. Click on the release you want to push out again
1. Click the `Re-run all jobs` button which should trigger another production deployment

## Troubleshooting

A good rule of thumb is to try `rm -rf node_modules && npm i` to "start fresh", and then restart the app.

### Issues when first cloning repo

Some users have ran into issues the first time they clone the repo. The following steps should help in troubleshooting

1. Make sure your node and npm versions match what is in the package.json file.
2. If there are problems installing the correct node version on M1 Macs, refer to this guide https://devzilla.io/using-nodejs-14-with-mac-silicon-m1
3. Make sure that jest-transform-yaml matches what is in package.json as well, if this gets updated then our tests will fail.


### Tailwind is not showing styles for components in my new package

Tailwind searches all script files in your `src` folder for classes. The class must be written somewhere in your code, and cannot be dynamically concatenated.

### Error: Only absolute URLs are supported

This error is thrown whenever environment variables are missing, particularly for DATOCMS. Check that you have a `.env` file present and it is defining `NEXT_PUBLIC_DATOCMS_PROXY_ENDPOINT`

### Error: API Error: still failed after retries

If you are trying to run VT CMS Proxy locally with NME but cannot connect to DatoCMS, you may need to get an [API token from DatoCMS](https://nerdy.admin.datocms.com/admin/access_tokens/76841/edit) and provide `DATO_CMS_API_TOKEN` in the `.env` file for VT CMS Proxy.
