# EnglishOS — instructions for Claude

Personal, local-first English-learning web app (A2 → B2+), focused on everyday,
professional and IT/frontend English. Single user, used daily on desktop **and phone** (PWA).

The owner is learning React/TypeScript while building this. Act as developer **and mentor**:
build in small, working increments; for each feature briefly explain what/why/which files/
key concepts/how to test. Don't dump huge explanations. Chat with the owner in Ukrainian.

## Stack
React 19 · TypeScript (strict) · Vite · SCSS modules · React Router (`react-router`) ·
Dexie (IndexedDB) + `dexie-react-hooks` · Zustand · zod · lucide-react · vite-plugin-pwa ·
Vitest + Testing Library + fake-indexeddb · Recharts (Statistics page only, lazy-loaded).
No paid APIs, no API keys in the frontend. Ask before adding any dependency.
The only server code is `api/sync.ts` (a Vercel Function + private Vercel Blob, `@vercel/blob`):
it checks the sync key (`SYNC_SECRET`) and stores the devices' gzip copy without reading it.

## Commands
- `npm run dev` — dev server
- `npm run check` — typecheck + lint (oxlint) + tests. **Run before every commit.**
- **After every step (feature/phase)**: run a code review of the changes (`/code-review`), fix
  the findings, then commit. The owner asked for this review loop on every step.
- `npm run build` — production build (also typechecks)
- `npm run format` — Prettier

## Architecture rules
- **Feature folders**: `src/features/<module>/` own their pages, components, hooks and repo
  functions. Shared UI in `src/components/ui` (import from `@/components/ui`). Cross-cutting
  logic in `src/lib`. Use the `@/` alias. `src/lib` never imports from `src/features`
  (shared limits/value lists live in `lib/db/limits.ts`).
- **Data**: only *user data* goes to IndexedDB (`src/lib/db`). Static learning content
  (grammar, reading, IT questions) lives in `src/content` as typed TS modules referenced by id.
  Seeded vocabulary is imported into the DB once, with stable `seed:*` ids and `source: 'seed'`.
  Starter words live in `src/content/vocabulary/words/<collection>.ts` (2000 in total, one
  collection each); `vocabulary.test.ts` must pass (no term repeats, even loosely). Adding
  words: bump `STARTER_VOCABULARY_VERSION` — existing users get only the new ones, behind
  their own words. Seeds are introduced A1 first with topics taking turns (`learningOrder.ts`).
- **Schema changes**: never edit a released `db.version(n)`; add `version(n + 1)` + upgrade.
  Current: v9 (v1 + `lessonProgress` v2 + `quizResults` v3 + `readingProgress` v4 +
  `interviewAnswers` v5 + `writings` v6 + `recordings` v7 + `listeningProgress` v8 + `library` v9). New tables also go into the
  backup schema (with a `.default([])` so older backups still restore) — except
  `recordings`: audio Blobs stay on the device and the UI says so.
- **Sync**: devices merge the cloud copy themselves (`features/sync/merge.ts`, pure, tested):
  words take details from the side edited last and SRS from the side reviewed last; logs are
  joined by content; progress keeps earliest first-time dates and best scores. Every delete
  of a word, collection, library item or writing calls `recordDeletion()` in the same
  transaction (include `db.meta`), or the other device brings it back. New synced data goes
  into `backupDataSchema`, `readAllData`, `mergeData`, `applyMerged` and `canonical`.
  The sync key lives in `englishos:sync` (never in settings, which go into backups).
- **Reads in components** via `useLiveQuery` (auto-refresh). Zustand only for UI/session state
  and settings (`localStorage`, key `englishos:settings`) — never a second copy of DB data.
- **Activity log**: every meaningful learning action calls `logActivity()` (with XP). Dashboard,
  streak and statistics are *derived* from the `activity` table — no per-module counters.
- **Pure logic** (SRS scheduling, streaks, plans, quiz scoring) lives in plain functions with
  unit tests next to them (`*.test.ts`).
- **Navigation**: `src/app/navigation.ts` is the single source for sidebar, mobile nav and
  routes (labels come from `t.nav.items[id]`). Implemented pages are registered in `PAGES` in `src/app/router.tsx`; others show the
  roadmap placeholder. Pages are lazy-loaded default exports.

## Languages (i18n)
- The interface is bilingual: English (default) and Ukrainian, switched in Settings
  (`uiLanguage`). **Never hardcode UI text in components** — add it to `src/i18n/en.ts`
  and `src/i18n/uk.ts` (same shape, enforced by the `Dictionary` type) and read it via
  `const t = useT()`. Outside components use `getT()`.
- Parameterized strings are functions (`t.vocabulary.subtitle(n)`); Ukrainian plurals use
  the 3-form `plural()` helper in `uk.ts`. Dates/numbers: pass `t.locale` to Intl/helpers.
