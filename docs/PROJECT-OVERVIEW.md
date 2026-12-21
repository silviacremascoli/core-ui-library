# Core UI Library - Project Overview

## 📋 Summary

Core UI Library is a framework-agnostic component library built on a CSS-first design system architecture. Each component is implemented once in CSS and TypeScript, then exposed across **React**, **Vue**, and **Twig** frameworks.

**Status:** Actively maintained with 15 live components (Button, Input, Label, Fieldset, Typography, Icon, Container, Grid, Select, Textarea, Card, Checkbox, Radio, Modal, Image) and comprehensive documentation.

---

## 🎯 Project Goals

- **Single Source of Truth:** CSS design tokens drive all components
- **Multi-Framework:** React, Vue, and Twig implementations from shared code
- **Theming:** Tonal theming system with 5 built-in themes
- **Accessibility:** WCAG 2.1 AA compliance
- **Documentation:** Every component variant has usage guidance

---

## 📦 Current State

### ✅ Live Components

| Component | Status | Stories | Documentation |
|-----------|--------|---------|---------------|
| **Button** | ✅ Live | 14 stories | ✅ Complete |
| **Input** | ✅ Live | 11 stories | ✅ Complete |
| **Label** | ✅ Live | 9 stories | ✅ Complete |
| **Typography** | ✅ Live | 15 stories | ✅ Complete |
| **Icon** | ✅ Live | 10 stories | ✅ Complete |
| **Container** | ✅ Live | 9 stories | ✅ Complete |
| **Grid** (Row + Col) | ✅ Live | 5 stories | ✅ Complete |
| **Select** | ✅ Live | 8 stories | ✅ Complete |
| **Textarea** | ✅ Live | 10 stories | ✅ Complete |
| **Card** | ✅ Live | 8 stories | ✅ Complete |
| **Checkbox** | ✅ Live | 11 stories | ✅ Complete |
| **Radio** (+ RadioGroup) | ✅ Live | 15 stories | ✅ Complete |
| **Fieldset** | ✅ Live | 2 stories + autodocs | ✅ Complete |
| **Modal** | ✅ Live | 8 stories | ✅ Complete |
| **Image** | ✅ Live | 7 stories | ✅ Complete |

**Total: 142 documented story variants**

### 🚧 In Development

- **Forms:** Form
- **Surfaces:** Loader
- **Media:** Video
- **Feedback:** Alert, Toast, Progress

---

## 🎨 Design System

### Themes

| Theme | Description | Focus Color |
|-------|-------------|-------------|
| `default` | Neutral palette, suitable for any project | Terracotta (`#a84f36`) |
| `sage` | Green-based, organic feel | Sage green (`--cui-color-primary-active`, `#5c715e`) |
| `amber` | Warm, earthy tones | Deep amber (`--cui-color-warning`, `#9a5e00`) |
| `ocean` | Cool, professional | Ocean blue (`--cui-color-primary`, `#56899d`) |
| `midnight` | Dark mode optimized | Electric coral (`#ff4a57`) |

### Design Tokens

All visual properties are defined as CSS custom properties in `global.css` and `themes.css`:

- **Colors:** `--cui-color-primary`, `--cui-color-danger`, `--cui-color-text`, etc. (every token has `cui-text-*` / `cui-bg-*` / `cui-border-*` / `cui-fill-*` utilities)
- **Spacing:** `--cui-spacing-0` … `--cui-spacing-96` (0/2/4/6/8/10/12/16/24/32/48/64/80/96px), exposed as value-named utilities (`cui-p-12`, `cui-mt-48`, per-breakpoint `cui-px-sm-32`, …)
- **Typography:** `--cui-font-family`, `--cui-font-size-base` … `--cui-font-size-4xl`, per-variant tokens `--cui-font-size-{display1,display2,h1..h6}` (theme-rescalable without breaking `cui-text-*`), `--cui-line-height-compact/tight/normal/relaxed`
- **Border Radius:** `--cui-border-radius-md`, `--cui-border-radius-full`, etc.
- **Shadows:** `--cui-shadow-sm`, `--cui-shadow-md`, etc.
- **Transitions:** `--cui-transition-normal`, etc.
- **Grid:** `--cui-grid-gutter-x` (fluid: `clamp(1rem, 2.5vw, 1.5rem)`), `--cui-grid-gutter-y`, `--cui-grid-columns` (default 12)
- **Container caps:** `--cui-container-small/medium/large/full` (36/48/62/80rem); per-instance override via `--cui-container-max-width`
- **Fluid type scale:** `--cui-font-size-fluid-lg/xl/2xl/3xl/4xl` (clamp-based)

