# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.4.6] - 2026-12-21

### Added

- **Image:** new component, live across React, Vue and Twig and exported from every entry point (`Image` from `core-ui-library/react|vue|twig`, `ReactImage` / `VueImage` / `TwigImage` at the combined package root, `imageTemplate` and `initImageLightbox` for Twig, shared `ImageProps`/`ImageArgs`/`ImageFit`/`ImageRadius`/`ImageLoading`/`ImageFetchPriority` types re-exported from the root):
  - `src` and `alt` are required (`alt=""` for decorative images); the image is responsive by default (`max-width: 100%`) with a placeholder background tone while loading, and `width`/`height` are rendered as attributes to reserve space and prevent layout shift — when both are set, pair them with `fit` (`cover` default; also `contain`/`fill`/`none`/`scale-down`) to control cropping
  - `radius` (`none`/`sm`/`md` default/`lg`/`full` — `full` for avatars), `loading` (`lazy` default, `eager` for above-the-fold images) and `fetchPriority` (`high`/`low`/`auto`, rendered as the `fetchpriority` attribute) for loading and LCP control; utility classes `cui-image--full-width` / `cui-image--centered`
  - `srcSet` / `sizes` props render the `srcset`/`sizes` attributes, so consumers can serve build-time-generated responsive variants through the component (include 2x width-descriptor candidates for retina screens) — `src` remains the fallback
  - `decoding` prop renders the `decoding` attribute and defaults to `async`, keeping image decoding off the main thread (`sync`/`auto` available)
  - Optional `lightbox`: the thumbnail becomes a real `<button>` trigger (`aria-haspopup="dialog"`, `aria-label="Preview image: …"`, zoom-in cursor, `:focus-visible` ring) that opens a full-screen preview of `lightboxSrc` (defaults to `src`, for a higher-resolution file) in a `role="dialog"` + `aria-modal` overlay labelled with the image `alt`
  - Lightbox accessibility, identical in all three adapters: focus moves to the close button on open and is restored to the trigger on close, Tab is contained inside the dialog, Escape closes from anywhere (document-level listener), backdrop click and the close button dismiss, and page scroll is locked while open. The close button is pinned to the viewport corner over the backdrop (never overlapping the image, which is capped below full-viewport so a corner button always fits), uses the `Icon` component (`xmark`, size via `lightboxIconSize`, default `xl`) and the theme's `--cui-color-text-inverse` for icon and focus ring. React/Vue handle the behavior internally; Twig consumers call the new `initImageLightbox()` (from `Image.behavior.ts`, exported from `core-ui-library/twig`) once after rendering — it is idempotent per element, so re-running after re-renders is safe
  - `lightbox` combined with `className="cui-image--full-width"` keeps the image full width — the trigger wrapper stretches via `:has()`, so `width: 100%` on the image resolves against the container, not the shrink-to-fit wrapper
  - In SSR setups (e.g. Astro) call `loadIconRegistry()` at the app entry so the close icon resolves synchronously; otherwise the React/Vue registry chunk loads lazily on first open
  - Storybook stories: 7 documented stories under `Components/Display/Image` (Default, CroppedToBox, Contain, Avatar, HeroEager, Responsive, Lightbox) with controls for every prop and the lightbox behavior wired into the canvas via `initImageLightbox()`

### Docs

- README and `docs/PROJECT-OVERVIEW.md` list Image as live (15 live components, 141 documented story variants), with a component-table row, a new `### Image` usage section in the README (props, lightbox behavior, Twig `initImageLightbox()`, SSR `loadIconRegistry()` note), the project-structure trees, a dedicated component section in the overview, and Phase 5 (Media) marked in progress with Image live

## [0.4.5] - 2026-12-14

### Changed

- **Icon registry (bundle size):** the Font Awesome icon registry (~2,100+ icons) is no longer statically imported by the React and Vue adapters — it now loads through a dynamic import (`Icon.lazy.ts`) on first use, which keeps it in a separate chunk that consumers only fetch when an Icon is actually rendered (or a Select resolves its chevron). Previously, importing any single core-ui React or Vue component bundled the entire icon registry into the consuming app (~1.9 MB of JavaScript even when no icon was used). The first icon render resolves asynchronously after the registry chunk loads; the markup then renders as soon as it arrives. The Twig adapters keep the static import (server-side rendering, no browser bundle cost), and Storybook keeps direct registry access for its controls
- **Icon registry (SSR support):** `loadIconRegistry()` is exported from the root, React and Vue entries — server-side renderers (Astro, Nuxt, Next) await it once before rendering, and components then resolve icons synchronously (`resolveIconMarkupSyncIfLoaded`) so the SVG markup is baked into the static HTML. Without the preload, an SSG build renders empty icon spans; with it, static sites keep their icons while still shipping no registry code to the browser
- **React/Vue Icon and Select:** resolve icon markup asynchronously (registry chunk) with render-safe fallbacks — an unavailable registry leaves the icon as an empty span and the Select fully usable without its arrow

### Fixed

- **Select arrow (vertical centering, corrected approach):** the earlier attempt padded `.cui-select-arrow` with `top: 8px`, which — combined with `bottom: 0` — shifts the flex-centered chevron about 4px below the control's center and made the misalignment worse. The container now spans the full control height (`top: 0; bottom: 0`) for exact geometric centering, and the SVG carries a tiny optical lift (`translateY(-0.06em)`) because the chevron-down glyph sits slightly low inside its square viewBox — together the arrow is exactly centered, optically, at any size

## [0.4.4] - 2026-12-13

### Added

