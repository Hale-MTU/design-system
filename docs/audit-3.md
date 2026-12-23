# Iteration 3 — audit, against the three apps

> **Date:** 2026-12-23 · **Scope:** this design system vs. **OpenVitals** 2.23.0
> (`055ec3e0b`), **OpenWatch** phone and watch (`12197ae7`) and **OpenBridge**
> (`f9b6e46`), vs. Material 3 and WCAG 2.2.
> Same rule as before: every count and ratio below was measured on the date above,
> in the source or on a Pixel 6 Pro (1440×3120, density 3.5). Nothing is carried
> over from [audit-2](audit-2.md) without being measured again.

## Why there is a third audit

Two things changed since August. The brand moved from warm peach to blue and teal,
and one app became three. This repository still described the first app in its old
colours, so most of iteration 3 was catching up: tokens, components, the UI kit, the
docs and the reference screenshots now describe what ships.

What is left is listed here. **Status** says where the work is: *fixed here* means
this repository was wrong and is now right; *open* means an app deviates from a
standard this system sets, and the fix belongs in that app.

**The same evening the apps were fixed**, in
[OpenVitals #517](https://github.com/Hale-MTU/OpenVitals/pull/517),
[OpenWatch #184](https://github.com/Hale-MTU/OpenWatch/pull/184) and
[OpenBridge #10](https://github.com/Hale-MTU/OpenBridge/pull/10). The findings are
kept as they were measured, in the present tense of that morning, each with what
became of it under **Now**. What is left is in the [backlog](#backlog). V5, V7, V11
and V14 had mistakes of this audit in them; they are corrected, and say so.

## How it was measured

- **On the Pixel:** OpenVitals in dark, light and 200% type; every capture kept with
  its accessibility tree, so each text's contrast was measured **as drawn** and each
  tappable node's size and name read from the tree.
- **On an emulator:** OpenWatch's phone app and OpenBridge, in dark. With no watch
  paired, so OpenWatch's watch screens were read in the source only.
- **The app's instrumented tests**, all 500 on the Pixel: 469 pass and 31 fail. Nine are
  the large-type sweep (V16). Sixteen are reference images that were never re-recorded
  after a redesign, or never recorded. Six are faults in the tests or their setup.
- **In the source:** icons, literals, strings, scheme roles, animation gates.
- **Contrast floors:** 4.5:1 for text; 3:1 for large text (24px and up, or 18.66px
  bold) and for graphics.

## Findings

### V1 — Eight metric accents fail on a card · **high · fixed in OpenVitals**

`MetricAccentContrastTest` measures the accents against the page. The apps draw them
on **cards**, which are lighter in dark and darker in light, and there eight of the
seventeen drop under 3:1. "Proposed" is the nearest value of the same hue that clears
3:1 on all four surfaces (page and card, light and dark):

| Accent | Now | Worst ratio | On | Proposed |
|---|---|---|---|---|
| sleep | `#6C5CD6` | **2.72** | dark card | `#7364DF` |
| workout | `#2AA0A0` | **2.80** | light card | `#1F999A` |
| vitals | `#C4453E` | **2.81** | dark card | `#CB4B43` |
| body fat | `#8A6A55` | **2.81** | dark card | `#90705A` |
| nutrition | `#5C9E4B` | **2.88** | light card | `#589947` |
| hydration | `#2E97C9` | **2.91** | light card | `#2993C5` |
| active calories | `#DE6C39` | **2.94** | light card | `#DB6936` |
| floors | `#A8881F` | **2.99** | light card | `#A6861D` |

Every shift is small enough that nobody will notice it, which is the point. The test
should measure the card as well as the page.

**An accent is not a text colour.** None of the seventeen reaches 4.5:1 on every
surface, so an accent may colour a glyph, a stroke or a value in large type, never a
label or a list value. On the dark theme's metric screens 163 of 1,709 texts were
under 4.5:1; in light, 64 of 1,893. The repeat offenders:

| Text | Where | Ratio |
|---|---|---|
| Source chip label | Sleep, vitals, activity detail | 2.33 light, 2.84 dark |
| "Within broad adult reference" | Respiratory rate | 2.58 light |
| Zero values in a list | BMR, calories | 2.96 light |
| "N times" | Achievements | 3.04 light |
| Empty-state sentences | 12 screens | 3.06 light, 3.92 dark |
| "… ahead" on a goal card | Distance, steps | 3.33 dark, 3.65 light |
| Accent-coloured list values | Distance, steps, floors, wheelchair pushes | 3.33–4.04 dark |

Empty states and source chips are the ones to fix first: they are not accents at all,
just text at too low an emphasis, and they sit on almost every screen.

**Now:** the proposed values ship, and the test measures the card too. Bars are drawn at
full strength: 75 to 85% alpha undid the contrast. Small text in an accent goes
through `accentTextColor()`, which mixes in the text colour until it reads; empty
states and source chips are plain `on-surface-variant`.

### V2 — The secondary data colours were never audited · **high · fixed in OpenVitals**

Metrics outside the seventeen have a colour of their own in code. Six of them fail on
a card:

| Colour | Now | Worst ratio | Proposed |
|---|---|---|---|
| fat | `#FFB300` | **1.59** | `#B7800B` |
| temperature | `#FF7043` | **2.43** | `#EA5D2F` |
| glucose | `#8E5D42` | **2.50** | `#9D6A4F` |
| respiratory | `#5E97F6` | **2.57** | `#5189E7` |
| carbohydrates | `#26A69A` | **2.65** | `#0F9B90` |
| VO₂ max, protein | `#7E57C2` | **2.65** | `#8761CD` |

Blood oxygen passes. Sleep stages fail as a set on the light card: only deep clears
3:1, and REM is at **1.20**. The hydration week chart's `#B8C0FF` is at 1.71.
The vitals colours are also declared twice (`VitalsMeasurementEntryScreen.kt:94` and
`HeartVitalsPresentation.kt:6`), so one can change without the other.

**Now:** the proposed values ship, all declared once in `Color.kt` and in the same test.
The sleep stages have one lightness each and differ by hue. The hydration week uses
the hydration accent.

### V3 — The watch's sleep and zone colours disappear on black · **high · fixed in OpenWatch**

On the watch's AMOLED scheme, deep sleep `#3B2F91` is at **2.00** on the background
and **1.32** on a card: the stage people look for is the one that cannot be seen.
Light sleep `#6C5CD6` is at 2.72 and zone 5 at 2.81 on a card.

**Now:** the stages take the phone's colours, 3:1 or more on black and on a card, and
zone 5 takes the new vitals red. A test measures every stage, zone and metric.

### V4 — White on the outdoor light accent · **medium · fixed in OpenVitals**

The outdoor light theme puts white on `#E65100`: **3.79**. It passes for the large
recording numbers and fails for button labels, on the one screen read in full sun.

**Now:** the accent is `#C24100`, 5.19 under white.

### V5 — Five scheme roles are never set · **medium · fixed in OpenVitals and OpenWatch**

`inverseSurface`, `inverseOnSurface`, `inversePrimary`, `surfaceBright` and
`surfaceDim` are missing from every static scheme in OpenVitals and OpenWatch, so
snackbars and tooltips come out in Material's default purple-grey.

**Now:** set in every scheme of the three apps; the watch's has no such roles. This finding
said that the values were in `tokens/colors.css`. They were not; they are now, as
`--ov-inverse-*` and `--ov-surface-bright` / `-dim`.

### V6 — Zero looks like no data · **medium · half fixed**

`PeriodHeatmap.kt` (`heatmapCellColor`) paints `value <= 0.0` with the empty-day
colour, so a day with a reading of zero and a day with no reading are the same cell.
The other way round, the activities overview says "Total calories: No data" above a
flat line drawn at zero, and draws the days still to come at zero too. A chart must
say which one it is: no mark for no reading, a mark on the baseline for zero.

**Now:** the overview draws a gap for a missing day and no chart when nothing was
recorded. **The heatmap is open:** most of what feeds it turns "no reading" into 0
first, so the readers have to keep the difference before the grid can show it.

### V7 — Solid glyphs under outlined names · **medium · fixed in OpenVitals and OpenWatch**

Chrome is outlined almost everywhere: OpenVitals uses `Icons.Outlined` 722 times and
a filled one four times, two of which are the allowed taken-dose check. But some
glyphs in the outlined set are **drawn solid**, and the name hides it:

| Glyph | Uses | Use instead |
|---|---|---|
| `Favorite` | 32 in OpenVitals, 5 in OpenWatch | `FavoriteBorder` |
| `Star` | 18 | `StarOutline` |
| `BatteryChargingFull` | 4 | nothing in the set; keep it |
| `BatterySaver` | 1 | nothing in the set; keep it |

The heart rate screen shows it best: "High heart rate" has a solid heart, "Low heart
rate" beside it an outlined one.

**One metric, one glyph** also drifts: body fat is a scale on the dashboard and a
dumbbell elsewhere; blood oxygen, blood pressure and HRV share a heart in Add entry
although `Air` and `Bloodtype` exist; VO₂ max is a gauge or a runner; nutrition is a
fork or a burger. Body energy is red on the dashboard and pink inside readiness,
while its own screen colours it by score. The table in
[iconography.md](iconography.md) decides.

**Now:** the hearts and stars are outlined, and a test keeps the solid ones out. Each
metric has one glyph on the dashboard, its own screen and Add entry; blood
pressure, HRV and blood oxygen still share the heart, because the set has nothing
closer. This table first asked for `StarBorder` and an outlined battery, against
[iconography.md](iconography.md), which had it right.

### V8 — Touch targets under 48dp · **high · fixed in OpenVitals**

- `OpenVitalsIconButton` is `size(44.dp)`, so every button built on it is 44dp wide:
  Achievements, the goal steppers on nine screens, Add drink, Export workout files.
  One constant fixes them all. "Decrease heart rate threshold" is 36dp.
- The radio rows in cycle settings (`CycleSettingsCards.kt`, age range, and
  `CycleHormonalContraceptionCard.kt`) are **32dp** high, and the checkbox rows there
  40dp. A `selectable` row does not get Material's minimum size by itself.

OpenWatch's icon button is already 48dp.

**Now:** 48dp everywhere, and the rows are `CheckRow` and `RadioRow`, at least 48dp high.

### V9 — The watch's pulse ignores reduced motion · **medium · fixed in OpenWatch**

`PulsingIcon` in the watch's `MeasurementScreen.kt` runs an infinite scale animation
with no gate. Every loop in OpenVitals (tile wiggle, mindfulness, skeletons) stops
when the system's animator scale is off; this is the only one that does not.

**Now:** the icon keeps still when the watch reduces motion or has its animations off.

### V10 — Section headings on a double gutter · **low · fixed in OpenVitals**

On some screens a section heading sits 32dp from the edge instead of 16: "Entries" on
Steps, "Heart rate checks", "Context" and "Statistics" on Heart rate. On Calories and
BMI the same headings sit at 16. The heading gets the screen's gutter and then a
card's. Settings pages also repeat the app bar's title as their first heading, and
Activities settings mixes 16 and 28dp row starts.

On Mindfulness a floating "Log session" button sits over the statistics, and the list
(`MetricDetailScaffold.kt`) ends with 24dp of room where the button needs 88, so the
end of the page cannot be scrolled clear of it.

**Now:** the headings take the gutter once, settings pages do not repeat their title, and
a list under a floating button ends with 88dp. The mixed row starts in Activities
settings are open.

### V11 — Copy and formats · **medium · partly fixed**

- **Title case** where the rule is sentence case: the Apple Health import title in
  OpenVitals; seven headers in OpenWatch (tiles, quick log, watch status). Label templates do it too:
  "Add %1$s" with a metric's name gives "Add Blood pressure".
- **Counts without plurals:** "1 drinks", "1 records", "1 blocks". Around sixteen
  strings use `%d` with a fixed plural although the app has 47 `<plurals>`. It is
  worse in languages with more than two forms.
- **One quantity, two formats:** "27 %" and "20%"; a minus sign and a hyphen for
  negative numbers; "Dec 23, 2026" and "Wed 23 Dec"; ranges with a hyphen and the unit
  twice ("53 bpm-109 bpm"); 12-hour times under a 24-hour axis; "5 minutes" beside
  "15 min"; "deg C" for "°C"; a thousand with a separator in one list and without in
  another.
- **A week's subtitle** runs to a Sunday that has not happened.

**Now:** the titles, about twenty counts in all 18 languages, the percent and minus signs,
"°C" and the ranges are done. **Open:** "Add Blood pressure", mixed date formats,
12-hour times under a 24-hour axis, minutes written two ways, the thousands
separator, the week's subtitle and a few less visible counts. Two entries were
wrong and are gone. "Training Readiness", "Intensity Minutes" and "Stress Level" are
Garmin's names and keep their capitals; and "low confidence estimate." is not a text
of the app any more.

### V12 — Switches without a name · **high · fixed in OpenVitals**

`SettingsSwitchRow` (`SettingsCards.kt`) puts a bare `Switch` beside its text. A
screen reader hears "switch, off" and nothing about what it switches, on seven
settings screens and Body energy. Only the 52dp switch reacts to a tap, not the row.
OpenWatch's `SwitchRow` does it right, with one `toggleable` row that carries the
name; it is what this system's [`SwitchRow`](../components/forms/SwitchRow.prompt.md)
describes, and OpenVitals should adopt it.

**Now:** `SwitchRow`, `CheckRow` and `RadioRow` in OpenVitals, and a test against bare ones.

### V13 — OpenWatch's phone app has drifted from its sibling · **medium · fixed in OpenWatch**

- `dynamicColor = true` is hard-coded in `MainActivity.kt` and
  `HealthConnectOnboardingActivity.kt`, so on Android 12 and later the app
  shows the wallpaper's colours and never the brand's. OpenVitals defaults to off and offers a setting.
- Its top bar is Material's default height, taller than OpenVitals', so the two apps
  start their content at different heights. The title style is the same.
- The theme is a copy of OpenVitals' without the emphasis steps and without the
  contrast tests, so it drifts silently.

Worth taking the other way, into OpenVitals: `SwitchRow`, `SwitchCard`, `InfoButton`
and `ScreenColumn`, which caps the content at 640dp on wide screens.

**Now:** both activities use the brand's colours, the bar is 56dp and a contrast test
measures the scheme. OpenVitals took `SwitchRow`. **Open:** the emphasis steps in
OpenWatch, a switch for wallpaper colours there if it is wanted, and `SwitchCard`,
`InfoButton` and `ScreenColumn` in OpenVitals.

### V14 — Literals · **low · partly fixed**

OpenVitals has 2,070 `dp`, 69 `sp`, 139 `Color(0x…)` and 87 alpha literals. Most `dp`
are honest one-off sizes; the colours are not. The strays are in the home widgets,
the hydration week, the CoMaps card, vitals, nutrition and the sleep stages. Several
tokens have no user at all (`LayoutMetrics.metricTileGap`, `ChartTokens.emptyTrack`,
`heightSession`, `heightSchedule`), and the charts write their strokes as numbers
beside the tokens that say the same.

**Now:** the charts read their tokens, `metricTileGap` is gone, and outside the theme six
hex colours are left, most of them scrims over maps. The app's own ratchets hold
1,735 `dp` and 85 alphas, and only go down. This finding said that no chart draws
`lineStroke`'s 3dp. Running totals do; readings draw 2dp, which is `traceStroke`.

### V15 — OpenBridge has no theme · **high · fixed in OpenBridge**

All three of its activities use a bare `MaterialTheme { }`: Material's purple, light
only, whatever the phone is set to. With the phone in dark mode that breaks the
status bar: the system draws white icons and the app puts a near-white page behind
them, so the clock and battery cannot be read. It has no app bar ("Back" is a text
button), no icons (a typed "›" for a chevron), and its text is hard-coded in Kotlin
(one string resource), so it cannot be translated. It is a
developer-facing helper, but it is listed as part of the family. The least it needs
is the shared colour scheme, a dark theme, a top bar, and its strings in resources.

**Now:** one scheme, light and dark, a top bar on every screen, drawn icons and named
switches. The strings had moved into resources, in 17 languages, the same day.

### V16 — At 200% type, numbers and actions break · **high · fixed in OpenVitals**

The app grows with the system's font size, which is right, but some layouts cannot
hold what they are given. Seen on the Pixel (411dp wide) at 2.0:

- **Statistics tiles** (`InsightCards.kt`, `InsightStatCard`) put value and unit on one
  row. With a long value the unit is squeezed to one letter per line ("s / t / e / p /
  s"), and a seven-digit total is split in two, its last digit alone on a second line.
- **Dashboard:** "Start workout" becomes "Start w…", the ring's goal "steps of 8,…",
  tile titles "Wheelch…" and "Weekly car…".
- **Sleep:** the time in bed itself is cut in the middle of its minutes, and so are the
  tile titles above each value. In the stage list "Awake" breaks as "Awa / ke".
- **Key metrics** on Activities lose their third line under the card's fixed height.
- **Every day chart** (heart rate, HRV, blood oxygen, caffeine): the times under the
  axis run into each other ("00:0006:0012:00…"), and the scale loses its end ("99.…",
  "90 …"), so neither axis can be read. On Caffeine the last label is one character per
  line and stretches the card; on a 360dp phone it already breaks at normal size
  ("12:00 A / M"), and the reference image in the tests has the break in it.
- **Year heatmap:** the month labels run over the first rows of cells.
- **Segmented buttons** in Display break their labels: "Imperia / l", "Syst", "AMO".
- **Units per measurement:** the picker takes the row and the label gets what is left,
  "Bloo / d / gluco / se".
- **Add entry** keeps three columns, so most names break inside a word ("Hydratio / n")
  or end in an ellipsis.

Settings lists, Medications, Medical records and the entry forms hold up well: they are
one column and let their text wrap.

The rules that prevent it: a **value never ellipsizes and never breaks inside a
number**; value and unit wrap as a pair, unit under value; a tile grid goes to **one
column** from 1.5 up; an axis drops labels before it wraps them; no fixed height
around text. The app's own `TextScalingSweepTest` **does catch this**: all nine of its
tests fail on the Pixel, with 31 texts shortened and 91 reported as cut off. (Some of the
latter fit to the eye; the phone's captures decide.) Nobody saw it because CI has no
device and the instrumented tests are not part of a release. The sweep still misses the
metric detail statistics, Add entry and Display settings.

**Now:** `TextScalingSweepTest` passes on all nine screens. Part of its failures were its
own: it took any short word with room beside it for a cut one. From 150% tiles and
buttons stack, axes leave out labels, and segments that do not fit become radio
rows. The rules are in [accessibility.md](accessibility.md). **Open:** "Active
calories" in the large dashboard chart tile ends in an ellipsis at normal size; six
unit pickers beside a number field (body, glucose, medical, workout plans) are still
hand-built, most at a fixed or shared width, and were not checked at 200%; and the
reference images have to be recorded again on a Pixel 6 Pro.

### V17 — Body fat averages nothing · **high · fixed in OpenVitals (a bug, not a style)**

With no body fat reading in the period but an older one on record, the screen shows
the old value on top and statistics of an empty list below: "**NaN %**" as the average,
0.0% as latest, lowest and highest, "-100%" against the previous month and against the
baseline, and "**Unusual low**" as the verdict. That is a false health signal. The screen
opens on `summary.latestBodyFatPercent`, which falls back to an earlier reading, and
then calls `values.average()` on the period's own (`BodyMetricContent.kt:542`). Weight
and FFMI guard for it; body fat does not. With no readings the statistics should not be
drawn. BMI has the mild form: "Readings 0" beside a latest value.

**Now:** a period without a reading has no statistics. BMI and the other body metrics too.

### V18 — What was wrong here · **high · fixed**

- **Colours** still described the warm palette. `tokens/colors.css` now has the blue
  and teal schemes, the outdoor, outdoor-light and watch themes, the secondary data
  colours and the emphasis steps.
- **Components:** mocks still had a bottom navigation bar, which no app shows, and
  nine components the apps do use were missing: `InsightStatCard`,
  `DailyGoalCard`, `EmptyState`, `PermissionCallout`, `SwitchRow`, `StepBar`,
  `FilterChip`, `SegmentedButtons` and `Dialog`.
- **Details measured wrong:** the outlined button's label is on-surface-variant, not
  primary; bar labels sit in the middle of the bar and are left out when the bar is
  too short; an unlocked badge is tinted over the page, not over the card.
- **The UI kit** showed screens that have been merged or redrawn. Daily readiness is
  now part of Body energy, settings has fourteen sections, and metric detail and Add
  entry are new.
- **The reference screenshots** were all eight from the warm app. There are thirteen
  new ones, on invented data, which closes audit-2's G14. Activity detail and an
  active recording are not among them yet.

## What the app already gets right

- Charts have semantics now, down to the bucket (G8 stays closed).
- Every loop in OpenVitals respects reduced motion.
- No emoji in any of the three apps.
- OpenWatch's phone app: 153 texts measured in dark, none under 4.5:1.
- Settings screens: of 637 texts measured in dark, only 13 are under 4.5:1, and all
  13 are disabled controls, which are exempt.
- Type is set in `sp`, so the user's font size reaches every screen; V16 is about what
  the layouts do with it.

## Backlog

What the three pull requests leave, in priority order:

1. **V16** record the reference images again on a Pixel 6 Pro, so a failing device
   test means something. Six tests are faulty in themselves and need a look.
2. **V6** a heatmap that tells no reading from zero. It starts in the readers.
3. **V11** one date format, times that match their axis, the thousands separator, and
   the remaining counts.
4. **V16** "Active calories" in the large dashboard chart tile, and the six unit
   pickers at 200%.
5. **V13** `ScreenColumn`, `SwitchCard` and `InfoButton` into OpenVitals; the emphasis
   steps into OpenWatch.
6. **V10, V14** row starts in Activities settings and the remaining literals, when a
   screen is being touched anyway.
7. **Here:** take the reference screenshots again once the new colours are released.
