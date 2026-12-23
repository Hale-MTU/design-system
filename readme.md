# Hale Design System

The design system of **[Hale](https://hale.ngo)**, the non-profit association
that publishes three free, open-source health apps for Android: **OpenVitals**,
**OpenWatch** and **OpenBridge**. It holds two layers:

- **The brand layer** — the Hale mark and wordmark, the three app marks and the
  four brand colours they share (`tokens/brand.css`, `assets/brand/`, the
  *Brand* cards). It applies to all three apps, the sites at hale.ngo, the store
  graphics and the GitHub organisation. See [The Hale family](#the-hale-family).
- **The OpenVitals app layer** — everything else: the colour schemes, type,
  shape, spacing, motion, chart tokens, components and the UI kit of
  **OpenVitals**, a privacy-first Health Connect dashboard, activity tracker,
  and manual-entry app. It lets design agents build well-branded OpenVitals
  interfaces and assets — production or throwaway mocks — grounded in the app's
  real Material 3 theme.

**OpenWatch** takes the same layer: its phone app carries a copy of the OpenVitals
theme and components, and its watch app has its own scheme here
(`[data-theme="wear"]`). **OpenBridge** has no theme of its own yet and draws plain
Material 3; it should take this one. What each app has is in
[docs/components-map.md](docs/components-map.md).

> **Product in one line:** review Health Connect data, record or import workouts,
> and add manual entries — no account, no cloud sync, no ads, no analytics.
> Health Connect stays the source of truth; the dashboard is read-only by default.

## Sources

Everything here is grounded in the OpenVitals source, not guessed.

**OpenVitals is a Kotlin/Jetpack Compose app.** It was Flutter/Dart between
2026-07-09 and 2026-08-02 and has been migrated back; some notes in `docs/` still
name the Dart side.

This system is its own repository. The paths below are relative to the **Android
app** checkout ([`Hale-MTU/OpenVitals`](https://github.com/Hale-MTU/OpenVitals), a sibling of this one), rooted at
`app/src/main/kotlin/tech/mmarca/openvitals/`.

| What | Where |
|---|---|
| Colour scheme, brand + metric accents | `ui/theme/Color.kt`, `Theme.kt` |
| Type scale | `ui/theme/Type.kt` |
| Spacing, radii, emphasis, motion, metrics | `ui/theme/DesignTokens.kt` |
| Reduced-motion contract | `ui/theme/ReducedMotion.kt` |
| Chart chrome + chart layout | `ui/charts/ChartTokens.kt`, `ChartAxis.kt` |
| Card / surface primitives | `ui/components/DetailCards.kt` (`OpenVitalsCard`) |
| Everything else shared | `ui/components/`, `ui/charts/` |

> **The lesson that produced this note is about DRIFT, not about which language
> the app is written in.** All seventeen metric accents once fell a full
> accessibility pass behind the shipping app, because the shipping side
> re-derived the palette for WCAG contrast and this system never heard about it.
> That happened again in the other direction across the 2026-08 migration back
> to Kotlin: the Compose app was still carrying the stock Material-500 swatches,
> eight of which failed 3:1 — fixed 2026-08-04 by adopting the audited palette
> here, with a contrast test in the app to stop it recurring.
>
> **If a value here disagrees with the app's `ui/theme/`, the app is right and
> this file is stale** — and the disagreement itself is the bug worth chasing.

- **Android app repository:** https://github.com/Hale-MTU/OpenVitals
- **OpenWatch and OpenBridge:** https://github.com/Hale-MTU/OpenWatch and
  https://github.com/Hale-MTU/OpenBridge
- **Reference screenshots:** `assets/screens/`, thirteen screens of OpenVitals 2.23.0 taken on
  2026-12-23, light and dark, on invented data. Right for layout, colour and type at
  1.0 font scale; retake them when a screen changes
- **App icon:** `assets/openvitals-icon.png`, the 512 px store icon from the app's
  `fastlane/metadata/android/en-US/images/icon.png` (single copy)

### Which way authority runs

The two sides are each authoritative where they did the work:

- **Values** — colour, type, the colour schemes: **the code wins.** They ship, and
  the palette is contrast-audited. This system mirrors them.
- **Scales and contracts** — the spacing grid, the radius scale, component
  metrics, touch targets, component props: **this system wins.** The app holds
  these as named objects in `ui/theme/DesignTokens.kt` (`Spacing`, `Radii`,
  `Emphasis`, `Motion`, `LayoutMetrics`); screens that still use bare numbers are
  being migrated onto them.

### A note on color: static by default, dynamic on request
OpenVitals ships with **its own static colour scheme**: blue primary and teal
tertiary on cool neutrals. Material You dynamic colour is a switch in
Settings › Display and is **off by default**. The theme follows the phone, or is
fixed to light, dark or AMOLED.

This system carries:
- **Canonical** (`:root`) — the static light scheme, verbatim from `Theme.kt`.
- **Dark** (`[data-theme="dark"]`) and **AMOLED** (`[data-theme="amoled"]`) — the
  static dark schemes. In AMOLED, and only there, an accent card is tinted.
- **Outdoor** (`[data-theme="outdoor"]`, `"outdoor-light"`) — the high-contrast
  scheme of a workout being recorded.
- **Wear** (`[data-theme="wear"]`) — OpenWatch on the watch.
- **Warm** (`[data-theme="warm"]`) — one sample of dynamic colour, from a
  terracotta wallpaper. Use it only to show what dynamic colour does. It is not
  what the product looks like.

Set the theme on any container. Type, shape and spacing are shared by all of
them; the 17 metric accents are the same in light, dark and dynamic.

---

## Content fundamentals

How OpenVitals writes copy:

- **Voice:** calm, factual, slightly clinical but plain-spoken. It states what the
  data says and what to do, without hype. e.g. *"Do moderate training today, but
  avoid maximal effort."*
- **Person:** addresses the user as **you / your** ("Your health data, on your
  device", "Your signals suggest…"). First person is never used.
- **Casing:** **Sentence case** everywhere — titles, buttons, list items
  ("Start workout", "Import & export", "Grant Health Connect access").
  A few title-case strings are left in the apps (docs/audit-3.md, V11). **Exception:** third-party
  product terms keep their trademark casing (Garmin's *Body Battery*, *Sleep
  Coach*, *Training Readiness*). ALL-CAPS is reserved for small section labels
  ("HEALTH CONNECT PERMISSIONS") via label-style tracking.
- **Numbers first:** metric values are the loudest element; units and context are
  secondary ("**10,097** steps of 8,000", "**72**/100", "**1h 05m**").
- **Honesty about data:** copy openly hedges confidence — "Medium confidence ·
  sleep data missing", "low confidence estimate", "Some timeline buckets have
  sparse Health Connect data." This candor is a brand trait; keep it.
- **Privacy framing:** leads with what does *not* happen ("No account required.
  Data stays on your device. No cloud upload, no analytics, no ads.").
- **Emoji:** none. **Icons** carry all visual shorthand.
- **Health disclaimers:** wellness/informational framing, never medical claims.

---

## Visual foundations

- **Type:** Roboto (the Material 3 default — the app declares no custom font), with
  Roboto Mono available for tabular metric contexts. Material 3 type scale verbatim
  from `ui/theme/Type.kt`. Big bold numerals (`headlineLarge` 32/700), semibold
  titles, regular body. `headlineMedium` carries tabular figures.
- **Color:** restrained. Neutral surfaces with **one accent per metric** (steps
  green, distance blue, sleep purple, heart pink, calories red, hydration light
  blue, workout cyan…). Accents appear on **icons, chart strokes, small progress
  indicators** — never as full saturated card backgrounds. Card weight comes from
  surface tone, not color. Every accent clears **3:1 contrast against both light
  and dark surfaces**; they are deeper and less saturated than the stock Material
  swatches on purpose, because a health chart's line should read as a measurement
  and not as a highlighter. Do not brighten one without re-measuring it. On a
  *card* eight of them fall just short of 3:1; docs/audit-3.md, V1 has the values
  that do not.
- **Surfaces & depth:** cards are **flat (0 elevation)**. Depth is expressed by a
  tonal ladder of `surfaceContainer` steps (lowest → highest), not shadows.
  Shadows appear only on truly lifted surfaces (dialogs, FAB, the phone frame).
- **Corners:** everything is rounded. Cards use **12px** (`md`) — the 16px this
  file used to claim came from the Compose `AppShapes.medium`, which carried it
  again after the migration back and was corrected 2026-08-04, and
  never matched a shipped pixel. Segmented pills and selectors **24px** (`lg`);
  hero/onboarding **32px** (`xl`); small chips/inputs **12px** (`sm`, the same
  value as cards today); progress fills **8px** (`xs`). Icon buttons are full
  circles.
- **Backgrounds:** solid single-tone surface. **No** gradients, images, textures,
  or patterns behind content. The only "image" is the app icon.
- **Progress motifs:** open **arc rings** (280° sweep, gap at the bottom, round
  caps) for hero stats; **3px accent underlines** pinned to the bottom of stat
  tiles; thin linear bands elsewhere. Ring/underline fills are the accent at
  ~55–72% alpha over an `outlineVariant` track.
- **Icon chips:** small circles behind a coloured glyph mark metrics and list rows.
  In a dashboard tile the circle is neutral (`surface-container-highest`); in
  AMOLED it takes 16% of the accent. A list row's chip is tinted in every theme.
- **Buttons:** pill-shaped (fully rounded), ~40–48px tall. Filled = primary
  action, tonal = secondary (the dashboard's "Log" beside "Start workout"), outlined/text =
  low emphasis.
- **Hover / press:** subtle `brightness()` shift on press (~0.93–0.94); cards lift
  by tone on hover. No scale/bounce. Disabled = 38% opacity (Material standard).
- **Motion:** minimal and functional — short 120ms ease transitions on
  press/hover, swipe to change date/period. No decorative animation. Three things
  loop, each for a reason (tiles being rearranged, the mindfulness timer, a chart
  loading), and all stop under reduced motion.
- **Layout:** single scrolling column, **16px screen gutters**, 4dp spacing grid,
  8–12px gaps between cards. Two-up grids for stat tiles and summary rings. Top app
  bar is transparent over the background with no divider.
- **Transparency / blur:** essentially none — surfaces are opaque tones. Accent
  tints are the only alpha usage.

---

## Iconography

- **Icon set:** **Material Symbols Outlined** — the app uses Jetpack Compose
  `androidx.compose.material.icons` (`Icons.Outlined.*`, e.g. `Add`, `DirectionsRun`,
  `Settings`, `ChevronLeft`, `CalendarMonth`, `Edit`, `Bed`, `Bluetooth`). We load
  the matching **Material Symbols Outlined** webfont from Google Fonts (see
  `tokens/fonts.css`) and wrap it in the `Icon` component. This is the genuine
  Material set, not a substitute.
- **Weight/fill:** outlined (FILL 0), weight 500, optical size matched to px size.
  Three of Compose's "outlined" glyphs are drawn solid; see `docs/iconography.md`.
- **Usage:** icons are tinted with the metric accent inside chips, or
  `on-surface` / `on-surface-variant` for neutral chrome (top bar, chevrons, list
  rows). One glyph per metric — consistent across dashboard, detail, and settings.
- **Emoji / unicode icons:** never used.
- **Logo:** the OpenVitals app icon (`assets/openvitals-icon.png`) is the app's
  mark — a pale heartbeat and a coral dot on the primary-teal disc (recoloured to
  the Hale palette in November 2026; the shape is unchanged). It is a real
  supplied asset; do not redraw or reconstruct it. Where a wordmark is needed, set
  **"OpenVitals" in Roboto Bold** (see the Brand cards). The other marks of the
  family are in [The Hale family](#the-hale-family).

---

## The Hale family

One shape runs through every mark: the **OpenVitals disc** — the primary-teal
circle, the pale heartbeat across it and the coral dot above it. Each app adds
one element around it; the association's own mark stands apart.

| Mark | What it is | Files (`assets/brand/`) |
|---|---|---|
| **Hale** | A bare lowercase **h** in deep teal with the coral dot at its heel. The **wordmark** is "hale." in Bricolage Grotesque 700, lowercase, tight tracking, the full stop in coral. The two are used in different places: the mark where a square is needed (avatar, favicon, launcher), the wordmark where the name is read (site headers, footers). They are not combined into a badge. | `hale-mark.svg/.png`, `-pale` (on dark), `-inverted.svg` (deep-teal square), `-launcher` (pale square); `hale-wordmark.png`, `-pale`; `hale-lockup-horizontal*`, `hale-lockup-stacked*` |
| **OpenVitals** | The disc itself. | `openvitals-logo.svg/.png`; the launcher is `assets/openvitals-icon.png` |
| **OpenWatch** | The disc as a watch dial, in a deep-teal bezel with strap stubs. | `openwatch-foreground.svg`, `-launcher`, `-inverted`, `-monochrome.svg`, `-mark.png` |
| **OpenBridge** | The disc under a deep-teal arch. | `openbridge-foreground.svg`, `-launcher`, `-monochrome.svg`, `-mark.png` |

**The palette** (`tokens/brand.css`):

| Token | Value | Paints |
|---|---|---|
| `--hale-deep` | `#1F4E5F` | the h, the wordmark, the OpenWatch bezel, the OpenBridge arch |
| `--hale-teal` | `#006E8F` | the OpenVitals disc in every app mark |
| `--hale-pale` | `#CFE6EC` | the heartbeat, launcher backgrounds, marks on deep teal |
| `--hale-coral` | `#E0735A` | the dot — one per mark, never more |

**Rules**

- These are **brand colours, not UI colours.** App screens take their colours
  from the app's theme. The teal is the one value both share
  (`--hale-teal` = `--ov-brand-blue` = the app's static primary).
- **Coral is never text** and never a fill larger than the dot. The app's own
  `--ov-brand-coral` (`#9B4438`) is a different, deeper colour that can carry
  text; do not swap one for the other.
- **The marks are supplied assets.** Every SVG uses the Android adaptive-icon
  canvas (108 × 108, content inside the 66-unit safe circle), so a vector
  drawable is a direct transcription of its paths. Do not redraw, re-space or
  recolour them; a debug build may override the disc colour, as OpenVitals does.
- **Monochrome layers** (themed icons, notification icons) keep the outline
  elements and the heartbeat and leave the disc open.
- **Naming:** the association is **Hale** in running text and **Hale MTÜ** where
  public text names the organisation (site footers, "Published by"); MTÜ is its
  legal form, a non-profit association. Where the **legal** name is required —
  privacy policies, store payment profiles, contracts, financial reports — use the
  registered name, **Mittetulundusühing Hale**, or its registered short form
  **MTÜ Hale**, with registry code 80677610. The GitHub organisation is
  `Hale-MTU`. Apps keep their own names: OpenVitals,
  OpenWatch, OpenBridge — never "Hale OpenVitals".

## Index — what's in this project

**Standards (read these first)**
- `docs/screen-rhythm.md` — the layout ruleset: global rules, per-screen rhythm, insets, and the measure-the-product method
- `docs/audit-3.md` — the current audit, of the three apps: findings and backlog
- `docs/audit-2.md`, `docs/audit-1.md` — the earlier ones, kept as a record
- `docs/iconography.md` — outlined-only rule, metric glyph registry
- `docs/accessibility.md` — contrast, 48dp targets, 200% type, semantics, motion
- `docs/components-map.md` — this system ↔ the composables of the three apps

**Foundations**
- `styles.css` — global entry point (import this one file)
- `tokens/brand.css` — the four Hale brand colours and the wordmark face
- `tokens/colors.css` — every colour scheme, metric accents, secondary data colours,
  emphasis steps
- `tokens/typography.css` — Material 3 type scale + utility classes
- `tokens/shape.css` — corner radii + elevation
- `tokens/spacing.css` — 4dp grid + component metrics (48dp touch floor)
- `tokens/motion.css` — durations measured from the app, easings, reduced motion
- `tokens/charts.css` — chart chrome (axis, track, grid/area/baseline alphas) and
  chart layout (per-kind heights, axis gutters, strokes)
- `tokens/fonts.css` — Roboto, Roboto Mono, Material Symbols Outlined
- `guidelines/*.card.html` — foundation specimen cards (Colors, Type, Spacing, Brand — the Brand group holds the Hale palette, the Hale family and the OpenVitals mark)

**Components** (`components/…`, React primitives — namespace `OpenVitalsDesignSystem_626946`)
- **buttons/** — `Button` (filled/tonal/outlined/text), `IconButton` (plain/surface)
- **cards/** — `Card`, `MetricStatCard`, `SummaryRingCard`, `MetricCard`, `InsightStatCard`, `DailyGoalCard`
- **navigation/** — `TopBar`, `DateNavigator`, `TimeRangeSelector`, `SectionHeader`, `StepBar`, `BottomNavBar` (no app shows one)
- **data-display/** — `Icon`, `AccentIconChip`, `DetailRow`, `SettingsListItem`, `ReadinessBanner`, `EmptyState`, `Dialog`
- **charts/** — `MetricLineChart`, `MetricBarChart`, `Sparkline`, `PeriodHeatmap`
- **forms/** — `Switch`, `SwitchRow`, `Checkbox`, `RadioGroup`, `SegmentedButtons`, `FilterChip`, `Slider`, `TextField`, `Select`
- **insights/** — `DataConfidenceCard`, `AchievementBadge`, `CrossMetricInsightCard`, `PermissionCallout`, `SensorStatusCard` (deprecated)

Full component list: `AccentIconChip`, `AchievementBadge`, `BottomNavBar`,
`Button`, `Card`, `Checkbox`, `CrossMetricInsightCard`, `DailyGoalCard`,
`DataConfidenceCard`, `DateNavigator`, `DetailRow`, `Dialog`, `EmptyState`,
`FilterChip`, `Icon`, `IconButton`, `InsightStatCard`, `MetricBarChart`,
`MetricCard`, `MetricLineChart`, `MetricStatCard`, `PeriodHeatmap`,
`PermissionCallout`, `RadioGroup`, `ReadinessBanner`, `SectionHeader`,
`SegmentedButtons`, `Select`, `SensorStatusCard`, `SettingsListItem`, `Slider`,
`Sparkline`, `StepBar`, `SummaryRingCard`, `Switch`, `SwitchRow`, `TextField`,
`TimeRangeSelector`, `TopBar`.

Each component is three files: `Name.tsx` (the implementation), `Name.d.ts` (the
props contract and the design tool's `@startingPoint` annotations) and
`Name.prompt.md`. The `.tsx` takes its props type from the `.d.ts`, so
`npm install && npm run typecheck` checks every implementation against its
contract, and the UI kit screens against both. The preview cards and the UI kit
load `_ds_bundle.js`, not the sources: `npm run bundle` rebuilds it.

**UI kit**
- `ui_kits/openvitals-app/` — interactive click-through of the app (dashboard, metric
  detail, add entry, body energy, settings, beverage entry, activity detail,
  recording, achievements, phone-to-phone sync)

**Assets**
- `assets/openvitals-icon.png` — OpenVitals app icon
- `assets/brand/` — the Hale mark, wordmark and lockups, and the OpenVitals,
  OpenWatch and OpenBridge marks (see [The Hale family](#the-hale-family))
- `assets/screens/` — thirteen reference screens of OpenVitals 2.23.0 (1080×2400, density
  420, 1.0 font scale), all on invented data: never put a real person's readings here

**Intentional additions.** The source's icons are Compose `ImageVector`s, not a
web component. We add a thin **`Icon`** wrapper over the Material Symbols Outlined
webfont so components and mocks have a consistent glyph API. Everything else maps
1:1 to a primitive defined in the OpenVitals source.

## Substitutions & caveats
- **Fonts:** Roboto is the *actual* Material 3 default OpenVitals renders in (no
  custom font in source) — loaded from Google Fonts, not an approximation. If you
  have a specific bundled font, share it and it will be swapped in.
- **Warm palette:** the warm chrome tokens are *sampled from one phone's* dynamic
  colour, which is wallpaper-derived and different on every device. Everything
  else is exact from source.
- **Generated files:** `_ds_bundle.js` is built from `components/`. Run `npm run bundle`
  after changing a component and commit the result, or the cards and the UI kit keep
  showing the old one. Tokens need no build: the pages load the CSS directly.
  `_ds_manifest.json` was written by a design tool that has since closed. Nothing here
  loads it. Its component list is kept by hand; its cards and tokens predate iteration 3.

## License

The Hale design system is licensed under the [`GNU Affero General Public License v3.0 or later`](LICENSE).
