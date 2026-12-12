# Serendib Bay — Design Guide

This document defines the visual language, colour tokens, typography, motion rules, and component inventory for the **Serendib Bay** client (`client/`). It applies to both the public guest site and the staff portal.

---

## 1. Concept & Audience

- **Setting**: A small boutique hotel on the Sri Lankan coast (`HOTEL_NAME` defaults to `"Serendib Bay"` in `src/config.js`).
- **Audience**: International travellers browsing mostly on mobile phones and mobile data, alongside hotel receptionists and administrators in the staff portal.
- **Tone**: Calm, warm, photo-led, and honest. Copy is plain international English, free of marketing jargon or invented claims.
- **Currency & Time**: All prices are displayed in **US dollars (`USD`)** via `Intl.NumberFormat('en-US', ...)` with explicit currency notes (`"All prices are in US dollars (USD)."`). All booking dates use the hotel's local time zone (`Asia/Colombo`, UTC+5:30) and format with `en-GB` (`"Sat, 12 Dec 2026"`) so month/day order is unambiguous.
- **Subtle Sri Lankan identity**: Warm cream paper, forest green, cinnamon, and saffron tones; the greeting `"Ayubowan · ආයුබෝවන්"` in the hero; `"ස්තූතියි · நன்றி"` in the footer; an inline SVG **Moonstone** ornament (inspired by Sri Lankan *sandakada pahana* concentric half-circles); and low-opacity tea-hill contour lines.

---

## 2. Colour Palette & WCAG AA Contrast

Both light (warm cream paper) and dark (deep forest night) are independently designed themes toggled via `[data-theme="dark"]`. Pure white (`#FFFFFF`), pure black (`#000000`), and purple/violet/indigo hues are avoided.

### 2.1 Token Table

| Role | CSS Token | Light Hex | Dark Hex | Usage |
|---|---|---|---|---|
| Page background | `--color-bg` | `#F4EFE6` | `#0F1D18` | Base canvas |
| Raised surface | `--color-surface` | `#FBF8F2` | `#17302A` | Cards, modals, booking bar |
| Sand / alt surface | `--color-sand` (`--color-bg-alt`) | `#EADFCB` | `#21392F` | Chips, eyebrow pills, alternate bands |
| Primary text | `--color-ink` | `#1C2A24` | `#F1EAD9` | Headings and body copy |
| Muted text | `--color-ink-muted` | `#4F5C54` *(tuned from `#5B6860` for >=4.5:1 on sand)* | `#B9C5BC` | Secondary descriptions, captions |
| Primary action / footer | `--color-primary` | `#1E3A2F` | `#E9DDC2` | Primary pills, light-mode footer |
| Primary hover | `--color-primary-hover` | `#2A4D3E` | `#F3EAD2` | Button hover state |
| Text on primary | `--color-on-primary` | `#FBF8F2` | `#0F1D18` | Text inside primary buttons |
| Accent | `--color-accent` | `#8B5E3C` | `#E0A877` | Two-tone headline words, links |
| Accent strong | `--color-accent-strong` | `#7A5031` | `#F0C298` | Links and small accent text on sand |
| Saffron / highlight | `--color-saffron` | `#E2A33B` | `#F0BE5E` | Star ratings, eyebrow dot |
| Border | `--color-border` | `#DED3BF` | `#27453C` | 1px card & divider hairlines |
| Error | `--color-danger` | `#8C2434` | `#E58A94` | Validation errors, destructive states |
| Success | `--color-success` | `#256941` *(tuned from `#2F7D4F` for >=4.5:1 on cream)* | `#6CCB8C` | Available badges, success toasts |

### 2.2 Verified Contrast Ratios