### Layout system highlights

- **Fluid, not stepped:** container width is `min(100%, cap)` and gutters are clamp-based — no breakpoint jumps in widths
- **CSS Grid rows** with native `gap` gutters (no negative-margin compensation)
- **Container queries:** `queryable` containers (`container-name: cui`) make every responsive grid class respond to the container's own width via `@container` rules (emitted alongside the viewport `@media` rules; breakpoints sm 576 / md 768 / lg 992 / xl 1200 / xxl 1400 px)
- **Utility classes** (`utilities.css` → `utilities/` partials: spacing, form, text, color, border, layout, sizing, effects): per-breakpoint spacing/flexbox/alignment/font-size/background (`cui-px-sm-32`, `cui-flex-row-lg`, `cui-mt-lg-0`, `cui-text-lg-2xl`, `cui-bg-lg-secondary`, …), auto margins, sizing (`cui-w-full`, px scale `cui-max-w-350` incl. per-breakpoint `cui-max-w-md-500`, …), borders (sides/styles/widths, per-breakpoint), full color-token coverage incl. `cui-fill-*` and `cui-hover-text-*`, `cui-underline`/`cui-text-balance`, `cui-object-cover`, `cui-aspect-square`, `cui-img-fluid`, `cui-text-muted`, `cui-text-fluid-*`, gradient backgrounds (`cui-bg-gradient-primary-secondary`, `cui-bg-page-gradient`)
- **Generated utilities:** `utilities/spacing.scss` and `utilities/sizing.scss` are compiled by Sass `@each` loops at build time (shared `$breakpoints` in `utilities/_config.scss`) — those rules should not be hand-written; spacing values mirror the `--cui-spacing-*` tokens in `global.css`, and every scale emits the same values at base and at each breakpoint (sm/md/lg/xl/xxl)

---

## 📁 Architecture

```
src/
├── design/
│   ├── global.css           # CSS custom properties (tokens)
│   ├── themes.css           # Theme definitions
│   ├── utilities.css        # @import index for the utility partials
│   └── utilities/           # spacing, form, text, color, border, layout, sizing, effects
├── components/              # Framework-agnostic core
│   ├── Button/              # Button.css + Button.types.ts
│   ├── Card/                # Card.css + Card.types.ts + Card.behavior.ts
│   ├── Checkbox/            # Checkbox.css + Checkbox.types.ts
│   ├── Container/           # Container.css + Container.types.ts
│   ├── Fieldset/            # Fieldset.css + Fieldset.types.ts
│   ├── Grid/                # Grid.css + Grid.types.ts (Row + Col)
│   ├── Icon/                # Icon.css + Icon.types.ts + Icon.registry.ts + Icon.lazy.ts
│   ├── Image/               # Image.css + Image.types.ts + Image.behavior.ts
│   ├── Input/               # Input.css + Input.types.ts
│   ├── Label/               # Label.css + Label.types.ts
│   ├── Modal/               # Modal.css + Modal.types.ts + Modal.behavior.ts
│   ├── Radio/               # Radio.css + Radio.types.ts
│   ├── Select/              # Select.css + Select.types.ts + Select.behavior.ts
│   ├── Textarea/            # Textarea.css + Textarea.types.ts
│   └── Typography/          # Typography.css + Typography.types.ts
├── react/                  # React adapters
│   ├── Button/
│   ├── Card/
│   ├── Checkbox/
│   ├── Container/
│   ├── Fieldset/
│   ├── Grid/
│   ├── Icon/
│   ├── Image/
│   ├── Input/
│   ├── Label/
│   ├── Modal/
│   ├── Radio/
│   ├── Select/
│   ├── Textarea/
│   └── index.ts
├── vue/                    # Vue adapters
│   ├── Button/
│   ├── Card/
│   ├── Checkbox/
│   ├── Container/
│   ├── Fieldset/
│   ├── Grid/
│   ├── Icon/
│   ├── Image/
│   ├── Input/
│   ├── Label/
│   ├── Modal/
│   ├── Radio/
│   ├── Select/
│   ├── Textarea/
│   └── index.ts
├── twig/                   # Twig templates
│   ├── Button/
│   ├── Card/
│   ├── Checkbox/
│   ├── Container/
│   ├── Fieldset/
│   ├── Grid/
│   ├── Icon/
│   ├── Image/
│   ├── Input/
│   ├── Label/
│   ├── Modal/
│   ├── Radio/
│   ├── Select/
│   ├── Textarea/
│   └── index.ts
└── stories/components/     # Storybook stories
    ├── controls/
    ├── display/
    ├── forms/
    ├── layout/
    ├── overlay/
    ├── surfaces/
    └── typography/
```

