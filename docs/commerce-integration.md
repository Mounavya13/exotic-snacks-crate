# Commerce integration

## Observed source

The original public JavaScript bundle and network responses show a custom React storefront backed by same-origin JSON APIs. The guest checkout presents Stripe as its payment processor. The audit did not identify Shopify, a public SDK, a merchant API contract or a staging host. The production source storefront remained unchanged.

| Area | Observed source calls | Phase 2 status |
| --- | --- | --- |
| Collections and products | GET /api/categories, /api/products/page, /api/products/:slug and /api/products/lookup | Build-time catalog snapshot reviewed against the public source. All customer-facing routes and navigation run locally. |
| Customer session | /api/auth/me, /api/auth/refresh, /api/auth/login, /api/auth/register, /api/auth/logout, /api/auth/profile and /api/auth/password | Account routes and support contact are available. Authentication requires merchant authorization, API/session configuration and a staging environment. |
| Cart | Original cart UI updates client state and looks up product data | Local persistent cart with quantities capped against the snapshot and an estimated subtotal. Authoritative validation is required at checkout. |
| Checkout | GET /api/checkout/config, POST /api/checkout/session, verification at /api/checkout/verify | A guest checkout was observed through the original form without submitting payment. The new page reviews cart items and displays the checkout availability status. |
| Order management | Protected account and orders routes plus checkout verification | Order status requires the merchant integration. No order record is created by the local frontend. |

The production source responded 403 to cross-origin catalog and checkout-config requests carrying the local preview origin. That boundary was respected. Browsers never send customer credentials, payment details, account requests or order submissions to the old storefront from this build.

## Merchant approval and configuration needed

1. Confirm the official commerce API and approve a staging frontend origin. Supply staging API documentation covering the catalog, account/session operations, validation errors, cart lines, shipping, tax, checkout session and order status. Specify the approved same-origin routing or credentialed CORS configuration, session cookie attributes, and any CSRF handling.
2. Provide staging customer test accounts or an approved registration process. Customer authentication credentials go only to the authorized API. Merchant keys remain in merchant-controlled server or deployment secret storage.
3. Authorize the existing Stripe Checkout handoff. The merchant backend must validate products, inventory, quantities, taxes, shipping and authoritative prices on the server, create the session with its Stripe credentials, and return the supported hosted payment URL. Configure authorized success and cancellation destinations for the new frontend.
4. Confirm the merchant's Stripe webhook, idempotency and order-management behavior, including paid, failed, expired, duplicate and retried events. Only show order confirmation after backend verification. Exercise the test-mode flow before enabling payments in production.

Existing newsletter and careers controls did not have a verified submission endpoint. Careers inquiries use the public contact email. A mailing service and a job application endpoint can be added after the merchant supplies their approved workflows.


[Stripe-hosted Checkout documentation](https://docs.stripe.com/checkout/quickstart) · [Stripe fulfillment and webhook guidance](https://docs.stripe.com/checkout/fulfillment)
