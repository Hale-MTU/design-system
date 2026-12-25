# Component inventory — this system ↔ the apps

> The registry of shared interface code. **A new shared composable lands here in
> the same change that creates it.** Feature-local composables don't register;
> anything in OpenVitals' `ui/components/` or `ui/charts/`, or in OpenWatch's
> `core/ui`, does.
>
> Re-measured 2026-12-23 against OpenVitals 2.23.0 (`055ec3e0b`), OpenWatch
> (`12197ae7`) and OpenBridge (`d9f09f3`). OpenVitals paths are relative to
> `app/src/main/kotlin/tech/mmarca/openvitals/`.

Status legend — **match**: exists both sides · **stock**: the app uses plain
Material 3, correctly, and this system's version exists so web mocks look like
the product · **app-only**: shipped in the app, missing here · **mock-only**:
exists here with no app counterpart.

## Foundations & containers

| This system | OpenVitals | Status | Notes |
|---|---|---|---|
| `Card` | `OpenVitalsCard` (`ui/components/DetailCards.kt`) | match | `neutral`, `metric`, `accent`, `error`, as `OpenVitalsCardStyle`. 12dp corner. The metric tint is **0%** in the standard themes and 9% in AMOLED. |
| — | `OpenVitalsSurface`, `DetailSectionCard`, `CollapsibleSectionCard` (same file) | app-only | An inset tinted section; a card with a heading; one that folds. |
| `Icon` | Compose `Icon` | stock | See [iconography.md](iconography.md). |
| `Button` | `OpenVitalsFilledButton`, `…TonalButton`, `…OutlinedButton`, `…TextButton` (`DetailCards.kt`) | match | Features call these, not Material's. 19 raw calls remain in features: 1 `Button`, 2 `OutlinedButton`, 16 `TextButton`, nearly all in dialogs. |
| `IconButton` (plain/surface) | `OpenVitalsIconButton`, `OpenVitalsIconSurfaceButton` (`DetailCards.kt`) | match | The plain one is 48dp to the touch, the filled one 52dp. |
| `Dialog` | Material 3 `AlertDialog` | stock | 37 uses in OpenVitals, 21 in OpenWatch. |

## Navigation & flow

| This system | OpenVitals | Status | Notes |
|---|---|---|---|
| `TopBar` | `DeclareAppBar` (`ScreenAppBar.kt`), drawn by `OpenVitalsAdaptiveScaffold.kt` | match | **56dp**, one title style on every screen. A screen declares its bar; the scaffold draws it. |
| `BottomNavBar` | navigation suite in `OpenVitalsAdaptiveScaffold.kt` | mock-only | The scaffold can draw one, and **no app shows one**. OpenVitals has a single home and everything opens from it. Do not add a bottom bar to a mock of today's app. |
| `DateNavigator` | `DayNavigator` (`DateNavigation.kt`), `PeriodNavigator` (`PeriodNavigator.kt`) | match | |
| `TimeRangeSelector` | `TimeRangeSelector` (`TimeRangeSelector.kt`) | match | Day, week, month, year. For a setting use `SegmentedButtons`. |
| `SectionHeader` | `SectionHeader` (`SectionHeader.kt`) | match | Marked as a heading for screen readers. |
| `StepBar` | `StepBar` (`StepBar.kt`) | match | Back and Next of a step-by-step flow. `StepHero`, `InstructionSteps` and `StepInlineActionButton` in the same file are app-only. |
| — | `PullToRefreshBox`, `ConfirmLeaveWhileImporting`, `DateNavigationGestures` | app-only | |

## Data display & insights

| This system | OpenVitals | Status | Notes |
|---|---|---|---|
| `MetricCard` | `MetricCard.kt` | match | |
| `MetricStatCard` | `features/dashboard/components/MetricStatCard.kt` | match (feature-local) | `message` stands in for the value ("No data", "Not set up"). |
| `SummaryRingCard` | `features/dashboard/components/` | match (feature-local) | |
| `InsightStatCard` | `InsightStatGrid` (`InsightCards.kt`) | match | One tile of the statistics grid; `PeriodComparisonStat` and `PersonalBaselineStat` fill it. |
| `DailyGoalCard` | `DailyGoalCard`, `DailyGoalStatistics` (`DailyGoalComponents.kt`) | match | |
| `AccentIconChip` | `DetailCards.kt` | match | |
| `DetailRow` | `DetailCards.kt` | match | |
| `DataConfidenceCard` | `DataConfidenceCard.kt` | match | |
| `CrossMetricInsightCard` | `CrossMetricInsightCard.kt` | match | |
| `ReadinessBanner` | `features/readiness/DailyReadinessPanel.kt` | match (feature-local) | A plain card on the Body energy screen. Daily readiness is no longer a screen. |
| `AchievementBadge` | `features/achievements/` | match (feature-local) | |
| `SettingsListItem` | `OpenVitalsListRow` (`OpenVitalsListRow.kt`) | match | `SettingsCategoryCard` in settings is still its own copy. |
| `EmptyState` | `EmptyState` (`EmptyState.kt`) | match | Charts keep `ChartEmptyState`. |
| `PermissionCallout` | `PermissionCallout` (`PermissionCallout.kt`) | match | Asked at the point of use, never on the home screen. `InlineGrantPrompt` is the one-line form. |
| `SensorStatusCard` | — | **deprecated** | Sensors moved to OpenWatch; no app draws it. |
| — | `MetricDetailScaffold`, `MetricDetailSections` | app-only | The shell and the sections of every metric screen; `ui_kits/openvitals-app/MetricDetailScreen.tsx` shows the result. |
| — | `SharedMetricTile`, `MetricValueRow`, `SoftProgressBand`, `MetricInterpretationCard`, `CountdownRing`, `AutoResizeText` | app-only | |
| — | `ExtendedFloatingActionButton` in `OpenVitalsAdaptiveScaffold.kt`; `CompactMetricActionButton` in the list | stock, app-only | One "Log …" action for a metric. Floating on Mindfulness, in the list on Cycle. A list under a floating button needs 88dp of bottom padding. |
| — | `PaginatedEntryList`, `SwipeToDeleteEntryRow`, `ReminderLinkRow`, `ReferenceLinkButton` | app-only | |
| — | `DataSourceAttribution`, `DataSourceEducationLink`, `SourceChip` | app-only | Names the app a value came from. |
| — | `HealthConnectAccessGate`, `HealthConnectScreenShell`, `HealthConnectSyncStatusBanner`, `AppLockGate`, `ScreenErrorContent`, `FullScreenLoading` | app-only | Whole-screen states. |