---

## 🎭 Component Details

### Icon Component

**Status:** ✅ Live with 2,100+ icons

- **Icon Registry:** All FontAwesome Free icons, loaded lazily — the registry lives in its own chunk (via `Icon.lazy.ts`), fetched on first icon resolution, so consumers that render no Icon component never download it
  - **Solid icons:** `plus`, `check`, `xmark`, `heart`, etc.
  - **Regular icons:** `heart-regular`, `envelope-regular`, `user-regular`, etc. (with `-regular` suffix)
  - **Brand icons:** `github`, `twitter`, `facebook`, `docker`, etc.
- **Sizes:** xs, sm, md, lg, xl, 2xl
- **Colors:** All theme colors supported
- **Features:** Link support, accessibility labels, decorative icon mode

**Usage:**
```tsx
<Icon icon="github" size="lg" color="primary" ariaLabel="GitHub" />
<Icon icon="heart-regular" size="md" />
<Icon icon="plus" asLink href="/add" ariaLabel="Add" />
```

### Button Component

**Status:** ✅ Live with 14 variants

- **Variants:** primary, danger, outline, ghost
- **Shapes:** default (8px), rounded (10px), pill (fully rounded)
- **Sizes:** small, medium, large
- **Features:** 
  - Text labels
  - Left/right icons
  - Icon-only buttons
  - Link buttons (renders as `<a>`)
  - Disabled state
  - Loading state
  - Full width
  - Custom icon sizing

**Icon Usage:**
```tsx
<Button iconLeft="plus">Add Item</Button>
<Button iconOnly iconLeft="heart-regular" ariaLabel="Like" />
```

### Input Component

**Status:** ✅ Live with 9 variants

- **Types:** text, date, time, search, email, password, number, tel, url
- **Shapes:** default, rounded, pill
- **Sizes:** small, medium, large
- **Validation States:** default, error, success; `errorMessage` renders an error message with `role="alert"`, referenced via `aria-describedby`
- **Features:**
  - Left/right icons
  - Clearable (with embedded clear button)
  - Full width
  - Disabled state
  - `required` support (native validation); the Input renders no visible label, so pair it with a `Label` that has `required` for the visible asterisk

**Usage:**
```tsx
<Input type="text" placeholder="Enter text..." shape="pill" />
<Input type="search" clearable iconLeft="magnifying-glass" />
```

### Label Component

**Status:** ✅ Live with 9 variants

- **Sizes:** small, medium, large
- **Weights:** normal, medium, bold, strong
- **Colors:** All theme colors
- **Features:**
  - Required field indicator
  - Disabled state
  - Visually hidden (screen-reader only)
  - Form association via `htmlFor`