| Pair | Foreground | Background | Ratio | Requirement |
|---|---|---|---|---|
| Light body text on page bg | `#1C2A24` | `#F4EFE6` | **13.04 : 1** | >= 4.5:1 (AAA) |
| Light body text on raised surface | `#1C2A24` | `#FBF8F2` | **14.09 : 1** | >= 4.5:1 (AAA) |
| Light body text on sand | `#1C2A24` | `#EADFCB` | **11.32 : 1** | >= 4.5:1 (AAA) |
| Light muted text on sand | `#4F5C54` | `#EADFCB` | **5.32 : 1** | >= 4.5:1 (AA) |
| Light accent on cream bg | `#8B5E3C` | `#F4EFE6` | **4.87 : 1** | >= 4.5:1 (AA) |
| Light accent strong on sand | `#7A5031` | `#EADFCB` | **5.27 : 1** | >= 4.5:1 (AA) |
| Light primary button label | `#FBF8F2` | `#1E3A2F` | **11.64 : 1** | >= 4.5:1 (AAA) |
| Light danger on cream bg | `#8C2434` | `#F4EFE6` | **7.59 : 1** | >= 4.5:1 (AAA) |
| Light success on cream bg | `#256941` | `#F4EFE6` | **5.77 : 1** | >= 4.5:1 (AA) |
| Dark body text on page bg | `#F1EAD9` | `#0F1D18` | **14.48 : 1** | >= 4.5:1 (AAA) |
| Dark body text on raised surface | `#F1EAD9` | `#17302A` | **11.73 : 1** | >= 4.5:1 (AAA) |
| Dark muted text on sand | `#B9C5BC` | `#21392F` | **6.96 : 1** | >= 4.5:1 (AA) |
| Dark primary button label | `#0F1D18` | `#E9DDC2` | **12.89 : 1** | >= 4.5:1 (AAA) |
| Dark accent on page bg | `#E0A877` | `#0F1D18` | **8.30 : 1** | >= 4.5:1 (AAA) |
| Hero cream text on warm scrim (`rgba(15,29,24,0.68)` worst-case over light photo) | `#FBF8F2` | `#59605E` | **6.08 : 1** | >= 4.5:1 (AA) |
| Footer cream text on forest green | `#F1EAD9` | `#1E3A2F` | **10.29 : 1** | >= 4.5:1 (AAA) |
| Footer muted text on forest green | `#CBD6CE` | `#1E3A2F` | **8.26 : 1** | >= 4.5:1 (AAA) |

---

## 3. Typography

- **Display stack**: `"Playfair Display", "Fraunces", "Iowan Old Style", "Palatino Linotype", Georgia, serif`
- **Body stack**: `"DM Sans", ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif`
- **Sinhala & Tamil**: `:lang(si)` uses `"Noto Sans Sinhala", "Iskoola Pota", "Nirmala UI", sans-serif`; `:lang(ta)` uses `"Noto Sans Tamil", "Latha", "Nirmala UI", sans-serif`. Both enforce `line-height: 1.8`.
- **Local fonts only**: `@font-face` rules load from `/fonts/` (`font-display: swap`) with zero external font requests. `index.html` preloads only the display regular (`PlayfairDisplay-Regular.woff2`) and body regular (`DMSans-Regular.woff2`). Missing font files fall through cleanly to system serif/sans stacks.
- **Two-tone headlines**: Section and hero headlines render most words in `--color-ink` and one key word (`<em>`) in italic `--color-accent`.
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
- **Layout width**: `--content-max: 1240px` with fluid gutters; public pages sit on warm cream with outer framing on wide screens.
- **Primary CTA pair**: Forest-green pill button paired with an adjacent `44px` circle button holding `IconArrowUpRight`. Hover fills the pill with a left-to-right sweep and rotates the arrow `45deg`.
- **Eyebrow pill**: Sand pill (`--color-sand`) with a `7px` saffron dot (`--color-saffron`) and short label above each section title.
- **Sri Lankan ornaments**:
  - `Moonstone`: concentric half-circle bands generated via a loop in SVG, used in the footer, loading spinner, empty states, and 404 page.
  - `ContourLines`: subtle tea-hill contour paths at `0.07` opacity.
  - `BotanicalLeaf`: low-opacity corner foliage in the footer.
  - `FooterWave`: curved top SVG edge transitioning from cream into forest green.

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
- **Don't**: Use pure `#FFFFFF`/`#000000`, purple/violet/indigo hues, neon or coloured photo gradients, glassmorphism stacks, emoji as UI icons, `!important`, inline styles (except CSS custom properties), or external network requests for assets.

---

## 7. Component Inventory

- **Layout**: `PublicLayout`, `SiteHeader`, `SiteFooter`, `StaffLayout`, `ThemeToggle`, `ScrollToTop`
- **Media & Ornaments**: `Photo`, `ArtFallback`, `Moonstone`, `ContourLines`, `BotanicalLeaf`, `FooterWave`, inline SVG `icons.jsx`
- **UI Primitives**: `Button` (+ `ArrowButton` pill + 44px circle arrow), `Eyebrow`, `SectionHeader`, `Chip`, `Card`, `Field`, `Select`, `Stepper`, `Modal` (bottom sheet on mobile), `ConfirmDialog`, `ToastViewport` (with progress hairline), `Badge`, `Skeleton`, `Spinner` (Moonstone), `EmptyState` (Moonstone), `Alert`, `Avatar` (deterministic palette hash), `CarouselControls`
- **Domain & Pages**: `RoomCard`, `BookingPill`, `FeaturedRooms`, `AboutSection`, `ExperienceSection`, `HowItWorks`, `GuestNotes`, `FaqContact`, `StyleguidePage` (`/styleguide`, `noindex`)
