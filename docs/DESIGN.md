# Serendib Bay — Design Guide

This document defines the visual language, colour tokens, typography, motion rules, and component inventory for the **Serendib Bay** client (`client/`). It applies to both the public guest site and the staff portal.

---

## 1. Concept & Audience

- **Setting**: A small boutique hotel on the Sri Lankan coast (`HOTEL_NAME` defaults to `"Serendib Bay"` in `src/config.js`).
- **Audience**: International travellers browsing mostly on mobile phones and mobile data, alongside hotel receptionists and administrators in the staff portal.
- **Tone**: Calm, warm, photo-led, and honest. Copy is plain international English, free of marketing jargon or invented claims.
- **Currency & Time**: All prices are displayed in **US dollars (`USD`)** via `Intl.NumberFormat('en-US', ...)` with explicit currency notes (`"All prices are in US dollars (USD)."`). All booking dates use the hotel's local time zone (`Asia/Colombo`, UTC+5:30) and format with `en-GB` (`"Sat, 12 Dec 2026"`) so month/day order is unambiguous.
- **Subtle Sri Lankan identity**: Warm ivory paper, forest green, and a tan accent; the greeting `"Ayubowan · ආයුබෝවන්"` in the hero; `"ස්තූතියි · நன்றி"` in the footer; an inline SVG **Moonstone** ornament (inspired by Sri Lankan *sandakada pahana* concentric half-circles); and low-opacity tea-hill contour lines.

---

## 2. Colour Palette & WCAG AA Contrast

Light theme only. There is no dark theme, no theme toggle and no stored theme preference. Every colour literal lives in `src/styles/tokens.css`; the only other palette colours are the `theme-color` meta tag in `index.html` and `public/favicon.svg`.

Pure white (`#FFFFFF`) appears exactly once, as `--surface`. Pure black is never used: shadows and scrims are tinted with `rgb(var(--text-rgb) / a)` or `rgb(var(--bg-rgb) / a)`. No purple, violet, indigo or blue hue appears anywhere.

### 2.1 Core palette (from the designer)

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#F8F6F1` | Warm ivory page background |
| `--surface` | `#FFFFFF` | Cards, form fields, modals, hero frame, header tabs |
| `--secondary` | `#EAE4D9` | Chips, alternate sections, skeletons, disabled fills |
| `--primary` | `#355C4B` | Buttons, links, footer, staff sidebar |
| `--accent` | `#C49A6C` | Warm tan, **decorative only** |
| `--text` | `#292B28` | Main text |

### 2.2 Derived tokens (starting values verified, none needed adjusting)

| Token | Value | Why it exists |
|---|---|---|
| `--text-muted` | `#5E625B` | Secondary text that still clears 4.5:1 on ivory and secondary |
| `--accent-strong` | `#7A5430` | The same warm family, dark enough to be used **as text** |
| `--primary-hover` | `#2A4A3C` | Hover and pressed primary |
| `--on-primary` | `var(--surface)` | Text and icons on primary |
| `--on-primary-muted` | `#D5DDD7` | Secondary text/links on primary |
| `--border` | `#DDD5C6` | Decorative hairlines and dividers |
| `--border-input` | `#8A8D84` | Field and control borders, which need 3:1 |
| `--error` / `--error-bg` | `#9B2C2C` / `#F6E3E1` | Error text / error alert background |
| `--success` / `--success-bg` | `var(--primary)` / `#E3ECE7` | Success text / success background |
| `--hero-accent` | `var(--accent-strong)` | Second hero headline line; one place to switch it to primary |
| `--frame` | `var(--surface)` | Hero frame and header tabs (must be the same colour) |
| `--bg-rgb` / `--text-rgb` / `--primary-rgb` | `248 246 241` / `41 43 40` / `53 92 75` | Tinted alpha: `rgb(var(--text-rgb) / 0.12)` |

The values above are the starting suggestions. The contrast test passes with all of them unchanged, so there were **no adjustments**.

