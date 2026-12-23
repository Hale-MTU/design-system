# OpenVitals App — UI Kit

An interactive, click-through recreation of the OpenVitals Android app, composed
from the design system's components (`window.OpenVitalsDesignSystem_626946`).
Checked screen by screen against OpenVitals 2.23.0 on 2026-12-23. All the data in
it is made up.

It opens in the light static scheme, the product's default. Add `?theme=dark`,
`amoled`, `outdoor`, `outdoor-light` or `warm` to the address for another one, and
`?screen=steps` (any route below) to open on a screen.

## Screens

| Route | File | What it is |
|---|---|---|
| `dashboard` | `DashboardScreen` | Home: day navigator, two summary rings, Log and Start workout, the metric tiles, Activities |
| `steps` | `MetricDetailScreen` | The shape of every metric's screen: range, period, chart, goal, statistics, confidence, entries |
| `log` | `LogScreen` | Add entry: one tile per thing that can be logged by hand |
| `bodyenergy` | `BodyEnergyScreen` | Body energy with its timeline, then the daily readiness card |
| `settings` | `SettingsScreen` | The settings list in the app's order, Support and Privacy |
| `display` | `DisplaySettingsScreen` | Settings › Display: one card per question, with the form controls |
| `beverage` | `BeverageScreen` | Beverage entry; a tap on a frequent drink adds it to the total |
| `activity` | `ActivityDetailScreen` | A recorded walk |
| `recording` | `RecordingScreen` | A workout being recorded, Stats tab |
| `achievements` | `AchievementsScreen` | Badges with filter chips |
| `devicesync` | `DeviceSyncScreen` | Sync with another phone: role, find or wait, compare the codes, range, types, transfer, report |

There is no bottom navigation bar, because the app has none: every screen opens
from the dashboard and goes back to it.

## Notes
- `index.html` mounts React and the design system's bundle, then each
  `Screen.tsx` (each registers itself on `window`), then a small router.
- The bundle is built from `components/`. After changing a component, run
  `npm run bundle`, or the kit keeps drawing the old one.
