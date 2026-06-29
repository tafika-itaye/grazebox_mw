# Server-only functions

These API route handlers power the ordering portal's **server** features:
order storage, the PayChangu/mobile-money payment webhook (auto-confirming
payments), and the evening digest endpoint.

GitHub Pages is a **static** host and cannot run them, so they live here,
outside `src/app`, and are excluded from the static export.

## To enable (on a Node host like Vercel or Render)

1. Move each file back under `src/app/api/...` restoring its original path:
   - `orders.route.ts` → `src/app/api/orders/route.ts`
   - `paychangu-webhook.route.ts` → `src/app/api/webhooks/paychangu/route.ts`
   - `digest.route.ts` → `src/app/api/digest/route.ts`
2. Remove `output: "export"` from `next.config.mjs`.
3. Swap the in-memory store in `src/lib/orders.ts` for a real database.
4. Set the env vars in `.env.example` (PayChangu keys, `DIGEST_SECRET`, etc.).