- **Theming (dark mode):** every theme now ships a dark mode via `data-cui-mode="dark"` on the theme wrapper (supported on `:root` too) — `default`, `sage`, `amber` and `ocean` each get a `[data-cui-mode="dark"]` palette block in `themes.css` with `color-scheme: dark`, dark surfaces, lightened accents consistent with each theme's palette, and dark control backgrounds (`--cui-input-background`, matching midnight's opt-out pattern); `midnight` remains dark by default
- **Theming (page background):** `body` now paints `background-color: var(--cui-color-background)` and `color: var(--cui-color-text)` in `global.css`, and those variables resolve from the theme active on `<html>` — placing the theme class (and `data-cui-mode`) on the `<html>` element themes the whole page background with no app-level `body:has(...)` rules
- **Storybook:** new Mode toolbar selector (Light/Dark) next to the Theme selector in `.storybook/preview.ts` — it applies `data-cui-mode` to the theme wrapper of every story, so all components can be previewed in dark mode in combination with any theme
- **Utilities:** new `cui-list-none` (`list-style: none`) in `utilities/text.css`, for semantic lists that should render without markers (nav lists, card lists, …)
- **Utilities:** new `cui-flex-nowrap` (`flex-wrap: nowrap`) in `utilities/layout.css`, plus per-breakpoint `cui-flex-wrap-{bp}` / `cui-flex-nowrap-{bp}` variants (sm–xxl), so wrap behavior can switch at a breakpoint — e.g. `cui-flex-nowrap cui-flex-wrap-sm` is nowrap below sm and wraps from sm up
- **Utilities:** new per-breakpoint `cui-flex-{bp}` (`display: flex`, sm–xxl) in `utilities/layout.css`, so an element that is `cui-hidden` at base can become a flex container at a breakpoint (`cui-hidden cui-flex-sm`) — `cui-block-sm` would set `display: block` and break the inner flex layout

### Changed

- **Ocean theme:** removed the `[data-cui-mode="light"]` / `[data-cui-mode="dark"]` focus-ring overrides and the terracotta (`#ba7154`) dual ring that contrasted with the palette — the focus ring is now a single `0 0 0 3px var(--cui-color-primary)` ring that follows the theme's ocean blue in every mode
- **Input stories:** removed the `OceanTheme` story — light/dark preview is now covered by the Mode toolbar toggle
- **Docs:** README and `docs/PROJECT-OVERVIEW.md` document `data-cui-mode="dark"`, the Storybook Mode selector, and the page-background rule; the ocean focus color is listed as ocean blue (`--cui-color-primary`) in the theme table

### Removed

- **Utilities (text):** all arbitrary font-size classes `cui-text-[Npx]` (8–100px, 93 rules) are removed — the named scale `cui-text-xs…4xl` (plus per-breakpoint `cui-text-{bp}-{tier}` variants) covers sizing, and nothing in the library or the consuming apps used the arbitrary values. Use the closest tier instead (e.g. `cui-text-[22px]` → `cui-text-xl`/`cui-text-2xl`)
- **Utilities:** the remaining arbitrary-value blocks are removed as well, since no consumer used them: `cui-rounded-[Npx]` (0–60px, base + per-breakpoint) in `border.css`, `cui-opacity-[N]` (0.05–1.0) in `effects.css`, and `cui-line-height-[N]` (1.0–2.0) in `text.css`. Use the named utilities instead — `cui-rounded-none/sm/md/lg/full`, `cui-opacity-50/75`, `cui-line-height-compact/tight/normal/relaxed`

### Fixed

- **Theming (dark-mode cascade):** the default dark block previously used `:root[data-cui-mode="dark"]` (specificity 0,2,0), which overrode named themes' base blocks (0,1,0) on `<html>` — so ocean/sage in dark mode inherited the default theme's orange focus ring (`#e0764f`). The default dark selector is now `:where(:root, .cui-theme--default)[data-cui-mode="dark"]` (zero-specificity, so named theme dark blocks always win), and the ocean/sage dark blocks re-declare their focus-ring tokens explicitly
- **Theming (dark-mode contrast):** all dark palettes audited against WCAG contrast — default's primary jade deepened (`#2a7d5c` / hover `#267554` / active `#1e5a44`) so white button text reaches 4.5:1; sage dark primary buttons keep the dark purple text (`--cui-button-primary-color: #26213f`, 7.68:1 on the light sage fill); borders lightened to ≥3:1 against the background in sage/amber/ocean; control marks use dark-on-light accents where the fill is light (sage, amber, ocean); ocean's button active state pinned to `#3d5f72` (6.82:1 with white text); ocean dark gains `--cui-color-surface: #1d2831` so `cui-*-surface` utilities (e.g. `cui-bg-surface` cards) work on the dark theme
- **Ocean theme:** outline buttons now set `--cui-button-outline-hover-background: var(--cui-color-secondary-hover)` in both light and dark mode — the theme's `--cui-color-secondary` (`#e3f1f7`) is nearly identical to its page background (`#f6fafc`), so the default outline-button hover tint was invisible; the hover now uses the stronger `--cui-color-secondary-hover` (`#cee4ee`) for a clearly visible state
- **Utilities (display cascade):** base `.cui-hidden` lived in `effects.css`, which is imported after `layout.css` — so in the built bundle it was emitted after the per-breakpoint display utilities and always won at equal specificity, making `cui-hidden cui-block-sm`-style combinations impossible (the breakpoint variant never applied). `.cui-hidden` now lives with the other base display utilities in `layout.css`, before the breakpoint blocks, so `cui-block-sm`/`cui-hidden-sm` correctly override it when their media query matches

## [0.4.3] - 2026-12-12

### Added