### Fieldset Component

**Status:** ✅ Live with 2 stories + autodocs

- **Semantics:** native `<fieldset>` + `<legend>` — the legend is the group's accessible name, announced by screen readers as such; no `<legend>` is rendered when `legend` is empty
- **Styling:** the legend carries the Label classes (`cui-label cui-label--medium`), so group legends are visually identical to `Label`; `.cui-fieldset` only resets the UA fieldset chrome (`border: 0; margin: 0; padding: 0`)
- **Props:** `legend`, content (React `children` / Vue default slot / Twig `content` string), `disabled` (native: disables and announces the whole group, excluded from submission), `className`
- **Composition:** content is opaque — any library components can be grouped inside (Input, RadioGroup, Checkbox, …); the Storybook story demonstrates a mixed group

**Usage:**
```tsx
<Fieldset legend="Personal details">
  <Label htmlFor="name">Name</Label>
  <Input id="name" fullWidth />
  <Checkbox id="newsletter" name="newsletter" label="Subscribe to the newsletter" />
</Fieldset>
```

### Select Component

**Status:** ✅ Live with 8 stories

- **Options:** array of `{ value, label, disabled? }`; placeholder rendered as a disabled, hidden option
- **Sizes:** small, medium, large
- **Features:**
  - Associated `<label>` (with required asterisk) or `aria-label` fallback (`ariaLabel`)
  - `value` / `modelValue` preselection (Vue: `v-model` supported)
  - `required`, `name`, `id` props; SSR-safe auto-generated ids
  - Error state: `aria-invalid`, `role="alert"` message referenced via `aria-describedby`
  - Decorative custom arrow is `aria-hidden`; theme focus ring incl. `:focus-visible`

**Usage:**
```tsx
<Select label="Country" name="country" required options={[{ value: 'at', label: 'Austria' }]} />
```

### Textarea Component

**Status:** ✅ Live with 10 stories

- **Sizes:** small, medium, large
- **Features:**
  - Associated `<label>` (with required asterisk) or `aria-label` fallback (`ariaLabel`)
  - `rows`, `cols`, `placeholder`, `disabled`, `readOnly`, `required`, `name`, `id`; SSR-safe auto-generated ids
  - Error state: `aria-invalid`, `role="alert"` message referenced via `aria-describedby`
  - `maxLength` renders a character counter as a polite live region (`role="status" aria-live="polite"`)
  - Theme focus ring incl. `:focus-visible`

**Usage:**
```tsx
<Textarea label="Message" name="message" rows={8} required maxLength={500} />
```

### Checkbox Component

**Status:** ✅ Live with 11 stories

- **Sizes:** small, medium, large · **Variants:** default, accent, filled
- **Features:**
  - Native `<input type="checkbox">` with a custom visual box; the label wraps the input, so clicking the label toggles it and screen readers announce the pair
  - Indeterminate state exposed as `aria-checked="mixed"` (for "select some of many" parent checkboxes)
  - Error state: danger styling plus `aria-invalid`, with an optional `errorMessage` rendered with `role="alert"` and linked via `aria-describedby` (same pattern as Select/Textarea/Input); disabled, required and form value support
  - SSR-safe auto-generated ids (`useId()` in React and Vue, stable `id` recommended in Twig)

**Usage:**
```tsx
<Checkbox label="Accept terms" required name="terms" />
```

### Radio Component (Radio + RadioGroup)

**Status:** ✅ Live with 15 stories

- **Sizes:** small, medium, large · **Variants:** default, accent, filled
- **Features:**
  - Native `<input type="radio">` with a custom visual circle; the label wraps the input, so clicking the label selects it and screen readers announce the pair
  - RadioGroup: `role="radiogroup"` with a visible group label referenced via `aria-labelledby`; shared `name` gives native arrow-key navigation and form submission without JavaScript
  - Error state: danger styling plus `aria-invalid`, with an optional per-radio or group `errorMessage` rendered with `role="alert"` and linked via `aria-describedby` (same pattern as Checkbox/Select/Textarea/Input); the group message is linked to every option so it is announced once, not per radio
  - Focus ring on keyboard navigation only (`:focus-visible`, consistent with Checkbox and Button); disabled-checked state shares the Checkbox recipe (primary border and dot, secondary fill) in every theme
  - SSR-safe auto-generated ids (`useId()` in React and Vue, stable `id` recommended in Twig)

