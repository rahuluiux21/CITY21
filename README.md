# CITY21

Premium fashion and lifestyle commerce storefront.

## Development

```bash
npm install
npm run dev
```

## Newsletter

Newsletter signup uses the Resend contacts API. Configure these server-only
environment variables to enable it:

- `RESEND_API_KEY`
- `RESEND_AUDIENCE_ID`

Without both values, signup returns an explicit unavailable response and does
not report a false success. Newsletter addresses are sent only to the
configured Resend audience.

## Commerce preview

The storefront uses a small catalog in `src/lib/catalog.ts` to demonstrate
product discovery, variants, search, guest wishlist, bag, and checkout form
validation. Prices and stock are illustrative development data, not a live
offer. Bag, wishlist, and recent searches persist in the current browser only.
Checkout does not create an order or process a payment.

The product database, customer authentication, order management, shipping,
payment provider, and virtual try-on are not configured. Admin access remains
disabled until a real authentication and authorization service is connected.
Do not treat the preview catalog as production inventory.

`supabase/migrations/20261122000000_commerce_schema.sql` is a Supabase/Postgres
schema and RLS scaffold for a future integration. It has not been applied or
connected to this app. Configure a Supabase project, review the migration and
its policies, then apply it using the Supabase CLI before enabling customer or
admin operations. Payment/order creation must remain server-side and verify
provider webhooks before marking an order paid.

No additional environment variables are required for local browsing. To enable
newsletter subscription, configure the server-only `RESEND_API_KEY` and
`RESEND_AUDIENCE_ID` values above.