- Learning content (words, examples, lessons) stays English with Ukrainian translations,
  regardless of the interface language. Mark it with `lang="en"` / `lang="uk"`.
- Don't store translated sentences in the DB (e.g. activity events store `type` + `subject`;
  the UI builds the sentence).

## Design system
- Tokens are CSS variables in `src/styles/_tokens.scss` (dark default, light, system). Never
  hardcode colors/radii/spacing in components — use tokens. Mixins in `_mixins.scss`
  (`up(md)`, `focus-ring`, `card-surface`, `truncate`, `line-clamp`, `list-surface`,
  `row-link`, `scroll-row`, `text-link`, `marked-icon`, `serif-title`, `text-input`) — reuse
  them instead of copying list/row/title/input styles. `tests/theme.test.ts` must pass: AA
  contrast of every text token on every surface, no hardcoded colors, no unknown variables,
  and the same background in the launch screen, manifest and `theme-color`.
- Concept: **a personal dictionary**. The most characteristic object is the dictionary entry
  (headword, IPA, part of speech in italics, sense, example). Screens open with real content
  (e.g. the dashboard opens with the next word to learn), not with stat widgets.
- Type roles: **Onest** (`--font-sans`, full Cyrillic) is the interface voice; **Literata**
  (`--font-serif`) is the English language itself — headwords, IPA, definitions, examples.
  Never set IPA in monospace.
- Two themes, one idea: **a page and a highlighter**. *Marker* (dark, default): Ink `#131628`
  page (not tinted black), lavender-white text, marker yellow is the accent. *Paper* (light):
  a cream page `#F4F0E6`, ink-navy accent `#232A58` for buttons and links, marker yellow marks
  what is selected (`--accent-soft`). In both: teal/green means learned or correct, blue new,
  orange a warning (yellow never warns). No violet, no decorative gradients.
- The word of the day is highlighted like "English" on the launch screen (`EntryHeadword
  highlighted`): only for the one word a screen is about. Its letters turn ink under the
  stroke; the stroke is measured from Literata's own metrics (see `Entry.module.scss`).
