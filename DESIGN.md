# DESIGN.md — 株式会社藤川アルミ工業 コーポレートサイト

> This document is the **living design contract** for the Fujikawa Aluminum Industry corporate website.  
> All design, copy, and implementation decisions should be grounded in the principles below.  
> Inspired by the Droga5 design philosophy: minimal, bold, typographically led, with generous space and intentional restraint.

---

## 1. Brand & Site Purpose

**Company:** 株式会社藤川アルミ工業  
**English:** Fujikawa Aluminum Industry Co., Ltd.  
**Founded:** 1973年　**Location:** 北海道札幌市白石区  
**Business:** アルミサッシ加工・取付、ビル用サッシ・住宅用サッシ、建具工事

**Site purpose:** A B2B and general-audience corporate website that conveys trust, craftsmanship, and regional reliability. The primary audience is contractors, building owners, and prospective employees in Hokkaido. The secondary audience is the general public searching for sash and fitting specialists.

**Tone:** Regional. Reliable. Professional. Minimal. Not flashy. Not agency-like. The site should feel like a company that has been doing its job well for 50 years — confident, quiet, and clear.

---

## 2. Visual Theme & Atmosphere

- **Overall feel:** Clean, spacious, understated authority.
- **Composition:** Large empty space is intentional. Use whitespace as a design element.
- **Motifs:** Avoid transport, logistics, or vehicle imagery. Neutral architectural/structural references are acceptable as accents.
- **Photography:** Real site photography is the target state. Until available, use gradient placeholders (deep navy → brand blue). Do not use stock images of trucks or warehouses.
- **Animation:** Minimal or none. CSS transitions only. No scroll-jank animations.

---

## 3. Color Palette

| Role | Token | Value | Usage |
|------|-------|-------|-------|
| Primary / Accent | `primary` | `#0047AB` | CTAs, links, section borders, badges |
| Primary Dark | `primary-dark` | `#003580` | Hover states |
| Primary Light | `primary-light` | `#e0eeff` | Tinted backgrounds, card fills |
| Background | `--color-bg` | `#f8f9fb` | Page background |
| Surface | — | `#ffffff` | Cards, panels |
| Text / Base | — | `#0f172a` (slate-900) | Body copy |
| Text / Secondary | — | `#475569` (slate-600) | Supporting copy, captions |
| Text / Muted | — | `#94a3b8` (slate-400) | Microcopy, labels |
| Danger | — | `#dc2626` (red-600) | Required field markers, error states |

**Rules:**
- Never use the old logistics green (`#006400`). It is replaced by `#0047AB`.
- Do not introduce pastel accents beyond `primary-light` without review.
- Dark hero backgrounds use a deep navy gradient: `#0a0e1a → #0d1b3e`.
- Maintain WCAG AA contrast for all interactive text (≥ 4.5:1).

---

## 4. Typography

**Font Stack (system-safe):**
```
"Noto Sans JP", "Hiragino Kaku Gothic ProN", "Hiragino Sans",
"Yu Gothic", "Meiryo", system-ui, -apple-system, sans-serif
```

**Hierarchy:**

| Level | Role | Size / Weight | Tailwind |
|-------|------|--------------|---------|
| H1 | Page title | 30–36px / Bold | `text-3xl md:text-4xl font-bold tracking-tight` |
| H2 | Section heading | 20–24px / Bold | `text-xl font-bold` with left border accent |
| H3 | Card / article heading | 16px / Semibold | `text-base font-semibold` |
| Hero | Full-width display | 36–60px / Bold | `text-4xl md:text-6xl font-bold tracking-tight` |
| Body | Standard copy | 14–16px / Normal | `text-sm md:text-base` |
| Caption / Label | Microcopy, eyebrow | 11–12px / Semibold | `text-xs font-semibold uppercase tracking-wide` |

**Rules:**
- Eyebrow labels (e.g. "Services", "Company") appear above H1/H2 in muted `text-primary`, uppercase, with wide tracking.
- H2 section headings use a left border accent: `border-l-4 border-primary pl-3`.
- Body text is never condensed or below 13px.
- Do not add decorative fonts or web fonts via CDN unless already in the project.

---

## 5. Spacing & Layout

- **Max content width:** `max-w-6xl` (72rem / 1152px)
- **Section gap (vertical rhythm):** `space-y-16` between major page sections
- **Internal section spacing:** `space-y-6` within sections
- **Page top padding:** `pt-10`
- **Page bottom padding:** `pb-16`
- **Horizontal padding:** `px-4` (mobile) / auto (desktop, constrained by max-w)

**Principles:**
- More space is better. Never compress sections to fit more content above the fold.
- Card grids use `gap-6` minimum.
- Hero sections: `h-[70vh] md:h-[85vh]` minimum height.
- Section headers always have `space-y-2` between eyebrow / H2 / description line.

---

## 6. Component Guidance