**Usage:**
```tsx
<RadioGroup
  label="Dosage form"
  name="dosage-form"
  options={[{ value: 'tablet', label: 'Tablet' }, { value: 'capsule', label: 'Capsule' }]}
  value="tablet"
  onChange={(value) => console.log(value)}
/>
```

### Card Component

**Status:** ✅ Live with 8 stories

- **Variants:** default (bordered), elevated (shadow), tinted (borderless, secondary background; lighter blue with white text in the midnight theme, WCAG AA) · **Sizes:** small, medium, large · **Padding:** none, small, medium, large
- **Features:**
  - Content grouping surface driven by the same design tokens as every component
  - Interactive mode renders `role="button"` with `tabindex="0"` and keyboard activation (Enter/Space) — built into the React and Vue adapters, `initCardKeyboard()` for Twig consumers
  - Use `interactive` only when the whole card performs one action; keep cards with multiple controls non-interactive

**Usage:**
```tsx
<Card variant="elevated" padding="large">Card content</Card>
```

### Modal Component

**Status:** ✅ Live with 8 stories

- **Sizes:** small, medium, large, full · **Positions:** center, top, bottom
- **Features:**
  - Dialog semantics: `role="dialog"`, `aria-modal="true"`, title associated via `aria-labelledby` (SSR-safe id, `aria-label` fallback)
  - Focus management: focus moves into the dialog on open and is restored to the triggering element on close; Tab is contained inside the dialog
  - Escape and outside-click closing (both optional); page scroll-locked while open
  - React/Vue: behavior built in · Twig: `initModal()` after rendering

**Usage:**
```tsx
<Modal isOpen={open} title="Confirm" onClose={() => setOpen(false)}>Content</Modal>
```

### Image Component

**Status:** ✅ Live with 6 stories

