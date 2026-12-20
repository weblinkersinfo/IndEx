---
name: IndEx
colors:
  primary: '#6D28D2'
  primary-hover: '#5B21B6'
  primary-soft: '#F5F0FF'
  primary-fixed: '#F3DAFF'
  on-primary-fixed: '#2F004D'
  secondary-fixed: '#E7DEFF'
  on-secondary-fixed: '#1F005F'
  accent-warm: '#B4690E'
  badge-hot-bg: '#FDEBD0'
  badge-hot-text: '#7A4100'
  badge-best-bg: '#E0F2F1'
  badge-best-text: '#0F4C4C'
  surface: '#FFFFFF'
  surface-subtle: '#F7F9FA'
  on-surface: '#1C1D1F'
  on-surface-variant: '#4A4D52'
  muted: '#6A6F73'
  border: '#D1D7DC'
  inverse-surface: '#1C1D1F'
  inverse-border: '#3E4143'
  inverse-on-surface: '#F2F0F3'
  inverse-primary: '#D8B4FE'
  error: '#BA1A1A'
  error-container: '#FFDAD6'
  on-error-container: '#93000A'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 19px
    fontWeight: '700'
    lineHeight: 26px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system establishes a modern, clean, light-mode visual language tailored for an online technical education platform serving the textile industry. The target audience includes textile engineers, mill operators, quality assurance specialists, and apparel technicians who require clear, structured, and distraction-free access to complex technical curricula.

The emotional response is one of **competence, clarity, and momentum**—instilling confidence in the technical rigor of the coursework while making discovery and enrollment effortless.

The brand mark pairs a geometric `28px × 28px` interlocking warp-and-weft woven-grid SVG emblem (`#6D28D2`, `rx="6"`) with the standardized **`IndEx`** wordmark (`Ind` in `#1C1D1F` on light / `#FFFFFF` on dark, `Ex` in `#6D28D2` on light / `#D8B4FE` on dark) and the subtitle **Textile Courses By Industrial Experts**.

The aesthetic follows a **Corporate / Modern** style modeled after leading e-learning marketplaces:
- **Crisp, high-contrast surfaces:** Pure white canvases (`#FFFFFF`) paired with subtle light-gray section bands (`#F7F9FA`) to organize dense course catalogs without visual fatigue.
- **Structured geometry:** Sharp 1px borders (`#D1D7DC`) and minimal corner rounding create a disciplined, utilitarian grid.
- **Purposeful color accents:** Royal violet (`#6D28D2`) and its deep hover shade (`#5B21B6`) are reserved strictly for primary actions, active navigation states, focus rings, and key learning milestones.

## Colors

All semantic color tokens live in `js/tailwind-config.js` as the single runtime source of truth. Avoid hardcoded hex utility classes in HTML/JS templates.

- **Brand / Interactive:**
  - `primary` (`#6D28D2`): Primary call-to-action buttons, active nav states, icon accents, and focus rings.
  - `primary-hover` (`#5B21B6`): Hover state for primary buttons.
  - `primary-soft` (`#F5F0FF`): Subtle active card, role selector, pill, and banner tint.
  - `primary-fixed` (`#F3DAFF`) / `on-primary-fixed` (`#2F004D`): Category tags, section kickers, and selection highlights.
  - `secondary-fixed` (`#E7DEFF`) / `on-secondary-fixed` (`#1F005F`): Top announcement bar and secondary accent pills.
- **Badges & Rating:**
  - `accent-warm` (`#B4690E`): Muted technical rating star tone.
  - `badge-hot-bg` (`#FDEBD0`) / `badge-hot-text` (`#7A4100`): "Hot & New" status badge.
  - `badge-best-bg` (`#E0F2F1`) / `badge-best-text` (`#0F4C4C`): "Bestseller" status badge.
- **Surfaces, Text & Outlines:**
  - `surface` (`#FFFFFF`): Primary page canvas, cards, navbar, and modals.
  - `surface-subtle` (`#F7F9FA`): Alternating light section bands, form wells, and search inputs.
  - `on-surface` (`#1C1D1F`): Primary charcoal ink for headings, body copy, and high-contrast icons.
  - `on-surface-variant` (`#4A4D52`): Neutral charcoal-slate secondary body copy.
  - `muted` (`#6A6F73`): Instructor labels, metadata, timestamps, and helper captions.
  - `border` (`#D1D7DC`): 1px hairline outlines for cards, dividers, and inputs.
- **Inverse (Dark Banners & Footer):**
  - `inverse-surface` (`#1C1D1F`): Footer and dark feature banners.
  - `inverse-border` (`#3E4143`): Dividers inside dark sections.
  - `inverse-on-surface` (`#F2F0F3`): Primary readable ink on dark sections.
  - `inverse-primary` (`#D8B4FE`): Brand accent and active links on dark backgrounds.
- **Feedback / Validation:**
  - `error` (`#BA1A1A`), `error-container` (`#FFDAD6`), `on-error-container` (`#93000A`).

## Typography

`Inter` is used across all typographic roles to ensure crisp rendering of technical terminology, numerical data, and dense course catalogs at any screen size.