### 2.3 The accent rule

`--accent` reaches only about 2.4:1 on ivory/white and 2.9:1 on primary. It is therefore **never a text colour and never the only carrier of meaning**. It is allowed for: hairlines, the eyebrow dot, star icons next to a numeric rating, quote marks, ornaments, decorative strokes, `::selection` background, and badge fills that hold `--text` text (5.57:1). On primary it may only be a decorative mark. Meaningful text and icons use `--on-primary`, `--text`, `--primary` or `--accent-strong`.

### 2.4 Verified contrast ratios

Every pair below is asserted by `client/tests/unit/tokens.contrast.test.js`, which reads `tokens.css` directly.

| Pair | Foreground | Background | Ratio | Requirement |
|---|---|---|---|---|
| Body text on page | `--text` | `--bg` | **13.22 : 1** | >= 4.5 |
| Body text on surface | `--text` | `--surface` | **14.28 : 1** | >= 4.5 |
| Body text on secondary | `--text` | `--secondary` | **11.29 : 1** | >= 4.5 |
| Muted text on page | `--text-muted` | `--bg` | **5.76 : 1** | >= 4.5 |
| Muted text on surface | `--text-muted` | `--surface` | **6.22 : 1** | >= 4.5 |
| Muted text on secondary | `--text-muted` | `--secondary` | **4.92 : 1** | >= 4.5 |
| Primary link on page | `--primary` | `--bg` | **6.98 : 1** | >= 4.5 |
| Primary link on surface | `--primary` | `--surface` | **7.54 : 1** | >= 4.5 |
| Label on primary | `--on-primary` | `--primary` | **7.54 : 1** | >= 4.5 |
| Label on primary hover | `--on-primary` | `--primary-hover` | **9.80 : 1** | >= 4.5 |
| Muted label on primary | `--on-primary-muted` | `--primary` | **5.44 : 1** | >= 4.5 |
| Muted label on primary hover | `--on-primary-muted` | `--primary-hover` | **7.07 : 1** | >= 4.5 |
| Ivory on primary | `--bg` | `--primary` | **6.98 : 1** | >= 4.5 |
| Accent-strong text on page | `--accent-strong` | `--bg` | **6.20 : 1** | >= 4.5 |
| Accent-strong text on surface | `--accent-strong` | `--surface` | **6.69 : 1** | >= 4.5 |
| Accent-strong text on secondary | `--accent-strong` | `--secondary` | **5.29 : 1** | >= 4.5 |
| Ivory on accent-strong | `--on-primary` | `--accent-strong` | **6.69 : 1** | >= 4.5 |
| Ink on accent fill ("You" tag) | `--text` | `--accent` | **5.57 : 1** | >= 4.5 |
| Error on page | `--error` | `--bg` | **6.97 : 1** | >= 4.5 |
| Error on prominent alert | `--error` | `--error-bg` | **6.09 : 1** | >= 4.5 |
| Success on page | `--success` | `--bg` | **6.98 : 1** | >= 4.5 |
| Success on success alert | `--success` | `--success-bg` | **6.26 : 1** | >= 4.5 |
| Field border on surface | `--border-input` | `--surface` | **3.37 : 1** | >= 3.0 (UI) |
| Field border on page | `--border-input` | `--bg` | **3.12 : 1** | >= 3.0 (UI) |
| Focus ring on page | `--primary` | `--bg` | **6.98 : 1** | >= 3.0 (UI) |
| Focus ring on surface | `--primary` | `--surface` | **7.54 : 1** | >= 3.0 (UI) |
| Focus ring on primary | `--bg` | `--primary` | **6.98 : 1** | >= 3.0 (UI) |

### 2.5 Worst-case scrim calculations

Real photos cannot be checked in this session (NOT RUN). To be safe we assume the darkest possible pixel behind ivory scrims (pure black) and the lightest possible pixel behind dark scrims (pure white).