- **Fieldset:** new component, live across React, Vue and Twig and exported from every entry point (`Fieldset` from `core-ui-library/react|vue|twig` plus `fieldsetTemplate` for Twig, `ReactFieldset` / `VueFieldset` / `TwigFieldset` at the combined package root, shared `FieldsetProps`/`FieldsetArgs` types re-exported from the root):
  - Native `<fieldset>` + `<legend>` semantics — the legend is the group's accessible name, announced by screen readers as such; no `<legend>` is rendered when `legend` is empty. The legend text is HTML-escaped in Twig and rendered as text in React/Vue (no injection)
  - The legend element carries the Label classes (`cui-label cui-label--medium`), so group legends are visually identical to `Label` with no duplicated CSS — `Fieldset.css` only resets the UA fieldset chrome (`border: 0; margin: 0; padding: 0`) and the legend spacing
  - New `disabled` prop in all three adapters — native fieldset behavior: the group is announced as disabled and every contained control is disabled and excluded from form submission
  - Content is opaque, so any library components can be grouped inside — React `children`, Vue default slot, Twig `content` string composed from any `*Template()` (the Storybook story demonstrates Input + RadioGroup + Checkbox in one fieldset). `className` is appended to `cui-fieldset`; React/Vue forward remaining HTML/ARIA attributes via `...props` / `$attrs`
  - Storybook stories: `Default` (mixed control group under a legend) and `WithoutLegend`, with autodocs

### Changed

- **Packaging:** `dist` is gitignored again and no longer committed — reverting the 0.4.2 approach of shipping a committed build. The `prepare` script now runs the full build (`npm run build`), and since npm installs a git dependency's devDependencies and runs `prepare` before packing, installing from GitHub (`github:silviacremascoli/core-ui-library`) now builds `dist` at install time instead of relying on committed output. The now-unused `scripts/prepare-guard.mjs` was removed. Consumers keep the same dependency spec; a fresh `npm install` picks up library changes without any dist commit
- **Docs:** the README now states explicitly that the framework JavaScript entries (`react`, `vue`, `twig`) do not import the CSS bundle and that `import "core-ui-library/styles"` (i.e. `core-ui-library/styles`) in the app entry point is required — relying on a side effect from importing an adapter leaves the app unstyled
- **Label:** removed the `:hover` color tint (the `.cui-label:hover:not(.cui-label--disabled)` rule) — labels are static text and no longer change color on hover; the Fieldset legend, which carries the `cui-label` classes, benefits too
- **Storybook:** the preview (`.storybook/preview.ts`) now imports `utilities.css`, so utility classes (`cui-mb-8`, `cui-form-group`, `cui-shadow-lg`, …) actually apply in stories — previously only `global.css`/`themes.css` and per-story component CSS were loaded, so utilities silently did nothing in the canvas (and in dev, where CSS is per-story)
- **Storybook organization:** stories are now grouped by purpose in the sidebar via hierarchical titles — `Components/Controls/Button`, `Components/Forms/{Input,Label,Fieldset,Select,Textarea,Checkbox,Radio}`, `Components/Layout/{Container,Grid}`, `Components/Surfaces/Card`, `Components/Overlay/Modal`, `Components/Display/Icon`, `Components/Typography/Typography` — mirroring `src/stories/components/`, with the group order set explicitly in `storySort.order`. Note: story ids and deep links change accordingly (e.g. `components-input--default` → `components-forms-input--default`), so Chromatic baselines need a one-time refresh

## [0.4.2] - 2026-12-10

### Added

- **React/Vue/Twig entry points:** Card, Checkbox and Modal (with their types) are now exported from the `./react`, `./vue` and `./twig` entries and from the combined package root, so they can be consumed like every other live component
- **Radio (Radio + RadioGroup):** production ready and fully accessible, live across all three adapters and exported from every entry point:
  - SSR-safe ids (`useId()` in React and Vue, stable `id` recommended in Twig with a random fallback for previews), replacing `Math.random()`/`random()` ids that broke hydration
  - `RadioGroup` renders `role="radiogroup"` with an accessible name: a new `label` prop renders a visible group label referenced via `aria-labelledby`; the shared `name` keeps arrow-key navigation, Tab-into-group and form submission native
  - Error handling brought to the Select/Textarea/Input/Checkbox pattern: per-radio and group `errorMessage` props render with `role="alert"` and are linked via `aria-describedby` (the group message is linked to every option so it is announced once, not per radio); consumer-supplied `aria-describedby` is merged, never dropped
  - `aria-invalid="true"` in error states; the same `Omit<React.InputHTMLAttributes, 'size' | 'onChange'>` fix as Checkbox in the React adapter (the DOM `size`/`onChange` props would otherwise collapse the types); the Vue group's change wiring fixed (it previously forwarded the `update:modelValue` boolean where the event was expected), and the standalone Vue Radio now uses the `checked` prop (aligned with React/Twig) instead of the old boolean `modelValue`
  - Focus ring shown only on keyboard navigation (`:focus-visible`), consistent with Button, so clicking an option does not draw a ring
  - Fixed the Twig `RadioGroup`: the option include now uses `only`, so the group's `errorMessage` variable no longer leaks into every `Radio.twig` include and renders one message per option in addition to the group message
