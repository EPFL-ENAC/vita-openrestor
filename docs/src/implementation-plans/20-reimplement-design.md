---
status: accepted
issue: 20
last_updated: 2026-12-18
summary: The frontend is rebuilt from the Figma file 0199_OpenRestor-V2, with a light and a dark theme. All data is mock data.
---

# Reimplement the design

## Context

Issue 20 asks for the new design in the frontend. The design is the Figma file
`0199_OpenRestor-V2` (pages "Mockup" and "Design System"). It replaces the first design
completely: a top navigation replaces the sidebar, and the product has new pages.

The old interface code is deleted in the same change. No old page, component, store, mock
file or icon stays.

## Decision

The frontend keeps its stack (Vue, Quasar, Pinia, vue-i18n) and its CSS structure. Every page
of the Figma file becomes one route. All data comes from mock JSON files through the modules
in `frontend/src/api`.

### Pages and routes

| Figma frame | Route | Name |
| --- | --- | --- |
| Home | `/` | `home` |
| Arena · Vote, Arena · Reveal | `/arena` | `arena` |
| Arena · Study (listener view) | `/arena?study=<id>` | `arena` |
| Leaderboard | `/leaderboard` | `leaderboard` |
| Model card · Owner view | `/models/:versionId` | `model` |
| Datasets | `/datasets` | `datasets` |
| Docs · Evaluation protocol | `/docs/evaluation-protocol` | `docs-protocol` |
| Docs · About | `/docs/about` | `docs-about` |
| Docs · Privacy notice | `/docs/privacy` | `docs-privacy` |
| Sign in · Create account | `/signin` | `signin` |
| Studio · Models | `/studio/models` | `studio-models` |
| Studio · My leaderboard | `/studio/leaderboard` | `studio-leaderboard` |
| Studio · Listening studies | `/studio/studies` | `studio-studies` |
| Studio · API keys | `/studio/api-keys` | `studio-api-keys` |
| Account | `/account` | `account` |

A model version id is the model name and the version in lower case, for example
`harmonia-v2.0`.

The ten dialogs of the Figma section "Dialogs" open from the pages that use them. The Figma
prototype links define each navigation and each dialog.

The Studio and Account routes need a sign-in. The route guard fails closed: a route needs a
sign-in unless its `meta.public` is true.

The site footer is on every page except the Arena, the sign-in page, the leaderboard and
the model card, as in the Figma frames. When a clip with `docked: true` is loaded, the
player bar shows.

### Sign-in

The preview has no accounts. The sign-in page sends nothing. Each of its three buttons opens
the demo account through `api/session.ts` and goes to Studio · Models. If the visitor asked
for a protected page first, the sign-in goes to that page.

The session is in the local storage of the browser, so a reload keeps it. The Keycloak
client is removed from the frontend source.

### Themes

`tokens/_decisions.scss` holds two maps with the same keys, `$theme-light` and `$theme-dark`.
`theme.scss` emits them as CSS custom properties under the Quasar classes `body--light` and
`body--dark`. The button in the top navigation toggles the theme with the Quasar Dark plugin
(`stores/theme.ts`). Until the user picks a theme, the page follows the system. The choice
is in the local storage of the browser.

## CSS structure

The three layers stay.

1. Options, `css/tokens/_options.scss`: the raw values. They are the Figma primitives: the
   color ramps, the spacing scale (2 to 96 px), the radius scale, the font sizes.
2. Decisions, `css/tokens/_decisions.scss`: what each option is for. The names are the names
   of the Figma variables. `theme.scss` emits them as `--or-<name>`, for example
   `--or-bg-canvas`, `--or-text-secondary`, `--or-space-16`, `--or-radius-lg`,
   `--or-elevation-2`.
3. Components: the scoped styles of each Vue component read the custom properties and the
   global classes. They hold no raw color and no raw spacing.

`quasar.variables.scss` maps the decisions to the Quasar variables. Quasar then builds one
`text-<style>` class for each Figma text style.