### Cards
- Background: `bg-white`, border: `border border-[#9eb9df]`, rounded: `rounded-xl`
- Use `shadow-sm` by default; `shadow-md` on hover or for high-emphasis cards
- Tinted variant for service cards: `bg-[#f5f8ff]`

### Buttons / CTAs
- **Primary CTA:** `rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark`
- **Secondary CTA (ghost):** `rounded-full border border-white/80 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur hover:bg-white/20`
- **Text link:** `text-sm font-semibold text-primary hover:underline`
- **Footer arrow CTA:** Large rounded-full white icon (`h-16 w-16 md:h-20 md:w-20`) with brand-colored arrow
- Avoid small, pill-less square buttons. All action buttons use `rounded-full`.

### Badges / Tags
- `inline-flex rounded-full bg-primary px-3 py-1 text-[11px] font-semibold tracking-wide text-white`
- Used for: category labels, service numbers, employment types

### Forms
- Input focus ring: `focus:border-primary focus:ring-1 focus:ring-primary`
- Submit button: primary CTA style with `rounded-full`
- Validation errors: `text-xs font-semibold text-red-600`

### Navigation
- Sticky header: `sticky top-0 z-30 bg-white/90 backdrop-blur shadow-sm`
- Active/hover: `hover:text-primary`
- Mobile: hamburger toggle, full-width dropdown below header

### Footer
- Background: `#0047AB` (brand blue)
- Text: `text-slate-50`
- Two-column CTA layout, company info block, copyright + nav row
- Section dividers: `border-white/25`

---

## 7. Hero & Section Composition

**Hero (full-width):**
- Use a dark gradient background (navy → brand blue) as the default until real photography is available
- Overlay: `bg-black/20` for legibility
- Content: centered, `text-center`, max-w-4xl
- Structure: eyebrow label → H1 display → 1–2 line tagline → CTA pair

**Section headers (within content):**
```
<header class="space-y-2">
  <p class="text-xs font-semibold uppercase tracking-wide text-primary">Eyebrow</p>
  <h2 class="border-l-4 border-primary pl-3 text-xl font-bold">見出し</h2>
  <p class="text-sm text-slate-600">Supporting description.</p>
</header>
```

**Page header (top of each page):**
```
<header class="space-y-3">
  <p class="text-xs font-semibold uppercase tracking-wide text-primary">Eyebrow</p>
  <h1 class="text-3xl font-bold tracking-tight md:text-4xl">ページタイトル</h1>
  <p class="max-w-2xl text-sm text-slate-600 md:text-base">Description.</p>
</header>
```

---

## 8. Accessibility

- All interactive elements have visible focus states (ring-2 / ring-primary).
- Minimum tap target: 44×44px for mobile CTAs.
- Images require descriptive `alt` text. Decorative gradients use empty alt or are CSS backgrounds.
- Color is not the only indicator of state (e.g., error also shows text).
- WCAG AA contrast minimum for all body and interactive text.
- `lang="ja"` is set on the `<html>` element.

---

## 9. Implementation Notes (Next.js / Tailwind)

- **Framework:** Next.js App Router (TypeScript). Prefer server components; use `"use client"` only for interactive forms.
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss"`). Color tokens are defined in `tailwind.config.ts` and mirrored as CSS variables in `globals.css`.
- **Color tokens in use:**
  - `bg-primary` / `text-primary` / `border-primary` → `#0047AB`
  - `hover:bg-primary-dark` → `#003580`
  - `bg-primary-light` → `#e0eeff`
- **Data:** Airtable via server-side fetch in `src/lib/airtable.ts`. No client-side Airtable calls.
- **Secrets:** All API keys are server-only env vars (`AIRTABLE_API_KEY`, `AIRTABLE_BASE_ID`). Never expose to client, logs, or metadata.
- **Placeholder images:** Use CSS gradient backgrounds (`bg-gradient-to-br from-[#0d1b3e] to-[#0047AB]`) until real photography is available.
- **Site URL:** Set `NEXT_PUBLIC_SITE_URL` in `.env.local` for the production domain. Default placeholder: `https://fujikawa-alumi.jp`.
- **Airtable table mapping:**
  - `company` — company profile (name, address, tel, fax, etc.)
  - `news` — news/announcements
  - `vehicles` — repurposed for works/service items (rename via `AIRTABLE_TABLE_VEHICLES` env if needed)
  - `recruit` — job postings
  - `contact` — form submissions

---

## 10. Content Principles

- **No fabricated facts.** Use approved company data only. For missing data, use cautious placeholders.
- **Recruit page:** Generic wording until confirmed positions exist. Use: 「募集状況や業務内容の詳細につきましては、お問い合わせください。」
- **Service descriptions:** Ground in actual business: アルミサッシ加工・取付 / ビル用・住宅用サッシ / 建具工事.
- **Copy tone:** Simple declarative sentences. Japanese B2B register. No exclamation marks. No superlatives. No logistics or transport terminology.

---

*Last updated: 2026-04-16*  
*Design reference: Droga5 DESIGN.md adapted for Fujikawa Aluminum corporate context.*