- **Checkbox:** same focus-ring change as Radio — the ring is driven by `:focus-visible` so clicking the box or its label does not draw it, while keyboard focus still shows it. Select and Textarea intentionally keep the `:focus` ring: opening or clicking into those controls benefits from immediate visual feedback. The check mark is also optically centered: its L-shape carries its visual mass toward the bottom-right of the 5x9 glyph box, so the mark is nudged up and left to center the perceived glyph in the box. The check mark and the indeterminate dash now scale with the box size (`--cui-checkbox-mark-scale`: 0.8 small, 1 medium, 1.2 large), so marks stay proportional to the box including stroke thickness
- **Checkbox/Radio `outlined` variant renamed to `accent`:** the variant now uses the theme's primary border color instead of the neutral border, making it distinct from `default` on any surface — previously both variants showed the same neutral border, and the transparent fill was invisible on the plain page background, which also made the `outlined` name misleading; `accent` describes what the variant does (accent-colored border, surface shows through), following the Card component's appearance-based variant naming. The CSS class follows the prop (`cui-checkbox--accent` / `cui-radio--accent`). Also fixed in midnight: the disabled-checked states (checkbox box fill/border and radio dot) used the theme's secondary color (#1f2235), nearly identical to the dark control background, especially at the 50% disabled opacity; they now use the lighter blue (`--cui-color-secondary-active`, #353a59), the same value as the midnight tinted Card and filled variants. The Checkbox's disabled-checked border now keeps the theme's primary border color like the Radio's, so a locked selection stays recognizable in both components, and the Radio's disabled-checked dot uses the primary border color in every theme (previously the secondary color, with a lighter-blue midnight exception), matching its own border. Both components now share one disabled-checked recipe: primary border, primary mark/dot, secondary fill (midnight: the lighter blue) — the Checkbox's mark previously used `--cui-color-control-mark`, which is white in the default and ocean themes and near-black in midnight, rendering the check mark invisible on the pale secondary fill
- **Ocean theme:** the page background is now a pale cool-blue off-white (`#f6fafc`, previously pure white) from the same family as the secondary surface color (`#e3f1f7`), matching the tinted off-white page backgrounds of the default, sage and amber themes; white cards and inputs gain a slight lift against the page, and the tinted surfaces keep reading as surfaces
- **Card:** the border radius is now consistent across all themes — dedicated `--cui-card-border-radius` tokens (8px default, 4px/10px for the rounded-sm/lg utilities, all overridable per theme) instead of the theme-specific `--cui-border-radius-md`, which made cards 6px in ocean, 8px in default/sage, 10px in amber and 12px in midnight; theme roundness tokens remain untouched for the other components
  - Styling brought to Checkbox parity: the unchecked circle fills with the shared control background (`--cui-radio-background`, falling back to `--cui-input-background`) so it stays distinct from any surface including tinted Cards; the `filled` variant tints the circle with the theme's secondary color (midnight uses its lighter blue `--cui-color-secondary-active`); the checked dot is sized at 50% of the circle so it scales with the size prop instead of a fixed 10px
  - All 15 stories documented with usage guidance (previously 14 undocumented previews, error story merged into the uniform `Error` name)
- **Twig behavior:** new `initCardKeyboard()` and `initModal()` functions (in `Card.behavior.ts` / `Modal.behavior.ts`, exported from `@silviacremascoli/core-ui/twig`) provide keyboard activation and dialog focus management for framework-free consumers, following the existing `initSelectKeyboard()` pattern
- **Card:** new `tinted` variant — borderless, painted with the secondary background color (`--cui-color-background-secondary`), for quiet, self-evident grouping where a border or shadow would add unnecessary weight; available in all three adapters (the variant class is generated from the prop) and documented by a new story. Midnight theme override: the theme's lighter blue background (#353a59, `--cui-color-secondary-active`) with white text (#fefefe, `--cui-color-text`) — WCAG AA-compliant at 10.95:1 — because the secondary background there is darker than the page and the tint would read as a hole

### Changed

- **Modal (React):** proper dialog semantics — `role="dialog"`, `aria-modal="true"`, the title associated via `aria-labelledby` (SSR-safe id, `aria-label` fallback when no title is set); focus moves into the dialog on open and is restored to the triggering element on close, Tab is contained inside the dialog, and Escape/outside-click closing remain optional
- **Modal (all adapters):** on open the dialog itself receives focus instead of the first focusable element, so pointer users see no focus ring; keyboard users Tab to the close button first. The close button focus ring is rounded (`--cui-border-radius-sm`) and shown on `:focus-visible`, and the programmatically focused dialog container suppresses the browser's default ring (it carries `tabindex="-1"` and is never in the tab order; the controls inside keep their visible focus rings)
- **Modal (Vue):** the same dialog semantics and focus management as the React adapter (dialog role, `aria-labelledby` via `useId()`, focus in on open / restore on close, Tab containment, scroll lock); also fixes the keyboard listener and scroll lock, which were only applied when the dialog was open at mount time
- **Modal (Twig):** the template now renders the dialog semantics (`role="dialog"`, `aria-modal`, `aria-labelledby` via the new `titleId` arg, `aria-label` fallback via `ariaLabel`); the inline `onclick` close handler is replaced by a new `Modal.behavior.ts` with an `initModal()` function providing focus management, Escape/outside-click closing, Tab containment and scroll lock
- **Checkbox (React):** the input id is now generated with `useId()` instead of `Math.random()`, making it SSR-safe and consistent with the Input/Select pattern
- **Checkbox (Vue):** the input id is now generated with Vue's `useId()` instead of `Math.random()` (SSR-safe, consistent with the React adapter)
- **Checkbox (Twig):** the template documents that a stable `id` should be passed for deterministic markup; the random fallback remains for previews only
- **Card:** removed the redundant `bordered` and `outlined` variants (type union, CSS classes and stories) — the default card is already bordered, `bordered` was pixel-identical to `default`, and `outlined` only re-coloured the border (same cleanup as Select/Textarea in 0.4.1). Use `default` or `elevated`, and utility classes for exceptions (`cui-card--no-border` opts out of the border entirely)
- **Checkbox stories:** removed the redundant `Unchecked` story — it rendered pixel-identical to `Default`, which already documents the unchecked state; the `Checked` story covers the checked state
- **Card (React, Vue, Twig):** interactive cards (`role="button"`, `tabindex="0"`) are now operable with the keyboard — Enter and Space trigger the click action; the React and Vue adapters handle the keys internally, Twig consumers call the new `initCardKeyboard()` (from `Card.behavior.ts`)
- **Docs:** the Card, Checkbox and Modal stories now match the documentation standard of the established components — every argument has a control and a description, and every story carries usage guidance and accessibility notes, including the adapter-specific behavior initialization; the README component table and roadmap, and the project overview, list Card, Checkbox and Modal as live
- **Input stories:** new `RequiredWithLabel` story demonstrating the required-field pattern: the Input renders no visible label (its `label` prop is the accessible name), so the visible asterisk comes from the paired `Label required` and the native `required` attribute on the Input conveys the state and enables validation — mirroring Select and Textarea, which add the asterisk automatically because they render their own label
- **Story naming:** uniform story names across components for the same purpose — error stories are now `Error` everywhere (Input `ErrorState`, Select/Textarea `WithError` renamed), size stories are `Small`/`Large`/`Full` (Modal `SmallModal`/`LargeModal`/`FullSize` renamed), and a preset value story is `WithValue` (Select `PreSelected` renamed); Checkbox already used the concise names

