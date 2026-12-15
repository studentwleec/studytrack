# StudyTrack Design System

**Direction:** Modern Lavender · **Version:** 1.1.0 · **Status:** Approved · **Last updated:** 15 December 2026

> This document is the single source of truth for every visual and interaction decision in StudyTrack.
> If a value, state, or pattern is not defined here, it does not exist yet. Propose it, review it, document it — then build it.

| At a glance | Value |
| --- | --- |
| Brand primary | `#8B5CF6` |
| Filled action | `#7C3AED` (AA-safe with white text) |
| App canvas | `#F8FAFC` |
| Surface | `#FFFFFF` |
| Primary text | `#1E1B2E` |
| Typeface | Inter |
| Sidebar | 250px fixed |
| Page padding | 32px desktop · 24px tablet · 16px mobile |
| Radius scale | 8 · 10 · 16 · 20 · full |
| Motion | 120–320ms, purposeful only |

---

## Contents

1. [Brand and principles](#1-brand-and-principles)
2. [Color system](#2-color-system)
3. [Typography](#3-typography)
4. [Layout system](#4-layout-system)
5. [Components](#5-components)
6. [Dashboard](#6-dashboard)
7. [Iconography](#7-iconography)
8. [Spacing and radius](#8-spacing-and-radius)
9. [Motion and interaction](#9-motion-and-interaction)
10. [Accessibility](#10-accessibility)
11. [Dark mode](#11-dark-mode)
12. [Implementation](#12-implementation)
13. [Governance](#13-governance)

---

## 1. Brand and principles

### 1.1 Product

**StudyTrack** is a modern academic productivity platform for students. It brings homework, assignments, exams, schedules, deadlines, courses, and progress into one calm workspace.

| Attribute | Definition |
| --- | --- |
| Audience | High-school and university students (16–25), task-heavy, mobile-first, deadline-driven |
| Purpose | Reduce academic overwhelm by making what matters next obvious |
| Promise | “Know what’s due, what’s next, and how far you’ve come — in five seconds.” |
| Category | Premium productivity SaaS, education |
| Feeling | Calm control, forward momentum, quiet confidence |

### 1.2 Personality

| We are | We are not | In practice |
| --- | --- | --- |
| Modern | Trend-chasing | Clean layouts, current type, no novelty effects |
| Friendly | Childish | Warm microcopy, no cartoon mascots or emoji clutter |
| Minimalist | Empty | Generous whitespace with clear information hierarchy |
| Elegant | Decorative | Soft lavender accents, restrained shadows, no gradients |
| Organized | Rigid | Predictable structure, flexible views |
| Motivating | Pressure-driven | Progress framed positively; never guilt or red alarms everywhere |
| Professional | Corporate-cold | Precise, human, approachable language |

### 1.3 Voice and tone

Short, specific, encouraging. Sentence case. Active verbs. Never blame the student.

| Instead of | Write |
| --- | --- |
| “You failed to complete 3 tasks.” | “3 tasks rolled over to today.” |
| “No data available.” | “Your week is clear. Add a task to get started.” |
| “Error: invalid input.” | “Enter a due date on or after today.” |
| “Congratulations!!! 🎉🎉” | “Nice work — 80% of this week’s tasks are done.” |

Buttons use verb-first labels: **New task**, **Add course**, **Save changes**, **Delete task**.

### 1.4 Logo

- **Symbol:** rounded lavender tile (36px, radius 10px) containing a white check + track mark.
- **Wordmark:** “StudyTrack”, Inter 700, 18px, tracking `-0.01em`, `#1E1B2E`.
- **Lockup:** symbol + 12px gap + wordmark, vertically centered.
- **Clear space:** at least the height of the symbol on all sides.
- **Minimum size:** 24px symbol height; never scale the wordmark below 14px.
- **Dark mode:** white wordmark, lavender-400 tile, dark check.
- **Never:** recolor outside the palette, rotate, outline, add shadows, stretch, or place on busy imagery.

### 1.5 Design principles

1. **Clarity before decoration.** Every element earns its place by helping the student decide or act.
2. **Lavender is a signal, not a surface.** Roughly 10% of any screen; it marks action, selection, and progress.
3. **Calm density.** Group related information, leave breathing room, and show one primary action per region.
4. **Consistency is a feature.** Use tokens only. No one-off hex codes, spacing, or radii.
5. **Accessible by default.** Contrast, focus, keyboard, labels, and status text are part of the design — not a later pass.
6. **Progress should feel visible.** Show completion, momentum, and next steps without gamified pressure.

### 1.6 Non-negotiables

- Lavender `#8B5CF6` is the brand accent; filled actions use `#7C3AED` so white labels pass contrast.
- All spacing comes from the 4–40px scale.
- All radii come from 8 / 10 / 16 / 20 / full.
- Every interactive element has hover, focus-visible, active, and disabled behavior defined.
- Status is never communicated by color alone.
- New components must work in light mode, dark mode, keyboard, and at 320px width before merge.

---

## 2. Color system

### 2.1 Primary palette

| Token | Hex | Name | Role |
| --- | --- | --- | --- |
| `--st-lavender-50` | `#F5F3FF` | Lavender Background | Page washes, hover wash, selected rows |
| `--st-lavender-100` | `#EDE9FE` | Lavender Soft | Active nav, soft badges, selected states |
| `--st-lavender-200` | `#DDD6FE` | Lavender 200 | Lavender borders, chart secondary, card hover |
| `--st-lavender-300` | `#C4B5FD` | Lavender 300 | Dark-mode action hover, decorative bars |
| `--st-lavender-400` | `#A78BFA` | Primary Light | Dark-mode accent, chart highlights |
| `--st-lavender-500` | `#8B5CF6` | Primary Lavender | Brand, icons, focus border, charts, links on dark |
| `--st-lavender-600` | `#7C3AED` | Primary Dark | Filled actions, links, focus outline |
| `--st-lavender-700` | `#6D28D9` | Lavender 700 | Action hover, active nav text |
| `--st-lavender-800` | `#5B21B6` | Lavender 800 | Action pressed, high-emphasis text |
| `--st-lavender-900` | `#4C1D95` | Lavender 900 | Reserved; rare emphasis |

> **Why two “primary” values?** White text on `#8B5CF6` measures ≈3.5:1, which is acceptable for large text and UI graphics but not for 14px button labels. Filled actions therefore use `#7C3AED` (≈5.7:1). `#8B5CF6` stays the brand accent for icons, charts, focus borders, and selection.

### 2.2 Neutral palette

| Token | Hex | Role |
| --- | --- | --- |
| `--st-neutral-0` | `#FFFFFF` | Surfaces, cards, sidebar, modals |
| `--st-neutral-50` | `#F8FAFC` | Main app background, table hover, ghost hover |
| `--st-neutral-100` | `#F1F5F9` | Sunken surfaces, disabled fills, chart tracks |
| `--st-neutral-200` | `#E2E8F0` | Default borders, dividers |
| `--st-neutral-300` | `#CBD5E1` | Hover borders, stronger separators |
| `--st-neutral-400` | `#94A3B8` | Muted text, placeholders, decorative icons |
| `--st-neutral-500` | `#64748B` | Secondary text, labels, table headers |
| `--st-neutral-900` | `#1E1B2E` | Primary text, headings, high-contrast fills |

**Muted text restriction:** `#94A3B8` on white is ≈2.6:1. Use it only for placeholders, timestamps that are repeated elsewhere, disabled labels, and decorative icons — never for essential instructions or metadata needed to complete a task. Essential secondary text uses `#64748B` (≈4.8:1).

### 2.3 Semantic palette

Each semantic color has four roles: base (icons/accents), strong (text on soft), soft (background), and border.

| Meaning | Base | Strong text | Soft background | Border | Usage |
| --- | --- | --- | --- | --- | --- |
| Success | `#10B981` | `#047857` | `#ECFDF5` | `#A7F3D0` | Completed, on track, saved |
| Warning | `#F59E0B` | `#B45309` | `#FFFBEB` | `#FDE68A` | Due soon, medium priority, attention |
| Danger | `#EF4444` | `#B91C1C` | `#FEF2F2` | `#FECACA` | Overdue, destructive actions, errors |
| Information | `#3B82F6` | `#1D4ED8` | `#EFF6FF` | `#BFDBFE` | Tips, in-progress, neutral announcements |

Filled destructive actions use `#DC2626` (white text ≈4.8:1), hover `#B91C1C`, pressed `#991B1B`. Do **not** place white text on `#EF4444` at small sizes (≈3.8:1).

### 2.4 Surface hierarchy and color proportion

| Layer | Token | Value |
| --- | --- | --- |
| App canvas | `--st-color-bg` | `#F8FAFC` |
| Base surface | `--st-color-surface` | `#FFFFFF` |
| Raised surface (modal, dropdown) | `--st-color-surface-raised` | `#FFFFFF` |
| Sunken surface (wells, disabled) | `--st-color-surface-sunken` | `#F1F5F9` |
| Hover surface | `--st-color-surface-hover` | `#F8FAFC` |
| Lavender wash | `--st-color-primary-wash` | `#F5F3FF` |
| Lavender soft | `--st-color-primary-soft` | `#EDE9FE` |

**60 / 30 / 10 rule**

- **60%** neutral canvas and white surfaces.
- **30%** structure: text, borders, spacing, secondary surfaces.
- **10%** lavender plus semantic accents.

A screen with more than ~10% saturated lavender loses hierarchy and feels heavy. Neutral cards with one lavender accent outperform lavender-filled cards.

### 2.5 Interaction states

**Filled and text buttons**

| Variant | Default | Hover | Pressed (`:active`) | Focus-visible | Disabled |
| --- | --- | --- | --- | --- | --- |
| Primary | bg `#7C3AED`, text `#FFFFFF` | bg `#6D28D9` | bg `#5B21B6`, translateY(1px) | outline 2px `#7C3AED`, offset 2px | bg `#F1F5F9`, text `#94A3B8`, no shadow |
| Secondary | bg `#FFFFFF`, border `#E2E8F0`, text `#1E1B2E` | bg `#F8FAFC`, border `#CBD5E1` | bg `#F1F5F9` | outline 2px `#7C3AED`, offset 2px | bg `#F1F5F9`, text `#94A3B8`, border `#E2E8F0` |
| Ghost | bg transparent, text `#64748B` | bg `#F5F3FF`, text `#6D28D9` | bg `#EDE9FE`, text `#6D28D9` | outline 2px `#7C3AED`, offset 2px | text `#94A3B8`, bg transparent |
| Danger | bg `#DC2626`, text `#FFFFFF` | bg `#B91C1C` | bg `#991B1B` | outline 2px `#B91C1C`, offset 2px | bg `#F1F5F9`, text `#94A3B8` |

**Navigation item**

| State | Background | Text | Icon | Other |
| --- | --- | --- | --- | --- |
| Default | transparent | `#64748B` | `#64748B` | 500 weight |
| Hover | `#F8FAFC` | `#1E1B2E` | `#64748B` | — |
| Active | `#EDE9FE` | `#6D28D9` | `#7C3AED` | 600 weight, 3px lavender bar |
| Focus-visible | unchanged | unchanged | unchanged | inset outline 2px `#7C3AED` |

**Input**

| State | Border | Background | Ring |
| --- | --- | --- | --- |
| Default | `#E2E8F0` | `#FFFFFF` | none |
| Hover | `#CBD5E1` | `#FFFFFF` | none |
| Focus | `#8B5CF6` | `#FFFFFF` | `0 0 0 3px rgba(139,92,246,.35)` |
| Error | `#EF4444` | `#FFFFFF` | `0 0 0 3px rgba(239,68,68,.30)` on focus |
| Success (optional) | `#10B981` | `#FFFFFF` | `0 0 0 3px rgba(16,185,129,.25)` on focus |
| Read-only | `#E2E8F0` | `#F8FAFC` | none |
| Disabled | `#E2E8F0` | `#F8FAFC` | none; text `#94A3B8`, `cursor: not-allowed` |

**Interactive card**

| State | Border | Shadow | Transform |
| --- | --- | --- | --- |
| Default | `#E2E8F0` | `--st-shadow-sm` | none |
| Hover | `#DDD6FE` | `--st-shadow-md` | `translateY(-2px)` |
| Pressed | `#C4B5FD` | `--st-shadow-sm` | `translateY(0)` |
| Focus-visible | `#8B5CF6` | `--st-shadow-md` | none; outline 2px offset 2px |
| Selected | `#A78BFA` | `--st-shadow-sm` | background `#F5F3FF` |

### 2.6 Contrast reference

All ratios are approximations; verify with a contrast checker before shipping.

| Pair | Ratio | Approved for |
| --- | --- | --- |
| `#1E1B2E` on `#FFFFFF` | ≈16.9:1 | All text |
| `#1E1B2E` on `#F8FAFC` | ≈16.1:1 | All text |
| `#64748B` on `#FFFFFF` | ≈4.8:1 | Body, labels, metadata |
| `#64748B` on `#F8FAFC` | ≈4.6:1 | Body, labels, metadata |
| `#94A3B8` on `#FFFFFF` | ≈2.6:1 | Non-text only |
| `#7C3AED` on `#FFFFFF` | ≈5.7:1 | Links, normal-size text |
| `#6D28D9` on `#FFFFFF` | ≈7.1:1 | Links, emphasis |
| `#FFFFFF` on `#7C3AED` | ≈5.7:1 | Button labels |
| `#FFFFFF` on `#8B5CF6` | ≈3.5:1 | Large text (≥18.66px bold / 24px) and icons only |
| `#FFFFFF` on `#DC2626` | ≈4.8:1 | Danger button labels |
| `#6D28D9` on `#EDE9FE` | ≈6.0:1 | Active nav |
| `#7C3AED` on `#F5F3FF` | ≈5.2:1 | Ghost hover text |
| `#B91C1C` on `#FEF2F2` | ≈5.9:1 | Error text, overdue badge |
| `#B45309` on `#FFFBEB` | ≈4.8:1 | Warning text |
| `#047857` on `#ECFDF5` | ≈5.3:1 | Success text |
| `#1D4ED8` on `#EFF6FF` | ≈6.2:1 | Info text |

### 2.7 Color rules

- Use semantic colors only to communicate meaning, never for decoration.
- Never use color alone: pair with a label, icon, dot shape, or pattern.
- No gradients on buttons, cards, or navigation. Flat, calm surfaces only.
- Do not place white text on lavender-500 below large-text sizes.
- Text on soft semantic backgrounds uses the matching **strong** token.
- Charts use lavender-400, lavender-600, and neutral-200; semantic colors only when the data is semantic.
- Links use `#7C3AED`, hover `#6D28D9`, and underline on hover. No separate visited color; visited links keep the same lavender to preserve hierarchy.
- Colored shadows are prohibited except the lavender tint in `--st-shadow-lg`.
- Never use pure black (`#000`) or pure white (`#FFF`) as dark-mode text/background.
- Selection color: lavender-100 background with `#1E1B2E` text.

---

## 3. Typography

### 3.1 Typeface

**Inter** is the only UI typeface. Use the variable font where possible.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
  rel="stylesheet"
>
```

For production, self-host the Inter variable `.woff2` with `font-display: swap` and preload the latin subset. Fallback stack is defined in `--st-font-sans` and must not be edited per component.

Weights: **400 regular**, **500 medium**, **600 semibold**, **700 bold**. Never use 300 or 800+.

### 3.2 Type scale

| Token | Size / line height | Weight | Tracking | Usage |
| --- | --- | --- | --- | --- |
| `page-title` | 32 / 40px (28 / 36px < 768px) | 700 | `-0.02em` | Page headline, one per page |
| `section-title` | 24 / 32px | 600 | `-0.01em` | Major sections |
| `subsection` | 20 / 28px | 600 | `-0.01em` | Sub-sections, modal titles on large screens |
| `card-title` | 18 / 26px | 600 | `-0.01em` | Card headers |
| `card-title-sm` | 16 / 24px | 600 | `0` | Dense cards, list headers |
| `body-lg` | 16 / 26px | 400 | `0` | Intro copy, empty states |
| `body` | 14 / 22px | 400 | `0` | Default UI body |
| `body-strong` | 14 / 22px | 600 | `0` | Values, emphasis, form labels |
| `secondary` | 12 / 18px | 400 | `0` | Metadata, helper text |
| `label` | 12 / 16px | 500 | `0.01em` | Field labels, compact labels |
| `overline` | 11 / 16px | 600 | `0.06em`, uppercase | Section eyebrows, table headers |
| `stat` | 28 / 34px | 700 | `-0.02em`, tabular | Statistic values |
| `button` | 14 / 20px | 600 | `0` | Button labels |
| `nav` | 14 / 20px | 500 | `0` | Sidebar and tab labels |
| `code` | 14 / 22px | 400 | `0` | IDs, formulas (JetBrains Mono) |

### 3.3 Typographic rules

- **Hierarchy:** exactly one `h1` per page. Do not skip heading levels.
- **Line length:** body copy max `72ch`; helper text max `48ch`; card titles wrap to two lines maximum.
- **Alignment:** left-align text. Right-align numeric table columns and stat comparisons.
- **Numbers:** use `font-variant-numeric: tabular-nums` for stats, deadlines, grades, and tables.
- **Case:** sentence case everywhere except overlines and table headers. No all-caps body copy.
- **Emphasis:** use weight 600 and color before italics. Italics only for citations.
- **Truncation:** single-line ellipsis with a `title` attribute or accessible tooltip; never clip mid-glyph.
- **Minimum size:** 11px, and only for overlines. Body text never below 12px.
- **Paragraph spacing:** 12px between paragraphs, 16px before a new group.
- **Contrast:** body and essential metadata use `#1E1B2E` or `#64748B`. Muted `#94A3B8` is supplementary only.

### 3.4 Responsive type

| Token | Desktop | Mobile (<768px) |
| --- | --- | --- |
| Page title | 32 / 40 | 28 / 36 |
| Section title | 24 / 32 | 20 / 28 |
| Card title | 18 / 26 | 16 / 24 |
| Body | 14 / 22 | 14 / 22 |
| Input text | 14 / 20 | 16 / 24 (prevents iOS zoom) |

---

## 4. Layout system

### 4.1 Application shell

```
┌────────────────────────┬────────────────────────────────────────────────┐
│  ◈ StudyTrack          │  Top bar · search · notifications · profile    │ 64px
├────────────────────────┼────────────────────────────────────────────────┤
│  Overview        ●     │  Page header                      [ + New task ]│
│  Tasks                 │  Tuesday, 15 December 2026                     │
│  Calendar              │  ┌────────┬────────┬────────┬────────┐         │
│  Courses               │  │ Stat   │ Stat   │ Stat   │ Stat   │         │
│  Progress              │  └────────┴────────┴────────┴────────┘         │
│                        │  ┌────────────────────────┬──────────────┐    │
│                        │  │ Upcoming deadlines     │ Weekly       │    │
│                        │  ├────────────────────────┤ progress     │    │
│                        │  │ Recent tasks           │ Quick actions│    │
│                        │  └────────────────────────┴──────────────┘    │
│  ─────────────────     │                                                │
│  ◉ Maya Chen           │                                                │
└────────────────────────┴────────────────────────────────────────────────┘
         250px                              remaining width
```

- Sidebar: fixed, 250px, full viewport height, white, 1px right border `#E2E8F0`.
- Top bar: sticky, 64px, white, 1px bottom border, z-index 30.
- Main: fills remaining width, background `#F8FAFC`, padding 32px.
- Content container: max-width **1440px**, centered above 1504px viewport; pages never stretch edge-to-edge on ultrawide screens.
- Scroll: only the main region scrolls on desktop; sidebar stays fixed.

### 4.2 Breakpoints

Mobile-first media queries: `480px`, `768px`, `1024px`, `1280px`, `1536px`.

| Name | Width | Sidebar | Page padding | Stats grid | Main columns | Navigation |
| --- | --- | --- | --- | --- | --- | --- |
| Compact | < 480px | Hidden | 16px | 1 column | 1 column | Bottom nav |
| Mobile | 480–767px | Hidden | 16px | 2 columns | 1 column | Bottom nav |
| Tablet | 768–1023px | Drawer (288px) | 24px | 2 columns | 1 column | Top bar menu + drawer |
| Laptop | 1024–1279px | Rail (76px) | 24px | 2 columns | 2 columns | Top bar toggle + rail |
| Desktop | 1280–1535px | Fixed 250px | 32px | 4 columns | 2 columns | Fixed sidebar |
| Wide | ≥ 1536px | Fixed 250px | 32px | 4 columns | 2 columns | Fixed sidebar, centered content |

### 4.3 Grid

- 12-column grid, gutters: 24px desktop, 20px tablet, 16px mobile.
- Dashboard stat grid: `repeat(auto-fit, minmax(220px, 1fr))`.
- Main dashboard grid (≥1024px): `minmax(0, 1.5fr) minmax(300px, 1fr)`, gap 24px.
- Card grids use `minmax(280px, 1fr)` and never force more columns than content supports.
- Forms: max-width 720px, two columns at ≥768px with 16px gap; single column below.
- Reading/detail layouts: 720px main + 320px aside at ≥1024px, gap 24px.

### 4.4 Page rhythm

| Space | Value |
| --- | --- |
| Top bar → page header | 24px |
| Page header → first block | 24px |
| Between dashboard blocks | 24px |
| Between major sections | 32px |
| Page bottom padding | 40px desktop · 32px mobile |
| Card inner padding | 20px (24px large cards, 16px mobile) |

### 4.5 Responsive rules

**Desktop**
- Sidebar always visible, 250px.
- Top bar contains search, notifications, avatar.
- Page padding 32px; card grids 2–4 columns.
- Modals centered with a soft backdrop.

**Tablet**
- Sidebar becomes an off-canvas drawer, 288px, with backdrop.
- Two-column stat grids; dashboard single column.
- Padding 24px; touch targets ≥44px.
- Tables may switch to card lists below 768px.

**Mobile**
- Bottom navigation, 64px + safe-area inset, 4–5 destinations max, visible labels.
- Quick-add FAB: 56px, radius 16px, action primary, plus 24px, positioned 16px above the bottom nav. Hide it on Calendar and Settings when it would cover dense content.
- Top bar 56px with menu, search icon, notifications and avatar.
- Single column, 16px padding, cards full width.
- Primary actions may become full-width; forms stack; inputs use 16px text.
- Modals become bottom sheets below 640px.
- No horizontal page scroll at 320px. Tables scroll inside their own container or become cards.

---

## 5. Components

> Hex values in component specs describe the **light theme**. Implement with the matching `--st-…` tokens so the dark theme overrides apply automatically. Never paste these hex values into component files.

### 5.1 Sidebar

**Specification**

| Property | Value |
| --- | --- |
| Width | 250px expanded · 76px rail · 288px mobile drawer |
| Background | `#FFFFFF` |
| Border | 1px right `#E2E8F0` |
| Padding | 16px |
| Brand row | 40px tall, margin-bottom 24px, 8px horizontal padding |
| Nav item height | 40px (44px in drawer) |
| Nav item radius | 10px |
| Nav item padding | 0 12px |
| Icon size / gap | 20px / 12px |
| Section label | 11px, 600, uppercase, `#64748B`, 20px top margin, 8px bottom |
| Footer | 1px top divider, 16px top margin, profile row 48px |

**Anatomy**

1. Logo tile + “StudyTrack” wordmark.
2. Scrollable navigation group with optional overline label (“Workspace”).
3. Primary items: Overview, Tasks, Calendar, Courses, Progress.
4. Secondary group: Settings, Help.
5. Footer: avatar (32px), name (14/600), email or plan (12/500, secondary), menu icon.

**Active state:** background `#EDE9FE`, text `#6D28D9`, icon `#7C3AED`, weight 600, 3px lavender bar inset 8px vertically at the left edge. Add `aria-current="page"`.

**Counts:** small pill at the right, 20px tall, 0 8px padding, radius full, 11/600. Active item: white background, primary-700 text. Inactive: lavender-50 background, primary-700 text.

**Collapse behavior**
- 1024–1279px: 76px icon rail. Icons centered, labels hidden, tooltips on hover/focus.
- Expansion is explicit via the top-bar toggle and persists in local storage. Do not expand on hover (layout shift).
- Drawer opens with 240ms slide, backdrop `rgba(30,27,46,.45)`, focus trapped, `Esc` closes, focus returns to the toggle.
- Footer profile stays pinned; only the nav area scrolls.

**Do not:** add colored backgrounds per section, use filled icons for inactive items, or nest more than one level without a flyout.

### 5.2 Top bar

| Property | Desktop | Mobile |
| --- | --- | --- |
| Height | 64px | 56px |
| Background | `#FFFFFF` | `#FFFFFF` |
| Border | 1px bottom `#E2E8F0` | same |
| Padding | 0 32px | 0 16px |
| Sticky | Yes, top 0, z-index 30 | Yes |

- **Left:** drawer/rail toggle (icon-only ghost, 40px), page context or breadcrumb (14/500 secondary).
- **Search:** 40px tall, width 280–320px, icon 20px left inset 12px, visible label “Search tasks and courses”. `⌘K` / `Ctrl+K` and `/` open the search palette. Below 768px, collapse to a 40px icon button with the same accessible name.
- **Right:** notifications icon button with 8px danger dot and accessible label (“Notifications, 3 unread”); divider; avatar 32px + name (desktop only).
- Icon buttons: 40px square, radius 10px, ghost styling, icon 20px.
- On scroll, the top bar may gain `shadow-sm`; never increase its height.

### 5.3 Buttons

**Variants**

| Variant | Use | Background | Text | Border |
| --- | --- | --- | --- | --- |
| Primary | The single most important action in a region | `#7C3AED` | `#FFFFFF` | none |
| Secondary | Supporting actions | `#FFFFFF` | `#1E1B2E` | `#E2E8F0` |
| Ghost | Low-emphasis, toolbar, cancel | transparent | `#64748B` | none |
| Danger | Destructive confirmation only | `#DC2626` | `#FFFFFF` | none |

**Sizes**

| Size | Height | Padding | Font | Icon | Radius |
| --- | --- | --- | --- | --- | --- |
| Small | 32px | 0 12px | 12px / 600 | 16px | 10px |
| Medium (default) | 40px | 0 16px | 14px / 600 | 16px | 10px |
| Large | 48px | 0 20px | 16px / 600 | 20px | 10px |

> Medium is the default in all product UI. Small is reserved for dense tables and toolbars; large for onboarding and mobile primary actions.

**Behavior**
- Transition background, border, color, and box-shadow over 120ms; press with `translateY(1px)`.
- Focus-visible: 2px outline, 2px offset, never removed.
- Loading: 16px spinner replaces the leading icon, label stays, width is preserved, `aria-busy="true"`.
- Icon-only: 40×40px, `aria-label` required, tooltip optional; 44×44px hit area on mobile.
- One primary button per view region. On mobile forms, the primary action may be full width.
- Disabled uses the native `disabled` attribute. Use `aria-disabled="true"` for link-styled actions and block activation in JS.
- Minimum touch target: 44×44px at <768px, even if the visual button is 40px.

**Do not:** use gradients, pill-shaped buttons, all-caps labels, icons without labels for primary actions, or more than one danger button in a dialog.

### 5.4 Cards

**Base card**

| Property | Value |
| --- | --- |
| Background | `#FFFFFF` |
| Border | 1px `#E2E8F0` |
| Radius | 16px |
| Shadow | `0 1px 2px rgba(30,27,46,.04), 0 2px 8px -2px rgba(30,27,46,.06)` |
| Padding | 20px (24px large, 16px mobile) |
| Title | 18/26, 600, `#1E1B2E` |
| Description | 14/22, `#64748B` |
| Header gap | 4px between title and description |
| Header → body | 16px |
| Footer | 16px top border `#F1F5F9`, 16px top padding |

- **Default cards are static.** Do not add hover lift unless the whole card is clickable.
- **Interactive cards** are fully clickable with a single focusable element, hover lift, and focus outline.
- **Selected cards** use lavender border + wash; never rely on border color alone — include a check or selected label where selection matters.
- **No nested cards.** Use dividers and sections inside a card.
- **Stat card:** icon chip 36px (radius 10px, soft semantic background), label 12/500 secondary, value 28/34/700 tabular, delta 12/500 with arrow icon and text. Min-height 112px.
- **Empty card:** 48px lavender wash icon tile, 20px primary icon, title 16/600, description 14 secondary, one action. Center-aligned with 32px vertical padding.

**Do not:** combine a shadow, a lavender border, and a tinted background on the same card, or use cards purely as decoration.

### 5.5 Inputs and form controls

**Field anatomy:** label → control (8px gap) → helper text (8px gap) → error (8px gap, replaces helper).

| Property | Value |
| --- | --- |
| Height | 40px (small 32px, large 48px) |
| Radius | 10px |
| Border | 1px `#E2E8F0` |
| Background | `#FFFFFF` |
| Text | 14/20, `#1E1B2E` |
| Placeholder | `#94A3B8` |
| Padding | 0 12px |
| Label | 14/20, 500, `#1E1B2E` |
| Helper / error | 12/18 |
| Focus ring | 3px lavender at 35% + `#8B5CF6` border |
| Field spacing | 20px vertical between fields |

**Text input**
- `:hover` border `#CBD5E1`; `:focus` primary border + ring.
- Error: `#EF4444` border, error ring, `aria-invalid="true"`, `aria-describedby` pointing to the message, `AlertCircle` 16px icon, message `#B91C1C`.
- Success is optional and only shown after server confirmation (e.g., username available).
- Read-only: sunken background, normal text, no ring. Disabled: sunken background, muted text, `not-allowed` cursor.
- Do not use placeholders as labels. Always render a visible `<label>`.

**Select**
- Same dimensions as text input; native `<select>` for reliability, custom 16px chevron at right inset 12px.
- Group options with `<optgroup>`; include a disabled “Select a course” placeholder.

**Textarea**
- Min-height 96px; padding 12px; vertical resize only; helper text below.

**Search**
- 40px height, 20px search icon inset 12px, padding-left 40px; optional clear button 32px.
- Debounce 200–300ms; announce result counts via `role="status"`.

**Checkbox**
- 20×20px, radius 8px, 1px border `#CBD5E1`; checked: `--st-action-primary` fill with `--st-action-primary-foreground` 12px check.
- Label gap 12px; 44px minimum row height; entire row clickable.
- Indeterminate: lavender fill with a white dash.
- Focus: 2px outline offset 2px.

**Radio**
- 20×20px circle, 2px border; selected shows an 8px lavender dot.
- Use radios for 2–4 exclusive options; use a select for more.

**Toggle**
- Track 40×24px, radius full; off `#E2E8F0`, on `--st-action-primary`; knob 20px in the surface color with 2px inset.
- Label to the left, state text (“On” / “Off”) included for screen readers.
- Transition 120ms; no bounce.

**Form layout**
- Desktop: 2 columns max, 16px column gap, 20px row gap.
- Mobile: single column, full-width controls, 16px input text.
- Group related fields with `<fieldset>` + `<legend>`; explain required fields once at the top and mark required fields individually.
- Validate on blur or submit, not on every keystroke. Move focus to the first invalid field and announce an error summary.

### 5.6 Badges and status

**Base:** height 22px, padding 0 8px, radius full, gap 4px, font 11/600, border 1px, `white-space: nowrap`. Icons inside badges are 12px (the only approved micro-icon size). Every badge contains a text label.

**Priority**

| Badge | Background | Text | Border | Marker |
| --- | --- | --- | --- | --- |
| High | `#FEF2F2` | `#B91C1C` | `#FECACA` | 6px `#EF4444` dot |
| Medium | `#FFFBEB` | `#B45309` | `#FDE68A` | 6px `#F59E0B` dot |
| Low | `#F1F5F9` | `#1E1B2E` | `#E2E8F0` | 6px `#94A3B8` dot |

**Status**

| Badge | Background | Text | Border | Icon |
| --- | --- | --- | --- | --- |
| Completed | `#ECFDF5` | `#047857` | `#A7F3D0` | `CheckCircle2` 12px |
| Pending | `#F1F5F9` | `#1E1B2E` | `#E2E8F0` | `Clock` 12px |
| Overdue | `#FEF2F2` | `#B91C1C` | `#FECACA` | `AlertTriangle` 12px |
| In progress (optional) | `#EFF6FF` | `#1D4ED8` | `#BFDBFE` | `CircleDot` 12px |

- Priority uses a **dot**; status uses an **icon** plus text. This shape difference ensures color is never the only signal.
- Overdue may use a solid critical variant (`#B91C1C` background, white text) in dense tables, but the text must still read “Overdue”.
- Show at most one priority and one status badge per row. Do not stack four badges.
- Use sentence case (“High”, “Pending”, “Overdue”), not uppercase.

### 5.7 Modals

| Size | Width | Use |
| --- | --- | --- |
| Small | 400px | Confirmations, simple prompts |
| Medium (default) | 520px | Task/course forms |
| Large | 680px | Multi-field forms, details |
| Extra large | 840px | Complex editors (rare) |

**Structure**
- Backdrop: `rgba(30,27,46,.45)`, optional 4px blur, z-index 50.
- Panel: white, radius 20px, shadow `--st-shadow-modal`, max-height 85dvh.
- Header: 24px padding, title 18/600, optional description 14/22 secondary, close icon 32px visual with a 44px touch target on mobile.
- Body: 24px horizontal and bottom padding, scrolls independently.
- Footer: 16px top border `#F1F5F9`, 24px padding, actions right-aligned with 8px gap; cancel (secondary/ghost) before the primary action.
- Width: `min(calc(100vw - 32px), <size>)`.

**Behavior**
- Entrance: fade backdrop over 180ms; panel fades and rises 8px with a 0.98 scale over 240ms using `cubic-bezier(.16,1,.3,1)`.
- Focus moves to the first meaningful control; for destructive dialogs, focus Cancel.
- Focus trap, `Esc` closes, backdrop click closes unless the dialog is destructive or has unsaved changes.
- Return focus to the trigger; lock background scroll; `aria-modal="true"`, `aria-labelledby`, optional `aria-describedby`.
- Destructive: title names the object (“Delete ‘Physics lab report’?”), body states the consequence, confirm button repeats the verb (“Delete task”) in danger styling.

**Mobile (<640px)**
- Bottom sheet: full width, top radius 20px, max-height 92dvh, slide-up entrance.
- Header and footer stay visible; body scrolls; footer respects `env(safe-area-inset-bottom)`.
- Only use a drag handle if swipe-to-close is implemented.

### 5.8 Tables and lists

**Table**

| Property | Value |
| --- | --- |
| Container | Card with 16px radius, 1px border, overflow hidden |
| Header height | 44px |
| Header text | 12/16, 600, uppercase, `0.04em`, `#64748B` |
| Header background | `#F8FAFC` |
| Row height | 56px (48px dense) |
| Cell padding | 12px 16px |
| Divider | 1px `#F1F5F9` |
| Hover row | `#F8FAFC` |
| Selected row | `#F5F3FF` |
| Numeric cells | Right-aligned, tabular numbers |

- Use real `<table>` semantics with `<caption>` (visually hidden if needed), `<th scope="col">`, and `aria-sort` on sortable headers.
- First column may be sticky on wide tables; action column is 56px, right-aligned.
- Empty state inside the table spans all columns with a 32px vertical padding.
- Sort control: 16px chevron, visible on hover/focus and permanently for the active column.

**Responsive:** below 768px, convert data tables into stacked cards using the same data — do not turn `<table>` elements into `display: block`. If a wide table must remain, wrap it in a scroll container with `overflow-x: auto`, a min-width, and an edge fade; the page itself must never scroll horizontally.

**Task list row**
- Height 56px desktop / 64px mobile; padding 12px 0; 12px gap.
- Checkbox 20px → title 14/500 → course meta 12 secondary → due date 12 secondary → priority badge → overflow menu.
- Completed: title struck through and muted, checkbox checked, row hover still available.
- Group by “Today”, “Tomorrow”, “This week”, “Later” with 11px overline headers.

**Deadline list row**
- 44×44px date tile, radius 10px, lavender wash background, 1px lavender-200 border; month 11/600 uppercase primary-600, day 16/700 primary-700.
- Title 14/600; course 12 secondary; right side: status badge and relative time (“In 2 days”).
- Divider between rows only, never after the last row.

Lists use `<ul>`/`<li>`; clickable rows use a single link/button wrapper, not nested interactive elements.

### 5.9 Supporting patterns

| Pattern | Specification |
| --- | --- |
| Tabs | 40px tall, 24px gap, 2px bottom indicator `#7C3AED`; inactive text `#64748B`; arrow-key navigation |
| Dropdown menu | White, 1px border, radius 10px, shadow-md, 4px padding; items 36px, radius 8px, 12px padding, 16px icon; destructive item `#B91C1C`; z-index 60 |
| Tooltip | `#1E1B2E` background, white 12/500 text, radius 8px, 4px 8px padding, max 240px, 300ms delay; never the only source of essential information |
| Toast | 360px max, white surface, border, shadow-lg, radius 16px, semantic 20px icon, title 14/600, description 12 secondary, close button; auto-dismiss 5s, pause on hover, `role="status"` (or `alert` for errors) |
| Progress bar | Track 8px, radius full, `#F1F5F9`; fill `#8B5CF6`; label 12/500 above; `role="progressbar"` with values |
| Avatar | 24 / 32 / 40px, circle, initials 11/12/14 600 in `--st-action-primary-foreground` on `--st-action-primary`, or image; 2px ring in the page surface color on overlapping stacks |
| Skeleton | `#F1F5F9` blocks, radius 8px, 1.5s pulse; respect reduced motion; show after 300ms, never as the only loading signal |
| Empty state | 64px lavender wash circle, 24px primary icon, title 16/600, description 14 secondary (max 320px), one action |
| Pagination | 36px square buttons, radius 8px; current page lavender-soft + primary-700; prev/next icon buttons; show range text on mobile |
| Divider | 1px `#E2E8F0` full width; 1px `#F1F5F9` inside cards |

### 5.10 Application patterns

These patterns are part of the shipped application shell and must be reused rather than reinvented.

| Pattern | Specification |
| --- | --- |
| Quick-add FAB | 56×56px, radius 16px, `--st-action-primary` with `--st-action-primary-foreground`, plus icon 24px, `shadow-lg`; fixed right 16px, 16px above the mobile nav and safe area. Visible only below 768px; `aria-label="New task"`. Hidden on screens where it obscures dense content (Calendar, Settings). |
| Search palette | Opened from the top-bar trigger or `⌘K` / `Ctrl+K` / `/`. Modal size medium; search field 48px; results grouped into Tasks and Courses; recent tasks shown before typing; `Esc` closes; `Enter` opens the first result. |
| Search field | 40px high (48px in the palette), radius 10px, 1px border, icon 18–20px, focus ring on the whole field. Input text 14px (16px on mobile). |
| Segmented control | Container `surface-sunken`, radius 10px, 4px padding; items 32px high, radius 8px, 12px font; active item `surface` + `primary-text`; used for Calendar views and Progress ranges. |
| Settings navigation | 220px vertical rail, 40px items, radius 10px; active lavender-soft + primary-700. Below 1024px it becomes a horizontal scrolling row above the panel. |
| Switch | 40×24px track, radius full, 20px thumb, 2px inset; off `border-strong`, on action primary; `role="switch"` and `aria-checked`; 120ms transition. |
| Course tile | 40px (56px large), radius 10px (16px large), lavender wash background, lavender-200 border, course icon 18–26px. Course identity is icon + name + code — never a free-form color picker. |
| Chart bars | 8px top radius, 8–24px gap, track `surface-sunken`; default fill lavender-400, current day lavender-600. Values or an accessible table must always accompany the chart. |

---

## 6. Dashboard

### 6.1 Purpose

The dashboard answers four questions in order: **What’s due? What’s next? Am I on track? How do I add something quickly?** It should be scannable in five seconds and actionable in one click.

### 6.2 Hierarchy and layout

1. Personalized welcome + date + primary actions
2. Overview statistics
3. Upcoming deadlines (primary content)
4. Recent tasks
5. Weekly progress + quick actions (secondary column)

```
┌─────────────────────────────────────────────────────────────────────┐
│ Good morning, Maya                              [ + New task ]      │
│ Tuesday, 15 December 2026                       [ Add deadline ]     │
│                                                                     │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌────────────┐  │
│ │ Active tasks │ │ Due this week│ │ Completed    │ │ Overdue    │  │
│ │ 12           │ │ 5            │ │ 24           │ │ 2          │  │
│ └──────────────┘ └──────────────┘ └──────────────┘ └────────────┘  │
│                                                                     │
│ ┌──────────────────────────────────┐ ┌───────────────────────────┐ │
│ │ Upcoming deadlines        View all│ │ Weekly progress           │ │
│ │ ▸ Physics lab report     Tomorrow │ │  ▁ ▃ ▅ ▂ ▇ ▄ ▆            │ │
│ │ ▸ History essay          Fri      │ │  12 of 18 · 67%           │ │
│ │ ▸ Calculus problem set   Mon      │ ├───────────────────────────┤ │
│ ├──────────────────────────────────┤ │ Quick actions             │ │
│ │ Recent tasks                      │ │ [New task] [Add exam]     │ │
│ │ ○ Chemistry notes        High     │ │ [Calendar] [Focus timer]  │ │
│ └──────────────────────────────────┘ └───────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

### 6.3 Welcome section

- Greeting: 32/40, 700, `#1E1B2E` at ≥1280px; 28/36 below. “Good morning, {first name}”. Use morning before 12:00, afternoon 12:00–17:00, evening after 17:00.
- Date: 14/22, `#64748B`, with a 16px `CalendarDays` icon; format via `Intl.DateTimeFormat` (“Tuesday, 15 December 2026”).
- Actions: **New task** primary (Plus icon), **Add deadline** secondary. On mobile both become full width, primary first.
- No emoji in the greeting. Warmth comes from tone and typography, not decoration.
- Optional: a compact streak indicator (“4-day streak”, Flame icon, warning strong) only when a streak exists.

### 6.4 Statistics cards

Four cards, equal height, responsive `auto-fit, minmax(220px, 1fr)`:

| Card | Icon | Icon colors | Value | Delta example |
| --- | --- | --- | --- | --- |
| Active tasks | `ListChecks` | Lavender | Count | “3 added today” |
| Due this week | `CalendarClock` | Warning | Count | “2 due tomorrow” |
| Completed | `CheckCircle2` | Success | Count | “+5 this week” |
| Overdue | `AlertTriangle` | Danger | Count | “Needs attention” |

- Value: 28/34, 700, tabular; label: 12/500 secondary; delta: 12/500 with 12px arrow or semantic dot.
- Icon glyphs use the semantic **strong** token on their soft chip (e.g., `#B45309` on `#FFFBEB`) so icons keep at least 3:1 contrast.
- Deltas must include text; do not rely on green/red alone.
- Whole card is a link to the filtered task view; hover lift and focus ring apply.
- Never show a negative trend in danger red unless it represents a real problem (overdue), not normal variance.

### 6.5 Upcoming deadlines

- Card title “Upcoming deadlines” + ghost “View all” with `ArrowRight` 16px.
- Show the next 5 items sorted by due date ascending (overdue first, then today, then future).
- Each row: date tile, title, course, right-aligned status badge + relative time. 16px vertical padding, 1px `#F1F5F9` divider.
- “Today” and “Tomorrow” use plain language; further dates use “Fri, 19 Dec”.
- Clicking a row opens the task detail; the checkbox is **not** shown here (this view is about awareness).
- Empty state: “Nothing due this week. Enjoy the space — or get ahead on next week.” + secondary “Add task”.
- Maximum height: 5 rows; do not add internal scroll on desktop.

### 6.6 Recent tasks

- 5 most recently updated tasks; title + course + due + priority badge + overflow menu.
- Checkbox completion is optimistic with a 4-second undo toast (“Task completed. Undo”).
- Completed rows keep position for the session, then fade out over 180ms.
- Group label “Recent tasks” with a ghost “View all”.
- Empty state: “No tasks yet. Add your first assignment to start tracking.”

### 6.7 Weekly progress

- Bar chart, 7 bars (Mon–Sun), height 160px, 8px gap, radius 8px top corners.
- Completed days: `#A78BFA`; today: `#7C3AED`; future/empty: `#F1F5F9` track.
- Y-axis omitted; horizontal gridlines optional at `#F1F5F9`. Value labels only on hover/focus, using a tooltip.
- Summary: “12 of 18 tasks completed” (14/600) + success badge “67%”.
- Streak row: Flame 16px warning + “4-day streak” 12/500 secondary.
- Accessible alternative: a visually hidden table of day, completed, total, plus `aria-label` on the chart. Never encode meaning only in bar height/color.
- Chart text minimum 11px; labels `#64748B`.

### 6.8 Quick actions

- 2×2 grid of secondary buttons, 40px height, icon 16px primary-600, label 14/500 left-aligned.
- Actions: New task, Add exam, Open calendar, Start focus timer.
- Full-width on mobile, 2 columns at ≥480px.
- If an action is unavailable, hide it rather than disable it with no explanation.

### 6.9 Visual rules

- Each card gets at most one lavender accent (icon chip, date tile, or active bar).
- Keep the page background `#F8FAFC`; never tint the whole dashboard lavender.
- Do not use gradients, glassmorphism, oversized hero illustrations, or auto-playing animation.
- Alignment: card headers share the same baseline across columns; stat values align on the same baseline.
- Spacing: 24px between cards, 16px inside list items, 24px page padding.

### 6.10 States

| State | Treatment |
| --- | --- |
| Loading | Skeleton stat cards, list rows, and chart bars; retain layout dimensions to avoid shift |
| Empty (new user) | Welcome message + three-step checklist card (“Add a course”, “Add your first task”, “Set a study goal”) instead of empty charts |
| Partial | Show available sections; never blank the whole page for one failed widget |
| Error | Inline card error with retry action, 20px `AlertTriangle`, description; keep the rest of the dashboard usable |
| Offline | Top banner “You’re offline. Changes will sync when you reconnect.” with info styling; do not block navigation |

---

## 7. Iconography

**Library:** [Lucide](https://lucide.dev) only. Pin the package version and import icons individually for tree-shaking.

| Size | Usage | Stroke |
| --- | --- | --- |
| 12px | Inside badges only | 2 |
| 16px | Inline text, buttons, table actions | 2 |
| 20px | Navigation, inputs, top bar | 2 |
| 24px | Card headers, empty states | 2 |
| 32px | Large empty-state illustrations | 1.75 |

- Icons inherit `currentColor`. Default icon color is `#64748B`; on lavender-soft backgrounds use `#7C3AED`.
- Navigation: inactive `#64748B`, active `#7C3AED`; selected icon sits on lavender-soft.
- Semantic icons use the **strong** semantic color on soft backgrounds (`#047857`, `#B45309`, `#B91C1C`, `#1D4ED8`).
- Icon + label gap: 8px in buttons, 12px in navigation.
- Decorative icons are `aria-hidden="true"`; icon-only controls require `aria-label`.
- Align icons to the text cap-height, not the line box. Use a 16px icon in 20px/22px text without resizing.

**Approved icon map**

| Concept | Icon |
| --- | --- |
| Overview | `LayoutDashboard` |
| Tasks | `ListChecks` |
| Calendar | `CalendarDays` |
| Courses | `BookOpen` |
| Progress | `ChartColumn` |
| Settings | `Settings` |
| Search | `Search` |
| Notifications | `Bell` |
| Add | `Plus` |
| Edit | `Pencil` |
| Delete | `Trash2` |
| More | `MoreHorizontal` |
| Due date | `Clock` |
| High priority | `Flag` |
| Completed | `CheckCircle2` |
| Overdue | `AlertTriangle` |
| Chevron | `ChevronDown` |
| Menu | `Menu` |
| Close | `X` |
| Timer | `Timer` |
| Streak | `Flame` |
| Empty | `Inbox` |
| Info | `Info` |

**Never:** mix icon libraries, use emoji as interface icons, use filled icons for inactive navigation, stretch icons, rotate them decoratively, or use a colored icon without semantic meaning.

---

## 8. Spacing and radius

### 8.1 Spacing scale

| Token | Value | Primary usage |
| --- | --- | --- |
| `--st-space-0` | 0 | Reset |
| `--st-space-1` | 4px | Badge dot gap, tight inline pairs |
| `--st-space-2` | 8px | Icon–label gap, label–control gap |
| `--st-space-3` | 12px | Nav icon gap, cell horizontal padding, input padding |
| `--st-space-4` | 16px | Default card padding (mobile), stack gap, form rows |
| `--st-space-5` | 20px | Card padding, field group gap |
| `--st-space-6` | 24px | Page padding (tablet), grid gap, modal padding |
| `--st-space-7` | 32px | Page padding (desktop), section gap |
| `--st-space-8` | 40px | Page header spacing, page bottom padding |

Rules:
- Never use 5, 6, 10, 14, 18, 22, 28, or 36px **for spacing or padding**. If a gap feels wrong, adjust the grouping, not the scale.
- Inline spacing (icon–text) is 8px; stacked spacing (label–control) is 8px; group spacing is 12–16px; section spacing is 24–32px.
- Component padding presets: compact 16px, default 20px, spacious 24px.
- Page horizontal padding: 16 / 24 / 32px by breakpoint.
- Use `gap` on flex/grid instead of margins between siblings.

### 8.2 Radius scale

| Token | Value | Applies to |
| --- | --- | --- |
| `--st-radius-sm` | 8px | Checkboxes, menu items, pagination buttons, small tags |
| `--st-radius-md` | 10px | Buttons, inputs, selects, dropdowns, icon buttons, date tiles, icon chips |
| `--st-radius-lg` | 16px | Cards, table containers, panels, toasts |
| `--st-radius-xl` | 20px | Modals, large panels, mobile bottom sheets |
| `--st-radius-full` | 9999px | Badges, avatars, pills, progress tracks, dots |

- Never use 12px, 14px, 18px, or 24px radii.
- Nested radius: inner radius = outer radius − padding, with a minimum of 8px. A 16px card with 16px padding gets 8px inner elements, not another 16px card.
- Buttons stay 10px even inside 16px cards.
- Circular elements use `50%` only for avatars, radio dots, and icon dots; otherwise use `--st-radius-full`.

### 8.3 Elevation

| Token | Value | Usage |
| --- | --- | --- |
| `--st-shadow-xs` | `0 1px 2px rgba(30,27,46,.05)` | Inputs, small buttons |
| `--st-shadow-sm` | `0 1px 2px rgba(30,27,46,.04), 0 2px 8px -2px rgba(30,27,46,.06)` | Cards, top bar on scroll |
| `--st-shadow-md` | `0 4px 16px -4px rgba(30,27,46,.10), 0 2px 6px -2px rgba(30,27,46,.05)` | Dropdowns, hovered cards |
| `--st-shadow-lg` | `0 12px 32px -8px rgba(76,29,149,.16), 0 4px 12px -4px rgba(30,27,46,.08)` | Toasts, popovers |
| `--st-shadow-modal` | `0 24px 64px -16px rgba(30,27,46,.28), 0 8px 24px -12px rgba(76,29,149,.18)` | Modals |

- Elevation communicates layering, not importance. Static cards use `shadow-sm`; do not stack shadows.
- In dark mode, prefer lighter surfaces and borders over shadows.

---

## 9. Motion and interaction

### 9.1 Principles

- **Fast:** most feedback completes in 120–180ms.
- **Subtle:** animate opacity and `transform`; avoid width, height, top, and left except for the sidebar width.
- **Purposeful:** motion explains where something came from or confirms an action. No decorative loops.
- **Accessible:** honor `prefers-reduced-motion`; no flashing, parallax, or auto-playing motion.

### 9.2 Tokens

| Token | Value | Usage |
| --- | --- | --- |
| `--st-duration-fast` | 120ms | Hover, press, color changes |
| `--st-duration-base` | 180ms | Focus, tooltip, dropdown, page fade |
| `--st-duration-medium` | 240ms | Modal, drawer, sidebar |
| `--st-duration-slow` | 320ms | Large layout transitions (rare) |
| `--st-ease-standard` | `cubic-bezier(.2, 0, 0, 1)` | Default |
| `--st-ease-enter` | `cubic-bezier(.16, 1, .3, 1)` | Elements entering |
| `--st-ease-exit` | `cubic-bezier(.4, 0, 1, 1)` | Elements leaving |
| `--st-ease-linear` | `linear` | Spinners, progress |

### 9.3 Interaction table

| Interaction | Animation |
| --- | --- |
| Button hover | Background/border/color 120ms |
| Button press | `translateY(1px)`, 120ms |
| Link hover | Color 120ms, underline optional |
| Card hover | `translateY(-2px)` + shadow 180ms |
| Nav item hover/active | Background/color 120ms |
| Input focus | Border + ring 120ms |
| Dropdown/tooltip | Opacity + 4px translate, 180ms |
| Modal | Backdrop fade 180ms; panel fade + 8px rise + scale .98→1, 240ms |
| Drawer/sidebar | Width or translate 240ms `ease-standard` |
| Page/route change | Content fade + 4px rise, 180ms |
| Toast | Fade + 8px rise 240ms; exit 120ms |
| Skeleton | Opacity pulse 1.5s infinite (disabled with reduced motion) |

- Page transitions never block interaction and never cover the whole viewport.
- Limit to one “delight” motion per screen (e.g., completion check), and only if it respects reduced motion.
- Spinners: 16px, 2px stroke, 700ms linear rotation.

```css
@keyframes st-modal-in {
  from { opacity: 0; transform: translateY(8px) scale(.98); }
  to   { opacity: 1; transform: translateY(0)    scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Even with reduced motion, preserve state changes (color, visibility) and show a text loading indicator.

---

## 10. Accessibility

**Target:** WCAG 2.2 Level AA. Accessibility is a release requirement, not a follow-up task.

### 10.1 Contrast

- Normal text (<18.66px bold / <24px): minimum 4.5:1.
- Large text and UI graphics: minimum 3:1.
- Focus indicators: at least 3:1 against adjacent colors.
- Do not use `#94A3B8` for essential text; it is reserved for placeholders and decoration.
- White text on lavender-500 is limited to large text/icons; filled actions use lavender-600.

### 10.2 Focus

- Every interactive element has a visible `:focus-visible` state.
- Default: 2px solid `#7C3AED`, offset 2px. On dark: 2px solid `#C4B5FD`.
- Inputs: primary border + 3px translucent ring; error inputs use the danger ring.
- Never use `outline: none` without an equally visible replacement.
- Focus order follows visual order. Do not use positive `tabindex`.

### 10.3 Keyboard

| Key | Expected behavior |
| --- | --- |
| `Tab` / `Shift+Tab` | Move through interactive elements |
| `Enter` / `Space` | Activate buttons, links, checkboxes |
| `Esc` | Close modal, drawer, dropdown, tooltip |
| Arrow keys | Navigate tabs, menus, radio groups |
| `Home` / `End` | First/last item in menus, tabs, lists |
| `Cmd/Ctrl + K` | Focus global search (optional) |

- Modals and drawers trap focus until closed, then return focus to the trigger.
- Provide a “Skip to main content” link as the first focusable element.
- Sidebar drawers close on `Esc` and backdrop click; body scroll is locked while open.

### 10.4 Semantics

- Landmarks: `<header>`, `<nav aria-label="Primary">`, `<main>`, `<aside>`, `<footer>`.
- One `<h1>` per page; headings in order.
- Use `<button>` for actions and `<a>` for navigation. Never a clickable `<div>`.
- Use `<ul>`/`<li>` for lists and real `<table>` markup for tabular data.
- `aria-current="page"` on the active nav item.
- Form controls have visible `<label for="…">`; group related controls with `<fieldset>` + `<legend>`.

### 10.5 Forms

- Required fields: visual marker + `required` / `aria-required="true"`; explain once at the top (“* Required”).
- Errors: `aria-invalid="true"`, `aria-describedby` to the message, icon + text. Message explains how to fix the problem.
- On submit failure, focus the first invalid field and announce an error summary.
- Do not disable the submit button as a validation strategy; validate and explain.
- Use appropriate `type`, `inputmode`, `autocomplete`, and `spellcheck`.

### 10.6 Status and data

- Never communicate status by color alone: pair with text and an icon/dot shape.
- Charts include a text summary and an accessible data table (visually hidden if needed).
- Progress uses `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and a text label.
- Live updates (toasts, save confirmations) use `role="status"` or `role="alert"` appropriately; do not interrupt on every keystroke.

### 10.7 Touch, zoom, and motion

- Minimum touch target 44×44px on mobile with at least 8px between targets.
- Layout reflows at 320px width without horizontal scrolling.
- Text remains usable at 200% zoom and with 200% text-only resize.
- Respect `prefers-reduced-motion` and `prefers-contrast: more`.
- Do not autoplay media; provide pause controls if motion lasts longer than 5 seconds.

### 10.8 QA checklist

- [ ] Keyboard-only pass: all actions reachable, focus visible, no traps.
- [ ] Screen reader pass (NVDA or VoiceOver): names, roles, states, errors announced.
- [ ] Contrast check for every text/background pair.
- [ ] 320px, 768px, 1024px, 1440px viewports.
- [ ] 200% zoom and text resize.
- [ ] Light and dark themes.
- [ ] Reduced motion enabled.
- [ ] Automated axe scan with zero critical issues.

---

## 11. Dark mode

Dark mode is a first-class theme, not an inversion. It uses deep neutral-purple surfaces, light text, and accessible lavender accents. It is activated by `data-theme="dark"` on `<html>`, defaults to the OS preference, and persists the user’s choice.

### 11.1 Dark tokens

| Token | Value | Role |
| --- | --- | --- |
| `--st-color-bg` | `#0B0912` | App canvas |
| `--st-color-surface` | `#14101E` | Cards, sidebar, top bar |
| `--st-color-surface-raised` | `#1C1728` | Modals, dropdowns |
| `--st-color-surface-sunken` | `#0F0C17` | Inputs, wells |
| `--st-color-surface-hover` | `#221C30` | Hover rows/items |
| `--st-color-border` | `#2A2338` | Default borders |
| `--st-color-border-strong` | `#4A405E` | Hover/input borders |
| `--st-color-border-subtle` | `#201A2C` | Dividers |
| `--st-color-text` | `#F2EFFA` | Primary text |
| `--st-color-text-secondary` | `#A9A2BE` | Secondary text |
| `--st-color-text-muted` | `#8E86A3` | Placeholders, supplementary |
| `--st-color-text-disabled` | `#6B647D` | Disabled text |
| `--st-color-primary` | `#A78BFA` | Brand accent |
| `--st-color-primary-text` | `#C4B5FD` | Links, active nav |
| `--st-color-primary-soft` | `#241C3A` | Active nav / selected |
| `--st-color-primary-wash` | `#1A1428` | Subtle lavender wash |
| `--st-action-primary-foreground` | `#1E1B2E` | Text on filled lavender |
| `--st-color-focus` | `#C4B5FD` | Focus outline |
| `--st-color-overlay` | `rgba(0,0,0,.65)` | Modal backdrop |
| Success | `#34D399` / `#6EE7B7` / `#0F2A22` / `#1E5A47` | Base / text / soft / border |
| Warning | `#FBBF24` / `#FCD34D` / `#2A1F0B` / `#5C4412` | Base / text / soft / border |
| Danger | `#F87171` / `#FCA5A5` / `#2C1416` / `#5E2226` | Base / text / soft / border |
| Information | `#60A5FA` / `#93C5FD` / `#0F1D33` / `#1E3A6B` | Base / text / soft / border |

**Dark filled actions:** background `#A78BFA`, text `#1E1B2E` (≈6.2:1); hover `#C4B5FD` (≈9.1:1); pressed `#8B5CF6` (≈4.8:1). This inversion keeps actions vivid without white-on-lavender contrast issues.

### 11.2 Dark contrast reference

| Pair | Ratio | Approved for |
| --- | --- | --- |
| `#F2EFFA` on `#14101E` | ≈16.5:1 | All text |
| `#A9A2BE` on `#14101E` | ≈7.7:1 | Body, metadata |
| `#8E86A3` on `#14101E` | ≈5.4:1 | Supplementary text |
| `#C4B5FD` on `#14101E` | ≈10.1:1 | Links |
| `#1E1B2E` on `#A78BFA` | ≈6.2:1 | Primary button labels |
| `#1E1B2E` on `#C4B5FD` | ≈9.1:1 | Primary hover labels |
| `#FCA5A5` on `#2C1416` | ≈9.1:1 | Danger text |
| `#6EE7B7` on `#0F2A22` | ≈10:1 | Success text |

### 11.3 Dark rules

- Elevation comes from **lighter surfaces + 1px borders**, not stronger shadows.
- Never use pure black `#000` or pure white `#FFF` as large surfaces or text.
- Keep semantic meaning consistent; adjust lightness, not hue.
- Inputs use the sunken surface with a strong border; focus still uses a lavender border and ring.
- Charts use lavender-400, lavender-300, and `#3A3149` gridlines; labels use `#A9A2BE`.
- Images and screenshots receive a 1px border `#2A2338`; do not filter or invert content images.
- The logo switches to the white wordmark + lavender tile; never auto-invert.
- Shadows are deeper and less visible; they never replace borders for layering.
- Test every component in dark mode before release; a component that only works in light mode is incomplete.

### 11.4 Theme bootstrap

```html
<script>
  (() => {
    const saved = localStorage.getItem('st-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = saved ?? (prefersDark ? 'dark' : 'light');
  })();
</script>
```

Offer three settings — System, Light, Dark — and store the explicit choice. The toggle lives in Settings → Appearance and in the profile menu.

---

## 12. Implementation

### 12.1 Token naming

Pattern: `--st-{category}-{role}-{variant}`

| Category | Examples |
| --- | --- |
| `color` | `--st-color-text-secondary`, `--st-color-danger-soft` |
| `lavender` | `--st-lavender-500` (brand ramp only) |
| `neutral` | `--st-neutral-200` (neutral ramp only) |
| `action` | `--st-action-primary`, `--st-action-primary-hover` |
| `space` | `--st-space-1` … `--st-space-8` |
| `radius` | `--st-radius-sm` … `--st-radius-xl` |
| `shadow` | `--st-shadow-sm`, `--st-shadow-modal` |
| `duration` / `ease` | `--st-duration-base`, `--st-ease-enter` |
| `z` | `--st-z-dropdown`, `--st-z-modal` |
| `layout` | `--st-sidebar-width`, `--st-topbar-height` |

Rules:
- Components consume **semantic** tokens, not raw ramp values (`--st-color-text-secondary`, not `--st-neutral-500`).
- New tokens require a documented use case and design review. One-off tokens are prohibited.
- Component-scoped tokens (`--st-btn-height-md`) are allowed only when the value is reused across variants.
- No hex codes, pixel values, or font sizes in component files; only `var(--st-…)`.
- Stylelint: enable `color-no-hex` for component CSS and allow hex only in `tokens.css`.

### 12.2 Tokens — `src/styles/tokens.css`

```css
/* ============================================================
   StudyTrack Design Tokens
   Source of truth: design.md · v1.1.0
   Hex values are allowed in this file only.
   ============================================================ */

:root {
  color-scheme: light;

  /* Brand ramp */
  --st-lavender-50:  #F5F3FF;
  --st-lavender-100: #EDE9FE;
  --st-lavender-200: #DDD6FE;
  --st-lavender-300: #C4B5FD;
  --st-lavender-400: #A78BFA;
  --st-lavender-500: #8B5CF6;
  --st-lavender-600: #7C3AED;
  --st-lavender-700: #6D28D9;
  --st-lavender-800: #5B21B6;
  --st-lavender-900: #4C1D95;

  /* Neutral ramp */
  --st-neutral-0:   #FFFFFF;
  --st-neutral-50:  #F8FAFC;
  --st-neutral-100: #F1F5F9;
  --st-neutral-200: #E2E8F0;
  --st-neutral-300: #CBD5E1;
  --st-neutral-400: #94A3B8;
  --st-neutral-500: #64748B;
  --st-neutral-900: #1E1B2E;

  /* Semantic aliases */
  --st-color-primary:        var(--st-lavender-500);
  --st-color-primary-text:   var(--st-lavender-600);
  --st-color-primary-text-hover: var(--st-lavender-700);
  --st-color-primary-soft:   var(--st-lavender-100);
  --st-color-primary-wash:   var(--st-lavender-50);
  --st-color-primary-border: var(--st-lavender-200);
  --st-color-primary-subtle: var(--st-lavender-400);

  --st-color-bg:             var(--st-neutral-50);
  --st-color-surface:        var(--st-neutral-0);
  --st-color-surface-raised: var(--st-neutral-0);
  --st-color-surface-sunken: var(--st-neutral-100);
  --st-color-surface-hover:  var(--st-neutral-50);
  --st-color-overlay:        rgb(30 27 46 / 45%);

  --st-color-text:           var(--st-neutral-900);
  --st-color-text-secondary: var(--st-neutral-500);
  --st-color-text-muted:     var(--st-neutral-400);
  --st-color-text-inverse:   var(--st-neutral-0);
  --st-color-text-disabled:  var(--st-neutral-400);

  --st-color-border:         var(--st-neutral-200);
  --st-color-border-strong:  var(--st-neutral-300);
  --st-color-border-subtle:  var(--st-neutral-100);
  --st-input-bg:             var(--st-color-surface);
  --st-input-border:         var(--st-color-border);

  /* Filled actions */
  --st-action-primary:            var(--st-lavender-600);
  --st-action-primary-hover:      var(--st-lavender-700);
  --st-action-primary-active:     var(--st-lavender-800);
  --st-action-primary-foreground: #FFFFFF;
  --st-action-danger-foreground:  #FFFFFF;

  /* Semantic colors */
  --st-color-success:        #10B981;
  --st-color-success-strong: #047857;
  --st-color-success-soft:   #ECFDF5;
  --st-color-success-border: #A7F3D0;

  --st-color-warning:        #F59E0B;
  --st-color-warning-strong: #B45309;
  --st-color-warning-soft:   #FFFBEB;
  --st-color-warning-border: #FDE68A;

  --st-color-danger:            #EF4444;
  --st-color-danger-strong:     #B91C1C;
  --st-color-danger-soft:       #FEF2F2;
  --st-color-danger-border:     #FECACA;
  --st-color-danger-fill:       #DC2626;
  --st-color-danger-fill-hover: #B91C1C;
  --st-color-danger-fill-active:#991B1B;

  --st-color-info:           #3B82F6;
  --st-color-info-strong:    #1D4ED8;
  --st-color-info-soft:      #EFF6FF;
  --st-color-info-border:    #BFDBFE;

  /* Focus */
  --st-color-focus:        var(--st-lavender-600);
  --st-focus-ring-color:   rgb(139 92 246 / 35%);
  --st-focus-ring:         0 0 0 3px var(--st-focus-ring-color);
  --st-focus-ring-danger:  0 0 0 3px rgb(239 68 68 / 30%);
  --st-focus-outline:      2px solid var(--st-color-focus);
  --st-focus-offset:       2px;

  /* Typography */
  --st-font-sans: "Inter", "Inter var", ui-sans-serif, system-ui, -apple-system,
                  "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --st-font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo,
                  Consolas, "Liberation Mono", monospace;

  --st-text-2xs: 0.6875rem; /* 11px */
  --st-text-xs:  0.75rem;   /* 12px */
  --st-text-sm:  0.875rem;  /* 14px */
  --st-text-md:  1rem;      /* 16px */
  --st-text-lg:  1.125rem;  /* 18px */
  --st-text-xl:  1.25rem;   /* 20px */
  --st-text-2xl: 1.5rem;    /* 24px */
  --st-text-3xl: 1.75rem;   /* 28px */
  --st-text-4xl: 2rem;      /* 32px */

  --st-leading-tight:   1.25;
  --st-leading-snug:    1.35;
  --st-leading-title:   1.45;
  --st-leading-normal:  1.5;
  --st-leading-relaxed: 1.6;

  --st-weight-regular:  400;
  --st-weight-medium:   500;
  --st-weight-semibold: 600;
  --st-weight-bold:     700;

  --st-tracking-tight:  -0.02em;
  --st-tracking-snug:   -0.01em;
  --st-tracking-normal: 0;
  --st-tracking-wide:   0.01em;
  --st-tracking-caps:   0.06em;

  /* Spacing */
  --st-space-0: 0;
  --st-space-1: 0.25rem;  /* 4px */
  --st-space-2: 0.5rem;   /* 8px */
  --st-space-3: 0.75rem;  /* 12px */
  --st-space-4: 1rem;     /* 16px */
  --st-space-5: 1.25rem;  /* 20px */
  --st-space-6: 1.5rem;   /* 24px */
  --st-space-7: 2rem;     /* 32px */
  --st-space-8: 2.5rem;   /* 40px */

  /* Radius */
  --st-radius-sm:   8px;
  --st-radius-md:   10px;
  --st-radius-lg:   16px;
  --st-radius-xl:   20px;
  --st-radius-full: 9999px;

  /* Elevation */
  --st-shadow-xs: 0 1px 2px rgb(30 27 46 / 5%);
  --st-shadow-sm: 0 1px 2px rgb(30 27 46 / 4%),
                  0 2px 8px -2px rgb(30 27 46 / 6%);
  --st-shadow-md: 0 4px 16px -4px rgb(30 27 46 / 10%),
                  0 2px 6px -2px rgb(30 27 46 / 5%);
  --st-shadow-lg: 0 12px 32px -8px rgb(76 29 149 / 16%),
                  0 4px 12px -4px rgb(30 27 46 / 8%);
  --st-shadow-modal: 0 24px 64px -16px rgb(30 27 46 / 28%),
                     0 8px 24px -12px rgb(76 29 149 / 18%);

  /* Layout */
  --st-sidebar-width:      250px;
  --st-sidebar-rail:       76px;
  --st-sidebar-drawer:     288px;
  --st-topbar-height:      64px;
  --st-topbar-height-sm:   56px;
  --st-mobile-nav-height:  64px;
  --st-page-padding:       var(--st-space-7);
  --st-page-padding-md:    var(--st-space-6);
  --st-page-padding-sm:    var(--st-space-4);
  --st-container-max:      1440px;
  --st-content-max:        1200px;
  --st-form-max:           720px;
  --st-grid-gap:           var(--st-space-6);

  /* Controls */
  --st-control-sm: 32px;
  --st-control-md: 40px;
  --st-control-lg: 48px;
  --st-touch-target: 44px;

  /* Z-index */
  --st-z-base:     0;
  --st-z-dropdown: 20;
  --st-z-sticky:   30;
  --st-z-overlay:  40;
  --st-z-modal:    50;
  --st-z-popover:  60;
  --st-z-toast:    70;

  /* Motion */
  --st-duration-fast:   120ms;
  --st-duration-base:   180ms;
  --st-duration-medium: 240ms;
  --st-duration-slow:   320ms;
  --st-ease-standard: cubic-bezier(.2, 0, 0, 1);
  --st-ease-enter:    cubic-bezier(.16, 1, .3, 1);
  --st-ease-exit:     cubic-bezier(.4, 0, 1, 1);
  --st-ease-linear:   linear;
}

/* ============================================================
   Dark theme
   ============================================================ */

[data-theme="dark"] {
  color-scheme: dark;

  --st-color-bg:             #0B0912;
  --st-color-surface:        #14101E;
  --st-color-surface-raised: #1C1728;
  --st-color-surface-sunken: #0F0C17;
  --st-color-surface-hover:  #221C30;
  --st-color-overlay:        rgb(0 0 0 / 65%);

  --st-color-text:           #F2EFFA;
  --st-color-text-secondary: #A9A2BE;
  --st-color-text-muted:     #8E86A3;
  --st-color-text-inverse:   #1E1B2E;
  --st-color-text-disabled:  #6B647D;

  --st-color-border:         #2A2338;
  --st-color-border-strong:  #4A405E;
  --st-color-border-subtle:  #201A2C;
  --st-input-bg:             var(--st-color-surface-sunken);
  --st-input-border:         var(--st-color-border-strong);

  --st-color-primary:        var(--st-lavender-400);
  --st-color-primary-text:   var(--st-lavender-300);
  --st-color-primary-text-hover: var(--st-lavender-200);
  --st-color-primary-soft:   #241C3A;
  --st-color-primary-wash:   #1A1428;
  --st-color-primary-border: #3B2F5C;
  --st-color-primary-subtle: var(--st-lavender-300);

  --st-action-primary:            var(--st-lavender-400);
  --st-action-primary-hover:      var(--st-lavender-300);
  --st-action-primary-active:     var(--st-lavender-500);
  --st-action-primary-foreground: #1E1B2E;

  --st-color-success:        #34D399;
  --st-color-success-strong: #6EE7B7;
  --st-color-success-soft:   #0F2A22;
  --st-color-success-border: #1E5A47;

  --st-color-warning:        #FBBF24;
  --st-color-warning-strong: #FCD34D;
  --st-color-warning-soft:   #2A1F0B;
  --st-color-warning-border: #5C4412;

  --st-color-danger:            #F87171;
  --st-color-danger-strong:     #FCA5A5;
  --st-color-danger-soft:       #2C1416;
  --st-color-danger-border:     #5E2226;
  --st-color-danger-fill:       #DC2626;
  --st-color-danger-fill-hover: #B91C1C;
  --st-color-danger-fill-active:#991B1B;

  --st-color-info:           #60A5FA;
  --st-color-info-strong:    #93C5FD;
  --st-color-info-soft:      #0F1D33;
  --st-color-info-border:    #1E3A6B;

  --st-color-focus:        var(--st-lavender-300);
  --st-focus-ring-color:   rgb(167 139 250 / 40%);
  --st-focus-ring:         0 0 0 3px var(--st-focus-ring-color);
  --st-focus-ring-danger:  0 0 0 3px rgb(248 113 113 / 35%);

  --st-shadow-xs: 0 1px 2px rgb(0 0 0 / 30%);
  --st-shadow-sm: 0 1px 2px rgb(0 0 0 / 35%),
                  0 2px 8px -2px rgb(0 0 0 / 40%);
  --st-shadow-md: 0 4px 16px -4px rgb(0 0 0 / 45%),
                  0 2px 6px -2px rgb(0 0 0 / 35%);
  --st-shadow-lg: 0 12px 32px -8px rgb(0 0 0 / 55%),
                  0 4px 12px -4px rgb(0 0 0 / 40%);
  --st-shadow-modal: 0 24px 64px -16px rgb(0 0 0 / 70%),
                     0 8px 24px -12px rgb(0 0 0 / 50%);
}
```

### 12.3 Base — `src/styles/base.css`

```css
*, *::before, *::after { box-sizing: border-box; }

html {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}

body {
  margin: 0;
  background: var(--st-color-bg);
  color: var(--st-color-text);
  font-family: var(--st-font-sans);
  font-size: var(--st-text-sm);
  line-height: var(--st-leading-relaxed);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

:focus-visible {
  outline: var(--st-focus-outline);
  outline-offset: var(--st-focus-offset);
}

::selection {
  background: var(--st-color-primary-soft);
  color: var(--st-color-text);
}

img, svg, video { display: block; max-width: 100%; }
button, input, select, textarea { font: inherit; }
[hidden] { display: none !important; }

/* Type utilities */
.st-text-page-title {
  font-size: var(--st-text-4xl);
  line-height: var(--st-leading-tight);
  font-weight: var(--st-weight-bold);
  letter-spacing: var(--st-tracking-tight);
}
.st-text-section {
  font-size: var(--st-text-2xl);
  line-height: var(--st-leading-snug);
  font-weight: var(--st-weight-semibold);
  letter-spacing: var(--st-tracking-snug);
}
.st-text-card-title {
  font-size: var(--st-text-lg);
  line-height: var(--st-leading-title);
  font-weight: var(--st-weight-semibold);
  letter-spacing: var(--st-tracking-snug);
}
.st-text-body { font-size: var(--st-text-sm); line-height: 1.6; }
.st-text-secondary { font-size: var(--st-text-xs); line-height: 1.5; color: var(--st-color-text-secondary); }
.st-text-overline {
  font-size: var(--st-text-2xs);
  line-height: 1.5;
  font-weight: var(--st-weight-semibold);
  letter-spacing: var(--st-tracking-caps);
  text-transform: uppercase;
  color: var(--st-color-text-secondary);
}
.st-tabular { font-variant-numeric: tabular-nums; }

@media (max-width: 767px) {
  .st-text-page-title { font-size: var(--st-text-3xl); line-height: 1.28; }
  .st-text-section { font-size: var(--st-text-xl); }
}
```

### 12.4 Components — examples

```css
/* Button */
.st-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--st-space-2);
  height: var(--st-control-md);
  padding: 0 var(--st-space-4);
  border: 1px solid transparent;
  border-radius: var(--st-radius-md);
  font-family: inherit;
  font-size: var(--st-text-sm);
  font-weight: var(--st-weight-semibold);
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--st-duration-fast) var(--st-ease-standard),
    border-color var(--st-duration-fast) var(--st-ease-standard),
    color var(--st-duration-fast) var(--st-ease-standard),
    box-shadow var(--st-duration-fast) var(--st-ease-standard),
    transform var(--st-duration-fast) var(--st-ease-standard);
}
.st-btn:focus-visible { outline: var(--st-focus-outline); outline-offset: var(--st-focus-offset); }
.st-btn:active:not(:disabled) { transform: translateY(1px); }
.st-btn svg { width: 16px; height: 16px; flex: none; }

.st-btn--primary {
  background: var(--st-action-primary);
  color: var(--st-action-primary-foreground);
  box-shadow: var(--st-shadow-xs);
}
.st-btn--primary:hover:not(:disabled) { background: var(--st-action-primary-hover); }
.st-btn--primary:active:not(:disabled) { background: var(--st-action-primary-active); }

.st-btn--secondary {
  background: var(--st-color-surface);
  color: var(--st-color-text);
  border-color: var(--st-color-border);
  box-shadow: var(--st-shadow-xs);
}
.st-btn--secondary:hover:not(:disabled) {
  background: var(--st-color-surface-hover);
  border-color: var(--st-color-border-strong);
}
.st-btn--secondary:active:not(:disabled) { background: var(--st-color-surface-sunken); }

.st-btn--ghost { background: transparent; color: var(--st-color-text-secondary); }
.st-btn--ghost:hover:not(:disabled) {
  background: var(--st-color-primary-wash);
  color: var(--st-color-primary-text-hover);
}
.st-btn--ghost:active:not(:disabled) { background: var(--st-color-primary-soft); }

.st-btn--danger {
  background: var(--st-color-danger-fill);
  color: var(--st-action-danger-foreground);
}
.st-btn--danger:hover:not(:disabled) { background: var(--st-color-danger-fill-hover); }
.st-btn--danger:active:not(:disabled) { background: var(--st-color-danger-fill-active); }
.st-btn--danger:focus-visible { outline-color: var(--st-color-danger-strong); }

.st-btn:disabled {
  background: var(--st-color-surface-sunken);
  color: var(--st-color-text-disabled);
  border-color: transparent;
  box-shadow: none;
  cursor: not-allowed;
  transform: none;
}
.st-btn--secondary:disabled { border-color: var(--st-color-border); }
.st-btn--ghost:disabled { background: transparent; }

.st-btn--sm { height: var(--st-control-sm); padding: 0 var(--st-space-3); font-size: var(--st-text-xs); }
.st-btn--lg { height: var(--st-control-lg); padding: 0 var(--st-space-5); font-size: var(--st-text-md); }

/* Card */
.st-card {
  background: var(--st-color-surface);
  border: 1px solid var(--st-color-border);
  border-radius: var(--st-radius-lg);
  box-shadow: var(--st-shadow-sm);
  padding: var(--st-space-5);
}
.st-card__header { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--st-space-4); margin-bottom: var(--st-space-4); }
.st-card__title { margin: 0; font-size: var(--st-text-lg); line-height: 1.45; font-weight: var(--st-weight-semibold); }
.st-card__description { margin: var(--st-space-1) 0 0; font-size: var(--st-text-sm); line-height: 1.5; color: var(--st-color-text-secondary); }
.st-card--interactive {
  cursor: pointer;
  transition: transform var(--st-duration-base) var(--st-ease-standard),
              box-shadow var(--st-duration-base) var(--st-ease-standard),
              border-color var(--st-duration-base) var(--st-ease-standard);
}
.st-card--interactive:hover {
  transform: translateY(-2px);
  border-color: var(--st-color-primary-border);
  box-shadow: var(--st-shadow-md);
}
.st-card--interactive:focus-visible { outline: var(--st-focus-outline); outline-offset: var(--st-focus-offset); }
.st-card--interactive:active { transform: translateY(0); box-shadow: var(--st-shadow-sm); }

/* Field */
.st-field { display: flex; flex-direction: column; gap: var(--st-space-2); }
.st-label { font-size: var(--st-text-sm); line-height: 1.4; font-weight: var(--st-weight-medium); color: var(--st-color-text); }
.st-input,
.st-select,
.st-textarea {
  width: 100%;
  border: 1px solid var(--st-input-border);
  border-radius: var(--st-radius-md);
  background: var(--st-input-bg);
  color: var(--st-color-text);
  font-family: inherit;
  font-size: var(--st-text-sm);
  line-height: 1.4;
  transition: border-color var(--st-duration-fast) var(--st-ease-standard),
              box-shadow var(--st-duration-fast) var(--st-ease-standard);
}
.st-input, .st-select { height: var(--st-control-md); padding: 0 var(--st-space-3); }
.st-textarea { min-height: 96px; padding: var(--st-space-3); resize: vertical; }
.st-input::placeholder, .st-textarea::placeholder { color: var(--st-color-text-muted); }
.st-input:hover, .st-select:hover, .st-textarea:hover { border-color: var(--st-color-border-strong); }
.st-input:focus, .st-select:focus, .st-textarea:focus {
  outline: none;
  border-color: var(--st-color-primary);
  box-shadow: var(--st-focus-ring);
}
.st-input[aria-invalid="true"], .st-textarea[aria-invalid="true"] {
  border-color: var(--st-color-danger);
}
.st-input[aria-invalid="true"]:focus, .st-textarea[aria-invalid="true"]:focus {
  box-shadow: var(--st-focus-ring-danger);
}
.st-input:disabled, .st-select:disabled, .st-textarea:disabled {
  background: var(--st-color-surface-sunken);
  color: var(--st-color-text-disabled);
  cursor: not-allowed;
}
.st-hint { margin: 0; font-size: var(--st-text-xs); line-height: 1.5; color: var(--st-color-text-secondary); }
.st-error {
  display: flex;
  align-items: center;
  gap: var(--st-space-1);
  margin: 0;
  font-size: var(--st-text-xs);
  line-height: 1.5;
  color: var(--st-color-danger-strong);
}
.st-error svg { width: 16px; height: 16px; flex: none; }

/* Badge */
.st-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--st-space-1);
  height: 22px;
  padding: 0 var(--st-space-2);
  border: 1px solid var(--st-color-border);
  border-radius: var(--st-radius-full);
  background: var(--st-color-surface-sunken);
  color: var(--st-color-text);
  font-size: var(--st-text-2xs);
  font-weight: var(--st-weight-semibold);
  line-height: 1;
  white-space: nowrap;
}
.st-badge svg { width: 12px; height: 12px; flex: none; }
.st-badge--high { background: var(--st-color-danger-soft); color: var(--st-color-danger-strong); border-color: var(--st-color-danger-border); }
.st-badge--medium { background: var(--st-color-warning-soft); color: var(--st-color-warning-strong); border-color: var(--st-color-warning-border); }
.st-badge--low { background: var(--st-color-surface-sunken); color: var(--st-color-text); border-color: var(--st-color-border); }
.st-badge--pending { background: var(--st-color-surface-sunken); color: var(--st-color-text); border-color: var(--st-color-border); }
.st-badge--info { background: var(--st-color-info-soft); color: var(--st-color-info-strong); border-color: var(--st-color-info-border); }
.st-badge--completed { background: var(--st-color-success-soft); color: var(--st-color-success-strong); border-color: var(--st-color-success-border); }
.st-badge--overdue { background: var(--st-color-danger-soft); color: var(--st-color-danger-strong); border-color: var(--st-color-danger-border); }

/* Sidebar navigation */
.st-nav-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--st-space-3);
  height: 40px;
  padding: 0 var(--st-space-3);
  border-radius: var(--st-radius-md);
  color: var(--st-color-text-secondary);
  font-size: var(--st-text-sm);
  line-height: 1.4;
  font-weight: var(--st-weight-medium);
  text-decoration: none;
  transition: background-color var(--st-duration-fast) var(--st-ease-standard),
              color var(--st-duration-fast) var(--st-ease-standard);
}
.st-nav-item svg { width: 20px; height: 20px; flex: none; }
.st-nav-item:hover { background: var(--st-color-surface-hover); color: var(--st-color-text); }
.st-nav-item:focus-visible { outline: 2px solid var(--st-color-focus); outline-offset: -2px; }
.st-nav-item[aria-current="page"] {
  background: var(--st-color-primary-soft);
  color: var(--st-color-primary-text-hover);
  font-weight: var(--st-weight-semibold);
}
.st-nav-item[aria-current="page"] svg { color: var(--st-color-primary-text); }
.st-nav-item[aria-current="page"]::before {
  content: "";
  position: absolute;
  left: 0;
  top: 8px;
  bottom: 8px;
  width: 3px;
  border-radius: var(--st-radius-full);
  background: var(--st-color-primary);
}

/* Modal */
.st-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--st-z-modal);
  display: grid;
  place-items: center;
  padding: var(--st-space-4);
  background: var(--st-color-overlay);
}
.st-modal {
  display: flex;
  flex-direction: column;
  width: min(calc(100vw - 32px), 520px);
  max-height: 85dvh;
  overflow: hidden;
  background: var(--st-color-surface-raised);
  border: 1px solid var(--st-color-border);
  border-radius: var(--st-radius-xl);
  box-shadow: var(--st-shadow-modal);
  animation: st-modal-in var(--st-duration-medium) var(--st-ease-enter);
}
.st-modal__header { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--st-space-4); padding: var(--st-space-6) var(--st-space-6) 0; flex: none; }
.st-modal__title { margin: 0; font-size: var(--st-text-lg); line-height: 1.4; font-weight: var(--st-weight-semibold); }
.st-modal__description { margin: var(--st-space-1) 0 0; font-size: var(--st-text-sm); line-height: 1.5; color: var(--st-color-text-secondary); }
.st-modal__body { padding: var(--st-space-5) var(--st-space-6); overflow-y: auto; min-height: 0; }
.st-modal__footer { display: flex; justify-content: flex-end; gap: var(--st-space-2); padding: var(--st-space-4) var(--st-space-6); border-top: 1px solid var(--st-color-border-subtle); flex: none; }
.st-modal__close {
  position: relative;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: var(--st-radius-md);
  background: transparent;
  color: var(--st-color-text-secondary);
  cursor: pointer;
  transition: background-color var(--st-duration-fast) var(--st-ease-standard),
              color var(--st-duration-fast) var(--st-ease-standard);
}
.st-modal__close::after { content: ""; position: absolute; inset: -8px; }
.st-modal__close:hover { background: var(--st-color-primary-wash); color: var(--st-color-primary-text-hover); }
.st-modal__close:focus-visible { outline: var(--st-focus-outline); outline-offset: var(--st-focus-offset); }
.st-modal__close svg { width: 20px; height: 20px; }

@keyframes st-modal-in {
  from { opacity: 0; transform: translateY(8px) scale(.98); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

@media (max-width: 1279px) {
  :root {
    --st-page-padding: var(--st-page-padding-md);
  }
}

@media (max-width: 767px) {
  :root {
    --st-page-padding: var(--st-page-padding-sm);
  }
  .st-card { padding: var(--st-space-4); }
  .st-input, .st-select, .st-textarea { font-size: var(--st-text-md); }
}

@media (max-width: 639px) {
  .st-modal-backdrop { align-items: end; padding: 0; }
  .st-modal {
    width: 100%;
    max-height: 92dvh;
    border-radius: var(--st-radius-xl) var(--st-radius-xl) 0 0;
    border-bottom: 0;
  }
  .st-modal__footer { padding-bottom: max(var(--st-space-4), env(safe-area-inset-bottom)); }
}

@media (max-width: 479px) {
  .st-modal__footer { flex-direction: column-reverse; }
  .st-modal__footer .st-btn { width: 100%; }
}

@media (prefers-contrast: more) {
  :root {
    --st-color-border: #94A3B8;
    --st-color-border-strong: #64748B;
    --st-color-text-secondary: #1E1B2E;
  }
  [data-theme="dark"] {
    --st-color-border: #6B647D;
    --st-color-border-strong: #8E86A3;
    --st-color-text-secondary: #F2EFFA;
  }
}
```

### 12.5 Markup examples

**Navigation**

```html
<a class="st-nav-item" href="/dashboard" aria-current="page">
  <svg aria-hidden="true"><!-- Lucide LayoutDashboard --></svg>
  <span>Overview</span>
</a>
```

**Button**

```html
<button class="st-btn st-btn--primary" type="button">
  <svg aria-hidden="true"><!-- Lucide Plus --></svg>
  New task
</button>
```

**Field with validation**

```html
<div class="st-field">
  <label class="st-label" for="task-title">Task title</label>
  <input
    class="st-input"
    id="task-title"
    name="title"
    type="text"
    required
    aria-invalid="true"
    aria-describedby="task-title-error"
  >
  <p class="st-error" id="task-title-error">
    <svg aria-hidden="true"><!-- Lucide AlertCircle --></svg>
    Enter a title between 2 and 120 characters.
  </p>
</div>
```

**Badges**

```html
<span class="st-badge st-badge--high"><span aria-hidden="true">●</span> High</span>
<span class="st-badge st-badge--overdue">
  <svg aria-hidden="true"><!-- Lucide AlertTriangle --></svg>
  Overdue
</span>
```

**Modal**

```html
<div class="st-modal-backdrop">
  <div
    class="st-modal"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
    aria-describedby="modal-description"
  >
    <header class="st-modal__header">
      <div>
        <h2 class="st-modal__title" id="modal-title">Add a task</h2>
        <p class="st-modal__description" id="modal-description">
          New tasks appear in Upcoming deadlines.
        </p>
      </div>
      <button class="st-modal__close" type="button" aria-label="Close dialog">
        <svg aria-hidden="true"><!-- Lucide X --></svg>
      </button>
    </header>
    <div class="st-modal__body"><!-- fields --></div>
    <footer class="st-modal__footer">
      <button class="st-btn st-btn--secondary" type="button">Cancel</button>
      <button class="st-btn st-btn--primary" type="submit">Add task</button>
    </footer>
  </div>
</div>
```

Focus trapping, scroll locking, and focus restoration are JavaScript responsibilities and must be implemented for every modal and drawer.

### 12.6 Tailwind mapping

Tailwind’s default spacing scale already matches the 4px base (`1` = 4px, `2` = 8px, `4` = 16px, `6` = 24px, `8` = 32px, `10` = 40px). Do not add a parallel spacing scale. Map colors, radii, and shadows to tokens.

```js
// tailwind.config.js
module.exports = {
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'var(--st-lavender-50)',
          100: 'var(--st-lavender-100)',
          200: 'var(--st-lavender-200)',
          300: 'var(--st-lavender-300)',
          400: 'var(--st-lavender-400)',
          500: 'var(--st-lavender-500)',
          600: 'var(--st-lavender-600)',
          700: 'var(--st-lavender-700)',
          800: 'var(--st-lavender-800)',
          900: 'var(--st-lavender-900)',
          DEFAULT: 'var(--st-color-primary)',
        },
        canvas: 'var(--st-color-bg)',
        surface: 'var(--st-color-surface)',
        line: 'var(--st-color-border)',
        ink: {
          DEFAULT: 'var(--st-color-text)',
          secondary: 'var(--st-color-text-secondary)',
          muted: 'var(--st-color-text-muted)',
        },
        success: 'var(--st-color-success)',
        warning: 'var(--st-color-warning)',
        danger: 'var(--st-color-danger)',
        info: 'var(--st-color-info)',
      },
      borderRadius: {
        sm: 'var(--st-radius-sm)',
        DEFAULT: 'var(--st-radius-md)',
        lg: 'var(--st-radius-lg)',
        xl: 'var(--st-radius-xl)',
      },
      boxShadow: {
        xs: 'var(--st-shadow-xs)',
        sm: 'var(--st-shadow-sm)',
        md: 'var(--st-shadow-md)',
        lg: 'var(--st-shadow-lg)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
};
```

Rules: no arbitrary bracket values (`bg-[#…]`, `rounded-[12px]`, `p-[18px]`). If a value is missing, add a token, not a class.

### 12.7 Suggested structure

```
src/
├─ styles/
│  ├─ tokens.css          # variables + dark theme (hex lives here only)
│  ├─ base.css            # reset, typography utilities, focus
│  ├─ utilities.css       # layout helpers
│  └─ components/
│     ├─ button.css
│     ├─ card.css
│     ├─ field.css
│     ├─ badge.css
│     ├─ modal.css
│     ├─ nav.css
│     └─ table.css
├─ components/
│  ├─ ui/                 # Button, Card, Input, Badge, Modal…
│  └─ dashboard/          # StatCard, DeadlineList, ProgressChart…
└─ pages/
```

- Import `tokens.css` once at the app root, before all other styles.
- Every UI component documents: anatomy, variants, sizes, states, responsive behavior, accessibility notes, and tokens used.
- Storybook (or an equivalent gallery) is required for each UI component, in both themes.

### 12.8 Definition of done

A component is complete only when all of the following are true:

- [ ] Uses tokens exclusively; no hard-coded colors, spacing, radii, shadows, or font sizes.
- [ ] Default, hover, focus-visible, active, disabled, loading, and error states are designed where relevant.
- [ ] Works at 320px, 768px, 1024px, and 1440px.
- [ ] Works in light and dark mode.
- [ ] Keyboard accessible with visible focus and correct semantics.
- [ ] Meets contrast requirements and does not use color alone for status.
- [ ] Respects `prefers-reduced-motion`.
- [ ] Copy follows the voice guidelines and includes an empty state.
- [ ] Reviewed against this document and added to the component gallery.

### 12.9 Anti-patterns

| Do not | Do instead |
| --- | --- |
| Purple gradients or glassmorphism | Flat lavender accents on white surfaces |
| Multiple primary buttons in one region | One primary, others secondary/ghost |
| Lavender body text on white | `#1E1B2E` or `#64748B` text |
| White text on `#8B5CF6` at 12–14px | Filled actions use `#7C3AED` |
| Arbitrary 12/14/18/24px radii | 8 / 10 / 16 / 20 / full only |
| 10/14/18px gaps | 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 |
| Mixed icon libraries | Lucide only, one stroke style |
| Color-only priority or status | Dot/icon + text label |
| Cards with shadow + lavender border + tint | Choose one emphasis method |
| Disabling submit to “validate” | Validate, explain, and focus the error |
| Full-bleed content on ultrawide | 1440px max container, centered |
| Pure black dark mode | `#0B0912` canvas, `#14101E` surfaces |
| Infinite decorative animation | Purposeful 120–320ms transitions |

---

## 13. Governance

### 13.1 Authority

`design.md` is the **single source of truth**. Code, Figma, marketing pages, and future features must conform to it. When code and documentation disagree, this document wins until both are corrected through review.

### 13.2 Change process

1. **Propose:** describe the problem, affected components, screenshots, and token impact.
2. **Review:** design owner + frontend owner evaluate consistency, accessibility, and implementation cost.
3. **Document:** update this file and the changelog *before* or alongside implementation.
4. **Implement:** add tokens first, then components; update the gallery.
5. **Verify:** run the accessibility, responsive, and both-theme checks.

Changes that affect many screens, introduce a new color, or alter navigation structure require explicit approval. Do not redesign the application outside these guidelines without that approval.

### 13.3 Versioning

Semantic versioning for the design system:

- **Patch (1.0.x):** clarifications, typo fixes, documentation examples.
- **Minor (1.x.0):** new components, additive tokens, new patterns — backward compatible.
- **Major (x.0.0):** renamed/removed tokens, visual breaking changes, layout restructure. Include a migration note.

Deprecate tokens for at least one minor release before removal. Never reuse a deprecated token name for a new meaning.

### 13.4 Review cadence

- Component review: every PR that touches UI.
- System audit: quarterly — contrast, dark mode, unused tokens, component drift.
- Accessibility audit: before each major release.

### 13.5 Changelog

| Version | Date | Change |
| --- | --- | --- |
| 1.1.0 | 15 Dec 2026 | Added application patterns from the shipped prototype: quick-add FAB, search palette, segmented controls, settings navigation, switches, course tiles and chart conventions. Adjusted chart fills for non-text contrast. |
| 1.0.0 | 15 Dec 2026 | Initial Modern Lavender design system: tokens, components, dashboard, dark mode, accessibility, implementation guidance |

---

*StudyTrack Design System · Modern Lavender · v1.1.0*
*Consistency is the feature. When in doubt, use the token.*
