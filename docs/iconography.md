# Iconography

> Standard as of iteration 1, re-measured 2026-12-23. Audit context:
> [audit-1.md](audit-1.md) F2, [audit-3.md](audit-3.md) V7.

## The one rule

**Outlined for chrome. Filled means "selected" or "active". Nothing else.**

An icon style is information: Material 3 uses the outlined→filled transition to
mean *this is the one you're on*. Every filled icon that isn't a selected state
spends that signal on decoration.

## The set

| Surface | Family | Why |
|---|---|---|
| Android app (today) | **Material Icons** via Compose's `Icons.Outlined.*` (`material-icons-extended`) | What Compose ships; already a dependency |
| Web mocks / this system | **Material Symbols Outlined**, wght 500, FILL 0 | The webfont equivalent |

These are two fonts drawing near-identical glyphs. That is acceptable for now
and dishonest to hide: earlier versions of this system claimed the app used
Material Symbols. It does not. If pixel parity between mocks and app ever
matters enough, the migration path is a Material Symbols font asset — a backlog
item, not a rule.

**Some names lie.** Of the 188 outlined glyphs the apps use, a few are drawn
solid, the same shape as the filled one, so the rule above cannot be kept by
picking the `Icons.Outlined` package alone:

| Compose name | Draws | Use instead | Webfont name for a mock |
|---|---|---|---|
| `Icons.Outlined.Favorite` | a solid heart | `Icons.Outlined.FavoriteBorder` | `favorite_border` |
| `Icons.Outlined.Star` | a solid star | `Icons.Outlined.StarOutline` | `star` at FILL 0 |
| `Icons.Outlined.BatteryChargingFull`, `BatterySaver` | a solid battery | nothing in the set; keep it | `battery_charging_full`, `battery_saver` |

The webfont draws all three as outlines at FILL 0, so a mock never shows the
difference. `SolidGlyphTest` in OpenVitals keeps the first two out.

## Usage rules

1. **Chrome and metric glyphs: outlined.** `Icons.Outlined.*`, or
   `Icons.AutoMirrored.Outlined.*` for glyphs that must flip in RTL
   (`DirectionsWalk`, `DirectionsRun`, `ArrowBack`, list glyphs). Never
   `Icons.Filled.*` or its alias `Icons.Default.*`.
2. **Selected states: filled.** A navigation item's unselected/selected pairing
   is the pattern. A toggled favourite may fill, and so may the check of a dose
   already taken: both are states. Nothing else fills.
3. **Stroke-natured glyphs are exempt** — `add`, `check`, `close`,
   `chevron_*`, `arrow_*`, `play_arrow` have no meaningful filled/outlined
   distinction. Use the base name.
4. **One glyph per metric, everywhere.** Steps is the same glyph on the
   dashboard, the detail screen, settings and this system's mocks. When a
   metric's glyph is chosen, it goes in the table below — the table is the
   registry until the app centralises one.
5. **Sizes:** 24 default; 32 promo/feature cards; 40 step heroes and gate
   screens. Glyphs at 24 sit inside a ≥48dp hit area when tappable
   (`--ov-min-touch-target`).
6. **Tinting:** metric accent inside `AccentIconChip`; otherwise `onSurface` /
   `onSurfaceVariant`. Never `primary` for a metric glyph (see audit F12).
7. **No emoji.** Ever. Icons carry all visual shorthand.

## Metric glyph registry

| Metric | Compose glyph | Webfont name |
|---|---|---|
| Steps | `Icons.AutoMirrored.Outlined.DirectionsWalk` | `directions_walk` |
| Distance | `Icons.Outlined.Straighten` | `straighten` |
| Workout / exercise | `Icons.AutoMirrored.Outlined.DirectionsRun` | `directions_run` |
| Heart rate | `Icons.Outlined.FavoriteBorder` | `favorite_border` |
| Sleep | `Icons.Outlined.Bed` | `bed` |
| Calories, active and total | `Icons.Outlined.LocalFireDepartment` | `local_fire_department` |
| Floors | `Icons.Outlined.Stairs` | `stairs` |
| Elevation | `Icons.Outlined.Terrain` | `terrain` |
| Wheelchair pushes | `Icons.AutoMirrored.Outlined.Accessible` | `accessible` |
| Body energy | `Icons.Outlined.BatteryChargingFull` | `battery_charging_full` |
| Hydration | `Icons.Outlined.LocalDrink` | `local_drink` |
| Nutrition | `Icons.Outlined.Restaurant` | `restaurant` |
| Mindfulness | `Icons.Outlined.SelfImprovement` | `self_improvement` |
| Cycle | `Icons.Outlined.CalendarMonth` | `calendar_month` |
| Body / weight | `Icons.Outlined.MonitorWeight` | `monitor_weight` |
| Body fat, fat-free mass | `Icons.Outlined.FitnessCenter` | `fitness_center` |
| Blood pressure, heart rate variability, blood oxygen | `Icons.Outlined.FavoriteBorder` | `favorite_border` |
| Respiratory rate | `Icons.Outlined.Air` | `air` |
| Blood glucose | `Icons.Outlined.Bloodtype` | `bloodtype` |
| VO₂ max | `Icons.Outlined.Speed` | `speed` |
| Skin and body temperature | `Icons.Outlined.DeviceThermostat` | `device_thermostat` |
| Medical records | `Icons.Outlined.MedicalInformation` | `medical_information` |
| Medications | `Icons.Outlined.Medication` | `medication` |
| Watch | `Icons.Outlined.Watch` | `watch` |

**Not settled.** Blood pressure, heart rate variability and blood oxygen share the
heart of heart rate, because the icon set has nothing closer. Logging a food has
`LunchDining` beside nutrition's `Restaurant`: one is the item, the other the
metric. Extend the table here first, then the code.

Two entries changed when this was re-measured against Compose, and both are the
app's answer rather than this file's:

- **Hydration is `local_drink`, not `water_drop`.** The app has used the cup
  glyph consistently in nine files; `water_drop` was this registry's own
  invention and never shipped. A drop reads as "a unit of water"; the cup reads
  as "a drink you logged", which is what the metric counts.
- **Steps, workout and other directional glyphs take `AutoMirrored`.** Compose
  makes RTL mirroring explicit where Flutter handled it implicitly, so the
  correct name carries it. This is a localisation requirement, not a style
  choice.

## Current state (re-measured 2026-12-23)

| App | `Icons.Outlined` | `AutoMirrored.Outlined` | Filled or default |
|---|---|---|---|
| OpenVitals | 727 in 169 files | 65 in 35 files | 2 |
| OpenWatch, phone | 65 | 9 | 3: the back arrow and a pair of expand chevrons, stroke glyphs all |
| OpenWatch, watch | 80 | 8 | 2, in `PhoneCallActivity.kt` |
| OpenBridge | none | none | none: its back arrow and chevron are drawables |

OpenVitals' two are the `Filled.CheckCircle` of a taken dose, which is a state and
allowed. No app draws `Icons.Outlined.Favorite` or `Star` any more.

The emoji of the activity "feeling" rating are gone since 2026-08-04; no string
of the three apps has one.