### Fixed

- **Modal (Twig):** `showCloseButton: false` still rendered the close button — the template tested "is defined" instead of the value, so the presence of the prop was enough to show it; the header and close button now honour the actual value
- **Modal stories:** the close button did nothing in Storybook — the stories rendered static markup without the behavior layer. They now wire `initModal()` into the preview and forward the story's `closeOnOutsideClick` / `closeOnEscape` args to it, so the close button, Escape and outside click genuinely close the dialog — and genuinely stay enabled/disabled per story (the NoOutsideClick story keeps the dialog open on overlay clicks). `initModal()` also closes on any element marked `data-cui-modal-close` (e.g. Cancel/Confirm Button components), demonstrated by the NoCloseButton story, which previously used raw HTML buttons instead of library Button templates
- **Card stories:** the Interactive story showed an inert card — the Twig template renders static markup, but the story never wired the behavior layer. It now registers `initCardKeyboard()` on the story canvas and attaches a demo click handler, so activation by click, Enter or Space shows a short confirmation message (`role="status"`), matching the documented keyboard behaviour
- **Checkbox stories:** the Outlined story was visually identical to Default — the variant makes the box transparent, but the preview background is the same color the default box paints solid. The story now renders the checkbox on a tinted surface (`--cui-color-background-secondary`), the variant's intended context, so the difference is actually visible; the story docs explain when to use it
- **Checkbox stories:** the Indeterminate story rendered a plain unchecked box — the Twig template can only set `aria-checked="mixed"`, but the visual dash is styled via the `:indeterminate` pseudo-class, which requires the input's DOM `indeterminate` property (the React/Vue adapters set it, static markup cannot). The story now sets the property after rendering so the dash shows, and the docs plus a template comment explain that Twig consumers must set `input.indeterminate = true` themselves
- **Checkbox stories:** the Required story demonstrated nothing — `required` has no visual marker by design, so it looked identical to Default. It now wraps the checkbox in a form with a submit Button, so pressing Submit while unchecked shows the native validation message the prop enables
- **Checkbox (all adapters):** new optional `errorMessage` prop completing the error state to match Select/Textarea/Input — the message is rendered under the checkbox with `role="alert"` and linked to the input via `aria-describedby` (the wrapper wraps so the message sits below the control). A consumer-supplied `aria-describedby` is merged with the message id instead of being overridden. The unchecked box now fills with the shared control background (`--cui-checkbox-background`, falling back to `--cui-input-background`) instead of the page background, keeping the box distinct from any surface it sits on — e.g. an amber tinted Card, whose fill matches the theme's secondary color — while the `filled` variant tints the whole box with the theme's secondary color (so it actually reads as filled, checked state still overriding with the primary color; midnight uses its lighter blue `--cui-color-secondary-active` because its secondary is nearly identical to the dark control background)
- **Modal stories:** opening the Modal docs page froze scrolling — every story renders a fixed full-viewport overlay and the preview wired `initModal()` for each, scroll-locking the body and stacking the overlays over the page. Docs view now renders each modal as a static embedded preview (new `cui-modal-overlay--static` utility, `position: absolute` inside a fixed-height container, no scroll lock and no focus stealing); the story canvas keeps the fully interactive behavior
- **Packaging:** `dist` is no longer gitignored and the `prepare` script is guarded (`scripts/prepare-guard.mjs`) — the library can now be installed directly from GitHub (`github:silviacremascoli/core-ui-library`), using the committed build when devDependencies are absent
- **Checkbox (React):** two type errors surfaced when the full build (including `vue-tsc`) ran on CI, now that Checkbox is reachable from the package entries — the `size` prop intersected with the DOM attribute of the same name (`never`), and the custom `onChange(checked, event)` signature clashed with the DOM handler type. The adapter now uses `Omit<React.InputHTMLAttributes, 'size' | 'onChange'>` and the shared type accepts `React.ChangeEvent<HTMLInputElement> | Event`, the same patterns the Input adapter already uses
- **Amber theme:** the focus ring was teal (`#2A6B5C`), a leftover that did not belong to the warm palette; it now uses the theme's own deep amber (`--cui-color-warning`, `#9a5e00`), keeping every theme's focus ring distinct: terracotta for `default`, sage green for `sage`, deep amber for `amber`, terracotta/ocean-blue dual ring for `ocean`, electric coral for `midnight`. The secondary color ramp is now a warm golden amber (`#f5dfae` / `#e9b949` / `#dfa93f`) instead of the near-white blue-gray `#f8fafc` — WCAG AA against the theme's dark text at 13.64:1, 9.78:1 and 8.40:1 respectively, with the base matching the warm golden tint used for secondary surfaces — and the background-secondary surface token is that same warm tint (`#f5dfae`) instead of plain white, so the tinted Card actually reads as a tinted amber surface
- **Button interaction test:** the shapes test failed with 10 errors for two assertion bugs — the custom-spacing icon assertions compared the computed padding shorthand against "7px 7px"-style strings, but the browser serializes equal sides minimally ("7px"), so they could never pass; padding is now compared per side. The "Sage icon link is not 48px square" check hard-coded a 48px target the stylesheet never produced; icon-only buttons now carry `aspect-ratio: 1` (a genuine square-target guarantee) and the test asserts squareness instead of a magic number
- **Label:** a required Label rendered two asterisks — the `cui-label--required` class carries a CSS `::after` asterisk and the template also renders an explicit (aria-hidden) asterisk span. The `::after` rule is removed (the class remains as a styling hook, documented in the CSS); the span is kept because it honours the "already contains an asterisk" check
- **Label story docs:** the Required story claimed the Label "automatically sets `aria-required` on the associated input", which it cannot do (no reference to the input). The docs now state that the native `required` attribute on the input conveys the state, and demonstrate the Input pairing

