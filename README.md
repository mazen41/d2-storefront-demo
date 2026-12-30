# D2 — Retail Storefront & Catalogue Checkout (Demo)

Functional fictional demo for Mazen's review. **Nobody contacted. No prospect branding, photos, prices or claims.** Store «دار الأناقة» / Dar Al-Anaqa, branches مدينة نصر + الإسكندرية, all products/prices/orders fictional and labelled demo in the UI. Seed is resettable from Admin (owner role).

## Run
`npm install && npm run build && npm start`

## Demo admin cheat-sheet (demo only — rotate/remove before any prospect showing)
- Owner: `owner@demo.local` / `demo1234`
- Branch staff (Nasr City): `branch@demo.local` / `demo1234`
- Role switch is available inside admin for presentation.

## What works
AR RTL default + EN toggle, USD approximate display toggle; home, catalogue search/filter (category/size/in-stock)/sort; product detail size×colour with per-branch stock, sold-out + last-piece states, sold-out notify-me capture, size guides, one name-customizer product with per-letter live price; cart with promo codes (WELCOME10, ANAQA100, expired OLD2025 error state), free-shipping threshold; guest checkout (name, Egyptian mobile validation, email, governorate delivery fees for 10 governorates, pickup branch, COD/deposit/card demo methods); order confirmation number; tracking by order number + phone; WhatsApp confirmation link with no real number claimed.
Admin: dashboard KPIs + low-stock-by-size, orders queue with status flow (stock decrements on confirm, restores on cancel), products/price/sale editing + add product, per-branch stock editing reflected in storefront, customers-lite, notify-me list, promo codes, shipping/settings (USD rate, free threshold, governorate fees), reports, activity log + notifications log, owner vs branch-staff roles.
Seed: 28 fictional products / ~140 variants (S–XXL, shoes 40–45, ring sizes, silver category), prices 350–3,900 EGP, 5 sale items, 18 historical orders, 9 notify requests, 3 promos, 10 shipping zones.

## Stack honesty / persistence
This showable demo is **one Next.js app**. State persists in the browser's `localStorage` (key `d2-v1`) — admin changes reflect in the storefront in the same browser; it is not multi-user, not a server database, and clearing site data/reset restores the seed. **Laravel/MySQL is NOT running in this demo.**

## Client-ready mapping (Phase 3 §D2-E/F)
Laravel API + Next.js frontend + MySQL (+Redis queues/cache). Core tables: `tenants, users, roles, branches, categories, products, product_images, variants, branch_stock, stock_movements, customers, customer_addresses, carts/cart_items, orders, order_items (price/name snapshots), order_status_history, promo_codes, shipping_zones, notify_requests, customizer_options, order_item_customizations, pages/banners/faq, audit_logs, notifications_log`. Tenant_id on tenant-owned tables; stock/orders/staff scoped by branch; catalogue/prices tenant-wide. Auth: customer guest checkout + optional account, admin RBAC (owner/branch/content); REST API with idempotent order submit; object storage for images; WhatsApp deep links core, WhatsApp API/SMS notifications and Paymob/Fawry-type deposit payment links as client-merchant integrations; SEO/OG/sitemap + image optimisation on public catalogue.

## Presentation gate
Mazen reviews first. PC Instagram bio-link recheck for any "none found" target before showing to a prospect. Demo credentials must not be left with a prospect.