**Hero, desktop** — ivory scrim at `rgb(var(--bg-rgb) / 0.84)` at its weakest point behind the text (0.85 at the left edge). Black photo pixel + 0.84 ivory = `#D0CFCA`.

| Text | Ratio | Requirement |
|---|---|---|
| H1 line 1, sentence, eyebrow `--text` | **9.15 : 1** | 4.5 |
| H1 line 2 `--hero-accent` (large text) | **4.29 : 1** | 3.0 |
| "How booking works" link `--primary` | **4.84 : 1** | 4.5 |

**Hero, mobile (bottom-up scrim)** — 0.86 through the middle, 0.92 at the bottom. Black pixel + 0.86 = `#D5D4CF`: `--text` **9.62 : 1**, `--hero-accent` **4.51 : 1**. At 0.92 = `#E4E2DE`: `--text` **11.04 : 1**, `--hero-accent` **5.17 : 1**.

**CTA band** — 42 % photo over primary, then `rgb(var(--text-rgb) / 0.72)`. Worst case (pure white photo) gives a scrim of `#444C47`: `--on-primary` **8.86 : 1**, `--on-primary-muted` **6.39 : 1**.

**Staff login panel** — `rgb(var(--text-rgb) / 0.82)` at the bottom over a pure white photo pixel gives `#50514F`: `--on-primary` **7.98 : 1**, `--on-primary-muted` **5.76 : 1**.

---

## 3. Typography

- **Display stack**: `"Playfair Display", "Fraunces", "Iowan Old Style", "Palatino Linotype", Georgia, serif`
- **Body stack**: `"DM Sans", ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif`
- **Sinhala & Tamil**: `:lang(si)` uses `"Noto Sans Sinhala", "Iskoola Pota", "Nirmala UI", sans-serif`; `:lang(ta)` uses `"Noto Sans Tamil", "Latha", "Nirmala UI", sans-serif`. Both enforce `line-height: 1.8`.
- **Local fonts only**: `@font-face` rules load from `/fonts/` (`font-display: swap`) with zero external font requests. `index.html` preloads only the display regular (`PlayfairDisplay-Regular.woff2`) and body regular (`DMSans-Regular.woff2`). Missing font files fall through cleanly to system serif/sans stacks.
- **Two-tone headlines**: Section headlines render most words in `--text` and one key word (`<em>`) in italic `--accent-strong`. The hero follows the brief: line one is `--text`, line two is `--hero-accent`, and the sentence below stays `--text`.
- **Fluid scale**:
  - `--text-hero`: `clamp(2.45rem, 5.8vw + 0.6rem, 5.25rem)`, `line-height: 1.05`
  - `--text-3xl`: `clamp(1.85rem, 2.8vw + 1rem, 2.75rem)`, `line-height: 1.12`
  - `--text-2xl`: `clamp(1.45rem, 1.4vw + 1rem, 2rem)`
  - `--text-xl`: `clamp(1.2rem, 0.7vw + 1rem, 1.45rem)`
  - `--text-base`: `clamp(1.0625rem, 0.25vw + 1rem, 1.125rem)` (17–18px), `line-height: 1.65`
  - `--text-sm`: `0.875rem`
  - `--text-xs`: `0.75rem`
- **Readability**: Maximum prose line length `65ch`; `font-variant-numeric: tabular-nums` on prices, night counts, and dates.

---

## 4. Shapes, Spacing & Motifs

- **Radii**:
  - Hero card: `32px` (`--radius-hero`)
  - Content & room cards: `24px` (`--radius-xl`)
  - Fields & panels: `16px` (`--radius-lg`) / `12px` (`--radius-md`)
  - Buttons, chips, eyebrow pills: `999px` (`--radius-pill`)
  - Feature photo ("About" section): organic asymmetric `120px 40px 120px 40px` (`--radius-organic`)