## [0.4.1] - 2026-12-02

### Fixed

- **Storybook interaction tests:** the Select/Textarea "keyboard focus ring" play tests asserted a `box-shadow` ring, but focus is outline-based since v0.3.4 and `transition: all` animates the outline in — they now `waitFor` the computed `outline` (style + width), so they pass in the deployed Storybook. Also fixed the stale Textarea counter expectation

### Added

- **Input:** new `errorMessage` prop — when `variant` is `'error'`, the message renders in a `.cui-input-error-message` element with `role="alert"` and is referenced via `aria-describedby` (same pattern as Select/Textarea); the input now always gets an id (SSR-safe auto-generated when omitted) so the reference is stable

### Changed

- **Theming:** `--cui-input-background` is now `#ffffff` at the base level, so Input, Select and Textarea share the sage theme's white control background in every theme — previously only sage set it and the other themes fell back to their page background (`:root`/default, amber, ocean). Midnight opts out (`--cui-input-background: var(--cui-color-background)`) to keep its dark controls readable on the dark theme
- **Theming (midnight):** Input/Select/Textarea now rest with the theme's red accent border (`--cui-input-border-color: var(--cui-color-primary)`, `#ff4a57`); the error state uses a darker red (`--cui-color-danger-border: var(--cui-color-danger-active)`, `#991b2c`) so it stays distinguishable from the resting border

- **Select:** removed the `variant` prop (`outlined`/`bordered`), the `cui-select--outlined`/`cui-select--bordered` classes, and the Outlined/Bordered stories — the select always has a border (aligned with Input), so the variants were redundant; use the `error` prop for the validation state
- **Textarea:** same cleanup as Select — removed the `variant` prop, the `cui-textarea--outlined`/`cui-textarea--bordered` classes, and the Outlined/Bordered stories; use the `error` prop for the validation state

## [0.4.0] - 2026-11-30

### Breaking

- **Utilities (spacing):** spacing tokens are now named by their px value — `--cui-spacing-2xs/xs/xs-sm/sm/sm-md/md/lg/xl/2xl/3xl/4xl/5xl/6xl` became `--cui-spacing-2/4/6/8/10/12/16/24/32/48/64/80/96` (`--cui-spacing-0` unchanged), so bigger sizes are easy to manage (e.g. add `--cui-spacing-120: 120px`)
- **Utilities (spacing):** utility classes are value-named too — `cui-p-md` → `cui-p-12`, `cui-mt-2xl` → `cui-mt-48`; per-breakpoint classes keep the breakpoint prefix and use the value as the tier: `cui-px-sm-2xl` → `cui-px-sm-32` (breakpoint prefixes `sm`/`md`/`lg`/`xl`/`xxl` unchanged)
- **Utilities (sizing):** arbitrary bracket values are gone — `cui-max-w-[350px]` → `cui-max-w-350`, `cui-w-[100px]` → `cui-w-100` (see Removed for the trimmed scale)

### Removed

- **Utilities (spacing):** all arbitrary `[Npx]` spacing classes (`cui-mt-[50px]`, `cui-px-sm-[30px]`, …, base + per-breakpoint) — use the value-named classes instead, e.g. `cui-mt-48`, `cui-px-sm-32` (closest token values; exact px is no longer offered)
- **Utilities (sizing):** the fixed px scale is trimmed — `cui-w-N`/`cui-h-N` keep only 16/24/32/48/64/96 (aligned with the spacing token scale), `cui-max-w-N` keeps 60/100/200/350/450/500/750/1000 at base plus `sm`/`lg` breakpoint variants only; the `cui-min-w-N` px scale and the `md`/`xl`/`xxl` `max-w` blocks are removed entirely (keyword utilities like `cui-w-full`/`cui-min-w-0` are unchanged)

### Changed

- **Utilities (spacing):** removed 7 duplicate zero-margin rules (`cui-m-0` … `cui-my-0` were defined twice at base); base groups merged and sorted ascending (0 → 96) so bigger values sit underneath the lower ones; all rules reformatted with spaces (`.cui-m-auto { margin: auto }`); per-breakpoint blocks now have per-value comments (`/* zero margin (sm) */`, `/* margin 12px (md) */`, `/* auto margins (xxl) */`, …)
- **Utilities (spacing):** base utilities now cover the full scale (0/2/4/6/8/10/12/16/24/32/48/64/80/96) for every property, matching the per-breakpoint variants — previously 2/6/10 (and `pl`/`pr` at most values) existed only inside media queries, so e.g. `cui-pb-10` was invalid at base while `cui-pb-sm-10` worked
- **Utilities (sizing):** `cui-max-w-{bp}-*` variants are now emitted for all five breakpoints (sm/md/lg/xl/xxl), not just sm/lg
- **Utilities (build):** `utilities/spacing.css` and `utilities/sizing.css` are replaced by Sass partials (`spacing.scss`, `sizing.scss`, shared `_config.scss`) compiled by Vite at build time — the value × property × breakpoint matrices now live in SCSS variables and `@each` loops, so they can't drift between base and breakpoint scopes. Compiled output is byte-identical to the previous generated files.
- **Components & stories:** all internal usages migrated to the new names — the component stylesheets (`Button`, `Icon`, `Input`, `Label`, `Select`, `Textarea`, `Typography`) and `utilities/form.css` now reference the `--cui-spacing-<px>` tokens (e.g. `var(--cui-spacing-16)`), and the stories/interaction tests (`Icon.stories.ts`, `Grid.stories.ts`, `Button.interactions.ts`) use the value-named classes/tokens (e.g. `cui-m-12`, `--cui-spacing-4`); no visual change intended
- **Docs:** README and `docs/PROJECT-OVERVIEW.md` examples updated to the value-named tokens/classes

### Fixed

