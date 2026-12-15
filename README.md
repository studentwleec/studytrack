# StudyTrack

A working, responsive prototype of StudyTrack — the Modern Lavender academic productivity app defined in [`design.md`](design.md).

No build step, no framework, no dependencies. Open it in a browser and use it.

## Links

- **Live app:** https://studytrack-kappa.vercel.app
- **GitHub:** https://github.com/studentwleec/studytrack
- **Vercel project:** https://vercel.com/students-weleec/studytrack

## Run

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/serve.ps1 -Port 4173
```

Then open **http://localhost:4173/**.

Opening `index.html` directly also works in modern browsers, but a local server gives the most consistent behaviour for fonts and storage.

## What is implemented

- **Overview** — greeting, current date, four live statistics, upcoming deadlines, recent tasks, weekly progress chart, quick actions.
- **Tasks** — Today / Upcoming / All / Completed / Exams views, course and priority filters, live search, create/edit/delete, task detail, exam topic checklists, optimistic completion with undo.
- **Calendar** — month, week and agenda views; task deadlines, exams and class meetings; day detail sheet; previous/next navigation.
- **Courses** — course cards, per-course stats, tasks, exams, weekly schedule, create/edit/archive.
- **Progress** — week / month / term ranges, completion and on-time rates, streak, completion chart, workload by course, insights.
- **Settings** — profile, appearance (System / Light / Dark), notifications, study preferences, term, JSON export, reset demo data.
- **Shell** — 250px sidebar, laptop icon rail, tablet drawer, mobile bottom navigation and quick-add FAB.
- **Cross-cutting** — global search palette (`⌘K` / `Ctrl+K` / `/`), notification center, profile menu, focus timer, help and keyboard shortcuts.
- **Accessibility** — skip link, landmarks, keyboard dialogs, focus trap, visible focus, labels, reduced-motion support and accessible charts. Lighthouse accessibility scores 100 on the main light and dark views.

## Data and persistence

Everything is stored locally in `localStorage` under `studytrack.demo.v1`. The first load seeds a realistic sample semester with dates relative to today.

- Complete a task, create one, edit a course or change a setting — it persists across reloads.
- **Settings → Term & data → Export JSON** downloads a backup.
- **Settings → Term & data → Reset demo data** restores the original sample semester.

The prototype uses LocalStorage only. There is no server, authentication or real email/push delivery.

## Structure

```text
index.html                 App shell
styles/tokens.css          Design tokens + light/dark themes
styles/app.css             Layout, components and views
js/icons.js                Embedded Lucide SVG sprite (ISC)
js/data.js                 Seed data, storage, date helpers and selectors
js/ui.js                   Modals, popovers, menus, toasts
js/views.js                Route views
js/app.js                  Router, shell, forms and interactions
scripts/serve.ps1          Zero-dependency local server
design.md                  Single source of truth for visual decisions
```

## Design notes

- Filled actions use `#7C3AED` for AA contrast with white labels; `#8B5CF6` remains the brand accent.
- Dark mode inverts filled actions to light lavender with dark ink.
- Course identity uses icon tiles, not arbitrary per-course colors.
- All screens use the documented 8 / 10 / 16 / 20px radius scale and the 4–40px spacing scale.

## Icons

Lucide icons v1.92.0, ISC License — https://lucide.dev. The sprite is embedded in `js/icons.js`, so the app works offline.
