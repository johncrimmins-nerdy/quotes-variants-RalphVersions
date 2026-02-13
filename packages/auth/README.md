# Auth

Contains functions for managing authentication on the server. Currently it includes a authenticated endpoint, which is the `vtwa/v5/leads/:id` endpoint.

## Architecture overview

Currently we use two infra services, `cognito` and `secrets_manager`. Cognito is used to authenticate against an Oauth2 server, which grants tokens based on the oauth2 authentication framework.

The service operation diagram can be seen bellow:

[Diagram](https://app.diagrams.net/?libs=general;aws4#G1BSsCAsaTfeo-w0fAFt6fHmjDH3UzmiJA)

## Local Setup

Make sure to pass a `vt_authentication_token` as a cookie to the request, to authenticate it, or mock the Secrets Manager response.