- **Button (Vue):** `iconSize` was declared as both a prop and a computed, so every `<Button>` render logged `Computed property "iconSize" is already defined in Props` — the computed is renamed to the internal `resolvedIconSize` (no public API change; the prop still wins, with the size-based fallback intact)
- **Input (Vue):** the template uses `<Icon>` for the `iconLeft`/`iconRight` slots but never registered it, so every Input with an icon logged `Failed to resolve component: Icon` — added `components: { Icon }`

## [0.3.4] - 2026-11-29

### Added

- **Select:** new `fullWidth` prop (React, Vue, Twig) adding `cui-select-wrapper--full-width` to the wrapper — the wrapper is `inline-block` by default, so without it the select shrink-wraps instead of taking the full row width
- **Select/Textarea (styles aligned with Input):** the base control now uses a zero-specificity `:where()` rule with the same property set and per-component token hooks as Input (`--cui-select-*` / `--cui-textarea-*` for padding, border width/color, radius, color, background, focus outline width/color/offset, focus box-shadow); focus switched from border+shadow to Input's outline-based ring (`--cui-focus-ring-*`), so focusing no longer shifts layout; size paddings now match the Input scale (`xs sm` / `sm md` / `md lg`); the wrapper mirrors `.cui-input-wrapper` (`inline-flex`, `fullWidth` → `display:flex; width:100%`); hover no longer changes the border; error state colors the border and the focus outline like Input; shape classes `--rounded` / `--pill` mirror Input's. The now-unused `--cui-control-focus-border-width` token is removed. The Select keeps its `outlined`/`bordered` variants and gains arrow room via `--cui-select-padding-adornment` (defaults to `--cui-input-padding-adornment`)
- **Select:** the custom arrow is now the FontAwesome `chevron-down` icon from the registry (rendered inline in React/Vue/Twig) instead of a `▼` text glyph

### Changed

- **Utilities (sizing):** arbitrary sizing values (`cui-w-[Npx]` / `cui-h-[Npx]` / `cui-max-w-[Npx]` / `cui-min-w-[Npx]`, base plus per-breakpoint `max-w`) now step by 10px from 10-200px and by 50px from 250-1000px, so fine-grained values like `cui-max-w-[60px]` are generated; they are emitted after `.cui-img-fluid` in the same file, so an arbitrary `max-w` wins over `max-width: 100%` at equal specificity

### Fixed