- **Fit:** cover (default), contain, fill, none, scale-down (object-fit) · **Radius:** none, sm, md (default), lg, full · **Loading:** lazy (default), eager · **Fetch priority:** `fetchPriority` high/low/auto (`fetchpriority` attribute, `high` for LCP hero images)
- **Features:**
  - `src` + `alt` required; `width`/`height` rendered as attributes to reserve space and prevent layout shift (pair with `fit` when both are set); `srcSet`/`sizes` pass through responsive-image attributes (variants generated at build time by the consumer's bundler; include 2x width-descriptor candidates for retina) · `decoding` defaults to `async`
  - Responsive by default (`max-width: 100%`), placeholder background tone while loading
  - Optional `lightbox`: the thumbnail becomes a real `<button>` trigger that opens a full-screen `role="dialog"` preview of `lightboxSrc` (defaults to `src`, for a higher-res file); focus moves to the close button on open and is restored to the trigger on close, Tab contained, Escape/backdrop/close-button dismissal, page scroll-locked while open — built into the React and Vue adapters, `initImageLightbox()` for Twig consumers
  - The lightbox close button uses the `Icon` component (`xmark`), size configurable via `lightboxIconSize` (default `xl`); in React/Vue the registry loads lazily, so call `loadIconRegistry()` at the app entry for a synchronous first render

**Usage:**
```tsx
<Image src="/img/thumb.png" alt="Project screenshot" width={320} height={210} lightbox lightboxSrc="/img/full.png" />
```


### Typography Component

**Status:** ✅ Live with 14 variants

- **Variants:** display1, display2, h1, h2, h3, h4, h5, h6, subtitle1, subtitle2, body1, body2, caption, overline (display variants render as h1)
- **Tags:** h1-h6, p, span, div, blockquote, small, strong, em
- **Features:**
  - Text alignment (left, center, right, justify)
  - Font weights (normal, medium, bold, strong)
  - Line heights (`lineHeight`: compact/tight/normal/relaxed) and text wrapping (`textWrap`: wrap/balance/pretty)
  - Theme colors
  - Truncation with ellipsis
  - No-wrap
  - Custom font families
- **Per-variant type tokens:** heading/display variants resolve `--cui-font-size-{display1,display2,h1..h6}`, so a theme can rescale a variant without affecting `cui-text-*` utilities

### Container & Grid (Layout)

**Status:** ✅ Live (9 + 5 stories)

- **Container**
  - `size`: small / medium / large / full — fluid max-width caps from `--cui-container-*` tokens; width = `min(100%, cap)`, so no breakpoint steps
  - `align` (left / center / right), `fluid`, `noPadding`
  - `queryable`: makes the container a CSS query container (`container-name: cui`) so descendant grid classes also respond to the container width via `@container` rules
  - `as` (render as any tag, e.g. `section`), `className`
  - Escape hatch: `--cui-container-max-width` per instance (inline style or utility class)
- **Row**
  - CSS Grid engine: `repeat(var(--cui-grid-columns, 12), minmax(0, 1fr))` with native `gap` gutters (`g`/`gx`/`gy` levels 0–5, per breakpoint)
  - `cols`–`colsXxl` equal columns per row; `auto` mode: `repeat(auto-fit, minmax(var(--cui-row-min-col, 16rem), 1fr))` — fully responsive without breakpoints
  - `alignItems`, `justifyContent`, `as`, `className`
- **Col**
  - `span` + `sm`/`md`/`lg`/`xl`/`xxl` (1–12 or `auto`); plain `Col` = full width (mobile-first stacking)
  - `offset*`, `order*`, `hide`, `hideBelow`, `showBelow` (container-aware visibility), `as`, `className`

**Usage:**
```tsx
<Container size="full" queryable>
  <Row alignItems="center" gLg={4}>
    <Col lg={6}>…</Col>
    <Col lg={6} hideBelow="lg">…</Col>
  </Row>
</Container>
```

---

## 🎯 Recent Changes

Full versioned history lives in **[CHANGELOG.md](https://github.com/silviacremascoli/core-ui-library/blob/main/CHANGELOG.md)** on GitHub

**At a glance:**

- **v0.4.4 (2026-12-13):** dark mode for every theme via `data-cui-mode=\"dark\"` (default/sage/amber/ocean dark palettes, WCAG contrast-audited); `body` page background follows the theme on `<html>`; Storybook Mode toolbar toggle previews any theme in dark; ocean focus ring unified to a single ocean-blue ring (terracotta dual ring removed)
- **v0.4.3 (2026-12-12):** Fieldset live across React/Vue/Twig — native `<fieldset>`+`<legend>` group semantics with the legend styled via the Label classes, `disabled` group support, exports at all entry points; Label `:hover` tint removed; Storybook preview now loads `utilities.css` so utility classes work in every story; stories grouped by purpose in the sidebar (`Components/<Group>/<Component>`); `dist` no longer tracked in Git (rebuilt via `prepare` on install)
- **v0.4.2 (2026-12-10):** Card, Checkbox, Radio (+ RadioGroup) and Modal live across React/Vue/Twig with full exports; Modal dialog semantics + focus management, Checkbox SSR-safe ids and `errorMessage`, Radio production-ready with full group semantics (`role="radiogroup"`, native arrow-key navigation, group error messages), interactive keyboard-operable Cards (`bordered`/`outlined` variants removed, `tinted` variant added); Checkbox/Radio `outlined` renamed to `accent` with a visible primary border, keyboard-only focus rings (`:focus-visible`), scaled and optically centered marks, unified disabled-checked recipe; Card radius unified across themes; ocean page background tinted (`#f6fafc`); stories fully documented with uniform names and working previews; Label required-marker fix; packaging: `dist` committed + guarded `prepare` for direct GitHub installs
- **v0.4.1 (2026-12-02):** Input `errorMessage` prop (`role="alert"` + `aria-describedby` pattern, SSR-safe ids); Select/Textarea keyboard focus test fixes; theming: white control backgrounds across themes, midnight dark controls with red accent
- **v0.4.0 (2026-11-30):** Breaking: spacing tokens/utilities renamed to value-based (`--cui-spacing-<px>`, `cui-p-12`, `cui-mt-48`, `cui-px-sm-32`), arbitrary `[Npx]` spacing classes removed, sizing trimmed to value-named classes (`cui-max-w-350`, `cui-w-100`); spacing/sizing utilities now Sass-generated (`utilities/spacing.scss`, `sizing.scss`); fixed Vue Button `iconSize` prop/computed conflict and Input's unregistered `Icon` component
- **v0.3.4 (2026-11-29):** Select `fullWidth` prop; Select/Textarea styles aligned with Input (per-component tokens, outline-based focus ring, no layout shift on focus); Select arrow now the registry `chevron-down` icon; finer arbitrary sizing steps (10px to 200px, 50px to 1000px)
- **v0.3.3 (2026-11-28):** Select & Textarea live across React/Vue/Twig (a11y: SSR-safe ids, `aria-label` fallback, `role="alert"` errors, polite char counter; interaction-tested stories); utilities expanded and split into `src/design/utilities/` partials (per-breakpoint spacing/flexbox, arbitrary values `cui-*-[Npx]`, full color-token coverage incl. `cui-fill-*`, borders, sizing, gradients, `cui-text-balance`, `cui-object-cover`, …); Typography `lineHeight`/`textWrap` props + per-variant font-size tokens
- **v0.3.0 (2026-11-25):** fluid container caps (`min(100%, cap)`), container queries (`queryable` + `@container cui` rules), CSS-Grid rows with gap gutters, new props (`as`, `auto`, `hide`/`hideBelow`/`showBelow`, `alignItems`/`justifyContent`), new global utilities (`cui-block-*`/`cui-hidden-*` per breakpoint, `cui-img-fluid`, `cui-text-muted`, `cui-text-fluid-*`). Breaking: plain `Col` is now full-width; container sizes are fluid caps, not fixed widths
- **v0.2.0 (2026-11-16):** full FontAwesome Free icon registry (~2,100 icons), documented stories for all live components, Button CSS simplification + test fix

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20.19+ (LTS) or 22.12+

### Installation

```bash
npm install        # install dependencies
```

### Development Servers

```bash
npm run storybook  # component development on port 6006
npm run dev        # Vite dev server
```

### Building

```bash
npm run build      # build the library
npm run build-storybook  # static Storybook build (as deployed on Netlify)
```

Use the Storybook toolbar's Theme selector to preview components in each of the 5 themes, and the Mode selector to switch any theme between light and dark appearance (`midnight` is dark by default).

---

## 🚀 Roadmap

### Phase 1 - Foundation ✅ Complete
- Button
- Input
- Label
- Typography
- Icon

### Phase 2 - Layout ✅ Complete
- Container
- Grid (Row + Col)

### Phase 3a - Forms ✅ Complete
- Select
- Textarea

### Phase 3b - Forms 🚧 In Progress
- Form
- Checkbox ✅ live
- Radio ✅ live
- Fieldset ✅ live


### Phase 4 - Surfaces 🚧 In Progress
- Card ✅ live
- Modal ✅ live
- Loader

### Phase 5 - Media
- Image ✅ live
- Video
### Phase 6 - Feedback
- Alert, Toast
- Progress

---

## 💡 Design Principles

1. **CSS First:** All styling defined in CSS, not in JavaScript
2. **Framework Agnostic:** Components work identically across React, Vue, Twig
3. **Themeable:** Easy to customize with CSS variables
4. **Accessible:** WCAG 2.1 AA compliance by default
5. **Consistent:** Same behavior and appearance across all frameworks
6. **Maintainable:** DRY principles, clear separation of concerns

---

## 📖 Usage Examples

### Basic Button
```tsx
import { Button } from "core-ui-library/react";
import "core-ui-library/styles";

<Button variant="primary" shape="pill">
  Click Me
</Button>
```

### Button with Icon
```tsx
<Button variant="outline" iconLeft="plus" iconOnly ariaLabel="Add">
  Add Item
</Button>
```

### Form Input
```tsx
<Label htmlFor="email">Email</Label>
<Input 
  id="email" 
  type="email" 
  placeholder="user@example.com"
  iconLeft="envelope"
/>
```

### Select & Textarea
```tsx
<Label htmlFor="topic">I want to:</Label>
<Select id="topic" name="topic" required options={[{ value: 'role', label: 'Discuss a role' }]} />

<Label htmlFor="message">Your message:</Label>
<Textarea id="message" name="message" rows={8} required maxLength={500} />
```

### Grouping controls (Fieldset)
```tsx
<Fieldset legend="Personal details">
  <Label htmlFor="name">Name</Label>
  <Input id="name" type="text" fullWidth />
  <RadioGroup label="Preferred contact" name="contact" options={[{ value: 'email', label: 'Email' }, { value: 'phone', label: 'Phone' }]} />
  <Checkbox id="newsletter" name="newsletter" label="Subscribe to the newsletter" />
</Fieldset>
```

### Typography
```tsx
<Typography variant="h1">Welcome</Typography>
<Typography variant="body1" color="secondary">
  This is a paragraph of text.
</Typography>
```

### Icon
```tsx
<Icon icon="github" size="2xl" color="primary" ariaLabel="GitHub" />
<Icon icon="heart-regular" asLink href="/like" ariaLabel="Like" />
```

---

## 🔧 Technical Stack

- **Build Tool:** Vite
- **Component Docs:** Storybook
- **Type System:** TypeScript
- **Styling:** CSS Custom Properties
- **Testing:** Storybook Test / Vitest
- **Icons:** FontAwesome Free (all icons)

---

## 📊 Statistics

- **Components:** 14 live, ~7 in development
- **Total Stories:** 135+ documented
- **Icon Coverage:** 2,100+ FontAwesome Free icons
- **Themes:** 5 (default, sage, amber, ocean, midnight)
- **Frameworks:** 3 (React, Vue, Twig)

---

## 🎓 Best Practices

### Accessibility
- Always provide `ariaLabel` for icon-only buttons and links
- Form fields: use the components' `label` (rendered as an associated `<label>`) or fall back to `ariaLabel` — never leave a control unnamed
- Error messages are announced via `role="alert"` + `aria-describedby`; don't rely on border color alone
- Use semantic HTML tags (h1-h6, p, etc.)
- Ensure color contrast meets WCAG 2.1 AA standards
- Test keyboard navigation (every interactive component has a visible `:focus-visible` ring)

### Theming
- Use theme classes on container elements
- Nested themes are supported
- All themes support a dark mode via `data-cui-mode="dark"` on the theme wrapper; `midnight` is dark by default
- In Storybook, the toolbar's Mode selector applies `data-cui-mode` to every story's theme wrapper

### Icons
- Use registered FontAwesome icon names
- Regular icons require `-regular` suffix
- Only registered icons are available in Storybook controls

### Responsiveness
- Use `fullWidth` prop for full-width elements
- Containers are fluid up to their size cap; override per instance with `--cui-container-max-width`
- Use `queryable` containers so nested grids respond to the container width (`@container`), not just the viewport
- Use `hideBelow`/`showBelow` on columns instead of hand-written display media queries
- Use `auto` rows for breakpoint-free auto-fit layouts
- Typography scales appropriately; opt into fluid type with `cui-text-fluid-*`
- Test on multiple screen sizes

---

## 👤 Author

**Silvia Cremascoli** — Frontend Developer, Graz 🇦🇹

[Website](https://www.silviacremascoli.com) | [GitHub](https://github.com/silviacremascoli) | [LinkedIn](https://www.linkedin.com/in/silvia-cremascoli)
