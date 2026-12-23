**PeriodHeatmap** — the month calendar heatmap for period detail (Month range). Cells shade by value from a faint accent to full; days with no reading stay grey. Pass `values` (one per day, null for no reading), an optional `goal` (a ring on the days that met it) and `startWeekday` (0 = Monday).

```jsx
<PeriodHeatmap title="Steps" summary="June · 278,097 total"
  values={[6200,8100,/* …30 days… */16200]} startWeekday={6}
  accentColor="var(--ov-metric-steps)" />
```
