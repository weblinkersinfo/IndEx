---
name: IndEx
colors:
  surface: '#faf9fb'
  surface-dim: '#dbd9dc'
  surface-bright: '#faf9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f5'
  surface-container: '#efedf0'
  surface-container-high: '#e9e8ea'
  surface-container-highest: '#e3e2e4'
  on-surface: '#1b1c1e'
  on-surface-variant: '#4e4354'
  inverse-surface: '#2f3032'
  inverse-on-surface: '#f2f0f3'
  outline: '#807386'
  outline-variant: '#d1c1d7'
  surface-tint: '#8e10db'
  primary: '#8900d4'
  on-primary: '#ffffff'
  primary-container: '#a435f0'
  on-primary-container: '#fff5fe'
  inverse-primary: '#e2b6ff'
  secondary: '#6337dd'
  on-secondary: '#ffffff'
  secondary-container: '#7d55f8'
  on-secondary-container: '#fffbff'
  tertiary: '#7f4f00'
  on-tertiary: '#ffffff'
  tertiary-container: '#a06500'
  on-tertiary-container: '#fff7f1'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#f3daff'
  primary-fixed-dim: '#e2b6ff'
  on-primary-fixed: '#2f004d'
  on-primary-fixed-variant: '#6d00ab'
  secondary-fixed: '#e7deff'
  secondary-fixed-dim: '#ccbdff'
  on-secondary-fixed: '#1f005f'
  on-secondary-fixed-variant: '#4d13c8'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#faf9fb'
  on-background: '#1b1c1e'
  surface-variant: '#e3e2e4'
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

The aesthetic follows a **Corporate / Modern** style modeled after leading e-learning marketplaces:
- **Crisp, high-contrast surfaces:** Pure white canvases (`#FFFFFF`) paired with subtle light-gray section bands (`#F7F9FA`) to organize dense course catalogs without visual fatigue.
- **Structured geometry:** Sharp 1px borders (`#D1D7DC`) and minimal corner rounding create a disciplined, utilitarian grid.
- **Purposeful color accents:** Vibrant purple (`#A435F0`) and deep indigo (`#5624D0`) are reserved strictly for primary actions, active navigation states, and key learning milestones.

## Colors

The palette is built for maximum legibility in bright, extended reading and video-learning environments.

- **Primary (`#A435F0`):** Used for primary call-to-action buttons (e.g., "Enroll Now", "Add to Cart"), active progress indicators, and focus rings.
- **Secondary (`#5624D0`):** Used for hover states on primary actions, inline text links, and secondary interactive highlights.
- **Neutral (`#1C1D1F`):** Deep charcoal for primary headings, body copy, and high-contrast iconographic elements.
- **Surface & Border Tokens:**
  - **Primary Canvas:** `#FFFFFF` for main content areas, course cards, and modals.
  - **Secondary Surface:** `#F7F9FA` for alternating page sections, sidebars, and footer backgrounds.
  - **Muted Text:** `#6A6F73` for instructor names, metadata, timestamps, and helper text.
  - **Hairline Borders:** `#D1D7DC` for card outlines, dividers, and form input borders.

## Typography

`Inter` is used across all typographic roles to ensure crisp rendering of technical terminology, numerical data, and dense course catalogs at any screen size.

- **Hierarchy:** Headings use bold weights (`700`) with tight letter spacing to anchor sections and course titles, while body copy uses regular weight (`400`) with generous line heights for comfortable reading.
- **Responsive Scaling:** Display and large headline levels (`display-lg`, `headline-lg`) step down to mobile-specific tokens (`display-lg-mobile`, `headline-lg-mobile`) below `768px` to prevent awkward line wrapping on smaller viewports.
- **Labels & Metadata:** Bold `label-md` and `label-sm` tokens are used for course badges, ratings, and button text to maintain scannability.

## Layout & Spacing

