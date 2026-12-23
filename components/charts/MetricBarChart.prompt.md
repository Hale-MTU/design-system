**MetricBarChart** — rounded accent bars for period summaries (weekly steps, daily calories). Pass `labels` for an X axis and `highlightIndex` to mark the selected bar (its slot gets a wash; the others keep their colour). Up to a week, `valueLabels` writes each value inside its bar. Always pass `label`, the one line a screen reader says.

```jsx
<MetricBarChart data={[6200,8100,7400,9000,12300,5100,10097]}
  labels={['M','T','W','T','F','S','S']} highlightIndex={6}
  accentColor="var(--ov-metric-steps)" label="Steps, this week, 58,197" />
```
