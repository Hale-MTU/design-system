# Accessibility floors

> These are floors, not aspirations: a change that dips below one is a defect,
> not a style choice. A health app's audience skews *toward* older eyes, tremor,
> and screen readers — accessibility here is core audience, not edge case.

## Contrast

| What | Floor | Source |
|---|---|---|
| Body text vs its surface | **4.5:1** | WCAG 1.4.3 AA |
| Large text (≥18pt / 14pt bold) | 3:1 | WCAG 1.4.3 AA |
| Graphical objects: chart strokes, icons, progress | **3:1** | WCAG 1.4.11 |

**Measure against the surface the colour is drawn on.** An accent is drawn on the
page (`surface`) *and* on a card (`surface-container`), and a card is closer to
the accent than the page is, in both themes. All 17 metric accents, the secondary
data colours and the sleep stages clear 3:1 on all four surfaces, many of them by
little. So draw them at full strength where the shape carries the value: a colour at
3:1 is no longer that at 85% alpha.

**An accent is not a text colour.** None of the 17 reaches 4.5:1 on every
surface. It may colour a number of 24px or more, or 18.66px bold, where 3:1 is
the floor. Anything smaller is `on-surface` or `on-surface-variant`, with the
accent on the icon beside it. Where small text has to carry the accent, mix
`on-surface` into it until it reads: `accentTextColor()` in OpenVitals.

**Fading text is choosing a colour.** `on-surface-variant` at 60 or 70% alpha is
under 4.5:1 on a dark card. Quiet text is `on-surface-variant` as it is.

The palette's history is the warning: the original Material-500 swatches failed
eight of seventeen (floors/gold measured 1.59:1). **Never brighten an accent
without re-measuring it on both surfaces of both themes.** `MetricAccentContrastTest`
in the app does. Dynamic colour
re-tints chrome but not accents, so the static surfaces remain the binding
constraint; AMOLED only increases contrast.

## Touch targets

**48×48dp minimum for anything tappable** — Material 3's floor, applied by
Compose through `minimumInteractiveComponentSize()` on its Material components;
WCAG 2.5.8's 24px is the absolute lower bound we never approach. Token:
`--ov-min-touch-target` / `LayoutMetrics.minTouchTarget`. Visual containers may
be smaller (24dp glyph, 40dp icon button) provided the hit area pads out. A bare
`Modifier.clickable` gets none of this for free — size it, or wrap it in a
component that does. Nor does a Material component with a fixed size:
`IconButton` with `Modifier.size(44.dp)` is 44dp wide to a finger.

## Text scaling

The app must survive **200%** text scale. `ui/TextScalingSweepTest.kt` sweeps key
screens at 2.0, but it needs a device and CI has none: run it by hand before a release.
It passes since [OpenVitals #517](https://github.com/Hale-MTU/OpenVitals/pull/517). Rules
that keep it true: no fixed-height containers around text; `Text` never wrapped
in hard clips; rows that can't fit wrap or scroll, never truncate a value.

What that means in a layout (OpenVitals' `isLargeText()` is the switch at 150%):

- **Value and unit wrap as a pair.** The unit goes under the value; it is never
  squeezed to a letter per line, and a number never breaks inside itself.
- **Grids lose a column from 150%:** two columns become one, three become two.
- **A word never breaks inside itself.** A row of segments whose labels no longer fit
  becomes a column of radio rows; a label beside a picker goes above it.
- **An action keeps its whole label.** Two buttons that no longer fit side by side
  stack.
- **An axis drops labels before it wraps them**, and a chart's labels reserve their own
  space instead of running over the plot.
- **Test with long values:** a seven-digit total and a two-digit hour, not "45".

## Color independence

Colour is never the sole carrier of meaning: pair it with an icon, a label or a
count. A chosen segment carries a check; a reached goal in the heatmap carries a
ring.

**No reading and zero are two different facts**, and a chart must not draw them
alike. A day with no reading is `--ov-chart-empty-track`; a day whose reading is
zero takes the lowest step of the scale. A line has a gap where there is no
reading, and nothing for the days still to come. `PeriodHeatmap` here does this. The
app's heatmap still paints both as empty: [audit-3](audit-3.md) V6.

Related (audit F12): metric accents live only on data — icons, strokes, small
indicators — never on interactive chrome, so a wallpaper-derived `primary`
converging on an accent can't make a control impersonate a metric.

## Semantics

- Decorative elements are **excluded**: pass `contentDescription = null` on an
  `Icon` that only decorates labelled content, and use
  `Modifier.clearAndSetSemantics {}` for a composed decoration like step dots,
  whose step is already announced by the heading.
- Every tappable has a label; an icon-only button always sets a
  `contentDescription` on its `Icon` or a `Modifier.semantics` label on itself.
  `contentDescription = null` inside an `IconButton` with no other text is the
  failure mode — it produces a control a screen reader announces as nothing.
  Four settings steppers shipped that way until 2026-08-04.
- Generated numbering (e.g. `InstructionSteps`) is produced by the widget, not
  baked into strings — so screen readers get list structure, and translators
  never manage "1.".
- **A chart has a one-line summary** ("Steps, this week, 58,197"): `ChartSemantics`
  in the app, `label` on the web components. A period chart also gives a node per
  day, week or month (`ChartBucketNodes`). A sparkline beside the number it
  draws stays silent.
- **A setting that is a switch is one control.** The row toggles and reads its
  title with its state. A `Switch` beside a `Text` is announced as "switch, off",
  with no name: use `SwitchRow`. The same goes for a checkbox or a radio button in a
  row (`CheckRow` and `RadioRow` in OpenVitals).

## Motion

Honor reduced motion — `prefers-reduced-motion` on web; on Android there is no
such query, so the signal is the system animator duration scale, which "Remove
animations" drives to zero and `ValueAnimator.areAnimatorsEnabled()` reports.
The app resolves it once per theme into `LocalReducedMotion`, with
`animationDuration()` for tweens and `loopingMotionAllowed()` as the gate before
starting anything that repeats.

Reveals and ambient sweeps drop to zero; functional feedback stays ≤
`--ov-motion-press` (120ms). Repeating animation is the kind that never settles,
so it is the kind this matters most for. Three loops exist in OpenVitals and all
stop under reduced motion: the edit-mode wiggle (an affordance — it says a tile
can be dragged), the mindfulness timer's breathing pulse and the loading
skeleton. None is decorative, and nothing decorative is to be added. A loop that
is not gated is a defect. The watch app has one loop, the icon of a running
measurement; it stops with the system setting and with Wear OS' own reduced motion.

## Localization

Sentence case per the copy standard; third-party product names (Garmin's *Body
Battery* et al.) keep their trademark casing. Strings never assume LTR-only
layouts; paths and instructions are lists of separate strings, never
arrow-concatenated prose (see `InstructionSteps` rationale).
