# Project rules

- Keep the industry-to-Brain URL and editable prefill in `src/lib/industry-brain.ts`; never auto-submit the prefilled description, so visitors control what they send.- Brain visitor data (conversations, objects, routes) is written only by edge functions with the service role into tables with RLS and no client policies; visitors never read it back.
- Google Maps geocoding/routing runs only in the `brain-route` edge function, which requires a Supabase session (anonymous sign-in is enough) and caps input at 25 objects, so the Maps gateway is never an open proxy.
- Object-list parsing, polyline decoding and route-savings math live in `src/lib/route-objects.ts` with tests beside it.