- **Layout width**: `--content-max: 1240px` with fluid gutters; public pages sit on warm ivory with outer framing on wide screens.
- **Primary CTA pair**: Forest-green pill button paired with an adjacent `44px` circle button holding `IconArrowUpRight`. Hover fills the pill with a left-to-right sweep and rotates the arrow `45deg`.
- **Eyebrow pill**: `--secondary` pill with `--text` label and a `7px` `--accent` dot above each section title.
- **Sri Lankan ornaments**:
  - `Moonstone`: concentric half-circle bands generated via a loop in SVG, used in the footer, loading spinner, empty states, and 404 page.
  - `ContourLines`: subtle tea-hill contour paths at `0.07` opacity.
  - `BotanicalLeaf`: low-opacity corner foliage in the footer.
  - `FooterWave`: curved top SVG edge transitioning from ivory into forest green.

---

## 5. Motion & Reduced Motion

All animations restrict themselves to `transform`, `opacity`, `clip-path`, and `stroke-dashoffset`, with `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`. Micro-interactions run `150ms–250ms`; reveals run `500ms–900ms`.

- **Hero reveal**: Eyebrow fades in, headline lines reveal sequentially through `clip-path`, hero photo wipes in and performs a subtle `20s` alternate zoom, and the booking pill rises last.
- **Scroll reveals**: `useReveal` attaches a single `IntersectionObserver` (`threshold: 0.12`), sets `.is-revealed` once, and staggers siblings via `--i`.
- **Scroll-driven parallax**: Hero and About photos use CSS `animation-timeline: view()` strictly inside `@supports (animation-timeline: view())` (zero JS scroll listeners).
- **Sticky header**: An `IntersectionObserver` watching a top `1px` sentinel toggles `.is-scrolled`.
- **Carousel**: Native `overflow-x: auto` with `scroll-snap-type: x mandatory` and smooth `scrollBy` controls.
- **`prefers-reduced-motion: reduce`**: All infinite loops (hero zoom, footer leaves, spinner) stop; scroll reveals are immediately visible; transitions shrink to `1ms`; parallax and path drawing disable.

---

## 6. Do and Don't

- **Do**: Keep `Photo` aspect ratios reserved (`16/9`, `4/3`, `3/2`) so layout shift is zero; swap failed/missing local `.webp` images silently to `ArtFallback` SVGs.
- **Do**: Use 44px minimum touch targets on mobile, `dvh` with `vh` fallbacks, and safe-area insets.
- **Do**: Label placeholder copy, sample guest notes (`"Sample"` badge), and sample room rates honestly.
- **Don't**: Use pure black, purple/violet/indigo hues, neon or coloured photo gradients, glassmorphism stacks, emoji as UI icons, `!important`, inline styles (except CSS custom properties), or external network requests for assets. Pure white is allowed **only** as `--surface`, and `--accent` must never carry text or the only meaning.

---

## 7. Component Inventory

- **Layout**: `PublicLayout`, `SiteHeader`, `SiteFooter`, `StaffLayout`, `ScrollToTop`
- **Media & Ornaments**: `Photo`, `ArtFallback`, `Moonstone`, `ContourLines`, `BotanicalLeaf`, `FooterWave`, inline SVG `icons.jsx`
- **UI Primitives**: `Button` (+ `ArrowButton` pill + 44px circle arrow), `Eyebrow`, `SectionHeader`, `Chip`, `Card`, `Field`, `Select`, `Stepper`, `Modal` (bottom sheet on mobile), `ConfirmDialog`, `ToastViewport` (with progress hairline), `Badge`, `Skeleton`, `Spinner` (Moonstone), `EmptyState` (Moonstone), `Alert`, `Avatar` (deterministic palette hash), `CarouselControls`
- **Domain & Pages**: `RoomCard`, `BookingPill`, `FeaturedRooms`, `AboutSection`, `ExperienceSection`, `HowItWorks`, `GuestNotes`, `FaqContact`, `StyleguidePage` (`/styleguide`, `noindex`)
