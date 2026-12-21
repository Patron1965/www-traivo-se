# Project rules

- Keep the industry-to-Brain URL and editable prefill in `src/lib/industry-brain.ts`; never auto-submit the prefilled description, so visitors control what they send.
- Brain and brain-route must not persist visitor conversations, website URLs, objects or route results; keep content in request/page memory only to preserve the anonymous trial.
- Google Maps geocoding/routing runs only in the `brain-route` edge function, which requires a Supabase session (anonymous sign-in is enough) and caps input at 25 objects, so the Maps gateway is never an open proxy.
- Object-list parsing, polyline decoding and route-savings math live in `src/lib/route-objects.ts` with tests beside it.

- Email uses Lovable managed sending; keep the signed auth hook named `auth-email-hook` and use `@lovable.dev/email-js` 0.17.0 or newer, without queues or cron, because managed delivery owns dispatch and retries.
- Contact submissions go through `submit-contact`, which validates and stores before sending a fixed notification; never accept a recipient or template from the browser, to prevent arbitrary email sending.