- **Hierarchy:** Headings use bold weights (`700`) with tight letter spacing to anchor sections and course titles, while body copy uses regular weight (`400`) with generous line heights for comfortable reading.
- **Responsive Scaling:** Display and large headline levels (`display-lg`, `headline-lg`) step down to mobile-specific tokens (`display-lg-mobile`, `headline-lg-mobile`) below `768px` to prevent awkward line wrapping on smaller viewports.
- **Labels & Metadata:** Bold `label-md` and `label-sm` tokens are used for course badges, ratings, and button text to maintain scannability.

## Layout & Spacing

The layout uses a **Fixed grid** container centered within the viewport (maximum width `1340px`) to keep wide-screen course catalogs and course pages comfortably framed, with full-bleed background bands (`surface` and `surface-subtle`) spanning edge-to-edge.

Inside the container, a **12-column fluid grid** governs content placement with `1rem` (`16px`) gutters and `1.5rem` (`24px`) outer margins.

- **Header:** Sticky `h-[72px]` bar (`max-w-[1340px] mx-auto px-4 sm:px-6`) keeping the compact `IndEx` logo mark, search input, nav pill track, cart, auth actions, and language selector comfortably spaced from `1024px` upward.
- **Desktop (`>= 1024px`):** 12-column grid. Course catalogs display 3 cards per row (`lg:grid-cols-3`); course detail pages use balanced horizontal hero and content panels.
- **Tablet (`768px – 1023px`):** 2-column course cards and collapsible mobile navigation drawer.
- **Mobile (`< 768px`):** Single-column stacked layout with `1rem` outer margins.

## Elevation & Depth

Visual hierarchy relies primarily on **Low-contrast outlines** rather than heavy drop shadows, keeping the interface flat, fast, and uncluttered.

- **Structural Separation:** Cards, input fields, and panels are defined by crisp `1px solid #D1D7DC` (`border-border`) outlines against `surface` or `surface-subtle` backgrounds.
- **Minimal Ambient Shadows:** Shadows are reserved exclusively for elevated, interactive overlays—such as dropdown menus, course preview popovers, and modal dialogs.

## Shapes

The design system uses a **Soft** (`roundedness: 1`, `0.25rem` / `4px`) shape language. This restrained corner radius softens sharp 90-degree edges just enough to feel modern and approachable while preserving the structured, technical precision of an engineering education platform.

- **Standard (`0.25rem`):** Applied to buttons, input fields, dropdowns, and compact badges.
- **Large (`0.5rem`–`0.75rem`):** Applied to course cards, modal dialogs, and media frames.

## Components

- **Buttons:**
  - *Primary:* `bg-primary` (`#6D28D2`) fill, white bold `label-lg` text, `0.25rem` radius. Hover transitions to `bg-primary-hover` (`#5B21B6`).
  - *Secondary / Outline:* Transparent fill, `border border-primary text-primary` (or `border-on-surface text-on-surface`), bold text. Hover adds a subtle tinted background.
  - *Official WhatsApp CTA (Contact Page Only):* Preserves `bg-[#25D366]` / `hover:bg-[#20bd5a]` for platform recognition.
- **Chips & Badges:** Compact rectangular tags (`0.25rem` radius) using `label-sm` typography:
  - *Bestseller:* `bg-badge-best-bg text-badge-best-text` (`#E0F2F1` / `#0F4C4C`).
  - *Hot & New:* `bg-badge-hot-bg text-badge-hot-text` (`#FDEBD0` / `#7A4100`).
  - *Domain / Category:* `bg-primary-fixed text-on-primary-fixed` (`#F3DAFF` / `#2F004D`).
- **Input Fields:** `40px`–`44px` height, `bg-surface` background, `border border-border` (or `border-on-surface` for pill search bar), `14px` `text-on-surface` text, focusing to `border-primary`.
- **Course Cards:** `bg-surface border border-border rounded-[8px]` with `16:9` thumbnail framing, `line-clamp-2` bold title, `text-muted` instructor label, `text-accent-warm` star rating, and `text-on-surface` pricing.

## Image & Media Rules

- **WebP-Only Standard:** All website images must be stored in `images/` as optimized `.webp` files (`<= 1280px` wide, `16:9` landscape `1280×720`, quality `80`, target `< 120 KB`, EXIF stripped). Zero `.jpg` or `.png` leftovers may remain in `images/` or be referenced in HTML/JS.
- **Zero Repetition:** Every image slot across the entire site must use its own unique `.webp` file—no file may be reused on the same page or across different pages.
- **Performance & Smooth Reveal:** Every `<img>` must include `width="1280" height="720" decoding="async"` and class `img-smooth` inside an `.img-frame` container. Primary above-the-fold hero images use `fetchpriority="high"` with a matching `<link rel="preload" as="image" type="image/webp">` in `<head>`; all below-the-fold images use `loading="lazy"`.
- **Adding Future Images:** Run `python scripts/to-webp.py` whenever new raster images (`.jpg`, `.jpeg`, `.png`) are dropped into `images/` to convert them to optimized `.webp` and remove source files automatically.