| Group | Global classes |
| --- | --- |
| Display | `text-display-xl`, `text-display-lg` |
| Headings | `text-h1`, `text-h2`, `text-h3`, `text-h4` |
| Body | `text-body-lg`, `text-body-md`, `text-body-sm` |
| Labels | `text-label-lg`, `text-label-md`, `text-label-sm`, `text-overline` |
| Numbers and code | `text-numeric-xl`, `text-numeric-lg`, `text-numeric-md`, `text-mono-md`, `text-mono-sm` |
| Text color | `text-default`, `text-secondary`, `text-tertiary`, `text-disabled`, `text-link`, `text-inverse`, `text-on-accent`, `text-accent` |
| Status color | `text-status-success`, `text-status-warning`, `text-status-danger`, `text-status-info` |
| Background | `bg-canvas`, `bg-surface`, `bg-muted`, `bg-raised`, `bg-inverse` |
| Border | `border-subtle`, `border-default`, `border-medium`, `border-strong`, and the same with `border-top-` and `border-bottom-` |
| Radius and shadow | `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-full`, `elevation-1`, `elevation-2`, `elevation-3` |

`text-default` is the Figma color text/primary. `text-accent` is accent/text. Quasar already
has a `text-primary` class for the accent color.

### Values that moved

The scale stays the Figma scale. A value that is not on the scale goes to the closest step.
When two steps are equally close, it goes to the lower step.

| Figma value | Used value | Where |
| --- | --- | --- |
| 6 px | 4 px | gaps in badges and fields, key cap padding |
| 10 px | 8 px | gap in the logo, vote buttons, checkboxes, footer columns |
| 14 px | 12 px | side padding of small buttons and chips, code block padding |
| 18 px | 16 px | start padding of the Tie vote button |
| 28 px | 24 px | gap between navigation links, dialog padding |

Widths, heights and icon sizes of components are not spacing. They stay as in Figma.

The page loads four font files instead of six: Overpass 400, 600 and 700, and Overpass
Mono 400. The two display styles use weight 700 (Figma: 800). The overline and numeric-md
styles use weight 400 (Figma: 500).

## Shared code

| File | Purpose |
| --- | --- |
| `components/AppIcon.vue` | One of the 42 design icons, in the current text color |
| `components/AppButton.vue` | Button: primary, neutral, secondary, ghost, danger. Sizes md and sm. |
| `components/PlayButton.vue`, `IconButton.vue`, `VoteButton.vue` | Transport, icon and ballot buttons |
| `components/SourceTag.vue`, `KbdKey.vue`, `AppBadge.vue`, `UserAvatar.vue` | Identity and status |
| `components/AppChip.vue`, `DatasetChip.vue`, `DatasetPicker.vue`, `AppTab.vue`, `SegmentedSwitch.vue` | Filters and navigation inside a page |
| `components/AppInput.vue`, `AppSelect.vue`, `AppCheckbox.vue`, `AppToggle.vue` | Form controls |
| `components/StatBlock.vue`, `WaveformBars.vue`, `InfoNote.vue`, `CodeBlock.vue`, `AppDialog.vue` | Data, notes, code and dialog frame |
| `components/layout/TopNav.vue`, `SiteFooter.vue`, `PlayerBar.vue`, `ThemeToggle.vue` | Page frame |
| `layouts/MainLayout.vue`, `StudioLayout.vue`, `DocsLayout.vue` | Layouts |
| `stores/auth.ts`, `theme.ts`, `player.ts` | Session, theme, global audio player |
| `constants/datasets.ts`, `constants/icons.ts` | Datasets, tracks and icon names |

Each page group has its own folder in `components/` and its own files in `api/`, `mocks/`,
`types/`, `stores/` and `i18n/`.

## Rules for the page work

1. Implement from the Figma design context of the frame, not from the screenshot alone.
2. Use the shared components. Do not draw a button, chip, badge, field or icon again.
3. Typography: the `text-*` classes. Layout: the Quasar flex classes (`row no-wrap
   items-center`, `column`, `col`). Add `no-wrap` to each `row` and `column` that must not
   wrap. Colors, spacing and radius: `var(--or-*)` in the scoped styles.
