# Security System Bundle Builder

A React (TypeScript) + Tailwind CSS rebuild of a multi-step security-system bundle
builder, based on a Figma design. Left side: a 4-step accordion product builder.
Right side: a live review panel that stays in sync with every selection.

## Tech stack

- React + TypeScript (Vite)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- No state library — a single custom hook (`useBundleState`) holds all app state
- No backend — data is served from a local JSON file (`src/data/products.json`)

## Run locally

```bash
git clone <repo-url>
cd <repo-folder>
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  types.ts              # Product / Variant / Step types
  data/
    products.json       # all product data — single source of truth
    steps.json           # the 4 accordion steps
  icons/                 # step header SVG icons
  hooks/
    useBundleState.ts    # state, derived data (totals, review lines), localStorage
  components/
    QuantityStepper.tsx
    VariantSelector.tsx
    ProductCard.tsx
    AccordionStep.tsx
    ReviewPanel.tsx
  App.tsx
public/
  images/                # product photos
```

## Key decisions & trade-offs

- **Data-driven, single component per concern.** Every product renders through one
  `ProductCard`; nothing is hardcoded per product. Adding a product is a JSON edit,
  not a code change.
- **Per-variant quantities.** Each color variant of a product is tracked independently
  (e.g. Red ×2 and Blue ×0 of the same camera are separate counts). The card's stepper
  is bound to whichever variant is currently active; switching color just changes which
  count the stepper is looking at, it doesn't reset or merge anything.
- **"N selected" and the card's selected-border** are based on the total quantity across
  _all_ variants of a product, not just the currently displayed variant — so a card can
  still show as "selected" while its visible stepper reads 0.
- **Review panel and product cards share the same quantity setter**, so keeping them in
  sync required no extra glue code — they read and write the same state.
- **"Save my system for later" saves on click only**, not on every change, per the task
  wording. It writes the full selection state to `localStorage`; on load, the app
  restores it automatically if present.
- **Variant chip selected-styling is intentionally not implemented** — the task
  explicitly said not to worry about that visual state, only the underlying behavior.
- **Steps 2–4 (Plan / Sensors / Extra Protection) card content is inferred.** None of
  the provided reference screenshots show these steps expanded — only their entries in
  the review panel were visible. Their product data was reconstructed from what's shown
  there (Cam Unlimited, Sense Motion Sensor, Sense Hub, MicroSD Card).
- **The "as low as $X/mo" financing line is a static value**, not computed — no formula
  for it was derivable from the given design.
- **Totals use a consistent `unitPrice × qty`** calculation across every line item. Some
  numbers in the reference design don't multiply out perfectly on their own (they look
  like placeholder values), so exact per-item reverse-engineering was skipped in favor
  of one consistent rule.

## Not finished / known gaps

- Full responsive fidelity across all breakpoints shown in the reference design is
  still in progress.
- Pixel-exact fidelity pass against Figma (colors, spacing, corner radii) is ongoing as
  final assets get dropped in.