- **Utilities (layout):** `cui-justify-between` / `cui-justify-around` / `cui-justify-evenly` and their `-sm` / `-md` / `-lg` / `-xl` / `-xxl` variants emitted invalid CSS values (`between` / `around` / `evenly`), which browsers drop — so e.g. `cui-justify-between-md` silently had no effect. Values are now `space-between` / `space-around` / `space-evenly`
- **Utilities (spacing):** base padding utilities (`cui-p-3xl`, `cui-pt-3xl`, `cui-pb-3xl`, `cui-px-3xl`, `cui-py-3xl`) were missing even though the per-breakpoint variants and `cui-m-3xl` / `cui-gap-3xl` existed; added so e.g. `cui-px-3xl` resolves at base
- **Select/Textarea:** the base-control tokens now fall back to the `--cui-input-*` tokens (background, border width/color, radius, color, padding, focus outline/box-shadow), so theme-level Input styling applies to them too — e.g. in the sage theme the white `--cui-input-background` now also fills the select/textarea instead of the page background
- **Select:** the arrow is now vertically centered with flex (`top: 0; bottom: 0; align-items: center`) instead of `top: 50%` + `translateY(-50%)`
- **Select (a11y):** pressing Enter on a focused select now opens the dropdown via `showPicker()` where supported (some browsers, e.g. Firefox on macOS, don't open it natively) — keydown handler in the Vue/React components, opt-in `initSelectKeyboard()` helper exported from `core-ui-library/twig` for static Twig pages; without `showPicker()` support the native keyboard behavior is unchanged. Note: in SSR setups (e.g. Astro) the Vue/React component must be hydrated (e.g. `client:load`) for the keydown handler to attach — a server-rendered-only component keeps native keyboard behavior only

## [0.3.3] - 2026-11-28

### Added

- **Select & Textarea components are now live** across React, Vue, and Twig (exported from `core-ui-library/react|vue|twig` and the package root types), with Storybook stories, controls, interaction tests, and README documentation
- **Select/Textarea (a11y):** SSR-safe auto-generated ids (`useId` in React/Vue) so `<label for>` survives hydration; `aria-label` fallback (`ariaLabel` prop) when no visible label is rendered; decorative select arrow is `aria-hidden`; error messages use `role="alert"` and are referenced via `aria-describedby` (merged with `ariaDescribedBy`); `aria-invalid` is only rendered when true; required renders the attribute plus an `aria-hidden` asterisk; Textarea `maxLength` counter is `role="status" aria-live="polite"`
- **Select/Textarea (API):** new shared props/args `id`, `name`, `required`, `ariaLabel`, `ariaDescribedBy`; Vue `Select` now supports `modelValue`/`v-model` with real preselection (previously `:value` on `<select>` was a no-op); Twig `Select` renders `selected` on the matching option
- **Select/Textarea (CSS):** `:focus-visible` added alongside `:focus` for the focus ring, matching `Input`
- **Utilities (utilities.css, now split into `src/design/utilities/` partials):** per-breakpoint variants for all spacing utilities (padding/margin/gap incl. `0` and `auto`), arbitrary values `cui-*-[Npx]` (e.g. `cui-mt-[50px]`, `cui-px-sm-[30px]`), new spacing tokens `--cui-spacing-4xl/5xl/6xl` (64/80/96px), responsive flexbox utilities (`cui-flex-row-lg`, `cui-justify-between-md`, …), sizing utilities (`cui-w-full`, `cui-max-w-[350px]`, …), color utilities for every `--cui-color-*` token (`cui-text-*`, `cui-bg-*` incl. per-breakpoint, `cui-border-*`, `cui-fill-*`, `cui-hover-text-*`), border structure utilities (sides/styles/widths, per-breakpoint), radius arbitrary values, `cui-underline`/`cui-no-underline`, `cui-text-balance`/`cui-text-pretty`, `cui-object-*`, `cui-aspect-*`, `cui-overflow-*`, `cui-opacity-[0.7]`, gradient backgrounds (`cui-bg-gradient-primary-secondary`, `cui-bg-page-gradient`), arbitrary font sizes (`cui-text-[22px]`) and per-breakpoint tier sizes (`cui-text-lg-2xl`)
- **Typography:** new `lineHeight` (`compact`/`tight`/`normal`/`relaxed`) and `textWrap` (`wrap`/`balance`/`pretty`) props; `--cui-line-height-compact` token (1.2); per-variant font-size tokens `--cui-font-size-{display1,display2,h1..h6}` so themes can rescale a variant without breaking `cui-text-*` utilities

### Changed

- **Utilities:** `src/design/utilities.css` is now an `@import` index over purpose-based partials in `src/design/utilities/` (spacing, form, text, color, border, layout, sizing, effects); still imported only from the last lib entry so utilities stay after component styles in `dist/core-ui.css`
- **Build:** removed `scripts/check-css-order.mjs` (read-only guard; output is unchanged without it)

## [0.3.2] - 2026-11-27

### Added

- **Utilities (utilities.css):** per-breakpoint text alignment utilities `cui-text-left` / `cui-text-center` / `cui-text-right` / `cui-text-justify` with `-sm` / `-md` / `-lg` / `-xl` / `-xxl` suffixes (min-width viewport media queries, blocks ordered sm → xxl so the highest matching breakpoint wins at equal specificity). Combine a base class with a variant to switch alignment at a breakpoint, e.g. `cui-text-center cui-text-left-lg` is centered below lg and left-aligned from lg up

## [0.3.1] - 2026-11-26

### Added

- **Typography:** new `display1` / `display2` variants (larger than h1, render as `h1` by default) using the new `--cui-font-size-4xl` token (`--cui-font-size-fluid-4xl` for fluid type)
- **Utilities (global.css):** text alignment (`cui-text-left/center/right/justify`), `cui-text-nowrap`, and screen-reader-only helpers `cui-visually-hidden` / `cui-visually-hidden-focusable` (the latter reveals on focus, e.g. skip links)
- **Utilities (global.css):** axis padding utilities `cui-pt-*` / `cui-pb-*` / `cui-px-*` / `cui-py-*` (same scale as `cui-p-*`) and axis margin utilities `cui-mr-*` / `cui-ml-*` / `cui-mx-*` / `cui-my-*` (same scale as `cui-m-*`), all driven by the existing `--cui-spacing-*` tokens
- **Utilities (utilities.css):** `cui-gap-xl` / `cui-gap-2xl` / `cui-gap-3xl`, extending the gap scale to match `--cui-spacing-xl/2xl/3xl`

### Changed

- **Typography:** `tag` and `variant` now default to each other — a heading `tag` (h1–h6) without a `variant` applies that heading's variant, and a heading `variant` without a `tag` renders the matching heading element. Explicit props still override both defaults
- **Typography:** display and heading variants (h1–h6) now use the theme heading font (`--cui-font-family-heading`) by default
- **CSS source order:** utility classes moved to `src/design/utilities.css`, imported only from the last lib entry (`src/twig/index.ts`) so they are emitted after component styles in `dist/core-ui.css` — utilities now override component styles at equal specificity. Guarded by `scripts/check-css-order.mjs` in the build
- **Utilities (global.css):** `cui-visually-hidden*` also sets `clip-path: inset(50%)` alongside the legacy `clip` property

## [0.3.0] - 2026-11-25

### Breaking

- **Grid:** a plain `Col` is now full-width (mobile-first stacking) instead of sharing the row equally. Use spans (`lg={6}`) or `cols` on the row for side-by-side columns
- **Container:** size values changed from fixed widths to fluid caps (`--cui-container-small/medium/large/full` = 36/48/62/80rem, `width: min(100%, cap)`) — no more breakpoint steps

### Added

- **Container queries:** new `queryable` prop on `Container` (`container-type: inline-size; container-name: cui`). Every responsive grid class is emitted both as a viewport `@media` rule and as a `@container cui` rule, so grid children can follow the container's own width, not just the viewport
- **Grid:** `auto` mode on `Row` (`repeat(auto-fit, minmax(var(--cui-row-min-col, 16rem), 1fr))`) for breakpoint-free responsive layouts; `alignItems` / `justifyContent` props on `Row`; `hide` / `hideBelow` / `showBelow` visibility props on `Col`; `as` prop on `Container`, `Row` and `Col` (render as any HTML tag, e.g. `section`)
- **Utilities (global.css):** per-breakpoint display classes (`cui-block-sm…xxl`, `cui-hidden-sm…xxl`), `cui-img-fluid`, `cui-text-muted`, and a clamp-based fluid type scale (`cui-text-fluid-lg/xl/2xl/3xl` via `--cui-font-size-fluid-*`)

### Changed

- **Container:** sizes are now fluid max-width caps (`width: min(100%, cap)`) driven by the `--cui-container-small/medium/large/full` tokens (36/48/62/80rem) — no breakpoint steps. Per-instance override via `--cui-container-max-width`
- **Grid engine:** rows switched from flexbox + negative-margin gutters to CSS Grid with native `gap` gutters; gutters are fluid (`--cui-grid-gutter-x: clamp(1rem, 2.5vw, 1.5rem)`); column count overridable via `--cui-grid-columns` (default 12)

## [0.2.0] - 2026-11-16

### Added

- **Icon:** full FontAwesome Free registry (~2,100 icons — solid, regular with `-regular` suffix, brands), tree-shaking friendly

### Changed

- **Button:** CSS simplified — removed complex icon-only variant styling, kept equal padding

### Fixed

- **Button:** interactions test updated to match current CSS padding values

### Docs

- Comprehensive usage documentation for all live component stories (Button 14, Input 9, Label 9, Typography 14, Icon 9), each with usage guidance, best practices and use cases