4. No raw color, no raw spacing, no `font-size` or `font-weight` in a component. No tag
   selector in scoped styles. No inline style for a fixed value. No ternary over several
   lines in a template.
5. Every text that the user reads goes through i18n, in English and French, in the file of
   the page group. Names of products, datasets, tracks and models are data, not i18n.
6. Data comes from a module in `api/` that answers with `respond()` from a JSON file in
   `mocks/`. Each API function has a comment with the HTTP call that it replaces.
7. Each view shows a loading state, an empty state and an error state.
8. A Vue file has 400 lines at most. Split a longer file into components.
9. No type suppression. `catch (e: unknown)`.

## Verification

1. In `frontend/`, run the type check: `npx vue-tsc --noEmit --project tsconfig.typecheck.json`.
2. Run the linter: `npx eslint -c eslint.config.js "./src/**/*.{ts,vue}"`.
3. Run the format check: `npx prettier --check "src/**/*.{ts,vue,scss,json}"`.
4. Build: `npx quasar build`.
5. Open each route in the light theme and in the dark theme at 1440 px. Compare each one
   with its Figma frame.
6. On the sign-in page, click each of the three buttons. Make sure that each one opens
   Studio · Models.
7. Sign out. Then open `/studio/models`. Make sure that the sign-in page opens.
8. Click the theme button. Reload the page. Make sure that the theme stays.

## Deviations from the Figma frames

- The two-segment switches of the sign-in page, the pair player and the dataset players are 32 px high. The shared switch has 28 and 36 px, so each page sets 32 px locally.
- No vote is selected on the home page. The frame shows "A is better" selected, but the visitor did not make that pick.
- The lanes of the home round and of the Arena have no key caps. The keys I, A and B do nothing there, and in the Arena the left and right arrows do not select A and B. The up and down arrows switch lanes.
- On the lanes that do not play (home round, Arena, model pair player), the played bars are grey (`text-tertiary`, neutral 500), not near black.
- The leaderboard page has a "My leaderboard" link button in place of the Public / My workspace switch, because the second choice opens another page (Studio · My leaderboard).
- The split rows on the Datasets page have no download icon. The buttons of the dataset card are the only downloads.
- The docs navigation lists pages only: Evaluation protocol, About and Privacy notice. The design also lists sections of pages and API keys (a Studio page). The sections stay in the "On this page" list, and the protocol page links to API keys.
- The completed rounds in the Arena side panel are not links and have no chevron. The side panel is as high as the window and stays in view. The rounds, newest first, scroll inside it, and "See results" and the note stay visible at its bottom.
- On the home page, the vote is the first Arena vote. After a pick, "Open the Arena" reads "Submit and continue to the Arena" and shows the Enter key cap. The Arena opens on the same clip, sends the vote and shows the reveal.
- Players start at 0:00 with no played bars. The frames show a clip in the middle of playback.
- The dark Arena reveal frame has a larger side panel than the light frame. Both themes use the content of the light frame.
- The 19 class chips on the Datasets page wrap in 6, 6, 6, 1, because of the spacing that moved to the scale.
- The design has no "Sign in" mode for the sign-in page. Its title and text are new, and its form hides Name, Affiliation and the consent box.
- Scores that the frames do not show (other degradation classes, other model versions) are made up from the shown scores. All preview scores are fictional.
- Links that the design gives no address for go to `github.com/vita-epfl/OpenRestor` or to `example.org`.

## Out of scope

- Real accounts and real authentication. The deployment files still name Keycloak
  (`entrypoint.sh`, `security-headers.conf.template`, `public/env.js`). They are unchanged.
- A backend for any page. Every API module answers from a mock file.
- Uploads, the command-line tool and API keys: the design marks them as a preview.
- A design for small screens. The Figma file has desktop frames only. Below 1024 px the
  pages stack and the top navigation uses a menu.
