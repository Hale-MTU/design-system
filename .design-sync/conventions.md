# Building with the Hale Design System

Hale publishes three Android health apps: OpenVitals, OpenWatch and OpenBridge. The components are OpenVitals' (Material 3, phone first); the other two borrow them.

## Set up the root

No provider is needed: every value is a CSS custom property. The components do not paint the page, so your root element must:

```jsx
<div data-theme="dark" className="ov-body-md" style={{ background: 'var(--ov-background)', color: 'var(--ov-on-surface)', minHeight: '100vh' }}>
```

- Leave `data-theme` out for the light scheme. Others: `dark`, `amoled`, `warm` (a sample of wallpaper colours), `outdoor` and `outdoor-light` (activity recording only), `wear` (the watch app).
- Compose phone screens at 360 to 412px wide, in one scrolling column.

## Style with tokens, not utility classes

Components take props and a `style` object. For your own layout use inline styles or CSS with these names:

| For | Use |
|---|---|
| Surfaces, low to high | `--ov-background`, `--ov-surface-container`, `--ov-surface-container-high`, `--ov-surface-container-highest` |
| Text | `--ov-on-surface`, `--ov-on-surface-variant` (quieter) |
| Lines | `--ov-outline-variant`, `--ov-outline` |
| Space | `--ov-screen-gutter` (16px), `--ov-card-padding` (16px), `--ov-section-gap` (8px), `--ov-space-1` to `--ov-space-12` |
| Corners | `--ov-radius-md` (cards), `--ov-radius-lg` (selectors), `--ov-radius-xl` (dialogs) |
| Text styles (classes) | `ov-headline-lg` / `-md` / `-sm`, `ov-title-lg` / `-md` / `-sm`, `ov-body-*`, `ov-label-*` |
| One accent per metric | `--ov-metric-steps`, `-distance`, `-sleep`, `-heart`, `-calories`, `-active-calories`, `-hydration`, `-nutrition`, `-workout`, `-weight`, `-vitals`, `-floors` |

## Rules that are easy to break

- **Accents** colour glyphs, chart lines and progress. They are not card backgrounds, and not text under 24px. Never brighten one.
- **Cards are flat.** Depth is a higher surface tone, not a shadow. No gradients, no images behind content.
- **Icons** are Material Symbols Outlined names passed as strings (`icon="bed"`), or `Icon`. `fill={1}` means selected and nothing else. No emoji.
- **One `filled` button per screen.** The action beside it is `tonal`.
- **`PeriodHeatmap` is already a card.** `MetricLineChart`, `MetricBarChart` and `Sparkline` go inside a `Card`. Give every chart a `label`.
- **`Dialog` is the surface only.** Add the scrim and the centring yourself.
- **Do not use** `BottomNavBar` (no app has one) or `SensorStatusCard` (retired) in a mock of a current app.
- **Copy** is calm, in sentence case, and says "you". The number comes first, then the unit. Say when data is missing or estimated. No medical claims.
- **Brand marks** are supplied images and are not in this system. Leave a labelled space for one; do not redraw it. `--hale-deep`, `--hale-teal`, `--hale-pale` and `--hale-coral` are for marks and sites, not app screens.

## Where to look

`components/<Name>/README.md` before using a component, `components/index.d.ts` for props, `components/bundle.css` and `tokens.css` for values. For a whole screen read `guidelines/docs/screen-rhythm.md` and `guidelines/docs/accessibility.md` first. Their links to `audit-*.md` lead to files kept in the repository, not here.

## A dashboard, in short

```jsx
const { TopBar, DateNavigator, SummaryRingCard, Button, MetricStatCard } = window.HaleDesignSystem;

<TopBar title="OpenVitals" actions={[{ icon: 'settings', label: 'Settings' }]} />
<div style={{ display: 'grid', gap: 'var(--ov-space-3)', padding: '4px var(--ov-screen-gutter) 24px' }}>
  <DateNavigator title="Today" subtitle="4 Jul 2026" canGoForward={false} onPrevious={() => {}} onOpenCalendar={() => {}} />
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--ov-space-3)' }}>
    <SummaryRingCard title="Steps" value="10,097" subtitle="steps of 8,000" progress={1} accentColor="var(--ov-metric-steps)" size={150} />
    <SummaryRingCard title="Weekly cardio" value="62%" subtitle="93 of 150" progress={0.62} accentColor="var(--ov-metric-workout)" size={150} />
    <Button variant="tonal" size="large" icon="add" fullWidth>Log</Button>
    <Button size="large" icon="directions_run" fullWidth>Start workout</Button>
    <MetricStatCard title="Distance" value="8.2" unit="km" icon="straighten" progress={0.9} accentColor="var(--ov-metric-distance)" />
    <MetricStatCard title="Weight" message="No data" icon="monitor_weight" accentColor="var(--ov-metric-weight)" />
  </div>
</div>
```
