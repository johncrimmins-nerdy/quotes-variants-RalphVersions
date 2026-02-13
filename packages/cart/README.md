# Cart

These package pertains to the checkout experience

# Checkout Information

## Checkout Dev Setup

Inside of `.env` you will find an environmental variable called `NEXT_PUBLIC_BRAINTREE_TOKEN` this token is used
to connect to the Braintree API. You can get a token of your own by making a post request to `https://www.vtstaging.com/api/v3/payment/token`. This can be done via curl or inside of postman and it should return to you a token that can then be used inside of the env variable. Please be sure to be connected to VPN when making this request.

You also need to ensure that your localhost file is setup to point to `www.vt.local` and `vt.local` so that you can access the site locally and be able to make requests to our staging servers without getting cors errors. see [Why do I need to run this project on www.vt.dev?](https://github.com/varsitytutors/nrdy-marketing-engine#why-do-i-need-to-run-this-project-on-wwwvtdev)

The general flow of our checkout process can be seen in in this [Lucid chart](https://lucid.app/lucidchart/5797870b-1cd3-4c8d-9d28-1838d9b4e5ed/edit?from_internal=true).

example url: `http://www.vt.local/membership/checkout?catalogItemId=4bc915af-0cf0-4cab-831b-3c0dbabea4f5`

## How do I sign in?

You can do this in a variety of ways.
* you can create a new account (the checkout process is fully functional and will allow you to create a new user by filling out the form).
* you can sign in to an existing staging account
* you can impersonate a user via the [impersonation tool](https://www.vtstaging.com/impersonate_user).
  * then grab the vt_authentication_token from the page cookies.
  * `Dev tools -> application -> cookies -> staging domain -> vt_authentication_token`
  * open up the checkout url for your local dev.
  * save your token into the cookies for you www.vt.local domain.
    * you can also do it via console by executing the following `document.cookie = "vt_authentication_token=your_token_here";`

This is an example url that can be used locally to get to the checkout experience. The catalogItemId was grabbed from the [catalog of
items we have at VT](https://internal.vtstaging.com/item-catalog/index.html). The CatalogItemId is used within the checkout experience to
show the client the correct item they should be checking out for.

If you try to access the checkout page without a catalogItemId you will be redirected to an unprocessable cart page that redirects you back home.

## Attempting to checkout

In dev and in staging you can use (any of these test credit cards)[https://stripe.com/docs/testing] to be able to fill out the payment boxes
as long as you add an expiration date after today's date and a cvv that is 3 digits long this won't give you trouble in staging nor dev. However in production this isn't available

## Ghost Inspector Tests

We also have ghost inspector tests for our checkout setup and can be found here.

[NME - Checkout - Staging - Hourly](https://app.ghostinspector.com/suites/654d2d7b4ee1df25e0c65f7b)

[NME - Checkout - Production - Hourly](https://app.ghostinspector.com/suites/654d35874ee1df25e0c81c8b)

These tests are intended to ensure the checkout experience is behaving the way we expect it to, and to also ensure that when we add new features to the checkout experience we don't break any of the existing functionality.

## Jurisdiction Based Pricing

Link to general flow https://varsity.atlassian.net/wiki/spaces/MKTGW/pages/98533465/Implementation

### The jurisdiction pricing of an item relies one one of two things;

the jurisdiction value of the client and if the item that is being purchased is coming from a quote, the jurisdiction_id value of the quote.
If the jurisdiction value is between 1-93 (inclusive)then it is considered a US jurisdiction, 94-99 is considered Canadian, and 100 is British.
Anything else is considered US.

### How does the jurisdiction play a role into the pricing of the item?

if the user is in a jurisdiction other than US, we must fetch the items prices that can be used for checkout. `/v1/prices?item_ids=${itemId}` is the endpoint we use.
Now, if the prices array contains a price point with a jurisdiction that matches client or the quote jurisidiction_id and use that value as the price point for checkout.

### what happens if the item  doesn’t have a price in the jurisdiction of the client?

This means it will default to US version of the item.What happens of the client jurisdiction id differed from the quote jurisdiction?The quote jurisdiction will take precedence and would be considered first.

### Where does the user get redirect to after checkout?

The user will land on the /membership/welcome page. From here the user can either create a new student or indicate that they are the only user for now.
After deciding from one of the 2 possible paths, the user will be redirected respectively.

`CRP Flow -> '/my-learning/tutors/new'`

`My Learning Flow -> '/my-learning/profile/select'`

These flows are based off user student data and the subscription data that belongs to the user.
If the user has a subscription (from all their possible subscriptions) that includes a set of tutoring hours, and the user has students that are not currently
assigned to a tutor, then the user will be redirected to the `CRP flow`.

If the user has a subscription that does not include tutoring hours, or the user has has students that have already been assigned to a tutor, then the user will be redirected to the `My Learning Flow`.