- Brand mark (logo `LogoMark`, `public/` icons, the launch screen in `index.html`): a
  stressed serif "ˈe" in ink on marker yellow (`--brand-marker` #F3D04A, `--brand-ink`) —
  the highlighter on a word worth learning. Glyphs are Literata outlines, so the mark never
  depends on font loading. The launch screen highlights the headword "English" once, then
  `app/splash.ts` removes it (immediately with reduced motion). It opens on the icon (the
  same first frame as Android's system splash), which stretches into the marker.
- Spend boldness in one place per screen; keep the rest quiet. Avoid generic tells:
  ALL-CAPS labels/eyebrows, `A · B · C` meta strings (write a sentence), `→` in buttons,
  rows of identical cards (prefer one surface with dividers, or a list), entrance animations
  on every page (one orchestrated moment at most; motion that answers user actions is fine).
- Copy: sentence case, active verbs, the action keeps its name through the flow.
- Mobile-first: test at ~390px. Bottom nav (`mobilePrimary` items) + drawer on < 1024px.
  Inputs use 16px font on mobile (prevents iOS zoom). Respect safe-area insets.
- Toolbars: inputs, selects and filter chips are `--control-height` (40px) tall; a chip is
  32px unless its row sets `--chip-height`. A ghost button that starts or ends a row of text
  takes `flush="start"`/`"end"`, so its label lines up with the text, not its padding.
- Accessibility: semantic elements, labels, `aria-*` on custom controls, visible focus,
  keyboard support, `prefers-reduced-motion`. A control that fills a clipped surface (list
  row, tile) uses `focus-ring-inset`: an outer ring would be cut off there.
- SVG `id`s must be unique per instance (`useId`) — components render in several places.

## Conventions
- Components ≤ ~150 lines; split widgets into `components/`. Named exports except lazy pages.
- Dialogs: mark the first field with `data-autofocus` (not `autoFocus`).
- Never use a native `<select>` (its open list is drawn by the OS): use `Select` /
  `SelectField` from the UI kit (`variant="pill"` for toolbar filters). For a few options that
  need explaining, prefer a radio list with a one-line hint per option (see `ModePicker`).
- Empty, loading and error states for every data view. Confirm destructive actions
  (`ConfirmDialog`), report results with `toast`.
- Ukrainian translations must be accurate; prefer fewer, high-quality content items.
- `src/content` is excluded from Prettier: keep content compact (one entry per line).
- Grammar lessons: one file per lesson in `src/content/grammar/lessons/`, listed in
  `content/grammar/index.ts`. Lesson and exercise ids are stable (saved progress uses them).
  `grammar.test.ts` must pass: every accepted answer checks as correct. Every lesson has a
  `cheatSheet` (3–6 lines, English examples only) and `sources` — links to Cambridge
  "English Grammar Today" (the official reference the lesson follows; content is our own,
  never copied). All cheat sheets are also on `/grammar/cheatsheet`.
- Reading texts: one file per text in `src/content/reading/texts/`, listed in
  `content/reading/index.ts`; text and question ids are stable. `reading.test.ts` must pass:
  every glossary `form` (or `term`) really appears in its text.
- IT English content: `src/content/it/phrases.ts` (phrase sets) and `interview.ts`
  (questions); ids are stable (saved answers use them). `it.test.ts` and `drill.test.ts`
  must pass: phrases are unique and every phrase can be turned into a gap exercise.
- Writing tasks: `src/content/writing/prompts.ts`; task and checklist ids are stable (saved
  writing uses them). `writing.test.ts` must pass: each sample fits its own word range.
- Speaking content: `src/content/speaking` (shadowing sets, speaking tasks); sentence ids
  are `<set>:<n>` and stable (recordings use them). Record only through `useRecorder` (it
  releases the mic) and play Blobs with `RecordingPlayer` (it revokes object URLs).
- Listening: `src/content/listening/episodes.ts`; ids stable; `listening.test.ts` must pass
  (each dictation word appears once, as a whole word, in its line). Play scripts through
  `useScriptPlayer` (it stops the voice when you leave); an exercise with `audio` gets
  Listen buttons in the runner.
- Library: links are saved and rendered only through `safeUrl` (http/https), with
  `rel="noopener noreferrer"`; the reader is shared with graded reading (`ReaderSource`).
- Achievements: `features/achievements/achievements.ts` — pure formulas over the activity
  log (`achievements.test.ts`); never store achievement state. Only `achievementsSeenAt`
  (settings) marks levels as new.
- Exercises: use the shared engine (`lib/exercises`, `features/exercises/ExerciseRunner`) for
  any practice or quiz — don't build a second one. A "start practising" block is
  `PracticeSection` (same folder).
- A round that would be lost by leaving (exercises half done, a mock interview) renders
  `LeaveGuard` from the UI kit while in progress: it asks before navigating away.
- Detail pages: `BackLink` to the list, `DetailHero` for the top, `NotFoundCard` (an `h1`)
  when the id doesn't exist. Small actions on the item (favourite, edit, delete, bookmark)
  sit in a `BackRow` beside the way back, so the page itself opens with the item.
- Page building blocks are in the UI kit, not copied per feature: things to open are a
  `RowList` of `RowLink`/`RowButton` (`GradedList` for graded content), overview blocks are
  `Section`s in a `SectionGrid`, a list toolbar starts with `SearchField`, a usage example is
  `EntryExample`.
- Writes that earn XP put the change and `logActivity()` in one Dexie transaction (include
  `db.activity`), so progress is never saved without its XP or the other way round.
- Bundle: keep zod and content off the startup path (layout, dashboard, `main.tsx`); it
  belongs to backup/import code and lazily loaded pages. Settings use plain guards.
- PWA updates: `app/pwaUpdates.ts` registers the service worker and checks for a new version
  on start and on return to the app (autoUpdate reloads into it); keep it that way, or an
  app that is only ever resumed stays on an old version.
- Security: CSV exports go through `toCsv` (neutralises formulas); headers/CSP live in
  `vercel.json` — no inline scripts (the theme bootstrap is `public/theme-init.js`).
- AI features: only when explicitly requested, behind a service interface, never with keys
  in the frontend.

## Project skills (`.claude/skills/`)
- `vercel-react-best-practices` — performance rules. This is a client-only Vite SPA: skip
  the `server-*` and Next.js-specific rules (`next/dynamic`, RSC, `after()`); lazy routes are
  `React.lazy` in `router.tsx`. Applied so far: app init in `main.tsx` (not an effect),
  `toSorted()`, narrow store selectors (`useShallow`), `content-visibility` on long lists,
  `useDeferredValue` for search.
- `vercel-composition-patterns` — prefer composition/explicit variants over boolean props
  that change behavior; React 19: no `forwardRef` (ref is a prop), `use()` over `useContext`.
- `typescript-advanced-types` — no `as` casts on untrusted values (URL params, `<select>`,
  DB `meta`): use the guards in `src/lib/guards.ts` (`parseOneOf`, `isOneOf`). Option lists
  are `as const satisfies readonly T[]` so they double as runtime lists and literal types.
- Zustand: select only what a component uses (`useSettings((s) => s.x)` or `useShallow`);
  keep actions in the store; persisted state is versioned (`version` in `persist`).

## Status
See `docs/ROADMAP.md` — update it when a phase/feature is completed.