## Charts

| This system | OpenVitals (`ui/charts/`) | Status |
|---|---|---|
| `MetricLineChart` | `MetricLineChart.kt` | match |
| `MetricBarChart` | `MetricBarChart.kt`, `PeriodChart.kt` | match |
| `Sparkline` | `MetricSparklineChart.kt` | match |
| `PeriodHeatmap` | `PeriodMonthHeatmap` (`PeriodHeatmap.kt`) | match |
| — | `PeriodYearHeatmap`, `PeriodHistoryChart`, `ChartAxis`, `ChartScrubber`, `ChartZoom`, `ChartViewport`, `ChartReveal`, `ChartSkeleton`, `ChartEmptyState`, `ChartCurve`, `ChartDecimation`, `ChartAggregation`, `ChartTimeAxes`, `BucketedSeries`, `ChartBucketNodes`, `ChartSemantics`, `MetricLineAxis`, `MetricLineGaps` | app-only |

The app's chart apparatus is far richer; this system carries the four faces and
mirrors the *tokens* (`tokens/charts.css` ↔ `ChartTokens.kt`), which is the part
that must not drift.

Charts are no longer silent to a screen reader. `ChartSemantics.kt` gives a
chart its one-line summary and `ChartBucketNodes.kt` one node per day, week or
month. The web components take the same line as `label`.

## Forms

| This system | The apps | Status | Notes |
|---|---|---|---|
| `SegmentedButtons` | `SegmentedChoice` (`SegmentedChoice.kt`) in OpenVitals; Material's `SingleChoiceSegmentedButtonRow` in OpenWatch | match | Two to four short labels on one line. The app's measures its labels and becomes radio rows when they do not fit. Six unit pickers beside a number field are still Material's row. |
| `FilterChip` | `FilterChip` | stock | Longer or more labels, wrapping. 31 uses in OpenVitals. Corner 12dp, from the app's `shapes.small`. |
| `SwitchRow` | `SwitchRow` (`SwitchRow.kt`) in OpenVitals; `SwitchRow`, `SwitchCard` (`core/ui`, `SettingRows.kt`) in OpenWatch | match | The whole row is the control. `CheckRow` and `RadioRow` are the same for a checkbox and a radio button, in OpenVitals only. |
| `Select` | `OptionDropdown` (`OptionDropdown.kt`) | match | `AppLanguageDropdown` and the unit pickers are not selects: each is an outlined `Button` with a trailing chevron that opens a menu. |
| `Switch`, `Checkbox`, `RadioGroup`, `Slider`, `TextField` | Material 3 | stock | No contract the app must follow. |

## OpenWatch and OpenBridge

**OpenWatch, phone.** `core/ui` holds its own copies: `OpenVitalsCard`, the
button family, `ScreenAppBar`, `SectionHeader`, `EmptyState` and the theme.
`ScreenAppBar.kt` is identical to OpenVitals'; the rest are near copies. What
only OpenWatch has, and OpenVitals could take: `SwitchCard`, `InfoButton`, a section header with a rule, and `ScreenColumn`,
which caps a page at 640dp.

**OpenWatch, watch.** Compose for Wear OS with its default type and shapes, on
the scheme in `[data-theme="wear"]`. The watch is not a small phone: components
from this file do not go on it.

**OpenBridge.** Stock Material 3 components on a copy of the scheme, the type scale and
the 4/8/12/16 spacing, light or dark as the phone is. `BridgeScaffold` (top bar and
snackbar) and `BridgeCard` hold every screen. `ui/Components.kt` has the rest:
`LinkCard` (icon, title, one line of state, chevron), `SectionHeader` with a rule,
`SwitchRow`, `Details` (a part that opens with a tap) and `screenContent`, which caps a
page at 640dp.