The layout uses a **Fixed grid** container centered within the viewport (maximum width `1340px`) to keep wide-screen course catalogs and video players comfortably framed, with full-bleed background bands (`#FFFFFF` and `#F7F9FA`) spanning edge-to-edge.

Inside the container, a **12-column fluid grid** governs content placement with `1rem` (`16px`) gutters and `1.5rem` (`24px`) outer margins.

- **Desktop (`>= 1024px`):** 12-column grid. Course catalogs display 4 cards per row (3 columns each); course detail pages use an 8-column main content area paired with a 4-column sticky enrollment sidebar.
- **Tablet (`768px – 1023px`):** 8-column grid. Course catalogs display 2 to 3 cards per row; sidebars stack or collapse into drawers.
- **Mobile (`< 768px`):** 4-column grid with `1rem` outer margins. Cards stack in a single column or horizontal scroll carousels.

## Elevation & Depth

Visual hierarchy relies primarily on **Low-contrast outlines** rather than heavy drop shadows, keeping the interface flat, fast, and uncluttered.

- **Structural Separation:** Cards, input fields, and curriculum accordions are defined by crisp `1px solid #D1D7DC` borders against `#FFFFFF` or `#F7F9FA` backgrounds.
- **Minimal Ambient Shadows:** Shadows are reserved exclusively for elevated, interactive overlays—such as dropdown menus, course preview popovers, and sticky navigation bars. When applied, use a subtle, diffused shadow (`0 2px 4px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(0, 0, 0, 0.08)`) to lift the element without muddying the light-mode canvas.

## Shapes

The design system uses a **Soft** (`roundedness: 1`, `0.25rem` / `4px`) shape language. This restrained corner radius softens sharp 90-degree edges just enough to feel modern and approachable while preserving the structured, technical precision of an engineering education platform.

- **Standard (`0.25rem`):** Applied to buttons, input fields, course cards, and badges.
- **Large (`0.5rem`):** Applied to modal dialogs, promo banners, and video player containers.

## Components

- **Buttons:**
  - *Primary:* Solid `#A435F0` fill, `#FFFFFF` bold `label-lg` text, `0.25rem` radius, `0.75rem 1.25rem` padding. Hover transitions to `#5624D0`.
  - *Secondary / Outline:* Transparent fill, `1px solid #1C1D1F` border, `#1C1D1F` bold text. Hover adds a `#F7F9FA` background tint.
- **Chips & Badges:** Compact rectangular tags (`0.25rem` radius, `space-xs` vertical padding, `space-sm` horizontal padding) using `label-sm` typography. Used for course classifications (e.g., "Bestseller", "Weaving", "ISO Standards") with subtle tinted backgrounds (`#ECEB98` for highlights, `#F7F9FA` for neutral tags).
- **Lists & Curriculum Accordions:** Stacked rows separated by `1px solid #D1D7DC` dividers. Expandable module headers use `#F7F9FA` backgrounds with `#1C1D1F` `label-lg` titles and `#6A6F73` duration metadata aligned to the right.
- **Checkboxes & Radio Buttons:** `16px × 16px` controls with `1px solid #1C1D1F` borders. Selected states fill with `#1C1D1F` or `#A435F0` and crisp white checkmarks, used extensively in catalog filter sidebars.
- **Input Fields:** `44px` minimum height, `#FFFFFF` background, `1px solid #1C1D1F` or `#D1D7DC` border, `0.25rem` radius, and `14px` `#1C1D1F` text. Search bars in the header may use pill-shaped (`9999px`) borders for immediate visual distinction.
- **Course Cards:** `#FFFFFF` surface with `1px solid #D1D7DC` border (or borderless on `#FFFFFF` grids with `16:9` thumbnail framing). Displays thumbnail, `headline-sm` title (clamped to 2 lines), `#6A6F73` instructor name, star rating, and bold `#1C1D1F` pricing.
- **Course Progress Bar:** A `4px` tall horizontal track (`#D1D7DC`) with a `#A435F0` fill indicator, positioned at the top of enrolled course cards and inside the video player header.