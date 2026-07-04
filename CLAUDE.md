# Maison Noir — Luxury Perfume E-Commerce (Phase 1: UI/UX Only)

## What this is

A fully clickable, fully designed, fully responsive UI/UX prototype of a luxury
fragrance e-commerce platform, built against **mock data only**. No real backend,
no live network calls (except FlexSearch, which is client-side by design). Every
screen must look and feel finished — loading/empty/error/success states, motion,
responsiveness, accessibility — even though nothing behind it is real yet.

Track 2 (a separate, later effort) wires this UI to real APIs, Firebase, and
payment gateways. Do not blend the two: if a task seems to need real backend
logic, stub it and mark it `// TRACK2: ...`.

## Brand identity

"Boutique noir" — obsidian black, aged brass, bone/ivory paper, oxblood accents.
All colors are semantic CSS custom properties in `src/styles/tokens.css`
(`--color-*`, `--shadow-*`, `--radius-*`), consumed via Tailwind v4 `@theme`
tokens (`bg-primary`, `text-text-muted`, `shadow-luxe`, etc.) — **never hardcode
hex values in components.** Light/dark themes both exist; dark is the default
via `prefers-color-scheme`, and `useTheme()` + `data-theme` attribute lets users
override.

Fonts: `Cormorant Garamond` (display/headings) + `Inter` (body), loaded via
Google Fonts in `index.html`.

Product/hero/blog/avatar imagery is **generated SVG placeholders** in
`public/images/{products,hero,blog,avatars,nav,store}/` — there is no real
photography in Phase 1. Reference these paths directly in `<img>` tags; don't
introduce external image CDNs.

## Stack & conventions

- React 19 + TypeScript (strict) + Vite + Tailwind CSS v4 (CSS-first `@theme`, no `tailwind.config.js`)
- Redux Toolkit: **UI-state only** (`src/store/slices/*`) — cart/wishlist/compare/recentlyViewed
  are treated as local client state (not "server state"), since Phase 1 has no server;
  they simulate optimistic UI patterns that Track 2 will later back with real mutations.
- TanStack Query: available via `AppProviders`, for when a page wants query-shaped
  loading/error states against mock handlers (not required everywhere).
- Axios client skeleton in `src/api/client.ts` — no live `baseURL` yet.
- FlexSearch (`src/lib/search/`) is the one real, fully-working piece of logic:
  a `Document`-type index built once (lazily, on first search-open) over
  products/blog/faqs, exposed via `useSearch()`. Components never touch
  FlexSearch directly — only the hook.
- Framer Motion is the animation standard. Animate only `transform`/`opacity`
  (see Motion below). Lenis (`SmoothScrollProvider`) drives inertia scrolling.
- Path aliases: `@/*` → `src/*` (configured in both `vite.config.ts` and
  `tsconfig.app.json`). Never use relative `../../../` imports.
- ESLint (flat config, `eslint.config.js`) + Prettier (`prettier-plugin-tailwindcss`
  for class sorting). Run `npm run lint` / `npm run format`.

## Mock data layer

`src/mocks/fixtures/*` — static typed data (products, brands, blog, faqs,
collections/categories, testimonials, store locations). `src/mocks/handlers/*` —
async functions with simulated latency (`sleep()`) that mirror the **exact
function signatures** the real API layer will use in Track 2 (e.g.
`getProducts(filters)`, `getProductBySlug(slug)`). When Track 2 arrives, these
handler bodies swap for `apiClient.get(...)` calls — call sites don't change.

Product data is generated deterministically (seeded PRNG in
`src/mocks/generators/random.ts`) so prices/ratings/reviews are stable across
reloads. Core products are hand-authored concepts (name, brand, family, notes,
description); a second batch is templated from the same concept shape for
catalog depth — see `src/mocks/fixtures/products.ts`.

## Module build order

Building batch by batch per the spec (each batch = full desktop/tablet/mobile +
all interaction states before moving on):

- **A — Foundation & Shell**: tokens, Header/MegaMenu/Footer/MobileNavDrawer,
  global UI primitives (`src/components/ui/*`), 404, Maintenance. ✅ done.
- **B — Storytelling & Discovery**: Home, About, Our Story, Sustainability,
  Ingredients, Blog, Store Locator.
- **C0 — Search Infrastructure**: FlexSearch index + `useSearch()` + results UI.
  Core infra done; still need the dedicated Search Results page and PLP/Help
  Center integration.
- **C — Shopping Core**: Shop/PLP, Categories, Collections, Brands, PDP, Quick
  View, Compare, Wishlist.
- **D — Authentication**: Login, Register, Forgot/Reset Password, OTP, 2FA
  (UI only, no real OAuth).
- **E — Customer Account**: Dashboard, Profile, Addresses, Orders, Payments,
  Loyalty, Coupons, Gift Cards, Wallet, Security.
- **F — Cart & Checkout**: Mini Cart, Cart, Checkout flow, payment result
  states (all mock-flag-driven).
- **G — Support & Legal**: Live Chat (mock thread, shell already built in
  `ChatWidget`), Help Center, FAQs, legal pages.

## Motion rules (Section 10A of the spec)

- Animate only `transform` and `opacity`. For "glow"/"shadow deepens" effects,
  animate the opacity of a separate absolutely-positioned layer — never animate
  `box-shadow` itself per-frame.
- Hover scale caps at 1.02–1.05. Rotation stays single-digit degrees.
- Every animation needs a `prefers-reduced-motion` fallback:
  - Ambient/looping (floating bottle, particles, Ken Burns) → disabled entirely.
  - Reveal animations → shortened to a plain opacity fade.
  - Cursor-reactive (magnetic buttons, tilt, spotlight) → disabled entirely.
  - `useReducedMotion()` hook + global CSS safety net in `src/styles/base.css`
    cover this; component-level motion should still branch on the hook for the
    nuanced cases above (not just rely on the CSS override).
- Motion intensity is **not uniform** — it tracks the batch's emotional weight:
  Full immersion (B) → Balanced (C0/C) → Restrained (D) → Restrained-balanced (E)
  → Most restrained (F, conversion clarity over spectacle) → Minimal (G).

## Known trade-offs / things to revisit

- `Accordion` animates `height: auto` via Framer Motion, which is a layout-
  triggering exception to the transform/opacity rule — standard practice for
  this pattern, kept deliberately.
- lucide-react no longer ships brand/social icons (Instagram/Facebook/X) —
  custom SVGs live in `src/components/icons/SocialIcons.tsx`.
- `LinkButton` (in `src/components/ui/Button.tsx`) exists because `Button` is a
  `motion.button` and can't cleanly support an `asChild`-style polymorphic API
  without a Slot primitive we don't depend on. Use `LinkButton` for
  button-styled internal navigation; use `Button` for actual `<button>` actions.
